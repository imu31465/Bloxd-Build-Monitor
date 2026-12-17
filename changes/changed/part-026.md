# Changed — Bundle Modifications Report (Part 026 / 106)

- **Updated at**: `2026-12-18T01:11 JST`
- **Part**: `26 / 106` (**314** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 025](part-025.md) · [Part 027 →](part-027.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/144.js` (kqlyxh.90a31328 → kq0h7.48001e13 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/144.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c)

#### 4. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L240-L241` → after: `L9-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L9-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/144.js#L9-L197) · [Before (L240-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/144.js#L240-L241)

```diff
-     var pI = iI(2107),
-       rI = iI(1453);
+     var TO = MO(7822),
+       SO = MO(5677),
+       HO = MO(1501),
+       IO = MO(10060),
+       uO = MO(5672),
+       kO = MO(5667),
+       aO = MO(5711),
+       QO = MO(10096),
+       LO = MO(10081);
+     async function gO(OO) {
+       const DO = await (0, IO.loadPageShaderPackCompiler)();
+       if (null === DO) return {
+         kind: "failed",
+         reason: "compiler"
+       };
+       const MO = await zO(OO, DO);
+ ... (173 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L244-L258` → after: `L200-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L200-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/144.js#L200-L340) · [Before (L244-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/144.js#L244-L258)

```diff
-       let {
-         thumbnail: JI,
-         name: iI
-       } = II;
-       return (0, rI.jsxs)("div", {
-         className: "StudioTableGameCell",
-         children: [(0, rI.jsx)("div", {
-           className: "StudioTableThumbnail",
-           children: JI
-         }), (0, rI.jsx)("span", {
-           className: "StudioTableGameName",
-           children: iI
-         })]
-       })
-     }
+       var DO;
+       const MO = null !== (DO = OO.warnings) && void 0 !== DO ? DO : [],
+         TO = OO.errors.length > 0 && 0 === OO.moreErrors && OO.errors.every((OO => null !== OO.file && aO.some((DO => OO.message.includes(DO))) && MO.some((DO => DO.file === OO.file && DO.line === OO.line))));
+       return TO ? {
+         forWarnings: TO,
+         errors: MO,
+         warnings: []
+       } : {
+         forWarnings: TO,
+         errors: OO.errors,
+         warnings: MO
+       }
+     }
+ 
+     function LO(OO, DO, MO) {
+       let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, uO.z)();
+ ... (125 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L261-L278` → after: `L343-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L343-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/144.js#L343-L358) · [Before (L261-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/144.js#L261-L278)

```diff
-       let {
-         game: JI
-       } = II;
-       return (0, rI.jsx)("img", {
-         className: "StudioTableThumbnailImage",
-         src: (0, pI.p)(JI),
-         alt: ""
-       })
-     }
-   },
-   7976: (II, JI, iI) => {
-     iI.d(JI, {
-       d: () => gI
-     });
-     var pI = iI(66),
-       rI = iI(1427),
- ... (2 more removed lines; see GitHub link above)
+       const DO = OO,
+         MO = null === DO || void 0 === DO ? void 0 : DO.files;
+       return "number" === typeof(null === DO || void 0 === DO ? void 0 : DO.apiVersion) && "string" === typeof DO.name && (null === DO.author || "string" === typeof DO.author) && (void 0 === DO.keepCircleShadows || "boolean" === typeof DO.keepCircleShadows) && "object" === typeof … [truncated]
+     }
+ 
+     function EO(OO, DO) {
+       return {
+         apiVersion: DO.apiVersion,
+         name: OO.name,
+         author: OO.ownerName,
+         description: OO.description || null,
+         keepCircleShadows: !0 === DO.keepCircleShadows
+       }
+     }
+     const PO = "Bloxdhub",
+       xO = "https://bloxdhub.com/shaders";
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L281-L304` → after: `L361-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L361-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/144.js#L361-L382) · [Before (L281-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/144.js#L281-L304)

```diff
-       let {
-         columns: JI,
-         rows: iI,
-         getRowKey: rI,
-         renderRow: gI,
-         className: wI
-       } = II;
-       return (0, EI.jsxs)("table", {
-         className: mI()("Table", wI),
-         children: [(0, EI.jsx)("thead", {
-           children: (0, EI.jsx)("tr", {
-             children: JI.map((II => (0, EI.jsx)("th", {
-               children: II.header
-             }, II.key)))
-           })
-         }), (0, EI.jsx)("tbody", {
- ... (8 more removed lines; see GitHub link above)
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(OO)}`
+     }
+     const pO = "Screenshot generation failed.",
+       wO = "Its screenshots couldn't be generated:";
+ 
+     function CO(OO) {
+       var DO;
+       return OO === pO || null !== (DO = null === OO || void 0 === OO ? void 0 : OO.startsWith(wO)) && void 0 !== DO && DO
+     }
+ 
+     function ZO(OO, DO) {
+       return `shaderPacks/${OO}/${DO}.json`
+     }
+ 
+     function KO(OO, DO, MO, TO) {
+       return null === DO.renderId ? UO(OO, DO.baselineVersion, MO, TO) : `${OO}/${function(OO,DO,MO,TO){return`shaderPacks/${OO}/${DO}/${MO}-${TO}.webp`}(DO.packId,DO.renderId,MO,TO)}`
+ ... (6 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/145.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/145.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31)

#### 1. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/145.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/145.js#L4)

```diff
-   7969: (II, JI, iI) => {
+   7836: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L6` → after: `L6-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/145.js#L6-L11) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/145.js#L6)

```diff
-       d: () => kI
+       d: () => EO,
+       f: () => gO,
+       h: () => aO,
+       i: () => zO,
+       l: () => QO,
+       p: () => LO
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L8-L16` → after: `L13-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L13-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/145.js#L13-L75) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/145.js#L8-L16)

```diff
-     var pI = iI(1427),
-       rI = iI.n(pI),
-       mI = iI(1908),
-       EI = iI(2021),
-       gI = iI(5288),
-       wI = iI(870),
-       MI = iI(5222),
-       uI = iI(6590),
-       xI = iI(1453);
+     var TO = MO(63),
+       SO = MO(1989),
+       HO = MO(4750),
+       IO = MO(1410);
+     const uO = {
+         kind: "loading"
+       },
+       kO = "own";
+     const aO = new class {
+       constructor() {
+         this.states = new Map, this.listeners = new Set, this.fetching = new Set, this.generations = new Map, this.userContext = null
+       }
+       getState() {
+         return this.states
+       }
+       subscribe(OO) {
+ ... (47 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L20-L43` → after: `L80-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L80-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/145.js#L80-L136) · [Before (L20-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/145.js#L20-L43)

```diff
-         game: JI
-       } = II;
-       const iI = (0, wI.is99NightsCrazyGamesBundle)() ? "large" : "small",
-         pI = (0, MI.e)(JI, iI),
-         kI = (0, gI.c)(pI),
-         eI = void 0 !== kI.blurhash;
-       return (0, xI.jsxs)("div", {
-         className: "SchematicImageContainer",
-         children: [kI.isLoading && !eI && (0, xI.jsx)(EI.d, {
-           loaderType: "Secondary"
-         }), !kI.failed && (null !== kI.src || eI) && (0, xI.jsx)("div", {
-           className: rI()("SchematicImage", uI.g, {
-             SchematicImageFadeIn: kI.fadeIn && !eI
-           }),
-           style: (0, uI.e)(kI),
-           children: (0, xI.jsx)(uI.d, {
- ... (8 more removed lines; see GitHub link above)
+         refresh: MO = !1
+       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const {
+         userContext: SO,
+         isUserContextUpdating: QO
+       } = (0, IO.d)(), LO = null !== OO && void 0 !== OO ? OO : kO, gO = (0, HO.b)(aO);
+       return (0, TO.useEffect)((() => {
+         QO || aO.load(SO, LO, MO)
+       }), [SO, QO, LO, MO]), null !== (DO = gO.get(LO)) && void 0 !== DO ? DO : uO
+     }
+ 
+     function LO(OO, DO) {
+       const MO = QO();
+       return DO || !OO ? DO : "loaded" === MO.kind ? null !== MO.status.tab : null
+     }
+     const gO = new class {
+ ... (41 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L47` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/145.js#L140) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/145.js#L47)

```diff
-   9707: (II, JI, iI) => {
+   7831: (OO, DO, MO) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L51-L95` → after: `L144-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L144-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/145.js#L144-L160) · [Before (L51-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/145.js#L51-L95)

```diff
-     iI(7961);
-     var pI = iI(66),
-       rI = iI(1427),
-       mI = iI.n(rI),
-       EI = iI(453),
-       gI = iI(1395),
-       wI = iI(441),
-       MI = iI(1390),
-       uI = iI(1566),
-       xI = iI(2066),
-       kI = iI(6609),
-       eI = iI(1481),
-       PI = iI(7969),
-       DI = iI(5030),
-       LI = iI(2008),
-       XI = iI(7125),
- ... (29 more removed lines; see GitHub link above)
+     var TO = MO(2014),
+       SO = MO(63),
+       HO = MO(1489),
+       IO = MO(1410),
+       uO = MO(1407),
+       kO = MO(2839),
+       aO = MO(2005),
+       QO = MO(1951),
+       LO = MO(1403),
+       gO = MO(1357),
+       zO = MO(6557),
+       EO = MO(4464),
+       PO = MO(5263),
+       xO = MO(2028),
+       XO = MO(1940),
+       pO = MO(1844),
+ ... (1 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L99` → after: `L164-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L164-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/145.js#L164-L169) · [Before (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/145.js#L99)

```diff
-         position: JI
+         tab: DO,
+         icon: MO,
+         active: TO,
+         rainbow: SO = !1,
+         className: HO,
+         children: IO
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L101-L110` → after: `L171-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L171-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/145.js#L171-L181) · [Before (L101-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/145.js#L101-L110)

```diff
-       const iI = cI.e[JI];
-       return (0, CI.jsxs)("td", {
-         className: mI()("StudioLeaderboardPosition", {
-           StudioLeaderboardTopPosition: void 0 !== iI,
-           [`StudioLeaderboardTopPosition${JI}`]: void 0 !== iI
-         }),
-         children: [void 0 !== iI && (0, CI.jsx)("img", {
-           className: "StudioLeaderboardPositionItem",
-           src: iI,
-           alt: ""
+       const uO = (0, aO.useNavigatePreserveSearch)(),
+         kO = SO ? XO.N : XO.X;
+       return (0, wO.jsxs)(kO, {
+         className: HO,
+         active: TO,
+         href: xO.v[DO],
+         onClick: () => {
+           uO(xO.v[DO])
+         },
+         children: [(0, wO.jsx)(pO.b, {
+           name: MO
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L117` → after: `L192-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L192-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/145.js#L192-L193) · [Before (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/145.js#L117)

```diff
-         discoverability: JI
+         active: MO,
+         isPortrait: TO
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L120-L143` → after: `L196-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L196-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/145.js#L196-L228) · [Before (L120-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/145.js#L120-L143)

```diff
-         playsPerDay: iI,
-         avgPlaytimeMinutes: rI,
-         retention: mI
-       } = null === JI ? GI : (0, kI.i)(JI);
-       return (0, CI.jsxs)(pI.Fragment, {
-         children: [(0, CI.jsx)("td", {
-           children: null !== iI ? (0, kI.e)(iI) : "-"
-         }), (0, CI.jsx)("td", {
-           children: null !== rI ? (0, kI.f)(rI) : "-"
-         }), (0, CI.jsx)("td", {
-           children: null !== mI ? (0, kI.h)(mI) : "-"
-         })]
-       })
-     }
- 
-     function fI(II) {
- ... (8 more removed lines; see GitHub link above)
+         t: SO
+       } = (0, HO.E)(), IO = (0, UO.l)(), uO = "loaded" === IO.kind ? IO.status : null, kO = null !== (DO = null === uO || void 0 === uO ? void 0 : uO.tab) && void 0 !== DO ? DO : null;
+       if (null === kO && !0 !== (null === uO || void 0 === uO ? void 0 : uO.viewerIsDeveloper)) return null;
+       const aO = "monetiseOnboarding" === kO;
+       return (0, wO.jsxs)(CO, {
+         tab: "monetise",
+         icon: "sparkle",
+         active: MO,
+         rainbow: aO,
+         className: KO()({
+           StudioMonetiseTab: aO
+         }),
+         children: [aO && (0, wO.jsx)("span", {
+           className: KO()("StudioMonetiseTabLabel", {
+             StudioMonetiseTabLabelShimmer: !MO
+           }),
+ ... (17 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L146` → after: `L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/145.js#L231) · [Before (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/145.js#L146)

```diff
-       var II, JI;
+       var OO;
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L149-L150` → after: `L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/145.js#L234) · [Before (L149-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/145.js#L149-L150)

```diff
-       } = (0, uI.D)(), rI = (0, hI.useNavigatePreserveSearch)(), {
-         userContext: mI,
+       } = (0, HO.E)(), MO = (0, aO.useNavigatePreserveSearch)(), XO = (0, TO.s)(), {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L152-L258` → after: `L236-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L236-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/145.js#L236-L259) · [Before (L152-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/145.js#L152-L258)

```diff
-       } = (0, eI.b)(), GI = (0, KI.m)(), [sI, tI] = (0, ZI.m)(), SI = (TI = sI.get(AI), FI.some((II => II.scope === TI)) ? TI : bI);
-       var TI;
-       const dI = function(II) {
-           return EI.ab.includes(II) ? II : null
-         }(sI.get(VI)),
-         aI = (0, ZI.f)(sI.get(ZI.d)),
-         [OI, YI] = (0, pI.useState)(null),
-         [RI, QI] = (0, pI.useState)(!1);
- 
-       function UI(II) {
-         tI((JI => {
-           (0, ZI.i)(JI, AI, II.scope === bI ? null : II.scope), (0, ZI.i)(JI, VI, II.category), (0, ZI.j)(JI, II.page)
-         }))
-       }
-       const lI = !cI && mI.playerHasRank("developer"),
-         vI = lI && "allGames" === SI,
- ... (91 more removed lines; see GitHub link above)
+       } = (0, IO.d)(), ZO = (0, kO.e)("studio"), KO = (0, uO.z)(), UO = (RO = XO.pathname).startsWith(xO.s) ? null : RO.startsWith(xO.v.docs) ? "docs" : RO.startsWith(xO.v.leaderboard) ? "leaderboard" : RO.startsWith(xO.v.monetise) ? "monetise" : "myGames";
+       var RO;
+       const jO = null === (OO = (0, EO.n)()) || void 0 === OO ? void 0 : OO.pageNav,
+         eO = function(OO) {
+           return OO.startsWith(xO.s) ? {
+             title: "studio:backToStudio",
+             icon: "arrow-left",
+             to: xO.v.myGames
+           } : {
+             title: "studio:leaveStudio",
+             icon: "left-from-bracket",
+             to: "/"
+           }
+         }(XO.pathname),
+         yO = (0, EO.b)();
+       return (0, SO.useEffect)((() => {
+ ... (8 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L260-L268` → after: `L261-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L261-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/145.js#L261-L302) · [Before (L260-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/145.js#L260-L268)

```diff
-           className: "StudioLeaderboardBanner",
-           children: [!zI && (0, CI.jsx)("div", {
-             children: iI("studio:leaderboardBanner")
-           }), zI && (0, CI.jsx)("div", {
-             children: iI("studio:leaderboardDormantBanner")
-           }), (0, CI.jsx)("div", {
-             children: iI("studio:leaderboardMetricsBanner", {
-               days: WI
-             })
+           className: "StudioLayoutRight",
+           children: [(0, wO.jsxs)("div", {
+             className: "StudioTop",
+             children: [void 0 === jO && (0, wO.jsx)(LO.d, {
+               show: !0,
+               socialBarIsDocked: ZO
+             }), (0, wO.jsxs)("nav", {
+               className: "StudioNav",
+               children: [yO && (0, wO.jsx)(zO.e, {
+                 fallback: () => {
+                   MO(eO.to, {
+                     replace: !0
+                   })
+                 }
+               }), !yO && (0, wO.jsx)(zO.d, {
+                 icon: eO.icon,
+ ... (26 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L270-L485` → after: `L304-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L304-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/145.js#L304-L306) · [Before (L270-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/145.js#L270-L485)

```diff
-         }), lI && (0, CI.jsx)("div", {
-           className: "StudioLeaderboardScopes",
-           children: FI.map((II => (0, CI.jsx)(LI.V, {
-             active: SI === II.scope,
-             onClick: () => {
-               UI({
-                 scope: II.scope,
-                 category: dI,
-                 page: 1
-               })
-             },
-             children: iI(II.title)
-           }, II.scope)))
-         }), (0, CI.jsxs)("div", {
-           className: "StudioLeaderboardCategories",
-           children: [(0, CI.jsx)(LI.V, {
- ... (200 more removed lines; see GitHub link above)
+         }), void 0 !== jO && (0, wO.jsx)(jO, {})]
+       })
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/146.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/146.js` (52 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af)

#### 1. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L4-L54` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/146.js#L4) · [Before (L4-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/146.js#L4-L54)

```diff
-   8038: (II, JI, iI) => {
-     var pI = iI(8047);
- 
-     function rI() {}
- 
-     function mI() {}
-     mI.resetWarningCache = rI, II.exports = function() {
-       function II(II, JI, iI, rI, mI, EI) {
-         if (EI !== pI) {
-           var gI = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
-           throw gI.name = "Invariant Violation", gI
-         }
-       }
- 
-       function JI() {
-         return II
- ... (35 more removed lines; see GitHub link above)
+   9520: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L56` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/146.js#L6) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/146.js#L56)

```diff
-       CreateCustomLobby: () => bI
+       default: () => vO
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L58-L73` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/146.js#L8-L9) · [Before (L58-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/146.js#L58-L73)

```diff
-     var pI = iI(1639),
-       rI = (iI(38283), iI(7172)),
-       mI = iI(66),
-       EI = iI(2346),
-       gI = iI(1427),
-       wI = iI.n(gI),
-       MI = iI(5349),
-       uI = iI(1488),
-       xI = iI(1574),
-       kI = iI(3132),
-       eI = iI(2008),
-       PI = iI(38291),
-       DI = iI(1566),
-       LI = iI(128),
-       XI = iI(2083),
-       HI = iI(12),
+     MO(7846);
+     var TO = MO(63),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L75-L85` → after: `L11-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L11-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/146.js#L11-L26) · [Before (L75-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/146.js#L75-L85)

```diff
-       hI = iI(784),
-       ZI = iI(7995),
-       KI = iI(134),
-       yI = iI(813),
-       cI = iI(441),
-       nI = iI(8e3),
-       CI = iI(1908),
-       FI = iI(38295),
-       NI = iI(38303),
-       AI = iI(1674),
-       VI = iI(1453);
+       HO = MO(1489),
+       IO = MO(1951),
+       uO = MO(1410),
+       kO = MO(9523),
+       aO = MO(7836),
+       QO = MO(9533),
+       LO = (MO(9531), MO(9543)),
+       gO = MO(1844),
+       zO = MO(2005),
+       EO = MO(1564),
+       PO = MO(2028),
+       xO = MO(9545),
+       XO = MO(9539),
+       pO = MO(9770),
+       wO = MO(1386);
+     const CO = LO.g - 5;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L90-L92` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/146.js#L30) · [Before (L90-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/146.js#L90-L92)

```diff
-         gameNameWithVariation: WI,
-         close: GI,
-         initialDefaultGamemode: jI
+         canEdit: DO
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L96-L256` → after: `L34-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L34-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/146.js#L34-L38) · [Before (L96-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/146.js#L96-L256)

```diff
-       } = (0, DI.D)(), fI = (0, XI.useNavigatePreserveSearch)(), [sI, tI] = (0, mI.useState)("Enter"), [SI, TI] = (0, mI.useState)(""), dI = mI.useRef(null), aI = null === (JI = KI.d[WI]) || void 0 === JI ? void 0 : JI.showWorldsInsteadOfCustomLobbies, OI = aI ? 1 : null === (iI  … [truncated]
-       jI || (jI = "classic_creative" === WI || "classic_creativeFlat" === WI ? "creative" : "classic" === WI ? "peaceful" : "survival");
-       const QI = {
-         baseOptions: {
-           gameNameWithVariation: aI ? "classic" : WI,
-           name: "",
-           visibility: "unlisted"
-         },
-         listedOptions: {
-           description: "",
-           color: "",
-           emojis: ""
-         },
-         mapOptions: {
-           mapType: "classic_creativeFlat" === WI ? "flat" : "default",
-           schematicIdList: []
- ... (145 more removed lines; see GitHub link above)
+       } = (0, HO.E)();
+       return (0, wO.jsxs)(EO.b, {
+         level: 2,
+         surface: "panel",
+         className: "StudioMonetiseSection StudioMonetiseNoGames",
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L258-L535` → after: `L40-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L40-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/146.js#L40-L47) · [Before (L258-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/146.js#L258-L535)

```diff
-           children: oI(aI ? "homePage:createWorld" : "homePage:createCustomLobby")
-         }), "Success" === sI && (0, VI.jsxs)("div", {
-           className: "CreateCustomLobbySuccessOverlay",
-           children: [(0, VI.jsxs)("div", {
-             className: "CreateCustomLobbySuccessTitle FullyFancyText AnimFadeInScaleUp",
-             children: [(0, VI.jsx)(CI.d, {
-               name: "check"
-             }), (0, VI.jsx)(qI.c, {})]
-           }), (0, VI.jsx)("div", {
-             className: "CreateCustomLobbySuccessButtons AnimFadeInScaleUp",
-             children: (0, VI.jsx)(eI.p, {
-               padDefaultFocus: !0,
-               onClick: () => {
-                 (0, HI.k)("worldCreation"), fI((0, LI.d)(WI, UI.baseOptions.name))
-               },
-               children: oI("homePage:joinLobbyName", {
- ... (262 more removed lines; see GitHub link above)
+           name: "gamepad"
+         }), (0, wO.jsx)("p", {
+           children: MO(DO ? "creatorMonetise:noGames" : "creatorMonetise:noGamesDev")
+         }), DO && (0, wO.jsxs)(zO.LinkPreserveSearch, {
+           className: "StudioMonetiseLink StudioMonetiseNoGamesLink",
+           to: PO.v.myGames,
+           children: [MO("creatorMonetise:noGamesLink"), (0, wO.jsx)(gO.b, {
+             name: "arrow-right"
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L553-L554` → after: `L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/146.js#L55) · [Before (L553-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/146.js#L553-L554)

```diff
-         locked: JI,
-         children: iI
+         game: DO
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L556-L565` → after: `L57-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L57-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/146.js#L57-L86) · [Before (L556-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/146.js#L556-L565)

```diff
-       const pI = (0, mI.useRef)(null),
-         wI = (0, EI.e)(pI, "y");
-       return (0, gI.jsx)("div", {
-         ref: pI,
-         className: rI()("CreateCustomLobbyBody", {
-           CreateCustomLobbyBodyMoreAbove: wI.before,
-           CreateCustomLobbyBodyMoreBelow: wI.after
-         }),
-         "data-pad-ignore": JI || void 0,
-         children: iI
+       const {
+         t: MO
+       } = (0, HO.E)(), TO = DO.products.filter((OO => "membership" === OO.kind)).length, SO = DO.products.filter(LO.c).length;
+       return (0, wO.jsx)("li", {
+         children: (0, wO.jsxs)(zO.LinkPreserveSearch, {
+           className: "StudioMonetiseGame",
+           to: (0, pO.d)(DO.schematicId),
+           children: [(0, wO.jsxs)("span", {
+             className: "StudioMonetiseGameText",
+             children: [(0, wO.jsx)("span", {
+               className: "StudioMonetiseGameTitle",
+               children: DO.published ? DO.name : MO("creatorMonetise:gameDraft", {
+                 name: DO.name
+               })
+             }), (0, wO.jsxs)("span", {
+               className: "StudioMonetiseGameCounts",
+ ... (14 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L586-L590` → after: `L92-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L92-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/146.js#L92-L94) · [Before (L586-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/146.js#L586-L590)

```diff
-         loading: JI,
-         schematics: iI,
-         onSchematicPicked: pI,
-         selectedSchematicIdList: rI = [],
-         disableAutoExport: wI
+         owner: DO,
+         justAccepted: MO,
+         state: TO
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L594-L617` → after: `L98-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L98-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/146.js#L98-L148) · [Before (L594-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/146.js#L594-L617)

```diff
-       } = (0, mI.D)();
-       return (0, xI.jsxs)("div", {
-         className: "SchematicList",
-         children: [JI && (0, xI.jsx)(EI.d, {}), !JI && 0 === iI.length && (0, xI.jsx)("div", {
-           className: "NoSchematicsText",
-           children: MI("worldBuilder:noSavedSchematic")
-         }), !JI && iI.map((II => (0, xI.jsx)(gI.f, {
-           source: {
-             type: "schematic",
-             schematic: II
-           },
-           gameWidth: "25%",
-           useLongRatio: !0,
-           onClick: () => {
-             pI(II)
-           },
- ... (8 more removed lines; see GitHub link above)
+       } = (0, HO.E)(), uO = null === DO, kO = "loaded" === TO.status ? TO.data : null, QO = null === kO ? 0 : (0, XO.e)(kO);
+       return (0, wO.jsxs)(wO.Fragment, {
+         children: [(0, wO.jsx)("div", {
+           className: "StudioPageHeader",
+           children: (0, wO.jsx)("h1", {
+             className: "StudioPageTitle",
+             children: null === DO ? SO("creatorMonetise:tab") : (0, aO.i)(SO, DO)
+           })
+         }), MO && (0, wO.jsxs)("div", {
+           className: "StudioMonetiseNotice StudioMonetiseNoticeSuccess",
+           children: [(0, wO.jsx)(gO.b, {
+             name: "circle-check"
+           }), SO("creatorMonetise:accepted")]
+         }), "monetiseRevoked" === (null === DO || void 0 === DO ? void 0 : DO.tab) && (0, wO.jsxs)("div", {
+           className: "StudioMonetiseNotice",
+           children: [(0, wO.jsx)(gO.b, {
+ ... (35 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L623-L625` → after: `L164-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L164-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/146.js#L164-L165) · [Before (L623-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/146.js#L623-L625)

```diff
-         ownedSchematics: JI,
-         currentWorldSchematicId: iI,
-         onClose: rI
+         close: DO,
+         onAccepted: MO
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L629-L652` → after: `L169-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L169-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/146.js#L169-L243) · [Before (L629-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/146.js#L629-L652)

```diff
-       } = (0, mI.D)(), [gI, eI] = (0, pI.useState)(null);
-       return (0, xI.jsxs)("div", {
-         className: "SchematicListWindow",
-         children: [null === gI && (0, xI.jsxs)(xI.Fragment, {
-           children: [(0, xI.jsx)(uI.b, {
-             role: "heading",
-             "aria-level": 1,
-             children: EI("worldBuilder:schematicList")
-           }), (0, xI.jsxs)("div", {
-             className: "SchematicPopupBody",
-             children: [(0, xI.jsx)("h2", {
-               className: "SchematicPopupSubtitle",
-               children: EI("worldBuilder:clickSchematicForOptions")
-             }), (0, xI.jsx)(MI.d, {
-               level: 2,
-               className: "SchematicPopupSchematicListContainer",
- ... (8 more removed lines; see GitHub link above)
+       } = (0, HO.E)(), {
+         userContext: kO
+       } = (0, uO.d)(), [QO, LO] = (0, TO.useState)(null), [gO, zO] = (0, TO.useState)(0), [EO, PO] = (0, TO.useState)(null), [xO, XO] = (0, TO.useState)(!1), [pO, CO] = (0, TO.useState)(null), ZO = "ok" === (null === QO || void 0 === QO ? void 0 : QO.outcome) ? QO.agreement.versi … [truncated]
+         PO(ZO)
+       }), [ZO]), sO = () => {
+         zO((OO => OO + 1))
+       }, AO = "refused" === (null === pO || void 0 === pO ? void 0 : pO.kind) ? "ok" === (null === QO || void 0 === QO ? void 0 : QO.outcome) && (QO.agreement.version === pO.version ? "creatorMonetise:acceptFailed" : "creatorMonetise:agreementReplaced") : pO && "creatorMonetise:a … [truncated]
+       (0, TO.useEffect)((() => {
+         let OO = !0;
+         return LO(null), aO.f.load(kO).then((DO => {
+           OO && LO(DO)
+         })).catch((() => {
+           OO && LO({
+             outcome: "failed"
+           })
+         })), () => {
+ ... (59 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L667-L678` → after: `L249-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L249-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/146.js#L249-L254) · [Before (L667-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/146.js#L667-L678)

```diff
- 
-     function PI(II) {
-       let {
-         ownedSchematics: JI,
-         currentWorldSchematicId: iI,
-         onClose: pI
-       } = II;
-       rI.NotificationProvider.showCustomPopup({
-         body: II => (0, xI.jsx)(eI, {
-           ownedSchematics: JI,
-           currentWorldSchematicId: iI,
-           onClose: II
+     const lO = [{
+         id: "Products",
+         icon: (0, wO.jsx)("img", {
+           src: iO.b[0],
+           alt: "",
+           draggable: !1
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L680-L682` → after: `L256-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L256-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/146.js#L256-L279) · [Before (L680-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/146.js#L680-L682)

```diff
-         middleScreenPopupClassName: "SchematicPopup",
-         onClose: pI,
-         unlockPointerKey: "schematicListPopup"
+         titleKey: "creatorMonetise:productsTitle",
+         bodyKey: "creatorMonetise:productsBody"
+       }, {
+         id: "Memberships",
+         icon: (0, wO.jsx)(yO.f, {}),
+         titleKey: "creatorMonetise:membershipsTitle",
+         bodyKey: "creatorMonetise:membershipsBody"
+       }],
+       dO = ["accountLogin", "creatorRank"];
+ 
+     function qO() {
+       const {
+         t: OO
+       } = (0, HO.E)(), {
+         userContext: DO
+       } = (0, uO.d)(), MO = DO.isLoggedIn();
+ ... (8 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L702` → after: `L285-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L285-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/146.js#L285-L286) · [Before (L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/146.js#L702)

```diff
-         game: JI
+         status: DO,
+         isOwn: MO
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L704-L725` → after: `L288-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L288-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/146.js#L288-L318) · [Before (L704-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/146.js#L704-L725)

```diff
-       const iI = (0, wI.is99NightsCrazyGamesBundle)() ? "large" : "small",
-         pI = (0, MI.e)(JI, iI),
-         kI = (0, gI.c)(pI),
-         eI = void 0 !== kI.blurhash;
-       return (0, xI.jsxs)("div", {
-         className: "SchematicImageContainer",
-         children: [kI.isLoading && !eI && (0, xI.jsx)(EI.d, {
-           loaderType: "Secondary"
-         }), !kI.failed && (null !== kI.src || eI) && (0, xI.jsx)("div", {
-           className: rI()("SchematicImage", uI.g, {
-             SchematicImageFadeIn: kI.fadeIn && !eI
-           }),
-           style: (0, uI.e)(kI),
-           children: (0, xI.jsx)(uI.d, {
-             image: kI
-           })
- ... (6 more removed lines; see GitHub link above)
+       const {
+         t: TO
+       } = (0, HO.E)();
+       return (0, wO.jsx)("ul", {
+         className: "StudioMonetiseRequirementList",
+         children: dO.map((OO => {
+           const SO = DO.requirements[OO];
+           return (0, wO.jsxs)(EO.b, {
+             level: 2,
+             surface: "card",
+             as: "li",
+             className: AO()("StudioMonetiseRequirement", {
+               StudioMonetiseRequirementMet: SO
+             }),
+             children: [(0, wO.jsx)("span", {
+               className: "StudioMonetiseRequirementIcon",
+ ... (15 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L749-L753` → after: `L324-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L324-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/146.js#L324-L326) · [Before (L749-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/146.js#L749-L753)

```diff
-         folderName: JI,
-         onTexturePackUpdated: rI,
-         disabled: LI = !1,
-         maxFileSizeMb: XI,
-         packOwner: HI
+         status: DO,
+         isOwn: MO,
+         onAccepted: SO
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L757-L842` → after: `L330-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L330-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/146.js#L330-L349) · [Before (L757-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/146.js#L757-L842)

```diff
-       } = (0, wI.D)(), [hI, ZI] = (0, pI.useState)(!1), [KI, yI] = (0, pI.useState)(null), [cI, nI] = (0, pI.useState)(null), CI = (0, pI.useRef)(null);
-       async function FI(II) {
-         ZI(!0);
-         try {
-           const JI = await (0, MI.n)(II);
-           if ("customGame" === HI && (0, uI.n)(JI)) return void yI(qI(uI.e));
-           if (void 0 !== XI) {
-             const II = JSON.stringify(JI).length / 1048576;
-             if (II > XI) return void yI(qI("customTexturePack:packTooBig", {
-               size: II.toFixed(1),
-               max: XI
-             }))
-           }
-           yI(null), nI(null), rI(JI), CI.current = JI,
-             function(II, JI) {
-               const pI = II.modelOverrides;
- ... (70 more removed lines; see GitHub link above)
+       } = (0, HO.E)(), [kO, QO] = (0, TO.useState)(!1), [LO, zO] = (0, TO.useState)(!1), [PO, xO] = (0, TO.useState)(!1), XO = null !== DO.agreement, pO = function(OO) {
+         return 0 === OO ? null : 1 === OO ? "creatorMonetise:acceptNeedsOne" : "creatorMonetise:acceptNeedsBoth"
+       }(XO ? 0 : dO.filter((OO => !DO.requirements[OO])).length), {
+         userContext: CO
+       } = (0, uO.d)(), ZO = MO && null === pO;
+       (0, TO.useEffect)((() => {
+         if (ZO && RO) return aO.f.prefetch(CO)
+       }), [ZO, CO]);
+       return (0, wO.jsxs)(wO.Fragment, {
+         children: [(0, wO.jsxs)(EO.b, {
+           level: 2,
+           surface: "panel",
+           as: "section",
+           className: "StudioMonetiseOnboarding",
+           children: [(0, wO.jsx)(YO.J, {}), (0, wO.jsxs)("header", {
+             className: "StudioMonetiseHero",
+ ... (4 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L844-L846` → after: `L351-L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L351-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/146.js#L351-L353) · [Before (L844-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/146.js#L844-L846)

```diff
-             }), (0, DI.jsx)("div", {
-               className: "CustomTextureFolderUploadInstructions Active",
-               children: JI
+             }), (0, wO.jsx)("h1", {
+               className: "StudioMonetiseHeroTitle",
+               children: MO ? IO("creatorMonetise:onboardingTitle") : (0, aO.i)(IO, DO)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L848-L856` → after: `L355-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L355-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/146.js#L355-L402) · [Before (L848-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/146.js#L848-L856)

```diff
-           }), !hI && (VI || !JI) && (0, DI.jsxs)(DI.Fragment, {
-             children: [(0, DI.jsx)("div", {
-               className: "CustomTextureFolderUploadIcon",
-               children: (0, DI.jsx)(xI.d, {
-                 name: "up-from-bracket"
-               })
-             }), (0, DI.jsx)("div", {
-               className: "CustomTextureFolderUploadInstructions",
-               children: qI((0, PI.e)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
+           }), (0, wO.jsx)("ul", {
+             className: "StudioMonetisePerks",
+             children: lO.map((OO => {
+               let {
+                 id: DO,
+                 icon: MO,
+                 titleKey: TO,
+                 bodyKey: SO
+               } = OO;
+               return (0, wO.jsxs)(EO.b, {
+                 level: 2,
+                 surface: "card",
+                 as: "li",
+                 className: "StudioMonetisePerk",
+                 children: [(0, wO.jsx)("span", {
+                   className: "StudioMonetisePerkIcon",
+ ... (32 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L868-L879` → after: `L413-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L413-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/146.js#L413-L416) · [Before (L868-L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/146.js#L868-L879)

```diff
-   },
-   8083: (II, JI, iI) => {
-     iI.d(JI, {
-       c: () => uI,
-       e: () => MI
-     });
-     var pI = iI(66),
-       rI = iI(2008),
-       mI = iI(1566),
-       EI = iI(114),
-       gI = iI(6138),
-       wI = iI(1453);
+     var cO = MO(1804),
+       JO = MO(7753),
+       BO = MO(9398),
+       mO = MO(9777);
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L881-L882` → after: `L418-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L418-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/146.js#L418-L421) · [Before (L881-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/146.js#L881-L882)

```diff
-     function MI() {
-       return !(0, EI.isMobile)()
+     function FO(OO, DO) {
+       const MO = new Set(OO);
+       for (const TO of DO) MO.add(TO.product.schematicId);
+       return [...MO]
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L887-L889` → after: `L426-L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L426-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/146.js#L426-L431) · [Before (L887-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/146.js#L887-L889)

```diff
-         disabled: JI,
-         openFolderPicker: iI,
-         onFiles: EI
+         game: {
+           schematicId: DO,
+           items: MO
+         },
+         assets: TO,
+         onProduct: SO
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L893-L911` → after: `L435-L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L435-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/146.js#L435-L518) · [Before (L893-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/146.js#L893-L911)

```diff
-       } = (0, mI.D)(), xI = (0, pI.useRef)(null);
-       return (0, wI.jsxs)("div", {
-         className: "PackPickButtons",
-         "data-pad-mouse-only": !0,
-         children: [(0, wI.jsx)("input", {
-           ref: xI,
-           type: "file",
-           accept: ".zip,application/zip",
-           hidden: !0,
-           onChange: function(II) {
-             const JI = Array.from(II.target.files);
-             II.target.value = "", EI(JI)
-           }
-         }), MI() && (0, wI.jsx)(rI.g, {
-           disabled: JI,
-           onClick: iI,
- ... (3 more removed lines; see GitHub link above)
+       } = (0, HO.E)(), [{
+         product: uO,
+         gameName: kO,
+         ownerName: aO
+       }] = MO;
+       return (0, wO.jsxs)("li", {
+         className: "StudioMonetiseQueueGame",
+         children: [(0, wO.jsxs)(zO.LinkPreserveSearch, {
+           className: "StudioMonetiseLink StudioMonetiseArrowLink",
+           to: (0, pO.d)(DO),
+           children: [IO("creatorMonetise:queueOpen", {
+             game: null !== kO && void 0 !== kO ? kO : DO,
+             creator: null !== aO && void 0 !== aO ? aO : uO.ownerDbId
+           }), (0, wO.jsx)(gO.b, {
+             name: "arrow-right"
+           })]
+ ... (68 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L913` → after: `L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/146.js#L520) · [Before (L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/146.js#L913)

```diff
-             (0, gI.f)(xI.current)
+             null !== QO.cursor && SO(QO.cursor)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L915` → after: `L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/146.js#L522) · [Before (L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/146.js#L915)

```diff
-           children: uI("general:chooseZip")
+           children: kO("creatorMonetise:queueMore")
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L939-L962` → after: `L528-L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L528-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/146.js#L528-L544) · [Before (L939-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/146.js#L939-L962)

```diff
-       var II;
-       const [, JI] = (0, mI.useReducer)((II => II + 1), 0);
- 
-       function iI(II) {
-         uI.c.setFromJson(II, "player");
-         const iI = uI.c.saveTexturePack(),
-           pI = uI.c.toJson();
-         iI.then((II => {
-           II && (0, eI.c)(pI)
-         })), JI()
-       }
-       async function EI(II) {
-         if (uI.c.getId() !== II.metaData.id) {
-           if (uI.c.getId() === rI.o.CUSTOM && uI.c.getFromFolderName()) {
-             const II = xI.NotificationProvider.showPromptPopup({
-               title: "settingsMenu:loseChangesTitle",
- ... (8 more removed lines; see GitHub link above)
+       const {
+         t: OO
+       } = (0, HO.E)(), {
+         dbId: DO
+       } = (0, SO.z)(), {
+         userContext: MO
+       } = (0, uO.d)(), gO = (0, aO.l)(DO, {
+         refresh: !0
+       }), [zO, EO] = (0, TO.useState)(!1), PO = void 0 === DO, xO = "loaded" === gO.kind && ("monetiseManage" === gO.status.tab || "monetiseRevoked" === gO.status.tab && !PO), XO = (0, QO.q)(DO, xO), pO = PO && MO.playerHasRank("developer"), CO = function(OO, DO) {
+         const {
+           userContext: MO,
+           isUserContextUpdating: SO
+         } = (0, uO.d)(), [HO, IO] = (0, BO.h)((async () => {
+           const OO = await (0, QO.c)(MO, null);
+           return {
+             ...OO,
+ ... (1 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L964` → after: `L546-L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L546-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/146.js#L546-L578) · [Before (L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/146.js#L964)

```diff
-           iI(II)
+         }), [MO], OO && !SO, "Failed to load the creator product review queue", {
+           keepOnReload: () => !0
+         }), [kO, aO] = (0, TO.useState)(!1);
+         return {
+           state: HO,
+           loadingMore: kO,
+           loadMore: OO => {
+             aO(!0), (0, QO.c)(MO, OO).then((OO => {
+               IO((DO => ({
+                 items: [...DO.items, ...OO.items],
+                 cursor: OO.cursor,
+                 games: FO(DO.games, OO.items)
+               })))
+             })).catch((OO => {
+               console.error("Failed to load more of the creator product review queue", OO), cO.NotificationProvider.showAlertPopup({
+                 title: "creatorMonetise:queueFailed"
+ ... (17 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L966-L985` → after: `L580-L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L580-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/146.js#L580-L585) · [Before (L966-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/146.js#L966-L985)

```diff
-       }
-       const gI = pI.b,
-         wI = [gI, ...Object.values(rI.o).filter((II => II !== gI))];
-       return (0, PI.jsx)(PI.Fragment, {
-         children: (0, PI.jsxs)("div", {
-           className: "TexturePackCategory SettingsMenuRightInner",
-           children: [(0, PI.jsx)("div", {
-             className: "TexturePackList",
-             children: wI.map((II => (0, PI.jsx)(LI, {
-               id: II,
-               isSelected: II === uI.c.getId(),
-               setSelected: EI
-             }, II)))
-           }), uI.c.getId() === rI.o.CUSTOM && (0, PI.jsx)(kI.c, {
-             folderName: null !== (II = uI.c.getFromFolderName()) && void 0 !== II ? II : null,
-             onTexturePackUpdated: function(II) {
- ... (4 more removed lines; see GitHub link above)
+       }(pO, XO.onProduct), [ZO, KO] = (0, TO.useState)(!1);
+       if (!ZO && "loaded" === CO.state.status && CO.state.data.games.length > 0 && KO(!0), "loading" === gO.kind || pO && "loading" === CO.state.status) return (0, wO.jsx)("div", {
+         className: "StudioPage",
+         children: (0, wO.jsx)("div", {
+           className: "StudioPageLoader AnimFadeIn",
+           children: (0, wO.jsx)(IO.c, {})
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L987-L1020` → after: `L587-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L587-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/146.js#L587-L606) · [Before (L987-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/146.js#L987-L1020)

```diff
-       })
-     }
- 
-     function LI(II) {
-       let {
-         id: JI,
-         isSelected: iI,
-         setSelected: EI,
-         disabled: uI = !1
-       } = II;
-       const [xI, kI] = (0, mI.useState)(!0), [eI, DI] = (0, mI.useState)(""), [LI, XI] = (0, mI.useState)(""), [HI, qI] = (0, mI.useState)(""), hI = (0, mI.useRef)({});
-       return (0, mI.useEffect)((() => {
-         (0, pI.l)(JI).then((II => {
-           var JI;
-           II && (hI.current = II, kI(!1), DI(hI.current.metaData.name), XI(hI.current.metaData.author), qI(null !== (JI = hI.current.metaData.previewImage) && void 0 !== JI ? JI : ""))
-         })).catch((II => {
- ... (18 more removed lines; see GitHub link above)
+       });
+       if ("error" === gO.kind) return (0, wO.jsx)("div", {
+         className: "StudioPage",
+         children: (0, wO.jsx)("div", {
+           className: "StudioPageMessage AnimFadeIn",
+           children: OO("creatorMonetise:failedToLoad")
+         })
+       });
+       const {
+         status: sO
+       } = gO, AO = (0, wO.jsx)(oO, {
+         load: CO
+       });
+       return (0, wO.jsxs)("div", {
+         className: "StudioPage StudioMonetise AnimFadeIn",
+         children: [pO && ZO && AO, "monetiseOnboarding" === sO.tab && (0, wO.jsx)(rO, {
+ ... (4 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1022-L1031` → after: `L608-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L608-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/146.js#L608-L617) · [Before (L1022-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/146.js#L1022-L1031)

```diff
-         }), xI && (0, PI.jsx)("div", {
-           className: "TexturePackName",
-           children: (0, PI.jsx)(MI.d, {})
-         }), !xI && eI && (0, PI.jsx)("div", {
-           className: "TexturePackName",
-           children: eI
-         }), !xI && LI && (0, PI.jsx)("div", {
-           className: "TexturePackAuthor",
-           children: LI
-         })]
+         }), "monetiseRevoked" === sO.tab && PO && (0, wO.jsx)(kO.b, {
+           status: sO
+         }), xO && (0, wO.jsx)(UO, {
+           owner: PO ? null : sO,
+           justAccepted: PO && zO,
+           state: XO.state
+         }), null === sO.tab && !pO && (0, wO.jsx)("div", {
+           className: "StudioPageMessage",
+           children: OO("creatorMonetise:notOpenYet")
+         }), pO && !ZO && AO]
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1035` → after: `L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/146.js#L621) · [Before (L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/146.js#L1035)

```diff
-   8077: (II, JI, iI) => {
+   7836: (OO, DO, MO) => {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1037-L1039` → after: `L623-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L623-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/146.js#L623-L628) · [Before (L1037-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/146.js#L1037-L1039)

```diff
-       c: () => gI,
-       g: () => EI,
-       j: () => mI
+       d: () => EO,
+       f: () => gO,
+       h: () => aO,
+       i: () => zO,
+       l: () => QO,
+       p: () => LO
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1041-L1053` → after: `L630-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L630-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/146.js#L630-L692) · [Before (L1041-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/146.js#L1041-L1053)

```diff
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
-     function EI(II) {
-       return null === II.file ? null : II.line > 0 ? `${II.file}:${II.line}` : II.file
-     }
+     var TO = MO(63),
+       SO = MO(1989),
+       HO = MO(4750),
+       IO = MO(1410);
+     const uO = {
+         kind: "loading"
+       },
+       kO = "own";
+     const aO = new class {
+       constructor() {
+         this.states = new Map, this.listeners = new Set, this.fetching = new Set, this.generations = new Map, this.userContext = null
+       }
+       getState() {
+         return this.states
+       }
+       subscribe(OO) {
+ ... (47 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1056-L1059` → after: `L695-L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L695-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/146.js#L695-L705) · [Before (L1056-L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/146.js#L1056-L1059)

```diff
-       const JI = new Map(II.map((II => [wI(II).join("."), II])));
-       if (0 === JI.size) return [];
-       const iI = uI([...JI.values()]);
-       return 0 === iI[0].length ? [] : iI
+       var DO;
+       let {
+         refresh: MO = !1
+       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const {
+         userContext: SO,
+         isUserContextUpdating: QO
+       } = (0, IO.d)(), LO = null !== OO && void 0 !== OO ? OO : kO, gO = (0, HO.b)(aO);
+       return (0, TO.useEffect)((() => {
+         QO || aO.load(SO, LO, MO)
+       }), [SO, QO, LO, MO]), null !== (DO = gO.get(LO)) && void 0 !== DO ? DO : uO
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1062-L1063` → after: `L708-L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L708-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/146.js#L708-L710) · [Before (L1062-L1063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/146.js#L1062-L1063)

```diff
-     function wI(II) {
-       return rI.map((JI => JI(II)))
+     function LO(OO, DO) {
+       const MO = QO();
+       return DO || !OO ? DO : "loaded" === MO.kind ? null !== MO.status.tab : null
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1065-L1076` → after: `L712-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L712-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/146.js#L712-L714) · [Before (L1065-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/146.js#L1065-L1076)

```diff
-     const MI = rI.map((II => new Set(pI.g.map(II)).size));
- 
-     function uI(II) {
-       const JI = rI.map((JI => new Set(II.map(JI)))),
-         iI = JI.reduce(((II, JI) => II * JI.size), 1),
-         pI = JI.every(((II, JI) => 1 === II.size || II.size === MI[JI]));
-       if (iI === II.length && pI) return [rI.filter(((II, iI) => 1 === JI[iI].size)).map((JI => JI(II[0])))];
-       let mI = null;
-       for (let EI = 0; EI < rI.length; EI++) {
-         if (1 === JI[EI].size) continue;
-         const iI = xI(II, rI[EI]).flatMap(uI);
-         (null === mI || iI.length < mI.length) && (mI = iI)
+     const gO = new class {
+       constructor() {
+         this.prefetched = null
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1078-L1079` → after: `L716-L741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L716-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/146.js#L716-L741) · [Before (L1078-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/146.js#L1078-L1079)

```diff
-       return mI
-     }
+       prefetch(OO) {
+         const DO = {
+           userContext: OO,
+           response: this.fetch(OO)
+         };
+         this.prefetched = DO;
+         const MO = () => {
+           this.prefetched === DO && (this.prefetched = null)
+         };
+         return DO.response.then((OO => {
+           "ok" !== OO.outcome && MO()
+         }), MO), MO
+       }
+       load(OO) {
+         const DO = this.prefetched;
+         return this.prefetched = null, (null === DO || void 0 === DO ? void 0 : DO.userContext) === OO ? DO.response : this.fetch(OO)
+ ... (10 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1082-L1088` → after: `L744-L754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L744-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/146.js#L744-L754) · [Before (L1082-L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/146.js#L1082-L1088)

```diff
-       const iI = new Map;
-       for (const rI of II) {
-         var pI;
-         const II = JI(rI);
-         iI.set(II, [...null !== (pI = iI.get(II)) && void 0 !== pI ? pI : [], rI])
-       }
-       return [...iI.values()]
+       var MO;
+       return OO("creatorMonetise:creatorTitle", {
+         name: null !== (MO = DO.name) && void 0 !== MO ? MO : DO.dbId
+       })
+     }
+     async function EO(OO, DO) {
+       return await SO.d.makeSocialApiRequest("/social/creator-monetisation/accept", OO, {
+         agreementVersion: DO
+       }, {
+         retries: 1
+       })
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1091` → after: `L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/146.js#L757) · [Before (L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/146.js#L1091)

```diff
-   38295: (II, JI, iI) => {
+   9398: (OO, DO, MO) => {
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1093` → after: `L759-L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L759-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/146.js#L759-L760) · [Before (L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/146.js#L1093)

```diff
-       d: () => uI,
+       b: () => IO,
+       f: () => HO,
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1096-L1102` → after: `L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/146.js#L763) · [Before (L1096-L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/146.js#L1096-L1102)

```diff
-     var pI = iI(1639),
-       rI = (iI(66), iI(1427)),
-       mI = iI.n(rI),
-       EI = iI(7172),
-       gI = iI(453),
-       wI = iI(1566),
-       MI = iI(1453);
+     var TO = MO(63);
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1104` → after: `L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/146.js#L765) · [Before (L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/146.js#L1104)

```diff
-     function uI(II) {
+     function SO(OO, DO, MO, SO) {
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1106-L1184` → after: `L767-L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L767-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/146.js#L767-L795) · [Before (L1106-L1184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/146.js#L1106-L1184)

```diff
-         value: JI,
-         onChange: iI,
-         showAll: rI,
-         disabled: uI = !1
-       } = II;
-       const {
-         t: xI
-       } = (0, wI.D)();
-       return (0, MI.jsxs)("div", {
-         className: mI()("BloxdForm GamemodeForm", {
-           BasicOptions: !rI
-         }),
-         children: [(0, MI.jsx)("div", {
-           className: "SectionTitle",
-           children: xI("classic:defaultGamemode")
-         }), (0, MI.jsx)(pI.d, {
- ... (63 more removed lines; see GitHub link above)
+         keepOnReload: HO
+       } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
+       const [IO, uO] = (0, TO.useState)({
+         status: "loading"
+       });
+       (0, TO.useEffect)((() => {
+         if (!MO) return;
+         let DO = !1;
+         return uO((OO => "loaded" === OO.status && !0 === (null === HO || void 0 === HO ? void 0 : HO(OO.data)) ? OO : {
+           status: "loading"
+         })), OO().then((OO => {
+           DO || uO({
+             status: "loaded",
+             data: OO
+           })
+         })).catch((OO => {
+ ... (13 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1187-L1188` → after: `L798-L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L798-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/146.js#L798-L799) · [Before (L1187-L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/146.js#L1187-L1188)

```diff
-     function rI(II, JI) {
-       return EI(mI(II), mI(JI))
+     function HO(OO, DO, MO, TO) {
+       return SO(OO, DO, MO, TO)[0]
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1191-L1211` → after: `L802-L804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L802-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/146.js#L802-L804) · [Before (L1191-L1211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/146.js#L1191-L1211)

```diff
-     function mI(II) {
-       var JI, iI, pI, rI, mI;
-       return {
-         textureOverrides: null !== (JI = II.textureOverrides) && void 0 !== JI ? JI : {},
-         modelOverrides: null !== (iI = II.modelOverrides) && void 0 !== iI ? iI : {},
-         skyBoxes: null !== (pI = II.skyBoxes) && void 0 !== pI ? pI : {},
-         customCss: null !== (rI = II.customCss) && void 0 !== rI ? rI : {
-           fontFaces: [],
-           classStyles: {}
-         },
-         animations: null !== (mI = II.animations) && void 0 !== mI ? mI : {}
-       }
-     }
- 
-     function EI(II, JI) {
-       if (II === JI) return !0;
- ... (5 more removed lines; see GitHub link above)
+     function IO() {
+       for (var OO = arguments.length, DO = new Array(OO), MO = 0; MO < OO; MO++) DO[MO] = arguments[MO];
+       return DO.some((OO => "error" === OO.status)) ? "error" : DO.some((OO => "loading" === OO.status)) ? "loading" : "ready"
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1218` → after: `L807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/146.js#L807) · [Before (L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/146.js#L1218)

```diff
-   8092: (II, JI, iI) => {
+   7884: (OO, DO, MO) => {
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1220-L1221` → after: `L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/146.js#L809) · [Before (L1220-L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/146.js#L1220-L1221)

```diff
-       c: () => EI,
-       e: () => gI
+       d: () => kO
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1223-L1231` → after: `L811-L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L811-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/146.js#L811-L815) · [Before (L1223-L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/146.js#L1223-L1231)

```diff
-     var pI = iI(3070),
-       rI = iI(8096);
-     let mI = null;
- 
-     function EI(II) {
-       mI = {
-         pack: II.metaData.id === pI.b ? null : II
-       }
-     }
+     var TO = MO(63),
+       SO = MO(1348),
+       HO = MO.n(SO),
+       IO = MO(7035),
+       uO = MO(1386);
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1234` → after: `L818-L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L818-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/146.js#L818-L839) · [Before (L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/146.js#L1234)

```diff
-       return !(null === mI || !(0, rI.f)(mI.pack, II)) && (mI = null, !0)
+       let {
+         children: DO,
+         className: MO,
+         padDefaultFocus: SO = !1,
+         onScrolledToEnd: kO
+       } = OO;
+       const aO = (0, TO.useRef)(null),
+         {
+           after: QO
+         } = (0, IO.e)(aO, "y");
+       return (0, TO.useEffect)((() => {
+         QO || null === kO || void 0 === kO || kO()
+       }), [QO, kO]), (0, uO.jsx)("div", {
+         ref: aO,
+         className: HO()("ScrollToEndText", MO, {
+           ScrollToEndTextMoreBelow: QO
+ ... (6 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1237` → after: `L842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/146.js#L842) · [Before (L1237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/146.js#L1237)

```diff
-   38283: () => {}
+   7846: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/147.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/147.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39)

#### 1. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L4-L54` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/147.js#L4) · [Before (L4-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/147.js#L4-L54)

```diff
-   8038: (II, JI, iI) => {
-     var pI = iI(8047);
- 
-     function rI() {}
- 
-     function mI() {}
-     mI.resetWarningCache = rI, II.exports = function() {
-       function II(II, JI, iI, rI, mI, EI) {
-         if (EI !== pI) {
-           var gI = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
-           throw gI.name = "Invariant Violation", gI
-         }
-       }
- 
-       function JI() {
-         return II
- ... (35 more removed lines; see GitHub link above)
+   7848: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L59-L175` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/147.js#L8) · [Before (L59-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/147.js#L59-L175)

```diff
-     var pI = iI(66),
-       rI = iI(1857),
-       mI = iI(1566),
-       EI = iI(2021),
-       gI = iI(6557),
-       wI = iI(7989),
-       MI = iI(1639),
-       uI = iI(1674),
-       xI = iI(1453);
- 
-     function kI(II) {
-       let {
-         loading: JI,
-         schematics: iI,
-         onSchematicPicked: pI,
-         selectedSchematicIdList: rI = [],
- ... (101 more removed lines; see GitHub link above)
+     var TO = MO(1348),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L177-L183` → after: `L10-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/147.js#L10-L16) · [Before (L177-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/147.js#L177-L183)

```diff
-       mI = iI(1908),
-       EI = iI(2021),
-       gI = iI(5288),
-       wI = iI(870),
-       MI = iI(5222),
-       uI = iI(6590),
-       xI = iI(1453);
+       HO = MO(1844),
+       IO = MO(1951),
+       uO = MO(5102),
+       kO = MO(761),
+       aO = MO(5038),
+       QO = MO(6510),
+       LO = MO(1386);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L190-L191` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/147.js#L23-L24) · [Before (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/147.js#L190-L191)

```diff
-         pI = (0, MI.e)(JI, iI),
-         kI = (0, gI.c)(pI),
+         TO = (0, aO.f)(DO, MO),
+         gO = (0, uO.h)(TO),
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L195` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/147.js#L28) · [Before (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/147.js#L195)

```diff
-         children: [kI.isLoading && !eI && (0, xI.jsx)(EI.d, {
+         children: [gO.isLoading && !zO && (0, LO.jsx)(IO.c, {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L198` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/147.js#L31) · [Before (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/147.js#L198)

```diff
-           className: rI()("SchematicImage", uI.g, {
+           className: SO()("SchematicImage", QO.i, {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L207` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/147.js#L40) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/147.js#L207)

```diff
-           children: (0, xI.jsx)(mI.d, {
+           children: (0, LO.jsx)(HO.b, {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L214` → after: `L47-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L47-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/147.js#L47-L235) · [Before (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/147.js#L214)

```diff
-   8070: (II, JI, iI) => {
+   7844: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       default: () => AO
+     });
+     MO(7846);
+     var TO = MO(63),
+       SO = MO(1348),
+       HO = MO.n(SO),
+       IO = MO(383),
+       uO = MO(1309),
+       kO = MO(372),
+       aO = MO(1489),
+       QO = MO(1410),
+       LO = MO(1989),
+       gO = MO(7848),
+       zO = MO(1940),
+ ... (173 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L216` → after: `L237-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L237-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/147.js#L237-L238) · [Before (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/147.js#L216)

```diff
-       c: () => LI
+       e: () => IO,
+       i: () => HO
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L218-L230` → after: `L240-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L240-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/147.js#L240-L241) · [Before (L218-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/147.js#L218-L230)

```diff
-     var pI = iI(66),
-       rI = iI(1427),
-       mI = iI.n(rI),
-       EI = iI(8028),
-       gI = iI(2021),
-       wI = iI(1566),
-       MI = iI(6179),
-       uI = iI(6345),
-       xI = iI(1908),
-       kI = iI(6187),
-       eI = iI(8077),
-       PI = iI(8083),
-       DI = iI(1453);
+     var TO = MO(2028),
+       SO = MO(1386);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L234-L238` → after: `L245-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L245-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/147.js#L245-L246) · [Before (L234-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/147.js#L234-L238)

```diff
-         folderName: JI,
-         onTexturePackUpdated: rI,
-         disabled: LI = !1,
-         maxFileSizeMb: XI,
-         packOwner: HI
+         thumbnail: DO,
+         name: MO
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L294-L307` → after: `L249-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L249-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/147.js#L249-L251) · [Before (L294-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/147.js#L294-L307)

```diff
-         className: "CustomTexturePackContainer",
-         children: [(0, DI.jsxs)("div", {
-           className: "CustomTextureWarning",
-           children: [qI("settingsMenu:customTextureWarning"), ".", (0, DI.jsx)("br", {}), qI("settingsMenu:viewDocumentation"), ":", " ", (0, DI.jsx)("a", {
-             href: "https://github.com/Bloxdy/texturePacks",
-             target: "_blank",
-             rel: "noreferrer",
-             children: "github.com/Bloxdy/texturePacks"
-           })]
-         }), KI && (0, DI.jsxs)("div", {
-           className: "CustomTextureError",
-           children: [qI("general:error"), ": ", KI]
-         }), cI && (0, DI.jsx)("div", {
-           className: "CustomTextureError",
+         className: "StudioTableGameCell",
+         children: [(0, SO.jsx)("div", {
+           className: "StudioTableThumbnail",
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L309-L349` → after: `L253-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L253-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/147.js#L253-L255) · [Before (L309-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/147.js#L309-L349)

```diff
-         }), (0, DI.jsxs)("div", {
-           ...NI({
-             className: mI()("CustomTextureFolderUpload", {
-               ActiveDrag: VI,
-               Disabled: LI
-             })
-           }),
-           children: [(0, DI.jsx)("input", {
-             ...AI({
-               webkitdirectory: "true"
-             })
-           }), hI && (0, DI.jsx)("div", {
-             className: "CustomTextureFolderUploadLoading",
-             children: (0, DI.jsx)(gI.d, {})
-           }), !hI && !VI && JI && (0, DI.jsxs)(DI.Fragment, {
-             children: [(0, DI.jsx)("div", {
- ... (25 more removed lines; see GitHub link above)
+         }), (0, SO.jsx)("span", {
+           className: "StudioTableGameName",
+           children: MO
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L372-L374` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/147.js#L262) · [Before (L372-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/147.js#L372-L374)

```diff
-         disabled: JI,
-         openFolderPicker: iI,
-         onFiles: EI
+         game: DO
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L376-L401` → after: `L264-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L264-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/147.js#L264-L267) · [Before (L376-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/147.js#L376-L401)

```diff
-       const {
-         t: uI
-       } = (0, mI.D)(), xI = (0, pI.useRef)(null);
-       return (0, wI.jsxs)("div", {
-         className: "PackPickButtons",
-         "data-pad-mouse-only": !0,
-         children: [(0, wI.jsx)("input", {
-           ref: xI,
-           type: "file",
-           accept: ".zip,application/zip",
-           hidden: !0,
-           onChange: function(II) {
-             const JI = Array.from(II.target.files);
-             II.target.value = "", EI(JI)
-           }
-         }), MI() && (0, wI.jsx)(rI.g, {
- ... (10 more removed lines; see GitHub link above)
+       return (0, SO.jsx)("img", {
+         className: "StudioTableThumbnailImage",
+         src: (0, TO.n)(DO),
+         alt: ""
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L405` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/147.js#L271) · [Before (L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/147.js#L405)

```diff
-   8065: (II, JI, iI) => {
+   7851: (OO, DO, MO) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L407-L408` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/147.js#L273) · [Before (L407-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/147.js#L407-L408)

```diff
-       e: () => DI,
-       h: () => LI
+       b: () => uO
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L410-L413` → after: `L275-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L275-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/147.js#L275-L276) · [Before (L410-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/147.js#L410-L413)

```diff
-     var pI = iI(6179),
-       rI = iI(3070),
-       mI = iI(66),
-       EI = iI(1427),
+     var TO = MO(63),
+       SO = MO(1348),
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L415-L473` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/147.js#L278) · [Before (L415-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/147.js#L415-L473)

```diff
-       wI = iI(1639),
-       MI = iI(2021),
-       uI = iI(6171),
-       xI = iI(1857),
-       kI = iI(8070),
-       eI = iI(8092),
-       PI = iI(1453);
- 
-     function DI() {
-       var II;
-       const [, JI] = (0, mI.useReducer)((II => II + 1), 0);
- 
-       function iI(II) {
-         uI.c.setFromJson(II, "player");
-         const iI = uI.c.saveTexturePack(),
-           pI = uI.c.toJson();
- ... (43 more removed lines; see GitHub link above)
+       IO = MO(1386);
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L477-L480` → after: `L282-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L282-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/147.js#L282-L286) · [Before (L477-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/147.js#L477-L480)

```diff
-         id: JI,
-         isSelected: iI,
-         setSelected: EI,
-         disabled: uI = !1
+         columns: DO,
+         rows: MO,
+         getRowKey: SO,
+         renderRow: uO,
+         className: kO
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L482-L515` → after: `L288-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L288-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/147.js#L288-L299) · [Before (L482-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/147.js#L482-L515)

```diff
-       const [xI, kI] = (0, mI.useState)(!0), [eI, DI] = (0, mI.useState)(""), [LI, XI] = (0, mI.useState)(""), [HI, qI] = (0, mI.useState)(""), hI = (0, mI.useRef)({});
-       return (0, mI.useEffect)((() => {
-         (0, pI.l)(JI).then((II => {
-           var JI;
-           II && (hI.current = II, kI(!1), DI(hI.current.metaData.name), XI(hI.current.metaData.author), qI(null !== (JI = hI.current.metaData.previewImage) && void 0 !== JI ? JI : ""))
-         })).catch((II => {
-           console.warn(`Failed to fetch texture pack ${JI}`, II)
-         }))
-       }), [JI]), (0, PI.jsxs)(wI.d, {
-         level: 3,
-         "data-pad-focusable": !0,
-         "aria-disabled": uI || void 0,
-         className: gI()("TexturePack", {
-           Selected: iI,
-           Custom: JI === rI.o.CUSTOM,
-           Disabled: uI
- ... (18 more removed lines; see GitHub link above)
+       return (0, IO.jsxs)("table", {
+         className: HO()("Table", kO),
+         children: [(0, IO.jsx)("thead", {
+           children: (0, IO.jsx)("tr", {
+             children: DO.map((OO => (0, IO.jsx)("th", {
+               children: OO.header
+             }, OO.key)))
+           })
+         }), (0, IO.jsx)("tbody", {
+           children: MO.map(((OO, DO) => (0, IO.jsx)(TO.Fragment, {
+             children: uO(OO, DO)
+           }, SO(OO))))
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L520-L1143` → after: `L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/147.js#L304) · [Before (L520-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/147.js#L520-L1143)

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
- ... (608 more removed lines; see GitHub link above)
+   7846: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/148.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/148.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/148.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/148.js#L4)

```diff
-   39471: (II, JI, iI) => {
+   7848: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L6-L11` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/148.js#L6) · [Before (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/148.js#L6-L11)

```diff
-       e: () => LI,
-       h: () => XI,
-       j: () => wI,
-       m: () => uI,
-       p: () => kI,
-       t: () => DI
+       e: () => gO
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L13-L488` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/148.js#L8) · [Before (L13-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/148.js#L13-L488)

```diff
-     var pI = iI(66),
-       rI = iI(1683),
-       mI = iI(12);
-     let EI = !1;
-     const gI = new rI.b;
- 
-     function wI() {
-       const [II, JI] = (0, pI.useState)(EI);
-       return (0, pI.useEffect)((() => (JI(EI), gI.add(JI))), []), II
-     }
-     const MI = 800;
- 
-     function uI(II) {
-       return qI(II + MI)
-     }
-     const xI = 600;
- ... (460 more removed lines; see GitHub link above)
+     var TO = MO(1348),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L490-L496` → after: `L10-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/148.js#L10-L16) · [Before (L490-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/148.js#L490-L496)

```diff
-       mI = iI(1908),
-       EI = iI(2021),
-       gI = iI(5288),
-       wI = iI(870),
-       MI = iI(5222),
-       uI = iI(6590),
-       xI = iI(1453);
+       HO = MO(1844),
+       IO = MO(1951),
+       uO = MO(5102),
+       kO = MO(761),
+       aO = MO(5038),
+       QO = MO(6510),
+       LO = MO(1386);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L503-L504` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/148.js#L23-L24) · [Before (L503-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/148.js#L503-L504)

```diff
-         pI = (0, MI.e)(JI, iI),
-         kI = (0, gI.c)(pI),
+         TO = (0, aO.f)(DO, MO),
+         gO = (0, uO.h)(TO),
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L508` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/148.js#L28) · [Before (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/148.js#L508)

```diff
-         children: [kI.isLoading && !eI && (0, xI.jsx)(EI.d, {
+         children: [gO.isLoading && !zO && (0, LO.jsx)(IO.c, {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L511` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/148.js#L31) · [Before (L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/148.js#L511)

```diff
-           className: rI()("SchematicImage", uI.g, {
+           className: SO()("SchematicImage", QO.i, {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L520` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/148.js#L40) · [Before (L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/148.js#L520)

```diff
-           children: (0, xI.jsx)(mI.d, {
+           children: (0, LO.jsx)(HO.b, {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L527-L529` → after: `L47-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/148.js#L47-L49) · [Before (L527-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/148.js#L527-L529)

```diff
-   39038: (II, JI, iI) => {
-     iI.d(JI, {
-       e: () => mI
+   9514: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       default: () => qO
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L531-L546` → after: `L51-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L51-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/148.js#L51-L398) · [Before (L531-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/148.js#L531-L546)

```diff
-     var pI = iI(7082),
-       rI = iI(7064);
- 
-     function mI(II) {
-       let {
-         children: JI,
-         showing: iI,
-         globallyUniqueKey: mI,
-         alwaysMountChildren: EI = !1,
-         doGameplayStartStopOnShow: gI = !0,
-         keepsMovement: wI = !1
-       } = II;
-       return (0, rI.e)(!0, iI, mI, wI), (0, pI.b)(gI, iI), iI || EI ? JI : null
-     }
-   },
-   12637: (II, JI, iI) => {
+     MO(7846);
+     var TO = MO(63),
+       SO = MO(1348),
+       HO = MO.n(SO),
+       IO = MO(383),
+       uO = MO(1309),
+       kO = MO(372),
+       aO = MO(1301),
+       QO = MO(1489),
+       LO = MO(1989),
+       gO = MO(6529),
+       zO = MO(1410),
+       EO = MO(7848),
+       PO = MO(4848),
+       xO = MO(1940),
+       XO = MO(7018),
+ ... (332 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L549-L551` → after: `L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/148.js#L401) · [Before (L549-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/148.js#L549-L551)

```diff
-       g: () => PI,
-       j: () => eI,
-       n: () => kI
+       i: () => HO
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L553-L602` → after: `L403-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L403-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/148.js#L403-L434) · [Before (L553-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/148.js#L553-L602)

```diff
-     const pI = {
-       reason: "matchNotKept"
-     };
-     const rI = "replays/m/",
-       mI = "A-Za-z0-9_",
-       EI = new RegExp(`^${rI.replace(/\//g,"\\/")}\\d{8}\\/[${mI}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
-     var gI = iI(765),
-       wI = iI(2066),
-       MI = iI(121),
-       uI = iI(1488),
-       xI = iI(12644);
- 
-     function kI() {
-       const II = MI.currentUrl.getSearchParam(MI.MATCH_REPLAY_PARAM);
-       return null === II ? null : (MI.currentUrl.removeSearchParam(MI.MATCH_REPLAY_PARAM), function(II) {
-         return "string" === typeof II && EI.test(II)
- ... (34 more removed lines; see GitHub link above)
+     var TO = MO(2028),
+       SO = MO(1386);
+ 
+     function HO(OO) {
+       let {
+         thumbnail: DO,
+         name: MO
+       } = OO;
+       return (0, SO.jsxs)("div", {
+         className: "StudioTableGameCell",
+         children: [(0, SO.jsx)("div", {
+           className: "StudioTableThumbnail",
+           children: DO
+         }), (0, SO.jsx)("span", {
+           className: "StudioTableGameName",
+           children: MO
+ ... (16 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L606-L624` → after: `L438-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L438-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/148.js#L438-L444) · [Before (L606-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/148.js#L606-L624)

```diff
-     var pI = iI(12),
-       rI = iI(3044),
-       mI = iI(1857),
-       EI = iI(1928),
-       gI = iI(6744);
-     const wI = async () => {
-       if ((0, EI.l)()) {
-         if (!0 !== await mI.NotificationProvider.showPromptPopup({
-             title: "controller:menusLeaveGameTitle",
-             confirmText: "controller:menusLeaveGameLeave",
-             cancelText: "controller:menusLeaveGameStay",
-             destructive: !0
-           }).getResult() || "inGame" !== pI.d.get("gameState")) return
-       }
-       const II = await (0, gI.c)();
-       "stay" !== II && "inGame" === pI.d.get("gameState") && ("save" === II && (0, gI.i)(), (0, rI.e)())
- ... (3 more removed lines; see GitHub link above)
+     const TO = {
+       1: MO(9385),
+       2: MO(9387),
+       3: MO(9395)
+     }
+   },
+   7851: (OO, DO, MO) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L626-L628` → after: `L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/148.js#L446) · [Before (L626-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/148.js#L626-L628)

```diff
-       b: () => gI,
-       d: () => mI,
-       g: () => rI
+       b: () => uO
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L630-L680` → after: `L448-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L448-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/148.js#L448-L485) · [Before (L630-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/148.js#L630-L680)

```diff
-     let pI = "/";
- 
-     function rI(II) {
-       pI = II
-     }
- 
-     function mI() {
-       return pI
-     }
-     let EI = !1;
-     async function gI(II, JI) {
-       if (!EI) {
-         EI = !0;
-         try {
-           const [{
-             reloadBloxd: pI
- ... (35 more removed lines; see GitHub link above)
+     var TO = MO(63),
+       SO = MO(1348),
+       HO = MO.n(SO),
+       IO = MO(1386);
+ 
+     function uO(OO) {
+       let {
+         columns: DO,
+         rows: MO,
+         getRowKey: SO,
+         renderRow: uO,
+         className: kO
+       } = OO;
+       return (0, IO.jsxs)("table", {
+         className: HO()("Table", kO),
+         children: [(0, IO.jsx)("thead", {
+ ... (22 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/149.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/149.js` (79 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L2)

```diff
- export const ids = [92, 149];
+ export const ids = [149];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L4-L18034` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L4-L5) · [Before (L4-L18034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L4-L18034)

```diff
-   42757: (II, JI, iI) => {
-     iI.d(JI, {
-       d: () => HI,
-       g: () => yI,
-       j: () => KI,
-       l: () => XI,
-       o: () => ZI
-     });
-     var pI = iI(66),
-       rI = iI(88),
-       mI = iI(4122),
-       EI = iI(42328),
-       gI = iI(12401),
-       wI = iI(2679),
-       MI = iI(5064),
-       uI = iI(1746),
- ... (18015 more removed lines; see GitHub link above)
+   7911: (OO, DO, MO) => {
+     var TO = MO(7919);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L18036-L18047` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L7) · [Before (L18036-L18047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L18036-L18047)

```diff
-     function hI(II) {
-       let {
-         row: JI
-       } = II;
-       const {
-         t: iI
-       } = (0, mI.D)();
-       return JI.isMvp || JI.isSvp ? (0, HI.jsx)("span", {
-         className: rI()("PostMatchTag", JI.isMvp ? "Tag-mvp" : "Tag-svp"),
-         children: iI(JI.isMvp ? "postMatch:mvp" : "postMatch:svp")
-       }) : null
-     }
+     function SO() {}
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L18049-L18061` → after: `L9-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L9-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L9-L16) · [Before (L18049-L18061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L18049-L18061)

```diff
-     function ZI(II) {
-       let {
-         row: JI
-       } = II;
-       const {
-         t: iI
-       } = (0, mI.D)();
-       return !0 !== JI.left ? null : (0, HI.jsx)("span", {
-         className: "PostMatchTag Tag-left",
-         children: iI("postMatch:left")
-       })
-     }
-     const KI = 6;
+     function HO() {}
+     HO.resetWarningCache = SO, OO.exports = function() {
+       function OO(OO, DO, MO, SO, HO, IO) {
+         if (IO !== TO) {
+           var uO = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
+           throw uO.name = "Invariant Violation", uO
+         }
+       }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L18063-L18095` → after: `L18-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L18-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L18-L45) · [Before (L18063-L18095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L18063-L18095)

```diff
-     function yI(II) {
-       let {
-         view: JI
-       } = II;
-       const iI = JI.groups.flatMap((II => {
-         if (JI.qx.teams || II.rows.length <= KI) return [{
-           key: II.team,
-           group: II
-         }];
-         const iI = Math.ceil(II.rows.length / 2);
-         return [{
-           key: `${II.team}-1`,
-           group: {
-             ...II,
-             rows: II.rows.slice(0, iI)
-           }
- ... (17 more removed lines; see GitHub link above)
+       function DO() {
+         return OO
+       }
+       OO.isRequired = OO;
+       var MO = {
+         array: OO,
+         bigint: OO,
+         bool: OO,
+         func: OO,
+         number: OO,
+         object: OO,
+         string: OO,
+         symbol: OO,
+         any: OO,
+         arrayOf: DO,
+         element: OO,
+ ... (12 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L18099` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L88) · [Before (L18099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L18099)

```diff
-       var JI;
+       var DO, MO, uO, YO;
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L18101-L18102` → after: `L90-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L90-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L90-L92) · [Before (L18101-L18102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L18101-L18102)

```diff
-         view: iI,
-         group: pI
+         gameNameWithVariation: WO,
+         close: fO,
+         initialDefaultGamemode: NO
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L18106-L18114` → after: `L96-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L96-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L96-L102) · [Before (L18106-L18114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L18106-L18114)

```diff
-       } = (0, mI.D)(), kI = (0, EI.n)("players"), {
-         columns: eI
-       } = iI.qx, PI = !iI.qx.teams;
-       return (0, HI.jsxs)("table", {
-         className: rI()("PostMatchTable", {
-           Won: pI.won
-         }),
-         style: {
-           "--teamColour": null !== (JI = pI.colour) && void 0 !== JI ? JI : void 0
+       } = (0, PO.E)(), dO = (0, XO.useNavigatePreserveSearch)(), [qO, hO] = (0, HO.useState)("Enter"), [rO, cO] = (0, HO.useState)(""), JO = HO.useRef(null), BO = null === (DO = KO.c[WO]) || void 0 === DO ? void 0 : DO.showWorldsInsteadOfCustomLobbies, mO = BO ? 1 : null === (MO  … [truncated]
+       NO || (NO = "classic_creative" === WO || "classic_creativeFlat" === WO ? "creative" : "classic" === WO ? "peaceful" : "survival");
+       const oO = {
+         baseOptions: {
+           gameNameWithVariation: BO ? "classic" : WO,
+           name: "",
+           visibility: "unlisted"
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L18116-L18235` → after: `L104-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L104-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L104-L133) · [Before (L18116-L18235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L18116-L18235)

```diff
-         children: [(0, HI.jsx)("thead", {
-           children: (0, HI.jsxs)("tr", {
-             children: [(0, HI.jsxs)("th", {
-               className: "PostMatchTableName",
-               children: [PI && MI("postMatch:player"), !PI && (0, HI.jsxs)("span", {
-                 className: "PostMatchTableTeam",
-                 children: [(0, HI.jsx)(qI, {
-                   qx: iI.qx,
-                   group: pI
-                 }), pI.won && (0, HI.jsx)(gI.d, {
-                   name: "trophy"
-                 })]
-               })]
-             }), eI.map((II => (0, HI.jsx)("th", {
-               children: (0, HI.jsx)(xI.b, {
-                 column: II
- ... (104 more removed lines; see GitHub link above)
+         listedOptions: {
+           description: "",
+           color: "",
+           emojis: ""
+         },
+         mapOptions: {
+           mapType: "classic_creativeFlat" === WO ? "flat" : "default",
+           schematicIdList: []
+         },
+         worldOptions: null
+       };
+       BO && (oO.worldOptions = {
+         defaultGamemode: NO,
+         disableProtectors: !1,
+         spawnProtection: !0,
+         disableTpRequests: !1,
+ ... (14 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L18237-L18265` → after: `L135-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L135-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L135-L140) · [Before (L18237-L18265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L18237-L18265)

```diff
-     function gI(II, JI) {
-       var iI;
-       const rI = new Set(II.winnerIndices),
-         mI = new Set(II.svpIndices),
-         EI = II.players.map(((iI, EI) => {
-           var gI;
-           return {
-             ...iI,
-             index: EI,
-             isLocal: null !== JI && iI.id === JI,
-             won: rI.has(EI),
-             isMvp: II.mvpIndex === EI,
-             isSvp: mI.has(EI),
-             colour: II.teams && null !== iI.team && null !== (gI = (0, pI.yb)(iI.team)) && void 0 !== gI ? gI : null
-           }
-         })),
- ... (13 more removed lines; see GitHub link above)
+       function nO(OO, DO) {
+         VO({
+           ...vO,
+           baseOptions: {
+             ...vO.baseOptions,
+             [OO]: DO
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L18267-L18282` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L142) · [Before (L18267-L18282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L18267-L18282)

```diff
-           return [...JI.values()]
-         }(EI) : [{
-           team: "",
-           colour: null,
-           won: !1,
-           rows: EI
-         }];
-       return {
-         qx: II,
-         result: wI(II, gI),
-         rows: EI,
-         local: gI,
-         groups: MI,
-         winners: EI.filter((II => II.won && !0 !== II.left)),
-         winningGroup: II.teams ? MI.find((II => II.won)) : void 0,
-         advanced: eI(II, EI)
+         })
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L18286-L18295` → after: `L145-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L145-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L145-L152) · [Before (L18286-L18295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L18286-L18295)

```diff
-     function wI(II, JI) {
-       switch (II.outcome) {
-         case "coop":
-           return "coop";
-         case "draw":
-           return "draw";
-         case "noWinner":
-           return "over";
-         case "teamWin":
-           return null === JI ? "over" : JI.won ? "victory" : "defeat"
+       function OD(OO, DO) {
+         VO({
+           ...vO,
+           listedOptions: {
+             ...vO.listedOptions,
+             [OO]: DO
+           }
+         })
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L18359-L18361` → after: `L155-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L155-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L155-L162) · [Before (L18359-L18361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L18359-L18361)

```diff
-       function jI() {
-         const II = null !== PI && void 0 !== PI ? PI : "Rested Speed";
-         MI.gameBridge.send("wakeUp", FI ? II : null), GI.current = null, iI(!1), ZI(null), cI(1), CI(!1), NI(!1)
+       function DD(OO, DO) {
+         VO({
+           ...vO,
+           worldOptions: {
+             ...vO.worldOptions,
+             [OO]: DO
+           }
+         })
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L18364-L18372` → after: `L165-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L165-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L165-L170) · [Before (L18364-L18372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L18364-L18372)

```diff
-       function oI() {
-         return !nI && (jI(), !0)
-       }
-       return (0, rI.d)("PlayerPhysicsTypeUpdate", (II => {
-         II !== GI.current && (GI.current = II, II === EI.o.SLEEPING ? (bI.current || (AI.current = MI.gameBridge.lookup("cameraZoom", null), bI.current = !0), VI.current = !0, MI.gameBridge.send("setCameraZoom", 3), iI(!0), cI(function() {
-           for (const II of MI.gameBridge.lookup("blocksStandingOn", null)) {
-             if (eI.b.leafBeds.includes(II)) return console.log(`Found leaf bed: ${II}`), 1;
-             if (eI.b.woolBeds.includes(II)) return console.log(`Found woold bed: ${II}`), 2;
-             if (eI.b.strongBeds.includes(II)) return console.log(`Found strong bed ${II}`), 3
+       function MD(OO) {
+         VO({
+           ...vO,
+           mapOptions: {
+             ...vO.mapOptions,
+             ...OO
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L18374-L18377` → after: `L172-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L172-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L172-L184) · [Before (L18374-L18377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L18374-L18377)

```diff
-           return 1
-         }())) : (bI.current = !1, iI(!1), ZI(null), cI(1)))
-       })), (0, mI.useEffect)((() => () => {
-         (0, wI.r)(hI)
+         })
+       }(0, HO.useEffect)((() => {
+         gO.e.getNewStarterName().then((OO => {
+           VO((DO => "" !== DO.baseOptions.name ? DO : {
+             ...DO,
+             baseOptions: {
+               ...DO.baseOptions,
+               name: OO
+             }
+           }))
+         })).catch((OO => {
+           console.error("Error getting new starter name:", OO)
+         }))
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L18379-L18390` → after: `L186-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L186-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L186-L216) · [Before (L18379-L18390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L18379-L18390)

```diff
-         JI ? (0, wI.u)(hI) : ((0, wI.r)(hI), VI.current && (MI.gameBridge.send("setCameraZoom", AI.current), VI.current = !1))
-       }), [JI]), (0, HI.m)("overlay", WI, oI, JI), (0, qI.jsx)(pI.c, {
-         className: "SleepingOverlay",
-         "data-camera-keeper": "",
-         in: JI,
-         timeout: 300,
-         nodeRef: WI,
-         unmountOnExit: !0,
-         children: (0, qI.jsx)("div", {
-           ref: WI,
-           onClick: II => {
-             oI() && II.stopPropagation()
+         "customSchematic" === vO.mapOptions.mapType && null === bO && (0, QO.postJsonWithMetricsCookiesAndJsonResponse)(`${LO.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
+           retries: 0,
+           minTimeout: 3e3
+         }).then((OO => {
+           GO(OO)
+         }))
+       }), [vO.mapOptions.mapType, bO]);
+       const TD = {
+           tpRequests: {
+             isEnabled: () => !vO.worldOptions.disableTpRequests,
+             eZ: OO => {
+               DD("disableTpRequests", !OO)
+             }
+           },
+           spawnProtection: {
+             isEnabled: () => vO.worldOptions.spawnProtection,
+ ... (15 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L18393-L18399` → after: `L281-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L281-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L281-L324) · [Before (L18393-L18399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L18393-L18399)

```diff
-             className: "SleepingOverlayBody",
-             children: [(0, qI.jsx)("div", {
-               className: "SleepingOverlayPerkList",
-               children: gI.i.map((JI => (0, qI.jsxs)(KI, {
-                 restedEffect: JI,
-                 ru: PI,
-                 setChosenRestedEffect: ZI,
+             className: "CreateCustomLobbyFields",
+             children: [!FO && HD, FO && (0, iO.jsxs)("div", {
+               className: "BloxdForm",
+               children: [(0, iO.jsx)("div", {
+                 className: "SectionTitle",
+                 children: lO("customLobby:generalOptions")
+               }), (0, iO.jsxs)(TO.b, {
+                 level: 2,
+                 className: "SectionBody",
+                 children: [HD, (0, iO.jsx)(ZO.g, {
+                   label: "customLobby:visibility",
+                   circleInfoText: lO("customLobby:visibilityDescription"),
+                   disabled: "Enter" !== qO,
+                   children: (0, iO.jsx)(aO.d, {
+                     options: SO.z.map((OO => ({
+                       value: OO,
+ ... (28 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L18401-L18406` → after: `L326-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L326-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L326-L329) · [Before (L18401-L18406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L18401-L18406)

```diff
-                   className: "SleepingOverlayPerkTitle",
-                   children: [(0, qI.jsx)(uI.c, {
-                     text: [{
-                       icon: JI
-                     }]
-                   }), gI.g[JI].shortName]
+                   className: "SchematicListTitle AnimFadeIn",
+                   children: [BO && lO("customLobby:selectWorldSchematic"), !BO && lO("customLobby:selectCustomLobbySchematics", {
+                     schematicLimit: mO
+                   })]
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L18408-L18410` → after: `L331-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L331-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L331-L350) · [Before (L18408-L18410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L18408-L18410)

```diff
-                   className: "SleepingOverlayPerkDescription",
-                   children: II(gI.g[JI].description, {
-                     time: gI.g[JI].effectLevelDurations[yI] / 6e4
+                   className: kO()("SchematicListContainer AnimFadeIn", {
+                     SchematicListContainerDisabled: "Enter" !== qO
+                   }),
+                   children: (0, iO.jsx)(EO.c, {
+                     loading: null === bO,
+                     schematics: null !== bO && void 0 !== bO ? bO : [],
+                     onSchematicPicked: function(OO) {
+                       const DO = vO.mapOptions.schematicIdList;
+                       if (DO.includes(OO.schematicId)) MD({
+                         schematicIdList: DO.filter((DO => DO !== OO.schematicId))
+                       });
+                       else {
+                         if (mO && vO.mapOptions.schematicIdList.length >= mO) return;
+                         MD({
+                           schematicIdList: [...vO.mapOptions.schematicIdList, OO.schematicId]
+                         })
+ ... (4 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L18413-L18415` → after: `L353-L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L353-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L353-L355) · [Before (L18413-L18415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L18413-L18415)

```diff
-               }, JI)))
-             }), (0, qI.jsxs)("div", {
-               className: "SleepingOverlayPerkBottom",
+               })
+             }), FO && (0, iO.jsxs)("div", {
+               className: "BloxdForm",
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L18417-L18440` → after: `L357-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L357-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L357-L371) · [Before (L18417-L18440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L18417-L18440)

```diff
-                 className: "SleepingOverlayPerkBottomSide"
-               }), (0, qI.jsxs)(xI.g, {
-                 className: "SleepingOverlayWakeUpButton",
-                 onClick: II => {
-                   FI ? jI() : (CI(!0), (0, LI.cb)((() => {
-                     CI(!1), NI(!0)
-                   }), !0)), II.stopPropagation()
-                 },
-                 loading: nI,
-                 children: [!FI && (0, qI.jsxs)(qI.Fragment, {
-                   children: [(0, qI.jsx)(XI.d, {
-                     name: "film"
-                   }), " ", II("classicGame:watchAdToGetRestedPerk")]
-                 }), FI && II("classicGame:wakeUp")]
-               }), (0, qI.jsxs)("div", {
-                 className: "SleepingOverlayPerkBottomSide",
- ... (8 more removed lines; see GitHub link above)
+                 className: "SectionTitle",
+                 children: lO("customLobby:listedOptions")
+               }), (0, iO.jsxs)(TO.b, {
+                 level: 2,
+                 className: "SectionBody",
+                 children: [(0, iO.jsx)(ZO.g, {
+                   label: "general:description",
+                   className: "CustomLobbyDescription",
+                   disabled: "Enter" !== qO,
+                   children: (0, iO.jsx)(IO.b, {
+                     onValueChange: (OO, DO) => {
+                       OD("description", OO)
+                     },
+                     maxLength: 100,
+                     defaultValue: vO.listedOptions.description
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L18442-L18449` → after: `L373-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L373-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L373-L387) · [Before (L18442-L18449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L18442-L18449)

```diff
-                 }), (0, qI.jsx)("div", {
-                   className: DI()("SleepingOverlayBedIcon", {
-                     SleepingOverlayBedIconActive: 2 === yI
-                   }),
-                   children: (0, qI.jsx)(uI.c, {
-                     text: [{
-                       icon: "Red Bed"
-                     }]
+                 }), (0, iO.jsx)(ZO.g, {
+                   label: "general:color",
+                   circleInfoText: "customLobby:lobbyColorDescription",
+                   disabled: "Enter" !== qO,
+                   children: (0, iO.jsx)(TO.b, {
+                     level: 2,
+                     surface: "panel",
+                     className: "OtherInput",
+                     children: (0, iO.jsx)("input", {
+                       type: "color",
+                       value: vO.listedOptions.color,
+                       onChange: OO => {
+                         OD("color", OO.target.value)
+                       }
+                     })
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L18451-L18458` → after: `L389-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L389-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L389-L490) · [Before (L18451-L18458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L18451-L18458)

```diff
-                 }), (0, qI.jsx)("div", {
-                   className: DI()("SleepingOverlayBedIcon", {
-                     SleepingOverlayBedIconActive: 3 === yI
-                   }),
-                   children: (0, qI.jsx)(uI.c, {
-                     text: [{
-                       icon: "Red Strongbed"
-                     }]
+                 }), (0, iO.jsx)(ZO.g, {
+                   label: "general:emojis",
+                   circleInfoText: "customLobby:lobbyEmojisDescription",
+                   disabled: "Enter" !== qO,
+                   children: (0, iO.jsx)(IO.b, {
+                     onValueChange: (OO, DO) => {
+                       OD("emojis", OO)
+                     },
+                     maxLength: 6,
+                     defaultValue: vO.listedOptions.emojis
+                   })
+                 })]
+               })]
+             }), FO && BO && (0, iO.jsxs)("div", {
+               className: "BloxdForm",
+               children: [(0, iO.jsx)("div", {
+ ... (86 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L18464` → after: `L500-L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L500-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L500-L537) · [Before (L18464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L18464)

```diff
-         })
+         }), (0, iO.jsxs)("div", {
+           className: "CreateCustomLobbyFooter",
+           children: [(0, iO.jsx)(zO.m, {
+             className: "CreateCustomLobbyButton",
+             padDefaultFocus: !0,
+             loading: "Enter" !== qO,
+             onClick: () => {
+               !async function() {
+                 if ("Enter" === qO) {
+                   hO("Loading"), cO("");
+                   try {
+                     await gO.e.createCustomLobby(vO), hO("Success")
+                   } catch (OO) {
+                     cO(OO.message), console.error(OO.message), hO("Enter")
+                   }
+                 }
+ ... (22 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L18487` → after: `L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L541) · [Before (L18487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L18487)

```diff
-   7976: (II, JI, iI) => {
+   38419: (OO, DO, MO) => {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L18491-L18492` → after: `L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L545) · [Before (L18491-L18492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L18491-L18492)

```diff
-     var pI = iI(66),
-       rI = iI(1427),
+     var TO = MO(1348),
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L18494` → after: `L547-L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L547-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L547-L549) · [Before (L18494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L18494)

```diff
-       EI = iI(1453);
+       HO = MO(63),
+       IO = MO(7035),
+       uO = MO(1386);
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L18498-L18502` → after: `L553-L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L553-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L553-L554) · [Before (L18498-L18502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L18498-L18502)

```diff
-         columns: JI,
-         rows: iI,
-         getRowKey: rI,
-         renderRow: gI,
-         className: wI
+         locked: DO,
+         children: MO
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L18504-L18516` → after: `L556-L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L556-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L556-L565) · [Before (L18504-L18516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L18504-L18516)

```diff
-       return (0, EI.jsxs)("table", {
-         className: mI()("Table", wI),
-         children: [(0, EI.jsx)("thead", {
-           children: (0, EI.jsx)("tr", {
-             children: JI.map((II => (0, EI.jsx)("th", {
-               children: II.header
-             }, II.key)))
-           })
-         }), (0, EI.jsx)("tbody", {
-           children: iI.map(((II, JI) => (0, EI.jsx)(pI.Fragment, {
-             children: gI(II, JI)
-           }, rI(II))))
-         })]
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
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L18520` → after: `L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L569) · [Before (L18520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L18520)

```diff
-   42517: (II, JI, iI) => {
+   38403: (OO, DO, MO) => {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L18522` → after: `L571-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L571-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L571-L572) · [Before (L18522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L18522)

```diff
-       c: () => EI
+       c: () => gO,
+       e: () => EO
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L18524-L18526` → after: `L574-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L574-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L574-L582) · [Before (L18524-L18526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L18524-L18526)

```diff
-     var pI = iI(12286),
-       rI = iI(2734),
-       mI = iI(2002);
+     var TO = MO(63),
+       SO = MO(1804),
+       HO = MO(1489),
+       IO = MO(1951),
+       uO = MO(6472),
+       kO = MO(7858),
+       aO = MO(1564),
+       QO = MO(1602),
+       LO = MO(1386);
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L18529-L18543` → after: `L585-L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L585-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L585-L591) · [Before (L18529-L18543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L18529-L18543)

```diff
-       (0, rI.e)("shotDamageToShow", II);
-       const JI = (0, pI.j)(II);
-       (0, mI.d)("yourAttackHit", JI), (0, mI.d)("localGunHitmarker", II), (0, mI.d)("damagedByOtherPlayer", JI)
-     }
-   },
-   39158: (II, JI, iI) => {
-     iI.d(JI, {
-       d: () => gI
-     });
-     var pI = iI(792),
-       rI = iI(2734),
-       mI = iI(4376),
-       EI = iI(4317);
- 
-     function gI() {
+       let {
+         loading: DO,
+         schematics: MO,
+         onSchematicPicked: TO,
+         selectedSchematicIdList: SO = [],
+         disableAutoExport: kO
+       } = OO;
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L18545-L18704` → after: `L593-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L593-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L593-L618) · [Before (L18545-L18704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L18545-L18704)

```diff
-         requestedGameNameWithVariation: II,
-         gameNameWithVariation: JI,
-         lobbyName: iI
-       } = (0, rI.n)("connectedGame"), gI = (0, EI.d)(II, iI, !1), wI = (0, mI.m)("customVariationTitle") || (0, pI.u)(JI || II || "");
-       return null !== gI && wI ? `${gI} ${wI}` : gI
-     }
-   },
-   38552: (II, JI, iI) => {
-     iI.d(JI, {
-       b: () => wI,
-       e: () => kI,
-       f: () => uI,
-       h: () => gI,
-       i: () => xI,
-       k: () => EI
-     });
- ... (144 more removed lines; see GitHub link above)
+         t: aO
+       } = (0, HO.E)();
+       return (0, LO.jsxs)("div", {
+         className: "SchematicList",
+         children: [DO && (0, LO.jsx)(IO.c, {}), !DO && 0 === MO.length && (0, LO.jsx)("div", {
+           className: "NoSchematicsText",
+           children: aO("worldBuilder:noSavedSchematic")
+         }), !DO && MO.map((OO => (0, LO.jsx)(uO.h, {
+           source: {
+             type: "schematic",
+             schematic: OO
+           },
+           gameWidth: "25%",
+           useLongRatio: !0,
+           onClick: () => {
+             TO(OO)
+ ... (10 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L18708` → after: `L622-L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L622-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L622-L665) · [Before (L18708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L18708)

```diff
-       null !== gI ? gI.finish(II) : II()
+       let {
+         ownedSchematics: DO,
+         currentWorldSchematicId: MO,
+         onClose: SO
+       } = OO;
+       const {
+         t: IO
+       } = (0, HO.E)(), [uO, zO] = (0, TO.useState)(null);
+       return (0, LO.jsxs)("div", {
+         className: "SchematicListWindow",
+         children: [null === uO && (0, LO.jsxs)(LO.Fragment, {
+           children: [(0, LO.jsx)(QO.b, {
+             role: "heading",
+             "aria-level": 1,
+             children: IO("worldBuilder:schematicList")
+           }), (0, LO.jsxs)("div", {
+ ... (28 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L18714-L18715` → after: `L670-L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L670-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L670-L672) · [Before (L18714-L18715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L18714-L18715)

```diff
-         children: JI,
-         first: iI = !1
+         ownedSchematics: DO,
+         currentWorldSchematicId: MO,
+         onClose: TO
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L18717-L18820` → after: `L674-L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L674-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L674-L683) · [Before (L18717-L18820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L18717-L18820)

```diff
-       const rI = (0, pI.useContext)(xI),
-         [mI, EI] = (0, pI.useState)(null === rI);
-       return (0, pI.useEffect)((() => {
-         if (!mI && null !== rI) return rI.request((() => {
-           EI(!0)
-         }), iI)
-       }), [iI, mI, rI]), mI ? (0, pI.createElement)(pI.Fragment, null, JI) : null
-     }
-   },
-   42463: (II, JI, iI) => {
-     iI.d(JI, {
-       c: () => wI
-     });
-     var pI = iI(128),
-       rI = iI(12),
-       mI = iI(2734),
- ... (88 more removed lines; see GitHub link above)
+       SO.NotificationProvider.showCustomPopup({
+         body: OO => (0, LO.jsx)(zO, {
+           ownedSchematics: DO,
+           currentWorldSchematicId: MO,
+           onClose: OO
+         }),
+         middleScreenPopupClassName: "SchematicPopup",
+         onClose: TO,
+         unlockPointerKey: "schematicListPopup"
+       })
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L18823` → after: `L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L686) · [Before (L18823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L18823)

```diff
-   42762: (II, JI, iI) => {
+   7848: (OO, DO, MO) => {
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L18829-L19019` → after: `L690-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L690-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L690-L698) · [Before (L18829-L19019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L18829-L19019)

```diff
-     const pI = [9];
- 
-     function rI(II) {
-       return pI.includes(II)
-     }
- 
-     function mI(II) {
-       return null !== II && II >= 3 && II < pI[0]
-     }
-   },
-   42760: (II, JI, iI) => {
-     iI.d(JI, {
-       c: () => EI,
-       g: () => mI,
-       k: () => rI
-     });
- ... (175 more removed lines; see GitHub link above)
+     var TO = MO(1348),
+       SO = MO.n(TO),
+       HO = MO(1844),
+       IO = MO(1951),
+       uO = MO(5102),
+       kO = MO(761),
+       aO = MO(5038),
+       QO = MO(6510),
+       LO = MO(1386);
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L19022-L19024` → after: `L701-L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L701-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L701-L726) · [Before (L19022-L19024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L19022-L19024)

```diff
-       return CI.add(II), () => {
-         CI.delete(II)
-       }
+       let {
+         game: DO
+       } = OO;
+       const MO = (0, kO.is99NightsCrazyGamesBundle)() ? "large" : "small",
+         TO = (0, aO.f)(DO, MO),
+         gO = (0, uO.h)(TO),
+         zO = void 0 !== gO.blurhash;
+       return (0, LO.jsxs)("div", {
+         className: "SchematicImageContainer",
+         children: [gO.isLoading && !zO && (0, LO.jsx)(IO.c, {
+           loaderType: "Secondary"
+         }), !gO.failed && (null !== gO.src || zO) && (0, LO.jsx)("div", {
+           className: SO()("SchematicImage", QO.i, {
+             SchematicImageFadeIn: gO.fadeIn && !zO
+           }),
+           style: (0, QO.e)(gO),
+ ... (10 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L19027` → after: `L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L729) · [Before (L19027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L19027)

```diff
-   42596: (II, JI, iI) => {
+   7933: (OO, DO, MO) => {
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L19029-L19030` → after: `L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L731) · [Before (L19029-L19030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L19029-L19030)

```diff
-       c: () => EI,
-       g: () => mI
+       c: () => xO
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L19032-L19033` → after: `L733-L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L733-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L733-L745) · [Before (L19032-L19033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L19032-L19033)

```diff
-     var pI = iI(41810);
-     let rI = null;
+     var TO = MO(63),
+       SO = MO(1348),
+       HO = MO.n(SO),
+       IO = MO(7900),
+       uO = MO(1951),
+       kO = MO(1489),
+       aO = MO(6067),
+       QO = MO(6211),
+       LO = MO(1844),
+       gO = MO(6073),
+       zO = MO(7937),
+       EO = MO(7944),
+       PO = MO(1386);
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L19036-L19046` → after: `L748-L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L748-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L748-L794) · [Before (L19036-L19046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L19036-L19046)

```diff
-       rI = II
-     }
- 
-     function EI() {
-       const II = rI;
-       if (void 0 === (null === II || void 0 === II ? void 0 : II.pR)) return null;
-       if ((0, pI.i)(II)) return !1;
-       try {
-         return II.pR()
-       } catch (JI) {
-         return (0, pI.l)(II, JI), !1
+       let {
+         folderName: DO,
+         onTexturePackUpdated: SO,
+         disabled: xO = !1,
+         maxFileSizeMb: XO,
+         packOwner: pO
+       } = OO;
+       const {
+         t: wO
+       } = (0, kO.E)(), [CO, ZO] = (0, TO.useState)(!1), [KO, UO] = (0, TO.useState)(null), [sO, AO] = (0, TO.useState)(null), RO = (0, TO.useRef)(null);
+       async function jO(OO) {
+         ZO(!0);
+         try {
+           const DO = await (0, aO.t)(OO);
+           if ("customGame" === pO && (0, QO.m)(DO)) return void UO(wO(QO.e));
+           if (void 0 !== XO) {
+ ... (31 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L19050` → after: `L869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L869) · [Before (L19050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L19050)

```diff
-   41810: (II, JI, iI) => {
+   7944: (OO, DO, MO) => {
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L19052-L19055` → after: `L871-L872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L871-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L871-L872) · [Before (L19052-L19055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L19052-L19055)

```diff
-       c: () => rI,
-       g: () => uI,
-       i: () => EI,
-       l: () => wI
+       b: () => QO,
+       d: () => aO
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L19057-L19070` → after: `L874-L879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L874-L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L874-L879) · [Before (L19057-L19070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L19057-L19070)

```diff
-     var pI = iI(41570);
-     class rI extends Error {
-       constructor(II, JI) {
-         let iI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         super(`${II}: the module trapped${iI?" in an earlier call":""}: ${String(JI)}`, {
-           cause: JI
-         }), this.site = II, this.trap = JI, this.earlier = iI, this.name = "ModuleTrapError", JI instanceof Error && void 0 !== JI.stack && (this.stack = `${this.name}: ${this.message}\n${JI.stack}`)
-       }
-     }
-     const mI = new WeakMap;
- 
-     function EI(II) {
-       return mI.has(II)
-     }
+     var TO = MO(63),
+       SO = MO(1940),
+       HO = MO(1489),
+       IO = MO(96),
+       uO = MO(6020),
+       kO = MO(1386);
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L19072-L19077` → after: `L881-L882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L881-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L881-L882) · [Before (L19072-L19077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L19072-L19077)

```diff
-     function gI(II, JI) {
-       mI.has(II) || mI.set(II, JI)
-     }
- 
-     function wI(II, JI) {
-       return !!(0, pI.h)(JI) && (gI(II, JI), !0)
+     function aO() {
+       return !(0, IO.isMobile)()
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L19084-L19091` → after: `L885-L913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L885-L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L885-L913) · [Before (L19084-L19091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L19084-L19091)

```diff
-     function uI(II, JI, iI) {
-       let EI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "function" === typeof globalThis.addEventListener ? globalThis : null;
-       return mI.has(II) ? Promise.reject(new rI(JI, mI.get(II), !0)) : new Promise(((mI, wI) => {
-         const uI = iI => {
-             gI(II, iI), eI(), wI(new rI(JI, iI))
-           },
-           xI = II => {
-             II instanceof WebAssembly.RuntimeError ? uI(II) : (eI(), wI(II))
+     function QO(OO) {
+       let {
+         disabled: DO,
+         openFolderPicker: MO,
+         onFiles: IO
+       } = OO;
+       const {
+         t: QO
+       } = (0, HO.E)(), LO = (0, TO.useRef)(null);
+       return (0, kO.jsxs)("div", {
+         className: "PackPickButtons",
+         "data-pad-mouse-only": !0,
+         children: [(0, kO.jsx)("input", {
+           ref: LO,
+           type: "file",
+           accept: ".zip,application/zip",
+ ... (13 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L19093-L19113` → after: `L915-L917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L915-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L915-L917) · [Before (L19093-L19113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L19093-L19113)

```diff
-           kI = MI.map((II => {
-             let [JI, iI] = II;
-             return [JI, II => {
-               const JI = iI(II);
-               (0, pI.h)(JI) && uI(JI)
-             }]
-           })),
-           eI = () => {
-             for (const [II, JI] of kI) null === EI || void 0 === EI || EI.removeEventListener(II, JI)
-           };
-         for (const [II, JI] of kI) null === EI || void 0 === EI || EI.addEventListener(II, JI);
-         let PI;
-         try {
-           PI = iI()
-         } catch (DI) {
-           return void xI(DI)
- ... (5 more removed lines; see GitHub link above)
+           children: QO("general:chooseZip")
+         })]
+       })
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L19116` → after: `L920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L920) · [Before (L19116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L19116)

```diff
-   41604: (II, JI, iI) => {
+   7931: (OO, DO, MO) => {
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L19122-L19128` → after: `L923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L923) · [Before (L19122-L19128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L19122-L19128)

```diff
-       h: () => PI,
-       j: () => hI,
-       n: () => LI,
-       r: () => HI,
-       t: () => DI,
-       u: () => cI,
-       w: () => ZI
+       h: () => xO
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L19130-L19140` → after: `L925-L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L925-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L925-L936) · [Before (L19130-L19140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L19130-L19140)

```diff
-     var pI = iI(7244);
-     const rI = 30,
-       mI = 4;
-     let EI = 0,
-       gI = [],
-       wI = !1,
-       MI = !1,
-       uI = null,
-       xI = !1,
-       kI = Number.NEGATIVE_INFINITY,
-       eI = [];
+     var TO = MO(6067),
+       SO = MO(2988),
+       HO = MO(63),
+       IO = MO(1348),
+       uO = MO.n(IO),
+       kO = MO(1564),
+       aO = MO(1951),
+       QO = MO(6065),
+       LO = MO(1804),
+       gO = MO(7933),
+       zO = MO(7950),
+       EO = MO(1386);
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L19143-L19148` → after: `L939-L940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L939-L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L939-L940) · [Before (L19143-L19148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L19143-L19148)

```diff
-       0 === EI && (wI = !1, MI = !1, uI = null, xI = !1), EI++;
-       let II = !1;
-       return () => {
-         II || (II = !0, EI--)
-       }
-     }
+       var OO;
+       const [, DO] = (0, HO.useReducer)((OO => OO + 1), 0);
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L19150-L19158` → after: `L942-L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L942-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L942-L965) · [Before (L19150-L19158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L19150-L19158)

```diff
-     function DI() {
-       let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rI;
-       EI + gI.length === 0 && (wI = !1);
-       const JI = {
-         fps: II
-       };
-       return gI.push(JI), () => {
-         const II = gI.indexOf(JI);
-         II >= 0 && gI.splice(II, 1)
+       function MO(OO) {
+         QO.b.setFromJson(OO, "player");
+         const MO = QO.b.saveTexturePack(),
+           TO = QO.b.toJson();
+         MO.then((OO => {
+           OO && (0, zO.c)(TO)
+         })), DO()
+       }
+       async function IO(OO) {
+         if (QO.b.getId() !== OO.metaData.id) {
+           if (QO.b.getId() === SO.n.CUSTOM && QO.b.getFromFolderName()) {
+             const OO = LO.NotificationProvider.showPromptPopup({
+               title: "settingsMenu:loseChangesTitle",
+               subtitle: "settingsMenu:loseChangesSubtitle",
+               confirmText: "general:continue",
+               tone: "destructive",
+ ... (8 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L19163` → after: `L991-L1032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L991-L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L991-L1032) · [Before (L19163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L19163)

```diff
-       II && !MI && (MI = !0, uI = performance.now())
+       let {
+         id: DO,
+         isSelected: MO,
+         setSelected: IO,
+         disabled: QO = !1
+       } = OO;
+       const [LO, gO] = (0, HO.useState)(!0), [zO, PO] = (0, HO.useState)(""), [xO, XO] = (0, HO.useState)(""), [pO, wO] = (0, HO.useState)(""), CO = (0, HO.useRef)({});
+       return (0, HO.useEffect)((() => {
+         (0, TO.q)(DO).then((OO => {
+           var DO;
+           OO && (CO.current = OO, gO(!1), PO(CO.current.metaData.name), XO(CO.current.metaData.author), wO(null !== (DO = CO.current.metaData.previewImage) && void 0 !== DO ? DO : ""))
+         })).catch((OO => {
+           console.warn(`Failed to fetch texture pack ${DO}`, OO)
+         }))
+       }), [DO]), (0, EO.jsxs)(kO.b, {
+         level: 3,
+ ... (26 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L19166-L19167` → after: `L1044-L1048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1044-L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L1044-L1048) · [Before (L19166-L19167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L19166-L19167)

```diff
-     function XI() {
-       return uI
+     function HO(OO, DO) {
+       let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const TO = {};
+       for (const SO in MO) TO[SO] = `\0${SO}\0`;
+       return OO(DO, TO).replace(/\0(\w+)\0/g, ((OO, DO) => MO[DO]))
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L19171-L19175` → after: `L1052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L1052) · [Before (L19171-L19175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L19171-L19175)

```diff
-       xI = II
-     }
- 
-     function qI() {
-       return xI
+       return null === OO.file ? null : OO.line > 0 ? `${OO.file}:${OO.line}` : OO.file
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L19179-L19183` → after: `L1056-L1059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1056-L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L1056-L1059) · [Before (L19179-L19183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L19179-L19183)

```diff
-       wI = II
-     }
- 
-     function ZI() {
-       return EI > 0
+       const DO = new Map(OO.map((OO => [kO(OO).join("."), OO])));
+       if (0 === DO.size) return [];
+       const MO = QO([...DO.values()]);
+       return 0 === MO[0].length ? [] : MO
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L19187` → after: `L1063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L1063) · [Before (L19187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L19187)

```diff
-       return (0, pI.d)(II), !(EI + gI.length > 0 && (wI || II - kI < 1e3 / Math.min(EI > 0 ? rI : 1 / 0, ...gI.map((II => II.fps))) - mI)) && (kI = II, !0)
+       return SO.map((DO => DO(OO)))
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L19191-L19192` → after: `L1068-L1076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1068-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L1068-L1076) · [Before (L19191-L19192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L19191-L19192)

```diff
-       return eI.push(II), () => {
-         eI = eI.filter((JI => JI !== II))
+       const DO = SO.map((DO => new Set(OO.map(DO)))),
+         MO = DO.reduce(((OO, DO) => OO * DO.size), 1),
+         TO = DO.every(((OO, DO) => 1 === OO.size || OO.size === aO[DO]));
+       if (MO === OO.length && TO) return [SO.filter(((OO, MO) => 1 === DO[MO].size)).map((DO => DO(OO[0])))];
+       let HO = null;
+       for (let IO = 0; IO < SO.length; IO++) {
+         if (1 === DO[IO].size) continue;
+         const MO = LO(OO, SO[IO]).flatMap(QO);
+         (null === HO || MO.length < HO.length) && (HO = MO)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L19196-L19203` → after: `L1081-L1086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1081-L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L1081-L1086) · [Before (L19196-L19203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L19196-L19203)

```diff
-     function cI() {
-       if (0 === eI.length) return;
-       const II = eI;
-       eI = [];
-       for (const iI of II) try {
-         iI()
-       } catch (JI) {
-         console.warn("[bloxd-previews] an after-draw callback threw", JI)
+     function LO(OO, DO) {
+       const MO = new Map;
+       for (const SO of OO) {
+         var TO;
+         const OO = DO(SO);
+         MO.set(OO, [...null !== (TO = MO.get(OO)) && void 0 !== TO ? TO : [], SO])
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L19207-L19210` → after: `L1091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L1091) · [Before (L19207-L19210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L19207-L19210)

```diff
-   42023: (II, JI, iI) => {
-     function pI(II) {
-       return "fetch" === II || "timeout" === II || "integrity" === II ? "download" : "browser"
-     }
+   38410: (OO, DO, MO) => {
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L19212-L19219` → after: `L1093-L1094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1093-L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L1093-L1094) · [Before (L19212-L19219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L19212-L19219)

```diff
-       b: () => rI,
-       e: () => wI,
-       i: () => uI,
-       m: () => gI,
-       o: () => EI,
-       s: () => MI,
-       u: () => pI,
-       x: () => mI
+       d: () => QO,
+       g: () => LO
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L19221-L19249` → after: `L1096-L1102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1096-L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L1096-L1102) · [Before (L19221-L19249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L19221-L19249)

```diff
-     const rI = "https://discord.gg/playbloxd";
- 
-     function mI(II, JI) {
-       return "download" === II ? {
-         icon: "wifi",
-         title: "wasmScreens:downloadFailedTitle",
-         help: "wasmScreens:downloadFailedHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
-       } : "memory" === II || "noContext" === II || "graphicsLost" === II ? {
-         icon: "face-dizzy",
-         title: `wasmUnsupported:${II}Title`,
-         help: `wasmUnsupported:${II}Help${JI?"App":""}`,
-         helpValues: {},
- ... (13 more removed lines; see GitHub link above)
+     var TO = MO(1564),
+       SO = (MO(63), MO(1348)),
+       HO = MO.n(SO),
+       IO = MO(7078),
+       uO = MO(383),
+       kO = MO(1489),
+       aO = MO(1386);
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L19251-L19255` → after: `L1104-L1139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1104-L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L1104-L1139) · [Before (L19251-L19255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L19251-L19255)

```diff
-     function EI(II, JI) {
-       return {
-         ...mI(II, JI),
-         help: JI ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${II}StillHelp`
-       }
+     function QO(OO) {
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
+ ... (20 more added lines; see GitHub link above)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L19259-L19267` → after: `L1143-L1179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1143-L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L1143-L1179) · [Before (L19259-L19267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L19259-L19267)

```diff
-       return {
-         icon: "face-dizzy",
-         title: `wasmUnsupported:${II}Title`,
-         help: "wasmScreens:noContextHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
-       }
+       let {
+         mapTypes: DO,
+         value: MO,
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
+ ... (21 more added lines; see GitHub link above)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L19269` → after: `L1181-L1182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1181-L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L1181-L1182) · [Before (L19269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L19269)

```diff
- 
+   },
+   7954: (OO, DO, MO) => {
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L19271-L19281` → after: `L1184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L1184) · [Before (L19271-L19281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L19271-L19281)

```diff
-       return {
-         icon: "face-dizzy",
-         title: "wasmScreens:crashTitle",
-         help: JI ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
-         helpValues: {
-           code: II.code
-         },
-         discordLink: JI,
-         confirm: "general:reload",
-         cancel: "general:back"
-       }
+       return IO(OO, DO)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L19284-L19293` → after: `L1187-L1188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1187-L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L1187-L1188) · [Before (L19284-L19293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L19284-L19293)

```diff
-     function MI() {
-       return {
-         icon: "face-dizzy",
-         title: "wasmScreens:turnstilePageTitle",
-         help: "wasmScreens:turnstilePageHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:ok",
-         cancel: null
-       }
+     function SO(OO, DO) {
+       return IO(HO(OO), HO(DO))
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L19296` → after: `L1191-L1192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1191-L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L1191-L1192) · [Before (L19296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L19296)

```diff
-     function uI(II, JI, iI) {
+     function HO(OO) {
+       var DO, MO, TO, SO, HO;
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L19298-L19302` → after: `L1194-L1199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1194-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L1194-L1199) · [Before (L19298-L19302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L19298-L19302)

```diff
-         icon: "wifi",
-         title: "wasmScreens:disconnectedTitle",
-         help: iI ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
-         helpValues: {
-           reason: II.reason
+         textureOverrides: null !== (DO = OO.textureOverrides) && void 0 !== DO ? DO : {},
+         modelOverrides: null !== (MO = OO.modelOverrides) && void 0 !== MO ? MO : {},
+         skyBoxes: null !== (TO = OO.skyBoxes) && void 0 !== TO ? TO : {},
+         customCss: null !== (SO = OO.customCss) && void 0 !== SO ? SO : {
+           fontFaces: [],
+           classStyles: {}
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L19304-L19306` → after: `L1201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L1201) · [Before (L19304-L19306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L19304-L19306)

```diff
-         discordLink: null === II.name,
-         confirm: JI ? "general:reconnect" : II.requiresRefresh ? "general:reload" : "general:ok",
-         cancel: null
+         animations: null !== (HO = OO.animations) && void 0 !== HO ? HO : {}
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L19310` → after: `L1218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L1218) · [Before (L19310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L19310)

```diff
-   41570: (II, JI, iI) => {
+   7950: (OO, DO, MO) => {
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L19312-L19314` → after: `L1220-L1221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1220-L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L1220-L1221) · [Before (L19312-L19314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L19312-L19314)

```diff
-       d: () => gI,
-       h: () => mI,
-       j: () => MI
+       c: () => IO,
+       f: () => uO
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L19316-L19324` → after: `L1223-L1225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1223-L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L1223-L1225) · [Before (L19316-L19324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L19316-L19324)

```diff
-     var pI = iI(4);
-     const rI = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;
- 
-     function mI(II) {
-       if (II instanceof WebAssembly.RuntimeError) return !0;
-       const JI = II instanceof Error ? II.stack : void 0;
-       return "string" === typeof JI && rI.test(JI)
-     }
-     const EI = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;
+     var TO = MO(2988),
+       SO = MO(7954);
+     let HO = null;
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L19327-L19334` → after: `L1228-L1229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1228-L1229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L1228-L1229) · [Before (L19327-L19334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L19327-L19334)

```diff
-       var JI;
-       let iI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
-       if (!(II instanceof Error) || !EI.test(II.message)) return {};
-       if (!("detached" in iI)) return {
-         arrayBufferDetached: "absent"
-       };
-       return {
-         arrayBufferDetached: (0, pI.X)(null === (JI = (0, pI.P)(iI, "detached")) || void 0 === JI ? void 0 : JI.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
+       HO = {
+         pack: OO.metaData.id === TO.d ? null : OO
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L19340-L19350` → after: `L1234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L1234) · [Before (L19340-L19350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L19340-L19350)

```diff
-       let JI = "[object Object]";
-       try {
-         JI = String(II)
-       } catch {}
-       if ("[object Object]" !== JI) return JI;
-       try {
-         var iI, pI;
-         return null !== (iI = null === (pI = JSON.stringify(II)) || void 0 === pI ? void 0 : pI.slice(0, wI)) && void 0 !== iI ? iI : JI
-       } catch {
-         return JI
-       }
+       return !(null === HO || !(0, SO.h)(HO.pack, OO)) && (HO = null, !0)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L19353-L19373` → after: `L1237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/149.js#L1237) · [Before (L19353-L19373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/149.js#L19353-L19373)

```diff
-   13795: II => {
-     II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAICAYAAADA+m62AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAHklEQVR4nGNY3x/6nxjMQH2Fcyq8/hODaWA11d0IAPvLyX36T0UzAAAAAElFTkSuQmCC"
-   },
-   21850: II => {
-     II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJUAAAC4CAYAAADqkK6nAAAAAXNSR0IArs4c6QAAAuxJREFUeJzt1jFOFHEchuEfxpqeaGusuYDhCpbewMbEwmNYmNBwA0quYLgAtaGF2HuBtVpEWHBNXnBXnqeanUzxT+bNtzMDsOl21nhm8eCnYBvd2c6zxzwFT8N9S7WYmfn0am9mZl6+2H2M87DhLi5/zMzM5/Pvy1u3GrJU5FYt1WJm … [truncated]
-   },
-   23846: II => {
-     II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJUlEQVR4nGMwsIpkIAYz0FThfyjGymcgVSFMEJtCsBjJCgcgeABOGmAZtndiFgAAAABJRU5ErkJggg=="
-   },
-   23848: II => {
-     II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJ0lEQVR4nGMwsIpkIAYzQBn/kTBWMQYsgtgwA+0UMuBTNIgU4g1wAE6xgffL0CuLAAAAAElFTkSuQmCC"
-   },
-   23852: II => {
-     II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJElEQVR4nGMwsIpkIAYzkKrwPxLGKsZAc4UMaJh8hdQPHoIKAboeZhN3YNlSAAAAAElFTkSuQmCC"
-   },
-   23855: II => {
- ... (5 more removed lines; see GitHub link above)
+   38400: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/150.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/150.js` (69 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L4` → after: `L4-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L4-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/150.js#L4-L54) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/150.js#L4)

```diff
-   39070: (II, JI, iI) => {
+   7911: (OO, DO, MO) => {
+     var TO = MO(7919);
+ 
+     function SO() {}
+ 
+     function HO() {}
+     HO.resetWarningCache = SO, OO.exports = function() {
+       function OO(OO, DO, MO, SO, HO, IO) {
+         if (IO !== TO) {
+           var uO = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
+           throw uO.name = "Invariant Violation", uO
+         }
+       }
+ 
+       function DO() {
+         return OO
+ ... (35 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L6` → after: `L56-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/150.js#L56-L57) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/150.js#L6)

```diff
-       b: () => kI
+       c: () => gO,
+       e: () => EO
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L8-L15` → after: `L59-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L59-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/150.js#L59-L67) · [Before (L8-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/150.js#L8-L15)

```diff
-     var pI = iI(1639),
-       rI = iI(1427),
-       mI = iI.n(rI),
-       EI = iI(2048),
-       gI = iI(2046),
-       wI = iI(2845),
-       MI = iI(2640),
-       uI = iI(1453);
+     var TO = MO(63),
+       SO = MO(1804),
+       HO = MO(1489),
+       IO = MO(1951),
+       uO = MO(6472),
+       kO = MO(7858),
+       aO = MO(1564),
+       QO = MO(1602),
+       LO = MO(1386);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L18-L25` → after: `L70-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L70-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/150.js#L70-L103) · [Before (L18-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/150.js#L18-L25)

```diff
-       return Array.isArray(II) ? II.map((II => "object" === typeof II && "style" in II && II.style ? {
-         ...II,
-         style: {
-           ...II.style,
-           colour: void 0,
-           color: void 0
-         }
-       } : II)) : II
+       let {
+         loading: DO,
+         schematics: MO,
+         onSchematicPicked: TO,
+         selectedSchematicIdList: SO = [],
+         disableAutoExport: kO
+       } = OO;
+       const {
+         t: aO
+       } = (0, HO.E)();
+       return (0, LO.jsxs)("div", {
+         className: "SchematicList",
+         children: [DO && (0, LO.jsx)(IO.c, {}), !DO && 0 === MO.length && (0, LO.jsx)("div", {
+           className: "NoSchematicsText",
+           children: aO("worldBuilder:noSavedSchematic")
+         }), !DO && MO.map((OO => (0, LO.jsx)(uO.h, {
+ ... (18 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L31-L36` → after: `L108-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L108-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/150.js#L108-L110) · [Before (L31-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/150.js#L31-L36)

```diff
-         title: rI,
-         buttonText: kI,
-         onClick: eI,
-         analyticsClick: PI,
-         touchPressOn: DI,
-         compact: LI = !1
+         ownedSchematics: DO,
+         currentWorldSchematicId: MO,
+         onClose: SO
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L38-L59` → after: `L112-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L112-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/150.js#L112-L148) · [Before (L38-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/150.js#L38-L59)

```diff
-       return (0, uI.jsxs)(pI.d, {
-         level: 2,
-         className: mI()("ShopHyperOffer", {
-           Compact: LI
-         }),
-         "data-pad-focusable": !0,
-         ...(0, EI.getAnalyticsClickAttributes)(PI),
-         ...DI ? (0, gI.h)(eI, DI) : {
-           onClick: eI
-         },
-         children: [(0, uI.jsx)(wI.c, {
-           className: "ShopHyperOfferLogo"
-         }), (0, uI.jsx)("div", {
-           className: "ShopHyperOfferTitle",
-           children: (0, uI.jsx)(MI.c, {
-             text: null !== (JI = xI(rI)) && void 0 !== JI ? JI : ""
- ... (6 more removed lines; see GitHub link above)
+       const {
+         t: IO
+       } = (0, HO.E)(), [uO, zO] = (0, TO.useState)(null);
+       return (0, LO.jsxs)("div", {
+         className: "SchematicListWindow",
+         children: [null === uO && (0, LO.jsxs)(LO.Fragment, {
+           children: [(0, LO.jsx)(QO.b, {
+             role: "heading",
+             "aria-level": 1,
+             children: IO("worldBuilder:schematicList")
+           }), (0, LO.jsxs)("div", {
+             className: "SchematicPopupBody",
+             children: [(0, LO.jsx)("h2", {
+               className: "SchematicPopupSubtitle",
+               children: IO("worldBuilder:clickSchematicForOptions")
+             }), (0, LO.jsx)(aO.b, {
+ ... (21 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L64` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/150.js#L171) · [Before (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/150.js#L64)

```diff
-   7976: (II, JI, iI) => {
+   7848: (OO, DO, MO) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L66` → after: `L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/150.js#L173) · [Before (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/150.js#L66)

```diff
-       d: () => gI
+       e: () => gO
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L68-L69` → after: `L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/150.js#L175) · [Before (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/150.js#L68-L69)

```diff
-     var pI = iI(66),
-       rI = iI(1427),
+     var TO = MO(1348),
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L71` → after: `L177-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L177-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/150.js#L177-L183) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/150.js#L71)

```diff
-       EI = iI(1453);
+       HO = MO(1844),
+       IO = MO(1951),
+       uO = MO(5102),
+       kO = MO(761),
+       aO = MO(5038),
+       QO = MO(6510),
+       LO = MO(1386);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L75-L79` → after: `L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/150.js#L187) · [Before (L75-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/150.js#L75-L79)

```diff
-         columns: JI,
-         rows: iI,
-         getRowKey: rI,
-         renderRow: gI,
-         className: wI
+         game: DO
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L81-L87` → after: `L189-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L189-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/150.js#L189-L208) · [Before (L81-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/150.js#L81-L87)

```diff
-       return (0, EI.jsxs)("table", {
-         className: mI()("Table", wI),
-         children: [(0, EI.jsx)("thead", {
-           children: (0, EI.jsx)("tr", {
-             children: JI.map((II => (0, EI.jsx)("th", {
-               children: II.header
-             }, II.key)))
+       const MO = (0, kO.is99NightsCrazyGamesBundle)() ? "large" : "small",
+         TO = (0, aO.f)(DO, MO),
+         gO = (0, uO.h)(TO),
+         zO = void 0 !== gO.blurhash;
+       return (0, LO.jsxs)("div", {
+         className: "SchematicImageContainer",
+         children: [gO.isLoading && !zO && (0, LO.jsx)(IO.c, {
+           loaderType: "Secondary"
+         }), !gO.failed && (null !== gO.src || zO) && (0, LO.jsx)("div", {
+           className: SO()("SchematicImage", QO.i, {
+             SchematicImageFadeIn: gO.fadeIn && !zO
+           }),
+           style: (0, QO.e)(gO),
+           children: (0, LO.jsx)(QO.d, {
+             image: gO
+           })
+ ... (4 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L97` → after: `L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/150.js#L214) · [Before (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/150.js#L97)

```diff
-   42262: (II, JI, iI) => {
+   7933: (OO, DO, MO) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L99-L105` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/150.js#L216) · [Before (L99-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/150.js#L99-L105)

```diff
-       d: () => uI,
-       e: () => mI,
-       h: () => kI,
-       j: () => gI,
-       l: () => wI,
-       p: () => eI,
-       s: () => MI
+       c: () => xO
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L107-L118` → after: `L218-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L218-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/150.js#L218-L230) · [Before (L107-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/150.js#L107-L118)

```diff
-     var pI = iI(19),
-       rI = iI(1829);
-     const mI = "clientGameKillfeedChanged";
-     let EI = null;
- 
-     function gI() {
-       return (0, rI.f)() ? null : EI
-     }
- 
-     function wI() {
-       pI.p.Mx(mI)
-     }
+     var TO = MO(63),
+       SO = MO(1348),
+       HO = MO.n(SO),
+       IO = MO(7900),
+       uO = MO(1951),
+       kO = MO(1489),
+       aO = MO(6067),
+       QO = MO(6211),
+       LO = MO(1844),
+       gO = MO(6073),
+       zO = MO(7937),
+       EO = MO(7944),
+       PO = MO(1386);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L121-L122` → after: `L233-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L233-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/150.js#L233-L279) · [Before (L121-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/150.js#L121-L122)

```diff
-       return EI = II, wI(), () => {
-         EI === II && (EI = null, wI())
+       let {
+         folderName: DO,
+         onTexturePackUpdated: SO,
+         disabled: xO = !1,
+         maxFileSizeMb: XO,
+         packOwner: pO
+       } = OO;
+       const {
+         t: wO
+       } = (0, kO.E)(), [CO, ZO] = (0, TO.useState)(!1), [KO, UO] = (0, TO.useState)(null), [sO, AO] = (0, TO.useState)(null), RO = (0, TO.useRef)(null);
+       async function jO(OO) {
+         ZO(!0);
+         try {
+           const DO = await (0, aO.t)(OO);
+           if ("customGame" === pO && (0, QO.m)(DO)) return void UO(wO(QO.e));
+           if (void 0 !== XO) {
+ ... (31 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L125-L126` → after: `L353-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L353-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/150.js#L353-L364) · [Before (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/150.js#L125-L126)

```diff
-     const uI = "clientGameHeldItemLabelChanged";
-     let xI = null;
+   },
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
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L129` → after: `L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/150.js#L367) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/150.js#L129)

```diff
-       return (0, rI.f)() ? null : xI
+       return !(0, IO.isMobile)()
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L133-L135` → after: `L371-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L371-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/150.js#L371-L402) · [Before (L133-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/150.js#L133-L135)

```diff
-       return xI = II, pI.p.Mx(uI), () => {
-         xI === II && (xI = null, pI.p.Mx(uI))
-       }
+       let {
+         disabled: DO,
+         openFolderPicker: MO,
+         onFiles: IO
+       } = OO;
+       const {
+         t: QO
+       } = (0, HO.E)(), LO = (0, TO.useRef)(null);
+       return (0, kO.jsxs)("div", {
+         className: "PackPickButtons",
+         "data-pad-mouse-only": !0,
+         children: [(0, kO.jsx)("input", {
+           ref: LO,
+           type: "file",
+           accept: ".zip,application/zip",
+           hidden: !0,
+ ... (16 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L138` → after: `L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/150.js#L405) · [Before (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/150.js#L138)

```diff
-   66823: (II, JI, iI) => {
+   7931: (OO, DO, MO) => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L140` → after: `L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/150.js#L407) · [Before (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/150.js#L140)

```diff
-       d: () => mI,
+       e: () => PO,
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L143-L153` → after: `L410-L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L410-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/150.js#L410-L433) · [Before (L143-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/150.js#L143-L153)

```diff
-     var pI = iI(19),
-       rI = iI(1937);
-     class mI {
-       constructor(II, JI) {
-         this.sliceEvent = II, this.slices = JI, this.seq = 0
-       }
-       get(II) {
-         return this.slices[II]
-       }
-       set(II, JI) {
-         this.slices[II] = JI, pI.p.Mx(this.sliceEvent(II), JI, !0)
+     var TO = MO(6067),
+       SO = MO(2988),
+       HO = MO(63),
+       IO = MO(1348),
+       uO = MO.n(IO),
+       kO = MO(1564),
+       aO = MO(1951),
+       QO = MO(6065),
+       LO = MO(1804),
+       gO = MO(7933),
+       zO = MO(7950),
+       EO = MO(1386);
+ 
+     function PO() {
+       var OO;
+       const [, DO] = (0, HO.useReducer)((OO => OO + 1), 0);
+ ... (8 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L155-L159` → after: `L435-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L435-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/150.js#L435-L449) · [Before (L155-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/150.js#L155-L159)

```diff
-       entry(II) {
-         return {
-           seq: ++this.seq,
-           at: performance.now(),
-           wire: II
+       async function IO(OO) {
+         if (QO.b.getId() !== OO.metaData.id) {
+           if (QO.b.getId() === SO.n.CUSTOM && QO.b.getFromFolderName()) {
+             const OO = LO.NotificationProvider.showPromptPopup({
+               title: "settingsMenu:loseChangesTitle",
+               subtitle: "settingsMenu:loseChangesSubtitle",
+               confirmText: "general:continue",
+               tone: "destructive",
+               confirmTooltip: "",
+               cancelText: "general:cancel",
+               cancelTooltip: ""
+             });
+             if (!0 !== await OO.getResult()) return
+           }
+           MO(OO)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L179-L181` → after: `L477-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L477-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/150.js#L477-L480) · [Before (L179-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/150.js#L179-L181)

```diff
-         place: JI,
-         hidden: iI = !1,
-         children: pI
+         id: DO,
+         isSelected: MO,
+         setSelected: IO,
+         disabled: QO = !1
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L183-L185` → after: `L482-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L482-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/150.js#L482-L497) · [Before (L183-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/150.js#L183-L185)

```diff
-       return "OverHotbar" !== JI ? (0, EI.jsx)("div", {
-         className: rI()("ClientGameCentreSlot", JI, {
-           Hidden: iI
+       const [LO, gO] = (0, HO.useState)(!0), [zO, PO] = (0, HO.useState)(""), [xO, XO] = (0, HO.useState)(""), [pO, wO] = (0, HO.useState)(""), CO = (0, HO.useRef)({});
+       return (0, HO.useEffect)((() => {
+         (0, TO.q)(DO).then((OO => {
+           var DO;
+           OO && (CO.current = OO, gO(!1), PO(CO.current.metaData.name), XO(CO.current.metaData.author), wO(null !== (DO = CO.current.metaData.previewImage) && void 0 !== DO ? DO : ""))
+         })).catch((OO => {
+           console.warn(`Failed to fetch texture pack ${DO}`, OO)
+         }))
+       }), [DO]), (0, EO.jsxs)(kO.b, {
+         level: 3,
+         "data-pad-focusable": !0,
+         "aria-disabled": QO || void 0,
+         className: uO()("TexturePack", {
+           Selected: MO,
+           Custom: DO === SO.n.CUSTOM,
+           Disabled: QO
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L187-L195` → after: `L499-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L499-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/150.js#L499-L516) · [Before (L187-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/150.js#L187-L195)

```diff
-         children: pI
-       }) : (0, EI.jsx)(mI.f, {
-         children: (0, EI.jsx)("div", {
-           className: "ClientGameOverHotbar",
-           children: (0, EI.jsx)("div", {
-             className: "ClientGameCentreSlot OverHotbar",
-             children: pI
-           })
-         })
+         onClick: () => {
+           LO || QO || IO(CO.current)
+         },
+         children: [(0, EO.jsx)("div", {
+           className: "TexturePackBg",
+           style: {
+             backgroundImage: pO ? `url(${pO})` : void 0
+           }
+         }), LO && (0, EO.jsx)("div", {
+           className: "TexturePackName",
+           children: (0, EO.jsx)(aO.c, {})
+         }), !LO && zO && (0, EO.jsx)("div", {
+           className: "TexturePackName",
+           children: zO
+         }), !LO && xO && (0, EO.jsx)("div", {
+           className: "TexturePackAuthor",
+ ... (2 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L199` → after: `L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/150.js#L520) · [Before (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/150.js#L199)

```diff
-   66808: (II, JI, iI) => {
+   7937: (OO, DO, MO) => {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L204-L273` → after: `L526-L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L526-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/150.js#L526-L527) · [Before (L204-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/150.js#L204-L273)

```diff
-     var pI = iI(66811),
-       rI = iI(47009),
-       mI = iI(19);
-     const EI = "clientGame:mapVote";
-     class gI {
-       constructor(II, JI) {
-         this.Mx = II, this.api = JI, this.view = {
-           hidden: !1,
-           pending: null
-         }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = II => {
-           this.unsent = !0, this.set({
-             hidden: !0,
-             pending: II
-           }), this.flush()
-         }, this.addMap = (II, JI) => {
-           this.api.sendMessageToServer(pI.g, {
- ... (54 more removed lines; see GitHub link above)
+     var TO = MO(5672);
+     const SO = [OO => OO.strict ? "strict" : "nonStrict", OO => OO.program];
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L275-L278` → after: `L529-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L529-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/150.js#L529-L533) · [Before (L275-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/150.js#L275-L278)

```diff
-     function wI(II) {
-       return new gI((II => {
-         mI.p.Mx(EI, II, !0)
-       }), II)
+     function HO(OO, DO) {
+       let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const TO = {};
+       for (const SO in MO) TO[SO] = `\0${SO}\0`;
+       return OO(DO, TO).replace(/\0(\w+)\0/g, ((OO, DO) => MO[DO]))
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L321-L323` → after: `L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/150.js#L537) · [Before (L321-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/150.js#L321-L323)

```diff
-       var JI;
-       let iI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AI;
-       return null !== (JI = (0, NI.b)(iI, II)) && void 0 !== JI ? JI : null
+       return null === OO.file ? null : OO.line > 0 ? `${OO.file}:${OO.line}` : OO.file
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L338-L413` → after: `L540-L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L540-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/150.js#L540-L544) · [Before (L338-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/150.js#L338-L413)

```diff
-     function OI() {
-       var II, JI;
-       return null !== (II = null === (JI = VI(EI.c)) || void 0 === JI ? void 0 : JI.price) && void 0 !== II ? II : null
-     }
- 
-     function YI(II, JI, iI, rI) {
-       const {
-         t: mI
-       } = (0, cI.D)(), [gI, wI] = (0, pI.useState)(!1), [MI, uI] = (0, pI.useState)(!1), xI = rI && "open" === (null === II || void 0 === II ? void 0 : II[0]) ? II[1] : null, kI = rI && "pending" === (null === II || void 0 === II ? void 0 : II[0]);
-       (0, pI.useEffect)((() => {
-         if (!rI) return;
-         JI.showAddMap(!0);
-         const II = setInterval((() => {
-           JI.showAddMap(!0)
-         }), TI);
-         return () => {
- ... (60 more removed lines; see GitHub link above)
+     function uO(OO) {
+       const DO = new Map(OO.map((OO => [kO(OO).join("."), OO])));
+       if (0 === DO.size) return [];
+       const MO = QO([...DO.values()]);
+       return 0 === MO[0].length ? [] : MO
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L417-L436` → after: `L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/150.js#L548) · [Before (L417-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/150.js#L417-L436)

```diff
-       let {
-         name: JI,
-         src: iI
-       } = II;
-       const {
-         t: pI
-       } = (0, cI.D)();
-       return (0, SI.jsxs)("div", {
-         className: "MapAddConfirmCard",
-         children: [(0, SI.jsx)("img", {
-           alt: "",
-           src: iI
-         }), (0, SI.jsx)("div", {
-           className: "MapAddConfirmName",
-           children: JI
-         }), (0, SI.jsx)("div", {
- ... (4 more removed lines; see GitHub link above)
+       return SO.map((DO => DO(OO)))
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L440-L446` → after: `L553-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L553-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/150.js#L553-L563) · [Before (L440-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/150.js#L440-L446)

```diff
-       let {
-         price: JI
-       } = II;
-       return (0, SI.jsxs)("span", {
-         className: "MapAddPrice",
-         children: [(0, SI.jsx)(jI.f, {}), JI]
-       })
+       const DO = SO.map((DO => new Set(OO.map(DO)))),
+         MO = DO.reduce(((OO, DO) => OO * DO.size), 1),
+         TO = DO.every(((OO, DO) => 1 === OO.size || OO.size === aO[DO]));
+       if (MO === OO.length && TO) return [SO.filter(((OO, MO) => 1 === DO[MO].size)).map((DO => DO(OO[0])))];
+       let HO = null;
+       for (let IO = 0; IO < SO.length; IO++) {
+         if (1 === DO[IO].size) continue;
+         const MO = LO(OO, SO[IO]).flatMap(QO);
+         (null === HO || MO.length < HO.length) && (HO = MO)
+       }
+       return HO
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L449-L468` → after: `L566-L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L566-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/150.js#L566-L573) · [Before (L449-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/150.js#L449-L468)

```diff
-     function UI(II) {
-       let {
-         adding: JI,
-         price: iI,
-         onOpen: pI
-       } = II;
-       const {
-         t: rI
-       } = (0, cI.D)();
-       return (0, SI.jsxs)("button", {
-         type: "button",
-         className: "MapAddHeaderButton",
-         disabled: JI,
-         ...(0, nI.h)(pI, "pointerup"),
-         children: [(0, SI.jsx)(wI.d, {
-           name: "plus"
- ... (4 more removed lines; see GitHub link above)
+     function LO(OO, DO) {
+       const MO = new Map;
+       for (const SO of OO) {
+         var TO;
+         const OO = DO(SO);
+         MO.set(OO, [...null !== (TO = MO.get(OO)) && void 0 !== TO ? TO : [], SO])
+       }
+       return [...MO.values()]
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L473-L476` → after: `L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/150.js#L600) · [Before (L473-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/150.js#L473-L476)

```diff
-         maps: JI,
-         imageDir: iI,
-         onPick: pI,
-         onBack: rI
+         onFilePicked: DO
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L480` → after: `L604-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L604-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/150.js#L604-L613) · [Before (L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/150.js#L480)

```diff
-       } = (0, cI.D)();
+       } = (0, PO.E)(), [TO, SO] = (0, LO.useState)(null), {
+         getRootProps: HO,
+         getInputProps: IO,
+         isDragActive: uO
+       } = (0, kO.c)({
+         onDrop: OO => {
+           OO.length > 0 && SO(OO[0])
+         },
+         useFsAccessApi: !1
+       }), aO = TO && TO.size > 1024 * EO.bd;
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L482` → after: `L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/150.js#L615) · [Before (L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/150.js#L482)

```diff
-         className: "MapAddPicker",
+         className: "SchematicUploadContainer",
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L484-L494` → after: `L617-L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L617-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/150.js#L617-L647) · [Before (L484-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/150.js#L484-L494)

```diff
-           className: "MapVoteHeader MapAddPickerHeader",
-           children: [(0, SI.jsx)("span", {
-             className: "MapVoteTitle",
-             children: mI("mapPick:pickTitle")
-           }), (0, SI.jsxs)("button", {
-             type: "button",
-             className: "MapVoteHide",
-             ...(0, nI.h)(rI, "pointerup"),
-             children: [(0, SI.jsx)(wI.d, {
-               name: "arrow-left"
-             }), mI("mapPick:back")]
+           ...HO({
+             className: QO()("SchematicUpload", {
+               ActiveDrag: uO
+             })
+           }),
+           children: [(0, wO.jsx)("input", {
+             ...IO({
+               accept: ".bloxdschem"
+             })
+           }), !uO && TO ? (0, wO.jsxs)(wO.Fragment, {
+             children: [(0, wO.jsx)("div", {
+               className: QO()("SchematicUploadIcon", "Active", {
+                 TooBig: aO
+               }),
+               children: (0, wO.jsx)(xO.b, {
+                 name: "file-lines"
+ ... (15 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L496-L537` → after: `L649-L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L649-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/150.js#L649-L657) · [Before (L496-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/150.js#L496-L537)

```diff
-         }), (0, SI.jsx)("div", {
-           className: "MapAddPickerMaps",
-           children: JI.map((II => {
-             const [JI, rI, mI] = II;
-             return (0, SI.jsx)(vI, {
-               name: rI,
-               src: `/textures/games/${iI}/${mI}`,
-               onPick: () => {
-                 pI(II)
-               }
-             }, JI)
-           }))
-         })]
-       })
-     }
- 
- ... (26 more removed lines; see GitHub link above)
+         }), (0, wO.jsx)(zO.m, {
+           disabled: aO || !TO,
+           className: "SchematicUploadButton",
+           onClick: () => {
+             !aO && TO && DO(TO)
+           },
+           children: aO ? MO("worldBuilder:fileTooBig", {
+             maxSizeKb: EO.bd
+           }) : MO("worldBuilder:upload")
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L545` → after: `L664-L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L664-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/150.js#L664-L667) · [Before (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/150.js#L545)

```diff
-         addedBy: iI
+         ownedSchematics: DO,
+         onClose: MO,
+         onChosenPreset: TO,
+         onChosenFile: SO
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L549-L558` → after: `L671-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L671-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/150.js#L671-L706) · [Before (L549-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/150.js#L549-L558)

```diff
-       } = (0, cI.D)(), rI = null === (JI = (0, yI.n)("players").byId[iI]) || void 0 === JI ? void 0 : JI.name, mI = rI ? pI("mapPick:addedBy", {
-         player: (0, sI.d)(rI, oI.gameBridge.latest("hiddenPlayerNames"))
-       }) : pI("mapPick:addedTag");
-       return (0, SI.jsxs)("span", {
-         className: "MapVoteCardAdded",
-         children: [(0, SI.jsx)(wI.d, {
-           name: "plus"
-         }), (0, SI.jsx)("span", {
-           className: "MapVoteCardAddedText",
-           children: mI
+       } = (0, PO.E)();
+       return (0, wO.jsxs)(wO.Fragment, {
+         children: [(0, wO.jsx)(pO.b, {
+           role: "heading",
+           "aria-level": 1,
+           children: HO("worldBuilder:loadSchematic")
+         }), (0, wO.jsxs)("div", {
+           className: "SchematicPopupBody",
+           children: [(0, wO.jsx)("h2", {
+             className: "SchematicPopupSubtitle",
+             children: HO("worldBuilder:chooseOneOfYourSchematics")
+           }), (0, wO.jsx)(XO.b, {
+             level: 2,
+             className: "SchematicPopupSchematicListContainer",
+             children: (0, wO.jsx)(uO.c, {
+               schematics: DO,
+ ... (20 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L562-L580` → after: `L710-L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L710-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/150.js#L710-L713) · [Before (L562-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/150.js#L562-L580)

```diff
-     var BI = iI(4523),
-       IJ = iI(2836),
-       JJ = iI(6446),
-       iJ = iI(1477),
-       pJ = iI(19);
-     const rJ = 4,
-       mJ = 1e3,
-       EJ = [".LobbyStatus"],
-       gJ = [...EJ, ".ChatIconWrapper", ".ChatInputWrapper"],
-       wJ = [...gJ, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
-       MJ = [".BottomMiddleElements > *", "#clientGameHud-bottom > *", ".MiddleTextBottom .MiddleText", ".ControlsTutorialDiv"],
-       uJ = [...MJ, ".HotBarContainer.Touch .TouchInventoryKey"];
-     const xJ = "mapVoteStrip",
-       kJ = 8;
- 
-     function eJ() {
- ... (3 more removed lines; see GitHub link above)
+     var KO = MO(7858),
+       UO = MO(2236),
+       sO = MO(6797),
+       AO = MO(372);
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L583` → after: `L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/150.js#L716) · [Before (L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/150.js#L583)

```diff
-       var JI, iI, rI, kI, PI;
+       var DO;
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L585-L591` → after: `L718-L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L718-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/150.js#L718-L722) · [Before (L585-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/150.js#L585-L591)

```diff
-         maps: qI,
-         myVoteWeight: yI,
-         votes: NI,
-         imageDir: AI,
-         mutationLabel: VI,
-         className: bI,
-         mapAdd: GI
+         ownedSchematics: MO,
+         onClose: TO,
+         onChosenEdit: SO,
+         onChosenNew: HO,
+         onChosenDownload: IO
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L595-L757` → after: `L726-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L726-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/150.js#L726-L765) · [Before (L595-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/150.js#L595-L757)

```diff
-       } = (0, cI.D)(), oI = yI > 1, sI = (0, uI.i)(), tI = !oI && sI, [TI, RI] = (0, pI.useState)(null), QI = (0, HI.h)(CI.c, NI.getView()), {
-         isTouchScreen: vI,
-         loadingOverlayVisible: zI
-       } = (0, ZI.o)(["isTouchScreen", "loadingOverlayVisible"]), kJ = (0, KI.f)().length > 0, PJ = function(II, JI) {
-         const [iI, rI] = (0, pI.useState)(null);
-         return (0, pI.useLayoutEffect)((() => {
-           if (!II) return;
-           const iI = () => {
-             const iI = II.getBoundingClientRect(),
-               pI = II => [...document.querySelectorAll(II.join(","))].flatMap((II => {
-                 const JI = II.getBoundingClientRect(),
-                   pI = (JI.left + JI.right) / 2,
-                   rI = (0, IJ.e)(II) && !II.closest(".HudPreviewStage");
-                 return JI.width > 0 && JI.height > 0 && pI > iI.left && pI < iI.right && rI ? [JI] : []
-               })),
-               mI = JI && matchMedia("(orientation: portrait)").matches,
- ... (147 more removed lines; see GitHub link above)
+       } = (0, PO.E)(), [aO, QO] = (0, LO.useState)("choose"), [gO, EO] = (0, LO.useState)(null), [xO, CO] = (0, LO.useState)(null);
+       return (0, wO.jsxs)(wO.Fragment, {
+         children: [(0, wO.jsx)(pO.b, {
+           role: "heading",
+           "aria-level": 1,
+           children: kO("worldBuilder:saveSchematic")
+         }), (0, wO.jsxs)("div", {
+           className: "SchematicPopupBody",
+           children: ["choose" === aO && (0, wO.jsxs)(wO.Fragment, {
+             children: [(0, wO.jsx)("h2", {
+               className: "SchematicPopupSubtitle",
+               children: kO("worldBuilder:overwriteOneOfYourSchematics")
+             }), (0, wO.jsx)(XO.b, {
+               level: 2,
+               className: "SchematicPopupSchematicListContainer",
+               children: (0, wO.jsx)(uO.c, {
+ ... (24 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L760-L772` → after: `L768-L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L768-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/150.js#L768-L772) · [Before (L760-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/150.js#L760-L772)

```diff
-           }), oI && (0, SI.jsx)("div", {
-             className: "MapVoteHyperLine",
-             children: jI("hyperMapVote:yourVoteCounts")
-           }), XJ.pickerOpen && null !== XJ.maps && (0, SI.jsx)(lI, {
-             maps: XJ.maps,
-             imageDir: AI,
-             onPick: XJ.buy,
-             onBack: XJ.pressBack
-           }), (0, SI.jsx)("div", {
-             className: "MapVoteCards",
-             hidden: XJ.pickerOpen,
-             style: {
-               "--map-cards": qI.length
+           }), "choose" !== aO && (0, wO.jsx)(jO, {
+             type: xO,
+             ownedSchematics: MO,
+             onSubmit: (OO, DO, MO) => {
+               "file" === xO ? IO(DO, OO) : "new" === xO ? HO(DO, MO, OO) : SO(gO, DO, MO, OO), TO()
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L774-L785` → after: `L774-L777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L774-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/150.js#L774-L777) · [Before (L774-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/150.js#L774-L785)

```diff
-             children: qI.map(((II, JI) => (0, SI.jsx)(DJ, {
-               map: II,
-               chance: (0, EI.p)(qI, JI),
-               mine: cJ === II[0],
-               onVote: II => {
-                 NI.vote(II), eJ()
-               },
-               showHeads: !vI,
-               imageDir: AI,
-               mutationLabel: VI(II[3]),
-               addShown: LJ
-             }, II[0])))
+             onBack: () => {
+               QO("choose")
+             },
+             prepopName: "existing" === xO ? null === (DO = MO.find((OO => OO.schematicId === gO))) || void 0 === DO ? void 0 : DO.name : null
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L787` → after: `L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/150.js#L779) · [Before (L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/150.js#L787)

```diff
-         })
+         })]
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L793-L800` → after: `L785-L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L785-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/150.js#L785-L789) · [Before (L793-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/150.js#L793-L800)

```diff
-         map: JI,
-         chance: iI,
-         mine: rI,
-         onVote: EI,
-         showHeads: gI,
-         imageDir: MI,
-         mutationLabel: uI,
-         addShown: xI
+         type: DO,
+         prepopName: MO,
+         ownedSchematics: TO,
+         onSubmit: SO,
+         onBack: HO
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L804-L845` → after: `L793-L831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L793-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/150.js#L793-L831) · [Before (L804-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/150.js#L804-L845)

```diff
-       } = (0, cI.D)(), [DI, LI, XI, , HI, , , qI, hI, ZI] = JI, [KI, yI] = (0, pI.useState)(!1);
-       return (0, SI.jsxs)(eI.d, {
-         as: "button",
-         level: 2,
-         surface: "tint",
-         type: "button",
-         className: mI()("MapVoteCard", {
-           Mine: rI
-         }),
-         "aria-pressed": rI,
-         ...(0, nI.h)((() => {
-           rI || EI(DI)
-         }), "pointerup"),
-         children: [(0, SI.jsxs)("div", {
-           className: "MapVoteCardImage",
-           children: [null !== hI && (0, SI.jsx)(kI.d, {
- ... (26 more removed lines; see GitHub link above)
+       } = (0, PO.E)(), [uO, kO] = (0, LO.useState)(""), [aO, gO] = (0, LO.useState)(""), [EO, xO] = (0, LO.useState)(null), [XO, pO] = (0, LO.useState)(!0), CO = OO => {
+         var SO;
+         OO = null !== (SO = OO) && void 0 !== SO ? SO : uO;
+         const HO = (0, AO.ub)(OO, "new" === DO || "existing" === DO && OO !== MO);
+         return HO ? (xO(IO(HO.translationKey, HO.params)), !1) : "new" === DO && TO.find((DO => DO.name === OO)) ? (xO(IO("worldBuilder:schematicAlreadyExists")), !1) : (xO(null), !0)
+       };
+       return (0, wO.jsxs)("div", {
+         className: "SaveSchematicWindow",
+         children: [(0, wO.jsx)("h2", {
+           className: "SchematicPopupSubtitle",
+           children: IO("general:name")
+         }), (0, wO.jsx)(UO.b, {
+           className: QO()("SaveSchematicName", {
+             Error: EO
+           }),
+           forcedText: MO,
+ ... (23 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L847-L855` → after: `L833-L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L833-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/150.js#L833-L845) · [Before (L847-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/150.js#L847-L855)

```diff
-           className: "MapVoteCardInfo",
-           children: [(0, SI.jsx)("span", {
-             className: "MapVoteCardName",
-             children: LI
-           }), (0, SI.jsxs)("span", {
-             className: "MapVoteCardVotes",
-             children: [qI.length, (0, SI.jsx)(wI.d, {
-               name: "user"
-             })]
+           className: QO()("SaveSchematicCheckboxContainer", {
+             WarningBorder: "existing" === DO
+           }),
+           children: [(0, wO.jsx)(sO.c, {
+             checked: XO,
+             onChange: OO => {
+               pO(OO.target.checked)
+             },
+             disabled: !1,
+             className: "SaveSchematicCheckbox"
+           }), (0, wO.jsx)("h1", {
+             className: "SchematicPopupSubtitle",
+             children: IO("existing" === DO ? "worldBuilder:overwriteLobbyCode" : "worldBuilder:includeLobbyCode")
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L857-L863` → after: `L847-L849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L847-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/150.js#L847-L849) · [Before (L857-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/150.js#L857-L863)

```diff
-         }), (0, SI.jsx)("div", {
-           className: "MapVoteCardBar",
-           children: (0, SI.jsx)("i", {
-             style: {
-               width: `${iI}%`
-             }
-           })
+         }), "existing" === DO && (0, wO.jsx)("div", {
+           className: "SaveSchematicLobbyCodeWarning",
+           children: IO("worldBuilder:lobbyCodeWarning")
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L865-L872` → after: `L851-L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L851-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/150.js#L851-L861) · [Before (L865-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/150.js#L865-L872)

```diff
-           className: "MapVoteCardFooter",
-           children: [gI && (0, SI.jsx)(LJ, {
-             voters: qI
-           }), (0, SI.jsx)("span", {
-             className: "MapVoteCardChance",
-             children: PI("clientGameLobby:chance", {
-               percent: iI
-             })
+           className: "SaveSchematicButtons",
+           children: [(0, wO.jsx)(zO.m, {
+             className: "SaveSchematicButton",
+             onClick: () => {
+               CO() && SO(XO, uO, aO)
+             },
+             children: IO("file" === DO ? "general:download" : "general:save")
+           }), (0, wO.jsx)(zO.R, {
+             className: "SaveSchematicButton",
+             onClick: HO,
+             children: IO("general:cancel")
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L877-L955` → after: `L866-L875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L866-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/150.js#L866-L875) · [Before (L877-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/150.js#L877-L955)

```diff
- 
-     function LJ(II) {
-       let {
-         voters: JI
-       } = II;
-       const iI = (0, yI.n)("players");
-       return (0, SI.jsx)("span", {
-         className: "MapVoteCardHeads",
-         children: JI.slice(0, kJ).map((II => {
-           var JI;
-           const pI = null === (JI = iI.byId[II]) || void 0 === JI ? void 0 : JI.cosmetics;
-           return pI && (0, SI.jsx)(PI.b, {
-             cosmetics: pI
-           }, II)
-         }))
-       })
- ... (63 more removed lines; see GitHub link above)
+     var eO = MO(1989),
+       yO = MO(1540),
+       iO = MO(1415);
+     async function YO(OO) {
+       var DO;
+       let MO;
+       try {
+         const DO = await iO.userContextManager.getCurrentUserContext();
+         MO = await eO.d.makeSocialApiRequest("/social/get-custom-game-live-counts", DO, {
+           schematicId: OO
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L957` → after: `L877-L903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L877-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/150.js#L877-L903) · [Before (L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/150.js#L957)

```diff
-       })
+       } catch (HO) {
+         return console.warn("Couldn't count a custom game's players before saving over it", HO), !0
+       }
+       if (!((null === (DO = MO) || void 0 === DO ? void 0 : DO.players) >= 1)) return !0;
+       const TO = function(OO) {
+           let {
+             lobbies: DO,
+             players: MO
+           } = OO;
+           return DO > 1 ? "worldBuilder:gameUpdateRestartsLobbies" : MO > 1 ? "worldBuilder:gameUpdateRestartsOneLobby" : "worldBuilder:gameUpdateRestartsOneLobbyOnePlayer"
+         }(MO),
+         SO = (0, PO.q)(yO.d.get().getCurrentLanguageCode(), TO);
+       return !0 === await gO.NotificationProvider.showPromptPopup({
+         icon: "rocket-launch",
+         title: TO,
+         textOpts: {
+ ... (11 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L961-L988` → after: `L912-L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L912-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/150.js#L912-L914) · [Before (L961-L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/150.js#L961-L988)

```diff
-       let {
-         columns: JI,
-         teamStyle: iI,
-         rows: pI,
-         getRowKey: mI,
-         renderRow: gI,
-         className: wI,
-         card: uI = !1
-       } = II;
-       const xI = (0, kI.jsx)(MI.d, {
-         className: rI()("MatchBoardTable", {
-           Team: void 0 !== iI
-         }),
-         columns: JI,
-         rows: pI,
-         getRowKey: mI,
- ... (12 more removed lines; see GitHub link above)
+       WO.gameBridge.send("sendChatMessage", {
+         xu: `//export ${OO}`,
+         channelName: null
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L992-L1020` → after: `L918-L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L918-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/150.js#L918-L936) · [Before (L992-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/150.js#L992-L1020)

```diff
-     function DI(II) {
-       let {
-         playerId: JI,
-         name: iI,
-         mine: pI,
-         dead: mI,
-         values: EI,
-         lead: gI,
-         note: wI,
-         style: MI
-       } = II;
-       return (0, kI.jsxs)("tr", {
-         className: rI()({
-           Mine: pI,
-           Dead: mI
-         }),
- ... (13 more removed lines; see GitHub link above)
+     function hO(OO, DO) {
+       if ("devDownloadJson" !== OO) ! function(OO, DO) {
+         const MO = fO.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, IO.b)().websocketUrl);
+         let kO = !1;
+         const aO = async (OO, DO) => {
+           if (kO) return;
+           kO = !0;
+           const {
+             gameNameWithVariation: TO,
+             lobbyName: SO
+           } = (0, IO.b)(), uO = {
+             gameNameWithVariation: TO,
+             lobbyName: SO
+           };
+           return await (0, iO.postJsonWithMetricsCookiesAndJsonResponse)(`${MO}/schematic/${OO}`, HO.o[OO].toBuffer({
+             ...uO,
+ ... (3 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L1022-L1098` → after: `L938-L1004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L938-L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/150.js#L938-L1004) · [Before (L1022-L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/150.js#L1022-L1098)

```diff
-         }), EI.map(((II, JI) => (0, kI.jsx)("td", {
-           children: II
-         }, JI)))]
-       })
-     }
-   },
-   66886: (II, JI, iI) => {
-     iI.d(JI, {
-       d: () => MI
-     });
-     var pI = iI(1427),
-       rI = iI.n(pI),
-       mI = iI(1908),
-       EI = iI(1453);
-     const gI = 19,
-       wI = 2 * Math.PI * gI;
- ... (61 more removed lines; see GitHub link above)
+         };
+         if ("Plugin|WorldBuilder|SaveSchematic" === OO) {
+           let OO = !1;
+           ! function(OO) {
+             let {
+               ownedSchematics: DO,
+               onChosenDownload: MO,
+               onChosenEdit: TO,
+               onChosenNew: SO,
+               onClose: HO
+             } = OO;
+             gO.NotificationProvider.showCustomPopup({
+               body: OO => (0, wO.jsx)(RO, {
+                 ownedSchematics: DO,
+                 onChosenDownload: MO,
+                 onChosenEdit: TO,
+ ... (51 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L1100-L1103` → after: `L1006-L1022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR1006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L1006-L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/150.js#L1006-L1022) · [Before (L1100-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/150.js#L1100-L1103)

```diff
-         }), null === JI && (0, gI.jsx)("div", {
-           className: "MatchDeathHead MatchDeathSkull",
-           children: (0, gI.jsx)(pI.d, {
-             name: "skull"
+         } else if ("Plugin|WorldBuilder|LoadSchematic" === OO) ! function(OO) {
+           let {
+             ownedSchematics: DO,
+             onChosenFile: MO,
+             onChosenPreset: TO,
+             onClose: SO
+           } = OO;
+           gO.NotificationProvider.showCustomPopup({
+             body: OO => (0, wO.jsx)(ZO, {
+               ownedSchematics: DO,
+               onChosenFile: MO,
+               onChosenPreset: TO,
+               onClose: OO
+             }),
+             middleScreenPopupClassName: "SchematicPopup",
+             onClose: SO,
+ ... (1 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L1105-L1122` → after: `L1024-L1086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR1024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L1024-L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/150.js#L1024-L1086) · [Before (L1105-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/150.js#L1105-L1122)

```diff
-         }), (0, gI.jsxs)("div", {
-           className: "MatchDeathWho",
-           children: [iI && (0, gI.jsx)("div", {
-             className: "MatchDeathEyebrow SmallTextBold",
-             children: iI
-           }), (0, gI.jsx)("div", {
-             className: "MatchDeathName FullyFancyText",
-             children: wI
-           }), MI && (0, gI.jsx)("div", {
-             className: "MatchDeathDetail SmallTextBold",
-             children: MI
-           })]
-         }), (0, gI.jsx)(mI.d, {
-           secondsLeft: uI.secondsLeft,
-           totalSeconds: uI.totalSeconds,
-           done: uI.alive || uI.secondsLeft <= 0
- ... (2 more removed lines; see GitHub link above)
+         }({
+           ownedSchematics: DO,
+           onChosenFile: async OO => {
+             const DO = TO.aL.from(await OO.arrayBuffer()),
+               {
+                 gameNameWithVariation: SO,
+                 lobbyName: uO
+               } = (0, IO.b)();
+             await (0, iO.postBinaryWithMetricsCookiesAndCustomResponse)(`${MO}/schematic/upload-schematic`, HO.o["upload-schematic"].toBuffer({
+               gameNameWithVariation: SO,
+               lobbyName: uO,
+               schematic: DO
+             }), {
+               retries: 1
+             }, iO.HttpPayloadType.json)
+           },
+ ... (47 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L1125-L1139` → after: `L1089-L1091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR1089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L1089-L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/150.js#L1089-L1091) · [Before (L1125-L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/150.js#L1125-L1139)

```diff
-   66872: (II, JI, iI) => {
-     iI.d(JI, {
-       e: () => mI
-     });
-     var pI = iI(66),
-       rI = iI(4411);
- 
-     function mI(II) {
-       (0, pI.useEffect)((() => {
-         if (!II) return;
-         const JI = (0, rI.K)(rI.G);
-         return () => {
-           JI(), (0, rI.n)()
-         }
-       }), [II])
+   7954: (OO, DO, MO) => {
+     function TO(OO, DO) {
+       return IO(OO, DO)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L1151` → after: `L1095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR1095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/150.js#L1095) · [Before (L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/150.js#L1151)

```diff
-       return II >= JI - rI
+       return IO(HO(OO), HO(DO))
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L1154-L1163` → after: `L1098-L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR1098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L1098-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/150.js#L1098-L1109) · [Before (L1154-L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/150.js#L1154-L1163)

```diff
-     function EI(II, JI) {
-       var iI;
-       const rI = (0, pI.useRef)(performance.now()),
-         EI = (0, pI.useRef)(JI);
-       !JI && EI.current && (rI.current = performance.now()), EI.current = JI;
-       const gI = (0, pI.useRef)(null);
-       return II && mI(II.at, rI.current) && (gI.current = {
-         diedAt: rI.current,
-         wire: II.wire
-       }), (null === (iI = gI.current) || void 0 === iI ? void 0 : iI.diedAt) === rI.current ? gI.current.wire : null
+     function HO(OO) {
+       var DO, MO, TO, SO, HO;
+       return {
+         textureOverrides: null !== (DO = OO.textureOverrides) && void 0 !== DO ? DO : {},
+         modelOverrides: null !== (MO = OO.modelOverrides) && void 0 !== MO ? MO : {},
+         skyBoxes: null !== (TO = OO.skyBoxes) && void 0 !== TO ? TO : {},
+         customCss: null !== (SO = OO.customCss) && void 0 !== SO ? SO : {
+           fontFaces: [],
+           classStyles: {}
+         },
+         animations: null !== (HO = OO.animations) && void 0 !== HO ? HO : {}
+       }
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L1178` → after: `L1113-L1118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR1113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L1113-L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/150.js#L1113-L1118) · [Before (L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/150.js#L1178)

```diff
-       (0, pI.b)(null === JI ? null : II, JI, rI)
+       if (OO === DO) return !0;
+       if ("object" !== typeof OO || "object" !== typeof DO || null === OO || null === DO || Array.isArray(OO) !== Array.isArray(DO)) return !1;
+       const MO = OO,
+         TO = DO,
+         SO = Object.keys(MO);
+       return SO.length === Object.keys(TO).length && SO.every((OO => Object.prototype.hasOwnProperty.call(TO, OO) && IO(MO[OO], TO[OO])))
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L1181` → after: `L1125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR1125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/150.js#L1125) · [Before (L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/150.js#L1181)

```diff
-   66865: (II, JI, iI) => {
+   7950: (OO, DO, MO) => {
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L1183` → after: `L1127-L1128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR1127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L1127-L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/150.js#L1127-L1128) · [Before (L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/150.js#L1183)

```diff
-       c: () => rI
+       c: () => IO,
+       f: () => uO
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L1185` → after: `L1130-L1132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR1130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L1130-L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/150.js#L1130-L1132) · [Before (L1185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/150.js#L1185)

```diff
-     var pI = iI(66);
+     var TO = MO(2988),
+       SO = MO(7954);
+     let HO = null;
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L1188-L1196` → after: `L1135-L1137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR1135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L1135-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/150.js#L1135-L1137) · [Before (L1188-L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/150.js#L1188-L1196)

```diff
-       const [JI, iI] = (0, pI.useReducer)((II => II + 1), 0);
-       (0, pI.useEffect)((() => {
-         const JI = II - performance.now();
-         if (0 === II || JI <= 0) return;
-         const pI = window.setTimeout(iI, Math.ceil(JI));
-         return () => {
-           window.clearTimeout(pI)
-         }
-       }), [II, JI])
+       HO = {
+         pack: OO.metaData.id === TO.d ? null : OO
+       }
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L1209-L1211` → after: `L1140-L1141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR1140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L1140-L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/150.js#L1140-L1141) · [Before (L1209-L1211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/150.js#L1209-L1211)

```diff
-     function rI(II, JI) {
-       const iI = II.reduce(((II, JI) => II + JI[5]), 0);
-       return 0 === iI ? 0 === II.length ? 0 : Math.round(100 / II.length) : Math.round(II[JI][5] / iI * 100)
+     function uO(OO) {
+       return !(null === HO || !(0, SO.h)(HO.pack, OO)) && (HO = null, !0)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/151.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/151.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L4` → after: `L4-L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L4-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/151.js#L4-L560) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/151.js#L4)

```diff
-   42286: (II, JI, iI) => {
+   9858: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       default: () => JO
+     });
+     var TO = MO(63),
+       SO = MO(2685),
+       HO = MO(9867),
+       IO = MO(9873),
+       uO = MO(9876),
+       kO = MO(9883),
+       aO = MO(9827),
+       QO = MO(1489),
+       LO = MO(1844),
+       gO = MO(1951),
+       zO = MO(9899),
+       EO = MO(1940),
+ ... (541 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L8-L86` → after: `L564-L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L564-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/151.js#L564-L661) · [Before (L8-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/151.js#L8-L86)

```diff
-     var pI = iI(1639),
-       rI = iI(66),
-       mI = iI(88),
-       EI = iI(1566),
-       gI = iI(1427),
-       wI = iI.n(gI),
-       MI = iI(2421),
-       uI = iI(1908),
-       xI = iI(1653),
-       kI = iI(2048),
-       eI = iI(2327),
-       PI = iI(2046),
-       DI = iI(1453);
-     const LI = 14;
- 
-     function XI(II) {
- ... (63 more removed lines; see GitHub link above)
+     var TO = MO(702),
+       SO = MO(2005),
+       HO = MO(7008),
+       IO = MO(9839),
+       uO = MO(1410);
+ 
+     function kO() {
+       let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+       const DO = (0, SO.useNavigatePreserveSearch)(),
+         {
+           userContext: MO
+         } = (0, uO.d)();
+       (0, IO.e)();
+       const kO = () => {
+         const HO = (0, SO.getPreviousLocation)();
+         null !== OO ? DO(HO === OO ? -1 : OO) : null === HO || HO.startsWith("/play") ? DO((0, TO.l)({
+ ... (82 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L88-L312` → after: `L663-L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L663-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/151.js#L663-L665) · [Before (L88-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/151.js#L88-L312)

```diff
-         children: yI.map((II => {
-           let {
-             icon: JI,
-             text: iI,
-             onPointerDown: pI,
-             analyticsClick: rI
-           } = II;
-           return (0, DI.jsxs)("div", {
-             className: "FloatingAction",
-             "data-pad-focusable": !0,
-             onPointerUp: II => {
-               void 0 !== rI && (0, kI.reportAnalyticsClick)(rI), pI(II), qI(!1), II.stopPropagation()
-             },
-             children: [(0, DI.jsx)(uI.d, {
-               name: JI
-             }), (0, DI.jsx)("div", {
- ... (209 more removed lines; see GitHub link above)
+         changePlan: async function(OO, DO, MO) {
+           const TO = await QO(DO.pkg, MO, OO.subscription.key);
+           return aO.current && "completed" === (null === TO || void 0 === TO ? void 0 : TO.kind) && OO.reload(), TO
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L320-L684` → after: `L670-L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L670-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/151.js#L670-L671) · [Before (L320-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/151.js#L320-L684)

```diff
-   42305: (II, JI, iI) => {
-     iI.d(JI, {
-       c: () => gI,
-       d: () => xI,
-       g: () => uI,
-       j: () => MI,
-       m: () => EI,
-       q: () => pI,
-       s: () => mI
-     });
-     const pI = 2;
- 
-     function rI(II, JI, iI) {
-       const pI = II.filter((II => II.name !== JI)),
-         rI = pI.filter((II => "none" === II.role)).sort(((II, JI) => JI.at - II.at)),
-         mI = pI.filter((II => "none" !== II.role)).sort(((II, JI) => iI.indexOf(II.role) - iI.indexOf(JI.role) || JI.at - II.at));
- ... (349 more removed lines; see GitHub link above)
+   9827: OO => {
+     OO.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/152.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/152.js` (68 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27)

#### 1. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/152.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/152.js#L4)

```diff
-   7995: (II, JI, iI) => {
+   39203: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L6-L8` → after: `L6-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/152.js#L6-L11) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/152.js#L6-L8)

```diff
-       c: () => kI,
-       g: () => xI,
-       i: () => eI
+       e: () => xO,
+       h: () => XO,
+       l: () => kO,
+       n: () => QO,
+       q: () => gO,
+       t: () => PO
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L10-L17` → after: `L13-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L13-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/152.js#L13-L17) · [Before (L10-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/152.js#L10-L17)

```diff
-     var pI = iI(1639),
-       rI = (iI(7998), iI(1566)),
-       mI = iI(1427),
-       EI = iI.n(mI),
-       gI = iI(1868),
-       wI = (iI(66), iI(6857)),
-       MI = iI(1908),
-       uI = iI(1453);
+     var TO = MO(63),
+       SO = MO(1615),
+       HO = MO(13);
+     let IO = !1;
+     const uO = new SO.e;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L19-L53` → after: `L19-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/152.js#L19-L21) · [Before (L19-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/152.js#L19-L53)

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
-       const {
-         t: eI
-       } = (0, rI.D)(), PI = (0, uI.jsxs)(pI.d, {
-         level: 2,
-         surface: "panel",
-         className: EI()("Label", {
-           ClickableLabel: void 0 !== kI
- ... (19 more removed lines; see GitHub link above)
+     function kO() {
+       const [OO, DO] = (0, TO.useState)(IO);
+       return (0, TO.useEffect)((() => (DO(IO), uO.add(DO))), []), OO
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L57-L80` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/152.js#L26) · [Before (L57-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/152.js#L57-L80)

```diff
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
-         children: (0, uI.jsx)(wI.b, {
- ... (8 more removed lines; see GitHub link above)
+       return wO(OO + aO)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L84-L103` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/152.js#L31) · [Before (L84-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/152.js#L84-L103)

```diff
-       let {
-         checked: JI,
-         setChecked: iI,
-         disabled: pI
-       } = II;
-       return (0, uI.jsx)("div", {
-         className: EI()("SwitchContainer", {
-           SwitchContainerDisabled: pI
-         }),
-         onClick: () => {
-           pI || iI(!JI)
-         },
-         children: (0, uI.jsx)(wI.b, {
-           checked: JI,
-           onChange: II => {
-             iI(II.target.checked)
- ... (4 more removed lines; see GitHub link above)
+       return wO(OO + LO)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L105-L116` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/152.js#L33-L34) · [Before (L105-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/152.js#L105-L116)

```diff
-   },
-   8e3: (II, JI, iI) => {
-     iI.d(JI, {
-       b: () => uI
-     });
-     var pI = iI(1427),
-       rI = iI.n(pI),
-       mI = iI(7172),
-       EI = iI(1566),
-       gI = iI(1639),
-       wI = iI(1453);
-     const MI = [...mI.g, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
+     let zO = 0,
+       EO = 0;
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L119-L145` → after: `L37-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L37-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/152.js#L37-L41) · [Before (L119-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/152.js#L119-L145)

```diff
-       const {
-         disabled: JI,
-         hideWrapper: iI
-       } = II, {
-         t: pI
-       } = (0, EI.D)(), rI = (II.advancedMode ? MI.map((JI => [JI, II.callbacks[JI]])) : mI.g.map((JI => [JI, II.callbacks[JI]]))).map((II => {
-         let [iI, pI] = II;
-         return (0, wI.jsx)(xI, {
-           plugin: iI,
-           callbacks: pI,
-           disabled: JI
-         }, iI)
-       }));
-       return iI ? (0, wI.jsx)("div", {
-         className: "PluginsGrid",
-         children: rI
- ... (11 more removed lines; see GitHub link above)
+       (0, TO.useEffect)((() => {
+         if (OO) return pO(zO + 1, EO), () => {
+           pO(zO - 1, EO)
+         }
+       }), [OO])
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L149-L175` → after: `L45-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L45-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/152.js#L45-L50) · [Before (L149-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/152.js#L149-L175)

```diff
-       let {
-         plugin: JI,
-         callbacks: {
-           isEnabled: iI,
-           Iy: pI
-         },
-         disabled: mI
-       } = II;
-       const {
-         t: MI
-       } = (0, EI.D)(), uI = iI();
-       return (0, wI.jsxs)(gI.d, {
-         level: 2,
-         className: rI()("PluginCard", {
-           PluginCardEnabled: uI,
-           PluginCardDisabledForm: mI
- ... (11 more removed lines; see GitHub link above)
+       (0, TO.useEffect)((() => {
+         if (OO) return HO.e.set({
+           isChatFoldedByPostMatch: !0
+         }), () => {
+           HO.e.set({
+             isChatFoldedByPostMatch: !1
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L177-L236` → after: `L52-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L52-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/152.js#L52-L53) · [Before (L177-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/152.js#L177-L236)

```diff
-         }), (0, wI.jsxs)("div", {
-           className: "PluginCardBody",
-           children: [(0, wI.jsx)("div", {
-             className: "PluginCardTitle",
-             children: MI(kI[JI])
-           }), (0, wI.jsx)("div", {
-             className: "PluginCardDescription",
-             children: MI(eI[JI])
-           })]
-         }), (0, wI.jsx)("span", {
-           className: "PluginCardToggleLabel",
-           children: MI(uI ? "general:on" : "general:off")
-         })]
-       })
-     }
-     const kI = {
- ... (44 more removed lines; see GitHub link above)
+         }
+       }), [OO])
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L240-L253` → after: `L57-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L57-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/152.js#L57-L61) · [Before (L240-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/152.js#L240-L253)

```diff
-       let {
-         allowed: JI,
-         notAllowed: iI
-       } = II;
-       return (0, gI.jsxs)("ul", {
-         className: "PolicyList",
-         children: [JI.map((II => (0, gI.jsx)(wI, {
-           textKey: II,
-           allowed: !0
-         }, II))), iI.map((II => (0, gI.jsx)(wI, {
-           textKey: II,
-           allowed: !1
-         }, II)))]
-       })
+       (0, TO.useEffect)((() => {
+         if (OO) return pO(zO, EO + 1), () => {
+           pO(zO, EO - 1)
+         }
+       }), [OO])
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L275-L278` → after: `L64-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L64-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/152.js#L64-L71) · [Before (L275-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/152.js#L275-L278)

```diff
-     function LI(II) {
-       return (0, EI.createPortal)((0, DI.jsx)(xI.c, {
-         ...II
-       }), document.body)
+     function pO(OO, DO) {
+       zO = OO, EO = DO, HO.e.set({
+         isUiHiddenByPostMatch: OO > 0
+       });
+       const MO = OO + DO > 0;
+       MO !== IO && (IO = MO, uO.forEach((OO => {
+         OO(MO)
+       })))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L284-L290` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/152.js#L75) · [Before (L284-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/152.js#L284-L290)

```diff
-       let {
-         onScrolledToEnd: JI
-       } = II;
-       const iI = (0, pI.useRef)(null),
-         {
-           after: rI
-         } = (0, eI.e)(iI, "y");
+       const [DO, MO] = (0, TO.useState)(null);
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L292-L352` → after: `L77-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L77-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/152.js#L77-L85) · [Before (L292-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/152.js#L292-L352)

```diff
-         rI || null === JI || void 0 === JI || JI()
-       }), [rI, JI]), (0, DI.jsx)("div", {
-         ref: iI,
-         className: mI()("PublishingPolicyRows", {
-           PublishingPolicyRowsMoreBelow: rI
-         }),
-         tabIndex: 0,
-         "data-pad-focusable": !0,
-         children: (0, DI.jsx)(PI.d, {
-           allowed: XI,
-           notAllowed: HI
-         })
-       })
-     }
- 
-     function hI(II) {
- ... (45 more removed lines; see GitHub link above)
+         const DO = OO - performance.now();
+         if (DO <= 0) return void MO(OO);
+         const TO = window.setTimeout((() => {
+           MO(OO)
+         }), DO);
+         return () => {
+           window.clearTimeout(TO)
+         }
+       }), [OO]), DO === OO || performance.now() >= OO
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L356-L378` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/152.js#L95) · [Before (L356-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/152.js#L356-L378)

```diff
-       const {
-         t: II
-       } = (0, wI.D)(), [JI, iI] = (0, pI.useState)(!1);
-       return (0, DI.jsxs)(DI.Fragment, {
-         children: [(0, DI.jsxs)(kI.V, {
-           className: "PublishingPolicyLink",
-           onClick: () => {
-             iI(!0)
-           },
-           children: [(0, DI.jsx)(uI.d, {
-             name: "shield-halved"
-           }), " ", II("worldBuilder:publishingPolicy")]
-         }), JI && (0, DI.jsx)(LI, {
-           close: () => {
-             iI(!1)
-           },
- ... (7 more removed lines; see GitHub link above)
+       return (0, TO.e)("Leave current game and play recording?")
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L381` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/152.js#L98) · [Before (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/152.js#L381)

```diff
-   7989: (II, JI, iI) => {
+   39197: (OO, DO, MO) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L383-L386` → after: `L100-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L100-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/152.js#L100-L102) · [Before (L383-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/152.js#L383-L386)

```diff
-       j: () => KJ,
-       e: () => ZJ,
-       i: () => hJ,
-       k: () => yJ
+       c: () => HO,
+       g: () => uO,
+       i: () => IO
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L388-L406` → after: `L104-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L104-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/152.js#L104-L106) · [Before (L388-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/152.js#L388-L406)

```diff
-     var pI = iI(66),
-       rI = iI(1857),
-       mI = iI(2008),
-       EI = iI(2346),
-       gI = iI(1566),
-       wI = iI(2021),
-       MI = iI(1868),
-       uI = iI(1908),
-       xI = iI(441),
-       kI = iI(1427),
-       eI = iI.n(kI),
-       PI = iI(453),
-       DI = iI(7172),
-       LI = iI(813),
-       XI = iI(7995),
-       HI = iI(5349),
- ... (3 more removed lines; see GitHub link above)
+     var TO = MO(1804),
+       SO = MO(12899);
+     const HO = "Failed to load recording";
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L408-L410` → after: `L108-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L108-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/152.js#L108-L110) · [Before (L408-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/152.js#L408-L410)

```diff
-     function KI(II) {
-       let {
-         icon: JI,
+     function IO(OO, DO, MO) {
+       var HO;
+       console.error(DO), TO.NotificationProvider.showAlertPopup({
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L412-L457` → after: `L112-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L112-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/152.js#L112-L113) · [Before (L412-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/152.js#L412-L457)

```diff
-         disabled: pI,
-         children: rI
-       } = II;
-       return (0, ZI.jsxs)(hI.d, {
-         level: 3,
-         surface: "control",
-         className: eI()("ManageCard", {
-           ManageCardDisabled: pI
-         }),
-         children: [(0, ZI.jsxs)("div", {
-           className: "ManageCardHead",
-           children: [(0, ZI.jsx)("div", {
-             className: "ManageCardIcon",
-             children: (0, ZI.jsx)(uI.d, {
-               name: JI
-             })
- ... (30 more removed lines; see GitHub link above)
+         subtitle: null !== (HO = (0, SO.p)(DO)) && void 0 !== HO ? HO : MO,
+         confirmText: "OK"
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L462-L485` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/152.js#L118) · [Before (L462-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/152.js#L462-L485)

```diff
-       let {
-         label: JI,
-         caption: iI,
-         disabled: pI,
-         children: rI
-       } = II;
-       return (0, ZI.jsxs)("div", {
-         className: eI()("ManageField", {
-           ManageFieldDisabled: pI
-         }),
-         children: [(0, ZI.jsxs)("div", {
-           className: "ManageFieldText",
-           children: [(0, ZI.jsx)("div", {
-             className: "ManageFieldLabel",
-             children: JI
-           }), (0, ZI.jsx)("div", {
- ... (8 more removed lines; see GitHub link above)
+       IO(HO, OO, SO.e.cantOpen.text)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L487-L525` → after: `L120-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L120-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/152.js#L120-L153) · [Before (L487-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/152.js#L487-L525)

```diff
- 
-     function nI(II) {
-       var JI, iI;
-       let {
-         schematicData: pI,
-         updateSchematicData: rI,
-         publishFormEnabled: mI,
-         formEnabled: EI
-       } = II;
-       const {
-         t: wI
-       } = (0, gI.D)(), MI = !mI, uI = {
-         tpRequests: {
-           isEnabled: () => !pI.disableTpRequests,
-           Iy: II => rI("disableTpRequests", !II)
-         },
- ... (23 more removed lines; see GitHub link above)
+   },
+   39173: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => gO,
+       e: () => LO,
+       g: () => zO
+     });
+     var TO = MO(63),
+       SO = MO(2601),
+       HO = MO(39177),
+       IO = MO(390);
+     const uO = "Someone";
+     class kO {
+       constructor(OO, DO) {
+         this.found = OO, this.scope = DO, this.me = void 0, this.myTeam = void 0, this.subject = void 0, this.me = OO.me, this.myTeam = null === OO.me ? void 0 : OO.teams.get(OO.me), this.subject = OO.ownRecording || "me" === DO ? OO.me : null
+       }
+ ... (18 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L527-L667` → after: `L155-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L155-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/152.js#L155-L223) · [Before (L527-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/152.js#L527-L667)

```diff
-       };
-       return (0, ZI.jsxs)(ZI.Fragment, {
-         children: [!1 === pI.schematicContainsSpawnBlock && (0, ZI.jsx)("div", {
-           className: "ManageWarningBanner",
-           children: wI("worldBuilder:mustContainSpawnBlock")
-         }), (0, ZI.jsxs)("div", {
-           className: "ManageSettingsGrid",
-           children: [(0, ZI.jsxs)(KI, {
-             icon: "globe",
-             title: wI("worldBuilder:worldRulesSection"),
-             disabled: !EI,
-             children: [(0, ZI.jsx)(cI, {
-               label: wI("classic:defaultGamemode"),
-               caption: wI("classic:defaultGamemodeDescription"),
-               disabled: MI,
-               children: (0, ZI.jsx)(HI.e, {
- ... (125 more removed lines; see GitHub link above)
+       }
+       marker(OO) {
+         const {
+           subject: DO
+         } = this, MO = null === DO ? void 0 : this.myTeam;
+         switch (OO.kind) {
+           case "kill": {
+             const MO = OO.streak > 0 ? ` \xb7 ${OO.streak} kill streak` : "",
+               TO = `${OO.finalKill?"Final kill: ":""}${this.name(OO.killer)} eliminated ${this.name(OO.victim,"you")}${MO}`;
+             if (OO.victim === DO) return {
+               fL: OO.fL,
+               icon: "skull",
+               tone: "bad",
+               label: TO
+             };
+             const SO = OO.finalKill ? "star" : OO.streak > 0 ? "fire" : "swords";
+ ... (53 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L669-L699` → after: `L225-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L225-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/152.js#L225-L314) · [Before (L669-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/152.js#L669-L699)

```diff
-     var CI = iI(8008),
-       FI = iI(2152),
-       NI = iI(2066),
-       AI = iI(3028),
-       VI = iI(1481),
-       bI = iI(7969),
-       WI = iI(8028),
-       GI = iI(6857),
-       jI = iI(2014),
-       oI = iI(8023),
-       fI = iI(8021),
-       sI = iI(1674),
-       tI = iI(2462),
-       SI = iI(765),
-       TI = iI(2300);
-     const dI = 2048,
- ... (15 more removed lines; see GitHub link above)
+     var aO = MO(1615);
+     const QO = new class {
+       constructor(OO, DO, MO) {
+         this.scan = OO, this.replayId = DO, this.playbackMark = MO, this.listeners = new aO.e, this.shown = null, this.opens = 0, this.opening = new Set, this.shownOpen = 0, this.settled = null, this.scanning = new Map, this.crop = null
+       }
+       async open(OO, DO) {
+         var MO, TO;
+         const SO = ++this.opens;
+         this.opening.add(SO), this.crop = null;
+         const HO = this.startScan(OO, SO);
+         try {
+           await DO()
+         } catch (aO) {
+           var IO;
+           throw this.opening.delete(SO), null === (IO = this.scanning.get(SO)) || void 0 === IO || IO.abort(), this.showSettled(), aO
+         }
+ ... (74 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L701-L702` → after: `L316-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L316-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/152.js#L316-L317) · [Before (L701-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/152.js#L701-L702)

```diff
-             width: Math.max(1, Math.round(II * iI)),
-             height: Math.max(1, Math.round(JI * iI))
+             ...OO,
+             moments: TO
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L704-L715` → after: `L319-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L319-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/152.js#L319-L326) · [Before (L704-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/152.js#L704-L715)

```diff
-         }(II.naturalWidth, II.naturalHeight);
-       iI.width = pI, iI.height = rI;
-       const mI = iI.getContext("2d");
-       if (!mI) throw new Error(`No 2d context for a ${pI}x${rI} canvas`);
-       mI.imageSmoothingQuality = "high", mI.drawImage(II, 0, 0, pI, rI);
-       let EI = .92,
-         gI = iI.toDataURL("image/jpeg", EI);
-       for (; .75 * gI.length > JI && EI > .05;) EI -= .05, gI = iI.toDataURL("image/jpeg", EI);
-       if (!gI.startsWith("data:image/jpeg")) throw new Error(`No JPEG from a ${pI}x${rI} canvas`);
-       return {
-         dataUrl: gI,
-         finalQuality: EI
+         }(OO, DO.start, DO.end)), DO.found);
+         this.shown = {
+           replayId: OO,
+           scan: DO,
+           crops: MO,
+           moments: SO,
+           openedMark: TO
+         }, this.changed()
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L717-L732` → after: `L328-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L328-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/152.js#L328-L330) · [Before (L717-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/152.js#L717-L732)

```diff
-     }
-     async function zI(II) {
-       const JI = await
-       function(II) {
-         return new Promise(((JI, iI) => {
-           const pI = new FileReader;
-           pI.onload = () => JI(pI.result), pI.onerror = () => {
-             var II;
-             return iI(null !== (II = pI.error) && void 0 !== II ? II : new Error("Couldn't read the file"))
-           }, pI.readAsDataURL(II)
-         }))
-       }(II), iI = await
-       function(II) {
-         return new Promise(((JI, iI) => {
-           const pI = new Image;
-           pI.onload = () => JI(pI), pI.onerror = () => iI(new QI("Failed to load image")), pI.src = II
+       changed() {
+         this.listeners.forEach((OO => {
+           OO()
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L747-L749` → after: `L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/152.js#L333) · [Before (L747-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/152.js#L747-L749)

```diff
-     }
- 
-     function BI(II) {
+     }((async function(OO, DO) {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L751-L1057` → after: `L335-L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L335-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/152.js#L335-L355) · [Before (L751-L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/152.js#L751-L1057)

```diff
-       let {
-         schematicId: iI,
-         hasReadUploadPolicy: rI,
-         onPolicyValidationError: wI,
-         onThumbnailReady: MI
-       } = II;
-       const {
-         t: kI
-       } = (0, gI.D)(), [PI, DI] = (0, pI.useState)(null), [LI, XI] = (0, pI.useState)(""), [HI, qI] = (0, pI.useState)(""), [hI, KI] = (0, pI.useState)(!0), [yI, cI] = (0, pI.useState)(!1), nI = (0, pI.useRef)(!1), [CI, FI] = (0, pI.useState)(null), [NI, AI] = (0, pI.useState)(!1 … [truncated]
-         getRootProps: fI,
-         getInputProps: sI,
-         isDragActive: dI
-       } = (0, WI.d)({
-         accept: {
-           "image/*": aI
-         },
- ... (291 more removed lines; see GitHub link above)
+       if (OO.byteLength > (null !== (TO = (0, HO.c)().maxBytes) && void 0 !== TO ? TO : 1 / 0)) return null;
+       const SO = OO.slice(),
+         IO = await MO.e(311).then((() => MO(45753)));
+       if (DO.aborted) return null;
+       const uO = new IO.default;
+       return new Promise(((OO, MO) => {
+         DO.addEventListener("abort", (() => {
+           uO.terminate(), OO(null)
+         })), uO.onmessage = DO => {
+           uO.terminate(), OO(DO.data)
+         }, uO.onerror = OO => {
+           uO.terminate(), MO(new Error(`Reading the replay's moments failed: ${OO.message}`))
+         }, uO.postMessage(SO, [SO.buffer])
+       }))
+     }), (() => {
+       var OO, DO;
+ ... (5 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1059-L1100` → after: `L357-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L357-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/152.js#L357-L358) · [Before (L1059-L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/152.js#L1059-L1100)

```diff
-     function iJ(II) {
-       let {
-         imageUrl: JI,
-         thumbnailName: iI,
-         onClose: pI
-       } = II;
-       const {
-         t: rI
-       } = (0, gI.D)();
-       return (0, ZI.jsxs)("div", {
-         className: "ThumbnailDeleteConfirm",
-         children: [(0, ZI.jsx)(sI.b, {
-           children: rI("thumbnail:deleteThumbnail")
-         }), (0, ZI.jsxs)(hI.d, {
-           level: 3,
-           className: "ThumbnailDeleteConfirmImageContainer",
- ... (26 more removed lines; see GitHub link above)
+     function LO(OO, DO) {
+       return QO.open(OO, (() => (0, HO.c)().open(OO, DO)))
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1142-L1164` → after: `L361-L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L361-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/152.js#L361-L362) · [Before (L1142-L1164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/152.js#L1142-L1164)

```diff
-     function EJ(II) {
-       let {
-         rejectedThumbnails: JI,
-         isAcknowledging: iI,
-         onAcknowledge: pI
-       } = II;
-       const {
-         t: rI
-       } = (0, gI.D)();
-       return (0, ZI.jsxs)("div", {
-         className: "ManageWarningBanner ThumbnailRejectionNotice",
-         children: [(0, ZI.jsx)("div", {
-           className: "ThumbnailRejectionNoticeTitle",
-           children: rI("thumbnail:rejectedByModerators")
-         }), JI.map((II => (0, ZI.jsx)(gJ, {
-           rejected: II
- ... (7 more removed lines; see GitHub link above)
+     function gO(OO, DO, MO) {
+       QO.noteCrop(OO, DO, MO)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1168-L1172` → after: `L366-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L366-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/152.js#L366-L390) · [Before (L1168-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/152.js#L1168-L1172)

```diff
-       var JI;
-       let {
-         rejected: {
-           thumbnail: iI,
-           rejection: pI
+       const [, DO] = (0, TO.useReducer)((OO => OO + 1), 0);
+       (0, TO.useEffect)((() => (DO(), QO.subscribe(DO))), []), (0, TO.useEffect)((() => {
+         QO.noteReplayId(OO)
+       }), [OO]);
+       const MO = QO.momentsFor(OO),
+         SO = QO.openedMarkFor(OO),
+         HO = QO.scopeFor(OO),
+         IO = null === MO || null === MO.me ? "all" : null !== HO && void 0 !== HO ? HO : MO.ownRecording ? "me" : "all",
+         aO = (0, TO.useMemo)((() => null === MO ? [] : function(OO, DO) {
+           const MO = new kO(OO, null === OO.me ? "all" : DO);
+           return OO.moments.filter((OO => MO.shows(OO))).map((OO => MO.marker(OO)))
+         }(MO, IO)), [MO, IO]),
+         LO = (0, TO.useCallback)((DO => {
+           null !== OO && QO.chooseScope(OO, DO)
+         }), [OO]);
+       return (0, TO.useMemo)((() => {
+ ... (9 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1174-L1215` → after: `L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/152.js#L392) · [Before (L1174-L1215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/152.js#L1174-L1215)

```diff
-       } = II;
-       const {
-         t: rI
-       } = (0, gI.D)(), mI = null !== (JI = (0, pJ.b)(mJ, pI.policyId)) && void 0 !== JI ? JI : mJ["custom-game-bad-thumbnail"], EI = new Date(pI.at).toLocaleDateString();
-       return (0, ZI.jsxs)("div", {
-         className: "RejectedThumbnail",
-         children: [(0, ZI.jsxs)("div", {
-           className: "RejectedThumbnailImage",
-           children: [null !== iI.preview && (0, ZI.jsx)("img", {
-             src: iI.preview,
-             alt: iI.name
-           }), null === iI.preview && (0, ZI.jsx)(uI.d, {
-             name: "image-slash"
-           })]
-         }), (0, ZI.jsxs)("div", {
-           className: "RejectedThumbnailDetails",
- ... (26 more removed lines; see GitHub link above)
+       }), [MO, aO, LO, SO, IO])
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1217` → after: `L394-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L394-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/152.js#L394-L400) · [Before (L1217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/152.js#L1217)

```diff
-     var wJ = iI(1574);
+   },
+   39166: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => HO
+     });
+     var TO = MO(2654),
+       SO = MO(6610);
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1219-L1220` → after: `L402-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L402-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/152.js#L402-L405) · [Before (L1219-L1220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/152.js#L1219-L1220)

```diff
-     function MJ(II) {
-       return null !== II.preview ? II.preview : II.approved ? `${wJ.clientSideServerUrls.s3Url}/${(0,FI.c)(II.id)}` : null
+     function HO() {
+       const OO = (0, SO.k)(),
+         DO = (0, TO.e)("replay", (OO => null !== OO));
+       return OO || DO
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1224-L1228` → after: `L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/152.js#L427) · [Before (L1224-L1228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/152.js#L1224-L1228)

```diff
-       return null !== II.pendingKey ? {
-         pendingKey: II.pendingKey
-       } : {
-         thumbnailId: II.id
-       }
+       return zO.has(OO)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1230-L1462` → after: `L429-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L429-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/152.js#L429-L430) · [Before (L1230-L1462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/152.js#L1230-L1462)

```diff
- 
-     function xJ(II) {
-       var JI, iI;
-       let {
-         schematicData: EI,
-         updateSchematicData: MI,
-         publishFormEnabled: xI,
-         onClose: kI
-       } = II;
-       const {
-         t: PI
-       } = (0, gI.D)(), {
-         userContext: DI,
-         isUserContextUpdating: LI
-       } = (0, VI.b)(), XI = (0, AI.b)(), [HI, qI] = (0, pI.useState)([]), [KI, yI] = (0, pI.useState)([]), [cI, nI] = (0, pI.useState)(!0), [CI, FI] = (0, pI.useState)(!1), [WI, GI] = (0, pI.useState)(null !== (JI = EI.customThumbnailId) && void 0 !== JI ? JI : null), [jI, oI] =  … [truncated]
- 
- ... (217 more removed lines; see GitHub link above)
+     async function PO(OO) {
+       await wO(await (0, HO.b)(OO))
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1464-L1511` → after: `L432-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L432-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/152.js#L432-L457) · [Before (L1464-L1511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/152.js#L1464-L1511)

```diff
-     var kJ = iI(3070),
-       eJ = iI(8059),
-       PJ = iI(8065),
-       DJ = iI(8070);
- 
-     function LJ(II) {
-       let {
-         schematicData: JI,
-         setTexturePack: iI,
-         initializeTexturePack: rI,
-         publishFormEnabled: mI
-       } = II;
-       const {
-         t: EI
-       } = (0, gI.D)(), [wI, MI] = (0, pI.useState)(null), [uI, xI] = (0, pI.useState)(null), [kI, PI] = (0, pI.useState)(!1), DI = (0, AI.b)(), LI = mI && !kI, XI = JI.customTexturePackKey;
- 
- ... (32 more removed lines; see GitHub link above)
+     async function xO(OO, DO) {
+       if (!gO && XO(OO)) {
+         gO = !0;
+         try {
+           if (!await (0, aO.c)() || !XO(OO)) return;
+           const TO = await (0, HO.b)(OO).catch((DO => {
+             var MO;
+             DO instanceof Error && DO.message === IO.e.matchNotKept.text && (zO.add(OO), (null === (MO = SO.c.values.matchReplay) || void 0 === MO ? void 0 : MO.key) === OO && SO.c.apply({
+               matchReplay: null
+             }));
+             throw DO
+           }));
+           if (!XO(OO)) return;
+           (0, LO.i)();
+           const {
+             pathname: uO,
+ ... (10 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1513-L1526` → after: `L459-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L459-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/152.js#L459-L465) · [Before (L1513-L1526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/152.js#L1513-L1526)

```diff
-           }), Object.values(kJ.o).map((II => (0, ZI.jsx)(PJ.h, {
-             id: II,
-             isSelected: II === wI,
-             setSelected: HI,
-             disabled: !LI
-           }, II)))]
-         }), wI === kJ.o.CUSTOM && (0, ZI.jsx)(DJ.c, {
-           folderName: uI,
-           onTexturePackUpdated: HI,
-           disabled: !LI,
-           maxFileSizeMb: 25,
-           packOwner: "customGame"
-         })]
-       })
+           } catch (MO) {
+             throw pO() && (0, QO.g)("/"), MO
+           }
+         } finally {
+           gO = !1
+         }
+       }
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1532-L1641` → after: `L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/152.js#L470) · [Before (L1532-L1641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/152.js#L1532-L1641)

```diff
-       let {
-         gameCategory: iI,
-         setGameCategory: pI,
-         disabled: rI
-       } = II;
-       const EI = null !== (JI = (0, PI.ub)(iI)) && void 0 !== JI ? JI : "other";
-       return (0, ZI.jsxs)("div", {
-         className: "GameCategoryPicker",
-         children: [(0, ZI.jsx)(XI.g, {
-           label: "worldBuilder:gameCategoryGroup",
-           className: "GameCategoryGroup",
-           disabled: rI,
-           children: (0, ZI.jsx)(HI.e, {
-             options: PI.gb.map((II => ({
-               value: II,
-               label: PI.eb[II]
- ... (94 more removed lines; see GitHub link above)
+       return (null === (DO = SO.c.values.matchReplay) || void 0 === DO ? void 0 : DO.key) === OO && pO() && !(0, uO.h)()
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1644-L1647` → after: `L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/152.js#L473) · [Before (L1644-L1647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/152.js#L1644-L1647)

```diff
-     function ZJ(II) {
-       let {
-         editor: JI
-       } = II;
+     function pO() {
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1649-L1683` → after: `L475-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L475-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/152.js#L475-L478) · [Before (L1649-L1683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/152.js#L1649-L1683)

```diff
-         t: iI
-       } = (0, gI.D)(), {
-         schematicData: pI,
-         formEnabled: rI,
-         hasUnsavedChanges: EI,
-         publishSuspendedUntil: xI
-       } = JI, kI = (0, oI.i)(), eI = !0 === pI.gamePublished ? xI : null, PI = rI && EI && null === eI;
-       return (0, ZI.jsxs)("footer", {
-         className: "SchematicPageFooter",
-         children: [null !== eI && (0, ZI.jsx)("div", {
-           className: "SchematicPageFooterNotice",
-           children: kI(eI)
-         }), rI && EI && null === eI && (0, ZI.jsxs)("div", {
-           className: "SchematicPageFooterStatus",
-           children: [(0, ZI.jsx)("span", {
-             className: "SchematicPageFooterStatusDot"
- ... (19 more removed lines; see GitHub link above)
+         websocketUrl: OO,
+         replay: DO
+       } = TO.gameBridge.latest("connectedGame");
+       return null !== OO && !DO
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1685-L1751` → after: `L480-L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L480-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/152.js#L480-L481) · [Before (L1685-L1751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/152.js#L1685-L1751)

```diff
- 
-     function KJ(II) {
-       let {
-         schematic: JI,
-         onSchematicUpdate: iI,
-         onClose: rI,
-         inSourceWorld: EI,
-         presetGameCategory: wI
-       } = II;
-       const {
-         t: MI
-       } = (0, gI.D)();
- 
-       function uI() {
-         null === rI || void 0 === rI || rI()
-       }
- ... (51 more removed lines; see GitHub link above)
+     async function wO(OO) {
+       (0, uO.j)(!0), await (0, kO.e)(OO.bytes, OO.source), TO.gameBridge.send("setReplayPlaying", !0)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1754` → after: `L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/152.js#L484) · [Before (L1754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/152.js#L1754)

```diff
-   8008: (II, JI, iI) => {
+   7848: (OO, DO, MO) => {
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1756` → after: `L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/152.js#L486) · [Before (L1756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/152.js#L1756)

```diff
-       b: () => LI
+       e: () => gO
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1758-L1760` → after: `L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/152.js#L488) · [Before (L1758-L1760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/152.js#L1758-L1760)

```diff
-     var pI = iI(66),
-       rI = iI(88),
-       mI = iI(1427),
+     var TO = MO(1348),
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1762-L1770` → after: `L490-L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L490-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/152.js#L490-L496) · [Before (L1762-L1770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/152.js#L1762-L1770)

```diff
-       gI = iI(1566),
-       wI = iI(1908),
-       MI = iI(2008),
-       uI = iI(1868),
-       xI = iI(2021),
-       kI = iI(8013),
-       eI = iI(1866),
-       PI = iI(8023),
-       DI = iI(1453);
+       HO = MO(1844),
+       IO = MO(1951),
+       uO = MO(5102),
+       kO = MO(761),
+       aO = MO(5038),
+       QO = MO(6510),
+       LO = MO(1386);
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1774-L1776` → after: `L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/152.js#L500) · [Before (L1774-L1776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/152.js#L1774-L1776)

```diff
-         editor: JI,
-         className: iI,
-         publishRefusal: mI = null
+         game: DO
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1778-L1787` → after: `L502-L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L502-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/152.js#L502-L505) · [Before (L1778-L1787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/152.js#L1778-L1787)

```diff
-       const {
-         t: LI
-       } = (0, gI.D)(), {
-         schematicData: XI,
-         formEnabled: HI,
-         publishFormEnabled: qI,
-         publishSuspendedUntil: hI
-       } = JI, ZI = !HI || !qI, KI = (0, PI.i)(), [yI, cI] = (0, pI.useState)(!1), nI = () => {
-         cI(!1)
-       };
+       const MO = (0, kO.is99NightsCrazyGamesBundle)() ? "large" : "small",
+         TO = (0, aO.f)(DO, MO),
+         gO = (0, uO.h)(TO),
+         zO = void 0 !== gO.blurhash;
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1789-L1799` → after: `L507-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L507-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/152.js#L507-L512) · [Before (L1789-L1799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/152.js#L1789-L1799)

```diff
-         className: EI()("PublishButtonContainer", iI),
-         children: [JI.canEditSourceWorld && (0, DI.jsxs)(MI.g, {
-           onClick: JI.editSourceWorld,
-           disabled: !HI,
-           children: [(0, DI.jsx)(wI.d, {
-             name: "edit"
-           }), " ", LI("worldBuilder:editSourceWorld")]
-         }), !XI.gamePublished && (0, DI.jsx)(uI.g, {
-           tooltipInner: (0, DI.jsx)("div", {
-             className: "PublishButtonTooltip",
-             children: null !== mI && void 0 !== mI ? mI : LI("worldBuilder:publishAsGameDescription")
+         className: "SchematicImageContainer",
+         children: [gO.isLoading && !zO && (0, LO.jsx)(IO.c, {
+           loaderType: "Secondary"
+         }), !gO.failed && (null !== gO.src || zO) && (0, LO.jsx)("div", {
+           className: SO()("SchematicImage", QO.i, {
+             SchematicImageFadeIn: gO.fadeIn && !zO
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1801-L1811` → after: `L514-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L514-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/152.js#L514-L516) · [Before (L1801-L1811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/152.js#L1801-L1811)

```diff
-           children: (0, DI.jsxs)(MI.p, {
-             onClick: () => {
-               if (!0 !== XI.isStarterAutoExport) return JI.saveSchematic(!0);
-               cI(!0)
-             },
-             disabled: ZI || null !== mI || null !== hI,
-             children: [(0, DI.jsx)(wI.d, {
-               name: "rocket-launch"
-             }), " ", LI("worldBuilder:publishAsGame"), " ", (0, DI.jsx)(wI.d, {
-               name: "info-circle"
-             })]
+           style: (0, QO.e)(gO),
+           children: (0, LO.jsx)(QO.d, {
+             image: gO
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1813-L1850` → after: `L518-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L518-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/152.js#L518-L521) · [Before (L1813-L1850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/152.js#L1813-L1850)

```diff
-         }), !0 === XI.gamePublished && (0, DI.jsxs)(DI.Fragment, {
-           children: [(0, DI.jsx)(uI.g, {
-             tooltipInner: (0, DI.jsx)("div", {
-               className: "PublishButtonTooltip",
-               children: LI("worldBuilder:unpublishAsGameDescription")
-             }),
-             children: (0, DI.jsxs)(MI.Q, {
-               onClick: JI.unpublishSchematic,
-               disabled: ZI,
-               children: [(0, DI.jsx)(wI.d, {
-                 name: "rocket-launch"
-               }), " ", LI("worldBuilder:unpublishAsGame"), " ", (0, DI.jsx)(wI.d, {
-                 name: "info-circle"
-               })]
-             })
-           }), (0, DI.jsxs)(MI.g, {
- ... (22 more removed lines; see GitHub link above)
+         }), gO.failed && (0, LO.jsx)("div", {
+           className: "SchematicImageError",
+           children: (0, LO.jsx)(HO.b, {
+             name: "face-dizzy"
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1852` → after: `L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/152.js#L523) · [Before (L1852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/152.js#L1852)

```diff
-         }), document.body)]
+         })]
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1856` → after: `L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/152.js#L527) · [Before (L1856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/152.js#L1856)

```diff
-   8059: (II, JI, iI) => {
+   38945: (OO, DO, MO) => {
```
