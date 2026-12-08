# Changed — Bundle Modifications Report (Part 029 / 082)

- **Updated at**: `2026-12-09T00:42 JST`
- **Part**: `29 / 82` (**298** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 028](part-028.md) · [Part 030 →](part-030.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/662.js` (0b7cto.2022fe5f → i61msn.7a9e44af · continued)

- **File**: `bundles/bloxd.io/chunks/js/662.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-35bf68dd4af928a4e859a24748ea2bc1f8ed96eca6816ba76c36f3bf8db0b3b1)

#### 4. `bundles/bloxd.io/chunks/js/662.js` (Changed code · before: `L38` → after: `L24-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-35bf68dd4af928a4e859a24748ea2bc1f8ed96eca6816ba76c36f3bf8db0b3b1R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-35bf68dd4af928a4e859a24748ea2bc1f8ed96eca6816ba76c36f3bf8db0b3b1) · [After (L24-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/662.js#L24-L79) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/662.js#L38)

```diff
-   }
+ 
+     function lP(PP, JP, RP) {
+       if (!JP.startsWith("./") && !JP.startsWith("../")) return;
+       const fP = ((PP.includes("/") ? PP.slice(0, PP.lastIndexOf("/") + 1) : "") + JP).split("/"),
+         sP = [];
+       for (const AP of fP)
+         if ("" !== AP && "." !== AP)
+           if (".." !== AP) sP.push(AP);
+           else {
+             if (0 === sP.length) return;
+             sP.pop()
+           } const SP = sP.join("/");
+       for (const GP of [SP, `${SP}.ts`, `${SP}.js`])
+         if (GP in RP && !(0, AP.m)(GP)) return GP
+     }
+ 
+ ... (40 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/663.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/663.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c1b36f027d2a50414fbd6d8518499dca2a075cabbbb89df1e0d2d5e9b3f554ca)

#### 1. `bundles/bloxd.io/chunks/js/663.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c1b36f027d2a50414fbd6d8518499dca2a075cabbbb89df1e0d2d5e9b3f554caR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c1b36f027d2a50414fbd6d8518499dca2a075cabbbb89df1e0d2d5e9b3f554ca) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/663.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/663.js#L4-L6)

```diff
-   56938: (xx, px, gx) => {
-     gx.d(px, {
-       ensureLocalBloxdTypes: () => cx
+   57354: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       default: () => DP
```

#### 2. `bundles/bloxd.io/chunks/js/663.js` (Changed code · before: `L8-L17` → after: `L8-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c1b36f027d2a50414fbd6d8518499dca2a075cabbbb89df1e0d2d5e9b3f554caR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c1b36f027d2a50414fbd6d8518499dca2a075cabbbb89df1e0d2d5e9b3f554ca) · [After (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/663.js#L8-L18) · [Before (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/663.js#L8-L17)

```diff
-     var Zx = gx(6793),
-       Px = gx(56669),
-       Ux = gx(56663),
-       bx = gx(40383),
-       Fx = gx(40395),
-       fx = gx(40408);
-     const zx = JSON.stringify({
-       name: "@bloxd",
-       types: "index.d.ts"
-     }, null, "\t") + "\n";
+     var AP = RP(71),
+       fP = RP(6791),
+       sP = RP(2078),
+       SP = RP(1337),
+       GP = RP.n(SP),
+       lP = RP(1784),
+       wP = RP(1442),
+       IP = RP(6768),
+       gP = RP(6777),
+       jP = RP(6785),
+       vP = RP(1536);
```

#### 3. `bundles/bloxd.io/chunks/js/663.js` (Changed code · before: `L20` → after: `L21-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c1b36f027d2a50414fbd6d8518499dca2a075cabbbb89df1e0d2d5e9b3f554caR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c1b36f027d2a50414fbd6d8518499dca2a075cabbbb89df1e0d2d5e9b3f554ca) · [After (L21-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/663.js#L21-L27) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/663.js#L20)

```diff
-       return xx.replace(/^\//, "")
+       return PP.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
+     }
+     IP.d.registerLanguage("javascript", gP.e), IP.d.registerLanguage("typescript", jP.d);
+ 
+     function zP(PP, JP) {
+       const RP = yP(PP).replace(/"/g, "&quot;");
+       return `<button type="button" class="DocsCopyButton ${JP}" title="${RP}" aria-label="${RP}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" vi … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/663.js` (Changed code · before: `L23-L42` → after: `L30-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c1b36f027d2a50414fbd6d8518499dca2a075cabbbb89df1e0d2d5e9b3f554caR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c1b36f027d2a50414fbd6d8518499dca2a075cabbbb89df1e0d2d5e9b3f554ca) · [After (L30-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/663.js#L30-L44) · [Before (L23-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/663.js#L23-L42)

```diff
-     function sx(xx) {
-       return kx((0, Fx.x)(xx.name, "")).replace(/\/$/, "")
-     }
- 
-     function ax(xx) {
-       return xx.typesVfsPath.slice(xx.typesVfsPath.lastIndexOf("/") + 1)
-     }
- 
-     function wx(xx) {
-       return JSON.stringify({
-         name: xx.specifier,
-         types: ax(xx)
-       }, null, "\t") + "\n"
-     }
-     async function Nx(xx) {
-       let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
- ... (4 more removed lines; see GitHub link above)
+     function pP(PP, JP) {
+       const RP = [],
+         AP = PP.toLowerCase(),
+         fP = JP.toLowerCase();
+       let sP = 0;
+       for (; sP < PP.length;) {
+         const SP = AP.indexOf(fP, sP);
+         if (-1 === SP) {
+           RP.push(PP.slice(sP));
+           break
+         }
+         SP > sP && RP.push(PP.slice(sP, SP)), RP.push((0, vP.jsx)("mark", {
+           className: "DocsHighlight",
+           children: PP.slice(SP, SP + JP.length)
+         }, SP)), sP = SP + JP.length
```

#### 5. `bundles/bloxd.io/chunks/js/663.js` (Changed code · before: `L46-L90` → after: `L48-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c1b36f027d2a50414fbd6d8518499dca2a075cabbbb89df1e0d2d5e9b3f554caR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c1b36f027d2a50414fbd6d8518499dca2a075cabbbb89df1e0d2d5e9b3f554ca) · [After (L48-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/663.js#L48-L57) · [Before (L46-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/663.js#L46-L90)

```diff
-     async function lx(xx, px, gx) {
-       const Zx = sx(px),
-         Px = await (0, fx.m)(xx, Zx);
-       if (!Px) return;
-       const Ux = new Set([ax(px), "package.json"]);
-       if (gx)
-         for (const fx of Object.keys(px.files)) Ux.add(fx);
-       const bx = await Nx(Px),
-         Fx = new Set;
-       for (const sx of bx) {
-         if (Ux.has(sx)) continue;
-         await (0, fx.E)(xx, `${Zx}/${sx}`);
-         const px = sx.split("/");
-         for (let xx = 1; xx < px.length; xx++) Fx.add(px.slice(0, xx).join("/"))
-       }
-       const zx = [...Fx].sort(((xx, px) => px.split("/").length - xx.split("/").length));
- ... (29 more removed lines; see GitHub link above)
+     var xP = RP(1706),
+       LP = RP(1673),
+       HP = RP(40769),
+       ZP = RP(40771);
+     const nP = {
+         clientOptions: {
+           tabStep: "docsClientOptionsTab",
+           tabText: "codeEditor:tutorialClientOptionsTab",
+           pageStep: "docsClientOptions",
+           pageText: "codeEditor:tutorialClientOptions"
```

#### 6. `bundles/bloxd.io/chunks/js/663.js` (Changed code · before: `L92-L108` → after: `L59-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c1b36f027d2a50414fbd6d8518499dca2a075cabbbb89df1e0d2d5e9b3f554caR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c1b36f027d2a50414fbd6d8518499dca2a075cabbbb89df1e0d2d5e9b3f554ca) · [After (L59-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/663.js#L59-L423) · [Before (L92-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/663.js#L92-L108)

```diff
-         include: ["./**/*.ts", "./**/*.js", "./**/*.d.ts"],
-         files: ["node_modules/@bloxd/globals.d.ts", "node_modules/@bloxd/lib.d.ts", ...gx]
-       }, null, "\t") + "\n"
-     }
-     async function cx(xx) {
-       let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
-       const gx = new Set(px.map((xx => xx.name))),
-         ax = Object.values(bx.f).flatMap((px => {
-           const Zx = kx(px.typesVfsPath),
-             Px = `${sx(px)}/package.json`;
-           return [...gx.has(px.name) ? Object.entries(px.files).map((gx => {
-             let [Zx, Px] = gx;
-             return (0, fx.K)(xx, kx((0, Fx.x)(px.name, Zx)), Px)
-           })) : [], (0, fx.K)(xx, Zx, px.types), (0, fx.K)(xx, Px, wx(px))]
-         }));
-       await Promise.all([(0, fx.K)(xx, "node_modules/@bloxd/index.d.ts", Zx.default), (0, fx.K)(xx, "node_modules/@bloxd/globals.d.ts", Ux.b), (0, fx.K)(xx, "node_modules/@bloxd/lib.d.ts", Px.d), (0, fx.K)(xx, "node_modules/@bloxd/package.json", zx), (0, fx.K)(xx, "tsconfig.json" … [truncated]
- ... (1 more removed lines; see GitHub link above)
+         apiReference: {
+           tabStep: "docsApiReferenceTab",
+           tabText: "codeEditor:tutorialApiReferenceTab",
+           pageStep: "docsApiReference",
+           pageText: "codeEditor:tutorialApiReference"
+         },
+         callbacks: {
+           tabStep: "docsCallbacksTab",
+           tabText: "codeEditor:tutorialCallbacksTab",
+           pageStep: "docsCallbacks",
+           pageText: "codeEditor:tutorialCallbacks"
+         }
+       },
+       DP = (0, AP.memo)((function(PP) {
+         var JP, RP, SP, gP, jP, DP, TP;
+         let {
+ ... (349 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/664.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/664.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be961f7deccca76cd1123a467214f5fb9c0edf868e3a22bc91385cb718c6abac)

#### 1. `bundles/bloxd.io/chunks/js/664.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be961f7deccca76cd1123a467214f5fb9c0edf868e3a22bc91385cb718c6abacR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be961f7deccca76cd1123a467214f5fb9c0edf868e3a22bc91385cb718c6abac) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/664.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/664.js#L4)

```diff
-   57065: (xx, px, gx) => {
+   57544: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/664.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be961f7deccca76cd1123a467214f5fb9c0edf868e3a22bc91385cb718c6abacR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be961f7deccca76cd1123a467214f5fb9c0edf868e3a22bc91385cb718c6abac) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/664.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/664.js#L6)

```diff
-       installImageBitmapTextureLoader: () => zx
+       openSeasonPassRewardsCreditedPopup: () => SP
```

#### 3. `bundles/bloxd.io/chunks/js/664.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be961f7deccca76cd1123a467214f5fb9c0edf868e3a22bc91385cb718c6abacR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be961f7deccca76cd1123a467214f5fb9c0edf868e3a22bc91385cb718c6abac) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/664.js#L8-L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/664.js#L8-L10)

```diff
-     var Zx = gx(43995),
-       Px = gx(57068),
-       Ux = gx(5253);
+     var AP = RP(1658),
+       fP = RP(1664),
+       sP = RP(1536);
```

#### 4. `bundles/bloxd.io/chunks/js/664.js` (Changed code · before: `L12-L20` → after: `L12-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be961f7deccca76cd1123a467214f5fb9c0edf868e3a22bc91385cb718c6abacR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be961f7deccca76cd1123a467214f5fb9c0edf868e3a22bc91385cb718c6abac) · [After (L12-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/664.js#L12-L35) · [Before (L12-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/664.js#L12-L20)

```diff
-     function bx(xx, px) {
-       if ("string" === typeof xx) {
-         const gx = (0, Ux.m)(xx);
-         return gx ? new Blob([(0, Ux.d)(gx.base64)], {
-           type: gx.mimeType || px
-         }) : null
-       }
-       return xx instanceof Blob ? xx : new Blob([xx], {
-         type: px
+     function SP(PP) {
+       AP.NotificationProvider.showCustomPopup({
+         body: JP => (0, sP.jsx)(fP.j, {
+           className: "SeasonPassRewardsCreditedPopup",
+           title: "seasonPass:rewardsCreditedTitle",
+           subtitle: "seasonPass:rewardsCreditedText",
+           confirm: {
+             text: "general:ok",
+             onClick: JP
+           },
+           children: (0, sP.jsx)("ul", {
+             className: "SeasonPassRewardsCreditedList",
+             children: PP.map((PP => {
+               let {
+                 name: JP,
+                 amount: RP
+ ... (8 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/665.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/665.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29)

#### 1. `bundles/bloxd.io/chunks/js/665.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/665.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/665.js#L4)

```diff
-   57140: (xx, px, gx) => {
+   57563: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/665.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/665.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/665.js#L6)

```diff
-       e: () => Ux
+       ensureLocalBloxdTypes: () => xP
```

#### 3. `bundles/bloxd.io/chunks/js/665.js` (Changed code · before: `L8-L9` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29) · [After (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/665.js#L8-L17) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/665.js#L8-L9)

```diff
-     var Zx = gx(57133),
-       Px = gx(57146);
+     var AP = RP(6815),
+       fP = RP(57292),
+       sP = RP(57287),
+       SP = RP(40704),
+       GP = RP(40716),
+       lP = RP(40725);
+     const wP = JSON.stringify({
+       name: "@bloxd",
+       types: "index.d.ts"
+     }, null, "\t") + "\n";
```

#### 4. `bundles/bloxd.io/chunks/js/665.js` (Changed code · before: `L12-L430` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/665.js#L20) · [Before (L12-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/665.js#L12-L430)

```diff
-       (0, Px.b)(xx), (0, Zx.r)(xx);
-       const px = xx._surfaces;
-       for (const gx of px) gx._renderingContexts.length = 0, gx._ro?.disconnect(), gx._context.unconfigure();
-       px.length = 0;
-       try {
-         xx._disposeManagedResources?.(), xx._disposeStorageBuffers?.()
-       } finally {
-         xx._device.destroy()
-       }
-     }
-   },
-   57133: (xx, px, gx) => {
-     gx.d(px, {
-       d: () => ax,
-       f: () => cx,
-       i: () => wx,
- ... (403 more removed lines; see GitHub link above)
+       return PP.replace(/^\//, "")
```

#### 5. `bundles/bloxd.io/chunks/js/665.js` (Changed code · before: `L452-L460` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/665.js#L24) · [Before (L452-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/665.js#L452-L460)

```diff
-       const px = xx.worldMatrixVersion;
-       if (xx._viewVer === px) return xx._viewCache;
-       const gx = xx._viewCache,
-         Zx = xx.worldMatrix,
-         Px = xx._useFloatingOrigin,
-         Ux = Px ? 0 : Zx[12],
-         bx = Px ? 0 : Zx[13],
-         Fx = Px ? 0 : Zx[14];
-       return gx[0] = Zx[0], gx[1] = Zx[4], gx[2] = Zx[8], gx[3] = 0, gx[4] = Zx[1], gx[5] = Zx[5], gx[6] = Zx[9], gx[7] = 0, gx[8] = Zx[2], gx[9] = Zx[6], gx[10] = Zx[10], gx[11] = 0, gx[12] = -(Zx[0] * Ux + Zx[1] * bx + Zx[2] * Fx), gx[13] = -(Zx[4] * Ux + Zx[5] * bx + Zx[6] * F … [truncated]
+       return IP((0, GP.s)(PP.name, "")).replace(/\/$/, "")
```

#### 6. `bundles/bloxd.io/chunks/js/665.js` (Changed code · before: `L465-L486` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/665.js#L28) · [Before (L465-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/665.js#L465-L486)

```diff
-       return xx._projFov === xx.fov && xx._projNear === xx.nearPlane && xx._projFar === xx.farPlane || (xx._projFov = xx.fov, xx._projNear = xx.nearPlane, xx._projFar = xx.farPlane, xx._projRev = (xx._projRev ?? 0) + 1), xx.worldMatrixVersion + (xx._projRev ?? 0)
-     }
- 
-     function kx(xx, px) {
-       const gx = zx(xx);
-       if (xx._projVer === gx && xx._projAspect === px) return xx._projCache;
-       const Zx = xx._projCache;
-       return null !== fx && xx.ortho ? fx(xx, px, Zx) : function(xx, px, gx, Zx, Px) {
-         const Ux = 1 / Math.tan(.5 * px),
-           bx = Px - Zx;
-         xx[0] = Ux / gx, xx[5] = Ux, xx[10] = -Zx / bx, xx[11] = 1, xx[14] = Px * Zx / bx
-       }(Zx, xx.fov, px, xx.nearPlane, xx.farPlane), xx._projVer = gx, xx._projAspect = px, Zx
-     }
-     var sx = gx(57091);
- 
-     function ax(xx, px, gx) {
- ... (6 more removed lines; see GitHub link above)
+       return PP.typesVfsPath.slice(PP.typesVfsPath.lastIndexOf("/") + 1)
```

#### 7. `bundles/bloxd.io/chunks/js/665.js` (Changed code · before: `L492-L510` → after: `L32-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29) · [After (L32-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/665.js#L32-L35) · [Before (L492-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/665.js#L492-L510)

```diff
-       const px = xx._device,
-         gx = Nx ??= new WeakMap;
-       let Zx = gx.get(px);
-       return Zx || (Zx = px.createBindGroupLayout({
-         label: "Rl",
-         entries: [{
-           binding: 0,
-           visibility: sx.f.VERTEX | sx.f.FRAGMENT,
-           buffer: {
-             type: "uniform"
-           }
-         }, {
-           binding: 1,
-           visibility: sx.f.FRAGMENT,
-           buffer: {
-             type: "uniform"
- ... (3 more removed lines; see GitHub link above)
+       return JSON.stringify({
+         name: PP.specifier,
+         types: jP(PP)
+       }, null, "\t") + "\n"
```

#### 8. `bundles/bloxd.io/chunks/js/665.js` (Changed code · before: `L512-L519` → after: `L37-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29) · [After (L37-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/665.js#L37-L42) · [Before (L512-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/665.js#L512-L519)

```diff
- 
-     function Ix(xx, px, gx) {
-       const Zx = xx._device,
-         Px = ax(xx, px.byteLength, gx);
-       try {
-         Zx.queue.writeBuffer(Px, 0, px.buffer, px.byteOffset, px.byteLength)
-       } catch (Ux) {
-         throw Px.destroy(), Ux
+     async function yP(PP) {
+       let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
+       const RP = [];
+       for await (const [AP, fP] of PP.entries()) {
+         const PP = JP ? `${JP}/${AP}` : AP;
+         "directory" !== fP.kind ? RP.push(PP) : RP.push(...await yP(fP, PP))
```

#### 9. `bundles/bloxd.io/chunks/js/665.js` (Changed code · before: `L523-L535` → after: `L46-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29) · [After (L46-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/665.js#L46-L54) · [Before (L523-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/665.js#L523-L535)

```diff
-     var cx = gx(57162),
-       vx = new bx.f(1),
-       dx = new bx.c(vx.buffer);
- 
-     function Yx(xx) {
-       let px = 0;
-       for (const gx of xx) px += gx._lightVersion ?? 0;
-       return px
-     }
- 
-     function qx(xx, px) {
-       xx.fill(0);
-       let gx = 0;
+     async function zP(PP, JP, RP) {
+       const AP = gP(JP),
+         fP = await (0, lP.i)(PP, AP);
+       if (!fP) return;
+       const sP = new Set([jP(JP), "package.json"]);
+       if (RP)
+         for (const lP of Object.keys(JP.files)) sP.add(lP);
+       const SP = await yP(fP),
+         GP = new Set;
```

#### 10. `bundles/bloxd.io/chunks/js/665.js` (Changed code · before: `L537-L616` → after: `L56-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29) · [After (L56-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/665.js#L56-L59) · [Before (L537-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/665.js#L537-L616)

```diff
-         if (gx >= cx.b) break;
-         Zx._writeLightUbo && (Zx._writeLightUbo(xx, 4 + 16 * gx), gx++)
-       }
-       vx[0] = gx, xx[0] = dx[0]
-     }
- 
-     function hx(xx, px) {
-       let gx = px._lightGpuState;
-       const Zx = 16 + 16 * cx.b * 4;
-       if (gx && gx._byteSize === Zx) return gx;
-       const Px = !gx;
-       gx?._buffer.destroy();
-       const Ux = new bx.c(Zx / 4);
-       return qx(Ux, px.lights), xx._applyLightFoOffset?.(Ux, px), gx = {
-         _buffer: Ix(xx, Ux),
-         _scratch: Ux,
- ... (64 more removed lines; see GitHub link above)
+         if (sP.has(gP)) continue;
+         await (0, lP.w)(PP, `${AP}/${gP}`);
+         const JP = gP.split("/");
+         for (let PP = 1; PP < JP.length; PP++) GP.add(JP.slice(0, PP).join("/"))
```

#### 11. `bundles/bloxd.io/chunks/js/665.js` (Changed code · before: `L618-L758` → after: `L61-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29) · [After (L61-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/665.js#L61-L63) · [Before (L618-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/665.js#L618-L758)

```diff
-     }
- 
-     function Tx(xx, px, gx) {
-       xx.clr ??= !0;
-       const Px = xx.rt._descriptor,
-         Ux = xx.depth?._descriptor,
-         fx = {
-           _colorFormat: Px.format,
-           _depthStencilFormat: Ux?.dFormat ?? Px.dFormat,
-           _depthCompare: Px.depthCompare ?? Ux?.depthCompare,
-           _sampleCount: Px.samples
-         },
-         kx = {
-           loadOp: "clear",
-           storeOp: "store"
-         },
- ... (125 more removed lines; see GitHub link above)
+       const wP = [...GP].sort(((PP, JP) => JP.split("/").length - PP.split("/").length));
+       for (const gP of wP) try {
+         await (0, lP.w)(PP, `${AP}/${gP}`)
```

#### 12. `bundles/bloxd.io/chunks/js/665.js` (Changed code · before: `L760-L806` → after: `L65-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29) · [After (L65-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/665.js#L65-L66) · [Before (L760-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/665.js#L760-L806)

```diff
-         throw zx._batchState?._release(void 0, Ux ?? [fx]), wx
-       }
-       return gx && (! function(xx, px) {
-         const gx = xx._config,
-           Zx = xx._colorAttachment;
-         Zx.view = px._colorView, xx._renderPassDescriptor.colorAttachments = px._colorView ? [Zx] : [];
-         const Px = gx.depth ?? px,
-           Ux = Px._depthView;
-         let bx;
-         if (Ux) {
-           const xx = Px._descriptor,
-             px = (gx.depth ? Px._eager : !1 === gx.depthClear) ? "load" : "clear";
-           bx = {
-             view: Ux,
-             depthClearValue: xx.depthClearValue ?? 0,
-             depthLoadOp: px,
- ... (31 more removed lines; see GitHub link above)
+         if (IP instanceof DOMException && "InvalidModificationError" === IP.name) continue;
+         throw IP
```

#### 13. `bundles/bloxd.io/chunks/js/665.js` (Changed code · before: `L1121-L1203` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29) · [After (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/665.js#L72) · [Before (L1121-L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/665.js#L1121-L1203)

```diff
-         texture: null
-       };
-       try {
-         sx === zx && ax === kx || (Ix = await createImageBitmap(px, {
-           resizeWidth: sx,
-           resizeHeight: ax,
-           resizeQuality: "high",
-           premultiplyAlpha: Nx ? "premultiply" : "none",
-           colorSpaceConversion: "none"
-         }), lx = Ix);
-         const vx = xx._device,
-           dx = fx.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
-           Yx = wx ? (0, Fx.b)(sx, ax) : 1,
-           qx = Yx > 1 ? (await Promise.resolve().then((() => gx(57107)))).generateMipmaps : null,
-           hx = {
-             addressModeU: fx.addressModeU ?? "repeat",
- ... (67 more removed lines; see GitHub link above)
+         "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
```

#### 14. `bundles/bloxd.io/chunks/js/665.js` (Changed code · before: `L1205-L1363` → after: `L74-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29) · [After (L74-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/665.js#L74-L94) · [Before (L1205-L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/665.js#L1205-L1363)

```diff
-     var bx = "@group(0)@binding(0)var t:texture_2d<f32>;@group(0)@binding(1)var s:sampler;struct V{@builtin(position)p:vec4f,@location(0)u:vec2f};@vertex fn vs(@builtin(vertex_index)i:u32)->V{let p=array<vec2f,3>(vec2f(-1,-1),vec2f(3,-1),vec2f(-1,3))[i];return V(vec4f(p,0,1),p*ve … [truncated]
-       Fx = null,
-       fx = null,
-       zx = null,
-       kx = null,
-       sx = null;
- 
-     function ax(xx) {
-       const px = xx._device;
-       px !== sx && (Fx?.clear(), Fx = null, fx = null, zx = null, kx = null, sx = null, sx = px), fx ??= px.createShaderModule({
-         code: bx
-       }), zx ??= function(xx) {
-         return (0, Px.e)(xx, Ux)
-       }(xx), kx ??= px.createBindGroupLayout({
-         entries: [{
-           binding: 0,
- ... (143 more removed lines; see GitHub link above)
+       for (const AP of Object.values(SP.e)) JP[AP.specifier] = [`.${AP.typesVfsPath}`];
+       const RP = [];
+       for (const AP of PP)
+         for (const PP of Object.keys(AP.files)) RP.push(IP((0, GP.s)(AP.name, PP)));
+       return JSON.stringify({
+         compilerOptions: {
+           allowJs: !0,
+           checkJs: !1,
+           strict: !1,
+           module: "ESNext",
+           moduleResolution: "bundler",
+           target: "ES2015",
+           noEmit: !0,
+           noLib: !0,
+           skipLibCheck: !0,
+           baseUrl: ".",
+ ... (5 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/665.js` (Changed code · before: `L1365-L1378` → after: `L96-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29) · [After (L96-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/665.js#L96-L107) · [Before (L1365-L1378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/665.js#L1365-L1378)

```diff
- 
-     function kx(xx, px, gx, Px) {
-       let Ux = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
-       (gx < 0 || gx >= px.layers || (0 | gx) !== gx) && (0, Zx.e)(723, px.layers, gx);
-       const bx = Ux.invertY ?? !0,
-         fx = Ux.premultiplyAlpha ?? !1;
-       xx._device.queue.copyExternalImageToTexture({
-         source: Px,
-         flipY: bx
-       }, {
-         texture: px.texture,
-         origin: [0, 0, gx],
-         premultipliedAlpha: fx
-       }, [px.width, px.height, 1]), px.texture.mipLevelCount > 1 && (0, Fx.generateMipmaps)(xx, px.texture, gx)
+     async function xP(PP) {
+       let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
+       const RP = new Set(JP.map((PP => PP.name))),
+         jP = Object.values(SP.e).flatMap((JP => {
+           const AP = IP(JP.typesVfsPath),
+             fP = `${gP(JP)}/package.json`;
+           return [...RP.has(JP.name) ? Object.entries(JP.files).map((RP => {
+             let [AP, fP] = RP;
+             return (0, lP.G)(PP, IP((0, GP.s)(JP.name, AP)), fP)
+           })) : [], (0, lP.G)(PP, AP, JP.types), (0, lP.G)(PP, fP, vP(JP))]
+         }));
+       await Promise.all([(0, lP.G)(PP, "node_modules/@bloxd/index.d.ts", AP.default), (0, lP.G)(PP, "node_modules/@bloxd/globals.d.ts", sP.b), (0, lP.G)(PP, "node_modules/@bloxd/lib.d.ts", fP.b), (0, lP.G)(PP, "node_modules/@bloxd/package.json", wP), (0, lP.G)(PP, "tsconfig.json" … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/666.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/666.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8bd17fa6c6d33d9ed9f8ec6e6701430d1dffd93210e06b824411f0a4dfe6c878)

#### 1. `bundles/bloxd.io/chunks/js/666.js` (Changed code · before: `L4` → after: `L4-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8bd17fa6c6d33d9ed9f8ec6e6701430d1dffd93210e06b824411f0a4dfe6c878R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8bd17fa6c6d33d9ed9f8ec6e6701430d1dffd93210e06b824411f0a4dfe6c878) · [After (L4-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/666.js#L4-L66) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/666.js#L4)

```diff
-   57191: (xx, px, gx) => {
+   57685: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       installImageBitmapTextureLoader: () => wP
+     });
+     var AP = RP(44422),
+       fP = RP(57690),
+       sP = RP(5370);
+ 
+     function SP(PP, JP) {
+       if ("string" === typeof PP) {
+         const RP = (0, sP.i)(PP);
+         return RP ? new Blob([(0, sP.c)(RP.base64)], {
+           type: RP.mimeType || JP
+         }) : null
+       }
+       return PP instanceof Blob ? PP : new Blob([PP], {
+ ... (47 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/666.js` (Changed code · before: `L6` → after: `L68-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8bd17fa6c6d33d9ed9f8ec6e6701430d1dffd93210e06b824411f0a4dfe6c878R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8bd17fa6c6d33d9ed9f8ec6e6701430d1dffd93210e06b824411f0a4dfe6c878) · [After (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/666.js#L68-L69) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/666.js#L6)

```diff
-       e: () => zx
+       b: () => AP.h,
+       d: () => AP.q
```

#### 3. `bundles/bloxd.io/chunks/js/666.js` (Changed code · before: `L8-L429` → after: `L71-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8bd17fa6c6d33d9ed9f8ec6e6701430d1dffd93210e06b824411f0a4dfe6c878R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8bd17fa6c6d33d9ed9f8ec6e6701430d1dffd93210e06b824411f0a4dfe6c878) · [After (L71-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/666.js#L71-L72) · [Before (L8-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/666.js#L8-L429)

```diff
-     var Zx = gx(40666),
-       Px = gx(40700),
-       Ux = gx(44107),
-       bx = gx(40670),
-       Fx = gx(40779);
-     class fx {
-       constructor(xx, px, gx, Zx) {
-         this.name = xx, this.worldAxisForNormal = px, this.worldAxisForFileX = gx, this.worldAxisForFileY = Zx
-       }
-     }
-     class zx {
-       static _NearestPow2Floor(xx) {
-         return xx <= 1 ? 1 : 1 << Math.floor(Math.log2(xx))
-       }
-       static ConvertCubeMapTextureToSphericalPolynomial(xx) {
-         if (!xx.isCube) return null;
- ... (406 more removed lines; see GitHub link above)
+     var AP = RP(44591);
+     (0, AP.v)()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/667.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/667.js` (35 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636a)

#### 1. `bundles/bloxd.io/chunks/js/667.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636aR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636a) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/667.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/667.js#L2)

```diff
- export const ids = [666, 667];
+ export const ids = [667];
```

#### 2. `bundles/bloxd.io/chunks/js/667.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636a) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/667.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/667.js#L4-L6)

```diff
-   57202: (xx, px, gx) => {
-     gx.r(px), gx.d(px, {
-       _DDSTextureLoader: () => Ux
+   57770: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => sP
```

#### 3. `bundles/bloxd.io/chunks/js/667.js` (Changed code · before: `L8-L39` → after: `L8-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636a) · [After (L8-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/667.js#L8-L19) · [Before (L8-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/667.js#L8-L39)

```diff
-     var Zx = gx(44107),
-       Px = gx(57185);
-     class Ux {
-       constructor() {
-         this.supportCascades = !0
-       }
-       loadCubeData(xx, px, gx, Ux) {
-         const bx = px.uN();
-         let Fx, fx = !1,
-           zx = 1e3;
-         if (Array.isArray(xx))
-           for (let Zx = 0; Zx < xx.length; Zx++) {
-             const gx = xx[Zx];
-             Fx = Px.DDSTools.GetDDSInfo(gx), px.width = Fx.width, px.height = Fx.height, fx = (Fx.isRGB || Fx.isLuminance || Fx.mipmapCount > 1) && px.generateMipMaps, bx._unpackFlipY(Fx.isCompressed), Px.DDSTools.UploadDDSLevels(bx, px, gx, Fx, fx, 6, -1, Zx), Fx.isFourCC || 1 ! … [truncated]
-           } else {
-             const Ux = xx;
- ... (16 more removed lines; see GitHub link above)
+     var AP = RP(57761),
+       fP = RP(57775);
+ 
+     function sP(PP) {
+       (0, fP.e)(PP), (0, AP.x)(PP);
+       const JP = PP._surfaces;
+       for (const RP of JP) RP._renderingContexts.length = 0, RP._ro?.disconnect(), RP._context.unconfigure();
+       JP.length = 0;
+       try {
+         PP._disposeManagedResources?.(), PP._disposeStorageBuffers?.()
+       } finally {
+         PP._device.destroy()
```

#### 4. `bundles/bloxd.io/chunks/js/667.js` (Changed code · before: `L43` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636aR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636a) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/667.js#L23) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/667.js#L43)

```diff
-   57191: (xx, px, gx) => {
+   57761: (PP, JP, RP) => {
```

#### 5. `bundles/bloxd.io/chunks/js/667.js` (Changed code · before: `L45` → after: `L25-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636aR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636a) · [After (L25-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/667.js#L25-L31) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/667.js#L45)

```diff
-       e: () => zx
+       b: () => jP,
+       f: () => xP,
+       j: () => vP,
+       l: () => yP,
+       p: () => ZP,
+       t: () => LP,
+       x: () => HP
```

#### 6. `bundles/bloxd.io/chunks/js/667.js` (Changed code · before: `L47-L54` → after: `L33-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636aR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636a) · [After (L33-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/667.js#L33-L76) · [Before (L47-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/667.js#L47-L54)

```diff
-     var Zx = gx(40666),
-       Px = gx(40700),
-       Ux = gx(44107),
-       bx = gx(40670),
-       Fx = gx(40779);
-     class fx {
-       constructor(xx, px, gx, Zx) {
-         this.name = xx, this.worldAxisForNormal = px, this.worldAxisForFileX = gx, this.worldAxisForFileY = Zx
+     var AP = RP(57712);
+     var fP = "Babylon Lite v1.32.0",
+       sP = RP(57767);
+ 
+     function SP(PP) {
+       return "clientWidth" in PP
+     }
+     var GP = 1;
+ 
+     function lP(PP, JP, RP) {
+       const lP = JP.getContext("webgpu");
+       lP || (0, AP.d)(54), SP(JP) && JP.setAttribute("data-engine", fP);
+       const wP = RP?.format ?? navigator.gpu.getPreferredCanvasFormat(),
+         IP = RP?.srgb ? (gP = wP).endsWith("-srgb") ? gP : `${gP}-srgb` : wP;
+       var gP;
+       const jP = RP?.alphaMode ?? "opaque";
+ ... (28 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/667.js` (Changed code · before: `L57-L59` → after: `L79-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636aR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636a) · [After (L79-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/667.js#L79-L104) · [Before (L57-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/667.js#L57-L59)

```diff
-     class zx {
-       static _NearestPow2Floor(xx) {
-         return xx <= 1 ? 1 : 1 << Math.floor(Math.log2(xx))
+ 
+     function wP(PP) {
+       const JP = PP._context.getCurrentTexture(),
+         RP = PP.scRT;
+       RP._colorTexture = JP, RP._colorView = JP.createView({
+         format: PP.format
+       }), RP._width = JP.width, RP._height = JP.height
+     }
+ 
+     function IP(PP) {
+       const JP = PP.canvas;
+       if (!SP(JP)) return;
+       const RP = PP._w ?? JP.clientWidth,
+         AP = PP._h ?? JP.clientHeight;
+       if (!(RP > 0 && AP > 0)) return;
+       const fP = Math.min(globalThis.devicePixelRatio || 1, PP.maxDevicePixelRatio);
+ ... (10 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/667.js` (Changed code · before: `L61-L100` → after: `L106-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636aR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636a) · [After (L106-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/667.js#L106-L138) · [Before (L61-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/667.js#L61-L100)

```diff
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
-         let kx, sx;
-         xx.isRenderTarget ? (kx = xx.readPixels(3, bx, void 0, !1), sx = xx.readPixels(2, bx, void 0, !1)) : (kx = xx.readPixels(2, bx, void 0, !1), sx = xx.readPixels(3, bx, void 0, !1));
-         const ax = xx.readPixels(4, bx, void 0, !1),
-           wx = xx.readPixels(5, bx, void 0, !1),
- ... (24 more removed lines; see GitHub link above)
+     }
+     var jP = 0;
+ 
+     function vP(PP, JP) {
+       return -1 !== PP._renderingContexts.indexOf(JP)
+     }
+ 
+     function yP(PP, JP) {
+       return -1 === PP._renderingContexts.indexOf(JP) && (PP._renderingContexts.push(JP), !0)
+     }
+     var zP = null;
+     var pP = ["float32-filterable", "texture-compression-astc", "texture-compression-bc", "texture-compression-etc2", "texture-compression-unaligned", "timestamp-query", "primitive-index"];
+     async function xP(PP, JP) {
+       const sP = await navigator.gpu.requestAdapter({
+         powerPreference: "high-performance",
+         ...zP ? zP() : {}
+ ... (17 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/667.js` (Changed code · before: `L102-L103` → after: `L140-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636aR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636a) · [After (L140-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/667.js#L140-L149) · [Before (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/667.js#L102-L103)

```diff
-       static _AreaElement(xx, px) {
-         return Math.atan2(xx * px, Math.sqrt(xx * xx + px * px + 1))
+       let vP, yP, xP, LP;
+       if (jP) {
+         const [{
+           wrapRenderableForFO: PP,
+           lightFoVersion: JP,
+           applyLightFoOffset: AP
+         }, {
+           makePackMeshWorld: fP
+         }] = await Promise.all([RP.e(720).then((() => RP(68335))), RP.e(721).then((() => RP(68339)))]);
+         vP = PP, yP = fP, xP = JP, LP = AP
```

#### 10. `bundles/bloxd.io/chunks/js/667.js` (Changed code · before: `L105-L142` → after: `L151-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636aR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636a) · [After (L151-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/667.js#L151-L209) · [Before (L105-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/667.js#L105-L142)

```diff
-       static _DownsampleFace(xx, px, gx, Zx) {
-         const Px = xx instanceof Float32Array ? xx : Float32Array.from(xx),
-           Ux = gx * gx * Zx,
-           bx = new Float32Array(Ux),
-           Fx = px / gx,
-           fx = 1 / (Fx * Fx);
-         for (let kx = 0; kx < gx; kx++) {
-           const xx = Math.floor(kx * Fx),
-             Ux = Math.floor((kx + 1) * Fx);
-           for (let zx = 0; zx < gx; zx++) {
-             const sx = Math.floor(zx * Fx),
-               ax = Math.floor((zx + 1) * Fx),
-               wx = (kx * gx + zx) * Zx;
-             for (let gx = 0; gx < Zx; gx++) {
-               let Fx = 0;
-               for (let bx = xx; bx < Ux; bx++)
- ... (22 more removed lines; see GitHub link above)
+       const HP = {
+           _device: GP
+         },
+         ZP = [HP];
+       return Object.assign(HP, {
+         engine: HP,
+         surfaces: ZP,
+         _surfaces: ZP,
+         _device: GP,
+         _options: JP,
+         drawCallCount: 0,
+         gpuFrameTimeMs: 0,
+         useHighPrecisionMatrix: gP,
+         useFloatingOrigin: jP,
+         _animFrameId: 0,
+         _renderFn: null,
+ ... (43 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/667.js` (Changed code · before: `L145-L178` → after: `L212-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636aR212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636a) · [After (L212-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/667.js#L212-L215) · [Before (L145-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/667.js#L145-L178)

```diff
-         const Zx = new Ux.b;
-         let fx = 0;
-         const zx = 2 / xx.size,
-           kx = zx,
-           sx = .5 * zx,
-           ax = sx - 1;
-         for (let Ux = 0; Ux < 6; Ux++) {
-           const px = this._FileFaces[Ux],
-             gx = xx[px.name];
-           let wx = ax;
-           const Nx = 5 === xx.format ? 4 : 3;
-           for (let Ux = 0; Ux < xx.size; Ux++) {
-             let lx = ax;
-             for (let kx = 0; kx < xx.size; kx++) {
-               const ax = px.worldAxisForFileX.scale(lx).add(px.worldAxisForFileY.scale(wx)).add(px.worldAxisForNormal);
-               ax.normalize();
- ... (18 more removed lines; see GitHub link above)
+         const JP = PP._currentEncoder;
+         for (let PP = 0; PP < RP.length; PP++) {
+           const AP = RP[PP];
+           AP._captureService?.(AP, JP)
```

#### 12. `bundles/bloxd.io/chunks/js/667.js` (Changed code · before: `L180-L181` → after: `L217-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636aR217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636a) · [After (L217-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/667.js#L217-L219) · [Before (L180-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/667.js#L180-L181)

```diff
-         const wx = 6 * (4 * Math.PI) / 6 / fx;
-         return Zx.scaleInPlace(wx), Zx.convertIncidentRadianceToIrradiance(), Zx.convertIrradianceToLambertianRadiance(), Ux.c.FromHarmonics(Zx)
+         PP._gpuTimerEnd?.(JP), PP._cbs[0] = JP.finish(), PP._device.queue.submit(PP._cbs), PP._flushGpuRetirements?.(PP), PP.drawCallCount = AP, PP._gpuTimerResolve?.()
+       } finally {
+         PP._currentEncoder = void 0
```

#### 13. `bundles/bloxd.io/chunks/js/667.js` (Changed code · before: `L186` → after: `L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636aR223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636a) · [After (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/667.js#L223) · [Before (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/667.js#L186)

```diff
-   57185: (xx, px, gx) => {
+   57716: (PP, JP, RP) => {
```

#### 14. `bundles/bloxd.io/chunks/js/667.js` (Changed code · before: `L188` → after: `L225-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636aR225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636a) · [After (L225-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/667.js#L225-L227) · [Before (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/667.js#L188)

```diff
-       DDSTools: () => Nx
+       b: () => fP,
+       e: () => sP,
+       i: () => AP
```

#### 15. `bundles/bloxd.io/chunks/js/667.js` (Changed code · before: `L190-L195` → after: `L229-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636aR229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636a) · [After (L229-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/667.js#L229-L237) · [Before (L190-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/667.js#L190-L195)

```diff
-     var Zx = gx(40700),
-       Px = gx(42401),
-       Ux = gx(57191),
-       bx = gx(44190);
-     const Fx = 131072,
-       fx = 131072;
+     var AP = globalThis.GPUTextureUsage,
+       fP = globalThis.GPUBufferUsage,
+       sP = globalThis.GPUShaderStage;
+     globalThis.GPUColorWrite
+   },
+   57775: (PP, JP, RP) => {
+     function AP(PP) {
+       fP(PP.splice(0))
+     }
```

#### 16. `bundles/bloxd.io/chunks/js/667.js` (Changed code · before: `L198-L241` → after: `L240-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636aR240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636a) · [After (L240-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/667.js#L240-L243) · [Before (L198-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/667.js#L198-L241)

```diff
-       return xx.charCodeAt(0) + (xx.charCodeAt(1) << 8) + (xx.charCodeAt(2) << 16) + (xx.charCodeAt(3) << 24)
-     }
-     const kx = zx("DXT1"),
-       sx = zx("DXT3"),
-       ax = zx("DXT5"),
-       wx = zx("DX10");
-     class Nx {
-       static GetDDSInfo(xx) {
-         const px = new Int32Array(xx.buffer, xx.byteOffset, 31),
-           gx = new Int32Array(xx.buffer, xx.byteOffset, 35);
-         let Zx = 1;
-         px[2] & Fx && (Zx = Math.max(1, px[7]));
-         const Px = px[21],
-           Ux = Px === wx ? gx[32] : 0;
-         let bx = 0;
-         switch (Px) {
- ... (28 more removed lines; see GitHub link above)
+       for (const RP of PP) try {
+         RP()
+       } catch (JP) {
+         console.error("GPU resource retirement failed.", JP)
```

#### 17. `bundles/bloxd.io/chunks/js/667.js` (Changed code · before: `L243-L252` → after: `L245-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636aR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636a) · [After (L245-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/667.js#L245-L295) · [Before (L243-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/667.js#L243-L252)

```diff
-       static _GetHalfFloatAsFloatRGBAArrayBuffer(xx, px, gx, Zx, Px, Ux) {
-         const Fx = new Float32Array(Zx),
-           fx = new Uint16Array(Px, gx);
-         let zx = 0;
-         for (let kx = 0; kx < px; kx++)
-           for (let px = 0; px < xx; px++) {
-             const gx = 4 * (px + kx * xx);
-             Fx[zx] = (0, bx.e)(fx[gx]), Fx[zx + 1] = (0, bx.e)(fx[gx + 1]), Fx[zx + 2] = (0, bx.e)(fx[gx + 2]), Nx.StoreLODInAlphaChannel ? Fx[zx + 3] = Ux : Fx[zx + 3] = (0, bx.e)(fx[gx + 3]), zx += 4
-           }
-         return Fx
+     }
+ 
+     function sP(PP, JP) {
+       PP._flushGpuRetirements ??= SP, (PP._retirements ??= []).push(JP)
+     }
+ 
+     function SP(PP) {
+       const JP = PP._retirements;
+       if (!JP) return;
+       PP._retirements = null;
+       const RP = PP._retiring ??= new Set;
+       RP.add(JP), queueMicrotask((() => {
+         PP._device.queue.onSubmittedWorkDone().then((() => {
+           RP.delete(JP), AP(JP)
+         })).catch((() => {}))
+       }))
+ ... (35 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/667.js` (Changed code · before: `L254-L266` → after: `L297-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636aR297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636a) · [After (L297-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/667.js#L297-L338) · [Before (L254-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/667.js#L254-L266)

```diff
-       static _GetHalfFloatRGBAArrayBuffer(xx, px, gx, Zx, Px, Ux) {
-         if (Nx.StoreLODInAlphaChannel) {
-           const Fx = new Uint16Array(Zx),
-             fx = new Uint16Array(Px, gx);
-           let zx = 0;
-           for (let gx = 0; gx < px; gx++)
-             for (let px = 0; px < xx; px++) {
-               const Zx = 4 * (px + gx * xx);
-               Fx[zx] = fx[Zx], Fx[zx + 1] = fx[Zx + 1], Fx[zx + 2] = fx[Zx + 2], Fx[zx + 3] = (0, bx.g)(Ux), zx += 4
-             }
-           return Fx
-         }
-         return new Uint16Array(Px, gx, Zx)
+     }
+ 
+     function SP(PP, JP) {
+       if (PP._eager) return void PP._syncEager?.(JP);
+       GP(PP);
+       const RP = PP._descriptor,
+         {
+           width: sP,
+           height: SP
+         } = (PP._resolveSize ?? fP)(RP);
+       PP._width = sP, PP._height = SP;
+       const lP = JP._device;
+       RP.format && (PP._colorTexture = lP.createTexture({
+         label: RP.lbl,
+         size: {
+           width: sP,
+ ... (26 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/667.js` (Changed code · before: `L268-L280` → after: `L340-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636aR340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636a) · [After (L340-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/667.js#L340-L427) · [Before (L268-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/667.js#L268-L280)

```diff
-       static _GetFloatRGBAArrayBuffer(xx, px, gx, Zx, Px, Ux) {
-         if (Nx.StoreLODInAlphaChannel) {
-           const bx = new Float32Array(Zx),
-             Fx = new Float32Array(Px, gx);
-           let fx = 0;
-           for (let gx = 0; gx < px; gx++)
-             for (let px = 0; px < xx; px++) {
-               const Zx = 4 * (px + gx * xx);
-               bx[fx] = Fx[Zx], bx[fx + 1] = Fx[Zx + 1], bx[fx + 2] = Fx[Zx + 2], bx[fx + 3] = Ux, fx += 4
-             }
-           return bx
-         }
-         return new Float32Array(Px, gx, Zx)
+     }
+   },
+   57783: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => AP,
+       e: () => fP,
+       i: () => sP
+     });
+     var AP = Float32Array,
+       fP = Float64Array,
+       sP = Uint32Array
+   },
+   57790: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => AP
+     });
+ ... (72 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/667.js` (Changed code · before: `L282-L288` → after: `L429-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636aR429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636a) · [After (L429-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/667.js#L429-L446) · [Before (L282-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/667.js#L282-L288)

```diff
-       static _GetFloatAsHalfFloatRGBAArrayBuffer(xx, px, gx, Zx, Px, Ux) {
-         const Fx = new Uint16Array(Zx),
-           fx = new Float32Array(Px, gx);
-         let zx = 0;
-         for (let kx = 0; kx < px; kx++)
-           for (let px = 0; px < xx; px++) Fx[zx] = (0, bx.g)(fx[zx]), Fx[zx + 1] = (0, bx.g)(fx[zx + 1]), Fx[zx + 2] = (0, bx.g)(fx[zx + 2]), Nx.StoreLODInAlphaChannel ? Fx[zx + 3] = (0, bx.g)(Ux) : Fx[zx + 3] = (0, bx.g)(fx[zx + 3]), zx += 4;
-         return Fx
+       let wP = GP.get(lP);
+       return wP || GP.set(lP, wP = fP.createSampler(JP)), wP
+     }
+   },
+   57777: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => FP,
+       i: () => eP
+     });
+     var AP = RP(57767),
+       fP = RP(57761);
+ 
+     function sP(PP, JP) {
+       JP._passes.length = 0, PP._currentProcessedTask = JP;
+       try {
+         JP.record()
+ ... (2 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/667.js` (Changed code · before: `L290-L297` → after: `L448-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636aR448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636a) · [After (L448-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/667.js#L448-L501) · [Before (L290-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/667.js#L290-L297)

```diff
-       static _GetFloatAsUIntRGBAArrayBuffer(xx, px, gx, Px, Ux, bx) {
-         const Fx = new Uint8Array(Px),
-           fx = new Float32Array(Ux, gx);
-         let zx = 0;
-         for (let kx = 0; kx < px; kx++)
-           for (let px = 0; px < xx; px++) {
-             const gx = 4 * (px + kx * xx);
-             Fx[zx] = 255 * (0, Zx.Clamp)(fx[gx]), Fx[zx + 1] = 255 * (0, Zx.Clamp)(fx[gx + 1]), Fx[zx + 2] = 255 * (0, Zx.Clamp)(fx[gx + 2]), Nx.StoreLODInAlphaChannel ? Fx[zx + 3] = bx : Fx[zx + 3] = 255 * (0, Zx.Clamp)(fx[gx + 3]), zx += 4
+     }
+     var SP = RP(57783);
+ 
+     function GP(PP) {
+       const JP = PP.worldMatrixVersion;
+       if (PP._viewVer === JP) return PP._viewCache;
+       const RP = PP._viewCache,
+         AP = PP.worldMatrix,
+         fP = PP._useFloatingOrigin,
+         sP = fP ? 0 : AP[12],
+         SP = fP ? 0 : AP[13],
+         GP = fP ? 0 : AP[14];
+       return RP[0] = AP[0], RP[1] = AP[4], RP[2] = AP[8], RP[3] = 0, RP[4] = AP[1], RP[5] = AP[5], RP[6] = AP[9], RP[7] = 0, RP[8] = AP[2], RP[9] = AP[6], RP[10] = AP[10], RP[11] = 0, RP[12] = -(AP[0] * sP + AP[1] * SP + AP[2] * GP), RP[13] = -(AP[4] * sP + AP[5] * SP + AP[6] * G … [truncated]
+     }
+     var lP = null;
+ 
+ ... (38 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/667.js` (Changed code · before: `L299-L308` → after: `L503-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636aR503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636a) · [After (L503-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/667.js#L503-L507) · [Before (L299-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/667.js#L299-L308)

```diff
-         return Fx
-       }
-       static _GetHalfFloatAsUIntRGBAArrayBuffer(xx, px, gx, Px, Ux, Fx) {
-         const fx = new Uint8Array(Px),
-           zx = new Uint16Array(Ux, gx);
-         let kx = 0;
-         for (let sx = 0; sx < px; sx++)
-           for (let px = 0; px < xx; px++) {
-             const gx = 4 * (px + sx * xx);
-             fx[kx] = 255 * (0, Zx.Clamp)((0, bx.e)(zx[gx])), fx[kx + 1] = 255 * (0, Zx.Clamp)((0, bx.e)(zx[gx + 1])), fx[kx + 2] = 255 * (0, Zx.Clamp)((0, bx.e)(zx[gx + 2])), Nx.StoreLODInAlphaChannel ? fx[kx + 3] = Fx : fx[kx + 3] = 255 * (0, Zx.Clamp)((0, bx.e)(zx[gx + 3])), kx … [truncated]
+         }, {
+           binding: 1,
+           visibility: gP.e.FRAGMENT,
+           buffer: {
+             type: "uniform"
```

#### 23. `bundles/bloxd.io/chunks/js/667.js` (Changed code · before: `L310` → after: `L509-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636aR509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636a) · [After (L509-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/667.js#L509-L519) · [Before (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/667.js#L310)

```diff
-         return fx
+         }]
+       }), RP.set(JP, AP)), AP
+     }
+ 
+     function pP(PP, JP, RP) {
+       const AP = PP._device,
+         fP = jP(PP, JP.byteLength, RP);
+       try {
+         AP.queue.writeBuffer(fP, 0, JP.buffer, JP.byteOffset, JP.byteLength)
+       } catch (sP) {
+         throw fP.destroy(), sP
```

#### 24. `bundles/bloxd.io/chunks/js/667.js` (Changed code · before: `L312-L319` → after: `L521-L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636aR521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636a) · [After (L521-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/667.js#L521-L719) · [Before (L312-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/667.js#L312-L319)

```diff
-       static _GetRGBAArrayBuffer(xx, px, gx, Zx, Px, Ux, bx, Fx, fx) {
-         const zx = new Uint8Array(Zx),
-           kx = new Uint8Array(Px, gx);
-         let sx = 0;
-         for (let ax = 0; ax < px; ax++)
-           for (let px = 0; px < xx; px++) {
-             const gx = 4 * (px + ax * xx);
-             zx[sx] = kx[gx + Ux], zx[sx + 1] = kx[gx + bx], zx[sx + 2] = kx[gx + Fx], zx[sx + 3] = kx[gx + fx], sx += 4
+       return fP
+     }
+     var xP = RP(57790),
+       LP = new SP.i(1),
+       HP = new SP.b(LP.buffer);
+ 
+     function ZP(PP) {
+       let JP = 0;
+       for (const RP of PP) JP += RP._lightVersion ?? 0;
+       return JP
+     }
+ 
+     function nP(PP, JP) {
+       PP.fill(0);
+       let RP = 0;
+       for (const AP of JP) {
+ ... (183 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/667.js` (Changed code · before: `L321` → after: `L721-L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636aR721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636a) · [After (L721-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/667.js#L721-L746) · [Before (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/667.js#L321)

```diff
-         return zx
+         };
+       return gP
+     }
+ 
+     function iP(PP, JP) {
+       return JP._sortDistance - PP._sortDistance || PP.renderable.order - JP.renderable.order
+     }
+ 
+     function WP(PP, JP) {
+       return PP.renderable.order - JP.renderable.order
+     }
+ 
+     function mP(PP) {
+       let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PP._renderables,
+         RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+         fP = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
+ ... (10 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/667.js` (Changed code · before: `L323-L324` → after: `L748-L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636aR748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636a) · [After (L748-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/667.js#L748-L806) · [Before (L323-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/667.js#L323-L324)

```diff
-       static _ExtractLongWordOrder(xx) {
-         return 0 === xx || 255 === xx || -16777216 === xx ? 0 : 1 + Nx._ExtractLongWordOrder(xx >> 8)
+       const {
+         _opaqueBindings: IP,
+         _directBindings: gP,
+         _transparentBindings: jP
+       } = wP;
+       try {
+         for (const RP of JP) {
+           const JP = RP.bind(PP.engine, PP._targetSignature);
+           wP._batchState = PP._targetSignature._collectBatches?.(wP._batchState, JP), RP.isTransparent || RP._transmissive ? jP.push(JP) : RP._direct ? gP.push(JP) : IP.push(JP)
+         }
+         IP.sort(WP), gP.sort(WP), RP && rP(PP, PP.engine, !1)
+       } catch (vP) {
+         throw wP._batchState?._release(void 0, sP ?? [lP]), vP
+       }
+       return RP && (! function(PP, JP) {
+         const RP = PP._config,
+ ... (43 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/667.js` (Changed code · before: `L326-L333` → after: `L808-L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636aR808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636a) · [After (L808-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/667.js#L808-L821) · [Before (L326-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/667.js#L326-L333)

```diff
-       static _GetRGBArrayBuffer(xx, px, gx, Zx, Px, Ux, bx, Fx) {
-         const fx = new Uint8Array(Zx),
-           zx = new Uint8Array(Px, gx);
-         let kx = 0;
-         for (let sx = 0; sx < px; sx++)
-           for (let px = 0; px < xx; px++) {
-             const gx = 3 * (px + sx * xx);
-             fx[kx] = zx[gx + Ux], fx[kx + 1] = zx[gx + bx], fx[kx + 2] = zx[gx + Fx], kx += 3
+       let IP = GP.length;
+       return JP.executeBundles(lP), JP.setBindGroup(0, wP), IP += oP(JP, PP._directBindings, RP), IP += oP(JP, PP._transparentBindings, RP), IP
+     }
+ 
+     function rP(PP, JP) {
+       let RP = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+       const AP = DP(JP, PP.Rp)._buffer;
+       if (AP === PP._lightsUBO) return;
+       const fP = JP._device.createBindGroup({
+         layout: zP(JP),
+         entries: [{
+           binding: 0,
+           resource: {
+             buffer: PP._sceneUBO
```

#### 28. `bundles/bloxd.io/chunks/js/667.js` (Changed code · before: `L335` → after: `L823-L842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636aR823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636a) · [After (L823-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/667.js#L823-L842) · [Before (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/667.js#L335)

```diff
-         return fx
+         }, {
+           binding: 1,
+           resource: {
+             buffer: AP
+           }
+         }]
+       });
+       PP._lightsUBO = AP, PP._sceneBG = fP, RP && (PP._ob = [])
+     }
+ 
+     function XP(PP, JP) {
+       for (const RP of PP) RP.update?.(JP)
+     }
+ 
+     function oP(PP, JP, RP) {
+       let AP = null,
+ ... (4 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/667.js` (Changed code · before: `L337-L344` → after: `L844-L948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636aR844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636a) · [After (L844-L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/667.js#L844-L948) · [Before (L337-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/667.js#L337-L344)

```diff
-       static _GetLuminanceArrayBuffer(xx, px, gx, Zx, Px) {
-         const Ux = new Uint8Array(Zx),
-           bx = new Uint8Array(Px, gx);
-         let Fx = 0;
-         for (let fx = 0; fx < px; fx++)
-           for (let px = 0; px < xx; px++) {
-             const gx = px + fx * xx;
-             Ux[Fx] = bx[gx], Fx++
+       return fP
+     }
+ 
+     function NP(PP) {
+       const JP = PP._materialSwapQueue;
+       if (!JP[0] || PP._runtimeBuilds?.w) return;
+       let AP, fP, sP;
+       const SP = PP._renderables;
+       for (const RP of JP) {
+         const JP = RP.material;
+         if (!JP) continue;
+         const GP = RP._runtimeThinBuild;
+         if (GP) {
+           fP = GP(PP, RP, fP);
+           continue
+         }
+ ... (89 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/667.js` (Changed code · before: `L346` → after: `L950-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636aR950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636a) · [After (L950-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/667.js#L950-L1006) · [Before (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/667.js#L346)

```diff
-         return Ux
+         },
+         SP = function() {
+           const PP = {
+             _tasks: [],
+             _currentProcessedTask: null,
+             build() {
+               for (let JP = 0; JP < PP._tasks.length; JP++) sP(PP, PP._tasks[JP]);
+               for (const JP of PP._tasks)
+                 for (const PP of JP._passes) PP._initialize()
+             },
+             execute() {
+               let JP = 0;
+               for (const RP of PP._tasks)
+                 if (!1 !== RP.executionEnabled)
+                   if (RP.execute) JP += RP.execute();
+                   else
+ ... (41 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/667.js` (Changed code · before: `L348-L393` → after: `L1008-L1169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636aR1008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636a) · [After (L1008-L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/667.js#L1008-L1169) · [Before (L348-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/667.js#L348-L393)

```diff
-       static UploadDDSLevels(xx, px, gx, Zx, bx, fx) {
-         let zx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
-           lx = arguments.length > 7 ? arguments[7] : void 0,
-           Ix = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
-           cx = null;
-         Zx.sphericalPolynomial && (cx = []);
-         const vx = !!xx.getCaps().s3tc;
-         px.generateMipMaps = bx;
-         const dx = new Int32Array(gx.buffer, gx.byteOffset, 31);
-         let Yx, qx, hx, nx, ox, Lx, Tx, Cx = 0,
-           Hx = 0,
-           Bx = 1;
-         if (542327876 !== dx[0]) return void Px.c.Error("Invalid magic number in DDS header");
-         if (!Zx.isFourCC && !Zx.isRGB && !Zx.isLuminance) return void Px.c.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
-         if (Zx.isCompressed && !vx) return void Px.c.Error("Compressed textures are not supported on this platform.");
-         let ex = dx[22];
- ... (30 more removed lines; see GitHub link above)
+       await NP(JP), cP?.get(JP)?.() || (JP._runtimeBuilds?._e(), JP._renderableVersion++, JP._built = !0), await (JP._rebuildHook?.(JP))
+     }
+     var qP = null;
+     async function eP(PP) {
+       const JP = PP,
+         AP = JP.surface;
+       (0, fP.j)(AP, JP) || (await kP(PP), JP._renderables.sort(dP), await Promise.all(JP._frameGraph._tasks.map((PP => PP._preload?.()))), qP && await qP(JP), JP._frameGraph.build(), AP._renderingContexts[0] && (await RP.e(723).then((() => RP(68349)))).configureSwapchainOverlaySc … [truncated]
+     }
+     var dP = (PP, JP) => PP.order - JP.order
+   },
+   57752: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => wP,
+       h: () => IP
+     });
+     var AP = RP(57712),
+ ... (146 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/667.js` (Changed code · before: `L395-L448` → after: `L1171-L1183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636aR1171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636a) · [After (L1171-L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/667.js#L1171-L1183) · [Before (L395-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/667.js#L395-L448)

```diff
-             if (xx) break
-           }
-           default:
-             return void Px.c.Error(["Unsupported FourCC code:", (yx = Yx, String.fromCharCode(255 & yx, yx >> 8 & 255, yx >> 16 & 255, yx >> 24 & 255))])
-         }
-         var yx;
-         const Dx = Nx._ExtractLongWordOrder(dx[23]),
-           Jx = Nx._ExtractLongWordOrder(dx[24]),
-           Qx = Nx._ExtractLongWordOrder(dx[25]),
-           Kx = Nx._ExtractLongWordOrder(dx[26]);
-         Xx && (Hx = xx._getRGBABufferInternalSizedFormat(Zx.textureType)), Lx = 1, dx[2] & Fx && !1 !== bx && (Lx = Math.max(1, dx[7]));
-         const Wx = lx || 0,
-           tx = xx.getCaps();
-         for (let Px = Wx; Px < fx; Px++) {
-           for (qx = dx[4], hx = dx[3], Tx = 0; Tx < Lx; ++Tx) {
-             if (-1 === zx || zx === Tx) {
- ... (38 more removed lines; see GitHub link above)
+             const [GP, lP] = await Promise.all([LP.popErrorScope(), LP.popErrorScope()]);
+             if (RP) throw RP;
+             const wP = lP ?? GP;
+             if (wP) throw new Error(`createTexture2DFromExternalImage: GPU upload failed: ${wP.message}`, {
+               cause: wP
+             });
+             const IP = xP.texture;
+             return IP && sP || (0, AP.d)(677), {
+               texture: IP,
+               view: IP.createView(),
+               sampler: sP,
+               width: gP,
+               height: jP
```

#### 33. `bundles/bloxd.io/chunks/js/667.js` (Changed code · before: `L450` → after: `L1185-L1223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636aR1185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636a) · [After (L1185-L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/667.js#L1185-L1223) · [Before (L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/667.js#L450)

```diff
-             nx += ex ? qx * hx * (ex / 8) : Cx, qx *= .5, hx *= .5, qx = Math.max(1, qx), hx = Math.max(1, hx)
+           }, aP = await (PP._dlr?.x(zP, gP, jP, HP, ZP, DP, TP, yP, hP)) ?? await hP(zP);
+         return (0, sP.c)(aP), aP
+       } catch (LP) {
+         throw xP.texture?.destroy(), LP
+       } finally {
+         pP?.close()
+       }
+     }
+   },
+   57737: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       generateMipmaps: () => vP,
+       recordMipmaps: () => yP
+     });
+     var AP = RP(57716),
+       fP = RP(57729),
+ ... (23 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/667.js` (Changed code · before: `L452-L465` → after: `L1225-L1305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636aR1225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636a) · [After (L1225-L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/667.js#L1225-L1305) · [Before (L452-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/667.js#L452-L465)

```diff
-           if (void 0 !== lx) break
-         }
-         cx && cx.length > 0 ? Zx.sphericalPolynomial = Ux.e.ConvertCubeMapToSphericalPolynomial({
-           size: dx[4],
-           right: cx[0],
-           left: cx[1],
-           up: cx[2],
-           down: cx[3],
-           front: cx[4],
-           back: cx[5],
-           format: 5,
-           type: 1,
-           gammaSpace: !1
-         }) : Zx.sphericalPolynomial = void 0
+         }, {
+           binding: 1,
+           visibility: AP.e.FRAGMENT,
+           sampler: {}
+         }]
+       })
+     }
+ 
+     function vP(PP, JP, RP) {
+       const AP = PP._device,
+         fP = AP.createCommandEncoder();
+       yP(PP, JP, fP, RP), AP.queue.submit([fP.finish()])
+     }
+ 
+     function yP(PP, JP, RP, AP) {
+       if (JP.mipLevelCount <= 1) return;
+ ... (65 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/667.js` (Changed code · before: `L468` → after: `L1308-L1379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636aR1308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636a) · [After (L1308-L1379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/667.js#L1308-L1379) · [Before (L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/667.js#L468)

```diff
-     Nx.StoreLODInAlphaChannel = !1
+   },
+   57740: (PP, JP, RP) => {
+     function AP(PP, JP) {
+       return Math.floor(Math.log2(Math.max(PP, JP))) + 1
+     }
+     RP.d(JP, {
+       b: () => AP
+     })
+   },
+   57707: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => wP,
+       i: () => IP
+     });
+     var AP = RP(57712),
+       fP = RP(57716),
+ ... (56 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/668.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/668.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-06b0ffe09c298cd7d9fc58337c2e354da869f4f0477b071a9e4ecde90c07c910)

#### 1. `bundles/bloxd.io/chunks/js/668.js` (Changed code · before: `L4-L248` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-06b0ffe09c298cd7d9fc58337c2e354da869f4f0477b071a9e4ecde90c07c910R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-06b0ffe09c298cd7d9fc58337c2e354da869f4f0477b071a9e4ecde90c07c910) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/668.js#L4) · [Before (L4-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/668.js#L4-L248)

```diff
-   57215: (xx, px, gx) => {
-     gx.r(px), gx.d(px, {
-       _ENVTextureLoader: () => Lx
-     });
-     var Zx = gx(44051),
-       Px = gx(40666),
-       Ux = gx(40700),
-       bx = gx(44107),
-       Fx = gx(43959),
-       fx = gx(44114),
-       zx = (gx(44208), gx(57221)),
-       kx = gx(42401),
-       sx = (gx(57239), gx(57260), gx(44181));
-     const ax = "image/png",
-       wx = [134, 22, 135, 150, 246, 214, 150, 54];
- 
- ... (229 more removed lines; see GitHub link above)
+   57818: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/668.js` (Changed code · before: `L252-L285` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-06b0ffe09c298cd7d9fc58337c2e354da869f4f0477b071a9e4ecde90c07c910R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-06b0ffe09c298cd7d9fc58337c2e354da869f4f0477b071a9e4ecde90c07c910) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/668.js#L8-L12) · [Before (L252-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/668.js#L252-L285)

```diff
-     var Zx = gx(57191),
-       Px = gx(44114);
-     let Ux = !1;
- 
-     function bx() {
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
- ... (18 more removed lines; see GitHub link above)
+     var AP = RP(40968),
+       fP = RP(41003),
+       sP = RP(44538),
+       SP = RP(40976),
+       GP = RP(41088);
```

#### 3. `bundles/bloxd.io/chunks/js/668.js` (Changed code · before: `L297` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-06b0ffe09c298cd7d9fc58337c2e354da869f4f0477b071a9e4ecde90c07c910R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-06b0ffe09c298cd7d9fc58337c2e354da869f4f0477b071a9e4ecde90c07c910) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/668.js#L24) · [Before (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/668.js#L297)

```diff
-         xx.pG()?.uN().flushFramebuffer();
+         PP.YM()?.Ky().flushFramebuffer();
```

#### 4. `bundles/bloxd.io/chunks/js/668.js` (Changed code · before: `L340` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-06b0ffe09c298cd7d9fc58337c2e354da869f4f0477b071a9e4ecde90c07c910R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-06b0ffe09c298cd7d9fc58337c2e354da869f4f0477b071a9e4ecde90c07c910) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/668.js#L67) · [Before (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/668.js#L340)

```diff
-         const Px = xx instanceof Float32Array ? xx : Float32Array.from(xx),
+         const fP = PP instanceof Float32Array ? PP : Float32Array.from(PP),
```

#### 5. `bundles/bloxd.io/chunks/js/668.js` (Changed code · before: `L399` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-06b0ffe09c298cd7d9fc58337c2e354da869f4f0477b071a9e4ecde90c07c910R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-06b0ffe09c298cd7d9fc58337c2e354da869f4f0477b071a9e4ecde90c07c910) · [After (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/668.js#L126) · [Before (L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/668.js#L399)

```diff
-               isNaN(cx) && (cx = 0), isNaN(vx) && (vx = 0), isNaN(dx) && (dx = 0), 0 === xx.type && (cx /= 255, vx /= 255, dx /= 255), xx.gammaSpace && (cx = Math.pow((0, Px.Clamp)(cx), bx.i), vx = Math.pow((0, Px.Clamp)(vx), bx.i), dx = Math.pow((0, Px.Clamp)(dx), bx.i));
+               isNaN(xP) && (xP = 0), isNaN(LP) && (LP = 0), isNaN(HP) && (HP = 0), 0 === PP.type && (xP /= 255, LP /= 255, HP /= 255), PP.gammaSpace && (xP = Math.pow((0, fP.Clamp)(xP), SP.j), LP = Math.pow((0, fP.Clamp)(LP), SP.j), HP = Math.pow((0, fP.Clamp)(HP), SP.j));
```

#### 6. `bundles/bloxd.io/chunks/js/668.js` (Changed code · before: `L408` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-06b0ffe09c298cd7d9fc58337c2e354da869f4f0477b071a9e4ecde90c07c910R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-06b0ffe09c298cd7d9fc58337c2e354da869f4f0477b071a9e4ecde90c07c910) · [After (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/668.js#L135) · [Before (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/668.js#L408)

```diff
-               const qx = new Fx.b(cx, vx, dx);
+               const nP = new GP.c(xP, LP, HP);
```

#### 7. `bundles/bloxd.io/chunks/js/668.js` (Changed code · before: `L415` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-06b0ffe09c298cd7d9fc58337c2e354da869f4f0477b071a9e4ecde90c07c910R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-06b0ffe09c298cd7d9fc58337c2e354da869f4f0477b071a9e4ecde90c07c910) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/668.js#L142) · [Before (L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/668.js#L415)

```diff
-         return Zx.scaleInPlace(wx), Zx.convertIncidentRadianceToIrradiance(), Zx.convertIrradianceToLambertianRadiance(), Ux.c.FromHarmonics(Zx)
+         return AP.scaleInPlace(vP), AP.convertIncidentRadianceToIrradiance(), AP.convertIrradianceToLambertianRadiance(), sP.f.FromHarmonics(AP)
```

#### 8. `bundles/bloxd.io/chunks/js/668.js` (Changed code · before: `L418` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-06b0ffe09c298cd7d9fc58337c2e354da869f4f0477b071a9e4ecde90c07c910R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-06b0ffe09c298cd7d9fc58337c2e354da869f4f0477b071a9e4ecde90c07c910) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/668.js#L145) · [Before (L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/668.js#L418)

```diff
-     zx._FileFaces = [new fx("right", new Zx.o(1, 0, 0), new Zx.o(0, 0, -1), new Zx.o(0, -1, 0)), new fx("left", new Zx.o(-1, 0, 0), new Zx.o(0, 0, 1), new Zx.o(0, -1, 0)), new fx("up", new Zx.o(0, 1, 0), new Zx.o(1, 0, 0), new Zx.o(0, 0, 1)), new fx("down", new Zx.o(0, -1, 0), ne … [truncated]
+     wP._FileFaces = [new lP("right", new AP.s(1, 0, 0), new AP.s(0, 0, -1), new AP.s(0, -1, 0)), new lP("left", new AP.s(-1, 0, 0), new AP.s(0, 0, 1), new AP.s(0, -1, 0)), new lP("up", new AP.s(0, 1, 0), new AP.s(1, 0, 0), new AP.s(0, 0, 1)), new lP("down", new AP.s(0, -1, 0), ne … [truncated]
```

#### 9. `bundles/bloxd.io/chunks/js/668.js` (Changed code · before: `L420` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-06b0ffe09c298cd7d9fc58337c2e354da869f4f0477b071a9e4ecde90c07c910R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-06b0ffe09c298cd7d9fc58337c2e354da869f4f0477b071a9e4ecde90c07c910) · [After (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/668.js#L147) · [Before (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/668.js#L420)

```diff
-   57239: (xx, px, gx) => {
+   57810: (PP, JP, RP) => {
```

#### 10. `bundles/bloxd.io/chunks/js/668.js` (Changed code · before: `L422` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-06b0ffe09c298cd7d9fc58337c2e354da869f4f0477b071a9e4ecde90c07c910R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-06b0ffe09c298cd7d9fc58337c2e354da869f4f0477b071a9e4ecde90c07c910) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/668.js#L149) · [Before (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/668.js#L422)

```diff
-       d: () => Ux
+       DDSTools: () => yP
```

#### 11. `bundles/bloxd.io/chunks/js/668.js` (Changed code · before: `L424-L425` → after: `L151-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-06b0ffe09c298cd7d9fc58337c2e354da869f4f0477b071a9e4ecde90c07c910R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-06b0ffe09c298cd7d9fc58337c2e354da869f4f0477b071a9e4ecde90c07c910) · [After (L151-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/668.js#L151-L164) · [Before (L424-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/668.js#L424-L425)

```diff
-     var Zx = gx(57221),
-       Px = gx(57245);
+     var AP = RP(41003),
+       fP = RP(42702),
+       sP = RP(57818),
+       SP = RP(44618);
+     const GP = 131072,
+       lP = 131072;
+ 
+     function wP(PP) {
+       return PP.charCodeAt(0) + (PP.charCodeAt(1) << 8) + (PP.charCodeAt(2) << 16) + (PP.charCodeAt(3) << 24)
+     }
+     const IP = wP("DXT1"),
+       gP = wP("DXT3"),
+       jP = wP("DXT5"),
+       vP = wP("DX10");
```

#### 12. `bundles/bloxd.io/chunks/js/668.js` (Changed code · before: `L427-L432` → after: `L166-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-06b0ffe09c298cd7d9fc58337c2e354da869f4f0477b071a9e4ecde90c07c910R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-06b0ffe09c298cd7d9fc58337c2e354da869f4f0477b071a9e4ecde90c07c910) · [After (L166-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/668.js#L166-L325) · [Before (L427-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/668.js#L427-L432)

```diff
-       static ExpandRGBDTexture(xx) {
-         const px = xx._texture;
-         if (!px || !xx.isRGBD) return;
-         const Px = px.uN(),
-           Ux = Px.getCaps(),
-           bx = px.isReady;
+       static GetDDSInfo(PP) {
+         const JP = new Int32Array(PP.buffer, PP.byteOffset, 31),
+           RP = new Int32Array(PP.buffer, PP.byteOffset, 35);
+         let AP = 1;
+         JP[2] & GP && (AP = Math.max(1, JP[7]));
+         const fP = JP[21],
+           sP = fP === vP ? RP[32] : 0;
+         let SP = 0;
+         switch (fP) {
+           case 113:
+             SP = 2;
+             break;
+           case 116:
+             SP = 1;
+             break;
+           case vP:
+ ... (144 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/668.js` (Changed code · before: `L434-L461` → after: `L327-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-06b0ffe09c298cd7d9fc58337c2e354da869f4f0477b071a9e4ecde90c07c910R327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-06b0ffe09c298cd7d9fc58337c2e354da869f4f0477b071a9e4ecde90c07c910) · [After (L327-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/668.js#L327-L426) · [Before (L434-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/668.js#L434-L461)

```diff
-         Ux.textureHalfFloatRender && Ux.textureHalfFloatLinearFiltering ? (Fx = !0, px.type = 2) : Ux.textureFloatRender && Ux.textureFloatLinearFiltering && (Fx = !0, px.type = 1), Fx && (px.isReady = !1, px._isRGBD = !1, px.invertY = !1);
-         const fx = async () => {
-           const Ux = Px.isWebGPU,
-             bx = Ux ? 1 : 0;
-           px.isReady = !1, Ux ? await gx.e(702).then((() => gx(67745))) : await gx.e(684).then((() => gx(67747)));
-           const Fx = new Zx.e("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, Px, !1, void 0, px.type, void 0, null, !1, void 0, bx);
-           Fx.externalTextureSamplerBinding = !0;
-           const fx = Px.createRenderTargetTexture(px.width, {
-             generateDepthBuffer: !1,
-             generateMipMaps: !1,
-             generateStencilBuffer: !1,
-             samplingMode: px.samplingMode,
-             type: px.type,
-             format: 5
-           });
-           Fx.onEffectCreatedObservable.addOnce((gx => {
- ... (12 more removed lines; see GitHub link above)
+         if (AP.isFourCC) switch (ZP = HP[21], ZP) {
+           case IP:
+             mP = 8, WP = 33777;
+             break;
+           case gP:
+             mP = 16, WP = 33778;
+             break;
+           case jP:
+             mP = 16, WP = 33779;
+             break;
+           case 113:
+             rP = !0, OP = 64;
+             break;
+           case 116:
+             rP = !0, OP = 128;
+             break;
+ ... (84 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/669.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/669.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0144da34224d8142cc67facf7d1d7f03b0d0d9fa8d41d771c86ff1166d6d85b5)

#### 1. `bundles/bloxd.io/chunks/js/669.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0144da34224d8142cc67facf7d1d7f03b0d0d9fa8d41d771c86ff1166d6d85b5R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0144da34224d8142cc67facf7d1d7f03b0d0d9fa8d41d771c86ff1166d6d85b5) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/669.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/669.js#L2)

```diff
- export const ids = [669];
+ export const ids = [668, 669];
```

#### 2. `bundles/bloxd.io/chunks/js/669.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0144da34224d8142cc67facf7d1d7f03b0d0d9fa8d41d771c86ff1166d6d85b5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0144da34224d8142cc67facf7d1d7f03b0d0d9fa8d41d771c86ff1166d6d85b5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/669.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/669.js#L4)

```diff
-   57193: (xx, px, gx) => {
+   57829: (PP, JP, RP) => {
```

#### 3. `bundles/bloxd.io/chunks/js/669.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0144da34224d8142cc67facf7d1d7f03b0d0d9fa8d41d771c86ff1166d6d85b5R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0144da34224d8142cc67facf7d1d7f03b0d0d9fa8d41d771c86ff1166d6d85b5) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/669.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/669.js#L6)

```diff
-       _IESTextureLoader: () => Fx
+       _DDSTextureLoader: () => sP
```

#### 4. `bundles/bloxd.io/chunks/js/669.js` (Changed code · before: `L8` → after: `L8-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0144da34224d8142cc67facf7d1d7f03b0d0d9fa8d41d771c86ff1166d6d85b5R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0144da34224d8142cc67facf7d1d7f03b0d0d9fa8d41d771c86ff1166d6d85b5) · [After (L8-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/669.js#L8-L195) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/669.js#L8)

```diff
-     var Zx = gx(40700);
+     var AP = RP(44538),
+       fP = RP(57810);
+     class sP {
+       constructor() {
+         this.supportCascades = !0
+       }
+       loadCubeData(PP, JP, RP, sP) {
+         const SP = JP.Ky();
+         let GP, lP = !1,
+           wP = 1e3;
+         if (Array.isArray(PP))
+           for (let AP = 0; AP < PP.length; AP++) {
+             const RP = PP[AP];
+             GP = fP.DDSTools.GetDDSInfo(RP), JP.width = GP.width, JP.height = GP.height, lP = (GP.isRGB || GP.isLuminance || GP.mipmapCount > 1) && JP.generateMipMaps, SP._unpackFlipY(GP.isCompressed), fP.DDSTools.UploadDDSLevels(SP, JP, RP, GP, lP, 6, -1, AP), GP.isFourCC || 1 ! … [truncated]
+           } else {
+             const sP = PP;
+ ... (172 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/669.js` (Changed code · before: `L11` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0144da34224d8142cc67facf7d1d7f03b0d0d9fa8d41d771c86ff1166d6d85b5R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0144da34224d8142cc67facf7d1d7f03b0d0d9fa8d41d771c86ff1166d6d85b5) · [After (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/669.js#L198) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/669.js#L11)

```diff
-       return xx.split(" ").filter((xx => "" !== xx)).map((xx => parseFloat(xx)))
+       return PP.charCodeAt(0) + (PP.charCodeAt(1) << 8) + (PP.charCodeAt(2) << 16) + (PP.charCodeAt(3) << 24)
```

#### 6. `bundles/bloxd.io/chunks/js/669.js` (Changed code · before: `L13-L17` → after: `L200-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0144da34224d8142cc67facf7d1d7f03b0d0d9fa8d41d771c86ff1166d6d85b5R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0144da34224d8142cc67facf7d1d7f03b0d0d9fa8d41d771c86ff1166d6d85b5) · [After (L200-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/669.js#L200-L465) · [Before (L13-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/669.js#L13-L17)

```diff
- 
-     function Ux(xx, px, gx) {
-       for (; gx.length !== px;) {
-         const px = Px(xx.lines[xx.index++]);
-         gx.push(...px)
+     const IP = wP("DXT1"),
+       gP = wP("DXT3"),
+       jP = wP("DXT5"),
+       vP = wP("DX10");
+     class yP {
+       static GetDDSInfo(PP) {
+         const JP = new Int32Array(PP.buffer, PP.byteOffset, 31),
+           RP = new Int32Array(PP.buffer, PP.byteOffset, 35);
+         let AP = 1;
+         JP[2] & GP && (AP = Math.max(1, JP[7]));
+         const fP = JP[21],
+           sP = fP === vP ? RP[32] : 0;
+         let SP = 0;
+         switch (fP) {
+           case 113:
+             SP = 2;
+ ... (250 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/669.js` (Changed code · before: `L20-L101` → after: `L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0144da34224d8142cc67facf7d1d7f03b0d0d9fa8d41d771c86ff1166d6d85b5R468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0144da34224d8142cc67facf7d1d7f03b0d0d9fa8d41d771c86ff1166d6d85b5) · [After (L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/669.js#L468) · [Before (L20-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/669.js#L20-L101)

```diff
- 
-     function bx(xx, px, gx) {
-       let Px = 0,
-         Ux = 0,
-         bx = 0,
-         Fx = 0,
-         fx = 0,
-         zx = 0;
-       for (let Zx = 0; Zx < xx.numberOfHorizontalAngles - 1; Zx++)
-         if (gx < xx.horizontalAngles[Zx + 1] || Zx === xx.numberOfHorizontalAngles - 2) {
-           Ux = Zx, bx = xx.horizontalAngles[Zx], Fx = xx.horizontalAngles[Zx + 1];
-           break
-         } for (let Zx = 0; Zx < xx.numberOfVerticalAngles - 1; Zx++)
-         if (px < xx.verticalAngles[Zx + 1] || Zx === xx.numberOfVerticalAngles - 2) {
-           Px = Zx, fx = xx.verticalAngles[Zx], zx = xx.verticalAngles[Zx + 1];
-           break
- ... (66 more removed lines; see GitHub link above)
+     yP.StoreLODInAlphaChannel = !1
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/670.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/670.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-545d1feb143d58271b943b4ecfd6e543b06e3b15f60248ed61ce490a48c25d35)

#### 1. `bundles/bloxd.io/chunks/js/670.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-545d1feb143d58271b943b4ecfd6e543b06e3b15f60248ed61ce490a48c25d35R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-545d1feb143d58271b943b4ecfd6e543b06e3b15f60248ed61ce490a48c25d35) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/670.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/670.js#L4)

```diff
-   57211: (xx, px, gx) => {
+   57842: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/670.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-545d1feb143d58271b943b4ecfd6e543b06e3b15f60248ed61ce490a48c25d35R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-545d1feb143d58271b943b4ecfd6e543b06e3b15f60248ed61ce490a48c25d35) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/670.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/670.js#L6)

```diff
-       _BasisTextureLoader: () => vx
+       _ENVTextureLoader: () => aP
```

#### 3. `bundles/bloxd.io/chunks/js/670.js` (Changed code · before: `L8-L28` → after: `L8-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-545d1feb143d58271b943b4ecfd6e543b06e3b15f60248ed61ce490a48c25d35R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-545d1feb143d58271b943b4ecfd6e543b06e3b15f60248ed61ce490a48c25d35) · [After (L8-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/670.js#L8-L85) · [Before (L8-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/670.js#L8-L28)

```diff
-     var Zx, Px = gx(44214),
-       Ux = gx(42401),
-       bx = gx(44572),
-       Fx = gx(43959);
- 
-     function fx() {
-       const xx = 0,
-         px = 1,
-         gx = 2,
-         Zx = 3,
-         Px = 6,
-         Ux = 8,
-         bx = 9,
-         Fx = 10,
-         fx = 14;
-       let zx = null;
- ... (5 more removed lines; see GitHub link above)
+     var AP = RP(44483),
+       fP = RP(40968),
+       sP = RP(41003),
+       SP = RP(44538),
+       GP = RP(44389),
+       lP = RP(44543),
+       wP = (RP(44646), RP(57846)),
+       IP = RP(42702),
+       gP = (RP(57856), RP(57884), RP(44616));
+     const jP = "image/png",
+       vP = [134, 22, 135, 150, 246, 214, 150, 54];
+ 
+     function yP(PP) {
+       const JP = new DataView(PP.buffer, PP.byteOffset, PP.byteLength);
+       let RP = 0;
+       for (let SP = 0; SP < vP.length; SP++)
+ ... (62 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/670.js` (Changed code · before: `L30-L43` → after: `L87-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-545d1feb143d58271b943b4ecfd6e543b06e3b15f60248ed61ce490a48c25d35R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-545d1feb143d58271b943b4ecfd6e543b06e3b15f60248ed61ce490a48c25d35) · [After (L87-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/670.js#L87-L186) · [Before (L30-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/670.js#L30-L43)

```diff
-           bx = function(xx, px, gx, Zx) {
-             const Px = new Uint16Array(4),
-               Ux = new Uint16Array(gx * Zx),
-               bx = gx / 4,
-               Fx = Zx / 4;
-             for (let fx = 0; fx < Fx; fx++)
-               for (let Zx = 0; Zx < bx; Zx++) {
-                 const Fx = px + 8 * (fx * bx + Zx);
-                 Px[0] = xx[Fx] | xx[Fx + 1] << 8, Px[1] = xx[Fx + 2] | xx[Fx + 3] << 8, Px[2] = (2 * (31 & Px[0]) + 1 * (31 & Px[1])) / 3 | (2 * (2016 & Px[0]) + 1 * (2016 & Px[1])) / 3 & 2016 | (2 * (63488 & Px[0]) + 1 * (63488 & Px[1])) / 3 & 63488, Px[3] = (2 * (31 & Px[1]) +  … [truncated]
-                 for (let px = 0; px < 4; px++) {
-                   const bx = xx[Fx + 4 + px];
-                   let zx = (4 * fx + px) * gx + 4 * Zx;
-                   Ux[zx++] = Px[3 & bx], Ux[zx++] = Px[bx >> 2 & 3], Ux[zx++] = Px[bx >> 4 & 3], Ux[zx] = Px[bx >> 6 & 3]
-                 }
+           const RP = JP.createTexture(null, !0, !0, null, 1, null, (PP => {
+             jP(PP)
+           }), PP);
+           AP?.onEffectCreatedObservable.addOnce((GP => {
+             GP.executeWhenCompiled((() => {
+               AP.externalTextureSamplerBinding = !0, AP.onApply = AP => {
+                 AP._bindTexture("textureSampler", RP), AP.setFloat2("scale", 1, JP._features.needsInvertingBitmap && PP instanceof ImageBitmap ? -1 : 1)
+               }, JP.scenes.length && (JP.scenes[0].postProcessManager.directRender([AP], wP, !0, sP, SP), JP.restoreDefaultFramebuffer(), RP.dispose(), URL.revokeObjectURL(fP), gP())
+             }))
+           }))
+         } else {
+           if (JP._uploadImageToTexture(IP, PP, sP, SP), GP) {
+             const RP = lP[SP];
+             RP && JP._uploadImageToTexture(RP._texture, PP, sP, 0)
+           }
+           gP()
+ ... (84 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/670.js` (Changed code · before: `L198-L212` → after: `L190-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-545d1feb143d58271b943b4ecfd6e543b06e3b15f60248ed61ce490a48c25d35R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-545d1feb143d58271b943b4ecfd6e543b06e3b15f60248ed61ce490a48c25d35) · [After (L190-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/670.js#L190-L192) · [Before (L198-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/670.js#L198-L212)

```diff
-         else {
-           xx.width = fx.width, xx.height = fx.height, xx.generateMipMaps = px.fileInfo.images[Px].levels.length > 1;
-           const Zx = cx.GetInternalFormatFromBasisFormat(px.format, gx);
-           xx.format = Zx, lx(xx, gx);
-           const Fx = px.fileInfo.images[Px].levels;
-           for (let px = 0; px < Fx.length; px++) {
-             const Ux = Fx[px];
-             gx._uploadCompressedDataToTextureDirectly(xx, Zx, Ux.width, Ux.height, Ux.transcodedPixels, Px, px)
-           }!gx._features.basisNeedsPOT || Math.log2(xx.width) % 1 === 0 && Math.log2(xx.height) % 1 === 0 || (Ux.c.Warn("Loaded .basis texture width and height are not a power of two. Texture wrapping will be set to Texture.CLAMP_ADDRESSMODE as other modes are not supported with  … [truncated]
-         }
-       }
-     }, cx = {
-       JSModuleURL: zx.JSModuleURL,
-       WasmModuleURL: zx.WasmModuleURL,
-       GetInternalFormatFromBasisFormat: (xx, px) => {
+           DP.push(wP)
+         }
+       if (await Promise.all(DP), JP.length < IP) {
```

#### 6. `bundles/bloxd.io/chunks/js/670.js` (Changed code · before: `L214-L216` → after: `L194-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-545d1feb143d58271b943b4ecfd6e543b06e3b15f60248ed61ce490a48c25d35R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-545d1feb143d58271b943b4ecfd6e543b06e3b15f60248ed61ce490a48c25d35) · [After (L194-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/670.js#L194-L198) · [Before (L214-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/670.js#L214-L216)

```diff
-         switch (xx) {
-           case Zx.cTFETC1:
-             gx = 36196;
+         const AP = Math.pow(2, IP - 1 - JP.length),
+           fP = AP * AP * 4;
+         switch (PP.type) {
+           case 0:
+             RP = new Uint8Array(fP);
```

#### 7. `bundles/bloxd.io/chunks/js/670.js` (Changed code · before: `L218-L219` → after: `L200-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-545d1feb143d58271b943b4ecfd6e543b06e3b15f60248ed61ce490a48c25d35R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-545d1feb143d58271b943b4ecfd6e543b06e3b15f60248ed61ce490a48c25d35) · [After (L200-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/670.js#L200-L201) · [Before (L218-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/670.js#L218-L219)

```diff
-           case Zx.cTFBC1:
-             gx = 33776;
+           case 2:
+             RP = new Uint16Array(fP);
```

#### 8. `bundles/bloxd.io/chunks/js/670.js` (Changed code · before: `L221-L238` → after: `L203-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-545d1feb143d58271b943b4ecfd6e543b06e3b15f60248ed61ce490a48c25d35R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-545d1feb143d58271b943b4ecfd6e543b06e3b15f60248ed61ce490a48c25d35) · [After (L203-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/670.js#L203-L222) · [Before (L221-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/670.js#L221-L238)

```diff
-           case Zx.cTFBC4:
-             gx = 33779;
-             break;
-           case Zx.cTFASTC_4x4:
-             gx = 37808;
-             break;
-           case Zx.cTFETC2:
-             gx = 37496;
-             break;
-           case Zx.cTFBC7:
-             gx = 36492
-         }
-         if (void 0 === gx) throw "The chosen Basis transcoder format is not currently supported";
-         return gx
-       },
-       TranscodeAsync: Nx,
- ... (2 more removed lines; see GitHub link above)
+           case 1:
+             RP = new Float32Array(fP)
+         }
+         for (let sP = JP.length; sP < IP; sP++)
+           for (let JP = 0; JP < 6; JP++) vP._uploadArrayBufferViewToTexture(xP?.texture || PP, RP, JP, sP)
+       }
+       if (xP) {
+         const JP = PP._irradianceTexture;
+         PP._irradianceTexture = null, vP._releaseTexture(PP), xP._swapAndDie(PP), PP._irradianceTexture = JP
+       }
+       pP && pP.dispose(), zP && (PP._lodTextureHigh && PP._lodTextureHigh._texture && (PP._lodTextureHigh._texture.isReady = !0), PP._lodTextureMid && PP._lodTextureMid._texture && (PP._lodTextureMid._texture.isReady = !0), PP._lodTextureLow && PP._lodTextureLow._texture && (PP._ … [truncated]
+     }
+ 
+     function TP(PP, JP) {
+       const RP = (JP = zP(JP)).irradiance;
+       if (!RP) return;
+ ... (4 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/670.js` (Changed code · before: `L245` → after: `L229-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-545d1feb143d58271b943b4ecfd6e543b06e3b15f60248ed61ce490a48c25d35R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-545d1feb143d58271b943b4ecfd6e543b06e3b15f60248ed61ce490a48c25d35) · [After (L229-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/670.js#L229-L372) · [Before (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/670.js#L245)

```diff
-         const bx = px.uN().getCaps(),
+         const sP = yP(PP);
+         if (sP) {
+           JP.width = sP.width, JP.height = sP.width;
+           try {
+             (0, hP.d)(), TP(JP, sP), LP(JP, PP, sP).then((() => {
+               JP.isReady = !0, JP.onLoadedObservable.notifyObservers(JP), JP.onLoadedObservable.clear(), AP && AP()
+             }), (PP => {
+               fP?.("Can not upload environment levels", PP)
+             }))
+           } catch (SP) {
+             fP?.("Can not upload environment file", SP)
+           }
+         } else fP && fP("Can not parse the environment file", null)
+       }
+       loadData() {
+         throw ".env not supported in 2d."
+ ... (128 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/670.js` (Changed code · before: `L247-L253` → after: `L374-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-545d1feb143d58271b943b4ecfd6e543b06e3b15f60248ed61ce490a48c25d35R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-545d1feb143d58271b943b4ecfd6e543b06e3b15f60248ed61ce490a48c25d35) · [After (L374-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/670.js#L374-L409) · [Before (L247-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/670.js#L247-L253)

```diff
-             supportedCompressionFormats: {
-               etc1: !!bx.etc1,
-               s3tc: !!bx.s3tc,
-               pvrtc: !!bx.pvrtc,
-               etc2: !!bx.etc2,
-               astc: !!bx.astc,
-               bc7: !!bx.bptc
+             ...PP,
+             ...fP,
+             size: RP
+           }
+         }
+         const AP = new sP.b;
+         let lP = 0;
+         const wP = 2 / PP.size,
+           IP = wP,
+           gP = .5 * wP,
+           jP = gP - 1;
+         for (let sP = 0; sP < 6; sP++) {
+           const JP = this._FileFaces[sP],
+             RP = PP[JP.name];
+           let vP = jP;
+           const yP = 5 === PP.format ? 4 : 3;
+ ... (20 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/670.js` (Changed code · before: `L255-L279` → after: `L411-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-545d1feb143d58271b943b4ecfd6e543b06e3b15f60248ed61ce490a48c25d35R411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-545d1feb143d58271b943b4ecfd6e543b06e3b15f60248ed61ce490a48c25d35) · [After (L411-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/670.js#L411-L454) · [Before (L255-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/670.js#L255-L279)

```diff
-           };
-         Nx(xx, Fx).then((xx => {
-           const gx = xx.fileInfo.images[0].levels.length > 1 && px.generateMipMaps;
-           Ix(px, xx), px.uN()._setCubeMapTextureParams(px, gx), px.isReady = !0, px.onLoadedObservable.notifyObservers(px), px.onLoadedObservable.clear(), Zx && Zx()
-         })).catch((xx => {
-           Px.e.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), px.isReady = !0, Ux && Ux(xx)
-         }))
-       }
-       loadData(xx, px, gx) {
-         const Zx = px.uN().getCaps(),
-           Ux = {
-             supportedCompressionFormats: {
-               etc1: !!Zx.etc1,
-               s3tc: !!Zx.s3tc,
-               pvrtc: !!Zx.pvrtc,
-               etc2: !!Zx.etc2,
- ... (9 more removed lines; see GitHub link above)
+             vP += IP
+           }
+         }
+         const vP = 6 * (4 * Math.PI) / 6 / lP;
+         return AP.scaleInPlace(vP), AP.convertIncidentRadianceToIrradiance(), AP.convertIrradianceToLambertianRadiance(), sP.f.FromHarmonics(AP)
+       }
+     }
+     wP._FileFaces = [new lP("right", new AP.s(1, 0, 0), new AP.s(0, 0, -1), new AP.s(0, -1, 0)), new lP("left", new AP.s(-1, 0, 0), new AP.s(0, 0, 1), new AP.s(0, -1, 0)), new lP("up", new AP.s(0, 1, 0), new AP.s(1, 0, 0), new AP.s(0, 0, 1)), new lP("down", new AP.s(0, -1, 0), ne … [truncated]
+   },
+   57856: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => sP
+     });
+     var AP = RP(57846),
+       fP = RP(57865);
+     class sP {
+ ... (28 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/670.js` (Changed code · before: `L281-L283` → after: `L456-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-545d1feb143d58271b943b4ecfd6e543b06e3b15f60248ed61ce490a48c25d35R456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-545d1feb143d58271b943b4ecfd6e543b06e3b15f60248ed61ce490a48c25d35) · [After (L456-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/670.js#L456-L461) · [Before (L281-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/670.js#L281-L283)

```diff
-         })).catch((xx => {
-           Px.e.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), Px.e.Warn(`Failed to transcode Basis file: ${xx}`), gx(0, 0, !1, !1, (() => {}), !0)
-         }))
+         };
+         GP && (SP ? lP() : PP.onLoadObservable.addOnce(lP))
+       }
+       static async EncodeTextureToRGBD(PP, JP) {
+         let AP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         return JP.Ky().isWebGPU ? await RP.e(705).then((() => RP(68389))) : await RP.e(687).then((() => RP(68383))), await (0, fP.d)("rgbdEncode", PP, JP, AP, 1, 5)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/671.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/671.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0)

#### 1. `bundles/bloxd.io/chunks/js/671.js` (Changed code · before: `L4-L936` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/671.js#L4) · [Before (L4-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/671.js#L4-L936)

```diff
-   57253: (xx, px, gx) => {
-     gx.d(px, {
-       d: () => cx
-     });
-     var Zx = gx(40693),
-       Px = gx(40666),
-       Ux = gx(44572),
-       bx = gx(44261),
-       Fx = gx(44051),
-       fx = gx(42401),
-       zx = gx(44252),
-       kx = gx(44271),
-       sx = gx(40677),
-       ax = gx(44018),
-       wx = gx(44223),
-       Nx = gx(44308);
- ... (917 more removed lines; see GitHub link above)
+   57823: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/671.js` (Changed code · before: `L938-L944` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/671.js#L6) · [Before (L938-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/671.js#L938-L944)

```diff
-       Dispose: () => vx,
-       DumpData: () => cx,
-       DumpDataAsync: () => Ix,
-       DumpFramebuffer: () => lx,
-       DumpTools: () => dx,
-       EncodeImageAsync: () => Nx,
-       RegisterDumpTools: () => qx
+       _IESTextureLoader: () => GP
```

#### 3. `bundles/bloxd.io/chunks/js/671.js` (Changed code · before: `L946-L1057` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/671.js#L8) · [Before (L946-L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/671.js#L946-L1057)

```diff
-     var Zx = gx(44117),
-       Px = gx(57230),
-       Ux = gx(44214),
-       bx = gx(40700),
-       Fx = gx(40687),
-       fx = gx(42401),
-       zx = gx(44177),
-       kx = gx(44122);
-     let sx = null;
-     async function ax() {
-       return sx || (sx = async function() {
-         const xx = Fx.b.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
-         xx instanceof OffscreenCanvas && fx.c.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
-         const {
-           ThinEngine: px
-         } = await Promise.resolve().then((() => gx(43970)));
- ... (96 more removed lines; see GitHub link above)
+     var AP = RP(41003);
```

#### 4. `bundles/bloxd.io/chunks/js/671.js` (Changed code · before: `L1059-L1063` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0) · [After (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/671.js#L10-L11) · [Before (L1059-L1063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/671.js#L1059-L1063)

```diff
-     function cx(xx, px, gx, Zx) {
-       let Px = arguments.length > 5 ? arguments[5] : void 0;
-       void 0 !== Px || Zx || (Px = ""), Ix(xx, px, gx, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", Px, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.len … [truncated]
-         Zx && Zx(xx)
-       }))
+     function fP(PP) {
+       return PP.split(" ").filter((PP => "" !== PP)).map((PP => parseFloat(PP)))
```

#### 5. `bundles/bloxd.io/chunks/js/671.js` (Changed code · before: `L1066-L1069` → after: `L14-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0) · [After (L14-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/671.js#L14-L18) · [Before (L1066-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/671.js#L1066-L1069)

```diff
-     function vx() {
-       sx && (sx?.then((xx => {
-         xx.canvas instanceof HTMLCanvasElement && xx.canvas.remove(), xx.dumpEngine && (xx.dumpEngine.engine.dispose(), xx.dumpEngine.renderer.dispose(), xx.dumpEngine.wrapper.dispose())
-       })), sx = null)
+     function sP(PP, JP, RP) {
+       for (; RP.length !== JP;) {
+         const JP = fP(PP.lines[PP.index++]);
+         RP.push(...JP)
+       }
```

#### 6. `bundles/bloxd.io/chunks/js/671.js` (Changed code · before: `L1079-L1082` → after: `L21-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0) · [After (L21-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/671.js#L21-L44) · [Before (L1079-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/671.js#L1079-L1082)

```diff
-     function qx() {
-       if (Yx) return;
-       Yx = !0;
-       Ux.e.DumpData = cx, Ux.e.DumpDataAsync = Ix, Ux.e.DumpFramebuffer = lx
+     function SP(PP, JP, RP) {
+       let fP = 0,
+         sP = 0,
+         SP = 0,
+         GP = 0,
+         lP = 0,
+         wP = 0;
+       for (let AP = 0; AP < PP.numberOfHorizontalAngles - 1; AP++)
+         if (RP < PP.horizontalAngles[AP + 1] || AP === PP.numberOfHorizontalAngles - 2) {
+           sP = AP, SP = PP.horizontalAngles[AP], GP = PP.horizontalAngles[AP + 1];
+           break
+         } for (let AP = 0; AP < PP.numberOfVerticalAngles - 1; AP++)
+         if (JP < PP.verticalAngles[AP + 1] || AP === PP.numberOfVerticalAngles - 2) {
+           fP = AP, lP = PP.verticalAngles[AP], wP = PP.verticalAngles[AP + 1];
+           break
+         } const IP = GP - SP,
+ ... (8 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/671.js` (Changed code · before: `L1084-L1117` → after: `L46-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0) · [After (L46-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/671.js#L46-L48) · [Before (L1084-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/671.js#L1084-L1117)

```diff
-   },
-   57245: (xx, px, gx) => {
-     gx.d(px, {
-       e: () => wx,
-       i: () => Nx,
-       k: () => lx
-     });
-     var Zx = gx(44572),
-       Px = gx(57253),
-       Ux = gx(44117),
-       bx = gx(57221),
-       Fx = gx(44143),
-       fx = gx(57256),
-       zx = gx(44122);
-     class kx extends bx.e {
-       getClassName() {
- ... (18 more removed lines; see GitHub link above)
+     class GP {
+       constructor() {
+         this.supportCascades = !1
```

#### 8. `bundles/bloxd.io/chunks/js/671.js` (Changed code · before: `L1119-L1120` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/671.js#L50-L51) · [Before (L1119-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/671.js#L1119-L1120)

```diff
-       static _Parse(xx, px, gx, Zx) {
-         return Fx.e.Parse((() => new kx(xx.name, xx.options, px, xx.renderTargetSamplingMode, xx._engine, xx.reusable)), xx, gx, Zx)
+       loadCubeData() {
+         throw ".ies not supported in Cube."
```

#### 9. `bundles/bloxd.io/chunks/js/671.js` (Changed code · before: `L1122-L1137` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0) · [After (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/671.js#L53-L54) · [Before (L1122-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/671.js#L1122-L1137)

```diff
-     }(() => {
-       var xx;
-       let px, gx = bx.e,
-         Zx = [];
-       xx = class extends gx {
-         get face() {
-           return this._effectWrapper.face
-         }
-         set face(xx) {
-           this._effectWrapper.face = xx
-         }
-         getClassName() {
-           return "PassCubePostProcess"
-         }
-         constructor(xx, px) {
-           let gx = arguments.length > 4 ? arguments[4] : void 0;
+       loadData(PP, JP, RP) {
+         const AP = function(PP) {
```

#### 10. `bundles/bloxd.io/chunks/js/671.js` (Changed code · before: `L1139-L1382` → after: `L56-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0) · [After (L56-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/671.js#L56-L65) · [Before (L1139-L1382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/671.js#L1139-L1382)

```diff
-             size: "number" === typeof px ? px : void 0,
-             camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-             samplingMode: arguments.length > 3 ? arguments[3] : void 0,
-             engine: gx,
-             reusable: arguments.length > 5 ? arguments[5] : void 0,
-             textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
-             blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
-             ...px
-           };
-           super(xx, fx.f.FragmentUrl, {
-             effectWrapper: "number" !== typeof px && px.effectWrapper ? void 0 : new fx.c(xx, gx, Px),
-             ...Px
-           }), (0, Ux.l)(this, Zx)
-         }
-         static _Parse(px, gx, Zx, Px) {
-           return Fx.e.Parse((() => new xx(px.name, px.options, gx, px.renderTargetSamplingMode, px._engine, px.reusable)), px, Zx, Px)
- ... (228 more removed lines; see GitHub link above)
+               lines: new TextDecoder("utf-8").decode(PP).split("\n"),
+               index: 0
+             },
+             RP = {
+               version: JP.lines[0],
+               candelaValues: [],
+               horizontalAngles: [],
+               verticalAngles: [],
+               numberOfHorizontalAngles: 0,
+               numberOfVerticalAngles: 0
```

#### 11. `bundles/bloxd.io/chunks/js/671.js` (Changed code · before: `L1384-L2017` → after: `L67-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0) · [After (L67-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/671.js#L67-L99) · [Before (L1384-L2017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/671.js#L1384-L2017)

```diff
-             const px = fx.renderTarget;
-             px && (bx.postProcessManager.directRender([zx], px), Fx.unBindFramebuffer(px), fx.disposeFramebufferObjects(), zx.dispose(), fx.getInternalTexture().isReady = !0)
-           }))
-         })), fx
-       },
-       ApplyPostProcess: wx,
-       ToHalfFloat: ax.g,
-       FromHalfFloat: ax.e,
-       GetTextureDataAsync: Nx
-     }
-   },
-   57221: (xx, px, gx) => {
-     gx.d(px, {
-       e: () => Nx
-     });
-     var Zx = gx(44117),
- ... (618 more removed lines; see GitHub link above)
+           for (JP.index = 1; JP.lines.length > 0 && !JP.lines[JP.index].includes("TILT=");) JP.index++;
+           JP.lines[JP.index].includes("INCLUDE"), JP.index++;
+           const AP = fP(JP.lines[JP.index++]);
+           RP.numberOfLights = AP[0], RP.lumensPerLamp = AP[1], RP.numberOfVerticalAngles = AP[3], RP.numberOfHorizontalAngles = AP[4], RP.photometricType = AP[5], RP.unitsType = AP[6], RP.width = AP[7], RP.length = AP[8], RP.height = AP[9], JP.index++;
+           for (let fP = 0; fP < RP.numberOfHorizontalAngles; fP++) RP.candelaValues[fP] = [];
+           sP(JP, RP.numberOfVerticalAngles, RP.verticalAngles), sP(JP, RP.numberOfHorizontalAngles, RP.horizontalAngles);
+           for (let fP = 0; fP < RP.numberOfHorizontalAngles; fP++) sP(JP, RP.numberOfVerticalAngles, RP.candelaValues[fP]);
+           let GP = -1;
+           for (let fP = 0; fP < RP.numberOfHorizontalAngles; fP++)
+             for (let PP = 0; PP < RP.numberOfVerticalAngles; PP++) GP = Math.max(GP, RP.candelaValues[fP][PP]);
+           if (GP > 0)
+             for (let fP = 0; fP < RP.numberOfHorizontalAngles; fP++)
+               for (let PP = 0; PP < RP.numberOfVerticalAngles; PP++) RP.candelaValues[fP][PP] /= GP;
+           const lP = 180,
+             wP = 360,
+             IP = new Float32Array(64800),
+ ... (17 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/672.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/672.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9)

#### 1. `bundles/bloxd.io/chunks/js/672.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/672.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/672.js#L4)

```diff
-   57273: (xx, px, gx) => {
+   57836: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/672.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/672.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/672.js#L6)

```diff
-       _HDRTextureLoader: () => kx
+       _BasisTextureLoader: () => LP
```

#### 3. `bundles/bloxd.io/chunks/js/672.js` (Changed code · before: `L8-L44` → after: `L8-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9) · [After (L8-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/672.js#L8-L34) · [Before (L8-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/672.js#L8-L44)

```diff
-     var Zx = gx(40666);
-     class Px {
-       static ConvertPanoramaToCubemap(xx, px, gx, Zx) {
-         let Px, Ux = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           bx = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
-         if (!xx) throw "ConvertPanoramaToCubemap: input cannot be null";
-         if (xx.length != px * gx * 3) {
-           if (xx.length != px * gx * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
-           Px = 4
-         } else Px = 3;
-         return {
-           front: this.CreateCubemapTexture(Zx, this.FACE_FRONT, xx, px, gx, Ux, bx, Px),
-           back: this.CreateCubemapTexture(Zx, this.FACE_BACK, xx, px, gx, Ux, bx, Px),
-           left: this.CreateCubemapTexture(Zx, this.FACE_LEFT, xx, px, gx, Ux, bx, Px),
-           right: this.CreateCubemapTexture(Zx, this.FACE_RIGHT, xx, px, gx, Ux, bx, Px),
-           up: this.CreateCubemapTexture(Zx, this.FACE_UP, xx, px, gx, Ux, bx, Px),
- ... (21 more removed lines; see GitHub link above)
+     var AP, fP = RP(44651),
+       sP = RP(42702),
+       SP = RP(45023),
+       GP = RP(44389);
+ 
+     function lP() {
+       const PP = 0,
+         JP = 1,
+         RP = 2,
+         AP = 3,
+         fP = 6,
+         sP = 8,
+         SP = 9,
+         GP = 10,
+         lP = 14;
+       let wP = null;
+ ... (11 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/672.js` (Changed code · before: `L47-L52` → after: `L37-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9) · [After (L37-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/672.js#L37-L58) · [Before (L47-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/672.js#L47-L52)

```diff
-                 const kx = fx.subtract(Ux).scale(Ix).add(Ux);
-                 kx.normalize();
-                 const sx = this.CalcProjectionSpherical(kx, gx, Zx, Px, Fx, bx);
-                 zx[cx * xx * 3 + 3 * px + 0] += sx.r * ax, zx[cx * xx * 3 + 3 * px + 1] += sx.g * ax, zx[cx * xx * 3 + 3 * px + 2] += sx.b * ax, Ux = Ux.add(wx), fx = fx.add(Nx)
-               }
-             Ix += lx * sx
+                 const GP = JP + 8 * (lP * SP + AP);
+                 fP[0] = PP[GP] | PP[GP + 1] << 8, fP[1] = PP[GP + 2] | PP[GP + 3] << 8, fP[2] = (2 * (31 & fP[0]) + 1 * (31 & fP[1])) / 3 | (2 * (2016 & fP[0]) + 1 * (2016 & fP[1])) / 3 & 2016 | (2 * (63488 & fP[0]) + 1 * (63488 & fP[1])) / 3 & 63488, fP[3] = (2 * (31 & fP[1]) +  … [truncated]
+                 for (let JP = 0; JP < 4; JP++) {
+                   const SP = PP[GP + 4 + JP];
+                   let wP = (4 * lP + JP) * RP + 4 * AP;
+                   sP[wP++] = fP[3 & SP], sP[wP++] = fP[SP >> 2 & 3], sP[wP++] = fP[SP >> 4 & 3], sP[wP] = fP[SP >> 6 & 3]
+                 }
+               }
+             return sP
+           }(SP, 0, PP.getImageWidth(JP, RP) + 3 & -4, PP.getImageHeight(JP, RP) + 3 & -4)
+         }
+         return SP
+       }
+       onmessage = gP => {
+         if ("init" === gP.data.action) {
+           if (gP.data.url) try {
+ ... (6 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/672.js` (Changed code · before: `L55-L152` → after: `L235-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9) · [After (L235-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/672.js#L235-L238) · [Before (L55-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/672.js#L55-L152)

```diff
-       }
-       static CalcProjectionSpherical(xx, px, gx, Zx, Px, Ux) {
-         let bx = Math.atan2(xx.z, xx.x);
-         const Fx = Math.acos(xx.y);
-         for (; bx < -Math.PI;) bx += 2 * Math.PI;
-         for (; bx > Math.PI;) bx -= 2 * Math.PI;
-         let fx = bx / Math.PI;
-         const zx = Fx / Math.PI;
-         fx = .5 * fx + .5;
-         let kx = Math.round(fx * gx);
-         kx < 0 ? kx = 0 : kx >= gx && (kx = gx - 1);
-         let sx = Math.round(zx * Zx);
-         sx < 0 ? sx = 0 : sx >= Zx && (sx = Zx - 1);
-         const ax = Ux ? Zx - sx - 1 : sx;
-         return {
-           r: px[ax * gx * Px + kx * Px + 0],
- ... (82 more removed lines; see GitHub link above)
+       },
+       TranscodeAsync: yP,
+       LoadTextureFromTranscodeResult: pP
+     };
```

#### 6. `bundles/bloxd.io/chunks/js/672.js` (Changed code · before: `L157-L158` → after: `L243-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9) · [After (L243-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/672.js#L243-L261) · [Before (L157-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/672.js#L157-L158)

```diff
-       loadCubeData() {
-         throw ".hdr not supported in Cube."
+       loadCubeData(PP, JP, RP, AP, sP) {
+         if (Array.isArray(PP)) return;
+         const SP = JP.Ky().getCaps(),
+           GP = {
+             supportedCompressionFormats: {
+               etc1: !!SP.etc1,
+               s3tc: !!SP.s3tc,
+               pvrtc: !!SP.pvrtc,
+               etc2: !!SP.etc2,
+               astc: !!SP.astc,
+               bc7: !!SP.bptc
+             }
+           };
+         yP(PP, GP).then((PP => {
+           const RP = PP.fileInfo.images[0].levels.length > 1 && JP.generateMipMaps;
+           pP(JP, PP), JP.Ky()._setCubeMapTextureParams(JP, RP), JP.isReady = !0, JP.onLoadedObservable.notifyObservers(JP), JP.onLoadedObservable.clear(), AP && AP()
+ ... (3 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/672.js` (Changed code · before: `L161-L169` → after: `L264-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9) · [After (L264-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/672.js#L264-L282) · [Before (L161-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/672.js#L161-L169)

```diff
-         const Zx = new Uint8Array(xx.buffer, xx.byteOffset, xx.byteLength),
-           Px = Fx(Zx),
-           Ux = fx(Zx, Px),
-           bx = Px.width * Px.height,
-           zx = new Float32Array(4 * bx);
-         for (let Fx = 0; Fx < bx; Fx += 1) zx[4 * Fx] = Ux[3 * Fx], zx[4 * Fx + 1] = Ux[3 * Fx + 1], zx[4 * Fx + 2] = Ux[3 * Fx + 2], zx[4 * Fx + 3] = 1;
-         gx(Px.width, Px.height, px.generateMipMaps, !1, (() => {
-           const xx = px.uN();
-           px.type = 1, px.format = 5, px._gammaSpace = !1, xx._uploadDataToTextureDirectly(px, zx)
+         const AP = JP.Ky().getCaps(),
+           sP = {
+             supportedCompressionFormats: {
+               etc1: !!AP.etc1,
+               s3tc: !!AP.s3tc,
+               pvrtc: !!AP.pvrtc,
+               etc2: !!AP.etc2,
+               astc: !!AP.astc,
+               bc7: !!AP.bptc
+             }
+           };
+         yP(PP, sP).then((PP => {
+           const AP = PP.fileInfo.images[0].levels[0],
+             fP = PP.fileInfo.images[0].levels.length > 1 && JP.generateMipMaps;
+           RP(AP.width, AP.height, fP, -1 !== PP.format, (() => {
+             pP(JP, PP)
+ ... (3 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/673.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/673.js` (29 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470)

#### 1. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/673.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/673.js#L4-L6)

```diff
-   57278: (xx, px, gx) => {
-     gx.r(px), gx.d(px, {
-       _KTXTextureLoader: () => Nx
+   57872: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => xP
```

#### 2. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L8` → after: `L8-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L8-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/673.js#L8-L19) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/673.js#L8)

```diff
-     var Zx = gx(42401);
+     var AP = RP(40997),
+       fP = RP(40968),
+       sP = RP(45023),
+       SP = RP(44688),
+       GP = RP(44483),
+       lP = RP(42702),
+       wP = RP(44672),
+       IP = RP(44697),
+       gP = RP(40981),
+       jP = RP(44446),
+       vP = RP(44662),
+       yP = RP(44748);
```

#### 3. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L10-L23` → after: `L21-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L21-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/673.js#L21-L50) · [Before (L10-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/673.js#L10-L23)

```diff
-       constructor(xx, px) {
-         if (this.data = xx, this.isInvalid = !1, !Px.IsValid(xx)) return this.isInvalid = !0, void Zx.c.Error("texture missing KTX identifier");
-         const gx = Uint32Array.BYTES_PER_ELEMENT,
-           Ux = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * gx),
-           bx = 67305985 === Ux.getUint32(0, !0);
-         return this.glType = Ux.getUint32(1 * gx, bx), this.glTypeSize = Ux.getUint32(2 * gx, bx), this.glFormat = Ux.getUint32(3 * gx, bx), this.glInternalFormat = Ux.getUint32(4 * gx, bx), this.glBaseInternalFormat = Ux.getUint32(5 * gx, bx), this.pixelWidth = Ux.getUint32(6 *  … [truncated]
-       }
-       uploadLevels(xx, px) {
-         switch (this.loadType) {
-           case Px.COMPRESSED_2D:
-             this._upload2DCompressedLevels(xx, px);
-           case Px.TEX_2D:
-           case Px.COMPRESSED_3D:
-           case Px.TEX_3D:
+       get renderList() {
+         return this._renderList
+       }
+       set renderList(PP) {
+         this._renderList !== PP && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), PP && (this._unObserveRenderList = (0, gP.g)(PP, this._renderListHasChanged)), this._renderList = PP)
+       }
+       get disableImageProcessing() {
+         return this._disableImageProcessing
+       }
+       set disableImageProcessing(PP) {
+         PP !== this._disableImageProcessing && (this._disableImageProcessing = PP, this._scene.markAllMaterialsAsDirty(64))
+       }
+       get disableDepthPrePass() {
+         return this._disableDepthPrePass
+       }
+       set disableDepthPrePass(PP) {
+ ... (14 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L26-L36` → after: `L53-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L53-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/673.js#L53-L68) · [Before (L26-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/673.js#L26-L36)

```diff
-       _upload2DCompressedLevels(xx, px) {
-         let gx = Px.HEADER_LEN + this.bytesOfKeyValueData,
-           Zx = this.pixelWidth,
-           Ux = this.pixelHeight;
-         const bx = px ? this.numberOfMipmapLevels : 1;
-         for (let Px = 0; Px < bx; Px++) {
-           const px = new Int32Array(this.data.buffer, this.data.byteOffset + gx, 1)[0];
-           gx += 4;
-           for (let bx = 0; bx < this.numberOfFaces; bx++) {
-             const Fx = new Uint8Array(this.data.buffer, this.data.byteOffset + gx, px);
-             xx.uN()._uploadCompressedDataToTextureDirectly(xx, xx.format, Zx, Ux, Fx, bx, Px), gx += px, gx += 3 - (px + 3) % 4
+       get renderPassIds() {
+         return this._renderPassIds
+       }
+       get currentRefreshId() {
+         return this._currentRefreshId
+       }
+       getActiveMeshes() {
+         return this._activeMeshes
+       }
+       setMaterialForRendering(PP, JP) {
+         let RP;
+         RP = Array.isArray(PP) ? PP : [PP];
+         for (let AP = 0; AP < RP.length; ++AP)
+           for (let PP = 0; PP < this.options.numPasses; ++PP) {
+             let fP = RP[AP];
+             RP[AP].jU && (fP = RP[AP].uIP), fP.setMaterialForRenderPass(this._renderPassIds[PP], void 0 !== JP ? Array.isArray(JP) ? JP[PP] : JP : void 0)
```

#### 5. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L41-L46` → after: `L71-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L71-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/673.js#L71-L78) · [Before (L41-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/673.js#L41-L46)

```diff
-       static IsValid(xx) {
-         if (xx.byteLength >= 12) {
-           const px = new Uint8Array(xx.buffer, xx.byteOffset, 12);
-           if (171 === px[0] && 75 === px[1] && 84 === px[2] && 88 === px[3] && 32 === px[4] && 49 === px[5] && 49 === px[6] && 187 === px[7] && 13 === px[8] && 10 === px[9] && 26 === px[10] && 10 === px[11]) return !0
-         }
-         return !1
+       _freezeActiveMeshes(PP) {
+         this._freezeActiveMeshesCancel = (0, jP.d)((() => this._checkReadiness()), (() => {
+           if (this._freezeActiveMeshesCancel = null, PP)
+             for (let PP = 0; PP < this._activeMeshes.length; PP++) this._activeMeshes.data[PP]._freeze();
+           this._prepareRenderingManager(0, !0), this._isFrozen = !0
+         }), ((PP, JP) => {
+           this._freezeActiveMeshesCancel = null, JP ? (lP.e.Error("ObjectRenderer: Timeout while waiting for the renderer to be ready."), PP && lP.e.Error(PP)) : (lP.e.Error("ObjectRenderer: An unexpected error occurred while waiting for the renderer to be ready."), PP && (lP.e.E … [truncated]
+         }))
```

#### 6. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L48-L70` → after: `L80-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L80-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/673.js#L80-L149) · [Before (L48-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/673.js#L48-L70)

```diff
-     }
-     Px.HEADER_LEN = 64, Px.COMPRESSED_2D = 0, Px.COMPRESSED_3D = 1, Px.TEX_2D = 2, Px.TEX_3D = 3;
-     var Ux, bx, Fx, fx = gx(57285),
-       zx = gx(44214);
- 
-     function kx(xx, px) {
-       const gx = px?.jsDecoderModule || KTX2DECODER;
-       xx && (xx.wasmBaseUrl && (gx.Transcoder.WasmBaseUrl = xx.wasmBaseUrl), xx.wasmUASTCToASTC && (gx.LiteTranscoder_UASTC_ASTC.WasmModuleURL = xx.wasmUASTCToASTC), xx.wasmUASTCToBC7 && (gx.LiteTranscoder_UASTC_BC7.WasmModuleURL = xx.wasmUASTCToBC7), xx.wasmUASTCToRGBA_UNORM &&  … [truncated]
-     }
- 
-     function sx(xx) {
-       let px;
-       "undefined" === typeof xx && "undefined" !== typeof KTX2DECODER && (xx = KTX2DECODER), onmessage = gx => {
-         if (gx.data) switch (gx.data.action) {
-           case "init": {
-             const Zx = gx.data.urls;
- ... (7 more removed lines; see GitHub link above)
+       _unfreezeActiveMeshes() {
+         this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null;
+         for (let PP = 0; PP < this._activeMeshes.length; PP++) this._activeMeshes.data[PP]._unFreeze();
+         this._isFrozen = !1
+       }
+       constructor(PP, JP, RP) {
+         this._unObserveRenderList = null, this._renderListHasChanged = (PP, JP) => {
+           const RP = this._renderList ? this._renderList.length : 0;
+           if (0 === JP && RP > 0 || 0 === RP)
+             for (const AP of this._scene.meshes) AP._markSubMeshesAsLightDirty()
+         }, this.particleSystemList = null, this.spriteManagerList = null, this.getCustomRenderList = null, this.renderMeshes = !0, this.renderDepthOnlyMeshes = !0, this.renderOpaqueMeshes = !0, this.renderAlphaTestMeshes = !0, this.renderTransparentMeshes = !0, this.renderParticl … [truncated]
+           numPasses: 1,
+           doNotChangeAspectRatio: !0,
+           enableClusteredLights: !1,
+           ...RP
+         }, this._createRenderPassId(), this.renderPassId = this._renderPassIds[0], this._renderingManager = new IP.d(JP), this._renderingManager._useSceneAutoClearSetup = !0, this.options.enableClusteredLights && this.onInitRenderingObservable.add((() => {
+ ... (54 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L72-L93` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/673.js#L151) · [Before (L72-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/673.js#L72-L93)

```diff
-           case "setDefaultDecoderOptions":
-             xx.KTX2Decoder.DefaultDecoderOptions = gx.data.options;
-             break;
-           case "decode":
-             px.decode(gx.data.data, gx.data.caps, gx.data.options).then((xx => {
-               const px = [];
-               for (let gx = 0; gx < xx.mipmaps.length; ++gx) {
-                 const Zx = xx.mipmaps[gx];
-                 Zx && Zx.data && px.push(Zx.data.buffer)
-               }
-               postMessage({
-                 action: "decoded",
-                 success: !0,
-                 decodedData: xx
-               }, px)
-             })).catch((xx => {
- ... (6 more removed lines; see GitHub link above)
+           this._waitingRenderList = void 0
```

#### 8. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L96-L107` → after: `L163-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L163-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/673.js#L163-L165) · [Before (L96-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/673.js#L96-L107)

```diff
-     }! function(xx) {
-       xx[xx.ETC1S = 0] = "ETC1S", xx[xx.UASTC4x4 = 1] = "UASTC4x4", xx[xx.RGBA32 = 2] = "RGBA32"
-     }(Ux || (Ux = {})),
-     function(xx) {
-       xx[xx.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", xx[xx.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", xx[xx.BC7_RGBA = 1] = "BC7_RGBA", xx[xx.BC3_RGBA = 2] = "BC3_RGBA", xx[xx.BC1_RGB = 3] = "BC1_RGB", xx[xx.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", xx[xx.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB",  … [truncated]
-     }(bx || (bx = {})),
-     function(xx) {
-       xx[xx.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", xx[xx.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", xx[xx.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", xx[xx.COMPRESSED_RGBA_S3TC_DXT5_EXT  … [truncated]
-     }(Fx || (Fx = {}));
-     class ax {
-       static GetDefaultNumWorkers() {
-         return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
+       initRender(PP, JP) {
+         const RP = this.activeCamera ?? this._scene.activeCamera;
+         this._currentSceneCamera = this._scene.activeCamera, this._useUBO && (this._currentSceneUBO = this._scene.getSceneUniformBuffer(), this._currentSceneUBO.unbindEffect(), this._scene.setSceneUniformBuffer(this._getSceneUBO())), this.onInitRenderingObservable.notifyObservers … [truncated]
```

#### 9. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L109-L144` → after: `L167-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L167-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/673.js#L167-L169) · [Before (L109-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/673.js#L109-L144)

```diff
-       static _Initialize(xx) {
-         if (ax._WorkerPoolPromise || ax._DecoderModulePromise) return;
-         const px = {
-           wasmBaseUrl: zx.e.ScriptBaseUrl,
-           jsDecoderModule: zx.e.GetBabylonScriptURL(this.URLConfig.jsDecoderModule, !0),
-           wasmUASTCToASTC: zx.e.GetBabylonScriptURL(this.URLConfig.wasmUASTCToASTC, !0),
-           wasmUASTCToBC7: zx.e.GetBabylonScriptURL(this.URLConfig.wasmUASTCToBC7, !0),
-           wasmUASTCToRGBA_UNORM: zx.e.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_UNORM, !0),
-           wasmUASTCToRGBA_SRGB: zx.e.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_SRGB, !0),
-           wasmUASTCToR8_UNORM: zx.e.GetBabylonScriptURL(this.URLConfig.wasmUASTCToR8_UNORM, !0),
-           wasmUASTCToRG8_UNORM: zx.e.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRG8_UNORM, !0),
-           jsMSCTranscoder: zx.e.GetBabylonScriptURL(this.URLConfig.jsMSCTranscoder, !0),
-           wasmMSCTranscoder: zx.e.GetBabylonScriptURL(this.URLConfig.wasmMSCTranscoder, !0),
-           wasmZSTDDecoder: zx.e.GetBabylonScriptURL(this.URLConfig.wasmZSTDDecoder, !0)
-         };
-         xx && "function" === typeof Worker && "undefined" !== typeof URL ? ax._WorkerPoolPromise = new Promise((gx => {
- ... (20 more removed lines; see GitHub link above)
+       finishRender() {
+         const PP = this._scene;
+         this._useUBO && this._scene.setSceneUniformBuffer(this._currentSceneUBO), this._disableImageProcessing && (PP.imageProcessingConfiguration._applyByPostProcess = this._currentApplyByPostProcessSetting), PP._activeCamera = this._currentSceneCamera, this._currentSceneCamera  … [truncated]
```

#### 10. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L146-L150` → after: `L171-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L171-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/673.js#L171-L176) · [Before (L146-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/673.js#L146-L150)

```diff
-       constructor(xx) {
-         let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ax.DefaultNumWorkers;
-         this._engine = xx;
-         const gx = "object" === typeof px && px.workerPool || ax.WorkerPool;
-         if (gx) ax._WorkerPoolPromise = Promise.resolve(gx);
+       render() {
+         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         const RP = this._engine.currentRenderPassId;
+         this._engine.currentRenderPassId = this._renderPassIds[PP], this.onBeforeRenderObservable.notifyObservers(PP);
+         if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this.onFastPathRenderObservable.notifyObservers(PP);
```

#### 11. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L152-L154` → after: `L178-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L178-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/673.js#L178-L181) · [Before (L152-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/673.js#L152-L154)

```diff
-           "object" === typeof px ? ax._KTX2DecoderModule = px?.binariesAndModulesContainer?.jsDecoderModule : "undefined" !== typeof KTX2DECODER && (ax._KTX2DecoderModule = KTX2DECODER);
-           const xx = "number" === typeof px ? px : px.numWorkers ?? ax.DefaultNumWorkers;
-           ax._Initialize(xx)
+           const JP = this._prepareRenderingManager(PP),
+             RP = this._scene.getOutlineRenderer?.(),
+             AP = RP?.enabled;
+           RP && (RP.enabled = this.enableOutlineRendering), this.onBeforeRenderingManagerRenderObservable.notifyObservers(PP), this._renderingManager.render(this.customRenderFunction, JP, this.renderParticles, this.renderSprites, this.renderDepthOnlyMeshes, this.renderOpaqueMeshe … [truncated]
```

#### 12. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L157-L207` → after: `L185-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L185-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/673.js#L185-L227) · [Before (L157-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/673.js#L157-L207)

```diff
-       async _uploadAsync(xx, px, gx) {
-         const Zx = await this._decodeAsync(xx, gx);
-         this._createTexture(Zx, px, gx)
-       }
-       async _decodeAsync(xx, px) {
-         const gx = this._engine.getCaps(),
-           Zx = {
-             astc: !!gx.astc,
-             bptc: !!gx.bptc,
-             s3tc: !!gx.s3tc,
-             pvrtc: !!gx.pvrtc,
-             etc2: !!gx.etc2,
-             etc1: !!gx.etc1
-           };
-         if (ax._WorkerPoolPromise) {
-           const gx = await ax._WorkerPoolPromise;
- ... (35 more removed lines; see GitHub link above)
+       _checkReadiness() {
+         const PP = this._scene,
+           JP = this._engine.currentRenderPassId;
+         let RP = !0;
+         PP.getViewMatrix() || PP.updateTransformMatrix();
+         const AP = this.options.numPasses;
+         for (let fP = 0; fP < AP && RP; fP++) {
+           const JP = this.renderList ? this.renderList : PP.frameGraph ? PP.meshes : PP.getActiveMeshes().data,
+             sP = this.renderList || PP.frameGraph ? JP.length : PP.getActiveMeshes().length;
+           this._engine.currentRenderPassId = this._renderPassIds[fP], this.onBeforeRenderObservable.notifyObservers(fP);
+           let SP = null,
+             GP = sP;
+           this.getCustomRenderList && (SP = this.getCustomRenderList(fP, JP, sP), SP && (GP = SP.length)), SP || (SP = JP), this.options.doNotChangeAspectRatio || PP.updateTransformMatrix(!0);
+           for (let PP = 0; PP < GP && RP; ++PP) {
+             const JP = SP[PP];
+             if (!JP.isEnabled() || JP.isBlocked || !JP.isVisible || !JP.wW) continue;
+ ... (27 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L209` → after: `L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/673.js#L229) · [Before (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/673.js#L209)

```diff
-         throw new Error("KTX2 decoder module is not available")
+         return this._engine.currentRenderPassId = JP, RP
```

#### 14. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L211-L226` → after: `L231-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L231-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/673.js#L231-L288) · [Before (L211-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/673.js#L211-L226)

```diff
-       _createTexture(xx, px, gx) {
-         if ((xx.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
-         this._engine._bindTextureDirectly(3553, px), gx && (gx.transcodedFormat = xx.transcodedFormat, gx.isInGammaSpace = xx.isInGammaSpace, gx.hasAlpha = xx.hasAlpha, gx.transcoderName = xx.transcoderName);
-         let Zx = !0;
-         switch (xx.transcodedFormat) {
-           case 32856:
-             px.type = 0, px.format = 5;
-             break;
-           case 33321:
-             px.type = 0, px.format = 6;
-             break;
-           case 33323:
-             px.type = 0, px.format = 7;
-             break;
-           default:
-             px.format = xx.transcodedFormat, Zx = !1
+       _prepareRenderingManager() {
+         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         const RP = this._scene;
+         let AP, fP, sP = null;
+         const SP = this.renderList ? this.renderList : RP.frameGraph ? RP.meshes : RP.getActiveMeshes().data,
+           GP = this.renderList || RP.frameGraph ? SP.length : RP.getActiveMeshes().length;
+         if (this.getCustomRenderList && (sP = this.getCustomRenderList(PP, SP, GP)), sP) AP = sP.length, fP = this.forceLayerMaskCheck;
+         else {
+           if (this._defaultRenderListPrepared && !JP && !this._engine.isWebGPU) return SP;
+           this._defaultRenderListPrepared = !0, sP = SP, AP = GP, fP = !this.renderList || this.forceLayerMaskCheck
+         }
+         const lP = RP.activeCamera,
+           wP = this.cameraForLOD ?? lP,
+           IP = RP.getBoundingBoxRenderer?.();
+         if (RP._activeMeshesFrozen && this._isFrozen) {
+ ... (42 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L228-L232` → after: `L290-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L290-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/673.js#L290-L303) · [Before (L228-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/673.js#L228-L232)

```diff
-         if (px._gammaSpace = xx.isInGammaSpace, px.generateMipMaps = xx.mipmaps.length > 1, px.width = xx.mipmaps[0].width, px.height = xx.mipmaps[0].height, xx.errors) throw new Error("KTX2 container - could not transcode the data. " + xx.errors);
-         for (let Px = 0; Px < xx.mipmaps.length; ++Px) {
-           const gx = xx.mipmaps[Px];
-           if (!gx || !gx.data) throw new Error("KTX2 container - could not transcode one of the image");
-           Zx ? (px.width = gx.width, px.height = gx.height, this._engine._uploadDataToTextureDirectly(px, gx.data, 0, Px, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(px, xx.transcodedFormat, gx.width, gx.height, gx.data, 0, Px)
+         if (this.enableBoundingBoxRendering && IP && JP)
+           for (let gP = 0; gP < IP.renderList.length; gP++) {
+             const PP = IP.renderList.data[gP];
+             this._activeBoundingBoxes.push(PP)
+           }
+         if (this._scene.particlesEnabled && this.renderParticles) {
+           this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
+           const PP = this.particleSystemList || RP.jW;
+           for (let JP = 0; JP < PP.length; JP++) {
+             const RP = PP[JP],
+               AP = RP.emitter;
+             RP.isStarted() && AP && (!AP.position || AP.isEnabled()) && this._renderingManager.dispatchParticles(RP)
+           }
+           this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
```

#### 16. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L234` → after: `L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/673.js#L305) · [Before (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/673.js#L234)

```diff
-         px._extension = ".ktx2", px.isReady = !0, this._engine._bindTextureDirectly(3553, null)
+         return sP
```

#### 17. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L236-L239` → after: `L307-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L307-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/673.js#L307-L330) · [Before (L236-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/673.js#L236-L239)

```diff
-       static IsValid(xx) {
-         if (xx.byteLength >= 12) {
-           const px = new Uint8Array(xx.buffer, xx.byteOffset, 12);
-           if (171 === px[0] && 75 === px[1] && 84 === px[2] && 88 === px[3] && 32 === px[4] && 50 === px[5] && 48 === px[6] && 187 === px[7] && 13 === px[8] && 10 === px[9] && 26 === px[10] && 10 === px[11]) return !0
+       get renderingManager() {
+         return this._renderingManager
+       }
+       setRenderingOrder(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+           AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+         this._renderingManager.setRenderingOrder(PP, JP, RP, AP)
+       }
+       setRenderingAutoClearDepthStencil(PP, JP) {
+         let RP = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
+           AP = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+         this._renderingManager.setRenderingAutoClearDepthStencil(PP, JP, RP, AP), this._renderingManager._useSceneAutoClearSetup = !1
+       }
+       clone() {
+         const PP = new zP(this.name, this._scene, this.options);
+ ... (8 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L241` → after: `L332-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L332-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/673.js#L332-L340) · [Before (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/673.js#L241)

```diff
-         return !1
+         if (this.onInitRenderingObservable.clear(), this.onFinishRenderingObservable.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderingManagerRenderObservable.clear(), this.onAfterRenderingManagerRenderObservable.clear(),  … [truncated]
+           for (const RP of this._sceneUBOs) RP.dispose();
+         this._sceneUBOs = void 0, this._scene.removeObjectRenderer(this)
+       }
+       _rebuild() {
+         this.refreshRate === zP.REFRESHRATE_RENDER_ONCE && (this.refreshRate = zP.REFRESHRATE_RENDER_ONCE)
+       }
+       freeRenderingGroups() {
+         this._renderingManager && this._renderingManager.freeRenderingGroups()
```

#### 19. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L244-L357` → after: `L343-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L343-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/673.js#L343-L569) · [Before (L244-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/673.js#L244-L357)

```diff
- 
-     function wx(xx) {
-       switch (xx) {
-         case 35916:
-           return 33776;
-         case 35918:
-           return 33778;
-         case 35919:
-           return 33779;
-         case 37493:
-           return 37492;
-         case 37497:
-           return 37496;
-         case 37495:
-           return 37494;
-         case 37840:
- ... (98 more removed lines; see GitHub link above)
+     zP.REFRESHRATE_RENDER_ONCE = 0, zP.REFRESHRATE_RENDER_ONEVERYFRAME = 1, zP.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
+     var pP = RP(44430);
+     class xP extends sP.h {
+       get renderListPredicate() {
+         return this._objectRenderer.renderListPredicate
+       }
+       set renderListPredicate(PP) {
+         this._objectRenderer.renderListPredicate = PP
+       }
+       get renderList() {
+         return this._objectRenderer.renderList
+       }
+       set renderList(PP) {
+         this._objectRenderer.renderList = PP
+       }
+       get particleSystemList() {
+ ... (211 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L359` → after: `L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/673.js#L571) · [Before (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/673.js#L359)

```diff
-         }), this._ktx2DecoderOptions = xx, xx
+         } else this._size = PP
```

#### 21. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L361-L390` → after: `L573-L741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L573-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/673.js#L573-L741) · [Before (L361-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/673.js#L361-L390)

```diff
-     };
-     class Nx {
-       constructor() {
-         this.supportCascades = !1
-       }
-       loadCubeData(xx, px, gx, Zx) {
-         if (Array.isArray(xx)) return;
-         px._invertVScale = !px.invertY;
-         const Ux = px.uN(),
-           bx = new Px(xx, 6),
-           Fx = wx(bx.glInternalFormat);
-         null !== Fx ? (px.format = Fx, px._useSRGBBuffer = Ux._getUseSRGBBuffer(!0, !px.generateMipMaps), px._gammaSpace = !0) : px.format = bx.glInternalFormat;
-         const fx = bx.numberOfMipmapLevels > 1 && px.generateMipMaps;
-         Ux._unpackFlipY(!0), bx.uploadLevels(px, px.generateMipMaps), px.width = bx.pixelWidth, px.height = bx.pixelHeight, Ux._setCubeMapTextureParams(px, fx, bx.numberOfMipmapLevels - 1), px.isReady = !0, px.onLoadedObservable.notifyObservers(px), px.onLoadedObservable.clear(), … [truncated]
-       }
-       loadData(xx, px, gx, Ux) {
- ... (14 more removed lines; see GitHub link above)
+       get samples() {
+         return this._renderTarget?.samples ?? this._samples
+       }
+       set samples(PP) {
+         this._renderTarget && (this._samples = this._renderTarget.setSamples(PP))
+       }
+       addPostProcess(PP) {
+         if (!this._postProcessManager) {
+           const PP = this.YM();
+           if (!PP) return;
+           this._postProcessManager = new SP.b(PP), this._postProcesses = new Array
+         }
+         this._postProcesses.push(PP), this._postProcesses[0].autoClear = !1
+       }
+       clearPostProcesses() {
+         let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+ ... (153 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L394` → after: `L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/673.js#L747) · [Before (L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/673.js#L394)

```diff
-   57285: (xx, px, gx) => {
+   57852: (PP, JP, RP) => {
```

#### 23. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L396` → after: `L749-L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L749-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/673.js#L749-L750) · [Before (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/673.js#L396)

```diff
-       b: () => Px
+       c: () => wP,
+       g: () => IP
```

#### 24. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L400-L403` → after: `L763-L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L763-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/673.js#L763-L805) · [Before (L400-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/673.js#L400-L403)

```diff
-         this._pendingActions = new Array, this._workerInfos = xx.map((xx => ({
-           workerPromise: Promise.resolve(xx),
-           idle: !0
-         })))
+         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lP;
+         this._fullscreenViewport = new fP.b(0, 0, 1, 1);
+         const RP = JP.positions ?? lP.positions,
+           sP = JP.indices ?? lP.indices;
+         this.engine = PP, this._vertexBuffers = {
+           [AP.k.PositionKind]: new AP.k(PP, RP, AP.k.PositionKind, !1, !1, 2)
+         }, this._indexBuffer = PP.createIndexBuffer(sP), this._indexBufferLength = sP.length, this._onContextRestoredObserver = PP.ey.add((() => {
+           this._indexBuffer = PP.createIndexBuffer(sP);
+           for (const PP in this._vertexBuffers) {
+             this._vertexBuffers[PP]._rebuild()
+           }
+         }))
+       }
+       setViewport() {
+         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._fullscreenViewport;
+         this.engine.setViewport(PP)
+ ... (27 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L406-L423` → after: `L808-L1007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L808-L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/673.js#L808-L1007) · [Before (L406-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/673.js#L406-L423)

```diff
-         for (const xx of this._workerInfos) xx.workerPromise.then((xx => {
-           xx.terminate()
-         }));
-         this._workerInfos.length = 0, this._pendingActions.length = 0
-       }
-       push(xx) {
-         this._executeOnIdleWorker(xx) || this._pendingActions.push(xx)
-       }
-       _executeOnIdleWorker(xx) {
-         for (const px of this._workerInfos)
-           if (px.idle) return this._execute(px, xx), !0;
-         return !1
-       }
-       _execute(xx, px) {
-         xx.idle = !1, xx.workerPromise.then((gx => {
-           px(gx, (() => {
- ... (2 more removed lines; see GitHub link above)
+         const PP = this._vertexBuffers[AP.k.PositionKind];
+         PP && (PP.dispose(), delete this._vertexBuffers[AP.k.PositionKind]), this._indexBuffer && this.engine._releaseBuffer(this._indexBuffer), this._onContextRestoredObserver && (this.engine.ey.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null)
+       }
+     }
+     class IP {
+       static RegisterShaderCodeProcessing(PP, JP) {
+         JP ? IP._CustomShaderCodeProcessing[PP ?? ""] = JP : delete IP._CustomShaderCodeProcessing[PP ?? ""]
+       }
+       static _GetShaderCodeProcessing(PP) {
+         return IP._CustomShaderCodeProcessing[PP] ?? IP._CustomShaderCodeProcessing[""]
+       }
+       get name() {
+         return this.options.name
+       }
+       set name(PP) {
+         this.options.name = PP
+ ... (184 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L425` → after: `L1009-L1051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R1009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L1009-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/673.js#L1009-L1051) · [Before (L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/673.js#L425)

```diff
-         }))
+         }
+       }, (() => {
+         const fP = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+         JP = [IP.f], (0, AP.j)(PP, null, JP, {
+           kind: "method",
+           name: "EncodeImageAsync",
+           static: !0,
+           private: !1,
+           access: {
+             has: PP => "EncodeImageAsync" in PP,
+             get: PP => PP.EncodeImageAsync
+           },
+           metadata: fP
+         }, null, RP), fP && Object.defineProperty(PP, Symbol.metadata, {
+           enumerable: !0,
+           configurable: !0,
+ ... (27 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L428` → after: `L1065-L1101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R1065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L1065-L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/673.js#L1065-L1101) · [Before (L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/673.js#L428)

```diff
-     class Px extends Zx {
+ 
+     function LP() {
+       gP && (gP?.then((PP => {
+         PP.canvas instanceof HTMLCanvasElement && PP.canvas.remove(), PP.dumpEngine && (PP.dumpEngine.engine.dispose(), PP.dumpEngine.renderer.dispose(), PP.dumpEngine.wrapper.dispose())
+       })), gP = null)
+     }
+     const HP = {
+       DumpData: xP,
+       DumpDataAsync: pP,
+       DumpFramebuffer: zP,
+       Dispose: LP
+     };
+     let ZP = !1;
+ 
+     function nP() {
+       if (ZP) return;
+ ... (21 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L430-L451` → after: `L1103-L1199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R1103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L1103-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/673.js#L1103-L1199) · [Before (L430-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/673.js#L430-L451)

```diff
-         let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Px.DefaultOptions;
-         super([]), this._maxWorkers = xx, this._createWorkerAsync = px, this._options = gx
-       }
-       push(xx) {
-         if (!this._executeOnIdleWorker(xx))
-           if (this._workerInfos.length < this._maxWorkers) {
-             const px = {
-               workerPromise: this._createWorkerAsync(),
-               idle: !1
-             };
-             this._workerInfos.push(px), this._execute(px, xx)
-           } else this._pendingActions.push(xx)
-       }
-       _execute(xx, px) {
-         xx.timeoutId && (clearTimeout(xx.timeoutId), delete xx.timeoutId), super._execute(xx, ((gx, Zx) => {
-           px(gx, (() => {
- ... (6 more removed lines; see GitHub link above)
+         let RP = arguments.length > 4 ? arguments[4] : void 0;
+         const AP = {
+           size: "number" === typeof JP ? JP : void 0,
+           camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+           samplingMode: arguments.length > 3 ? arguments[3] : void 0,
+           engine: RP,
+           reusable: arguments.length > 5 ? arguments[5] : void 0,
+           textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
+           blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
+           ...JP
+         };
+         super(PP, lP.d.FragmentUrl, {
+           effectWrapper: "number" !== typeof JP && JP.effectWrapper ? void 0 : new lP.d(PP, RP, AP),
+           ...AP
+         })
+       }
+ ... (81 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L456-L457` → after: `L1979-L2018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R1979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L1979-L2018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/673.js#L1979-L2018) · [Before (L456-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/673.js#L456-L457)

```diff
-     Px.DefaultOptions = {
-       idleTimeElapsedBeforeRelease: 1e3
+     sP.FragmentUrl = "pass";
+     class SP extends AP.g {
+       _gatherImports(PP, JP) {
+         PP ? (this._webGPUReady = !0, JP.push(Promise.all([RP.e(735).then((() => RP(68447)))]))) : JP.push(Promise.all([RP.e(736).then((() => RP(68456)))])), super._gatherImports(PP, JP)
+       }
+       constructor(PP) {
+         super({
+           ...arguments.length > 2 ? arguments[2] : void 0,
+           name: PP,
+           engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || fP.b.LastCreatedEngine,
+           useShaderStore: !0,
+           useAsPostProcess: !0,
+           fragmentShader: SP.FragmentUrl,
+           defines: "#define POSITIVEX"
+         }), this._face = 0
+       }
+ ... (24 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/674.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/674.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2ccff150dd71aa24676e288bbf79feaccaf878b6d87c214dfde5a3cff6905148)

#### 1. `bundles/bloxd.io/chunks/js/674.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2ccff150dd71aa24676e288bbf79feaccaf878b6d87c214dfde5a3cff6905148R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2ccff150dd71aa24676e288bbf79feaccaf878b6d87c214dfde5a3cff6905148) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/674.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/674.js#L4)

```diff
-   57294: (xx, px, gx) => {
+   57899: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/674.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2ccff150dd71aa24676e288bbf79feaccaf878b6d87c214dfde5a3cff6905148R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2ccff150dd71aa24676e288bbf79feaccaf878b6d87c214dfde5a3cff6905148) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/674.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/674.js#L6)

```diff
-       _TGATextureLoader: () => Fx
+       _HDRTextureLoader: () => IP
```

#### 3. `bundles/bloxd.io/chunks/js/674.js` (Changed code · before: `L8` → after: `L8-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2ccff150dd71aa24676e288bbf79feaccaf878b6d87c214dfde5a3cff6905148R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2ccff150dd71aa24676e288bbf79feaccaf878b6d87c214dfde5a3cff6905148) · [After (L8-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/674.js#L8-L87) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/674.js#L8)

```diff
-     var Zx = gx(42401);
+     var AP = RP(40968);
+     class fP {
+       static ConvertPanoramaToCubemap(PP, JP, RP, AP) {
+         let fP, sP = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           SP = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
+         if (!PP) throw "ConvertPanoramaToCubemap: input cannot be null";
+         if (PP.length != JP * RP * 3) {
+           if (PP.length != JP * RP * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
+           fP = 4
+         } else fP = 3;
+         return {
+           front: this.CreateCubemapTexture(AP, this.FACE_FRONT, PP, JP, RP, sP, SP, fP),
+           back: this.CreateCubemapTexture(AP, this.FACE_BACK, PP, JP, RP, sP, SP, fP),
+           left: this.CreateCubemapTexture(AP, this.FACE_LEFT, PP, JP, RP, sP, SP, fP),
+           right: this.CreateCubemapTexture(AP, this.FACE_RIGHT, PP, JP, RP, sP, SP, fP),
+           up: this.CreateCubemapTexture(AP, this.FACE_UP, PP, JP, RP, sP, SP, fP),
+ ... (64 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/674.js` (Changed code · before: `L11-L23` → after: `L90-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2ccff150dd71aa24676e288bbf79feaccaf878b6d87c214dfde5a3cff6905148R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2ccff150dd71aa24676e288bbf79feaccaf878b6d87c214dfde5a3cff6905148) · [After (L90-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/674.js#L90-L108) · [Before (L11-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/674.js#L11-L23)

```diff
-       let px = 0;
-       return {
-         id_length: xx[px++],
-         colormap_type: xx[px++],
-         image_type: xx[px++],
-         colormap_index: xx[px++] | xx[px++] << 8,
-         colormap_length: xx[px++] | xx[px++] << 8,
-         colormap_size: xx[px++],
-         origin: [xx[px++] | xx[px++] << 8, xx[px++] | xx[px++] << 8],
-         width: xx[px++] | xx[px++] << 8,
-         height: xx[px++] | xx[px++] << 8,
-         pixel_size: xx[px++],
-         flags: xx[17]
+       let JP = SP(PP, 0);
+       if ("#" != JP[0] || "?" != JP[1]) throw "Bad HDR Format.";
+       let RP = !1,
+         AP = !1,
+         fP = 0;
+       do {
+         fP += JP.length + 1, JP = SP(PP, fP), "FORMAT=32-bit_rle_rgbe" == JP ? AP = !0 : 0 == JP.length && (RP = !0)
+       } while (!RP);
+       if (!AP) throw "HDR Bad header format, unsupported FORMAT";
+       fP += JP.length + 1, JP = SP(PP, fP);
+       const sP = /^-Y (.*) \+X (.*)$/g.exec(JP);
+       if (!sP || sP.length < 3) throw "HDR Bad header format, no size";
+       const GP = parseInt(sP[2]),
+         lP = parseInt(sP[1]);
+       if (GP < 8 || GP > 32767) throw "HDR Bad header format, unsupported size";
+       return fP += JP.length + 1, {
+ ... (3 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/674.js` (Changed code · before: `L28-L49` → after: `L113-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2ccff150dd71aa24676e288bbf79feaccaf878b6d87c214dfde5a3cff6905148R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2ccff150dd71aa24676e288bbf79feaccaf878b6d87c214dfde5a3cff6905148) · [After (L113-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/674.js#L113-L148) · [Before (L28-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/674.js#L28-L49)

```diff
-       if (px.length < 19) return void Zx.c.Error("Unable to load TGA file - Not enough data to contain header");
-       let gx = 18;
-       const Ux = Px(px);
-       if (Ux.id_length + gx > px.length) return void Zx.c.Error("Unable to load TGA file - Not enough data");
-       gx += Ux.id_length;
-       let Fx, fx = !1,
-         zx = !1,
-         kx = !1;
-       switch (Ux.image_type) {
-         case 9:
-           fx = !0;
-         case 1:
-           zx = !0;
-           break;
-         case 10:
-           fx = !0;
- ... (6 more removed lines; see GitHub link above)
+       return function(PP, JP) {
+         let RP = JP.height;
+         const AP = JP.width;
+         let fP, SP, GP, lP, IP, gP, jP, vP, yP = JP.dataPosition;
+         const zP = new ArrayBuffer(4 * AP),
+           pP = new Uint8Array(zP),
+           xP = new ArrayBuffer(JP.width * JP.height * 4 * 3),
+           LP = new Float32Array(xP);
+         for (; RP > 0;) {
+           if (fP = PP[yP++], SP = PP[yP++], GP = PP[yP++], lP = PP[yP++], 2 != fP || 2 != SP || 128 & GP || JP.width < 8 || JP.width > 32767) return wP(PP, JP);
+           if ((GP << 8 | lP) != AP) throw "HDR Bad header format, wrong scan line width";
+           for (gP = 0, vP = 0; vP < 4; vP++)
+             for (jP = (vP + 1) * AP; gP < jP;)
+               if (fP = PP[yP++], SP = PP[yP++], fP > 128) {
+                 if (IP = fP - 128, 0 == IP || IP > jP - gP) throw "HDR Bad Format, bad scanline data (run)";
+                 for (; IP-- > 0;) pP[gP++] = SP
+ ... (20 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/674.js` (Changed code · before: `L51-L85` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2ccff150dd71aa24676e288bbf79feaccaf878b6d87c214dfde5a3cff6905148R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2ccff150dd71aa24676e288bbf79feaccaf878b6d87c214dfde5a3cff6905148) · [After (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/674.js#L150) · [Before (L51-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/674.js#L51-L85)

```diff
-       const sx = Ux.pixel_size >> 3,
-         ax = Ux.width * Ux.height * sx;
-       let wx, Nx, lx, Ix, cx, vx, dx;
-       if (zx && (wx = px.subarray(gx, gx += Ux.colormap_length * (Ux.colormap_size >> 3))), fx) {
-         let xx, Zx, Px;
-         Fx = new Uint8Array(ax);
-         let Ux = 0;
-         const bx = new Uint8Array(sx);
-         for (; gx < ax && Ux < ax;)
-           if (xx = px[gx++], Zx = 1 + (127 & xx), 128 & xx) {
-             for (Px = 0; Px < sx; ++Px) bx[Px] = px[gx++];
-             for (Px = 0; Px < Zx; ++Px) Fx.set(bx, Ux + Px * sx);
-             Ux += sx * Zx
-           } else {
-             for (Zx *= sx, Px = 0; Px < Zx; ++Px) Fx[Ux + Px] = px[gx++];
-             Ux += Zx
- ... (19 more removed lines; see GitHub link above)
+       return jP
```

#### 7. `bundles/bloxd.io/chunks/js/674.js` (Changed code · before: `L87-L157` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2ccff150dd71aa24676e288bbf79feaccaf878b6d87c214dfde5a3cff6905148R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2ccff150dd71aa24676e288bbf79feaccaf878b6d87c214dfde5a3cff6905148) · [After (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/674.js#L152) · [Before (L87-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/674.js#L87-L157)

```diff
-     const bx = {
-       GetTGAHeader: Px,
-       UploadContent: Ux,
-       _getImageData8bits: function(xx, px, gx, Zx, Px, Ux, bx, Fx, fx) {
-         const zx = gx,
-           kx = px,
-           sx = xx.width,
-           ax = xx.height;
-         let wx, Nx, lx, Ix = 0;
-         const cx = new Uint8Array(sx * ax * 4);
-         for (lx = Zx; lx !== Ux; lx += Px)
-           for (Nx = bx; Nx !== fx; Nx += Fx, Ix++) wx = zx[Ix], cx[4 * (Nx + sx * lx) + 3] = 255, cx[4 * (Nx + sx * lx) + 2] = kx[3 * wx + 0], cx[4 * (Nx + sx * lx) + 1] = kx[3 * wx + 1], cx[4 * (Nx + sx * lx) + 0] = kx[3 * wx + 2];
-         return cx
-       },
-       _getImageData16bits: function(xx, px, gx, Zx, Px, Ux, bx, Fx, fx) {
-         const zx = gx,
- ... (55 more removed lines; see GitHub link above)
+     fP.FACE_LEFT = [new AP.s(-1, -1, -1), new AP.s(1, -1, -1), new AP.s(-1, 1, -1), new AP.s(1, 1, -1)], fP.FACE_RIGHT = [new AP.s(1, -1, 1), new AP.s(-1, -1, 1), new AP.s(1, 1, 1), new AP.s(-1, 1, 1)], fP.FACE_FRONT = [new AP.s(1, -1, -1), new AP.s(1, -1, 1), new AP.s(1, 1, -1), … [truncated]
```

#### 8. `bundles/bloxd.io/chunks/js/674.js` (Changed code · before: `L163` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2ccff150dd71aa24676e288bbf79feaccaf878b6d87c214dfde5a3cff6905148R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2ccff150dd71aa24676e288bbf79feaccaf878b6d87c214dfde5a3cff6905148) · [After (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/674.js#L158) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/674.js#L163)

```diff
-         throw ".env not supported in Cube."
+         throw ".hdr not supported in Cube."
```

#### 9. `bundles/bloxd.io/chunks/js/674.js` (Changed code · before: `L167` → after: `L162-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2ccff150dd71aa24676e288bbf79feaccaf878b6d87c214dfde5a3cff6905148R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2ccff150dd71aa24676e288bbf79feaccaf878b6d87c214dfde5a3cff6905148) · [After (L162-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/674.js#L162-L166) · [Before (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/674.js#L167)

```diff
-           bx = Px(Zx);
+           fP = GP(AP),
+           sP = lP(AP, fP),
+           SP = fP.width * fP.height,
+           wP = new Float32Array(4 * SP);
+         for (let GP = 0; GP < SP; GP += 1) wP[4 * GP] = sP[3 * GP], wP[4 * GP + 1] = sP[3 * GP + 1], wP[4 * GP + 2] = sP[3 * GP + 2], wP[4 * GP + 3] = 1;
```

#### 10. `bundles/bloxd.io/chunks/js/674.js` (Changed code · before: `L169` → after: `L168-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2ccff150dd71aa24676e288bbf79feaccaf878b6d87c214dfde5a3cff6905148R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2ccff150dd71aa24676e288bbf79feaccaf878b6d87c214dfde5a3cff6905148) · [After (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/674.js#L168-L169) · [Before (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/674.js#L169)

```diff
-           Ux(px, Zx)
+           const PP = JP.Ky();
+           JP.type = 1, JP.format = 5, JP._gammaSpace = !1, PP._uploadDataToTextureDirectly(JP, wP)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/675.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/675.js` (29 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70)

#### 1. `bundles/bloxd.io/chunks/js/675.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/675.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/675.js#L4)

```diff
-   57298: (xx, px, gx) => {
+   57906: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/675.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/675.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/675.js#L6-L7)

```diff
-       ReadExrDataAsync: () => sp,
-       _ExrTextureLoader: () => kp
+       _KTXTextureLoader: () => yP
```

#### 3. `bundles/bloxd.io/chunks/js/675.js` (Changed code · before: `L9-L53` → after: `L8-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70) · [After (L8-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/675.js#L8-L47) · [Before (L9-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/675.js#L9-L53)

```diff
-     var Zx = gx(42401),
-       Px = gx(40700),
-       Ux = gx(44190);
-     const bx = 4,
-       Fx = 4,
-       fx = 1,
-       zx = 2,
-       kx = 8,
-       sx = 65536,
-       ax = sx >> 3,
-       wx = 14,
-       Nx = 65537,
-       lx = 1 << wx,
-       Ix = lx - 1,
-       cx = 59,
-       vx = 63,
- ... (29 more removed lines; see GitHub link above)
+     var AP = RP(42702);
+     class fP {
+       constructor(PP, JP) {
+         if (this.data = PP, this.isInvalid = !1, !fP.IsValid(PP)) return this.isInvalid = !0, void AP.e.Error("texture missing KTX identifier");
+         const RP = Uint32Array.BYTES_PER_ELEMENT,
+           sP = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * RP),
+           SP = 67305985 === sP.getUint32(0, !0);
+         return this.glType = sP.getUint32(1 * RP, SP), this.glTypeSize = sP.getUint32(2 * RP, SP), this.glFormat = sP.getUint32(3 * RP, SP), this.glInternalFormat = sP.getUint32(4 * RP, SP), this.glBaseInternalFormat = sP.getUint32(5 * RP, SP), this.pixelWidth = sP.getUint32(6 *  … [truncated]
+       }
+       uploadLevels(PP, JP) {
+         switch (this.loadType) {
+           case fP.COMPRESSED_2D:
+             this._upload2DCompressedLevels(PP, JP);
+           case fP.TEX_2D:
+           case fP.COMPRESSED_3D:
+           case fP.TEX_3D:
+ ... (24 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/675.js` (Changed code · before: `L57-L58` → after: `L54-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70) · [After (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/675.js#L54-L55) · [Before (L57-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/675.js#L57-L58)

```diff
-       const gx = xx[px.value];
-       return px.value += fx, gx
+       const RP = JP?.jsDecoderModule || KTX2DECODER;
+       PP && (PP.wasmBaseUrl && (RP.Transcoder.WasmBaseUrl = PP.wasmBaseUrl), PP.wasmUASTCToASTC && (RP.LiteTranscoder_UASTC_ASTC.WasmModuleURL = PP.wasmUASTCToASTC), PP.wasmUASTCToBC7 && (RP.LiteTranscoder_UASTC_BC7.WasmModuleURL = PP.wasmUASTCToBC7), PP.wasmUASTCToRGBA_UNORM &&  … [truncated]
```

#### 5. `bundles/bloxd.io/chunks/js/675.js` (Changed code · before: `L61` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/675.js#L58) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/675.js#L61)

```diff
-     function Hx(xx, px) {
+     function gP(PP) {
```

#### 6. `bundles/bloxd.io/chunks/js/675.js` (Changed code · before: `L63-L104` → after: `L60-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70) · [After (L60-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/675.js#L60-L91) · [Before (L63-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/675.js#L63-L104)

```diff
-       return gx = "getBigInt64" in DataView.prototype ? Number(xx.getBigInt64(px.value, !0)) : xx.getUint32(px.value + 4, !0) + Number(xx.getUint32(px.value, !0) << 32), px.value += kx, gx
-     }
- 
-     function Bx(xx, px) {
-       const gx = xx.getFloat32(px.value, !0);
-       return px.value += Fx, gx
-     }
- 
-     function ex(xx, px) {
-       return (0, Ux.e)(Tx(xx, px))
-     }
- 
-     function Xx(xx, px) {
-       return (0, Ux.g)((0, Px.Clamp)(Bx(xx, px), -Ux.f, Ux.f))
-     }
- 
- ... (26 more removed lines; see GitHub link above)
+       "undefined" === typeof PP && "undefined" !== typeof KTX2DECODER && (PP = KTX2DECODER), onmessage = RP => {
+         if (RP.data) switch (RP.data.action) {
+           case "init": {
+             const AP = RP.data.urls;
+             AP && (AP.jsDecoderModule && "undefined" === typeof PP && (importScripts(AP.jsDecoderModule), PP = KTX2DECODER), IP(AP)), RP.data.wasmBinaries && IP(void 0, {
+               ...RP.data.wasmBinaries,
+               jsDecoderModule: PP
+             }), JP = new PP.KTX2Decoder, postMessage({
+               action: "init"
+             });
+             break
+           }
+           case "setDefaultDecoderOptions":
+             PP.KTX2Decoder.DefaultDecoderOptions = RP.data.options;
+             break;
+           case "decode":
+ ... (16 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/675.js` (Changed code · before: `L106-L170` → after: `L93-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70) · [After (L93-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/675.js#L93-L94) · [Before (L106-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/675.js#L106-L170)

```diff
-             }
-             return px.value += 1, Px
-           }(xx, px, Zx);
-         case "chromaticities":
-           return function(xx, px) {
-             return {
-               redX: Bx(xx, px),
-               redY: Bx(xx, px),
-               greenX: Bx(xx, px),
-               greenY: Bx(xx, px),
-               blueX: Bx(xx, px),
-               blueY: Bx(xx, px),
-               whiteX: Bx(xx, px),
-               whiteY: Bx(xx, px)
-             }
-           }(xx, px);
- ... (49 more removed lines; see GitHub link above)
+             }))
+         }
```

#### 8. `bundles/bloxd.io/chunks/js/675.js` (Changed code · before: `L181` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/675.js#L97) · [Before (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/675.js#L181)

```diff
-       xx[xx.NO_COMPRESSION = 0] = "NO_COMPRESSION", xx[xx.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", xx[xx.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", xx[xx.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", xx[xx.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", xx[xx.PXR24_COMPRESSION = 5] = "PX … [truncated]
+       PP[PP.ETC1S = 0] = "ETC1S", PP[PP.UASTC4x4 = 1] = "UASTC4x4", PP[PP.RGBA32 = 2] = "RGBA32"
```

#### 9. `bundles/bloxd.io/chunks/js/675.js` (Changed code · before: `L184` → after: `L100-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70) · [After (L100-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/675.js#L100-L103) · [Before (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/675.js#L184)

```diff
-       xx[xx.INCREASING_Y = 0] = "INCREASING_Y", xx[xx.DECREASING_Y = 1] = "DECREASING_Y"
+       PP[PP.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", PP[PP.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", PP[PP.BC7_RGBA = 1] = "BC7_RGBA", PP[PP.BC3_RGBA = 2] = "BC3_RGBA", PP[PP.BC1_RGB = 3] = "BC1_RGB", PP[PP.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", PP[PP.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB",  … [truncated]
+     }(SP || (SP = {})),
+     function(PP) {
+       PP[PP.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", PP[PP.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", PP[PP.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", PP[PP.COMPRESSED_RGBA_S3TC_DXT5_EXT  … [truncated]
```

#### 10. `bundles/bloxd.io/chunks/js/675.js` (Changed code · before: `L186-L224` → after: `L105-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70) · [After (L105-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/675.js#L105-L107) · [Before (L186-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/675.js#L186-L224)

```diff
-     const Qx = 20000630;
- 
-     function Kx(xx, px) {
-       if (xx.getUint32(0, !0) != Qx) throw new Error("Incorrect OpenEXR format");
-       const gx = xx.getUint8(4),
-         Px = xx.getUint8(5),
-         Ux = {
-           singleTile: !!(2 & Px),
-           longName: !!(4 & Px),
-           deepFormat: !!(8 & Px),
-           multiPart: !!(16 & Px)
-         };
-       px.value = 8;
-       const bx = {};
-       let Fx = !0;
-       for (; Fx;) {
- ... (23 more removed lines; see GitHub link above)
+     class jP {
+       static GetDefaultNumWorkers() {
+         return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
```

#### 11. `bundles/bloxd.io/chunks/js/675.js` (Changed code · before: `L226-L231` → after: `L109-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70) · [After (L109-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/675.js#L109-L144) · [Before (L226-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/675.js#L226-L231)

```diff
-     }
- 
-     function Vx(xx, px, gx, Zx) {
-       return {
-         c: xx = xx << 8 | Cx(gx, Zx),
-         lc: px += 8
+       static _Initialize(PP) {
+         if (jP._WorkerPoolPromise || jP._DecoderModulePromise) return;
+         const JP = {
+           wasmBaseUrl: wP.e.ScriptBaseUrl,
+           jsDecoderModule: wP.e.GetBabylonScriptURL(this.URLConfig.jsDecoderModule, !0),
+           wasmUASTCToASTC: wP.e.GetBabylonScriptURL(this.URLConfig.wasmUASTCToASTC, !0),
+           wasmUASTCToBC7: wP.e.GetBabylonScriptURL(this.URLConfig.wasmUASTCToBC7, !0),
+           wasmUASTCToRGBA_UNORM: wP.e.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_UNORM, !0),
+           wasmUASTCToRGBA_SRGB: wP.e.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_SRGB, !0),
+           wasmUASTCToR8_UNORM: wP.e.GetBabylonScriptURL(this.URLConfig.wasmUASTCToR8_UNORM, !0),
+           wasmUASTCToRG8_UNORM: wP.e.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRG8_UNORM, !0),
+           jsMSCTranscoder: wP.e.GetBabylonScriptURL(this.URLConfig.jsMSCTranscoder, !0),
+           wasmMSCTranscoder: wP.e.GetBabylonScriptURL(this.URLConfig.wasmMSCTranscoder, !0),
+           wasmZSTDDecoder: wP.e.GetBabylonScriptURL(this.URLConfig.wasmZSTDDecoder, !0)
+         };
+         PP && "function" === typeof Worker && "undefined" !== typeof URL ? jP._WorkerPoolPromise = new Promise((RP => {
+ ... (20 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/675.js` (Changed code · before: `L233-L239` → after: `L146-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70) · [After (L146-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/675.js#L146-L154) · [Before (L233-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/675.js#L233-L239)

```diff
-     }
- 
-     function Mx(xx, px, gx, Zx, Px, Ux, bx, Fx, fx) {
-       if (xx == px) {
-         if (Zx < 8) {
-           const xx = Vx(gx, Zx, Px, Ux);
-           gx = xx.c, Zx = xx.lc
+       constructor(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jP.DefaultNumWorkers;
+         this._engine = PP;
+         const RP = "object" === typeof JP && JP.workerPool || jP.WorkerPool;
+         if (RP) jP._WorkerPoolPromise = Promise.resolve(RP);
+         else {
+           "object" === typeof JP ? jP._KTX2DecoderModule = JP?.binariesAndModulesContainer?.jsDecoderModule : "undefined" !== typeof KTX2DECODER && (jP._KTX2DecoderModule = KTX2DECODER);
+           const PP = "number" === typeof JP ? JP : JP.numWorkers ?? jP.DefaultNumWorkers;
+           jP._Initialize(PP)
```

#### 13. `bundles/bloxd.io/chunks/js/675.js` (Changed code · before: `L253-L283` → after: `L157-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70) · [After (L157-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/675.js#L157-L195) · [Before (L253-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/675.js#L253-L283)

```diff
-     }
-     const Gx = new Array(59);
- 
-     function Sx(xx, px, gx, Zx, Px, Ux) {
-       const bx = px;
-       let Fx = 0,
-         fx = 0;
-       for (; Zx <= Px; Zx++) {
-         if (bx.value - px.value > gx) return;
-         let zx = Ox(6, Fx, fx, xx, bx);
-         const kx = zx.l;
-         if (Fx = zx.c, fx = zx.lc, Ux[Zx] = kx, kx == vx) {
-           if (bx.value - px.value > gx) throw new Error("Error in HufUnpackEncTable");
-           zx = Ox(8, Fx, fx, xx, bx);
-           let kx = zx.l + dx;
-           if (Fx = zx.c, fx = zx.lc, Zx + kx > Px + 1) throw new Error("Error in HufUnpackEncTable");
- ... (15 more removed lines; see GitHub link above)
+       async _uploadAsync(PP, JP, RP) {
+         const AP = await this._decodeAsync(PP, RP);
+         this._createTexture(AP, JP, RP)
+       }
+       async _decodeAsync(PP, JP) {
+         const RP = this._engine.getCaps(),
+           AP = {
+             astc: !!RP.astc,
+             bptc: !!RP.bptc,
+             s3tc: !!RP.s3tc,
+             pvrtc: !!RP.pvrtc,
+             etc2: !!RP.etc2,
+             etc1: !!RP.etc1
+           };
+         if (jP._WorkerPoolPromise) {
+           const RP = await jP._WorkerPoolPromise;
+ ... (23 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/675.js` (Changed code · before: `L285-L287` → after: `L197-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70) · [After (L197-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/675.js#L197-L207) · [Before (L285-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/675.js#L285-L287)

```diff
-         for (let gx = 0; gx < Nx; ++gx) {
-           const px = xx[gx];
-           px > 0 && (xx[gx] = px | Gx[px]++ << 6)
+         if (jP._DecoderModulePromise) {
+           const AP = await jP._DecoderModulePromise;
+           return jP.DefaultDecoderOptions.isDirty && (jP._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = jP.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((fP, sP) => {
+             AP.decode(PP, RP, JP).then((PP => {
+               fP(PP)
+             })).catch((PP => {
+               sP({
+                 message: PP
+               })
+             }))
+           }))
```

#### 15. `bundles/bloxd.io/chunks/js/675.js` (Changed code · before: `L289-L334` → after: `L209-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70) · [After (L209-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/675.js#L209-L226) · [Before (L289-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/675.js#L289-L334)

```diff
-       }(Ux)
-     }
- 
-     function ux(xx) {
-       return 63 & xx
-     }
- 
-     function ix(xx) {
-       return xx >> 6
-     }
- 
-     function rx(xx, px, gx, Zx, Px, Ux) {
-       const bx = gx.value,
-         Fx = ox(px, gx),
-         fx = ox(px, gx);
-       gx.value += 4;
- ... (30 more removed lines; see GitHub link above)
+         throw new Error("KTX2 decoder module is not available")
+       }
+       _createTexture(PP, JP, RP) {
+         if ((PP.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
+         this._engine._bindTextureDirectly(3553, JP), RP && (RP.transcodedFormat = PP.transcodedFormat, RP.isInGammaSpace = PP.isInGammaSpace, RP.hasAlpha = PP.hasAlpha, RP.transcoderName = PP.transcoderName);
+         let AP = !0;
+         switch (PP.transcodedFormat) {
+           case 32856:
+             JP.type = 0, JP.format = 5;
+             break;
+           case 33321:
+             JP.type = 0, JP.format = 6;
+             break;
+           case 33323:
+             JP.type = 0, JP.format = 7;
+             break;
+ ... (2 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/675.js` (Changed code · before: `L336-L365` → after: `L228-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70) · [After (L228-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/675.js#L228-L232) · [Before (L336-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/675.js#L336-L365)

```diff
-       }(kx, Fx, fx, sx),
-       function(xx, px, gx, Zx, Px, Ux, bx, Fx, fx) {
-         let zx = 0,
-           kx = 0;
-         const sx = bx,
-           ax = Math.trunc(Zx.value + (Px + 7) / 8);
-         for (; Zx.value < ax;) {
-           let Px = Vx(zx, kx, gx, Zx);
-           for (zx = Px.c, kx = Px.lc; kx >= wx;) {
-             const bx = px[zx >> kx - wx & Ix];
-             if (bx.len) {
-               kx -= bx.len;
-               const xx = Mx(bx.lit, Ux, zx, kx, gx, Zx, Fx, fx, sx);
-               xx && (zx = xx.c, kx = xx.lc)
-             } else {
-               if (!bx.p) throw new Error("hufDecode issues");
- ... (14 more removed lines; see GitHub link above)
+         if (JP._gammaSpace = PP.isInGammaSpace, JP.generateMipMaps = PP.mipmaps.length > 1, JP.width = PP.mipmaps[0].width, JP.height = PP.mipmaps[0].height, PP.errors) throw new Error("KTX2 container - could not transcode the data. " + PP.errors);
+         for (let fP = 0; fP < PP.mipmaps.length; ++fP) {
+           const RP = PP.mipmaps[fP];
+           if (!RP || !RP.data) throw new Error("KTX2 container - could not transcode one of the image");
+           AP ? (JP.width = RP.width, JP.height = RP.height, this._engine._uploadDataToTextureDirectly(JP, RP.data, 0, fP, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(JP, PP.transcodedFormat, RP.width, RP.height, RP.data, 0, fP)
```

#### 17. `bundles/bloxd.io/chunks/js/675.js` (Changed code · before: `L367-L375` → after: `L234-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70) · [After (L234-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/675.js#L234-L239) · [Before (L367-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/675.js#L367-L375)

```diff
-         const Nx = 8 - Px & 7;
-         for (zx >>= Nx, kx -= Nx; kx > 0;) {
-           const xx = px[zx << wx - kx & Ix];
-           if (!xx.len) throw new Error("HufDecode issues");
-           {
-             kx -= xx.len;
-             const px = Mx(xx.lit, Ux, zx, kx, gx, Zx, Fx, fx, sx);
-             px && (zx = px.c, kx = px.lc)
-           }
+         JP._extension = ".ktx2", JP.isReady = !0, this._engine._bindTextureDirectly(3553, null)
+       }
+       static IsValid(PP) {
+         if (PP.byteLength >= 12) {
+           const JP = new Uint8Array(PP.buffer, PP.byteOffset, 12);
+           if (171 === JP[0] && 75 === JP[1] && 84 === JP[2] && 88 === JP[3] && 32 === JP[4] && 50 === JP[5] && 48 === JP[6] && 187 === JP[7] && 13 === JP[8] && 10 === JP[9] && 26 === JP[10] && 10 === JP[11]) return !0
```

#### 18. `bundles/bloxd.io/chunks/js/675.js` (Changed code · before: `L377-L383` → after: `L241-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70) · [After (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/675.js#L241-L242) · [Before (L377-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/675.js#L377-L383)

```diff
-       }(kx, sx, xx, gx, zx, fx, Ux, Px, {
-         value: 0
-       })
-     }
- 
-     function mx(xx) {
-       return 65535 & xx
+         return !1
+       }
```

#### 19. `bundles/bloxd.io/chunks/js/675.js` (Changed code · before: `L387-L397` → after: `L246-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70) · [After (L246-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/675.js#L246-L288) · [Before (L387-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/675.js#L387-L397)

```diff
-       const px = mx(xx);
-       return px > 32767 ? px - 65536 : px
-     }
- 
-     function jx(xx, px) {
-       const gx = Ex(xx),
-         Zx = Ex(px),
-         Px = gx + (1 & Zx) + (Zx >> 1);
-       return {
-         a: Px,
-         b: Px - Zx
+       switch (PP) {
+         case 35916:
+           return 33776;
+         case 35918:
+           return 33778;
+         case 35919:
+           return 33779;
+         case 37493:
+           return 37492;
+         case 37497:
+           return 37496;
+         case 37495:
+           return 37494;
+         case 37840:
+           return 37808;
+         case 37841:
+ ... (27 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/675.js` (Changed code · before: `L399-L407` → after: `L290-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70) · [After (L290-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/675.js#L290-L305) · [Before (L399-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/675.js#L399-L407)

```diff
-     }
- 
-     function Rx(xx, px) {
-       const gx = mx(xx),
-         Zx = mx(px),
-         Px = gx - (Zx >> 1) & tx;
-       return {
-         a: Zx + Px - Wx & tx,
-         b: Px
+       return null
+     }
+     jP.URLConfig = {
+       jsDecoderModule: "https://cdn.babylonjs.com/babylon.ktx2Decoder.js",
+       wasmUASTCToASTC: null,
+       wasmUASTCToBC7: null,
+       wasmUASTCToRGBA_UNORM: null,
+       wasmUASTCToRGBA_SRGB: null,
+       wasmUASTCToR8_UNORM: null,
+       wasmUASTCToRG8_UNORM: null,
+       jsMSCTranscoder: null,
+       wasmMSCTranscoder: null,
+       wasmZSTDDecoder: null
+     }, jP.DefaultNumWorkers = jP.GetDefaultNumWorkers(), jP.DefaultDecoderOptions = new class {
+       constructor() {
+         this._isDirty = !0, this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = !0, this._ktx2DecoderOptions = {}
```

#### 21. `bundles/bloxd.io/chunks/js/675.js` (Changed code · before: `L409-L454` → after: `L307-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70) · [After (L307-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/675.js#L307-L308) · [Before (L409-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/675.js#L409-L454)

```diff
-     }
- 
-     function Ax(xx, px, gx, Zx, Px, Ux, bx) {
-       const Fx = bx < 16384,
-         fx = gx > Px ? Px : gx;
-       let zx, kx, sx = 1;
-       for (; sx <= fx;) sx <<= 1;
-       for (sx >>= 1, zx = sx, sx >>= 1; sx >= 1;) {
-         kx = 0;
-         const bx = kx + Ux * (Px - zx),
-           fx = Ux * sx,
-           ax = Ux * zx,
-           wx = Zx * sx,
-           Nx = Zx * zx;
-         let lx, Ix, cx, vx;
-         for (; kx <= bx; kx += ax) {
- ... (30 more removed lines; see GitHub link above)
+       get isDirty() {
+         return this._isDirty
```

#### 22. `bundles/bloxd.io/chunks/js/675.js` (Changed code · before: `L456-L654` → after: `L310-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70) · [After (L310-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/675.js#L310-L311) · [Before (L456-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/675.js#L456-L654)

```diff
-       return kx
-     }
- 
-     function xp(xx) {
-       return new DataView(xx.array.buffer, xx.offset.value, xx.size)
-     }
- 
-     function pp(xx) {
-       const px = xx.viewer.buffer.slice(xx.offset.value, xx.offset.value + xx.size),
-         gx = new Uint8Array(function(xx) {
-           let px = xx.byteLength;
-           const gx = [];
-           let Zx = 0;
-           const Px = new DataView(xx);
-           for (; px > 0;) {
-             const xx = Px.getInt8(Zx++);
- ... (183 more removed lines; see GitHub link above)
+       get useRGBAIfASTCBC7NotAvailableWhenUASTC() {
+         return this._useRGBAIfASTCBC7NotAvailableWhenUASTC
```

#### 23. `bundles/bloxd.io/chunks/js/675.js` (Changed code · before: `L656-L670` → after: `L313-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70) · [After (L313-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/675.js#L313-L314) · [Before (L656-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/675.js#L656-L670)

```diff
-       if (1 === Px.type) switch (Zx) {
-         case Up.Float:
-           Px.getter = ex, Px.inputSize = zx;
-           break;
-         case Up.HalfFloat:
-           Px.getter = Tx, Px.inputSize = zx
-       } else {
-         if (2 !== Px.type) throw new Error("Unsupported pixelType " + Px.type + " for " + xx.compression);
-         switch (Zx) {
-           case Up.Float:
-             Px.getter = Bx, Px.inputSize = Fx;
-             break;
-           case Up.HalfFloat:
-             Px.getter = Xx, Px.inputSize = Fx
-         }
+       set useRGBAIfASTCBC7NotAvailableWhenUASTC(PP) {
+         this._useRGBAIfASTCBC7NotAvailableWhenUASTC !== PP && (this._useRGBAIfASTCBC7NotAvailableWhenUASTC = PP, this._isDirty = !0)
```

#### 24. `bundles/bloxd.io/chunks/js/675.js` (Changed code · before: `L672-L714` → after: `L316-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70) · [After (L316-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/675.js#L316-L356) · [Before (L672-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/675.js#L672-L714)

```diff
-       Px.blockCount = Px.height / Px.scanlineBlockSize;
-       for (let Fx = 0; Fx < Px.blockCount; Fx++) Hx(px, gx);
-       const fx = Px.width * Px.height * Px.outputChannels;
-       switch (Zx) {
-         case Up.Float:
-           Px.byteArray = new Float32Array(fx), Px.textureType = 1, bx && Px.byteArray.fill(1, 0, fx);
-           break;
-         case Up.HalfFloat:
-           Px.byteArray = new Uint16Array(fx), Px.textureType = 2, bx && Px.byteArray.fill(15360, 0, fx);
-           break;
-         default:
-           throw new Error("Unsupported type: " + Zx)
-       }
-       let kx = 0;
-       for (const Fx of xx.channels) void 0 !== Px.decodeChannels[Fx.name] && (Px.channelLineOffsets[Fx.name] = kx * Px.width), kx += 2 * Fx.pixelType;
-       return Px.bytesPerLine = Px.width * kx, Px.outLineWidth = Px.width * Px.outputChannels, "INCREASING_Y" === xx.lineOrder ? Px.scanOrder = xx => xx : Px.scanOrder = xx => Px.height - 1 - xx, 4 == Px.outputChannels ? (Px.format = 5, Px.linearSpace = !0) : (Px.format = 6, Px.li … [truncated]
- ... (27 more removed lines; see GitHub link above)
+       get useRGBAIfOnlyBC1BC3AvailableWhenUASTC() {
+         return this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC
+       }
+       set useRGBAIfOnlyBC1BC3AvailableWhenUASTC(PP) {
+         this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC !== PP && (this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = PP, this._isDirty = !0)
+       }
+       get forceRGBA() {
+         return this._forceRGBA
+       }
+       set forceRGBA(PP) {
+         this._forceRGBA !== PP && (this._forceRGBA = PP, this._isDirty = !0)
+       }
+       get forceR8() {
+         return this._forceR8
+       }
+       set forceR8(PP) {
+ ... (25 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/675.js` (Changed code · before: `L717` → after: `L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70) · [After (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/675.js#L359) · [Before (L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/675.js#L717)

```diff
-         }
+         }), this._ktx2DecoderOptions = PP, PP
```

#### 26. `bundles/bloxd.io/chunks/js/675.js` (Changed code · before: `L719-L720` → after: `L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70) · [After (L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/675.js#L361) · [Before (L719-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/675.js#L719-L720)

```diff
-     }
-     Fp.DefaultOutputType = Up.HalfFloat, Fp.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
+     };
```

#### 27. `bundles/bloxd.io/chunks/js/675.js` (Changed code · before: `L725-L726` → after: `L366-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70) · [After (L366-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/675.js#L366-L374) · [Before (L725-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/675.js#L725-L726)

```diff
-       loadCubeData(xx, px, gx, Zx, Px) {
-         throw ".exr not supported in Cube."
+       loadCubeData(PP, JP, RP, AP) {
+         if (Array.isArray(PP)) return;
+         JP._invertVScale = !JP.invertY;
+         const sP = JP.Ky(),
+           SP = new fP(PP, 6),
+           GP = vP(SP.glInternalFormat);
+         null !== GP ? (JP.format = GP, JP._useSRGBBuffer = sP._getUseSRGBBuffer(!0, !JP.generateMipMaps), JP._gammaSpace = !0) : JP.format = SP.glInternalFormat;
+         const lP = SP.numberOfMipmapLevels > 1 && JP.generateMipMaps;
+         sP._unpackFlipY(!0), SP.uploadLevels(JP, JP.generateMipMaps), JP.width = SP.pixelWidth, JP.height = SP.pixelHeight, sP._setCubeMapTextureParams(JP, lP, SP.numberOfMipmapLevels - 1), JP.isReady = !0, JP.onLoadedObservable.notifyObservers(JP), JP.onLoadedObservable.clear(), … [truncated]
```

#### 28. `bundles/bloxd.io/chunks/js/675.js` (Changed code · before: `L728-L740` → after: `L376-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70) · [After (L376-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/675.js#L376-L423) · [Before (L728-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/675.js#L728-L740)

```diff
-       loadData(xx, px, gx) {
-         const Px = new DataView(xx.buffer),
-           Ux = {
-             value: 0
-           },
-           bx = Kx(Px, Ux);
-         fp(bx, Px, Ux, Fp.DefaultOutputType).then((xx => {
-           zp(xx, bx, Px, Ux);
-           const Zx = bx.dataWindow.xMax - bx.dataWindow.xMin + 1,
-             Fx = bx.dataWindow.yMax - bx.dataWindow.yMin + 1;
-           gx(Zx, Fx, px.generateMipMaps, !1, (() => {
-             const gx = px.uN();
-             px.format = bx.format, px.type = xx.textureType, px.invertY = !1, px._gammaSpace = !bx.linearSpace, xx.byteArray && gx._uploadDataToTextureDirectly(px, xx.byteArray, 0, 0, void 0, !0)
+       loadData(PP, JP, RP, sP) {
+         if (fP.IsValid(PP)) {
+           JP._invertVScale = !JP.invertY;
+           const AP = new fP(PP, 1),
+             sP = vP(AP.glInternalFormat);
+           null !== sP ? (JP.format = sP, JP._useSRGBBuffer = JP.Ky()._getUseSRGBBuffer(!0, !JP.generateMipMaps), JP._gammaSpace = !0) : JP.format = AP.glInternalFormat, RP(AP.pixelWidth, AP.pixelHeight, JP.generateMipMaps, !0, (() => {
+             AP.uploadLevels(JP, JP.generateMipMaps)
+           }), AP.isInvalid)
+         } else if (jP.IsValid(PP)) {
+           new jP(JP.Ky())._uploadAsync(PP, JP, sP).then((() => {
+             RP(JP.width, JP.height, JP.generateMipMaps, !0, (() => {}), !1)
+           }), (PP => {
+             AP.e.Warn(`Failed to load KTX2 texture data: ${PP.message}`), RP(0, 0, !1, !1, (() => {}), !0)
+           }))
+         } else AP.e.Error("texture missing KTX identifier"), RP(0, 0, !1, !1, (() => {}), !0)
+       }
+ ... (32 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/675.js` (Changed code · before: `L747-L770` → after: `L428-L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70R428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70) · [After (L428-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/675.js#L428-L431) · [Before (L747-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/675.js#L747-L770)

```diff
-     async function sp(xx) {
-       const px = new DataView(xx),
-         gx = {
-           value: 0
-         },
-         Px = Kx(px, gx);
-       try {
-         const xx = await fp(Px, px, gx, Up.Float);
-         return zp(xx, Px, px, gx), xx.byteArray ? {
-           width: Px.dataWindow.xMax - Px.dataWindow.xMin + 1,
-           height: Px.dataWindow.yMax - Px.dataWindow.yMin + 1,
-           data: new Float32Array(xx.byteArray)
-         } : (Zx.c.Error("Failed to decode EXR data: No byte array available."), {
-           width: 0,
-           height: 0,
-           data: null
- ... (8 more removed lines; see GitHub link above)
+     class fP extends AP {
+       constructor(PP, JP) {
+         let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fP.DefaultOptions;
+         super([]), this._maxWorkers = PP, this._createWorkerAsync = JP, this._options = RP
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/676.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/676.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c7d25d8ee537145c7fb4f33eccc682b964f4a595f75853953766b2ca2c8a3c4f)

#### 1. `bundles/bloxd.io/chunks/js/676.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c7d25d8ee537145c7fb4f33eccc682b964f4a595f75853953766b2ca2c8a3c4fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c7d25d8ee537145c7fb4f33eccc682b964f4a595f75853953766b2ca2c8a3c4f) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/676.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/676.js#L4-L6)

```diff
-   57444: (xx, px, gx) => {
-     gx.d(px, {
-       b: () => bx
+   57918: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       _TGATextureLoader: () => GP
```

#### 2. `bundles/bloxd.io/chunks/js/676.js` (Changed code · before: `L8-L11` → after: `L8-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c7d25d8ee537145c7fb4f33eccc682b964f4a595f75853953766b2ca2c8a3c4fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c7d25d8ee537145c7fb4f33eccc682b964f4a595f75853953766b2ca2c8a3c4f) · [After (L8-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/676.js#L8-L86) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/676.js#L8-L11)

```diff
-     var Zx = gx(43975);
-     const Px = "bumpVertex",
-       Ux = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL)\nvec3 tbnNormal=normalize(normalUpdated);vec3 tbnTangent=normalize(tangentUpdated.xyz);vec3 tbnBitangent=cross(tbnNormal,tbnTangent)*tang … [truncated]
-     Zx.e.IncludesShadersStore[Px] || (Zx.e.IncludesShadersStore[Px] = Ux);
+     var AP = RP(42702);
+ 
+     function fP(PP) {
+       let JP = 0;
+       return {
+         id_length: PP[JP++],
+         colormap_type: PP[JP++],
+         image_type: PP[JP++],
+         colormap_index: PP[JP++] | PP[JP++] << 8,
+         colormap_length: PP[JP++] | PP[JP++] << 8,
+         colormap_size: PP[JP++],
+         origin: [PP[JP++] | PP[JP++] << 8, PP[JP++] | PP[JP++] << 8],
+         width: PP[JP++] | PP[JP++] << 8,
+         height: PP[JP++] | PP[JP++] << 8,
+         pixel_size: PP[JP++],
+         flags: PP[17]
+ ... (63 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/676.js` (Changed code · before: `L13-L55` → after: `L88-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c7d25d8ee537145c7fb4f33eccc682b964f4a595f75853953766b2ca2c8a3c4fR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c7d25d8ee537145c7fb4f33eccc682b964f4a595f75853953766b2ca2c8a3c4f) · [After (L88-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/676.js#L88-L156) · [Before (L13-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/676.js#L13-L55)

```diff
-       name: Px,
-       shader: Ux
-     }
-   },
-   57367: (xx, px, gx) => {
-     gx.d(px, {
-       d: () => bx
-     });
-     var Zx = gx(43975);
-     const Px = "bumpVertexDeclaration",
-       Ux = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL) \nvarying mat3 vTBN;\n#endif\n#endif\n";
-     Zx.e.IncludesShadersStore[Px] || (Zx.e.IncludesShadersStore[Px] = Ux);
-     const bx = {
-       name: Px,
-       shader: Ux
-     }
- ... (27 more removed lines; see GitHub link above)
+       GetTGAHeader: fP,
+       UploadContent: sP,
+       _getImageData8bits: function(PP, JP, RP, AP, fP, sP, SP, GP, lP) {
+         const wP = RP,
+           IP = JP,
+           gP = PP.width,
+           jP = PP.height;
+         let vP, yP, zP, pP = 0;
+         const xP = new Uint8Array(gP * jP * 4);
+         for (zP = AP; zP !== sP; zP += fP)
+           for (yP = SP; yP !== lP; yP += GP, pP++) vP = wP[pP], xP[4 * (yP + gP * zP) + 3] = 255, xP[4 * (yP + gP * zP) + 2] = IP[3 * vP + 0], xP[4 * (yP + gP * zP) + 1] = IP[3 * vP + 1], xP[4 * (yP + gP * zP) + 0] = IP[3 * vP + 2];
+         return xP
+       },
+       _getImageData16bits: function(PP, JP, RP, AP, fP, sP, SP, GP, lP) {
+         const wP = RP,
+           IP = PP.width,
+ ... (53 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/676.js` (Changed code · before: `L57-L104` → after: `L158-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c7d25d8ee537145c7fb4f33eccc682b964f4a595f75853953766b2ca2c8a3c4fR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c7d25d8ee537145c7fb4f33eccc682b964f4a595f75853953766b2ca2c8a3c4f) · [After (L158-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/676.js#L158-L171) · [Before (L57-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/676.js#L57-L104)

```diff
-     var fx = gx(57312),
-       zx = gx(57320),
-       kx = gx(57327),
-       sx = gx(57331),
-       ax = gx(57338),
-       wx = gx(57340),
-       Nx = gx(57344),
-       lx = gx(57350),
-       Ix = gx(57352),
-       cx = gx(57358),
-       vx = gx(57361),
-       dx = gx(57367),
-       Yx = gx(57373),
-       qx = gx(57377),
-       hx = gx(57382),
-       nx = gx(57388),
- ... (32 more removed lines; see GitHub link above)
+     class GP {
+       constructor() {
+         this.supportCascades = !1
+       }
+       loadCubeData() {
+         throw ".env not supported in Cube."
+       }
+       loadData(PP, JP, RP) {
+         const AP = new Uint8Array(PP.buffer, PP.byteOffset, PP.byteLength),
+           SP = fP(AP);
+         RP(SP.width, SP.height, JP.generateMipMaps, !1, (() => {
+           sP(JP, AP)
+         }))
+       }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/677.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/677.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3f)

#### 1. `bundles/bloxd.io/chunks/js/677.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3f) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/677.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/677.js#L4-L6)

```diff
-   57420: (xx, px, gx) => {
-     gx.d(px, {
-       e: () => bx
+   57923: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       ReadExrDataAsync: () => gJ,
+       _ExrTextureLoader: () => IJ
```

#### 2. `bundles/bloxd.io/chunks/js/677.js` (Changed code · before: `L8-L404` → after: `L9-L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3fR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3f) · [After (L9-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/677.js#L9-L771) · [Before (L8-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/677.js#L8-L404)

```diff
-     var Zx = gx(43975);
-     const Px = "bakedVertexAnimation",
-       Ux = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
-     Zx.e.IncludesShadersStore[Px] || (Zx.e.IncludesShadersStore[Px] = Ux);
-     const bx = {
-       name: Px,
-       shader: Ux
-     }
-   },
-   57344: (xx, px, gx) => {
-     gx.d(px, {
-       c: () => bx
-     });
-     var Zx = gx(43975);
-     const Px = "bakedVertexAnimationDeclaration",
-       Ux = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
- ... (381 more removed lines; see GitHub link above)
+     var AP = RP(42702),
+       fP = RP(41003),
+       sP = RP(44618);
+     const SP = 4,
+       GP = 4,
+       lP = 1,
+       wP = 2,
+       IP = 8,
+       gP = 65536,
+       jP = gP >> 3,
+       vP = 14,
+       yP = 65537,
+       zP = 1 << vP,
+       pP = zP - 1,
+       xP = 59,
+       LP = 63,
+ ... (747 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/678.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/678.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3f)

#### 1. `bundles/bloxd.io/chunks/js/678.js` (Changed code · before: `L4-L95` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/678.js#L4) · [Before (L4-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/678.js#L4-L95)

```diff
-   57480: (xx, px, gx) => {
-     gx.d(px, {
-       b: () => bx
-     });
-     var Zx = gx(43975);
-     const Px = "decalFragmentDeclaration",
-       Ux = "#ifdef DECAL\nuniform vec4 vDecalInfos;\n#endif\n";
-     Zx.e.IncludesShadersStore[Px] || (Zx.e.IncludesShadersStore[Px] = Ux);
-     const bx = {
-       name: Px,
-       shader: Ux
-     }
-   },
-   57595: (xx, px, gx) => {
-     gx.d(px, {
-       d: () => bx
- ... (76 more removed lines; see GitHub link above)
+   58099: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/678.js` (Changed code · before: `L99-L102` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3f) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/678.js#L8-L11) · [Before (L99-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/678.js#L99-L102)

```diff
-     var Zx = gx(43975);
-     const Px = "oitDeclaration",
-       Ux = "#ifdef ORDER_INDEPENDENT_TRANSPARENCY\n#extension GL_EXT_draw_buffers : require\nlayout(location=0) out vec2 depth; \nlayout(location=1) out vec4 frontColor;layout(location=2) out vec4 backColor;\n#define MAX_DEPTH 99999.0\nhighp vec4 gl_FragColor;uniform sampler2D oi … [truncated]
-     Zx.e.IncludesShadersStore[Px] || (Zx.e.IncludesShadersStore[Px] = Ux);
+     var AP = RP(44399);
+     const fP = "bumpVertex",
+       sP = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL)\nvec3 tbnNormal=normalize(normalUpdated);vec3 tbnTangent=normalize(tangentUpdated.xyz);vec3 tbnBitangent=cross(tbnNormal,tbnTangent)*tang … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 3. `bundles/bloxd.io/chunks/js/678.js` (Changed code · before: `L108` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3fR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3f) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/678.js#L17) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/678.js#L108)

```diff
-   57622: (xx, px, gx) => {
+   57996: (PP, JP, RP) => {
```

#### 4. `bundles/bloxd.io/chunks/js/678.js` (Changed code · before: `L110` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3fR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3f) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/678.js#L19) · [Before (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/678.js#L110)

```diff
-       b: () => bx
+       e: () => SP
```

#### 5. `bundles/bloxd.io/chunks/js/678.js` (Changed code · before: `L112-L115` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3fR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3f) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/678.js#L21-L24) · [Before (L112-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/678.js#L112-L115)

```diff
-     var Zx = gx(43975);
-     const Px = "oitFragment",
-       Ux = "#ifdef ORDER_INDEPENDENT_TRANSPARENCY\nfloat fragDepth=gl_FragCoord.z; \n#ifdef ORDER_INDEPENDENT_TRANSPARENCY_16BITS\nuint halfFloat=packHalf2x16(vec2(fragDepth));vec2 full=unpackHalf2x16(halfFloat);fragDepth=full.x;\n#endif\nivec2 fragCoord=ivec2(gl_FragCoord.xy);ve … [truncated]
-     Zx.e.IncludesShadersStore[Px] || (Zx.e.IncludesShadersStore[Px] = Ux);
+     var AP = RP(44399);
+     const fP = "bumpVertexDeclaration",
+       sP = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL) \nvarying mat3 vTBN;\n#endif\n#endif\n";
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 6. `bundles/bloxd.io/chunks/js/678.js` (Changed code · before: `L121` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3fR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3f) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/678.js#L30) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/678.js#L121)

```diff
-   57534: (xx, px, gx) => {
+   57947: (PP, JP, RP) => {
```

#### 7. `bundles/bloxd.io/chunks/js/678.js` (Changed code · before: `L125-L128` → after: `L34-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3fR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3f) · [After (L34-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/678.js#L34-L38) · [Before (L125-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/678.js#L125-L128)

```diff
-     var Zx = gx(43975);
-     const Px = "reflectionFunction",
-       Ux = "vec3 computeFixedEquirectangularCoords(vec4 worldPos,vec3 worldNormal,vec3 direction)\n{float lon=atan(direction.z,direction.x);float lat=acos(direction.y);vec2 sphereCoords=vec2(lon,lat)*RECIPROCAL_PI2*2.0;float s=sphereCoords.x*0.5+0.5;float t=sphereCoords.y;return  … [truncated]
-     Zx.e.IncludesShadersStore[Px] || (Zx.e.IncludesShadersStore[Px] = Ux);
+     var AP = RP(44399);
+     RP(57942), RP(57945);
+     const fP = "defaultUboDeclaration",
+       sP = "layout(std140,column_major) uniform;uniform Material\n{vec4 diffuseLeftColor;vec4 diffuseRightColor;vec4 opacityParts;vec4 reflectionLeftColor;vec4 reflectionRightColor;vec4 refractionLeftColor;vec4 refractionRightColor;vec4 emissiveLeftColor;vec4 emissiveRightColor;v … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 8. `bundles/bloxd.io/chunks/js/678.js` (Changed code · before: `L134-L149` → after: `L44-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3fR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3f) · [After (L44-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/678.js#L44-L46) · [Before (L134-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/678.js#L134-L149)

```diff
-   57525: (xx, px, gx) => {
-     gx.d(px, {
-       b: () => bx
-     });
-     var Zx = gx(43975);
-     const Px = "samplerFragmentDeclaration",
-       Ux = "#ifdef _DEFINENAME_\n#if _DEFINENAME_DIRECTUV==1\n#define v_VARYINGNAME_UV vMainUV1\n#elif _DEFINENAME_DIRECTUV==2\n#define v_VARYINGNAME_UV vMainUV2\n#elif _DEFINENAME_DIRECTUV==3\n#define v_VARYINGNAME_UV vMainUV3\n#elif _DEFINENAME_DIRECTUV==4\n#define v_VARYINGNAM … [truncated]
-     Zx.e.IncludesShadersStore[Px] || (Zx.e.IncludesShadersStore[Px] = Ux);
-     const bx = {
-       name: Px,
-       shader: Ux
-     }
-   },
-   57312: (xx, px, gx) => {
-     gx.d(px, {
-       b: () => bx
+   57931: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       defaultVertexShader: () => tP
```

#### 9. `bundles/bloxd.io/chunks/js/678.js` (Changed code · before: `L151-L154` → after: `L48-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3fR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3f) · [After (L48-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/678.js#L48-L52) · [Before (L151-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/678.js#L151-L154)

```diff
-     var Zx = gx(43975);
-     const Px = "sceneUboDeclaration",
-       Ux = "layout(std140,column_major) uniform;uniform Scene {mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nmat4 view;mat4 projection;vec4 vEyePosition;mat4 inverseProjection;};\n";
-     Zx.e.IncludesShadersStore[Px] || (Zx.e.IncludesShadersStore[Px] = Ux);
+     var AP = RP(44399),
+       fP = RP(57935);
+     const sP = "defaultVertexDeclaration",
+       SP = "uniform mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nuniform mat4 view;\n#ifdef DIFFUSE\nuniform mat4 diffuseMatrix;uniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform mat4 ambientMatrix;uniform vec2 vAmbientInfos;\n#endif\n#ifdef O … [truncated]
+     AP.c.IncludesShadersStore[sP] || (AP.c.IncludesShadersStore[sP] = SP);
```

#### 10. `bundles/bloxd.io/chunks/js/678.js` (Changed code · before: `L158-L167` → after: `L56-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3fR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3f) · [After (L56-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/678.js#L56-L91) · [Before (L158-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/678.js#L158-L167)

```diff
-     }
-   },
-   57522: (xx, px, gx) => {
-     gx.d(px, {
-       d: () => bx
-     });
-     var Zx = gx(43975);
-     const Px = "shadowsFragmentFunctions",
-       Ux = "#ifdef SHADOWS\n#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)\n#define TEXTUREFUNC(s,c,l) texture2DLodEXT(s,c,l)\n#else\n#define TEXTUREFUNC(s,c,b) texture2D(s,c,b)\n#endif\n#ifndef SHADOWFLOAT\nfloat unpack(vec4 color)\n{const vec4 bit_shift=vec4(1.0/(255 … [truncated]
-     Zx.e.IncludesShadersStore[Px] || (Zx.e.IncludesShadersStore[Px] = Ux);
+     };
+     var lP = RP(57942),
+       wP = RP(57945),
+       IP = RP(57947),
+       gP = RP(57949),
+       jP = RP(57957),
+       vP = RP(57962),
+       yP = RP(57964),
+       zP = RP(57967),
+       pP = RP(57976),
+       xP = RP(57983),
+       LP = RP(57990),
+       HP = RP(57996),
+       ZP = RP(58e3),
+       nP = RP(58009),
+       DP = RP(58014),
+ ... (20 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/678.js` (Changed code · before: `L171-L180` → after: `L95-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3fR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f538967250f7f01b28112534d86fac580610ec67a0d4f28b2ff09db2c5810e3f) · [After (L95-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/678.js#L95-L101) · [Before (L171-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/678.js#L171-L180)

```diff
-     }
-   },
-   57550: (xx, px, gx) => {
-     gx.d(px, {
-       b: () => bx
-     });
-     var Zx = gx(43975);
-     const Px = "textureRepetitionFunctions",
-       Ux = "#if TEXTURE_REPETITION_MODE>0\nvec4 _texRepHash4(vec2 p) {return fract(sin(vec4(\n1.0+dot(p,vec2(37.0,17.0)),\n2.0+dot(p,vec2(11.0,47.0)),\n3.0+dot(p,vec2(41.0,29.0)),\n4.0+dot(p,vec2(23.0,31.0))\n))*103.0);}\n#endif\n#if TEXTURE_REPETITION_MODE==1\nvec4 _texRepSample … [truncated]
-     Zx.e.IncludesShadersStore[Px] || (Zx.e.IncludesShadersStore[Px] = Ux);
+     };
+     var QP = RP(58132);
+     const CP = "defaultVertexShader",
+       MP = "#define CUSTOM_VERTEX_EXTENSION\n#include<__decl__defaultVertex>\n#define CUSTOM_VERTEX_BEGIN\nattribute vec3 position;\n#ifdef NORMAL\nattribute vec3 normal;\n#endif\n#ifdef TANGENT\nattribute vec4 tangent;\n#endif\n#ifdef UV1\nattribute vec2 uv;\n#endif\n#include<uv … [truncated]
+     AP.c.ShadersStore[CP] || (AP.c.ShadersStore[CP] = MP);
+     const UP = [fP.c, GP, lP.e, wP.c, IP.c, gP.b, jP.c, vP.c, yP.e, zP.b, pP.d, xP.b, LP.d, HP.e, ZP.d, nP.c, DP.c, TP.c, hP.e, aP.c, YP.b, iP.e, WP.e, mP.b, OP.e, rP.b, XP.d, oP.b, NP.d, cP.c, FP.d, kP.c, qP.e, eP.e, BP, QP.e];
+     for (const bP of UP) AP.c.IncludesShadersStore[bP.name] || (AP.c.IncludesShadersStore[bP.name] = bP.shader);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/679.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/679.js` (52 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72)

#### 1. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/679.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/679.js#L4)

```diff
-   57585: (xx, px, gx) => {
+   58070: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/679.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/679.js#L8-L11)

```diff
-     var Zx = gx(43975);
-     const Px = "bumpFragment",
-       Ux = "vec2 uvOffset=vec2(0.0,0.0);\n#if defined(BUMP) || defined(PARALLAX) || defined(DETAIL)\n#ifdef NORMALXYSCALE\nfloat normalScale=1.0;\n#elif defined(BUMP)\nfloat normalScale=vBumpInfos.y;\n#else\nfloat normalScale=1.0;\n#endif\n#if defined(TANGENT) && defined(NORMAL)\ … [truncated]
-     Zx.e.IncludesShadersStore[Px] || (Zx.e.IncludesShadersStore[Px] = Ux);
+     var AP = RP(44399);
+     const fP = "bakedVertexAnimation",
+       sP = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 3. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/679.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/679.js#L17)

```diff
-   57560: (xx, px, gx) => {
+   57964: (PP, JP, RP) => {
```

#### 4. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L21-L25` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/679.js#L21-L24) · [Before (L21-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/679.js#L21-L25)

```diff
-     var Zx = gx(43975);
-     gx(57525);
-     const Px = "bumpFragmentFunctions",
-       Ux = "#if defined(BUMP)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,BUMP,_VARYINGNAME_,Bump,_SAMPLERNAME_,bump)\n#endif\n#if defined(DETAIL)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,DETAIL,_VARYINGNAME_,Detail,_SAMPLERNAME_,detail)\n#endif\n#if defined(BUMP … [truncated]
-     Zx.e.IncludesShadersStore[Px] || (Zx.e.IncludesShadersStore[Px] = Ux);
+     var AP = RP(44399);
+     const fP = "bakedVertexAnimationDeclaration",
+       sP = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 5. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L31` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/679.js#L30) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/679.js#L31)

```diff
-   57554: (xx, px, gx) => {
+   57962: (PP, JP, RP) => {
```

#### 6. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L35-L38` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/679.js#L34-L37) · [Before (L35-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/679.js#L35-L38)

```diff
-     var Zx = gx(43975);
-     const Px = "bumpFragmentMainFunctions",
-       Ux = "#ifndef TEXRD_DEFINED\n#define TEXRD(s,uv) texture2D(s,uv)\n#define TEXRD_DEFINED\n#endif\n#if defined(BUMP) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC) || defined(DETAIL)\n#if defined(TANGENT) && defined(NORMAL) \nvarying mat3 vTBN;\n#endif\n#ifdef OBJECTSPACE … [truncated]
-     Zx.e.IncludesShadersStore[Px] || (Zx.e.IncludesShadersStore[Px] = Ux);
+     var AP = RP(44399);
+     const fP = "bonesDeclaration",
+       sP = "#if NUM_BONE_INFLUENCERS>0\nattribute vec4 matricesIndices;attribute vec4 matricesWeights;\n#if NUM_BONE_INFLUENCERS>4\nattribute vec4 matricesIndicesExtra;attribute vec4 matricesWeightsExtra;\n#endif\n#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#ifdef BONETEXTURE\nunifor … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 7. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L44` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/679.js#L43) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/679.js#L44)

```diff
-   57580: (xx, px, gx) => {
+   58064: (PP, JP, RP) => {
```

#### 8. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L48-L51` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/679.js#L47-L50) · [Before (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/679.js#L48-L51)

```diff
-     var Zx = gx(43975);
-     const Px = "clipPlaneFragment",
-       Ux = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
-     Zx.e.IncludesShadersStore[Px] || (Zx.e.IncludesShadersStore[Px] = Ux);
+     var AP = RP(44399);
+     const fP = "bonesVertex",
+       sP = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nmat4 influence;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,matricesIndices[0])*matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluence+=readMatrixFromRawSampler(boneSampler … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 9. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L57` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/679.js#L56) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/679.js#L57)

```diff
-   57562: (xx, px, gx) => {
+   58103: (PP, JP, RP) => {
```

#### 10. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L61-L64` → after: `L60-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/679.js#L60-L63) · [Before (L61-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/679.js#L61-L64)

```diff
-     var Zx = gx(43975);
-     const Px = "clipPlaneFragmentDeclaration",
-       Ux = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
-     Zx.e.IncludesShadersStore[Px] || (Zx.e.IncludesShadersStore[Px] = Ux);
+     var AP = RP(44399);
+     const fP = "clipPlaneVertex",
+       sP = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 11. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L70` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/679.js#L69) · [Before (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/679.js#L70)

```diff
-   57338: (xx, px, gx) => {
+   58e3: (PP, JP, RP) => {
```

#### 12. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L72` → after: `L71-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L71-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/679.js#L71-L84) · [Before (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/679.js#L72)

```diff
-       e: () => bx
+       d: () => SP
+     });
+     var AP = RP(44399);
+     const fP = "clipPlaneVertexDeclaration",
+       sP = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
+     const SP = {
+       name: fP,
+       shader: sP
+     }
+   },
+   57935: (PP, JP, RP) => {
+     RP.d(JP, {
+       c: () => SP
```

#### 13. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L74` → after: `L86-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L86-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/679.js#L86-L125) · [Before (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/679.js#L74)

```diff
-     var Zx = gx(43975);
+     var AP = RP(44399);
+     const fP = "decalVertexDeclaration",
+       sP = "#ifdef DECAL\nuniform vec4 vDecalInfos;uniform mat4 decalMatrix;\n#endif\n";
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
+     const SP = {
+       name: fP,
+       shader: sP
+     }
+   },
+   58111: (PP, JP, RP) => {
+     RP.d(JP, {
+       c: () => SP
+     });
+     var AP = RP(44399);
+     const fP = "fogVertex",
+       sP = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
+ ... (24 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L77` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/679.js#L128) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/679.js#L77)

```diff
-     Zx.e.IncludesShadersStore[Px] || (Zx.e.IncludesShadersStore[Px] = Ux);
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 15. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L83` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/679.js#L134) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/679.js#L83)

```diff
-   57484: (xx, px, gx) => {
+   57967: (PP, JP, RP) => {
```

#### 16. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L85` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/679.js#L136) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/679.js#L85)

```diff
-       e: () => bx
+       b: () => SP
```

#### 17. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L87-L90` → after: `L138-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L138-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/679.js#L138-L141) · [Before (L87-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/679.js#L87-L90)

```diff
-     var Zx = gx(43975);
-     const Px = "objectIdFunctions",
-       Ux = "highp vec4 encodeObjectId(highp float objectId) {\n#ifdef PREPASS_OBJECT_ID_R8\nreturn vec4(objectId/255.0,0.0,0.0,1.0);\n#else\nhighp float id=floor(objectId);highp vec3 encodedId=vec3(\nfloor(mod(id,16777216.0)/65536.0),\nfloor(mod(id,65536.0)/256.0),\nmod(id,256.0) … [truncated]
-     Zx.e.IncludesShadersStore[Px] || (Zx.e.IncludesShadersStore[Px] = Ux);
+     var AP = RP(44399);
+     const fP = "instancesDeclaration",
+       sP = "#ifdef INSTANCES\nattribute vec4 world0;attribute vec4 world1;attribute vec4 world2;attribute vec4 world3;\n#ifdef INSTANCESCOLOR\nattribute vec4 instanceColor;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform mat4 world;\n#endif\n#if defined(VELOC … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 18. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L96` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/679.js#L147) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/679.js#L96)

```diff
-   68113: (xx, px, gx) => {
+   58055: (PP, JP, RP) => {
```

#### 19. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L98` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/679.js#L149) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/679.js#L98)

```diff
-       e: () => bx
+       b: () => SP
```

#### 20. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L100-L103` → after: `L151-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L151-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/679.js#L151-L154) · [Before (L100-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/679.js#L100-L103)

```diff
-     var Zx = gx(43975);
-     const Px = "openpbrDielectricReflectance",
-       Ux = "struct ReflectanceParams\n{float F0;float F90;vec3 coloredF0;vec3 coloredF90;};\n#define pbr_inline\nReflectanceParams dielectricReflectance(\nin float insideIOR,in float outsideIOR,in vec3 specularColor,in float specularWeight\n)\n{ReflectanceParams outParams;float d … [truncated]
-     Zx.e.IncludesShadersStore[Px] || (Zx.e.IncludesShadersStore[Px] = Ux);
+     var AP = RP(44399);
+     const fP = "instancesVertex",
+       sP = "#ifdef INSTANCES\nmat4 finalWorld=mat4(world0,world1,world2,world3);\n#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)\nmat4 finalPreviousWorld=mat4(previousWorld0,previousWorld1,\npreviousWorld2,previo … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 21. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L109` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/679.js#L160) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/679.js#L109)

```diff
-   68119: (xx, px, gx) => {
+   58014: (PP, JP, RP) => {
```

#### 22. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L111` → after: `L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/679.js#L162) · [Before (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/679.js#L111)

```diff
-       e: () => bx
+       c: () => SP
```

#### 23. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L113-L116` → after: `L164-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L164-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/679.js#L164-L167) · [Before (L113-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/679.js#L113-L116)

```diff
-     var Zx = gx(43975);
-     const Px = "openpbrGeometryInfo",
-       Ux = "struct geometryInfoOutParams\n{float NdotV;float NdotVUnclamped;vec3 environmentBrdf;float horizonOcclusion;};struct geometryInfoAnisoOutParams\n{float NdotV;float NdotVUnclamped;vec3 environmentBrdf;float horizonOcclusion;float anisotropy;vec3 anisotropicTangent;vec3 … [truncated]
-     Zx.e.IncludesShadersStore[Px] || (Zx.e.IncludesShadersStore[Px] = Ux);
+     var AP = RP(44399);
+     const fP = "lightVxFragmentDeclaration",
+       sP = "#ifdef LIGHT{X}\nuniform vec4 vLightData{X};uniform vec4 vLightDiffuse{X};\n#ifdef SPECULARTERM\nuniform vec4 vLightSpecular{X};\n#else\nvec4 vLightSpecular{X}=vec4(0.);\n#endif\n#ifdef SHADOW{X}\n#ifdef SHADOWCSM{X}\nuniform mat4 lightMatrix{X}[SHADOWCSMNUM_CASCADES{ … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 24. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L122` → after: `L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/679.js#L173) · [Before (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/679.js#L122)

```diff
-   68124: (xx, px, gx) => {
+   58021: (PP, JP, RP) => {
```

#### 25. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L126-L129` → after: `L177-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L177-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/679.js#L177-L180) · [Before (L126-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/679.js#L126-L129)

```diff
-     var Zx = gx(43975);
-     const Px = "openpbrIblFunctions",
-       Ux = "#ifdef REFLECTION\nvec3 sampleIrradiance(\nin vec3 surfaceNormal\n#if defined(NORMAL) && defined(USESPHERICALINVERTEX)\n,in vec3 vEnvironmentIrradianceSH\n#endif\n#if (defined(USESPHERICALFROMREFLECTIONMAP) && (!defined(NORMAL) || !defined(USESPHERICALINVERTEX))) || ( … [truncated]
-     Zx.e.IncludesShadersStore[Px] || (Zx.e.IncludesShadersStore[Px] = Ux);
+     var AP = RP(44399);
+     const fP = "lightVxUboDeclaration",
+       sP = "#ifdef LIGHT{X}\nuniform Light{X}\n{vec4 vLightData;vec4 vLightDiffuse;vec4 vLightSpecular;\n#ifdef SPOTLIGHT{X}\nvec4 vLightDirection;vec4 vLightFalloff;\n#elif defined(POINTLIGHT{X})\nvec4 vLightFalloff;\n#elif defined(HEMILIGHT{X})\nvec3 vLightGround;\n#elif define … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 26. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L135` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/679.js#L186) · [Before (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/679.js#L135)

```diff
-   68139: (xx, px, gx) => {
+   58038: (PP, JP, RP) => {
```

#### 27. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L137` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/679.js#L188) · [Before (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/679.js#L137)

```diff
-       c: () => bx
+       b: () => SP
```

#### 28. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L139-L142` → after: `L190-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L190-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/679.js#L190-L193) · [Before (L139-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/679.js#L139-L142)

```diff
-     var Zx = gx(43975);
-     const Px = "openpbrSubsurfaceLayerData",
-       Ux = "float subsurface_weight=vSubsurfaceWeight;vec3 subsurface_color=vSubsurfaceColor.rgb;float subsurface_radius=vSubsurfaceRadius;vec3 subsurface_radius_scale=vSubsurfaceRadiusScale;float subsurface_scatter_anisotropy=clamp(vSubsurfaceScatterAnisotropy,-0.9999,0.9999);\n … [truncated]
-     Zx.e.IncludesShadersStore[Px] || (Zx.e.IncludesShadersStore[Px] = Ux);
+     var AP = RP(44399);
+     const fP = "logDepthDeclaration",
+       sP = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 29. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L148` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/679.js#L199) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/679.js#L148)

```diff
-   68132: (xx, px, gx) => {
+   58132: (PP, JP, RP) => {
```

#### 30. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L152-L155` → after: `L203-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L203-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/679.js#L203-L206) · [Before (L152-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/679.js#L152-L155)

```diff
-     var Zx = gx(43975);
-     const Px = "openpbrTransmissionLayerData",
-       Ux = "float transmission_weight=vTransmissionWeight;vec3 transmission_color=vTransmissionColor.rgb;float transmission_depth=vTransmissionDepth;vec3 transmission_scatter=vTransmissionScatter.rgb;float transmission_scatter_anisotropy=clamp(vTransmissionScatterAnisotropy,-0.99 … [truncated]
-     Zx.e.IncludesShadersStore[Px] || (Zx.e.IncludesShadersStore[Px] = Ux);
+     var AP = RP(44399);
+     const fP = "logDepthVertex",
+       sP = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 31. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L161` → after: `L212-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L212-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/679.js#L212-L225) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/679.js#L161)

```diff
-   67876: (xx, px, gx) => {
+   57983: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => SP
+     });
+     var AP = RP(44399);
+     const fP = "mainUVVaryingDeclaration",
+       sP = "#ifdef MAINUV{X}\nvarying vec2 vMainUV{X};\n#endif\n";
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
+     const SP = {
+       name: fP,
+       shader: sP
+     }
+   },
+   57945: (PP, JP, RP) => {
```

#### 32. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L165-L168` → after: `L229-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L229-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/679.js#L229-L232) · [Before (L165-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/679.js#L165-L168)

```diff
-     var Zx = gx(43975);
-     const Px = "pbrBRDFFunctions",
-       Ux = "#define FRESNEL_MAXIMUM_ON_ROUGH 0.25\n#define BRDF_DIFFUSE_MODEL_EON 0\n#define BRDF_DIFFUSE_MODEL_BURLEY 1\n#define BRDF_DIFFUSE_MODEL_LAMBERT 2\n#define BRDF_DIFFUSE_MODEL_LEGACY 3\n#define DIELECTRIC_SPECULAR_MODEL_GLTF 0\n#define DIELECTRIC_SPECULAR_MODEL_OPENPBR … [truncated]
-     Zx.e.IncludesShadersStore[Px] || (Zx.e.IncludesShadersStore[Px] = Ux);
+     var AP = RP(44399);
+     const fP = "meshUboDeclaration",
+       sP = "#ifdef WEBGL2\nuniform mat4 world;uniform float visibility;\n#else\nlayout(std140,column_major) uniform;uniform Mesh\n{mat4 world;float visibility;};\n#endif\n#define WORLD_UBO\n";
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 33. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L174` → after: `L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/679.js#L238) · [Before (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/679.js#L174)

```diff
-   67907: (xx, px, gx) => {
+   58046: (PP, JP, RP) => {
```

#### 34. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L178-L181` → after: `L242-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L242-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/679.js#L242-L245) · [Before (L178-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/679.js#L178-L181)

```diff
-     var Zx = gx(43975);
-     const Px = "pbrFragmentReflectionDeclaration",
-       Ux = "#ifdef REFLECTION\n#ifdef REFLECTIONMAP_3D\n#define sampleReflection(s,c) textureCube(s,c)\nuniform samplerCube reflectionSampler;\n#ifdef LODBASEDMICROSFURACE\n#define sampleReflectionLod(s,c,l) textureCubeLodEXT(s,c,l)\n#else\nuniform samplerCube reflectionSamplerLo … [truncated]
-     Zx.e.IncludesShadersStore[Px] || (Zx.e.IncludesShadersStore[Px] = Ux);
+     var AP = RP(44399);
+     const fP = "morphTargetsVertex",
+       sP = "#ifdef MORPHTARGETS\n#ifdef MORPHTARGETS_TEXTURE\n#if {X}==0\nfor (int i=0; i<NUM_MORPH_INFLUENCERS; i++) {if (float(i)>=morphTargetCount) break;vertexID=float(gl_VertexID)*morphTargetTextureInfo.x;\n#ifdef MORPHTARGETS_POSITION\npositionUpdated+=(readVector3FromRawSa … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 35. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L187` → after: `L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/679.js#L251) · [Before (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/679.js#L187)

```diff
-   67950: (xx, px, gx) => {
+   58030: (PP, JP, RP) => {
```

#### 36. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L191-L194` → after: `L255-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L255-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/679.js#L255-L258) · [Before (L191-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/679.js#L191-L194)

```diff
-     var Zx = gx(43975);
-     const Px = "pbrIBLFunctions",
-       Ux = "#if defined(REFLECTION) || defined(SS_REFRACTION)\nfloat getLodFromAlphaG(float cubeMapDimensionPixels,float microsurfaceAverageSlope) {float microsurfaceAverageSlopeTexels=cubeMapDimensionPixels*microsurfaceAverageSlope;float lod=log2(microsurfaceAverageSlopeTexels); … [truncated]
-     Zx.e.IncludesShadersStore[Px] || (Zx.e.IncludesShadersStore[Px] = Ux);
+     var AP = RP(44399);
+     const fP = "morphTargetsVertexDeclaration",
+       sP = "#ifdef MORPHTARGETS\n#ifndef MORPHTARGETS_TEXTURE\n#ifdef MORPHTARGETS_POSITION\nattribute vec3 position{X};\n#endif\n#ifdef MORPHTARGETS_NORMAL\nattribute vec3 normal{X};\n#endif\n#ifdef MORPHTARGETS_TANGENT\nattribute vec3 tangent{X};\n#endif\n#ifdef MORPHTARGETS_UV … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 37. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L200` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/679.js#L264) · [Before (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/679.js#L200)

```diff
-   57534: (xx, px, gx) => {
+   58042: (PP, JP, RP) => {
```

#### 38. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L202` → after: `L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/679.js#L266) · [Before (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/679.js#L202)

```diff
-       c: () => bx
+       e: () => SP
```

#### 39. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L204-L207` → after: `L268-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L268-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/679.js#L268-L271) · [Before (L204-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/679.js#L204-L207)

```diff
-     var Zx = gx(43975);
-     const Px = "reflectionFunction",
-       Ux = "vec3 computeFixedEquirectangularCoords(vec4 worldPos,vec3 worldNormal,vec3 direction)\n{float lon=atan(direction.z,direction.x);float lat=acos(direction.y);vec2 sphereCoords=vec2(lon,lat)*RECIPROCAL_PI2*2.0;float s=sphereCoords.x*0.5+0.5;float t=sphereCoords.y;return  … [truncated]
-     Zx.e.IncludesShadersStore[Px] || (Zx.e.IncludesShadersStore[Px] = Ux);
+     var AP = RP(44399);
+     const fP = "morphTargetsVertexGlobal",
+       sP = "#ifdef MORPHTARGETS\n#ifdef MORPHTARGETS_TEXTURE\nfloat vertexID;\n#endif\n#endif\n";
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 40. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L213` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/679.js#L277) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/679.js#L213)

```diff
-   57525: (xx, px, gx) => {
+   58023: (PP, JP, RP) => {
```

#### 41. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L215` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/679.js#L279) · [Before (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/679.js#L215)

```diff
-       b: () => bx
+       e: () => SP
```

#### 42. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L217-L220` → after: `L281-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L281-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/679.js#L281-L284) · [Before (L217-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/679.js#L217-L220)

```diff
-     var Zx = gx(43975);
-     const Px = "samplerFragmentDeclaration",
-       Ux = "#ifdef _DEFINENAME_\n#if _DEFINENAME_DIRECTUV==1\n#define v_VARYINGNAME_UV vMainUV1\n#elif _DEFINENAME_DIRECTUV==2\n#define v_VARYINGNAME_UV vMainUV2\n#elif _DEFINENAME_DIRECTUV==3\n#define v_VARYINGNAME_UV vMainUV3\n#elif _DEFINENAME_DIRECTUV==4\n#define v_VARYINGNAM … [truncated]
-     Zx.e.IncludesShadersStore[Px] || (Zx.e.IncludesShadersStore[Px] = Ux);
+     var AP = RP(44399);
+     const fP = "morphTargetsVertexGlobalDeclaration",
+       sP = "#ifdef MORPHTARGETS\nuniform float morphTargetInfluences[NUM_MORPH_INFLUENCERS];\n#ifdef MORPHTARGETS_TEXTURE \nuniform float morphTargetTextureIndices[NUM_MORPH_INFLUENCERS];uniform vec3 morphTargetTextureInfo;uniform highp sampler2DArray morphTargets;vec3 readVector … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 43. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L226` → after: `L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/679.js#L290) · [Before (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/679.js#L226)

```diff
-   68109: (xx, px, gx) => {
+   58079: (PP, JP, RP) => {
```

#### 44. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L228` → after: `L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/679.js#L292) · [Before (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/679.js#L228)

```diff
-       c: () => bx
+       d: () => SP
```

#### 45. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L230-L233` → after: `L294-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L294-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/679.js#L294-L297) · [Before (L230-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/679.js#L230-L233)

```diff
-     var Zx = gx(43975);
-     const Px = "sceneFragmentDeclaration",
-       Ux = "uniform mat4 viewProjection;\n#ifdef MULTIVIEW\nuniform mat4 viewProjectionR;\n#endif\nuniform mat4 view;uniform mat4 projection;uniform vec4 vEyePosition;uniform mat4 inverseProjection;\n";
-     Zx.e.IncludesShadersStore[Px] || (Zx.e.IncludesShadersStore[Px] = Ux);
+     var AP = RP(44399);
+     const fP = "prePassVertex",
+       sP = "#ifdef PREPASS_DEPTH\nvViewPos=(view*worldPos).rgb;\n#endif\n#ifdef PREPASS_NORMALIZED_VIEW_DEPTH\nvNormViewDepth=((view*worldPos).z-cameraInfo.x)/(cameraInfo.y-cameraInfo.x);\n#endif\n#ifdef PREPASS_LOCAL_POSITION\nvPosition=positionUpdated.xyz;\n#endif\n#if (defined … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 46. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L239` → after: `L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/679.js#L303) · [Before (L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/679.js#L239)

```diff
-   57312: (xx, px, gx) => {
+   57976: (PP, JP, RP) => {
```

#### 47. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L241` → after: `L305-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L305-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/679.js#L305-L344) · [Before (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/679.js#L241)

```diff
-       b: () => bx
+       d: () => SP
+     });
+     var AP = RP(44399);
+     const fP = "prePassVertexDeclaration",
+       sP = "#ifdef PREPASS\n#ifdef PREPASS_LOCAL_POSITION\nvarying vec3 vPosition;\n#endif\n#ifdef PREPASS_DEPTH\nvarying vec3 vViewPos;\n#endif\n#ifdef PREPASS_NORMALIZED_VIEW_DEPTH\nvarying float vNormViewDepth;\n#endif\n#if defined(PREPASS_VELOCITY) || defined(PREPASS_VELOCITY … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
+     const SP = {
+       name: fP,
+       shader: sP
+     }
+   },
+   57990: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => SP
+     });
+     var AP = RP(44399);
+ ... (24 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L243` → after: `L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/679.js#L346) · [Before (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/679.js#L243)

```diff
-     var Zx = gx(43975);
+     var AP = RP(44399);
```

#### 49. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L246` → after: `L349-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L349-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/679.js#L349-L375) · [Before (L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/679.js#L246)

```diff
-     Zx.e.IncludesShadersStore[Px] || (Zx.e.IncludesShadersStore[Px] = Ux);
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
+     const SP = {
+       name: fP,
+       shader: sP
+     }
+   },
+   58119: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => SP
+     });
+     var AP = RP(44399);
+     const fP = "shadowsVertex",
+       sP = "#ifdef SHADOWS\n#if defined(SHADOWCSM{X})\nvPositionFromCamera{X}=view*worldPos;for (int i=0; i<SHADOWCSMNUM_CASCADES{X}; i++) {vPositionFromLight{X}[i]=lightMatrix{X}[i]*worldPos;\n#ifdef USE_REVERSE_DEPTHBUFFER\nvDepthMetric{X}[i]=(-vPositionFromLight{X}[i].z+light{ … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
+     const SP = {
+       name: fP,
+ ... (11 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L252-L254` → after: `L381-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L381-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/679.js#L381-L383) · [Before (L252-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/679.js#L252-L254)

```diff
-   68204: (xx, px, gx) => {
-     gx.r(px), gx.d(px, {
-       geometryPixelShader: () => Bx
+   58086: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => SP
```

#### 51. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L256-L261` → after: `L385-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L385-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/679.js#L385-L388) · [Before (L256-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/679.js#L256-L261)

```diff
-     var Zx = gx(43975),
-       Px = gx(57484),
-       Ux = gx(57562);
-     const bx = "mrtFragmentDeclaration",
-       Fx = "#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)\n#ifdef MESH_BLEND_TAG\n#if {X}>0\n#if MESH_BLEND_TAG_INDEX==0\nlayout(location=0) out highp uvec4 meshBlendTagOutput;\n#else\nlayout(location=0) out highp vec4 glFragData0;\n#endif\n#endif\n#if {X}>1\n#if MESH … [truncated]
-     Zx.e.IncludesShadersStore[bx] || (Zx.e.IncludesShadersStore[bx] = Fx);
+     var AP = RP(44399);
+     const fP = "uvVariableDeclaration",
+       sP = "#if !defined(UV{X}) && defined(MAINUV{X})\nvec2 uv{X}=vec2(0.,0.);\n#endif\n#ifdef MAINUV{X}\nvMainUV{X}=uv{X};\n#endif\n";
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 52. `bundles/bloxd.io/chunks/js/679.js` (Changed code · before: `L265-L287` → after: `L392-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72R392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-405d5609d776a9463b50b2dd6f45a6295c4815222d7e20dcdd7bec2612f81f72) · [After (L392-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/679.js#L392-L401) · [Before (L265-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/679.js#L265-L287)

```diff
-     };
-     var zx = gx(57554),
-       kx = gx(57525),
-       sx = gx(57560),
-       ax = gx(57338),
-       wx = gx(67907),
-       Nx = gx(68109),
-       lx = gx(57312),
-       Ix = gx(67876),
-       cx = gx(68113),
-       vx = gx(67950),
-       dx = gx(57534),
-       Yx = gx(68119),
-       qx = gx(68124),
-       hx = gx(57580),
-       nx = gx(57585),
- ... (7 more removed lines; see GitHub link above)
+     }
+   },
+   58126: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => SP
+     });
+     var AP = RP(44399);
+     const fP = "vertexColorMixing",
+       sP = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvColor=vec4(1.0);\n#ifdef VERTEXCOLOR\n#ifdef VERTEXALPHA\nvColor*=colorUpdated;\n#else\nvColor.rgb*=colorUpdated.rgb;\n#endif\n#endif\n#ifdef INSTANCESCOLOR\nvColor*=instanceColor;\n#endif\n#e … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/680.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/680.js` (37 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79)

#### 1. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/680.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/680.js#L4)

```diff
-   57420: (xx, px, gx) => {
+   58143: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/680.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/680.js#L6)

```diff
-       e: () => bx
+       b: () => SP
```

#### 3. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/680.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/680.js#L8-L11)

```diff
-     var Zx = gx(43975);
-     const Px = "bakedVertexAnimation",
-       Ux = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
-     Zx.e.IncludesShadersStore[Px] || (Zx.e.IncludesShadersStore[Px] = Ux);
+     var AP = RP(44399);
+     const fP = "decalFragmentDeclaration",
+       sP = "#ifdef DECAL\nuniform vec4 vDecalInfos;\n#endif\n";
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 4. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/680.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/680.js#L17)

```diff
-   57344: (xx, px, gx) => {
+   58254: (PP, JP, RP) => {
```

#### 5. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/680.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/680.js#L19)

```diff
-       c: () => bx
+       e: () => SP
```

#### 6. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L21-L24` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/680.js#L21-L24) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/680.js#L21-L24)

```diff
-     var Zx = gx(43975);
-     const Px = "bakedVertexAnimationDeclaration",
-       Ux = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
-     Zx.e.IncludesShadersStore[Px] || (Zx.e.IncludesShadersStore[Px] = Ux);
+     var AP = RP(44399);
+     const fP = "depthPrePass",
+       sP = "#ifdef DEPTHPREPASS\ngl_FragColor=vec4(0.,0.,0.,1.0);return;\n#endif\n";
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 7. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/680.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/680.js#L30)

```diff
-   57340: (xx, px, gx) => {
+   58166: (PP, JP, RP) => {
```

#### 8. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/680.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/680.js#L32)

```diff
-       e: () => bx
+       b: () => SP
```

#### 9. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L34-L37` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/680.js#L34-L37) · [Before (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/680.js#L34-L37)

```diff
-     var Zx = gx(43975);
-     const Px = "bonesDeclaration",
-       Ux = "#if NUM_BONE_INFLUENCERS>0\nattribute vec4 matricesIndices;attribute vec4 matricesWeights;\n#if NUM_BONE_INFLUENCERS>4\nattribute vec4 matricesIndicesExtra;attribute vec4 matricesWeightsExtra;\n#endif\n#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#ifdef BONETEXTURE\nunifor … [truncated]
-     Zx.e.IncludesShadersStore[Px] || (Zx.e.IncludesShadersStore[Px] = Ux);
+     var AP = RP(44399);
+     const fP = "lightFragmentDeclaration",
+       sP = "#ifdef LIGHT{X}\nuniform vec4 vLightData{X};uniform vec4 vLightDiffuse{X};\n#ifdef SPECULARTERM\nuniform vec4 vLightSpecular{X};\n#else\nvec4 vLightSpecular{X}=vec4(0.);\n#endif\n#ifdef SHADOW{X}\n#ifdef SHADOWCSM{X}\nuniform mat4 lightMatrix{X}[SHADOWCSMNUM_CASCADES{ … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 10. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/680.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/680.js#L43)

```diff
-   57416: (xx, px, gx) => {
+   58171: (PP, JP, RP) => {
```

#### 11. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L47-L50` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/680.js#L47-L50) · [Before (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/680.js#L47-L50)

```diff
-     var Zx = gx(43975);
-     const Px = "bonesVertex",
-       Ux = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nmat4 influence;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,matricesIndices[0])*matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluence+=readMatrixFromRawSampler(boneSampler … [truncated]
-     Zx.e.IncludesShadersStore[Px] || (Zx.e.IncludesShadersStore[Px] = Ux);
+     var AP = RP(44399);
+     const fP = "lightUboDeclaration",
+       sP = "#ifdef LIGHT{X}\nuniform Light{X}\n{vec4 vLightData;vec4 vLightDiffuse;vec4 vLightSpecular;\n#ifdef SPOTLIGHT{X}\nvec4 vLightDirection;vec4 vLightFalloff;\n#elif defined(POINTLIGHT{X})\nvec4 vLightFalloff;\n#elif defined(HEMILIGHT{X})\nvec3 vLightGround;\n#elif define … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 12. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L56` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/680.js#L56) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/680.js#L56)

```diff
-   57444: (xx, px, gx) => {
+   58177: (PP, JP, RP) => {
```

#### 13. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L60-L63` → after: `L60-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/680.js#L60-L63) · [Before (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/680.js#L60-L63)

```diff
-     var Zx = gx(43975);
-     const Px = "bumpVertex",
-       Ux = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL)\nvec3 tbnNormal=normalize(normalUpdated);vec3 tbnTangent=normalize(tangentUpdated.xyz);vec3 tbnBitangent=cross(tbnNormal,tbnTangent)*tang … [truncated]
-     Zx.e.IncludesShadersStore[Px] || (Zx.e.IncludesShadersStore[Px] = Ux);
+     var AP = RP(44399);
+     const fP = "ltcHelperFunctions",
+       sP = "vec2 LTCUv( const in vec3 N,const in vec3 V,const in float roughness ) {const float LUTSIZE=64.0;const float LUTSCALE=( LUTSIZE-1.0 )/LUTSIZE;const float LUTBIAS=0.5/LUTSIZE;float dotNV=saturate( dot( N,V ) );vec2 uv=vec2( roughness,sqrt( 1.0-dotNV ) );uv=uv*LUTSCALE+ … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 14. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/680.js#L69) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/680.js#L69)

```diff
-   57451: (xx, px, gx) => {
+   57983: (PP, JP, RP) => {
```

#### 15. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L71` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/680.js#L71) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/680.js#L71)

```diff
-       d: () => bx
+       b: () => SP
```

#### 16. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L73-L76` → after: `L73-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/680.js#L73-L76) · [Before (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/680.js#L73-L76)

```diff
-     var Zx = gx(43975);
-     const Px = "clipPlaneVertex",
-       Ux = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
-     Zx.e.IncludesShadersStore[Px] || (Zx.e.IncludesShadersStore[Px] = Ux);
+     var AP = RP(44399);
+     const fP = "mainUVVaryingDeclaration",
+       sP = "#ifdef MAINUV{X}\nvarying vec2 vMainUV{X};\n#endif\n";
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 17. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/680.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/680.js#L82)

```diff
-   57373: (xx, px, gx) => {
+   57945: (PP, JP, RP) => {
```

#### 18. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L84` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/680.js#L84) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/680.js#L84)

```diff
-       e: () => bx
+       c: () => SP
```

#### 19. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L86-L89` → after: `L86-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/680.js#L86-L89) · [Before (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/680.js#L86-L89)

```diff
-     var Zx = gx(43975);
-     const Px = "clipPlaneVertexDeclaration",
-       Ux = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
-     Zx.e.IncludesShadersStore[Px] || (Zx.e.IncludesShadersStore[Px] = Ux);
+     var AP = RP(44399);
+     const fP = "meshUboDeclaration",
+       sP = "#ifdef WEBGL2\nuniform mat4 world;uniform float visibility;\n#else\nlayout(std140,column_major) uniform;uniform Mesh\n{mat4 world;float visibility;};\n#endif\n#define WORLD_UBO\n";
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 20. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L95` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/680.js#L95) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/680.js#L95)

```diff
-   67885: (xx, px, gx) => {
+   58159: (PP, JP, RP) => {
```

#### 21. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L99-L102` → after: `L99-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L99-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/680.js#L99-L102) · [Before (L99-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/680.js#L99-L102)

```diff
-     var Zx = gx(43975);
-     const Px = "harmonicsFunctions",
-       Ux = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nvec3 computeEnvironmentIrradiance(vec3 normal) {return vSphericalL00\n+ vSphericalL1_1*(normal.y)\n+ vSphericalL10*(normal.z)\n+ vSphericalL11*(normal.x)\n+ vSphericalL2_2*(normal.y*normal.x)\n+ vSpheri … [truncated]
-     Zx.e.IncludesShadersStore[Px] || (Zx.e.IncludesShadersStore[Px] = Ux);
+     var AP = RP(44399);
+     const fP = "oitDeclaration",
+       sP = "#ifdef ORDER_INDEPENDENT_TRANSPARENCY\n#extension GL_EXT_draw_buffers : require\nlayout(location=0) out vec2 depth; \nlayout(location=1) out vec4 frontColor;layout(location=2) out vec4 backColor;\n#define MAX_DEPTH 99999.0\nhighp vec4 gl_FragColor;uniform sampler2D oi … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 22. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L108` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/680.js#L108) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/680.js#L108)

```diff
-   57350: (xx, px, gx) => {
+   58281: (PP, JP, RP) => {
```

#### 23. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L110-L123` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/680.js#L110) · [Before (L110-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/680.js#L110-L123)

```diff
-       e: () => bx
-     });
-     var Zx = gx(43975);
-     const Px = "instancesDeclaration",
-       Ux = "#ifdef INSTANCES\nattribute vec4 world0;attribute vec4 world1;attribute vec4 world2;attribute vec4 world3;\n#ifdef INSTANCESCOLOR\nattribute vec4 instanceColor;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform mat4 world;\n#endif\n#if defined(VELOC … [truncated]
-     Zx.e.IncludesShadersStore[Px] || (Zx.e.IncludesShadersStore[Px] = Ux);
-     const bx = {
-       name: Px,
-       shader: Ux
-     }
-   },
-   57413: (xx, px, gx) => {
-     gx.d(px, {
-       d: () => bx
+       b: () => SP
```

#### 24. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L125-L128` → after: `L112-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L112-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/680.js#L112-L115) · [Before (L125-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/680.js#L125-L128)

```diff
-     var Zx = gx(43975);
-     const Px = "instancesVertex",
-       Ux = "#ifdef INSTANCES\nmat4 finalWorld=mat4(world0,world1,world2,world3);\n#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)\nmat4 finalPreviousWorld=mat4(previousWorld0,previousWorld1,\npreviousWorld2,previo … [truncated]
-     Zx.e.IncludesShadersStore[Px] || (Zx.e.IncludesShadersStore[Px] = Ux);
+     var AP = RP(44399);
+     const fP = "oitFragment",
+       sP = "#ifdef ORDER_INDEPENDENT_TRANSPARENCY\nfloat fragDepth=gl_FragCoord.z; \n#ifdef ORDER_INDEPENDENT_TRANSPARENCY_16BITS\nuint halfFloat=packHalf2x16(vec2(fragDepth));vec2 full=unpackHalf2x16(halfFloat);fragDepth=full.x;\n#endif\nivec2 fragCoord=ivec2(gl_FragCoord.xy);ve … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 25. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L134` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/680.js#L121) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/680.js#L134)

```diff
-   57410: (xx, px, gx) => {
+   58196: (PP, JP, RP) => {
```

#### 26. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L136` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/680.js#L123) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/680.js#L136)

```diff
-       c: () => bx
+       e: () => SP
```

#### 27. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L138-L141` → after: `L125-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L125-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/680.js#L125-L128) · [Before (L138-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/680.js#L138-L141)

```diff
-     var Zx = gx(43975);
-     const Px = "morphTargetsVertex",
-       Ux = "#ifdef MORPHTARGETS\n#ifdef MORPHTARGETS_TEXTURE\n#if {X}==0\nfor (int i=0; i<NUM_MORPH_INFLUENCERS; i++) {if (float(i)>=morphTargetCount) break;vertexID=float(gl_VertexID)*morphTargetTextureInfo.x;\n#ifdef MORPHTARGETS_POSITION\npositionUpdated+=(readVector3FromRawSa … [truncated]
-     Zx.e.IncludesShadersStore[Px] || (Zx.e.IncludesShadersStore[Px] = Ux);
+     var AP = RP(44399);
+     const fP = "reflectionFunction",
+       sP = "vec3 computeFixedEquirectangularCoords(vec4 worldPos,vec3 worldNormal,vec3 direction)\n{float lon=atan(direction.z,direction.x);float lat=acos(direction.y);vec2 sphereCoords=vec2(lon,lat)*RECIPROCAL_PI2*2.0;float s=sphereCoords.x*0.5+0.5;float t=sphereCoords.y;return  … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 28. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L147` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/680.js#L134) · [Before (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/680.js#L147)

```diff
-   57395: (xx, px, gx) => {
+   58189: (PP, JP, RP) => {
```

#### 29. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L151-L154` → after: `L138-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L138-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/680.js#L138-L141) · [Before (L151-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/680.js#L151-L154)

```diff
-     var Zx = gx(43975);
-     const Px = "morphTargetsVertexDeclaration",
-       Ux = "#ifdef MORPHTARGETS\n#ifndef MORPHTARGETS_TEXTURE\n#ifdef MORPHTARGETS_POSITION\nattribute vec3 position{X};\n#endif\n#ifdef MORPHTARGETS_NORMAL\nattribute vec3 normal{X};\n#endif\n#ifdef MORPHTARGETS_TANGENT\nattribute vec3 tangent{X};\n#endif\n#ifdef MORPHTARGETS_UV … [truncated]
-     Zx.e.IncludesShadersStore[Px] || (Zx.e.IncludesShadersStore[Px] = Ux);
+     var AP = RP(44399);
+     const fP = "samplerFragmentDeclaration",
+       sP = "#ifdef _DEFINENAME_\n#if _DEFINENAME_DIRECTUV==1\n#define v_VARYINGNAME_UV vMainUV1\n#elif _DEFINENAME_DIRECTUV==2\n#define v_VARYINGNAME_UV vMainUV2\n#elif _DEFINENAME_DIRECTUV==3\n#define v_VARYINGNAME_UV vMainUV3\n#elif _DEFINENAME_DIRECTUV==4\n#define v_VARYINGNAM … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 30. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L160` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/680.js#L147) · [Before (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/680.js#L160)

```diff
-   57406: (xx, px, gx) => {
+   57942: (PP, JP, RP) => {
```

#### 31. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L164-L167` → after: `L151-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L151-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/680.js#L151-L154) · [Before (L164-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/680.js#L164-L167)

```diff
-     var Zx = gx(43975);
-     const Px = "morphTargetsVertexGlobal",
-       Ux = "#ifdef MORPHTARGETS\n#ifdef MORPHTARGETS_TEXTURE\nfloat vertexID;\n#endif\n#endif\n";
-     Zx.e.IncludesShadersStore[Px] || (Zx.e.IncludesShadersStore[Px] = Ux);
+     var AP = RP(44399);
+     const fP = "sceneUboDeclaration",
+       sP = "layout(std140,column_major) uniform;uniform Scene {mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nmat4 view;mat4 projection;vec4 vEyePosition;mat4 inverseProjection;};\n";
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 32. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L173` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/680.js#L160) · [Before (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/680.js#L173)

```diff
-   57391: (xx, px, gx) => {
+   58185: (PP, JP, RP) => {
```

#### 33. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L175` → after: `L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/680.js#L162) · [Before (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/680.js#L175)

```diff
-       d: () => bx
+       c: () => SP
```

#### 34. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L177-L180` → after: `L164-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L164-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/680.js#L164-L167) · [Before (L177-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/680.js#L177-L180)

```diff
-     var Zx = gx(43975);
-     const Px = "morphTargetsVertexGlobalDeclaration",
-       Ux = "#ifdef MORPHTARGETS\nuniform float morphTargetInfluences[NUM_MORPH_INFLUENCERS];\n#ifdef MORPHTARGETS_TEXTURE \nuniform float morphTargetTextureIndices[NUM_MORPH_INFLUENCERS];uniform vec3 morphTargetTextureInfo;uniform highp sampler2DArray morphTargets;vec3 readVector … [truncated]
-     Zx.e.IncludesShadersStore[Px] || (Zx.e.IncludesShadersStore[Px] = Ux);
+     var AP = RP(44399);
+     const fP = "shadowsFragmentFunctions",
+       sP = "#ifdef SHADOWS\n#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)\n#define TEXTUREFUNC(s,c,l) texture2DLodEXT(s,c,l)\n#else\n#define TEXTUREFUNC(s,c,b) texture2D(s,c,b)\n#endif\n#ifndef SHADOWFLOAT\nfloat unpack(vec4 color)\n{const vec4 bit_shift=vec4(1.0/(255 … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 35. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L186` → after: `L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/680.js#L173) · [Before (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/680.js#L186)

```diff
-   57312: (xx, px, gx) => {
+   58213: (PP, JP, RP) => {
```

#### 36. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L188-L201` → after: `L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/680.js#L175) · [Before (L188-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/680.js#L188-L201)

```diff
-       b: () => bx
-     });
-     var Zx = gx(43975);
-     const Px = "sceneUboDeclaration",
-       Ux = "layout(std140,column_major) uniform;uniform Scene {mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nmat4 view;mat4 projection;vec4 vEyePosition;mat4 inverseProjection;};\n";
-     Zx.e.IncludesShadersStore[Px] || (Zx.e.IncludesShadersStore[Px] = Ux);
-     const bx = {
-       name: Px,
-       shader: Ux
-     }
-   },
-   68195: (xx, px, gx) => {
-     gx.r(px), gx.d(px, {
-       geometryVertexShader: () => Hx
+       d: () => SP
```

#### 37. `bundles/bloxd.io/chunks/js/680.js` (Changed code · before: `L203-L237` → after: `L177-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7f72618fbd90e401be90c6da4b90be84c9bdb2f8aa1cae8e7c51cbba8d869b79) · [After (L177-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/680.js#L177-L180) · [Before (L203-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/680.js#L203-L237)

```diff
-     var Zx = gx(43975),
-       Px = gx(57340),
-       Ux = gx(57344),
-       bx = gx(57391),
-       Fx = gx(57395),
-       fx = gx(57350);
-     const zx = "geometryVertexDeclaration",
-       kx = "uniform mat4 viewProjection;uniform mat4 view;";
-     Zx.e.IncludesShadersStore[zx] || (Zx.e.IncludesShadersStore[zx] = kx);
-     const sx = {
-       name: zx,
-       shader: kx
-     };
-     var ax = gx(57312);
-     const wx = "geometryUboDeclaration",
-       Nx = "#include<sceneUboDeclaration>\n";
- ... (19 more removed lines; see GitHub link above)
+     var AP = RP(44399);
+     const fP = "textureRepetitionFunctions",
+       sP = "#if TEXTURE_REPETITION_MODE>0\nvec4 _texRepHash4(vec2 p) {return fract(sin(vec4(\n1.0+dot(p,vec2(37.0,17.0)),\n2.0+dot(p,vec2(11.0,47.0)),\n3.0+dot(p,vec2(41.0,29.0)),\n4.0+dot(p,vec2(23.0,31.0))\n))*103.0);}\n#endif\n#if TEXTURE_REPETITION_MODE==1\nvec4 _texRepSample … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/681.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/681.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5)

#### 1. `bundles/bloxd.io/chunks/js/681.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/681.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/681.js#L4)

```diff
-   57327: (xx, px, gx) => {
+   58239: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/681.js` (Changed code · before: `L8-L12` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/681.js#L8-L11) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/681.js#L8-L12)

```diff
-     var Zx = gx(43975);
-     gx(57312), gx(57320);
-     const Px = "defaultUboDeclaration",
-       Ux = "layout(std140,column_major) uniform;uniform Material\n{vec4 diffuseLeftColor;vec4 diffuseRightColor;vec4 opacityParts;vec4 reflectionLeftColor;vec4 reflectionRightColor;vec4 refractionLeftColor;vec4 refractionRightColor;vec4 emissiveLeftColor;vec4 emissiveRightColor;v … [truncated]
-     Zx.e.IncludesShadersStore[Px] || (Zx.e.IncludesShadersStore[Px] = Ux);
+     var AP = RP(44399);
+     const fP = "bumpFragment",
+       sP = "vec2 uvOffset=vec2(0.0,0.0);\n#if defined(BUMP) || defined(PARALLAX) || defined(DETAIL)\n#ifdef NORMALXYSCALE\nfloat normalScale=1.0;\n#elif defined(BUMP)\nfloat normalScale=vBumpInfos.y;\n#else\nfloat normalScale=1.0;\n#endif\n#if defined(TANGENT) && defined(NORMAL)\ … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 3. `bundles/bloxd.io/chunks/js/681.js` (Changed code · before: `L18-L20` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5) · [After (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/681.js#L17-L19) · [Before (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/681.js#L18-L20)

```diff
-   57478: (xx, px, gx) => {
-     gx.r(px), gx.d(px, {
-       defaultPixelShader: () => Ax
+   58221: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => SP
```

#### 4. `bundles/bloxd.io/chunks/js/681.js` (Changed code · before: `L22-L26` → after: `L21-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5) · [After (L21-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/681.js#L21-L25) · [Before (L22-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/681.js#L22-L26)

```diff
-     var Zx = gx(43975),
-       Px = gx(57480);
-     const Ux = "defaultFragmentDeclaration",
-       bx = "uniform vec4 vEyePosition;uniform vec4 vDiffuseColor;uniform vec4 vSpecularColor;uniform vec3 vEmissiveColor;uniform vec3 vAmbientColor;uniform float visibility;\n#ifdef DIFFUSE\nuniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform vec2 vAmbientInfos;\n#endif\ … [truncated]
-     Zx.e.IncludesShadersStore[Ux] || (Zx.e.IncludesShadersStore[Ux] = bx);
+     var AP = RP(44399);
+     RP(58189);
+     const fP = "bumpFragmentFunctions",
+       sP = "#if defined(BUMP)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,BUMP,_VARYINGNAME_,Bump,_SAMPLERNAME_,bump)\n#endif\n#if defined(DETAIL)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,DETAIL,_VARYINGNAME_,Detail,_SAMPLERNAME_,detail)\n#endif\n#if defined(BUMP … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 5. `bundles/bloxd.io/chunks/js/681.js` (Changed code · before: `L30-L45` → after: `L29-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5) · [After (L29-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/681.js#L29-L38) · [Before (L30-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/681.js#L30-L45)

```diff
-     };
-     var fx = gx(57312),
-       zx = gx(57320),
-       kx = gx(57327),
-       sx = gx(57484),
-       ax = gx(57487),
-       wx = gx(57496),
-       Nx = gx(57358),
-       lx = gx(57338),
-       Ix = gx(57499),
-       cx = gx(57505),
-       vx = gx(57511),
-       dx = gx(57518);
-     const Yx = "lightsFragmentFunctions",
-       qx = "struct lightingInfo\n{vec3 diffuse;\n#ifdef SPECULARTERM\nvec3 specular;\n#endif\n#ifdef NDOTL\nfloat ndl;\n#endif\n};lightingInfo computeLighting(vec3 viewDirectionW,vec3 vNormal,vec4 lightData,vec3 diffuseColor,vec3 specularColor,float range,float glossiness) {light … [truncated]
-     Zx.e.IncludesShadersStore[Yx] || (Zx.e.IncludesShadersStore[Yx] = qx);
+     }
+   },
+   58219: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => SP
+     });
+     var AP = RP(44399);
+     const fP = "bumpFragmentMainFunctions",
+       sP = "#ifndef TEXRD_DEFINED\n#define TEXRD(s,uv) texture2D(s,uv)\n#define TEXRD_DEFINED\n#endif\n#if defined(BUMP) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC) || defined(DETAIL)\n#if defined(TANGENT) && defined(NORMAL) \nvarying mat3 vTBN;\n#endif\n#ifdef OBJECTSPACE … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 6. `bundles/bloxd.io/chunks/js/681.js` (Changed code · before: `L49-L54` → after: `L42-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5) · [After (L42-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/681.js#L42-L51) · [Before (L49-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/681.js#L49-L54)

```diff
-     };
-     var nx = gx(57522),
-       ox = gx(57525);
-     const Lx = "fresnelFunction",
-       Tx = "#ifdef FRESNEL\nfloat computeFresnelTerm(vec3 viewDirection,vec3 worldNormal,float bias,float power)\n{float fresnelTerm=pow(bias+abs(dot(viewDirection,worldNormal)),power);return clamp(fresnelTerm,0.,1.);}\n#endif\n";
-     Zx.e.IncludesShadersStore[Lx] || (Zx.e.IncludesShadersStore[Lx] = Tx);
+     }
+   },
+   58235: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => SP
+     });
+     var AP = RP(44399);
+     const fP = "clipPlaneFragment",
+       sP = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 7. `bundles/bloxd.io/chunks/js/681.js` (Changed code · before: `L58-L73` → after: `L55-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5) · [After (L55-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/681.js#L55-L261) · [Before (L58-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/681.js#L58-L73)

```diff
-     };
-     var Hx = gx(57534),
-       Bx = gx(57536),
-       ex = gx(57542),
-       Xx = gx(57550),
-       yx = gx(57554),
-       Dx = gx(57560),
-       Jx = gx(57562),
-       Qx = gx(57403),
-       Kx = gx(57571),
-       Wx = gx(57580),
-       tx = gx(57585),
-       Ox = gx(57592);
-     const Vx = "defaultFragmentAlpha",
-       Mx = "#ifdef OPACITY\nvec4 opacityMap=TEXRD(opacitySampler,vOpacityUV+uvOffset);\n#ifdef OPACITYRGB\nopacityMap.rgb=opacityMap.rgb*vec3(0.3,0.59,0.11);alpha*=(opacityMap.x+opacityMap.y+opacityMap.z)* vOpacityInfos.y;\n#else\nalpha*=opacityMap.a*vOpacityInfos.y;\n#endif\n#en … [truncated]
-     Zx.e.IncludesShadersStore[Vx] || (Zx.e.IncludesShadersStore[Vx] = Mx);
+     }
+   },
+   58226: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => SP
+     });
+     var AP = RP(44399);
+     const fP = "clipPlaneFragmentDeclaration",
+       sP = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
+     const SP = {
+       name: fP,
+       shader: sP
+     }
+   },
+   57957: (PP, JP, RP) => {
+ ... (191 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/681.js` (Changed code · before: `L78-L87` → after: `L266-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-272182aa78bacf75d20d30275b14c8b111735c56b50982a3f723ee38fd3834a5) · [After (L266-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/681.js#L266-L287) · [Before (L78-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/681.js#L78-L87)

```diff
-     var Sx = gx(57595),
-       ux = gx(57604),
-       ix = gx(57612),
-       rx = gx(57619),
-       mx = gx(57622);
-     const Ex = "defaultPixelShader",
-       jx = "#define CUSTOM_FRAGMENT_EXTENSION\n#include<__decl__defaultFragment>\n#if defined(BUMP) || !defined(NORMAL)\n#extension GL_OES_standard_derivatives : enable\n#endif\n#include<prePassDeclaration>[SCENE_MRT_COUNT]\n#include<oitDeclaration>\n#define CUSTOM_FRAGMENT_BEGIN … [truncated]
-     Zx.e.ShadersStore[Ex] || (Zx.e.ShadersStore[Ex] = jx);
-     const Rx = [Px.b, Fx, fx.b, zx.b, kx.e, sx.e, ax.b, wx.c, Nx.b, lx.e, Ix.b, cx.b, vx.d, dx.d, hx, nx.d, ox.b, Cx, Hx.c, Bx.d, ex.b, Xx.b, yx.c, Dx.e, Jx.d, Qx.e, Kx.e, Wx.e, tx.b, Ox.b, Gx, Sx.d, ux.c, ix.b, rx.e, mx.b];
-     for (const xp of Rx) Zx.e.IncludesShadersStore[xp.name] || (Zx.e.IncludesShadersStore[xp.name] = xp.shader);
+     var wP = RP(58219),
+       IP = RP(58189),
+       gP = RP(58221),
+       jP = RP(57957),
+       vP = RP(68532),
+       yP = RP(68729),
+       zP = RP(57942),
+       pP = RP(68509),
+       xP = RP(68734),
+       LP = RP(68574),
+       HP = RP(58196),
+       ZP = RP(68738),
+       nP = RP(68741),
+       DP = RP(58235),
+       TP = RP(58239),
+       hP = RP(68755),
+ ... (6 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/682.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/682.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2)

#### 1. `bundles/bloxd.io/chunks/js/682.js` (Changed code · before: `L4-L17` → after: `L4-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2) · [After (L4-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/682.js#L4-L69) · [Before (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/682.js#L4-L17)

```diff
-   57580: (xx, px, gx) => {
-     gx.d(px, {
-       e: () => bx
-     });
-     var Zx = gx(43975);
-     const Px = "clipPlaneFragment",
-       Ux = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
-     Zx.e.IncludesShadersStore[Px] || (Zx.e.IncludesShadersStore[Px] = Ux);
-     const bx = {
-       name: Px,
-       shader: Ux
-     }
-   },
-   57562: (xx, px, gx) => {
+   58070: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => SP
+     });
+     var AP = RP(44399);
+     const fP = "bakedVertexAnimation",
+       sP = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
+     const SP = {
+       name: fP,
+       shader: sP
+     }
+   },
+   57964: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => SP
+ ... (50 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/682.js` (Changed code · before: `L21-L69` → after: `L73-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0a848665eb3bc239298b0474e141c1cdfe894c1a80cfe5da200004f36d908dc2) · [After (L73-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/682.js#L73-L82) · [Before (L21-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/682.js#L21-L69)

```diff
-     var Zx = gx(43975);
-     const Px = "clipPlaneFragmentDeclaration",
-       Ux = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
-     Zx.e.IncludesShadersStore[Px] || (Zx.e.IncludesShadersStore[Px] = Ux);
-     const bx = {
-       name: Px,
-       shader: Ux
-     }
-   },
-   57619: (xx, px, gx) => {
-     gx.d(px, {
-       e: () => bx
-     });
-     var Zx = gx(43975);
-     const Px = "fogFragment",
-       Ux = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
- ... (33 more removed lines; see GitHub link above)
+     var AP = RP(44399);
+     const fP = "clipPlaneVertex",
+       sP = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
+     const SP = {
+       name: fP,
+       shader: sP
+     }
+   },
+   58e3: (PP, JP, RP) => {
```
