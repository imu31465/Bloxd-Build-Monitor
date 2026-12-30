# Changed — Bundle Modifications Report (Part 012 / 085)

- **Updated at**: `2026-12-31T00:30 JST`
- **Part**: `12 / 85` (**321** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 011](part-011.md) · [Part 013 →](part-013.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/163.js` (sc9uua.5741bbec → f61kqq.249dffbe · continued)

- **File**: `bundles/bloxd.io/chunks/js/163.js` (55 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838)

#### 18. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L162` → after: `L259-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L259-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L259-L269) · [Before (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/163.js#L162)

```diff
-       return mm.replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "")
+       const xm = Xm.map((xm => new Set(mm.map(xm)))),
+         Qm = xm.reduce(((mm, xm) => mm * xm.size), 1),
+         am = xm.every(((mm, xm) => 1 === mm.size || mm.size === cm[xm]));
+       if (Qm === mm.length && am) return [Xm.filter(((mm, Qm) => 1 === xm[Qm].size)).map((xm => xm(mm[0])))];
+       let Om = null;
+       for (let nm = 0; nm < Xm.length; nm++) {
+         if (1 === xm[nm].size) continue;
+         const Qm = ym(mm, Xm[nm]).flatMap(Km);
+         (null === Om || Qm.length < Om.length) && (Om = Qm)
+       }
+       return Om
```

#### 19. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L166-L173` → after: `L272-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L272-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L272-L274) · [Before (L166-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/163.js#L166-L173)

```diff
-     function Vm(mm) {
-       const Hm = document.createTreeWalker(mm, NodeFilter.SHOW_TEXT, {
-         acceptNode: mm => {
-           var Hm, Um;
-           return Em.has(null !== (Hm = null === (Um = mm.parentElement) || void 0 === Um ? void 0 : Um.tagName.toUpperCase()) && void 0 !== Hm ? Hm : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
-         }
-       });
-       for (let Am = Hm.nextNode(); null !== Am; Am = Hm.nextNode()) {
+     function ym(mm, xm) {
+       const Qm = new Map;
+       for (const Xm of mm) {
```

#### 20. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L175-L179` → after: `L276-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L276-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L276-L277) · [Before (L175-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/163.js#L175-L179)

```diff
-         const mm = (null !== (Um = Am.textContent) && void 0 !== Um ? Um : "").normalize("NFC").replace(/^[^\p{L}]+/u, "");
-         if ("" !== mm) {
-           var dm, xm;
-           return (null !== (dm = null === (xm = mm.match(/^[\p{L}\p{M}\s]*/u)) || void 0 === xm ? void 0 : xm[0]) && void 0 !== dm ? dm : "").split(/\s+/).filter(Boolean).slice(0, 2).join(" ")
-         }
+         const mm = xm(Xm);
+         Qm.set(mm, [...null !== (am = Qm.get(mm)) && void 0 !== am ? am : [], Xm])
```

#### 21. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L181` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L279) · [Before (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/163.js#L181)

```diff
-       return ""
+       return [...Qm.values()]
```

#### 22. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L184-L186` → after: `L295-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L295-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L295-L306) · [Before (L184-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/163.js#L184-L186)

```diff
-     function Wm(mm, Hm) {
-       const Um = ym(Hm).slice(0, 40) || "blank";
-       return `${(ym(mm.toLowerCase())||"none").slice(0,Math.max(23,zm.Ab-1-Um.length))}:${Um}`.slice(0, zm.Ab)
+     function ym(mm) {
+       let {
+         href: xm,
+         text: Qm
+       } = mm;
+       return (0, gm.jsx)("a", {
+         className: "ShaderPackHelpLink",
+         href: xm,
+         target: "_blank",
+         rel: "noopener noreferrer",
+         children: Qm
+       })
```

#### 23. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L203` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L311) · [Before (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/163.js#L203)

```diff
-         setApplySettingsCallback: Hm
+         className: xm
```

#### 24. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L206-L207` → after: `L314-L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L314-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L314-L353) · [Before (L206-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/163.js#L206-L207)

```diff
-         clientEscMenuOptions: Um
-       } = (0, am.l)(["clientEscMenuOptions"]), [xm, Am] = (0, dm.useState)(!1), [Dm, Bm] = (0, dm.useState)(!1), [Pm, Lm] = (0, dm.useState)(6400), [Fm, hm] = (0, dm.useState)(3600), [bm, km] = (0, dm.useState)(!1), [Rm, lm] = (0, dm.useState)(!1);
+         t: Qm
+       } = (0, Om.A)(), em = Qm("shaderPackListing:bloxdhubHelp", {
+         site: Ym,
+         docs: cm
+       }).split(Km);
+       return (0, gm.jsx)("p", {
+         className: xm,
+         children: em.map(((mm, xm) => mm === Ym ? (0, gm.jsx)(ym, {
+           href: Xm.g,
+           text: Xm.b
+         }, xm) : mm === cm ? (0, gm.jsx)(ym, {
+           href: nm.d,
+           text: Qm("shaderPackListing:docsLinkText")
+         }, xm) : (0, gm.jsx)(am.Fragment, {
+           children: mm
+         }, xm)))
+ ... (24 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L209-L222` → after: `L355-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L355-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L355-L388) · [Before (L209-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/163.js#L209-L222)

```diff
-       function Im(mm) {
-         const Hm = "screenshot" === mm ? Bm : Am;
-         Hm(!0);
-         const Um = bm ? "normals" : Rm ? "depth" : null;
-         dH.devTools.downloadScene(mm, {
-           width: Pm,
-           height: Fm,
-           colouring: Um
-         }).catch((mm => {
-           console.error("Couldn't download the scene", mm)
-         })).finally((() => {
-           Hm(!1)
-         }))
-       }
+     function Jm(mm) {
+       var xm, Qm, ym;
+       let {
+         existing: Jm,
+         onPublished: Zm
+       } = mm;
+       const {
+         t: km
+       } = (0, bm.A)(), {
+         userContext: om,
+         isUserContextUpdating: Sm
+       } = (0, Km.d)(), [Tm, rm] = (0, am.useState)(null), [dm, sm] = (0, am.useState)(0), [Gm, fm] = (0, am.useState)(null !== (xm = null === Jm || void 0 === Jm ? void 0 : Jm.name) && void 0 !== xm ? xm : ""), hm = (0, am.useRef)(Gm), Um = (0, am.useRef)(""), Nm = mm => {
+         hm.current = mm, fm(mm)
+       }, [wm, Im] = (0, am.useState)(null !== (Qm = null === Jm || void 0 === Jm ? void 0 : Jm.description) && void 0 !== Qm ? Qm : ""), Em = (0, am.useRef)(wm), Bm = (0, am.useRef)(""), pm = mm => {
+         Em.current = mm, Im(mm)
+       }, [lm, Mm] = (0, am.useState)(!1), {
+ ... (18 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L224-L267` → after: `L390-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L390-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L390-L400) · [Before (L224-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/163.js#L224-L267)

```diff
-         className: "DeveloperToolsCategory",
-         children: [(0, AH.jsxs)("div", {
-           className: "SettingBox",
-           children: [(0, AH.jsx)("div", {
-             className: "SettingLabel",
-             children: "Console logs"
-           }), (0, AH.jsx)(wm.d, {
-             onClick: xH.h,
-             children: "Open Console"
-           })]
-         }), (0, AH.jsx)(UH.c, {
-           label: "Disable Ambient Occlusion",
-           checked: Um.disableAmbientOcclusion,
-           onClick: mm => {
-             am.d.setClientEscMenuOptions({
-               disableAmbientOcclusion: mm
- ... (28 more removed lines; see GitHub link above)
+         className: "ShaderPackPublishForm",
+         children: [(0, tm.jsx)("p", {
+           className: "ShaderPackPublishIntro",
+           children: Jm ? km("shaderPackListing:uploadIntro", {
+             minutes: String(Xm.N / 6e4)
+           }) : km("shaderPackListing:publishIntro")
+         }), (0, tm.jsx)(Pm.e, {
+           className: "ShaderPackPublishIntro"
+         }), zm && (0, tm.jsx)("div", {
+           className: "ShaderPackPublishNote Warning",
+           children: km("shaderPackListing:publishNeedsLogin")
```

#### 27. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L269-L292` → after: `L402-L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L402-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L402-L411) · [Before (L269-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/163.js#L269-L292)

```diff
-           label: "Hide Nametags",
-           checked: Um.hideNametags,
-           onClick: mm => {
-             am.d.setClientEscMenuOptions({
-               hideNametags: mm
-             })
-           },
-           circleInfoText: "Hides nametags and the text boxes over entities, as the Hide UI key does with Hide UI Toggle on, whatever the replay viewer's Nametags box says. Stays on, across reloads, until unticked."
-         }), dH.devTools.supports("sceneDownload") && (0, AH.jsxs)("div", {
-           className: "SettingBoxGroup",
-           children: [(0, AH.jsx)(UH.c, {
-             label: "Apply normal-based coloring",
-             checked: bm,
-             onClick: mm => {
-               km(mm), mm && lm(!1)
-             },
- ... (8 more removed lines; see GitHub link above)
+           busy: im,
+           disabled: im || lm,
+           onFiles: mm => {
+             rm(null), qm(mm)
+           }
+         }), Tm && (0, tm.jsxs)("div", {
+           className: "ShaderPackPublishSummary",
+           children: [(0, tm.jsx)("div", {
+             className: "ShaderPackPublishPackName",
+             children: Tm.pack.manifest.name
```

#### 28. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L294-L308` → after: `L413-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L413-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L413-L426) · [Before (L294-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/163.js#L294-L308)

```diff
-             className: "SettingBox DeveloperToolsCategoryScreenshotSettings",
-             children: [(0, AH.jsx)("div", {
-               className: "SettingLabel",
-               children: "Screenshot size in pixels (width x height)"
-             }), (0, AH.jsx)(mH.b, {
-               className: "SettingsTextInput SmallTextLight",
-               onValueChange: (mm, Hm) => {
-                 const Um = parseInt(mm) || 6400;
-                 Lm(Um)
-               },
-               placeholderText: "width",
-               maxLength: 10,
-               defaultValue: Pm.toString()
-             }), (0, AH.jsx)("span", {
-               children: "X"
+             className: "ShaderPackPublishPackSize",
+             children: [km("shaderPackListing:sizeValue", {
+               kilobytes: String((0, um.G)(Tm.sourceBytes))
+             }), " \xb7", " ", km("shaderPackListing:filesValue", {
+               files: String(Tm.pack.files.length)
+             })]
+           }), (0, tm.jsx)(Am, {
+             picked: Tm
+           })]
+         }), !Jm && (0, tm.jsxs)(tm.Fragment, {
+           children: [(0, tm.jsxs)("label", {
+             className: "ShaderPackPublishField",
+             children: [(0, tm.jsx)("span", {
+               children: km("general:name")
```

#### 29. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L310-L332` → after: `L428-L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L428-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L428-L436) · [Before (L310-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/163.js#L310-L332)

```diff
-               className: "SettingsTextInput SmallTextLight",
-               onValueChange: (mm, Hm) => {
-                 const Um = parseInt(mm) || 3600;
-                 hm(Um)
-               },
-               placeholderText: "height",
-               maxLength: 10,
-               defaultValue: Fm.toString()
-             }), (0, AH.jsxs)("div", {
-               className: "DeveloperToolsCategoryExportButtons",
-               children: [(0, AH.jsxs)(wm.d, {
-                 onClick: () => {
-                   Im("screenshot")
-                 },
-                 disabled: Dm,
-                 children: [Dm && (0, AH.jsx)(HH.e, {}), "Download Screenshot"]
- ... (7 more removed lines; see GitHub link above)
+               className: "ShaderPackPublishInput",
+               defaultValue: Gm,
+               maxLength: Xm.H,
+               onValueChange: Nm
+             }, dm), Tm && Cm && (0, tm.jsx)("span", {
+               className: "ShaderPackPublishHint",
+               children: km("shaderPackListing:nameTooShort", {
+                 min: String(Xm.J)
+               })
```

#### 30. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L334-L336` → after: `L438-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L438-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L438-L448) · [Before (L334-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/163.js#L334-L336)

```diff
-           }), (0, AH.jsx)("div", {
-             className: "SettingBox SettingsBoxWarning",
-             children: 'To download GLB of scene with textures you need to "Disable Block Texture Atlas" in graphic settings first (you will need to reload the page to apply the setting).'
+           }), (0, tm.jsxs)("label", {
+             className: "ShaderPackPublishField",
+             children: [(0, tm.jsx)("span", {
+               children: km("general:description")
+             }), (0, tm.jsx)(cm.b, {
+               className: "ShaderPackPublishInput ShaderPackPublishDescription",
+               defaultValue: wm,
+               maxLength: Xm.t,
+               onValueChange: pm,
+               useTextarea: !0
+             }, dm)]
```

#### 31. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L338-L365` → after: `L450-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L450-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L450-L456) · [Before (L338-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/163.js#L338-L365)

```diff
-         })]
-       })
-     }
-     var BH = Um(4741),
-       PH = Um(6311),
-       LH = Um(1385),
-       FH = Um(39741),
-       hH = Um(5604),
-       bH = Um(5626),
-       aH = Um(1533),
-       kH = Um(785),
-       RH = Um(1997),
-       lH = Um(5190);
- 
-     function IH() {
-       const {
- ... (12 more removed lines; see GitHub link above)
+         }), Wm && (0, tm.jsx)("div", {
+           className: "ShaderPackPublishNote Error",
+           children: Wm
+         }), (0, tm.jsxs)(Ym.l, {
+           className: "ShaderPackPublishButton",
+           disabled: !Rm,
+           loading: lm,
```

#### 32. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L367-L371` → after: `L458-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L458-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L458-L488) · [Before (L367-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/163.js#L367-L371)

```diff
-             (0, lH.h)(), Um((0, kH.h)({
-               name: Hm.getPlayerName()
-             }), {
-               state: lH.c
-             })
+             !async function() {
+               var mm;
+               if (!Tm) return;
+               const {
+                 name: xm,
+                 description: Qm
+               } = null !== Jm && void 0 !== Jm ? Jm : {
+                 name: Lm,
+                 description: wm.trim()
+               }, am = {
+                 packId: null !== (mm = null === Jm || void 0 === Jm ? void 0 : Jm.packId) && void 0 !== mm ? mm : null,
+                 name: xm,
+                 description: Qm,
+                 apiVersion: Tm.pack.manifest.apiVersion,
+                 files: (0, nm.v)(Tm.pack.files),
+                 keepCircleShadows: !0 === Tm.pack.manifest.keepCircleShadows
+ ... (15 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L374-L375` → after: `L491-L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L491-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L491-L492) · [Before (L374-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/163.js#L374-L375)

```diff
-             name: "pen"
-           }), " ", mm("general:edit")]
+             name: "upload"
+           }), " ", km(Jm ? "shaderPackListing:uploadButton" : "shaderPackListing:publishButton")]
```

#### 34. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L400` → after: `L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L500) · [Before (L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/163.js#L400)

```diff
-         preview: Hm
+         picked: Qm
```

#### 35. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L404-L410` → after: `L504-L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L504-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L504-L532) · [Before (L404-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/163.js#L404-L410)

```diff
-       } = (0, Lm.I)(), dm = (0, zH.b)().retiredRankRefundTextKey, xm = (0, JH.j)(Hm, dm), Am = Hm.premiumCurrency.toLocaleString();
-       return (0, AH.jsx)(AH.Fragment, {
-         children: Um(dm, {
-           time: xm,
-           amount: Am,
-           superFriendLimit: (0, ZH.e)([vH.p.rank]),
-           friendLimit: (0, ZH.e)([])
+       } = (0, bm.A)(), {
+         validation: Xm
+       } = Qm;
+       if (null === Xm) return (0, tm.jsx)("div", {
+         className: "ShaderPackPublishNote",
+         children: am("shaderPackListing:publishUnchecked")
+       });
+       if (!Xm.ok) {
+         const {
+           forWarnings: mm,
+           errors: xm,
+           warnings: Qm
+         } = (0, Dm.c)(Xm);
+         return (0, tm.jsxs)(tm.Fragment, {
+           children: [(0, tm.jsxs)("div", {
+             className: "ShaderPackPublishNote Error",
+ ... (13 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L415-L421` → after: `L576-L584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L576-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L576-L584) · [Before (L415-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/163.js#L415-L421)

```diff
-     function TH(mm, Hm) {
-       nH.NotificationProvider.showAlertPopup({
-         title: mm,
-         textOpts: Hm,
-         confirmText: "general:ok",
-         unlockPointerKey: "retiredRankRefund"
-       })
+     function nm() {
+       return Om ??= Promise.all([Qm.e(103), Qm.e(102), Qm.e(179)]).then((() => Qm(44299))).then((mm => {
+         let {
+           FORMER_BLOCK_IMAGE_NAMES: xm,
+           textureNameToIndex: Qm,
+           textureAnimationData: Om
+         } = mm;
+         return Xm ??= (0, am.l)(Qm, Om, xm), Xm
+       })), Om
```

#### 37. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L424-L426` → after: `L587-L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L587-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L587-L589) · [Before (L424-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/163.js#L424-L426)

```diff
-     function eH(mm, Hm, Um) {
-       const dm = Hm instanceof sH.b ? Hm.errorMessageForUser : null;
-       null === dm && console.error(`Retired rank refund: ${mm} failed:`, Hm), TH(null !== dm && void 0 !== dm ? dm : Um)
+     function gm() {
+       if (null === Xm) throw new Error("Shader pack textures read before loadShaderPackTextures");
+       return Xm
```

#### 38. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L16339` → after: `L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L592) · [Before (L16339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/163.js#L16339)

```diff
-   40082: (mm, Hm, Um) => {
+   11082: (mm, xm, Qm) => {
```

#### 39. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L16343-L16354` → after: `L595-L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L595-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L595-L596) · [Before (L16343-L16354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/163.js#L16343-L16354)

```diff
-       d: () => xm,
-       f: () => Bm,
-       g: () => hm,
-       i: () => Lm,
-       m: () => Dm,
-       n: () => Rm,
-       q: () => lm,
-       s: () => sm,
-       t: () => am,
-       v: () => bm,
-       w: () => Pm,
-       y: () => Fm
+       e: () => Fm,
+       g: () => ym
```

#### 40. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L16356-L16392` → after: `L598-L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L598-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L598-L604) · [Before (L16356-L16392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/163.js#L16356-L16392)

```diff
-     var dm = Um(151);
-     const xm = "bedwarsHud:",
-       Am = ["Coal", "Iron Bar", "Diamond", "Moonstone"];
- 
-     function Dm(mm) {
-       if ("" !== mm) return {
-         "--team": (0, dm.E)(mm),
-         "--teamText": (0, dm.F)(mm)
-       }
-     }
- 
-     function Bm(mm) {
-       return `${(0,dm.A)(mm)} Bed`
-     }
- 
-     function Pm(mm) {
- ... (21 more removed lines; see GitHub link above)
+     var am = Qm(6520),
+       Xm = Qm(11086),
+       Om = Qm(11093),
+       nm = Qm(11074),
+       gm = Qm(774);
+     const Ym = 100,
+       cm = ["Not implemented as constant expression", "invalid `switch` case selector value"];
```

#### 41. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L16395-L16410` → after: `L607-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L607-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L607-L617) · [Before (L16395-L16410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/163.js#L16395-L16410)

```diff
-       switch (mm) {
-         case "moonstone2":
-         case "moonstone3":
-           return "Moonstone";
-         case "diamond2":
-         case "diamond3":
-           return "Diamond";
-         case "centreGensRare":
-           return "Rare Lucky Block";
-         case "outerGensSuper":
-           return "Super Lucky Block";
-         case "bedsGone":
-           return "Red Bed";
-         case "unfortifyBeds":
-         case "slowerRespawns":
-           return null
+       var xm;
+       const Qm = null !== (xm = mm.warnings) && void 0 !== xm ? xm : [],
+         am = mm.errors.length > 0 && 0 === mm.moreErrors && mm.errors.every((mm => null !== mm.file && cm.some((xm => mm.message.includes(xm))) && Qm.some((xm => xm.file === mm.file && xm.line === mm.line))));
+       return am ? {
+         forWarnings: am,
+         errors: Qm,
+         warnings: []
+       } : {
+         forWarnings: am,
+         errors: mm.errors,
+         warnings: Qm
```

#### 42. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L16420-L16422` → after: `L622-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L622-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L622-L623) · [Before (L16420-L16422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/163.js#L16420-L16422)

```diff
-       return km.has(Hm) ? mm(`${xm}upgrade_${Hm}`, {
-         level: (0, dm.x)(Um)
-       }) : mm("alarm" === Hm && Um >= 2 ? `${xm}upgrade_recallAlarm` : `${xm}upgrade_${Hm}`)
+       let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, gm.I)();
+       return em(mm, mm.jB(xm, (0, nm.shaderPackTextures)()), Qm, am)
```

#### 43. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L16424-L16430` → after: `L625-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L625-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L625-L637) · [Before (L16424-L16430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/163.js#L16424-L16430)

```diff
- 
-     function lm(mm) {
-       return mm.chest ? null : Am.map((Hm => {
-         let Um = 0;
-         for (const xm of mm.player) {
-           var dm;
-           if ((null === xm || void 0 === xm ? void 0 : xm.name) === Hm) Um += null !== (dm = xm.amount) && void 0 !== dm ? dm : 1
+     async function em(mm, xm, Qm, Xm) {
+       if (xm.errors.length > 0) return bm(mm, xm.errors, xm);
+       const Om = await
+       function(mm) {
+         return (0, gm.c)(mm, "validate the shader pack")
+       }(Xm);
+       if (!Om) return null;
+       if (void 0 !== Qm && (0, am.x)(Qm)) return bm(mm, [], xm);
+       const nm = await async function(mm) {
+         try {
+           return await mm.requestDevice()
+         } catch (xm) {
+           return console.error("Couldn't get a WebGPU device to validate the shader pack.", xm), null
```

#### 44. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L16432-L16527` → after: `L639-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L639-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L639-L669) · [Before (L16432-L16527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/163.js#L16432-L16527)

```diff
-         return Um
-       })).join(",")
-     }
- 
-     function Im(mm) {
-       return mm.split(",").map(Number)
-     }
- 
-     function Nm(mm, Hm) {
-       const Um = null === Hm ? void 0 : Im(Hm);
-       return Object.fromEntries(Am.map(((Hm, dm) => {
-         var xm;
-         const Am = mm[Hm],
-           Dm = null !== (xm = null === Am || void 0 === Am ? void 0 : Am.amount) && void 0 !== xm ? xm : 0,
-           Bm = null === Am || void 0 === Am ? void 0 : Am.inventoryAmount;
-         return [Hm, Um && void 0 !== Bm ? Math.max(0, Dm + Um[dm] - Bm) : Dm]
- ... (80 more removed lines; see GitHub link above)
+       }(Om);
+       if (!nm) return null;
+       let Ym = !1;
+       nm.lost.then((() => {
+         Ym = !0
+       }));
+       try {
+         const Qm = await Promise.all(xm.validationModules.map((xm => async function(mm, xm, Qm) {
+           xm.pushErrorScope("validation");
+           const am = xm.createShaderModule({
+               code: Qm.code
+             }),
+             Xm = xm.popErrorScope(),
+             {
+               messages: Om
+             } = await am.getCompilationInfo(),
+ ... (15 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L16557-L16822` → after: `L673-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L673-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L673-L686) · [Before (L16557-L16822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/163.js#L16557-L16822)

```diff
-       const Um = await Rm(mm, Hm);
-       if ("taken" !== Um.outcome) return Um;
-       for (const dm of Im) {
-         const Um = lm(Hm, dm),
-           xm = await Rm(mm, Um);
-         if ("taken" !== xm.outcome) return xm
-       }
-       return {
-         outcome: "taken"
-       }
-     }
-   },
-   39942: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => Bm,
-       d: () => Am,
- ... (250 more removed lines; see GitHub link above)
+       var Qm, am;
+       let Ym = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => xm.jB((0, Om.storedShaderPackFiles)(mm), (0, nm.shaderPackTextures)());
+       if (!(0, Om.shaderPackNeedsCheck)(mm, xm) || (0, Om.isOtherApiVersion)(mm) || null !== (Qm = mm.validation) && void 0 !== Qm && Qm.failedInGame) return mm;
+       const cm = await em(xm, Ym(), (0, Xm.shippedPresetOf)(mm), (0, gm.I)());
+       if (!cm) return mm;
+       const Km = !1 === (null === (am = mm.validation) || void 0 === am ? void 0 : am.ok) && !mm.validation.fromRecheck,
+         ym = {
+           ...mm,
+           validation: Km ? cm : {
+             ...cm,
+             fromRecheck: !0
+           }
+         };
+       return await (0, Om.replaceShaderPack)(mm, ym, xm) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), ym
```

#### 46. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L17012-L17045` → after: `L689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L689) · [Before (L17012-L17045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/163.js#L17012-L17045)

```diff
-     function xm(mm) {
-       let Hm, Um = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
-       if ("number" === typeof mm) {
-         if (!Number.isFinite(mm)) return "0";
-         if (Math.abs(mm) < 100) {
-           const Hm = mm < 0 ? "-" : "",
-             Um = Math.abs(mm);
-           return Um >= 10 ? `${Hm}${Um.toFixed(1).replace(/\.0$/,"")}` : `${Hm}${Um.toFixed(2).replace(/\.?0+$/,"")}`
-         }
-         Hm = BigInt(Math.floor(mm))
-       } else Hm = mm;
-       const xm = Hm < 0n ? -Hm : Hm,
-         Am = Hm < 0n ? "-" : "",
-         Dm = xm.toString();
-       if (Dm.length <= Um) return `${Am}${Dm}`;
-       const Bm = 3 * Math.floor((Dm.length - 1) / 3);
- ... (18 more removed lines; see GitHub link above)
+     function bm(mm, xm, Qm) {
```

#### 47. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L17047-L17048` → after: `L691-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L691-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L691-L696) · [Before (L17047-L17048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/163.js#L17047-L17048)

```diff
-         threshold: Number(Hm),
-         suffix: Um
+         headerVersion: (0, Om.pageShaderPackValidationVersion)(mm),
+         ok: 0 === xm.length,
+         errors: xm.slice(0, Ym),
+         moreErrors: Math.max(0, xm.length - Ym),
+         offInStrict: Qm.offInStrict,
+         warnings: Qm.warnings
```

#### 48. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L17127` → after: `L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L700) · [Before (L17127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/163.js#L17127)

```diff
-   10451: (mm, Hm, Um) => {
+   8762: (mm, xm, Qm) => {
```

#### 49. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L17199-L17200` → after: `L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L711) · [Before (L17199-L17200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/163.js#L17199-L17200)

```diff
-       w: () => Am,
-       y: () => Lm
+       x: () => em
```

#### 50. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L17219` → after: `L730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L730) · [Before (L17219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/163.js#L17219)

```diff
-         if ("string" !== typeof dm) return `${Um} isn't text.`;
+         if ("string" !== typeof am) return `${Qm} isn't text.`;
```

#### 51. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L17228` → after: `L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L739) · [Before (L17228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/163.js#L17228)

```diff
-           if (mm.length > Bm) return `The pack has more than ${Bm} .wgsl files.`;
+           if (mm.length > gm) return `The pack has more than ${gm} .wgsl files.`;
```

#### 52. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L17236` → after: `L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L747) · [Before (L17236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/163.js#L17236)

```diff
-             if (Hm.has(Um)) return `The pack has two files at ${Um}.`;
+             if (xm.has(Qm)) return `The pack has two files at ${Qm}.`;
```

#### 53. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L17239` → after: `L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L750) · [Before (L17239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/163.js#L17239)

```diff
-           return bm(mm) > Dm ? `The pack's .wgsl files are over ${Dm/1024} KB in total.` : null
+           return em(mm) > nm ? `The pack's .wgsl files are over ${nm/1024} KB in total.` : null
```

#### 54. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L17265` → after: `L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L776) · [Before (L17265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/163.js#L17265)

```diff
-       if (mm.length > Pm) return `A file path is over ${Pm} characters.`;
+       if (mm.length > Ym) return `A file path is over ${Ym} characters.`;
```

#### 55. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L17300` → after: `L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L811) · [Before (L17300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/163.js#L17300)

```diff
-           return (Hm[Um]?.numAnimStates ?? 0) > 1 && !Bm.has(dm) ? dm : mm
+           return (xm[Qm]?.numAnimStates ?? 0) > 1 && !gm.has(am) ? am : mm
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/164.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/164.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711)

#### 1. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/164.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/164.js#L2)

```diff
- export const ids = [164, 167, 206];
+ export const ids = [164, 298];
```

#### 2. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/164.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/164.js#L4)

```diff
-   8811: (mm, Hm, Um) => {
+   39846: (mm, xm, Qm) => {
```

#### 3. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L6` → after: `L6-L16471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L6-L16471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/164.js#L6-L16471) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/164.js#L6)

```diff
-       d: () => dm.j,
+       c: () => nm
+     });
+     var am = Qm(54);
+     const Xm = 2e3,
+       Om = 10;
+ 
+     function nm(mm) {
+       let {
+         waiting: xm,
+         store: Qm,
+         data: nm,
+         arrived: gm,
+         onArrived: Ym,
+         onGaveUp: cm
+       } = mm;
+       const Km = (0, am.useRef)({
+ ... (16450 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L8` → after: `L16473-L16588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R16473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L16473-L16588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/164.js#L16473-L16588) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/164.js#L8)

```diff
-       i: () => dm.v
+       i: () => nm,
+       k: () => Vm,
+       m: () => Dm,
+       o: () => tm,
+       q: () => Fm,
+       t: () => em,
+       x: () => Ym
+     });
+     var am = Qm(135);
+     const Xm = "bedwarsHud:",
+       Om = ["Coal", "Iron Bar", "Diamond", "Moonstone"];
+ 
+     function nm(mm) {
+       if ("" !== mm) return {
+         "--team": (0, am.C)(mm),
+         "--teamText": (0, am.D)(mm)
+ ... (100 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L10` → after: `L16590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R16590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L16590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/164.js#L16590) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/164.js#L10)

```diff
-     var dm = Um(8818);
+     var am = Qm(8762);
```

#### 6. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L16` → after: `L16596-L16609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R16596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L16596-L16609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/164.js#L16596-L16609) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/164.js#L16)

```diff
-   44675: (mm, Hm, Um) => {
+   11097: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => Xm,
+       d: () => Om
+     });
+     var am = Qm(32);
+     const Xm = "shaderPack";
+     async function Om() {
+       var mm;
+       let xm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+       return null !== (mm = await am.e.getItem(Xm, xm)) && void 0 !== mm ? mm : null
+     }
+   },
+   39436: (mm, xm, Qm) => {
```

#### 7. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L19-L39` → after: `L16613-L16652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R16613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L16613-L16652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/164.js#L16613-L16652) · [Before (L19-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/164.js#L19-L39)

```diff
-       installListedShaderPack: () => bm
-     });
-     var dm = Um(11013),
-       xm = Um(8818),
-       Am = Um(1478),
-       Dm = Um(11061),
-       Bm = Um(8811),
-       Pm = Um(6419),
-       Lm = Um(6431),
-       Fm = Um(11107),
-       hm = Um(11093);
-     async function bm(mm) {
-       const Hm = await (0, Dm.loadPageShaderPackCompiler)();
-       if (null === Hm) return {
-         kind: "failed",
-         reason: "compiler"
- ... (5 more removed lines; see GitHub link above)
+       h: () => Vm,
+       j: () => bm
+     });
+     var am = Qm(433),
+       Xm = Qm(1518),
+       Om = Qm(1485),
+       nm = Qm(1397),
+       gm = Qm(2397);
+     const Ym = {
+       offline: "homePage:onboardingNameNoAccount",
+       outdated: "general:updatedReloading",
+       busy: "homePage:changeNameTooFast",
+       server: "homePage:changeNameFailed"
+     };
+ 
+     function cm(mm) {
+ ... (24 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L43-L89` → after: `L16663-L16688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R16663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L16663-L16688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/164.js#L16663-L16688) · [Before (L43-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/164.js#L43-L89)

```diff
-       const Um = await async function(mm) {
-         let {
-           packId: Hm,
-           sourceHash: Um
-         } = mm;
-         try {
-           const mm = await fetch(`${Am.clientSideServerUrls.s3Url}/${(0,dm.Q)(Hm,Um)}`, {
-             headers: {
-               Accept: "application/json"
-             }
-           });
-           if (!mm.ok) return console.error(`Failed to download shader pack ${Hm} (${mm.status})`), null;
-           const xm = await mm.json();
-           return "object" !== typeof xm || null === xm ? (console.error(`Shader pack ${Hm}'s source isn't an object`), null) : xm
-         } catch (xm) {
-           return console.error(`Failed to download shader pack ${Hm}`, xm), null
- ... (31 more removed lines; see GitHub link above)
+       const Qm = await ym(mm, "/index/name/update", {
+         name: xm
+       });
+       return em(Qm) ? Qm : "err" in Qm ? Fm(Qm.err) : Qm.nameExists ? {
+         outcome: "taken"
+       } : (mm.setPlayerName(xm), {
+         outcome: "changed",
+         name: xm
+       })
+     }
+ 
+     function Dm(mm, xm) {
+       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
+       const am = 1 === xm ? 1 : 10 ** (xm - 1),
+         Om = String(am + Math.floor(Qm() * (10 ** xm - am)));
+       return `${mm.slice(0,Xm.g-xm)}${Om}`
+ ... (10 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L91-L95` → after: `L16690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R16690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L16690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/164.js#L16690) · [Before (L91-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/164.js#L91-L95)

```diff
-         kind: "loaded",
-         stored: (0, Fm.toStoredShaderPack)(am, bm, {
-           packId: mm.packId,
-           sourceHash: mm.sourceHash
-         })
+         outcome: "taken"
```

#### 10. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L99` → after: `L16694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R16694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L16694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/164.js#L16694) · [Before (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/164.js#L99)

```diff
-   11078: (mm, Hm, Um) => {
+   39648: (mm, xm, Qm) => {
```

#### 11. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L102` → after: `L16697-L16698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R16697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L16697-L16698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/164.js#L16697-L16698) · [Before (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/164.js#L102)

```diff
-       shaderPackTextures: () => Bm
+       g: () => Om,
+       i: () => nm
```

#### 12. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L104-L106` → after: `L16700-L16729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R16700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L16700-L16729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/164.js#L16700-L16729) · [Before (L104-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/164.js#L104-L106)

```diff
-     var dm = Um(8818);
-     let xm = null,
-       Am = null;
+     var am = Qm(39530);
+     let Xm = null;
+ 
+     function Om(mm) {
+       Xm = null === mm ? null : {
+         ...mm
+       }
+     }
+ 
+     function nm(mm) {
+       return null === Xm ? mm : {
+         horizontal: Math.min(mm.horizontal, Xm.horizontal),
+         vertical: Math.min(mm.vertical, Xm.vertical)
+       }
+     }
+ 
+ ... (14 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L109-L116` → after: `L16732-L16733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R16732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L16732-L16733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/164.js#L16732-L16733) · [Before (L109-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/164.js#L109-L116)

```diff
-       return Am ??= Promise.all([Um.e(102), Um.e(178)]).then((() => Um(44663))).then((mm => {
-         let {
-           FORMER_BLOCK_IMAGE_NAMES: Hm,
-           textureNameToIndex: Um,
-           textureAnimationData: Am
-         } = mm;
-         return xm ??= (0, dm.n)(Um, Am, Hm), xm
-       })), Am
+       var mm;
+       return null === (mm = am.e.get("showDistantNametags")) || void 0 === mm || mm
```

#### 14. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L120` → after: `L16737-L16753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R16737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L16737-L16753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/164.js#L16737-L16753) · [Before (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/164.js#L120)

```diff
-       if (null === xm) throw new Error("Shader pack textures read before loadShaderPackTextures");
+       var mm;
+       return null !== (mm = function() {
+         const mm = new URLSearchParams(window.location.search).get(Om),
+           xm = null === mm || "" === mm ? NaN : Number(mm);
+         return Number.isFinite(xm) && xm >= 0 ? Math.min(xm, nm) : null
+       }()) && void 0 !== mm ? mm : gm() ? 0 : Xm
+     }
+   },
+   10431: (mm, xm, Qm) => {
+     function am(mm) {
+       let xm = Om[mm];
+       const Qm = mm.split(" ");
+       if (Qm.splice(Qm.length - 2, 2), Qm.length > 0) {
+         const mm = Qm.join(" "),
+           am = Xm[mm];
+         am && (xm = am)
+ ... (1 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L124` → after: `L17208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R17208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L17208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/164.js#L17208) · [Before (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/164.js#L124)

```diff
-   11093: (mm, Hm, Um) => {
+   10417: (mm, xm, Qm) => {
```

#### 16. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L127-L128` → after: `L17211-L17214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R17211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L17211-L17214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/164.js#L17211-L17214) · [Before (L127-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/164.js#L127-L128)

```diff
-       f: () => am,
-       i: () => hm
+       c: () => um,
+       g: () => bm,
+       h: () => ym,
+       k: () => em
```

#### 17. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L130-L136` → after: `L17216-L17222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R17216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L17216-L17222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/164.js#L17216-L17222) · [Before (L130-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/164.js#L130-L136)

```diff
-     var dm = Um(6435),
-       xm = Um(11102),
-       Am = Um(11107),
-       Dm = Um(11078),
-       Bm = Um(807);
-     const Pm = 100,
-       Lm = ["Not implemented as constant expression", "invalid `switch` case selector value"];
+     var am = Qm(10422),
+       Xm = Qm(10439),
+       Om = Qm(10431),
+       nm = Qm(123);
+     const gm = new Set(["Air", "Unloaded", "temp"]),
+       Ym = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
+       cm = new Set(am.f);
```

#### 18. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L140-L150` → after: `L17226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R17226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L17226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/164.js#L17226) · [Before (L140-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/164.js#L140-L150)

```diff
-       const Um = null !== (Hm = mm.warnings) && void 0 !== Hm ? Hm : [],
-         dm = mm.errors.length > 0 && 0 === mm.moreErrors && mm.errors.every((mm => null !== mm.file && Lm.some((Hm => mm.message.includes(Hm))) && Um.some((Hm => Hm.file === mm.file && Hm.line === mm.line))));
-       return dm ? {
-         forWarnings: dm,
-         errors: Um,
-         warnings: []
-       } : {
-         forWarnings: dm,
-         errors: mm.errors,
-         warnings: Um
-       }
+       return !gm.has(mm) && !Ym.test(mm) && (null === (xm = (0, nm.b)(Xm.f, mm)) || void 0 === xm ? void 0 : xm.name) === mm
```

#### 19. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L153-L155` → after: `L17229-L17230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R17229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L17229-L17230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/164.js#L17229-L17230) · [Before (L153-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/164.js#L153-L155)

```diff
-     function hm(mm, Hm, Um) {
-       let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Bm.y)();
-       return bm(mm, mm.GV(Hm, (0, Dm.shaderPackTextures)()), Um, dm)
+     function ym(mm) {
+       return cm.has(mm)
```

#### 20. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L157-L202` → after: `L17232-L17234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R17232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L17232-L17234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/164.js#L17232-L17234) · [Before (L157-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/164.js#L157-L202)

```diff
-     async function bm(mm, Hm, Um, xm) {
-       if (Hm.errors.length > 0) return km(mm, Hm.errors, Hm);
-       const Am = await
-       function(mm) {
-         return (0, Bm.b)(mm, "validate the shader pack")
-       }(xm);
-       if (!Am) return null;
-       if (void 0 !== Um && (0, dm.s)(Um)) return km(mm, [], Hm);
-       const Dm = await async function(mm) {
-         try {
-           return await mm.requestDevice()
-         } catch (Hm) {
-           return console.error("Couldn't get a WebGPU device to validate the shader pack.", Hm), null
-         }
-       }(Am);
-       if (!Dm) return null;
- ... (30 more removed lines; see GitHub link above)
+ 
+     function em(mm) {
+       return Km(mm) || ym(mm)
```

#### 21. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L204-L218` → after: `L17236-L17239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R17236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L17236-L17239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/164.js#L17236-L17239) · [Before (L204-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/164.js#L204-L218)

```diff
-     async function am(mm, Hm) {
-       var Um, dm;
-       let Pm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => Hm.GV((0, Am.storedShaderPackFiles)(mm), (0, Dm.shaderPackTextures)());
-       if (!(0, Am.shaderPackNeedsCheck)(mm, Hm) || (0, Am.isOtherApiVersion)(mm) || null !== (Um = mm.validation) && void 0 !== Um && Um.failedInGame) return mm;
-       const Lm = await bm(Hm, Pm(), (0, xm.shippedPresetOf)(mm), (0, Bm.y)());
-       if (!Lm) return mm;
-       const Fm = !1 === (null === (dm = mm.validation) || void 0 === dm ? void 0 : dm.ok) && !mm.validation.fromRecheck,
-         hm = {
-           ...mm,
-           validation: Fm ? Lm : {
-             ...Lm,
-             fromRecheck: !0
-           }
-         };
-       return await (0, Am.replaceShaderPack)(mm, hm, Hm) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), hm
+     const Fm = ["SuperGem", "MemberCore"];
+ 
+     function bm(mm) {
+       return Fm.includes(mm)
```

#### 22. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L221-L229` → after: `L17243-L17249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R17243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L17243-L17249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/164.js#L17243-L17249) · [Before (L221-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/164.js#L221-L229)

```diff
-     function km(mm, Hm, Um) {
-       return {
-         headerVersion: (0, Am.pageShaderPackValidationVersion)(mm),
-         ok: 0 === Hm.length,
-         errors: Hm.slice(0, Pm),
-         moreErrors: Math.max(0, Hm.length - Pm),
-         offInStrict: Um.offInStrict,
-         warnings: Um.warnings
-       }
+     function Dm() {
+       return null === Vm && (Xm.e.finish(), Vm = Object.keys(Xm.f).filter(Km).sort(((mm, xm) => Number(void 0 === Xm.f[mm].type) - Number(void 0 === Xm.f[xm].type)))), Vm
+     }
+ 
+     function um(mm) {
+       var xm, Qm;
+       return ("GrayscaleArmour" === (null === (xm = (0, nm.b)(Xm.f, mm)) || void 0 === xm ? void 0 : xm.type) || Object.hasOwn(Om.e, mm)) && null !== (Qm = (0, Om.f)(mm)) && void 0 !== Qm ? Qm : null
```

#### 23. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L232` → after: `L17252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R17252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L17252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/164.js#L17252) · [Before (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/164.js#L232)

```diff
-   8818: (mm, Hm, Um) => {
+   10422: (mm, xm, Qm) => {
```

#### 24. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L237` → after: `L17255-L17317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R17255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L17255-L17317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/164.js#L17255-L17317) · [Before (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/164.js#L237)

```diff
-       g: () => Dm,
+       f: () => Xm
+     });
+     const am = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrow … [truncated]
+       Xm = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack",  … [truncated]
+   },
+   10575: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => Xm,
+       i: () => Om
+     });
+     var am = Qm(10480);
+     const Xm = "Air",
+       Om = new am.g(Xm, 0, "", (0, am.n)(""))
+   },
+   39912: (mm, xm, Qm) => {
+     Qm.d(xm, {
+ ... (47 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L242-L243` → after: `L17325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R17325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L17325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/164.js#L17325) · [Before (L242-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/164.js#L242-L243)

```diff
-       w: () => Am,
-       y: () => Lm
+       x: () => em
```

#### 26. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L262` → after: `L17344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R17344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L17344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/164.js#L17344) · [Before (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/164.js#L262)

```diff
-         if ("string" !== typeof dm) return `${Um} isn't text.`;
+         if ("string" !== typeof am) return `${Qm} isn't text.`;
```

#### 27. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L271` → after: `L17353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R17353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L17353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/164.js#L17353) · [Before (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/164.js#L271)

```diff
-           if (mm.length > Bm) return `The pack has more than ${Bm} .wgsl files.`;
+           if (mm.length > gm) return `The pack has more than ${gm} .wgsl files.`;
```

#### 28. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L279` → after: `L17361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R17361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L17361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/164.js#L17361) · [Before (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/164.js#L279)

```diff
-             if (Hm.has(Um)) return `The pack has two files at ${Um}.`;
+             if (xm.has(Qm)) return `The pack has two files at ${Qm}.`;
```

#### 29. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L282` → after: `L17364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R17364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L17364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/164.js#L17364) · [Before (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/164.js#L282)

```diff
-           return bm(mm) > Dm ? `The pack's .wgsl files are over ${Dm/1024} KB in total.` : null
+           return em(mm) > nm ? `The pack's .wgsl files are over ${nm/1024} KB in total.` : null
```

#### 30. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L308` → after: `L17390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R17390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L17390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/164.js#L17390) · [Before (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/164.js#L308)

```diff
-       if (mm.length > Pm) return `A file path is over ${Pm} characters.`;
+       if (mm.length > Ym) return `A file path is over ${Ym} characters.`;
```

#### 31. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L343` → after: `L17425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R17425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L17425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/164.js#L17425) · [Before (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/164.js#L343)

```diff
-           return (Hm[Um]?.numAnimStates ?? 0) > 1 && !Bm.has(dm) ? dm : mm
+           return (xm[Qm]?.numAnimStates ?? 0) > 1 && !gm.has(am) ? am : mm
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/165.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/165.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c)

#### 1. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/165.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/165.js#L2)

```diff
- export const ids = [165, 167, 206, 207, 210];
+ export const ids = [165, 168, 207];
```

#### 2. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/165.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/165.js#L4)

```diff
-   8811: (mm, Hm, Um) => {
+   8753: (mm, xm, Qm) => {
```

#### 3. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L7-L8` → after: `L7-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/165.js#L7-L8) · [Before (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/165.js#L7-L8)

```diff
-       g: () => xm,
-       i: () => dm.v
+       f: () => Xm,
+       j: () => am.o
```

#### 4. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L10` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/165.js#L10) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/165.js#L10)

```diff
-     var dm = Um(8818);
+     var am = Qm(8762);
```

#### 5. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L16-L205` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/165.js#L16) · [Before (L16-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/165.js#L16-L205)

```diff
-   11107: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       forgetOwnShaderPack: () => Mm,
-       forgetShaderPackActiveHint: () => zm,
-       isOtherApiVersion: () => Zm,
-       isShaderPackActive: () => tm,
-       loadOwnShaderPack: () => pm,
-       pageShaderPackValidationVersion: () => Cm,
-       reconcileStoredShaderPackHint: () => om,
-       removeShaderPack: () => cm,
-       removeShaderPackIf: () => Xm,
-       replaceShaderPack: () => Km,
-       restoreOwnShaderPack: () => sm,
-       saveShaderPack: () => Im,
-       shaderPackNeedsCheck: () => nm,
-       storedPackOutcome: () => jm,
- ... (174 more removed lines; see GitHub link above)
+   44316: (mm, xm, Qm) => {
```

#### 6. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L210` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/165.js#L104) · [Before (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/165.js#L210)

```diff
-     var dm = Um(8818);
+     var am = Qm(8762);
```

#### 7. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L215` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/165.js#L109) · [Before (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/165.js#L215)

```diff
-       return Am ??= Promise.all([Um.e(102), Um.e(178)]).then((() => Um(44663))).then((mm => {
+       return Om ??= Promise.all([Qm.e(103), Qm.e(102), Qm.e(179)]).then((() => Qm(44299))).then((mm => {
```

#### 8. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L221` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/165.js#L115) · [Before (L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/165.js#L221)

```diff
-         return xm ??= (0, dm.n)(Um, Am, Hm), xm
+         return Xm ??= (0, am.l)(Qm, Om, xm), Xm
```

#### 9. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L230` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/165.js#L124) · [Before (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/165.js#L230)

```diff
-   8818: (mm, Hm, Um) => {
+   11082: (mm, xm, Qm) => {
```

#### 10. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L235` → after: `L127-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L127-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/165.js#L127-L235) · [Before (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/165.js#L235)

```diff
-       g: () => Dm,
+       e: () => Fm,
+       g: () => ym
+     });
+     var am = Qm(6520),
+       Xm = Qm(11086),
+       Om = Qm(11093),
+       nm = Qm(11074),
+       gm = Qm(774);
+     const Ym = 100,
+       cm = ["Not implemented as constant expression", "invalid `switch` case selector value"];
+ 
+     function Km(mm) {
+       var xm;
+       const Qm = null !== (xm = mm.warnings) && void 0 !== xm ? xm : [],
+         am = mm.errors.length > 0 && 0 === mm.moreErrors && mm.errors.every((mm => null !== mm.file && cm.some((xm => mm.message.includes(xm))) && Qm.some((xm => xm.file === mm.file && xm.line === mm.line))));
+       return am ? {
+ ... (93 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L240-L241` → after: `L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/165.js#L243) · [Before (L240-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/165.js#L240-L241)

```diff
-       w: () => Am,
-       y: () => Lm
+       x: () => em
```

#### 12. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L260` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/165.js#L262) · [Before (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/165.js#L260)

```diff
-         if ("string" !== typeof dm) return `${Um} isn't text.`;
+         if ("string" !== typeof am) return `${Qm} isn't text.`;
```

#### 13. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L269` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/165.js#L271) · [Before (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/165.js#L269)

```diff
-           if (mm.length > Bm) return `The pack has more than ${Bm} .wgsl files.`;
+           if (mm.length > gm) return `The pack has more than ${gm} .wgsl files.`;
```

#### 14. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L277` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/165.js#L279) · [Before (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/165.js#L277)

```diff
-             if (Hm.has(Um)) return `The pack has two files at ${Um}.`;
+             if (xm.has(Qm)) return `The pack has two files at ${Qm}.`;
```

#### 15. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L280` → after: `L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/165.js#L282) · [Before (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/165.js#L280)

```diff
-           return bm(mm) > Dm ? `The pack's .wgsl files are over ${Dm/1024} KB in total.` : null
+           return em(mm) > nm ? `The pack's .wgsl files are over ${nm/1024} KB in total.` : null
```

#### 16. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L306` → after: `L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/165.js#L308) · [Before (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/165.js#L306)

```diff
-       if (mm.length > Pm) return `A file path is over ${Pm} characters.`;
+       if (mm.length > Ym) return `A file path is over ${Ym} characters.`;
```

#### 17. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L341` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/165.js#L343) · [Before (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/165.js#L341)

```diff
-           return (Hm[Um]?.numAnimStates ?? 0) > 1 && !Bm.has(dm) ? dm : mm
+           return (xm[Qm]?.numAnimStates ?? 0) > 1 && !gm.has(am) ? am : mm
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/166.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/166.js` (27 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122)

#### 1. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/166.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/166.js#L2)

```diff
- export const ids = [166, 167, 206];
+ export const ids = [166, 168, 207, 208, 211];
```

#### 2. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/166.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/166.js#L4)

```diff
-   8811: (mm, Hm, Um) => {
+   8753: (mm, xm, Qm) => {
```

#### 3. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L7-L8` → after: `L7-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/166.js#L7-L8) · [Before (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/166.js#L7-L8)

```diff
-       g: () => xm,
-       i: () => dm.v
+       f: () => Xm,
+       j: () => am.o
```

#### 4. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L10` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/166.js#L10) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/166.js#L10)

```diff
-     var dm = Um(8818);
+     var am = Qm(8762);
```

#### 5. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L16` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/166.js#L16) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/166.js#L16)

```diff
-   43023: (mm, Hm, Um) => {
+   11093: (mm, xm, Qm) => {
```

#### 6. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L18-L21` → after: `L18-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L18-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/166.js#L18-L34) · [Before (L18-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/166.js#L18-L21)

```diff
-       ShaderPackPage: () => am,
-       harnessShaderPackMode: () => Im,
-       setHarnessUrlShaderPack: () => lm,
-       shaderPackPage: () => Rm
+       forgetOwnShaderPack: () => Am,
+       forgetShaderPackActiveHint: () => Um,
+       isOtherApiVersion: () => sm,
+       isShaderPackActive: () => rm,
+       loadOwnShaderPack: () => Jm,
+       pageShaderPackValidationVersion: () => Gm,
+       reconcileStoredShaderPackHint: () => hm,
+       removeShaderPack: () => Sm,
+       removeShaderPackIf: () => Tm,
+       replaceShaderPack: () => Zm,
+       restoreOwnShaderPack: () => tm,
+       saveShaderPack: () => um,
+       shaderPackNeedsCheck: () => fm,
+       storedPackOutcome: () => dm,
+       storedShaderPackFiles: () => bm,
+       switchShaderPack: () => Pm,
+ ... (1 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L23-L38` → after: `L36-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L36-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/166.js#L36-L53) · [Before (L23-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/166.js#L23-L38)

```diff
-     var dm = Um(92),
-       xm = (Um(6413), Um(6435)),
-       Am = Um(6419),
-       Dm = (Um(8811), Um(6409)),
-       Bm = Um(1072),
-       Pm = Um(11114),
-       Lm = Um(6392),
-       Fm = Um(6431);
-     Um(11078);
-     const hm = {
-         status: "active",
-         pack: {
-           name: "Low Preset",
-           builtIn: "low",
-           preset: "low",
-           fromTestArm: !0
+     var am = Qm(8762),
+       Xm = Qm(8753),
+       Om = Qm(32),
+       nm = Qm(6520),
+       gm = Qm(1067),
+       Ym = Qm(6464),
+       cm = Qm(11097),
+       Km = Qm(11074);
+     const ym = "shaderPackOwn";
+     let em = null;
+ 
+     function Fm(mm, xm, Qm) {
+       return {
+         manifest: mm.manifest,
+         files: (0, am.v)(mm.files),
+         validation: xm,
+ ... (2 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L40-L42` → after: `L55-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L55-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/166.js#L55-L133) · [Before (L40-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/166.js#L40-L42)

```diff
-       },
-       bm = {
-         status: "none"
+       }
+     }
+ 
+     function bm(mm) {
+       return Object.keys(mm.files).map((xm => ({
+         path: xm,
+         source: mm.files[xm]
+       })))
+     }
+     let Vm = Promise.resolve();
+ 
+     function Dm(mm) {
+       const xm = Vm.then(mm);
+       return Vm = xm.catch((() => {})), xm
+     }
+ 
+ ... (63 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L44-L142` → after: `L135-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L135-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/166.js#L135-L180) · [Before (L44-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/166.js#L44-L142)

```diff
-     class am {
-       constructor() {
-         this.stored = null, this.compiling = null, this.pagePack = null, this.resolved = null, this.taken = !1
-       }
-       preload() {
-         if (null === this.stored) {
-           if ((0, Dm.i)(dm.featureFlags.settings.canUseShaderPacks) && !(0, Fm.shaderPackPresetV2StartsHere)()) return this.stored = Promise.resolve(null), km().then((mm => {
-             mm && (0, Bm.h)(null)
-           })), this.stored;
-           this.prefetchHint() && !(0, Bm.g)() && this.compiler().catch((() => {})), this.stored = this.readStored()
-         }
-         return this.stored
-       }
-       prefetchHint() {
-         return (0, Dm.f)(dm.featureFlags.settings.canUseShaderPacks)
-       }
- ... (83 more removed lines; see GitHub link above)
+       if ((0, nm.j)(mm)) return {
+         kind: "active"
+       };
+       if (sm(mm)) return {
+         kind: "none",
+         reason: "otherApiVersion"
+       };
+       if (!1 === (null === (Qm = mm.validation) || void 0 === Qm ? void 0 : Qm.ok) && (mm.validation.failedInGame || !mm.validation.fromRecheck)) return {
+         kind: "none",
+         reason: "failedWhenLoaded"
+       };
+       if (null === xm) return {
+         kind: "none",
+         reason: "noCompiler"
+       };
+       const am = fm(mm, xm);
+ ... (30 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L145` → after: `L183-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L183-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/166.js#L183-L189) · [Before (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/166.js#L145)

```diff
-       return null
+       return Dm((async () => {
+         (0, gm.k)(null)
+       }))
+     }
+ 
+     function Nm(mm, xm) {
+       null !== mm && rm(mm, xm) && !(0, Ym.shaderPackPresetTestStopsForcing)(mm) ? (0, gm.k)(null !== (0, nm.n)(mm) ? "builtIn" : "active") : (0, gm.k)(null)
```

#### 11. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L148` → after: `L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/166.js#L192) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/166.js#L148)

```diff
-   11114: (mm, Hm, Um) => {
+   11097: (mm, xm, Qm) => {
```

#### 12. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L150-L151` → after: `L194-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L194-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/166.js#L194-L195) · [Before (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/166.js#L150-L151)

```diff
-       e: () => xm,
-       f: () => Am
+       b: () => Xm,
+       d: () => Om
```

#### 13. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L153` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/166.js#L197) · [Before (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/166.js#L153)

```diff
-     var dm = Um(25);
+     var am = Qm(32);
```

#### 14. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L161` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/166.js#L205) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/166.js#L161)

```diff
-   11078: (mm, Hm, Um) => {
+   11074: (mm, xm, Qm) => {
```

#### 15. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L163` → after: `L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/166.js#L207) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/166.js#L163)

```diff
-       d: () => Dm,
+       c: () => nm,
```

#### 16. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L166` → after: `L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/166.js#L210) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/166.js#L166)

```diff
-     var dm = Um(8818);
+     var am = Qm(8762);
```

#### 17. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L171` → after: `L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/166.js#L215) · [Before (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/166.js#L171)

```diff
-       return Am ??= Promise.all([Um.e(102), Um.e(178)]).then((() => Um(44663))).then((mm => {
+       return Om ??= Promise.all([Qm.e(103), Qm.e(102), Qm.e(179)]).then((() => Qm(44299))).then((mm => {
```

#### 18. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L177` → after: `L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/166.js#L221) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/166.js#L177)

```diff
-         return xm ??= (0, dm.n)(Um, Am, Hm), xm
+         return Xm ??= (0, am.l)(Qm, Om, xm), Xm
```

#### 19. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L186` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/166.js#L230) · [Before (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/166.js#L186)

```diff
-   8818: (mm, Hm, Um) => {
+   8762: (mm, xm, Qm) => {
```

#### 20. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L188-L191` → after: `L232-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/166.js#L232-L233) · [Before (L188-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/166.js#L188-L191)

```diff
-       A: () => Fm,
-       E: () => bm,
-       c: () => Bm,
-       g: () => Dm,
+       e: () => gm,
+       h: () => nm,
```

#### 21. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L196-L197` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/166.js#L241) · [Before (L196-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/166.js#L196-L197)

```diff
-       w: () => Am,
-       y: () => Lm
+       x: () => em
```

#### 22. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L216` → after: `L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/166.js#L260) · [Before (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/166.js#L216)

```diff
-         if ("string" !== typeof dm) return `${Um} isn't text.`;
+         if ("string" !== typeof am) return `${Qm} isn't text.`;
```

#### 23. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L225` → after: `L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/166.js#L269) · [Before (L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/166.js#L225)

```diff
-           if (mm.length > Bm) return `The pack has more than ${Bm} .wgsl files.`;
+           if (mm.length > gm) return `The pack has more than ${gm} .wgsl files.`;
```

#### 24. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L233` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/166.js#L277) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/166.js#L233)

```diff
-             if (Hm.has(Um)) return `The pack has two files at ${Um}.`;
+             if (xm.has(Qm)) return `The pack has two files at ${Qm}.`;
```

#### 25. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L236` → after: `L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/166.js#L280) · [Before (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/166.js#L236)

```diff
-           return bm(mm) > Dm ? `The pack's .wgsl files are over ${Dm/1024} KB in total.` : null
+           return em(mm) > nm ? `The pack's .wgsl files are over ${nm/1024} KB in total.` : null
```

#### 26. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L262` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/166.js#L306) · [Before (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/166.js#L262)

```diff
-       if (mm.length > Pm) return `A file path is over ${Pm} characters.`;
+       if (mm.length > Ym) return `A file path is over ${Ym} characters.`;
```

#### 27. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L297` → after: `L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/166.js#L341) · [Before (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/166.js#L297)

```diff
-           return (Hm[Um]?.numAnimStates ?? 0) > 1 && !Bm.has(dm) ? dm : mm
+           return (xm[Qm]?.numAnimStates ?? 0) > 1 && !gm.has(am) ? am : mm
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/167.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/167.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9)

#### 1. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/167.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/167.js#L2)

```diff
- export const ids = [167, 206];
+ export const ids = [167, 168, 207];
```

#### 2. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/167.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/167.js#L4)

```diff
-   11078: (mm, Hm, Um) => {
+   8753: (mm, xm, Qm) => {
```

#### 3. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L6` → after: `L6-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L6-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/167.js#L6-L163) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/167.js#L6)

```diff
-       d: () => Dm,
+       d: () => am.j,
+       f: () => Xm,
+       j: () => am.o
+     });
+     var am = Qm(8762);
+     const Xm = [!1, !0].flatMap((mm => ["terrain", "liquid", "model", "sky"].map((xm => ({
+       strict: mm,
+       program: xm
+     })))))
+   },
+   42585: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       ShaderPackPage: () => Fm,
+       harnessShaderPackMode: () => um,
+       setHarnessUrlShaderPack: () => Dm,
+       shaderPackPage: () => Vm
+ ... (142 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L9` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/167.js#L166) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/167.js#L9)

```diff
-     var dm = Um(8818);
+     var am = Qm(8762);
```

#### 5. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L14` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/167.js#L171) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/167.js#L14)

```diff
-       return Am ??= Promise.all([Um.e(102), Um.e(178)]).then((() => Um(44663))).then((mm => {
+       return Om ??= Promise.all([Qm.e(103), Qm.e(102), Qm.e(179)]).then((() => Qm(44299))).then((mm => {
```

#### 6. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L20` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/167.js#L177) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/167.js#L20)

```diff
-         return xm ??= (0, dm.n)(Um, Am, Hm), xm
+         return Xm ??= (0, am.l)(Qm, Om, xm), Xm
```

#### 7. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L29` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/167.js#L186) · [Before (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/167.js#L29)

```diff
-   8818: (mm, Hm, Um) => {
+   8762: (mm, xm, Qm) => {
```

#### 8. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L31-L34` → after: `L188-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L188-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/167.js#L188-L189) · [Before (L31-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/167.js#L31-L34)

```diff
-       A: () => Fm,
-       E: () => bm,
-       c: () => Bm,
-       g: () => Dm,
+       e: () => gm,
+       h: () => nm,
```

#### 9. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L39-L40` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/167.js#L197) · [Before (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/167.js#L39-L40)

```diff
-       w: () => Am,
-       y: () => Lm
+       x: () => em
```

#### 10. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L59` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/167.js#L216) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/167.js#L59)

```diff
-         if ("string" !== typeof dm) return `${Um} isn't text.`;
+         if ("string" !== typeof am) return `${Qm} isn't text.`;
```

#### 11. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L68` → after: `L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/167.js#L225) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/167.js#L68)

```diff
-           if (mm.length > Bm) return `The pack has more than ${Bm} .wgsl files.`;
+           if (mm.length > gm) return `The pack has more than ${gm} .wgsl files.`;
```

#### 12. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L76` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/167.js#L233) · [Before (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/167.js#L76)

```diff
-             if (Hm.has(Um)) return `The pack has two files at ${Um}.`;
+             if (xm.has(Qm)) return `The pack has two files at ${Qm}.`;
```

#### 13. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L79` → after: `L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/167.js#L236) · [Before (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/167.js#L79)

```diff
-           return bm(mm) > Dm ? `The pack's .wgsl files are over ${Dm/1024} KB in total.` : null
+           return em(mm) > nm ? `The pack's .wgsl files are over ${nm/1024} KB in total.` : null
```

#### 14. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L105` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/167.js#L262) · [Before (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/167.js#L105)

```diff
-       if (mm.length > Pm) return `A file path is over ${Pm} characters.`;
+       if (mm.length > Ym) return `A file path is over ${Ym} characters.`;
```

#### 15. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L140` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/167.js#L297) · [Before (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/167.js#L140)

```diff
-           return (Hm[Um]?.numAnimStates ?? 0) > 1 && !Bm.has(dm) ? dm : mm
+           return (xm[Qm]?.numAnimStates ?? 0) > 1 && !gm.has(am) ? am : mm
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/168.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/168.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf)

#### 1. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/168.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/168.js#L3)

```diff
- export const ids = [168];
+ export const ids = [168, 207];
```

#### 2. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L5-L13` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/168.js#L4-L7) · [Before (L5-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/168.js#L5-L13)

```diff
-   10223: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       Graph: () => rm,
-       debug: () => ZU,
-       default: () => nU,
-       graphlib: () => Am,
-       layout: () => kU,
-       util: () => CU,
-       version: () => DH
+   11074: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => nm,
+       shaderPackTextures: () => gm
```

#### 3. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L15-L614` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/168.js#L9-L11) · [Before (L15-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/168.js#L15-L614)

```diff
-     var dm = Object.defineProperty,
-       xm = (mm, Hm, Um) => ((mm, Hm, Um) => Hm in mm ? dm(mm, Hm, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: Um
-       }) : mm[Hm] = Um)(mm, "symbol" != typeof Hm ? Hm + "" : Hm, Um),
-       Am = {};
-     ((mm, Hm) => {
-       for (var Um in Hm) dm(mm, Um, {
-         get: Hm[Um],
-         enumerable: !0
-       })
-     })(Am, {
-       Graph: () => rm,
-       alg: () => Im
- ... (584 more removed lines; see GitHub link above)
+     var am = Qm(8762);
+     let Xm = null,
+       Om = null;
```

#### 4. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L616-L625` → after: `L13-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L13-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/168.js#L13-L20) · [Before (L616-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/168.js#L616-L625)

```diff
-     function om(mm, Hm, Um, dm, xm) {
-       Array.isArray(Hm) || (Hm = [Hm]);
-       let Am = Hm => {
-           var Um;
-           return null != (Um = mm.isDirected() ? mm.successors(Hm) : mm.neighbors(Hm)) ? Um : []
-         },
-         Dm = {};
-       return Hm.forEach((function(Hm) {
-         if (!mm.hasNode(Hm)) throw new Error("Graph does not have node: " + Hm);
-         xm = zm(mm, Hm, "post" === Um, Dm, Am, dm, xm)
+     function nm() {
+       return Om ??= Promise.all([Qm.e(103), Qm.e(102), Qm.e(179)]).then((() => Qm(44299))).then((mm => {
+         let {
+           FORMER_BLOCK_IMAGE_NAMES: xm,
+           textureNameToIndex: Qm,
+           textureAnimationData: Om
+         } = mm;
+         return Xm ??= (0, am.l)(Qm, Om, xm), Xm
```

#### 5. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L629-L677` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/168.js#L24-L25) · [Before (L629-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/168.js#L629-L677)

```diff
-     function zm(mm, Hm, Um, dm, xm, Am, Dm) {
-       return Hm in dm || (dm[Hm] = !0, Um || (Dm = Am(Dm, Hm)), xm(Hm).forEach((function(Hm) {
-         Dm = zm(mm, Hm, Um, dm, xm, Am, Dm)
-       })), Um && (Dm = Am(Dm, Hm))), Dm
-     }
- 
-     function Jm(mm, Hm, Um) {
-       return om(mm, Hm, Um, (function(mm, Hm) {
-         return mm.push(Hm), mm
-       }), [])
-     }
- 
-     function um(mm, Hm) {
-       return Jm(mm, Hm, "post")
-     }
- 
- ... (33 more removed lines; see GitHub link above)
+     function gm() {
+       if (null === Xm) throw new Error("Shader pack textures read before loadShaderPackTextures");
```

#### 6. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L680-L713` → after: `L28-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L28-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/168.js#L28-L42) · [Before (L680-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/168.js#L680-L713)

```diff
- 
-     function Sm(mm, Hm, Um, dm) {
-       return function(mm, Hm, Um, dm) {
-         if (void 0 === Um) return Qm(mm, Hm, Um, dm);
-         let xm = !1,
-           Am = mm.nodes();
-         for (let Dm = 0; Dm < Am.length; Dm++) {
-           let Bm = Am[Dm];
-           if (void 0 === Bm) continue;
-           let Pm = dm(Bm);
-           for (let mm = 0; mm < Pm.length; mm++) {
-             let Hm = Pm[mm];
-             if (!Hm) continue;
-             let dm = Hm.v === Bm ? Hm.v : Hm.w;
-             Um({
-               v: dm,
- ... (18 more removed lines; see GitHub link above)
+   },
+   8762: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => gm,
+       h: () => nm,
+       j: () => am,
+       l: () => Vm,
+       n: () => ym,
+       o: () => Xm,
+       q: () => Om,
+       r: () => cm,
+       v: () => Km,
+       x: () => em
+     });
+     const am = 5;
```

#### 7. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L716-L737` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/168.js#L45) · [Before (L716-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/168.js#L716-L737)

```diff
-       let Hm = new rm({
-         multigraph: mm.isMultigraph()
-       }).setGraph(mm.graph());
-       return mm.nodes().forEach((Um => {
-         mm.children(Um).length || Hm.setNode(Um, mm.node(Um))
-       })), mm.edges().forEach((Um => {
-         Hm.setEdge(Um, mm.edge(Um))
-       })), Hm
-     }
- 
-     function Em(mm, Hm) {
-       let Um, dm, xm = mm.x,
-         Am = mm.y,
-         Dm = Hm.x - xm,
-         Bm = Hm.y - Am,
-         Pm = mm.width / 2,
- ... (6 more removed lines; see GitHub link above)
+       return mm === am
```

#### 8. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L741-L771` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/168.js#L49) · [Before (L741-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/168.js#L741-L771)

```diff
-       let Hm = HH(Gm(mm) + 1).map((() => []));
-       return mm.nodes().forEach((Um => {
-         let dm = mm.node(Um),
-           xm = dm.rank;
-         void 0 !== xm && (Hm[xm] || (Hm[xm] = []), Hm[xm][dm.order] = Um)
-       })), Hm
-     }
- 
-     function Wm(mm, Hm, Um, dm) {
-       let xm = {
-         width: 0,
-         height: 0
-       };
-       return arguments.length >= 4 && (xm.rank = Um, xm.order = dm), gm(mm, "border", xm, Hm)
-     }
-     var Om = 65535;
- ... (15 more removed lines; see GitHub link above)
+       return [...mm.features]
```

#### 9. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L775-L787` → after: `L56-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L56-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/168.js#L56-L63) · [Before (L775-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/168.js#L775-L787)

```diff
-       let Hm = mm.nodes().map((Hm => {
-         let Um = mm.node(Hm).rank;
-         return void 0 === Um ? Number.MIN_VALUE : Um
-       }));
-       return fm(Math.max, Hm)
-     }
- 
-     function wm(mm, Hm) {
-       let Um = Date.now();
-       try {
-         return Hm()
-       } finally {
-         console.log(mm + " time: " + (Date.now() - Um) + "ms")
+       if ("object" !== typeof mm || null === mm || Array.isArray(mm)) return "The pack has no files.";
+       const xm = [];
+       for (const [Qm, am] of Object.entries(mm)) {
+         if ("string" !== typeof am) return `${Qm} isn't text.`;
+         xm.push({
+           path: Qm,
+           source: am
+         })
```

#### 10. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L797-L806` → after: `L84-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/168.js#L84-L85) · [Before (L797-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/168.js#L797-L806)

```diff
-       return mm + "" + ++im
-     }
- 
-     function HH(mm, Hm) {
-       let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-       null == Hm && (Hm = mm, mm = 0);
-       let dm = mm => mm < Hm;
-       Um < 0 && (dm = mm => Hm < mm);
-       let xm = [];
-       for (let Am = mm; dm(Am); Am += Um) xm.push(Am);
+       const xm = {};
+       for (const Qm of mm) xm[Qm.path] = Qm.source;
```

#### 11. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L811-L842` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/168.js#L90) · [Before (L811-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/168.js#L811-L842)

```diff
-       let Um = {};
-       for (let dm of Hm) void 0 !== mm[dm] && (Um[dm] = mm[dm]);
-       return Um
-     }
- 
-     function dH(mm, Hm) {
-       let Um;
-       return Um = "string" == typeof Hm ? mm => mm[Hm] : Hm, Object.entries(mm).reduce(((mm, Hm) => {
-         let [dm, xm] = Hm;
-         return mm[dm] = Um(xm, dm), mm
-       }), {})
-     }
-     var xH = "\0";
- 
-     function AH(mm, Hm, Um) {
-       var dm, xm, Am, Dm, Bm, Pm;
- ... (16 more removed lines; see GitHub link above)
+       return mm < xm ? -1 : mm > xm ? 1 : 0
```

#### 12. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L847-L985` → after: `L94-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L94-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/168.js#L94-L97) · [Before (L847-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/168.js#L847-L985)

```diff
-       mm._prev._next = mm._next, mm._next._prev = mm._prev, delete mm._next, delete mm._prev
-     }
- 
-     function PH(mm, Hm) {
-       if ("_next" !== mm && "_prev" !== mm) return Hm
-     }
-     var LH = class {
-         constructor() {
-           xm(this, "_sentinel");
-           let mm = {};
-           mm._next = mm._prev = mm, this._sentinel = mm
-         }
-         dequeue() {
-           let mm = this._sentinel,
-             Hm = mm._prev;
-           if (Hm !== mm) return BH(Hm), Hm
- ... (123 more removed lines; see GitHub link above)
+       const xm = new TextEncoder;
+       let Qm = 0;
+       for (const {
+           source: am
```

#### 13. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L987-L1044` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/168.js#L99) · [Before (L987-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/168.js#L987-L1044)

```diff
-         let Bm = Am;
-         return Hm && "function" == typeof Hm.node && (Bm = Dm), mm.sources().forEach(Bm), mm.nodes().forEach(Bm), Um
-       }(mm, null != Hm ? Hm : null)).forEach((Hm => {
-         let Um = mm.edge(Hm);
-         mm.removeEdge(Hm), Um.forwardName = Hm.name, Um.reversed = !0, mm.setEdge(Hm.w, Hm.v, Um, mH("rev"))
-       }))
-     }
- 
-     function RH(mm) {
-       mm.graph().dummyChains = [], mm.edges().forEach((Hm => function(mm, Hm) {
-         let Um, dm, xm, Am = Hm.v,
-           Dm = mm.node(Am).rank,
-           Bm = Hm.w,
-           Pm = mm.node(Bm).rank,
-           Lm = Hm.name,
-           Fm = mm.edge(Hm),
- ... (42 more removed lines; see GitHub link above)
+         of mm) Qm += xm.encode(am).byteLength;
```

#### 14. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L1075-L1122` → after: `L104-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L104-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/168.js#L104-L107) · [Before (L1075-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/168.js#L1075-L1122)

```diff
-       mm = function(mm) {
-         let Hm = (new rm).setGraph(mm.graph());
-         return mm.nodes().forEach((Um => Hm.setNode(Um, mm.node(Um)))), mm.edges().forEach((Um => {
-           let dm = Hm.edge(Um.v, Um.w) || {
-               weight: 0,
-               minlen: 1
-             },
-             xm = mm.edge(Um);
-           Hm.setEdge(Um.v, Um.w, {
-             weight: dm.weight + xm.weight,
-             minlen: Math.max(dm.minlen, xm.minlen)
-           })
-         })), Hm
-       }(mm), lH(mm);
-       let Hm, Um, dm = NH(mm);
-       for (tH(dm), vH(dm, mm); Hm = ZH(dm);) Um = CH(dm, mm, Hm), nH(dm, mm, Hm, Um)
- ... (32 more removed lines; see GitHub link above)
+       if (!mm.toLowerCase().endsWith(".wgsl")) return `${mm} isn't a .wgsl file.`;
+       if (mm.length > Ym) return `A file path is over ${Ym} characters.`;
+       if (mm.includes("\\") || /[\u0000-\u001f]/.test(mm)) return `${mm} isn't a valid file path.`;
+       return mm.split("/").some((mm => "" === mm || "." === mm || ".." === mm)) ? `${mm} isn't a valid file path.` : null
```

#### 15. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L1126-L1283` → after: `L112-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L112-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/168.js#L112-L119) · [Before (L1126-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/168.js#L1126-L1283)

```diff
-       arguments.length < 2 && (Hm = mm.nodes()[0]), jH(mm, {}, 1, Hm)
-     }
- 
-     function jH(mm, Hm, Um, dm, xm) {
-       let Am = Um,
-         Dm = mm.node(dm);
-       Hm[dm] = !0;
-       let Bm = mm.neighbors(dm);
-       return Bm && Bm.forEach((xm => {
-         Object.hasOwn(Hm, xm) || (Um = jH(mm, Hm, Um, xm, dm))
-       })), Dm.low = Am, Dm.lim = Um++, xm ? Dm.parent = xm : delete Dm.parent, Um
-     }
- 
-     function ZH(mm) {
-       return mm.edges().find((Hm => mm.edge(Hm).cutvalue < 0))
-     }
- ... (142 more removed lines; see GitHub link above)
+       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
+       const am = new Map;
+       xm.forEach(((mm, xm) => {
+         let {
+           numAnimStates: Qm,
+           animStartIdx: Xm
+         } = mm;
+         for (let Om = 1; Om < Qm; Om++) am.set(Xm + Om - 1, xm)
```

#### 16. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L1285-L1326` → after: `L121-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L121-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/168.js#L121-L132) · [Before (L1285-L1326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/168.js#L1285-L1326)

```diff
-       let Lm = Wm(mm, "_bt"),
-         Fm = Wm(mm, "_bb"),
-         hm = mm.node(Dm);
-       mm.setParent(Lm, Dm), hm.borderTop = Lm, mm.setParent(Fm, Dm), hm.borderBottom = Fm, Pm.forEach((Bm => {
-         var Pm;
-         SH(mm, Hm, Um, dm, xm, Am, Bm);
-         let hm = mm.node(Bm),
-           bm = hm.borderTop ? hm.borderTop : Bm,
-           am = hm.borderBottom ? hm.borderBottom : Bm,
-           km = hm.borderTop ? dm : 2 * dm,
-           Rm = bm !== am ? 1 : xm - (null != (Pm = Am[Dm]) ? Pm : 0) + 1;
-         mm.setEdge(Lm, bm, {
-           weight: km,
-           minlen: Rm,
-           nestingEdge: !0
-         }), mm.setEdge(am, Fm, {
- ... (26 more removed lines; see GitHub link above)
+       const Xm = Object.entries(mm),
+         Om = new Map;
+       for (const [Vm, Dm] of Xm) {
+         const mm = bm.exec(Vm);
+         "1" === mm?.[2] && Om.set(mm[1], Dm + 1)
+       }
+       const nm = mm => {
+           const xm = bm.exec(mm);
+           return xm && Om.has(xm[1]) ? {
+             root: xm[1],
+             rotation: Number(xm[2]) - 1
+           } : null
```

#### 17. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L1328-L1664` → after: `L134-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L134-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/168.js#L134-L137) · [Before (L1328-L1664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/168.js#L1328-L1664)

```diff
-         Bm = xm[Hm][Am - 1],
-         Pm = gm(mm, "border", Dm, Um);
-       xm[Hm][Am] = Pm, mm.setParent(Pm, dm), Bm && mm.setEdge(Bm, Pm, {
-         weight: 1
-       })
-     }
- 
-     function yH(mm) {
-       var Hm;
-       let Um = null == (Hm = mm.graph().rankdir) ? void 0 : Hm.toLowerCase();
-       ("bt" === Um || "rl" === Um) && function(mm) {
-         mm.nodes().forEach((Hm => WH(mm.node(Hm)))), mm.edges().forEach((Hm => {
-           var Um;
-           let dm = mm.edge(Hm);
-           null == (Um = dm.points) || Um.forEach(WH), Object.hasOwn(dm, "y") && WH(dm)
-         }))
- ... (321 more removed lines; see GitHub link above)
+         gm = new Set(Xm.map((mm => {
+           let [xm] = mm;
+           return nm(xm)?.root ?? xm
+         }))),
```

#### 18. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L1666-L2077` → after: `L139-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L139-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/168.js#L139-L141) · [Before (L1666-L2077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/168.js#L1666-L2077)

```diff
-           dm.has(mm) || dm.set(mm, []), dm.get(mm).push(Hm)
-         };
-       for (let Am of mm.nodes()) {
-         let Hm = mm.node(Am);
-         if ("number" == typeof Hm.rank && xm(Hm.rank, Am), "number" == typeof Hm.minRank && "number" == typeof Hm.maxRank)
-           for (let mm = Hm.minRank; mm <= Hm.maxRank; mm++) mm !== Hm.rank && xm(mm, Am)
-       }
-       return Hm.map((function(Hm) {
-         return UU(mm, Hm, Um, dm.get(Hm) || [])
-       }))
-     }
- 
-     function AU(mm, Hm, Um, dm) {
-       let xm = !0,
-         Am = new rm;
-       mm.forEach((function(mm) {
- ... (396 more removed lines; see GitHub link above)
+           const am = mm.replace(/_?0$/, "");
+           return (xm[Qm]?.numAnimStates ?? 0) > 1 && !gm.has(am) ? am : mm
+         },
```

#### 19. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L2079-L2083` → after: `L143-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L143-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/168.js#L143-L154) · [Before (L2079-L2083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/168.js#L2079-L2083)

```diff
-       xm.forEach((Hm => {
-         let Um = mm.node(Hm);
-         Um && Um.rankdir && Am[Hm] && Bm.set(Hm, (mm.children(Hm) || []).filter((mm => mm !== Hm)))
-       }));
-       let Pm = new Set([...Bm.values()].flat()),
+       for (const [bm, Vm] of Xm) cm.set(Vm, Ym(nm(bm)?.root ?? bm, Vm));
+       const Km = Xm.reduce(((mm, xm) => {
+           let [, Qm] = xm;
+           return Math.max(mm, Qm + 1)
+         }), 0),
+         ym = Array.from({
+           length: Km
+         }, ((mm, xm) => ({
+           id: xm + 1,
+           rotation: 0
+         }))),
+         em = new Map,
```

#### 20. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L2085-L2177` → after: `L156-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L156-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/168.js#L156-L180) · [Before (L2085-L2177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/168.js#L2085-L2177)

```diff
-       Bm.forEach(((Hm, Um) => {
-         Pm.has(Um) || Lm.set(Um, (Hm => {
-           let Um = [],
-             dm = (mm.children(Hm) || []).filter((mm => mm !== Hm));
-           for (; dm.length > 0;) {
-             let Hm = dm.shift();
-             Um.push(Hm), (mm.children(Hm) || []).filter((mm => mm !== Hm)).forEach((mm => dm.push(mm)))
-           }
-           return Um
-         })(Um))
-       }));
-       let Fm = new Set([...Lm.values()].flat()),
-         hm = mm => {
-           for (let [Hm, Um] of Lm)
-             if (Um.includes(mm)) return Hm;
-           return mm
- ... (77 more removed lines; see GitHub link above)
+       for (const [bm, Vm] of Xm) {
+         const mm = nm(bm),
+           xm = am.get(Vm);
+         if (void 0 !== xm) {
+           const Qm = cm.get(xm);
+           Fm.set(bm, {
+             name: bm,
+             texture: Qm,
+             kind: "frame"
+           }), mm && !Fm.has(mm.root) && Fm.set(mm.root, {
+             name: mm.root,
+             texture: Qm,
+             kind: "frame"
+           });
+           continue
+         }
+ ... (9 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L2179-L2488` → after: `L182-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L182-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/168.js#L182-L203) · [Before (L2179-L2488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/168.js#L2179-L2488)

```diff
-             node: dm,
-             parent: xm
-           } = Hm;
-           mm.setNode(Um, dm), void 0 !== xm && mm.setParent(Um, xm)
-         })), Dm.forEach((Hm => {
-           let {
-             edge: Um,
-             label: dm
-           } = Hm;
-           mm.setEdge(Um, dm)
-         })), dm.nodes().forEach((Hm => {
-           if (Hm === Um) return;
-           let xm = dm.node(Hm),
-             Am = mm.node(Hm);
-           Am && xm && "number" == typeof xm.x && "number" == typeof xm.y && (Am.x = Fm + (xm.x - bm), Am.y = hm + (xm.y - am))
-         })), delete Lm._dagreClusterSubgraph
- ... (294 more removed lines; see GitHub link above)
+             rotation: mm.rotation
+           }, em.set(Qm, xm), Fm.set(bm, {
+             name: bm,
+             texture: Qm,
+             kind: "rotation"
+           })
+         } else em.set(Qm, Vm + 1)
+       }
+       for (const bm of em.keys()) Fm.delete(bm);
+       for (const [bm, Vm] of Qm) {
+         const mm = em.get(Vm);
+         void 0 === mm || em.has(bm) || (em.set(bm, mm), Fm.delete(bm))
+       }
+       return {
+         named: [...em].sort(((mm, xm) => {
+           let [Qm] = mm, [am] = xm;
+ ... (6 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L2490-L2493` → after: `L205-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L205-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/168.js#L205-L207) · [Before (L2490-L2493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/168.js#L2490-L2493)

```diff
-         }))
-       }(mm))), {
-         graph: mm,
-         rawNodes: Lm
+         })),
+         aliases: [...Fm.values()],
+         layers: ym
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/169.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/169.js` (53 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2)

#### 1. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L4-L112` → after: `L5-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L5-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L5-L102) · [Before (L4-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/169.js#L4-L112)

```diff
-     10269: (mm, Hm, Um) => {
-       Um.d(Hm, {
-         c: () => Jm,
-         f: () => Lm,
-         j: () => bm,
-         n: () => Xm,
-         p: () => rm,
-         s: () => Im,
-         t: () => hm,
-         u: () => Pm,
-         x: () => Rm,
-         z: () => Cm
-       });
-       var dm = Um(10237),
-         xm = Um(10277);
-       const Am = {
- ... (93 more removed lines; see GitHub link above)
+   10150: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       Graph: () => pm,
+       debug: () => sQ,
+       default: () => fQ,
+       graphlib: () => Om,
+       layout: () => FQ,
+       util: () => GQ,
+       version: () => nx
+     });
+     var am = Object.defineProperty,
+       Xm = (mm, xm, Qm) => ((mm, xm, Qm) => xm in mm ? am(mm, xm, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: Qm
+ ... (82 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L114-L119` → after: `L104-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L104-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L104-L141) · [Before (L114-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/169.js#L114-L119)

```diff
-           if (!Dm.has(Hm)) continue;
-           const Mm = bm.flatMap((mm => {
-               const Hm = Lm(mm, Rm);
-               return null === Hm ? [] : [Hm]
-             })),
-             Km = 0 === Mm.length ? void 0 : (null !== (lm = Um.calls) && void 0 !== lm ? lm : []).find((mm => mm.name === Hm && (0, xm.i)(mm.where) === km && mm.strings.join("\n") === Mm.join("\n") && (void 0 === mm.line || hm(bm[0], mm.line, km, Um)) && (Fm || void 0 === mm.line … [truncated]
+           return this.setNode(mm), this._removeFromParentsChildList(mm), this._parent[mm] = xm, this._children[xm][mm] = !0, this
+         }
+         parent(mm) {
+           if (this._isCompound) {
+             let xm = this._parent[mm];
+             if ("\0" !== xm) return xm
+           }
+         }
+         children() {
+           let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "\0";
+           if (this._isCompound) {
+             let xm = this._children[mm];
+             if (xm) return Object.keys(xm)
+           } else {
+             if ("\0" === mm) return this.nodes();
+             if (this.hasNode(mm)) return []
+ ... (22 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L121-L124` → after: `L143-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L143-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L143-L218) · [Before (L121-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/169.js#L121-L124)

```diff
-           if (void 0 !== Km) return {
-             where: Km.where,
-             line: null !== (sm = Km.line) && void 0 !== sm ? sm : null,
-             text: Km.strings.join(", ")
+           let Qm;
+           return Qm = this.isDirected() ? this.successors(mm) : this.neighbors(mm), 0 === (null != (xm = null == Qm ? void 0 : Qm.length) ? xm : 0)
+         }
+         filterNodes(mm) {
+           let xm = new this.constructor({
+             directed: this._isDirected,
+             multigraph: this._isMultigraph,
+             compound: this._isCompound
+           });
+           xm.setGraph(this.graph()), Object.entries(this._nodes).forEach((Qm => {
+             let [am, Xm] = Qm;
+             mm(am) && xm.setNode(am, Xm)
+           })), Object.values(this._edgeObjs).forEach((mm => {
+             xm.hasNode(mm.v) && xm.hasNode(mm.w) && xm.setEdge(mm, this.edge(mm))
+           }));
+           let Qm = {},
+ ... (60 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L127` → after: `L242-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L242-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L242-L257) · [Before (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/169.js#L127)

```diff
-         return null
+       };
+ 
+     function cm(mm, xm) {
+       mm[xm] ? mm[xm]++ : mm[xm] = 1
+     }
+ 
+     function Km(mm, xm) {
+       void 0 !== mm[xm] && !--mm[xm] && delete mm[xm]
+     }
+ 
+     function ym(mm, xm, Qm, am) {
+       let Xm = "" + xm,
+         Om = "" + Qm;
+       if (!mm && Xm > Om) {
+         let mm = Xm;
+         Xm = Om, Om = mm
```

#### 5. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L129-L130` → after: `L259-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L259-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L259-L379) · [Before (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/169.js#L129-L130)

```diff
-       const am = /^\s*api\.\w+\s*\(/,
-         km = /^(?:\}\s*)?(?:if|else|for|while|do)\b/;
+       return Xm + "\x01" + Om + "\x01" + (void 0 === am ? "\0" : am)
+     }
+ 
+     function em(mm, xm) {
+       return ym(mm, xm.v, xm.w, xm.name)
+     }
+ 
+     function Fm(mm) {
+       let xm = {
+           options: {
+             directed: mm.isDirected(),
+             multigraph: mm.isMultigraph(),
+             compound: mm.isCompound()
+           },
+           nodes: bm(mm),
+           edges: Vm(mm)
+ ... (105 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L132-L152` → after: `L381-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L381-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L381-L383) · [Before (L132-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/169.js#L132-L152)

```diff
-       function Rm(mm, Hm, Um) {
-         if (null === mm || mm.length > dm.z) return null;
-         const xm = mm.split("\n"),
-           Am = [],
-           Dm = [];
-         let Bm = "";
-         for (const dm of xm) {
-           const mm = lm(dm) && !Nm(Bm) ? bm(dm, Hm, Um) : null;
-           null !== mm && sm(dm, mm, Um) ? Am.push({
-             line: dm.trim(),
-             done: mm
-           }) : Dm.push(dm), "" === dm.trim() || /^\s*\/\//.test(dm) || (Bm = dm)
-         }
-         const Pm = Dm.join("\n").trim(),
-           Lm = Pm.replace(/\/\/.*$/gm, "").replace(/(^|[\n;{}])\s*(?:(?:async\s+)?function\s*[\w$]*\s*\([^()]*\)|[\w$.]+\s*=\s*(?:async\s+)?(?:function\s*[\w$]*\s*\([^()]*\)|\([^()]*\)\s*=>|[\w$]+\s*=>))/g, "$1").replace(/\b(?:if|while|for)\s*\((?:[^()]|\([^()]*\))*\)/g, "").repl … [truncated]
-           Fm = /[\w$\]]\s*\(|[^=!<>]=(?!=)|\+\+|--/.test(Lm);
- ... (5 more removed lines; see GitHub link above)
+     function Jm(mm) {
+       let xm, Qm = {},
+         am = [];
```

#### 7. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L155-L158` → after: `L386-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L386-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L386-L387) · [Before (L155-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/169.js#L155-L158)

```diff
-         const Hm = am.exec(mm);
-         if (null === Hm) return !1;
-         const Um = Im(mm, Hm[0].length);
-         return null !== Um && /^\s*;?\s*(?:\/\/.*)?$/.test(mm.slice(Um + 1))
+         var Om, nm;
+         am in Qm || (Qm[am] = !0, xm.push(am), null == (Om = mm.successors(am)) || Om.forEach(Xm), null == (nm = mm.predecessors(am)) || nm.forEach(Xm))
```

#### 8. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L160-L171` → after: `L389-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L389-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L389-L423) · [Before (L160-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/169.js#L160-L171)

```diff
- 
-       function Im(mm, Hm) {
-         let Um = 0,
-           dm = null;
-         for (let xm = Hm; xm < mm.length; xm++) {
-           const Hm = mm[xm];
-           if (null !== dm) "\\" === Hm ? xm++ : Hm === dm && (dm = null);
-           else if ('"' === Hm || "'" === Hm || "`" === Hm) dm = Hm;
-           else if ("([{".includes(Hm)) Um++;
-           else if (")]}".includes(Hm)) {
-             if (0 === Um) return xm;
-             Um--
+       return mm.nodes().forEach((function(mm) {
+         xm = [], Xm(mm), xm.length && am.push(xm)
+       })), am
+     }
+     var Am = class {
+         constructor() {
+           this._arr = [], this._keyIndices = {}
+         }
+         size() {
+           return this._arr.length
+         }
+         keys() {
+           return this._arr.map((mm => mm.key))
+         }
+         has(mm) {
+           return mm in this._keyIndices
+ ... (19 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L174-L198` → after: `L427-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L427-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L427-L473) · [Before (L174-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/169.js#L174-L198)

```diff
-         return null
-       }
- 
-       function Nm(mm) {
-         const Hm = mm.replace(/\/\/.*$/, "").trim();
-         return km.test(Hm) && !/[{;]$/.test(Hm)
-       }
- 
-       function sm(mm, Hm, Um) {
-         var dm, xm;
-         if (!Dm.has(null !== (dm = um(mm)) && void 0 !== dm ? dm : "") || null === Hm.line) return !0;
-         const Am = Fm(mm),
-           Bm = gm(null !== (xm = null === Um || void 0 === Um ? void 0 : Um.constants) && void 0 !== xm ? xm : []);
-         return null !== Am && pm(Am, Hm.line, Bm)
-       }
- 
- ... (9 more removed lines; see GitHub link above)
+         removeMin() {
+           if (0 === this.size()) throw new Error("Queue underflow");
+           this._swap(0, this._arr.length - 1);
+           let mm = this._arr.pop();
+           return delete this._keyIndices[mm.key], this._heapify(0), mm.key
+         }
+         decrease(mm, xm) {
+           let Qm = this._keyIndices[mm];
+           if (void 0 === Qm) throw new Error(`Key not found: ${mm}`);
+           let am = this._arr[Qm].priority;
+           if (xm > am) throw new Error(`New priority is greater than current priority. Key: ${mm} Old: ${am} New: ${xm}`);
+           this._arr[Qm].priority = xm, this._decrease(Qm)
+         }
+         _heapify(mm) {
+           let xm = this._arr,
+             Qm = 2 * mm,
+ ... (31 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L200-L205` → after: `L475-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L475-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L475-L485) · [Before (L200-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/169.js#L200-L205)

```diff
-         for (let Fm = 1; Fm < Math.max(mm.length, Dm.length); Fm++) {
-           var hm, bm;
-           const Hm = null !== (hm = mm[Fm]) && void 0 !== hm ? hm : Bm[Fm],
-             dm = null !== (bm = Dm[Fm]) && void 0 !== bm ? bm : Bm[Fm];
-           if (void 0 === Hm || void 0 === dm) return !1;
-           if ((!Am || null === Lm(Hm, Um)) && Pm(Hm) !== Pm(dm)) return !1
+         for (mm.nodes().forEach((function(mm) {
+             let Qm = mm === xm ? 0 : Number.POSITIVE_INFINITY;
+             nm[mm] = {
+               distance: Qm,
+               predecessor: ""
+             }, gm.add(mm, Qm)
+           })); gm.size() > 0;) {
+           Xm = gm.removeMin();
+           let mm = nm[Xm];
+           if (!mm || mm.distance === Number.POSITIVE_INFINITY) break;
+           Om = mm, am(Xm).forEach(Ym)
```

#### 11. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L207-L252` → after: `L487-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L487-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L487-L504) · [Before (L207-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/169.js#L207-L252)

```diff
-         return !0
-       }
-       const Mm = {
-           giveItem: [void 0, void 0, "1"]
-         },
-         Km = {
-           giveItem: 1,
-           applyEffect: 1
-         },
-         Qm = /\bjoin|\bnew players?\b|\bstarter\b|\bspawn|\bstart with\b|\bat the start\b(?!\s+of\b)/i,
-         qm = /`([^`\n]+)`/g,
-         cm = 1e3;
- 
-       function Xm(mm, Hm) {
-         if (null === Hm || void 0 === Hm || mm.length > cm || !mm.includes("api.")) return null;
-         const Um = new Set([...mm.matchAll(xm.h)].map((mm => {
- ... (30 more removed lines; see GitHub link above)
+         return nm
+       }(mm, String(xm), Qm || Zm, am || function(xm) {
+         var Qm;
+         return null != (Qm = mm.outEdges(xm)) ? Qm : []
+       })
+     }
+ 
+     function om(mm, xm, Qm) {
+       return mm.nodes().reduce((function(am, Xm) {
+         return am[Xm] = km(mm, Xm, xm, Qm), am
+       }), {})
+     }
+ 
+     function Sm(mm) {
+       let xm = 0,
+         Qm = [],
+ ... (2 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L255-L278` → after: `L507-L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L507-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L507-L530) · [Before (L255-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/169.js#L255-L278)

```diff
-         var Hm, Um;
-         if (null === mm || void 0 === mm) return null;
-         const dm = (null !== (Hm = mm.calls) && void 0 !== Hm ? Hm : []).flatMap((mm => {
-             let {
-               name: Hm,
-               strings: Um,
-               where: dm
-             } = mm;
-             return "onPlayerJoin" !== (0, xm.i)(dm) || void 0 === Um[0] ? [] : "giveItem" === Hm ? [Um[0]] : "applyEffect" === Hm ? [`the ${Um[0]} effect`] : []
-           })),
-           Am = (null !== (Um = mm.messages) && void 0 !== Um ? Um : []).filter((mm => {
-             let {
-               where: Hm
-             } = mm;
-             return "onPlayerJoin" === (0, xm.i)(Hm)
-           })).slice(0, jm).map((mm => {
- ... (8 more removed lines; see GitHub link above)
+         var gm;
+         let Ym = am[nm] = {
+           onStack: !0,
+           lowlink: xm,
+           index: xm++
+         };
+         if (Qm.push(nm), null == (gm = mm.successors(nm)) || gm.forEach((function(mm) {
+             if (mm in am) {
+               let xm = am[mm];
+               null != xm && xm.onStack && (Ym.lowlink = Math.min(Ym.lowlink, xm.index))
+             } else {
+               Om(mm);
+               let xm = am[mm];
+               xm && (Ym.lowlink = Math.min(Ym.lowlink, xm.lowlink))
+             }
+           })), Ym.lowlink === Ym.index) {
+ ... (8 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L281` → after: `L537-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L537-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L537-L583) · [Before (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/169.js#L281)

```diff
-       function nm(mm) {
+     function Tm(mm) {
+       return Sm(mm).filter((function(xm) {
+         var Qm;
+         let am = xm[0];
+         return !!am && (xm.length > 1 || 1 === xm.length && (null != (Qm = mm.outEdges(am, am)) ? Qm : []).length > 0)
+       }))
+     }
+     var rm = () => 1;
+ 
+     function dm(mm, xm, Qm) {
+       return function(mm, xm, Qm) {
+         let am = {},
+           Xm = mm.nodes();
+         return Xm.forEach((function(mm) {
+           let Om = {};
+           am[mm] = Om, Om[mm] = {
+ ... (31 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L283` → after: `L585-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L585-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L585-L590) · [Before (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/169.js#L283)

```diff
-         return mm.length <= 1 ? null !== (Hm = mm[0]) && void 0 !== Hm ? Hm : "" : `${mm.slice(0,-1).join(", ")} and ${mm[mm.length-1]}`
+         return null != (Qm = mm.outEdges(xm)) ? Qm : []
+       })
+     }
+     var sm = class extends Error {
+       constructor(mm) {
+         super(mm), this.name = "CycleException"
```

#### 15. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L285` → after: `L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L592) · [Before (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/169.js#L285)

```diff
-       const om = new Set("a an the to and or of in on at for is are be been you your youre u ur it its this that these with now just get gets got all so do does if then here there will can from by as i we our my me lol now let lets go up out into more very really".split(" "));
+     };
```

#### 16. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L287-L288` → after: `L594-L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L594-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L594-L611) · [Before (L287-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/169.js#L287-L288)

```diff
-       function zm(mm) {
-         return new Set(mm.toLowerCase().replace(/'/g, "").replace(/([+-])(\d)/g, " $1$2").split(/(?:[^a-z\d+-]|[+-](?!\d))+/).flatMap((mm => "" === mm || om.has(mm) ? [] : /^(?:minutes?|mins?)$/.test(mm) ? ["min"] : /^(?:seconds?|secs?)$/.test(mm) ? ["sec"] : [mm.length > 3 && mm … [truncated]
+     function Gm(mm) {
+       let xm = {},
+         Qm = {},
+         am = [];
+       if (mm.sinks().forEach((function Xm(Om) {
+           var nm;
+           if (Om in Qm) throw new sm;
+           Om in xm || (Qm[Om] = !0, xm[Om] = !0, null == (nm = mm.predecessors(Om)) || nm.forEach(Xm), delete Qm[Om], am.push(Om))
+         })), Object.keys(xm).length !== mm.nodeCount()) throw new sm;
+       return am
+     }
+ 
+     function fm(mm) {
+       try {
+         Gm(mm)
+       } catch (xm) {
+ ... (2 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L291-L296` → after: `L616-L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L616-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L616-L653) · [Before (L291-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/169.js#L291-L296)

```diff
-       function Jm(mm, Hm) {
-         let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         const dm = zm(mm),
-           xm = zm(Hm);
-         return dm.size >= 2 && dm.size >= Um * xm.size && [...dm].every((mm => xm.has(mm)))
-       }
+     function hm(mm, xm, Qm, am, Xm) {
+       Array.isArray(xm) || (xm = [xm]);
+       let Om = xm => {
+           var Qm;
+           return null != (Qm = mm.isDirected() ? mm.successors(xm) : mm.neighbors(xm)) ? Qm : []
+         },
+         nm = {};
+       return xm.forEach((function(xm) {
+         if (!mm.hasNode(xm)) throw new Error("Graph does not have node: " + xm);
+         Xm = Um(mm, xm, "post" === Qm, nm, Om, am, Xm)
+       })), Xm
+     }
+ 
+     function Um(mm, xm, Qm, am, Xm, Om, nm) {
+       return xm in am || (am[xm] = !0, Qm || (nm = Om(nm, xm)), Xm(xm).forEach((function(xm) {
+         nm = Um(mm, xm, Qm, am, Xm, Om, nm)
+ ... (22 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L299-L300` → after: `L656-L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L656-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L656-L661) · [Before (L299-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/169.js#L299-L300)

```diff
-         var Hm, Um;
-         return void 0 === mm ? null : null !== (Hm = null === (Um = /\bapi\.(\w+)/.exec(mm)) || void 0 === Um ? void 0 : Um[1]) && void 0 !== Hm ? Hm : null
+         let Qm = mm.v === am ? mm.w : mm.v,
+           Xm = nm.priority(Qm);
+         if (void 0 !== Xm) {
+           let gm = xm(mm);
+           gm < Xm && (Om[Qm] = am, nm.decrease(Qm, gm))
+         }
```

#### 19. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L302-L320` → after: `L663-L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L663-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L663-L674) · [Before (L302-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/169.js#L302-L320)

```diff
-       const Tm = .7,
-         em = /\b(?:change|changes|changing|replace|update|rewrite|edit|reword)\b[^.\n]{0,40}\b(?:message|text|welcome)\b/i,
-         Sm = /\b(?:starter|starting|items?|kits?|loot|gear)\b/i;
- 
-       function rm(mm, Hm, Um, Dm, Fm) {
-         var hm, am;
-         if (null === mm || null === Hm || null === Fm || void 0 === Fm || mm.length > dm.z) return null;
-         const km = (null !== (hm = Fm.messages) && void 0 !== hm ? hm : []).filter((mm => !mm.text.includes("\u2026"))),
-           Rm = gm(Fm.constants),
-           lm = [];
-         for (const dm of mm.matchAll(/\bapi\.(\w+)\s*\(/g)) {
-           const Hm = dm[1],
-             Um = Object.hasOwn(Am, Hm) ? Am[Hm] : void 0,
-             xm = void 0 === Um ? null : Pm(mm, dm.index + dm[0].length),
-             Dm = null === xm || void 0 === Um ? null : Lm(xm[Um], Rm);
-           null !== Dm && lm.push({
- ... (3 more removed lines; see GitHub link above)
+       if (0 === mm.nodeCount()) return Xm;
+       mm.nodes().forEach((function(mm) {
+         nm.add(mm, Number.POSITIVE_INFINITY), Xm.setNode(mm)
+       }));
+       let cm = mm.nodes()[0];
+       void 0 !== cm && nm.decrease(cm, 0);
+       let Km = !1;
+       for (; nm.size() > 0;) {
+         if (am = nm.removeMin(), am in Om) Xm.setEdge(am, Om[am]);
+         else {
+           if (Km) throw new Error("Input graph is not connected: " + mm);
+           Km = !0
```

#### 20. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L322-L357` → after: `L676-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L676-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L676-L697) · [Before (L322-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/169.js#L322-L357)

```diff
-         if (/\breplace\b/i.test(Hm)) {
-           var Im, Nm, sm;
-           const mm = null === (Im = /`([^`\n]+)`/.exec(Hm)) || void 0 === Im || null === (Nm = Im[1]) || void 0 === Nm ? void 0 : Nm.replace(/\s+/g, " ").trim(),
-             Um = void 0 === mm ? void 0 : km.find((Hm => void 0 !== Hm.line && Hm.line.replace(/\s+/g, " ").trim() === mm));
-           return void 0 !== Um && 1 === lm.length && um(Um.line) === lm[0].name && Jm(lm[0].text, Um.text, Tm) && Bm(lm[0].text) !== Bm(Um.text) ? {
-             kind: "sameWords",
-             where: Um.where,
-             line: null !== (sm = Um.line) && void 0 !== sm ? sm : null,
-             text: Um.text
-           } : null
-         }
-         const pm = new Set(Fm.callbacks.map((mm => {
-             let {
-               name: Hm
-             } = mm;
-             return Hm
- ... (20 more removed lines; see GitHub link above)
+         null == (Qm = mm.nodeEdges(am)) || Qm.forEach(gm)
+       }
+       return Xm
+     }
+ 
+     function Bm(mm, xm, Qm, am) {
+       return function(mm, xm, Qm, am) {
+         if (void 0 === Qm) return km(mm, xm, Qm, am);
+         let Xm = !1,
+           Om = mm.nodes();
+         for (let nm = 0; nm < Om.length; nm++) {
+           let gm = Om[nm];
+           if (void 0 === gm) continue;
+           let Ym = am(gm);
+           for (let mm = 0; mm < Ym.length; mm++) {
+             let xm = Ym[mm];
+ ... (6 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L360-L361` → after: `L701-L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L701-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L701-L702) · [Before (L360-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/169.js#L360-L361)

```diff
-         const cm = Qm.find((mm => void 0 !== mm.line && /\bapi\.sendMessage\b/.test(mm.line))),
-           Xm = em.test(`${null!==Um&&void 0!==Um?Um:""}\n${Dm}`);
+         return km(mm, xm, Qm, am)
+       }(mm, xm, Qm, null != am ? am : xm => {
```

#### 22. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L363-L393` → after: `L704-L736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L704-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L704-L736) · [Before (L363-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/169.js#L363-L393)

```diff
-         if ("onPlayerJoin" === Km && void 0 !== cm && Xm && lm.some((mm => {
-             let {
-               name: Hm
-             } = mm;
-             return "sendMessage" === Hm
-           }))) return {
-           kind: "secondMessage",
-           where: cm.where,
-           line: null !== (tm = cm.line) && void 0 !== tm ? tm : null,
-           text: cm.text
-         };
-         const jm = (null !== (am = Fm.calls) && void 0 !== am ? am : []).filter((mm => "giveItem" === mm.name && (0, xm.i)(mm.where) === Km && void 0 !== mm.strings[0]));
-         return Sm.test(null !== Um && void 0 !== Um ? Um : "") && mm.split("\n").some((mm => /\bapi\.giveItem\s*\(/.test(mm) && null !== bm(mm, Hm, Fm, !0))) && jm.length > 0 ? {
-           kind: "gives",
-           where: Km,
-           items: [...new Set(jm.map((mm => mm.strings[0])))]
- ... (15 more removed lines; see GitHub link above)
+         return null != (Qm = mm.outEdges(xm)) ? Qm : []
+       })
+     }
+     var pm = Ym;
+ 
+     function lm(mm, xm, Qm, am) {
+       let Xm = am;
+       for (; mm.hasNode(Xm);) Xm = mx(am);
+       return Qm.dummy = xm, mm.setNode(Xm, Qm), Xm
+     }
+ 
+     function Mm(mm) {
+       let xm = new pm({
+         multigraph: mm.isMultigraph()
+       }).setGraph(mm.graph());
+       return mm.nodes().forEach((Qm => {
+ ... (17 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L395-L408` → after: `L738-L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L738-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L738-L769) · [Before (L395-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/169.js#L395-L408)

```diff
-     },
-     10277: (mm, Hm, Um) => {
-       Um.d(Hm, {
-         d: () => xm,
-         h: () => dm,
-         i: () => Am,
-         l: () => Dm,
-         o: () => Bm
-       });
-       const dm = /\b(?:on[A-Z]\w*|tick)\b/g,
-         xm = /tick|loop|update/i;
- 
-       function Am(mm) {
-         return mm.split(" > ")[0].trim()
+     }
+ 
+     function Wm(mm) {
+       let xm = xx(Lm(mm) + 1).map((() => []));
+       return mm.nodes().forEach((Qm => {
+         let am = mm.node(Qm),
+           Xm = am.rank;
+         void 0 !== Xm && (xm[Xm] || (xm[Xm] = []), xm[Xm][am.order] = Qm)
+       })), xm
+     }
+ 
+     function jm(mm, xm, Qm, am) {
+       let Xm = {
+         width: 0,
+         height: 0
+       };
+ ... (16 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L410-L412` → after: `L771-L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L771-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L771-L787) · [Before (L410-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/169.js#L410-L412)

```diff
- 
-       function Dm(mm) {
-         return mm.replace(/\s*\(\+\d+ more\)\s*$/, "").split(";").map((mm => mm.split(">").map((mm => mm.trim()))))
+       return mm(...xm)
+     }
+ 
+     function Lm(mm) {
+       let xm = mm.nodes().map((xm => {
+         let Qm = mm.node(xm).rank;
+         return void 0 === Qm ? Number.MIN_VALUE : Qm
+       }));
+       return zm(Math.max, xm)
+     }
+ 
+     function Cm(mm, xm) {
+       let Qm = Date.now();
+       try {
+         return xm()
+       } finally {
+ ... (1 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L414-L415` → after: `L789-L913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L789-L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L789-L913) · [Before (L414-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/169.js#L414-L415)

```diff
- 
-       function Bm(mm) {
+     }
+ 
+     function Rm(mm, xm) {
+       return xm()
+     }
+     var Hm = 0;
+ 
+     function mx(mm) {
+       return mm + "" + ++Hm
+     }
+ 
+     function xx(mm, xm) {
+       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+       null == xm && (xm = mm, mm = 0);
+       let am = mm => mm < xm;
+       Qm < 0 && (am = mm => xm < mm);
+ ... (109 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L417-L443` → after: `L915-L960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L915-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L915-L960) · [Before (L417-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/169.js#L417-L443)

```diff
-         const Um = mm.trim(),
-           dm = null === (Hm = /^\((.*)\)$/.exec(Um)) || void 0 === Hm ? void 0 : Hm[1];
-         if (void 0 === dm) return Um;
-         let xm = 0;
-         for (const Am of dm)
-           if (xm += "(" === Am ? 1 : ")" === Am ? -1 : 0, xm < 0) return Um;
-         return dm.trim()
-       }
-     },
-     10263: (mm, Hm, Um) => {
-       Um.d(Hm, {
-         c: () => cm,
-         d: () => Xm
-       });
-       var dm = Um(10237),
-         xm = Um(8660);
- ... (11 more removed lines; see GitHub link above)
+         let Xm, Om = [],
+           nm = xm[xm.length - 1],
+           gm = xm[0];
+         for (; mm.nodeCount();) {
+           for (; Xm = gm.dequeue();) yx(mm, xm, Qm, Xm);
+           for (; Xm = nm.dequeue();) yx(mm, xm, Qm, Xm);
+           if (mm.nodeCount())
+             for (let nm = xm.length - 2; nm > 0; --nm)
+               if (Xm = null == (am = xm[nm]) ? void 0 : am.dequeue(), Xm) {
+                 Om = Om.concat(yx(mm, xm, Qm, Xm, !0) || []);
+                 break
+               }
+         }
+         return Om
+       }(Qm.graph, Qm.buckets, Qm.zeroIdx).flatMap((xm => mm.outEdges(xm.v, xm.w) || []))
+     }
+ ... (30 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L445-L460` → after: `L962-L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L962-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L962-L965) · [Before (L445-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/169.js#L445-L460)

```diff
-       function am(mm, Hm, Um) {
-         let dm = 0,
-           xm = Hm;
-         for (; xm >= 0 && xm < mm.length; xm += Um) {
-           const Hm = mm[xm],
-             Am = 1 === Um ? ")]}" : "([{";
-           if ((1 === Um ? "([{" : ")]}").includes(Hm)) dm++;
-           else if (Am.includes(Hm)) {
-             if (0 === dm) break;
-             dm--
-           } else if (0 === dm) {
-             const dm = 1 === Um ? mm.slice(xm, xm + 2) : mm.slice(xm - 1, xm + 1),
-               Am = ">" === Hm && "=" === mm[xm - 1];
-             if ("&&" === dm || "||" === dm || "?:,;".includes(Hm) || "=" === Hm && "<=" !== dm && ">=" !== dm || Am) break;
-             if ("!" === Hm && -1 === Um && "=" !== mm[xm + 1]) return null
-           }
+         function Om(xm) {
+           Object.hasOwn(Xm, xm) || (Xm[xm] = !0, am[xm] = !0, mm.outEdges(xm).forEach((mm => {
+             Object.hasOwn(am, mm.w) ? Qm.push(mm) : Om(mm.w)
+           })), delete am[xm])
```

#### 28. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L479-L481` → after: `L968-L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L968-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L968-L973) · [Before (L479-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/169.js#L479-L481)

```diff
-       function Nm(mm) {
-         return mm.split(".").pop().replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/)
-       }
+         function nm(Om) {
+           var gm;
+           Object.hasOwn(Xm, Om) || (Xm[Om] = !0, am[Om] = !0, null == (gm = mm.outEdges(Om)) || gm.forEach((Xm => {
+             var gm, Ym;
+             Object.hasOwn(am, Xm.w) || (null == (gm = xm.node(Om)) ? void 0 : gm.rank) > (null == (Ym = xm.node(Xm.w)) ? void 0 : Ym.rank) && function(mm, xm, Qm) {
+               let am = new Set;
```

#### 29. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L483-L491` → after: `L975-L1190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L975-L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L975-L1190) · [Before (L483-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/169.js#L483-L491)

```diff
-       function sm(mm) {
-         const Hm = Nm(mm);
-         return /^(?:cost|price)$/.test(Hm.at(-1)) ? {
-           bigger: "bigger = costs more",
-           smaller: "smaller = costs less"
-         } : /^(?:need|needed|required)$/.test(Hm[0]) || /^(?:needed|required)$/.test(Hm.at(-1)) ? {
-           bigger: "bigger = players need more",
-           smaller: "smaller = players need less"
-         } : null
+               function Xm(xm) {
+                 var Om;
+                 if (mm.sources().includes(xm)) return !0;
+                 am.add(xm);
+                 for (let nm of null != (Om = mm.inEdges(xm)) ? Om : [])
+                   if ((nm.v !== Qm.v || nm.w !== Qm.w) && !am.has(nm.v) && Xm(nm.v)) return !0;
+                 return !1
+               }
+               return Xm(xm)
+             }(mm, Xm.w, Xm) ? Qm.push(Xm) : nm(Xm.w)
+           })), delete am[Om])
+         }
+         let gm = Om;
+         return xm && "function" == typeof xm.node && (gm = nm), mm.sources().forEach(gm), mm.nodes().forEach(gm), Qm
+       }(mm, null != xm ? xm : null)).forEach((xm => {
+         let Qm = mm.edge(xm);
+ ... (200 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L493-L507` → after: `L1192-L1216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1192-L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L1192-L1216) · [Before (L493-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/169.js#L493-L507)

```diff
-       const pm = /^[^;{}()]*\)\s*\{?\s*(?:continue\b|return(?=[ \t]*(?:[;}\n]|$)))/;
-       const Mm = /^(?:[\w$.]*\[1\]|(?:[\w$]+\.)*y)$/,
-         Km = /^(void|height|kill|death|dead|fall|floor|min|max|limit|lava|reset|respawn)$/;
- 
-       function Qm(mm, Hm, Um) {
-         let dm = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-           xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-           Am = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
-           Dm = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
-         if (Hm.length > Fm) return null;
-         if (dm) return {
-           hint: `a bigger ${mm} makes \`${Hm}\` true later, so it lasts longer`,
-           ...km
-         };
-         const Bm = `a bigger ${mm} makes \`${Hm}\` true ${Um?"more":"less"} often`,
+     };
+     var Nx = Vx;
+ 
+     function wx(mm) {
+       kx(mm)
+     }
+     var Ix = function(mm) {
+       let xm = function(mm) {
+           let xm = {},
+             Qm = 0;
+ 
+           function am(Xm) {
+             let Om = Qm;
+             mm.children(Xm).forEach(am), xm[Xm] = {
+               low: Om,
+               lim: Qm++
+ ... (9 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L509-L514` → after: `L1218-L1229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1218-L1229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L1218-L1229) · [Before (L509-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/169.js#L509-L514)

```diff
-             var xm, Am;
-             if (null === Hm || ! function(mm) {
-                 const Hm = Nm(mm);
-                 return Hm.includes("void") || Hm.includes("height") || "y" === Hm.at(-1) && Hm.some((mm => Km.test(mm)))
-               }(mm) || !Mm.test(Hm)) return null;
-             const [Dm, Bm] = dm ? ["sooner", "later"] : ["later", "sooner"], Pm = null !== Um && /^-?\d+(?:\.\d+)?$/.test(Um.trim()) ? Number(Um) : null, Lm = null !== (xm = null === Um || void 0 === Um || null === (Am = Um.trim().split(".")[1]) || void 0 === Am ? void 0 : Am.len … [truncated]
+             let Xm, Om = [],
+               nm = [],
+               gm = Math.min(xm[Qm].low, xm[am].low),
+               Ym = Math.max(xm[Qm].lim, xm[am].lim);
+             Xm = Qm;
+             do {
+               Xm = mm.parent(Xm), Om.push(Xm)
+             } while (Xm && (xm[Xm].low > gm || Ym > xm[Xm].lim));
+             let cm = Xm,
+               Km = am;
+             for (;
+               (Km = mm.parent(Km)) !== cm;) nm.push(Km);
```

#### 32. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L516-L518` → after: `L1231-L1232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1231-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L1231-L1232) · [Before (L516-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/169.js#L516-L518)

```diff
-               bigger: `higher = players are caught ${Dm}`,
-               smaller: `lower = players are caught ${Bm}`,
-               example: hm
+               path: Om.concat(nm.reverse()),
+               lca: cm
```

#### 33. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L520-L529` → after: `L1234-L1244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1234-L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L1234-L1244) · [Before (L520-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/169.js#L520-L529)

```diff
-           }(mm, xm, Am, Um !== Dm);
-         var Lm;
-         return null === Pm ? Um && null !== xm && Im.test(xm) ? {
-           hint: Bm,
-           ...lm
-         } : {
-           hint: Bm,
-           ...null !== (Lm = sm(mm)) && void 0 !== Lm ? Lm : {
-             bigger: null,
-             smaller: null
+           }(mm, xm, Xm.v, Xm.w),
+           nm = Om.path,
+           gm = Om.lca,
+           Ym = 0,
+           cm = nm[Ym],
+           Km = !0;
+         for (; Qm !== Xm.w;) {
+           if (am = mm.node(Qm), Km) {
+             for (;
+               (cm = nm[Ym]) !== gm && mm.node(cm).maxRank < am.rank;) Ym++;
+             cm === gm && (Km = !1)
```

#### 34. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L531-L534` → after: `L1246-L1250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1246-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L1246-L1250) · [Before (L531-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/169.js#L531-L534)

```diff
-         } : {
-           hint: `${Bm}: ${Pm.bigger}${Pm.example}`,
-           bigger: Pm.bigger,
-           smaller: Pm.smaller
+           if (!Km) {
+             for (; Ym < nm.length - 1 && mm.node(nm[Ym + 1]).minRank <= am.rank;) Ym++;
+             cm = nm[Ym]
+           }
+           void 0 !== cm && mm.setParent(Qm, cm), Qm = mm.successors(Qm)[0]
```

#### 35. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L536` → after: `L1252-L1253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1252-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L1252-L1253) · [Before (L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/169.js#L536)

```diff
-       }
+       }))
+     };
```

#### 36. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L538-L570` → after: `L1255-L1258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1255-L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L1255-L1258) · [Before (L538-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/169.js#L538-L570)

```diff
-       function qm(mm, Hm) {
-         const Um = (0, dm.j)(mm);
-         if (function(mm, Hm) {
-             const Um = new RegExp(`^\\s*${(0,dm.j)(mm)}\\s*(?:\\*\\s*\\d+\\s*)?$`);
-             return [...Hm.matchAll(/\bsetTimeout\s*\(/g)].some((mm => {
-               const dm = function(mm, Hm) {
-                 let Um = 0,
-                   dm = null,
-                   xm = -1;
-                 for (let Am = Hm; Am < mm.length; Am++) {
-                   const Hm = mm[Am];
-                   if (null !== dm) "\\" === Hm ? Am++ : Hm === dm && (dm = null);
-                   else if ('"' === Hm || "'" === Hm || "`" === Hm) dm = Hm;
-                   else if ("([{".includes(Hm)) Um++;
-                   else if (")]}".includes(Hm)) {
-                     if (0 === Um) return -1 === xm ? null : mm.slice(xm + 1, Am);
- ... (17 more removed lines; see GitHub link above)
+     function Ex(mm) {
+       let xm = lm(mm, "root", {}, "_root"),
+         Qm = function(mm) {
+           let xm = {};
```

#### 37. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L572` → after: `L1260-L1288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1260-L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L1260-L1288) · [Before (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/169.js#L572)

```diff
-       function cm(mm, Hm) {
+           function Qm(am, Xm) {
+             let Om = mm.children(am);
+             Om && Om.length && Om.forEach((mm => Qm(mm, Xm + 1))), xm[am] = Xm
+           }
+           return mm.children(Xx).forEach((mm => Qm(mm, 1))), xm
+         }(mm),
+         am = Object.values(Qm),
+         Xm = zm(Math.max, am) - 1,
+         Om = 2 * Xm + 1;
+       mm.graph().nestingRoot = xm, mm.edges().forEach((xm => mm.edge(xm).minlen *= Om));
+       let nm = function(mm) {
+         return mm.edges().reduce(((xm, Qm) => xm + mm.edge(Qm).weight), 0)
+       }(mm) + 1;
+       mm.children(Xx).forEach((am => {
+         Bx(mm, xm, Om, nm, Xm, Qm, am)
+       })), mm.graph().nodeRankFactor = Om
+ ... (13 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L574-L593` → after: `L1290-L1448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1290-L1448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L1290-L1448) · [Before (L574-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/169.js#L574-L593)

```diff
-         return null !== (Um = function(mm, Hm, Um) {
-           const Am = `${(0,dm.j)(mm)}(?![\\w$])`,
-             Fm = mm => (0, xm.g)(mm, new RegExp(Am), xm.n).length > 0;
-           for (const dm of (0, xm.g)(Hm, new RegExp(Am, "g"), xm.n)) {
-             const Am = Hm.slice(0, dm.index),
-               km = Hm.slice(dm.index + mm.length),
-               Rm = (0, xm.g)(Am, Dm, (0, xm.l)("<>=!"))[0];
-             if (void 0 !== Rm && Pm.test(km)) {
-               const dm = Rm[1],
-                 xm = am(Hm, Am.length - Rm[0].length - 1, -1);
-               if (null !== xm && !Fm(xm)) {
-                 const Hm = dm.startsWith(">") && bm(mm) && hm.test(xm);
-                 return Qm(mm, `${xm} ${dm} ${mm}`, dm.startsWith("<"), Hm, xm, Um, pm.test(km))
-               }
-             }
-             const lm = Bm.exec(km);
- ... (4 more removed lines; see GitHub link above)
+         Bx(mm, xm, Qm, am, Xm, Om, gm);
+         let ym = mm.node(gm),
+           em = ym.borderTop ? ym.borderTop : gm,
+           Fm = ym.borderBottom ? ym.borderBottom : gm,
+           bm = ym.borderTop ? am : 2 * am,
+           Vm = em !== Fm ? 1 : Xm - (null != (Ym = Om[nm]) ? Ym : 0) + 1;
+         mm.setEdge(cm, em, {
+           weight: bm,
+           minlen: Vm,
+           nestingEdge: !0
+         }), mm.setEdge(Fm, Km, {
+           weight: bm,
+           minlen: Vm,
+           nestingEdge: !0
+         })
+       })), mm.parent(nm) || mm.setEdge(xm, cm, {
+ ... (143 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L645-L651` → after: `L1452-L1496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1452-L1496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L1452-L1496) · [Before (L645-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/169.js#L645-L651)

```diff
-         function km(mm) {
-           var Hm, Um, dm, xm;
-           const Am = Pm(mm, 1 / 0);
-           if ("" === Am) return "empty";
-           const Dm = null !== (Hm = null === (Um = Am.match(hm)) || void 0 === Um ? void 0 : Um.length) && void 0 !== Hm ? Hm : 0,
-             Bm = null !== (dm = null === (xm = Am.match(am)) || void 0 === xm ? void 0 : xm.length) && void 0 !== dm ? dm : 0;
-           return Dm > 0 && (bm.test(Am) ? Dm >= Bm : Dm >= 2 && Dm > Bm) ? "updateNotes" : "description"
+           function am(xm) {
+             return Qm => {
+               Qm.in.push(xm), 0 === --Qm.indegree && mm.push(Qm)
+             }
+           }
+           for (; mm.length;) {
+             let Xm = mm.pop();
+             xm.push(Xm), Xm.in.reverse().forEach(Qm(Xm)), Xm.out.forEach(am(Xm))
+           }
+           return xm.filter((mm => !mm.merged)).map((mm => Qx(mm, ["vs", "i", "barycenter", "weight"])))
+         }(Object.values(Qm).filter((mm => !mm.indegree)))
+     }
+ 
+     function Hx(mm, xm, Qm, am, Xm) {
+       let Om = {},
+         nm = null,
+ ... (29 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L653-L655` → after: `L1498-L1562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1498-L1562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L1498-L1562) · [Before (L653-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/169.js#L653-L655)

```diff
- 
-         function Rm(mm) {
-           return `game-text-${mm}`
+       }(gm, nm, !!Ym));
+       for (let [um, Pm] of Object.entries(Om)) {
+         let mm = Km.findIndex((mm => mm.vs[0] === um));
+         Km.splice(mm + 1, 0, Pm)
+       }
+       Vm = mQ(em, ym, Vm), Km.forEach((mm => {
+         Vm += mm.vs.length, em.push(mm.vs), Fm += mm.barycenter * mm.weight, bm += mm.weight, Vm = mQ(em, ym, Vm)
+       }));
+       let Dm = {
+         vs: em.flat(1)
+       };
+       return bm && (Dm.barycenter = Fm / bm, Dm.weight = bm), Dm
+     }
+ 
+     function mQ(mm, xm, Qm) {
+       let am;
+ ... (49 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L657-L661` → after: `L1564-L1595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1564-L1595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L1564-L1595) · [Before (L657-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/169.js#L657-L661)

```diff
- 
-         function lm() {
-           return Array.from({
-             length: 6
-           }, (() => String.fromCharCode(97 + Math.floor(26 * Math.random())))).join("")
+       }));
+       let om = Rx(km, Qm);
+       ! function(mm, xm) {
+         mm.forEach((mm => {
+           mm.vs = mm.vs.flatMap((mm => xm[mm] ? xm[mm].vs : mm))
+         }))
+       }(om, Zm);
+       let Sm = {},
+         Tm = !1;
+       for (let dm = 0; dm < om.length; dm++)
+         for (let xm = dm + 1; xm < om.length; xm++)
+           if (om[dm] && om[xm] && null != (Om = om[dm]) && Om.barycenter && null != (nm = om[xm]) && nm.barycenter && (null == (gm = om[dm]) ? void 0 : gm.barycenter) === om[xm].barycenter) {
+             let Qm = null != (cm = null == (Ym = om[dm]) ? void 0 : Ym.vs[0]) ? cm : "",
+               am = null != (ym = null == (Km = om[xm]) ? void 0 : Km.vs[0]) ? ym : "",
+               Xm = mm.node(Qm),
+               Om = mm.node(am);
+ ... (16 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L663-L668` → after: `L1597-L1639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1597-L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L1597-L1639) · [Before (L663-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/169.js#L663-L668)

```diff
-         const Im = /<\s*\/?\s*game-text[^>]*>|game-text-[a-z0-9]*/gi;
- 
-         function Nm(mm, Hm) {
-           let Um = Hm;
-           for (let dm = ""; Um !== dm;) dm = Um, Um = Um.replace(Im, "");
-           return `<${mm}>\n${Um}\n</${mm}>`
+       }
+       return Object.defineProperty(rm, "result", {
+         value: rm,
+         enumerable: !1,
+         configurable: !0,
+         writable: !0
+       }), Object.defineProperty(rm, "usedBias", {
+         value: Tm,
+         enumerable: !1,
+         configurable: !0,
+         writable: !0
+       }), rm
+     }
+ 
+     function QQ(mm, xm, Qm, am) {
+       am || (am = mm.nodes());
+ ... (27 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L670-L681` → after: `L1641-L1661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1641-L1661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L1641-L1661) · [Before (L670-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/169.js#L670-L681)

```diff
-         const sm = {
-             sources: .08,
-             events: .38,
-             codeOnlyEvents: .08,
-             callbacks: .15,
-             playerText: .17,
-             constants: .1,
-             notes: .04
-           },
-           pm = .15,
-           Mm = 100,
-           Km = "Messages my game sends";
+       })), Om
+     }
+ 
+     function aQ(mm) {
+       let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+         Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       if ("function" == typeof xm.customOrder) return void xm.customOrder(mm, aQ);
+       let am = Lm(mm),
+         Xm = XQ(mm, xx(1, am + 1), "inEdges"),
+         Om = XQ(mm, xx(am - 1, -1, -1), "outEdges"),
+         nm = zx(mm, Qm);
+       if (nQ(mm, nm), xm.disableOptimalOrderHeuristic) return;
+       let gm, Ym = Number.POSITIVE_INFINITY,
+         cm = xm.constraints || [];
+       for (let Km = 0, ym = 0; ym < 4; ++Km, ++ym) {
+         OQ(Km % 2 ? Xm : Om, Km % 4 >= 2, cm, Qm), nm = Wm(mm);
+ ... (5 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L683-L706` → after: `L1663-L1695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1663-L1695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L1663-L1695) · [Before (L683-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/169.js#L683-L706)

```diff
-         function Qm(mm) {
-           return mm.map((mm => {
-                 let {
-                   text: Hm,
-                   where: Um,
-                   line: dm
-                 } = mm;
-                 return void 0 === dm ? `- ${Um}: ${JSON.stringify(Fm(Hm,Mm))}` : `- ${Um}, current line ${xm=dm,xm.includes("`")?`\`\` ${xm} \`\``: `\`${xm}\``
-               }
-               `;var xm}))}const qm=/[<>*/%+]|-\s*[\w(]|[!=]==?/,cm=.2;function Xm(mm){return mm>=1e3?Math.round(mm/100)/10+"k":String(mm)}function tm(mm,Hm){return mm.length>Hm?`
-               $ {
-                 Lm(mm, Hm - 2)
-               }
-               \u2026.
-               `:mm}function jm(mm,Hm,Um){const dm=[];let xm=0;for(const[Am,Dm]of mm.entries()){const Bm=mm.length-Am-1,Pm=Bm>0?Um(Bm).length+1:0;if(xm+Dm.length+1+Pm>Hm){const xm=mm.length-Am;return 0===dm.length&&Um(xm).length>Hm?[]:[...dm,Um(xm)]}dm.push(Dm),xm+=Dm.length+1}ret … [truncated]
-               $ {
- ... (8 more removed lines; see GitHub link above)
+     function XQ(mm, xm, Qm) {
+       let am = new Map,
+         Xm = (mm, xm) => {
+           am.has(mm) || am.set(mm, []), am.get(mm).push(xm)
+         };
+       for (let Om of mm.nodes()) {
+         let xm = mm.node(Om);
+         if ("number" == typeof xm.rank && Xm(xm.rank, Om), "number" == typeof xm.minRank && "number" == typeof xm.maxRank)
+           for (let mm = xm.minRank; mm <= xm.maxRank; mm++) mm !== xm.rank && Xm(mm, Om)
+       }
+       return xm.map((function(xm) {
+         return QQ(mm, xm, Qm, am.get(xm) || [])
+       }))
+     }
+ 
+     function OQ(mm, xm, Qm, am) {
+ ... (17 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L708-L712` → after: `L1697-L1740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1697-L1740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L1697-L1740) · [Before (L708-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/169.js#L708-L712)

```diff
-               `:"";return`
-               $ {
-                 Pm
-               }($ {
-                   Um
+             }))
+           }(mm, Om, gm.vs)
+       }))
+     }
+ 
+     function nQ(mm, xm) {
+       Object.values(xm).forEach((xm => xm.forEach(((xm, Qm) => mm.node(xm).order = Qm))))
+     }
+ 
+     function gQ(mm, xm, Qm) {
+       if (xm > Qm) {
+         let mm = xm;
+         xm = Qm, Qm = mm
+       }
+       let am = mm[xm];
+       am || (mm[xm] = am = {}), am[Qm] = !0
+ ... (28 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L714-L715` → after: `L1742-L1747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1742-L1747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L1742-L1747) · [Before (L714-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/169.js#L714-L715)

```diff
-                 $ {
-                   Am || Dm ? "" : ", not in my code yet"
+                 if (nm && (cm += Qm ? nm : -nm), nm = void 0, cm += (gm.dummy ? xm : mm) / 2, cm += (Ym.dummy ? xm : mm) / 2, cm += Ym.width / 2, Object.hasOwn(Ym, "labelpos")) switch (Ym.labelpos.toLowerCase()) {
+                   case "l":
+                     nm = Ym.width / 2;
+                     break;
+                   case "r":
+                     nm = -Ym.width / 2
```

#### 47. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L717-L748` → after: `L1749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L1749) · [Before (L717-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/169.js#L717-L748)

```diff
-                 $ {
-                   Lm
-                 })`})),Pm=Um?"Never put code in tick: it runs many times a second.":"Code in tick runs many times a second, with no player: prefer an event's callback, or loop over api.getPlayerIds() with a check.";return`
-               Code goes in the callback
-               for what it does, naming its parameters as here: $ {
-                 Bm.join(", ")
-               }.$ {
-                 Pm
-               }
-               Prefer changing what my game already has: a callback, a message, a constant.World Code has no setTimeout: for an idea after some minutes, write no timer code; use a sign, a message on an event my game has, or a constant.Keep each player 's state keyed by player id,  … [truncated]
-               t parse / ;
- 
-               function Tm(mm) {
-                 return mm.omitted.some((mm => um.test(mm)))
-               }
-               const em = new Set(["onPlayerJoin", "onPlayerLeave", "doPeriodicSave", "onClose"]), Sm = /%|interval|Date\.now|elapsed|timer|every|lastLog|lastSave/i, rm = /snapshot|balance|heartbeat|periodic|autosave/i;
- ... (16 more removed lines; see GitHub link above)
+                 return nm && (cm += Qm ? nm : -nm), cm
```

#### 48. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L750-L789` → after: `L1751-L1761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1751-L1761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L1751-L1761) · [Before (L750-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/169.js#L750-L789)

```diff
- 
-               function Em(mm, Hm, Um) {
-                 var xm;
-                 let Dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Hm.length;
-                 const Bm = mm => Math.floor(Um * sm[mm]),
-                   Pm = [],
-                   Lm = mm.sources.map((mm => `${mm.name} (${Xm(mm.chars)} characters)`)),
-                   hm = `Code: ${Xm(mm.totalChars)} characters, ${mm.codeBlockCount} code block${1===mm.codeBlockCount?"":"s"}, ${mm.style}. Largest: ${Lm.join(", ")}.`;
-                 Pm.push(tm(hm, Bm("sources")));
-                 const bm = new Map;
-                 for (const dm of mm.events) {
-                   var am;
-                   const mm = dm.isLiteralType ? dm.eventType : `(${dm.eventType})`;
-                   bm.set(mm, [...null !== (am = bm.get(mm)) && void 0 !== am ? am : [], dm])
-                 }
-                 const km = new Map([...bm].map((mm => {
- ... (24 more removed lines; see GitHub link above)
+             }(Om.nodesep, Om.edgesep, am);
+           return xm.forEach((xm => {
+             let am;
+             xm.forEach((xm => {
+               let Om = Qm[xm];
+               if (void 0 !== Om) {
+                 if (Xm.setNode(Om), void 0 !== am) {
+                   let gm = Qm[am];
+                   if (void 0 !== gm) {
+                     let Qm = Xm.edge(gm, Om);
+                     Xm.setEdge(gm, Om, Math.max(nm(mm, xm, am), Qm || 0))
```

#### 49. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L975-L978` → after: `L1771-L1826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1771-L1826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L1771-L1826) · [Before (L975-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/169.js#L975-L978)

```diff
-               function Pm(mm) {
-                 const Hm = new Map;
-                 for (const {
-                     name: Am
+       function Ym(mm, xm) {
+         let Qm = nm.nodes().slice(),
+           am = {},
+           Xm = Qm.pop();
+         for (; Xm;) {
+           if (am[Xm]) mm(Xm);
+           else {
+             am[Xm] = !0, Qm.push(Xm);
+             for (let mm of xm(Xm)) Qm.push(mm)
+           }
+           Xm = Qm.pop()
+         }
+       }
+       return Ym((function(mm) {
+         let xm = nm.inEdges(mm);
+         Om[mm] = xm ? xm.reduce(((mm, xm) => {
+ ... (40 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L980-L1008` → after: `L1828-L1852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1828-L1852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L1828-L1852) · [Before (L980-L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/169.js#L980-L1008)

```diff
-                   of mm) {
-                   var Um, dm, xm;
-                   const mm = null !== (Um = null === (dm = Bm(Am)) || void 0 === dm ? void 0 : dm.key) && void 0 !== Um ? Um : Am;
-                   Hm.set(mm, (null !== (xm = Hm.get(mm)) && void 0 !== xm ? xm : 0) + 1)
-                 }
-                 return Hm
-               }
- 
-               function Lm(mm, Hm) {
-                 var Um;
-                 const dm = null === (Um = Bm(mm)) || void 0 === Um ? void 0 : Um.key;
-                 return void 0 !== dm && 1 === Hm.get(dm) ? dm : null
-               }
- 
-               function Fm(mm) {
-                 const Hm = mm.trim();
- ... (13 more removed lines; see GitHub link above)
+                 }(mm, xm),
+                 Km = cm ? mm.node(cm).order : nm;
+               (cm || xm === gm) && (am.slice(Om, Ym + 1).forEach((xm => {
+                 let am = mm.predecessors(xm);
+                 am && am.forEach((am => {
+                   let Om = mm.node(am),
+                     nm = Om.order;
+                   (nm < Xm || Km < nm) && (!Om.dummy || !mm.node(xm).dummy) && gQ(Qm, am, xm)
+                 }))
+               })), Om = Ym + 1, Xm = Km)
+             })), am
+           })), Qm
+         }(mm, am), function(mm, xm) {
+           let Qm = {};
+ 
+           function am(xm, am, Xm, Om, nm) {
+ ... (9 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L1010-L1085` → after: `L1854-L1866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1854-L1866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L1854-L1866) · [Before (L1010-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/169.js#L1010-L1085)

```diff
- 
-               function bm(mm) {
-                 return null === mm || void 0 === mm ? null : new Map(mm.constants.flatMap((mm => {
-                   const Hm = hm(mm);
-                   return null === Hm ? [] : [
-                     [mm.name, Hm]
-                   ]
-                 })))
-               }
- 
-               function am(mm) {
-                 const Hm = hm(mm);
-                 if (null === Hm) return null;
-                 const Um = Bm(mm.name);
-                 return `current line \`${Hm}\`${null===Um?"":` inside \`${Um.object}\``}`
-               }
- ... (60 more removed lines; see GitHub link above)
+             }))
+           }
+           return xm.length && xm.reduce((function(xm, Qm) {
+             let Xm = -1,
+               Om = -1,
+               nm = 0;
+             return Qm.forEach(((gm, Ym) => {
+               if ("border" === mm.node(gm).dummy) {
+                 let xm = mm.predecessors(gm);
+                 if (xm && xm.length) {
+                   let gm = xm[0];
+                   if (void 0 === gm) return;
+                   Om = mm.node(gm).order, am(Qm, nm, Ym, Xm, Om), nm = Ym, Xm = Om
```

#### 52. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L1088-L1188` → after: `L1869-L1915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1869-L1915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L1869-L1915) · [Before (L1088-L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/169.js#L1088-L1188)

```diff
- 
-               function Qm(mm, Hm) {
-                 return mm === Hm || Hm.startsWith(`${mm}.`)
-               }
-             }, 10237: (mm, Hm, Um) => {
-               Um.d(Hm, {
-                 C: () => pm,
-                 G: () => Km,
-                 J: () => lm,
-                 K: () => sm,
-                 M: () => Mm,
-                 Q: () => Nm,
-                 T: () => hm,
-                 W: () => Lm,
-                 _: () => am,
-                 c: () => km,
- ... (85 more removed lines; see GitHub link above)
+               am(Qm, nm, Qm.length, Om, xm.length)
+             })), Qm
+           })), Qm
+         }(mm, am)),
+         Om = {};
+       ["u", "d"].forEach((nm => {
+         Qm = "u" === nm ? am : Object.values(am).reverse(), ["l", "r"].forEach((am => {
+           "r" === am && (Qm = Qm.map((mm => Object.values(mm).reverse())));
+           let gm = function(mm, xm, Qm, am, Xm) {
+               let Om = {},
+                 nm = {},
+                 gm = {};
+               return xm.forEach((mm => {
+                 mm.forEach(((mm, xm) => {
+                   Om[mm] = mm, nm[mm] = mm, gm[mm] = xm
+                 }))
+ ... (31 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L1191-L1193` → after: `L1961-L2600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1961-L2600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L1961-L2600) · [Before (L1191-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/169.js#L1191-L1193)

```diff
-           };
-           Object.freeze(modules);
-           for (const mm in modules) Object.freeze(modules[mm]);
+             let nm = Object.values(mm).map((mm => {
+               let xm = mm[am];
+               return void 0 !== xm ? xm : 0
+             })).sort(((mm, xm) => mm - xm));
+             return ((null != (Xm = nm[1]) ? Xm : 0) + (null != (Om = nm[2]) ? Om : 0)) / 2
+           })) : {}
+         }(Om, mm.graph().align)
+     }
+ 
+     function KQ(mm, xm, Qm) {
+       var am;
+       if (!Qm) return !1;
+       let Xm = null == (am = xm.node(mm)) ? void 0 : am.edgeObj;
+       if (!Xm || xm.node(mm).edgeLabel.reversed) return !1;
+       let Om = Qm.indexOf(null == Xm ? void 0 : Xm.v),
+         nm = Qm.indexOf(null == Xm ? void 0 : Xm.w);
+ ... (624 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/170.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/170.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251)

#### 1. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L4-L189` → after: `L4-L1193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L4-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/170.js#L4-L1193) · [Before (L4-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/170.js#L4-L189)

```diff
-   10250: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => dm
-     });
-     const dm = {
-       canChange: !0,
-       blockReach: 6,
-       ezBridging: !0,
-       ezBridgingGrowMs: null,
-       ezTowering: !0,
-       ezToweringGrowMs: null,
-       speedMultiplier: 1,
-       crouchingSpeed: 2,
-       walkingSpeed: 4,
-       runningSpeed: 7,
-       jumpAmount: 8,
- ... (170 more removed lines; see GitHub link above)
+     10209: (mm, xm, Qm) => {
+       Qm.d(xm, {
+         d: () => Nm,
+         e: () => cm,
+         f: () => em,
+         g: () => Tm,
+         k: () => pm,
+         n: () => um,
+         r: () => ym,
+         u: () => Ym,
+         w: () => Vm,
+         y: () => Gm
+       });
+       var am = Qm(10163),
+         Xm = Qm(10216);
+       const Om = {
+ ... (1174 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/171.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/171.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d)

#### 1. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L4-L1071` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/171.js#L4) · [Before (L4-L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/171.js#L4-L1071)

```diff
-   11200: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => Bm,
-       c: () => Pm
-     });
-     var dm = Um(1777),
-       xm = Um(92);
-     const Am = "AW-16469618203",
-       Dm = !(0, xm.isMobileApp)() && !dm.c;
- 
-     function Bm() {
-       Dm && window.gtag("config", Am)
-     }
- 
-     function Pm() {
-       Dm && (window.gtag ? window.gtag("event", "conversion", {
- ... (1052 more removed lines; see GitHub link above)
+   10187: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L1075-L1128` → after: `L8-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L8-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/171.js#L8-L184) · [Before (L1075-L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/171.js#L1075-L1128)

```diff
-     var dm = Um(1607);
- 
-     function xm(mm) {
-       const Hm = Math.round(performance.now());
-       if ("finish" === mm.step) {
-         const {
-           tookMs: Um,
-           ...xm
-         } = mm;
-         (0, dm.logClientMeasurement)("wasm_load_ahead", {
-           ms: Hm,
-           took: Math.round(Um)
-         }, xm)
-       } else(0, dm.logClientMeasurement)("wasm_load_ahead", {
-         ms: Hm
-       }, mm)
- ... (38 more removed lines; see GitHub link above)
+     const am = {
+       canChange: !0,
+       blockReach: 6,
+       ezBridging: !0,
+       ezBridgingGrowMs: null,
+       ezTowering: !0,
+       ezToweringGrowMs: null,
+       speedMultiplier: 1,
+       crouchingSpeed: 2,
+       walkingSpeed: 4,
+       runningSpeed: 7,
+       jumpAmount: 8,
+       airJumpCount: 0,
+       jumpHoldThrust: null,
+       bunnyhopMaxMultiplier: 1.3,
+       music: null,
+ ... (161 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/172.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/172.js` (51 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413)

#### 1. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/172.js#L4)

```diff
-   10306: (mm, Hm, Um) => {
+   11204: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L8` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L7) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/172.js#L8)

```diff
-       f: () => Am
+       h: () => Ym
```

#### 3. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L10-L14` → after: `L9-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L9-L15) · [Before (L10-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/172.js#L10-L14)

```diff
-     var dm = Um(1120);
-     class xm extends Error {
-       constructor(mm) {
-         super("The game server didn't answer in time"), this.leg = mm, this.name = "SeatRequestTimedOut"
-       }
+     var am = Qm(1770),
+       Xm = Qm(89);
+     const Om = "AW-16469618203",
+       nm = !(0, Xm.isMobileApp)() && !am.b;
+ 
+     function gm() {
+       nm && window.gtag("config", Om)
```

#### 4. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L16-L64` → after: `L17-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L17-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L17-L21) · [Before (L16-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/172.js#L16-L64)

```diff
-     const Am = new class {
-       constructor() {
-         this.count = 0, this.answers = 0, this.waiting = new Set
-       }
-       get answered() {
-         return this.answers
-       }
-       answer() {
-         this.answers++
-       }
-       add() {
-         this.count++;
-         for (const mm of this.waiting) mm()
-       }
-       remove() {
-         this.count--
- ... (33 more removed lines; see GitHub link above)
+ 
+     function Ym() {
+       nm && (window.gtag ? window.gtag("event", "conversion", {
+         send_to: `${Om}/ipUBCJKWoJUZEJvcqa09`
+       }) : console.error("window.gtag not defined"))
```

#### 5. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L67` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L24) · [Before (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/172.js#L67)

```diff
-   42595: (mm, Hm, Um) => {
+   42624: (mm, xm, Qm) => {
```

#### 6. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L69` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L26) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/172.js#L69)

```diff
-       c: () => Am,
+       b: () => Om,
```

#### 7. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L71-L74` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L28) · [Before (L71-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/172.js#L71-L74)

```diff
-       e: () => Bm,
-       f: () => Dm,
-       h: () => Lm,
-       k: () => Fm
+       h: () => gm
```

#### 8. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L76-L86` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L30-L31) · [Before (L76-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/172.js#L76-L86)

```diff
-     var dm = Um(911);
-     const xm = 32 * Um(42335).e,
-       Am = 6144,
-       Dm = 4608,
-       Bm = 512,
-       Pm = function() {
-         const mm = bm(dm.h.maxChunkHorizAddDistance + 1, dm.h.maxChunkVertAddDistance + 1);
-         let Hm = mm;
-         for (; hm(Hm) < mm;) Hm++;
-         return Hm
-       }();
+     let am = !1;
+     const Xm = [];
```

#### 9. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L88-L89` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L33-L34) · [Before (L88-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/172.js#L88-L89)

```diff
-     function Lm(mm) {
-       return Math.floor(xm * mm / Am)
+     function Om() {
+       return am
```

#### 10. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L93-L101` → after: `L38-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L38-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L38-L41) · [Before (L93-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/172.js#L93-L101)

```diff
-       const Hm = hm(mm);
-       let Um = dm.h.maxChunkHorizAddDistance,
-         xm = dm.h.maxChunkVertAddDistance;
-       if (bm(Um + 1, xm + 1) <= Hm) return null;
-       for (; bm(Um + 1, xm + 1) > Hm && (Um > 0 || xm > 0);) Um > xm ? Um-- : xm--;
-       return {
-         horizontal: Um,
-         vertical: xm
-       }
+       if (am === mm) return !1;
+       am = mm;
+       for (const xm of Xm) xm();
+       return !0
```

#### 11. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L105` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L45) · [Before (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/172.js#L105)

```diff
-       return mm - Math.floor(mm / 6)
+       Xm.push(mm)
```

#### 12. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L108-L115` → after: `L56-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L56-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L56-L62) · [Before (L108-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/172.js#L108-L115)

```diff
-     function bm(mm, Hm) {
-       const Um = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && Hm >= 2 && mm >= 2.5,
-         dm = Math.max(mm, Hm);
-       let xm = 0;
-       for (let Am = -dm; Am <= dm; Am++)
-         for (let Dm = -dm; Dm <= dm; Dm++)
-           for (let Bm = -dm; Bm <= dm; Bm++) am(mm, Hm, Am, Um && 1 === Math.abs(Dm) ? 0 : Dm, Bm) && xm++;
-       return xm
+     function Om(mm) {
+       Xm++;
+       const xm = (0, am.e)(),
+         Qm = () => {
+           xm(), Xm--
+         };
+       return mm.then(Qm, Qm), mm
```

#### 13. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L118-L120` → after: `L65-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L65-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L65-L66) · [Before (L118-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/172.js#L118-L120)

```diff
-     function am(mm, Hm, Um, dm, xm) {
-       const Am = Um * Um + xm * xm;
-       return mm === Hm ? Am + dm * dm <= mm * mm : mm > Hm ? Math.abs(dm) <= Hm && Am + dm * dm <= mm * mm : Am <= mm * mm && Am + dm * dm <= Hm * Hm
+     function nm() {
+       return Xm > 0
```

#### 14. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L123` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L69) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/172.js#L123)

```diff
-   42611: (mm, Hm, Um) => {
+   42577: (mm, xm, Qm) => {
```

#### 15. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L125-L129` → after: `L71-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L71-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L71-L72) · [Before (L125-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/172.js#L125-L129)

```diff
-       e: () => Xm,
-       g: () => Km,
-       h: () => sm,
-       i: () => qm,
-       o: () => am
+       d: () => nm,
+       f: () => Om
```

#### 16. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L131-L139` → after: `L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L74) · [Before (L131-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/172.js#L131-L139)

```diff
-     var dm = Um(42335),
-       xm = Um(42595);
-     const Am = 64 * dm.b,
-       Dm = 40 * dm.e,
-       Bm = 36 * dm.e,
-       Pm = 20 * dm.e,
-       Lm = 2 * dm.e,
-       Fm = 5 * dm.e,
-       hm = 3 * dm.e;
+     const am = 2;
```

#### 17. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L142` → after: `L77-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L77-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L77-L78) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/172.js#L142)

```diff
-       return "footprint" !== mm && "gcPressure" !== mm
+       var xm;
+       return !0 !== (null === mm || void 0 === mm ? void 0 : mm.saveData) && !/2g$/.test(null !== (xm = null === mm || void 0 === mm ? void 0 : mm.effectiveType) && void 0 !== xm ? xm : "")
```

#### 18. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L145-L146` → after: `L81-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L81-L82) · [Before (L145-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/172.js#L145-L146)

```diff
-     function am(mm) {
-       return bm(mm) ? "wasm memory was refused" : "gcPressure" === mm ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
+     function Om() {
+       return Xm(navigator.connection)
```

#### 19. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L155-L156` → after: `L86-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L86-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L86-L88) · [Before (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/172.js#L155-L156)

```diff
-       const Hm = Im + (0, xm.h)(mm) + mm * Nm;
-       return Math.ceil((2 * lm + Hm) / Am) * Am
+       return function(mm, xm, Qm) {
+         return void 0 !== mm && Xm(mm) && "cellular" !== mm.type && (Qm || void 0 !== xm && xm > 0 && xm <= am)
+       }(navigator.connection, navigator.hardwareConcurrency, mm)
```

#### 20. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L158` → after: `L90-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L90-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L90-L144) · [Before (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/172.js#L158)

```diff
-     sm(xm.c), dm.e, dm.e, dm.e, dm.e, dm.e;
+   },
+   42569: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       loadCharacterCustomisationUI: () => Bx,
+       loadCharacterPreview: () => px,
+       loadGameAheadOfCode: () => Ex,
+       matchmakeAndPlay: () => Wx,
+       matchmakeForAhead: () => gx,
+       setUpGame: () => lx
+     });
+     var am = Qm(1497),
+       Xm = Qm(433),
+       Om = Qm(16),
+       nm = Qm(7876),
+       gm = Qm(42577),
+       Ym = Qm(978),
+ ... (39 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L160-L161` → after: `L146-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L146-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L146-L165) · [Before (L160-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/172.js#L160-L161)

```diff
-         targetBytes: Dm,
-         leastBytes: Pm
+         timeout: {
+           ok: "retry_ok:timeout",
+           failed: "retry_failed:timeout",
+           unreadable: "retry_skipped_flag_unreadable:timeout"
+         },
+         network: {
+           ok: "retry_ok:network",
+           failed: "retry_failed:network",
+           unreadable: "retry_skipped_flag_unreadable:network"
+         },
+         matchmake: {
+           ok: "retry_ok:matchmake",
+           failed: "retry_failed:matchmake",
+           unreadable: "retry_skipped_flag_unreadable:matchmake"
+         },
+         place_gone: {
+ ... (4 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L163-L166` → after: `L167-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L167-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L167-L225) · [Before (L163-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/172.js#L163-L166)

```diff
-       Mm = {
-         targetBytes: Bm,
-         leastBytes: Pm
-       };
+       Rm = new Set([...Im.b, "seat_timeout"]);
+ 
+     function Hm(mm, xm) {
+       if (!mm.isError() || xm.direct || xm.review) return null;
+       const {
+         code: Qm,
+         debugResult: am
+       } = mm.asError(), {
+         bQ: Om,
+         gameRefused: nm,
+         rematch: gm,
+         gameServerUnreachable: Ym,
+         joinFailure: cm,
+         error: Km
+       } = am;
+       return !0 === Om || !0 === nm || !0 === gm ? null : Qm === Xm.k.REQUEST_TO_MATCHMAKING ? (0, Lm.f)(Km) && !xm.updateRejoin && !0 !== am.serverWaitEnded ? "matchmake" : null : Qm !== Xm.k.CONNECT_TO_GAME_SERVER || void 0 === cm ? null : "refused" === cm.at ? cm.code === Wm.c … [truncated]
+ ... (43 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L169` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L228) · [Before (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/172.js#L169)

```diff
-       return mm >= xm.c ? pm : Mm
+       null !== mm && Im.c.afterAliasJoinLeft(performance.now() - mm)
```

#### 24. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L173-L174` → after: `L231-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L231-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L231-L235) · [Before (L173-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/172.js#L173-L174)

```diff
-     function qm(mm, Hm, Um) {
-       return mm + Hm + Qm > Um
+     function ax() {
+       return am.b.errorWithCode("Left the game while it loaded", Xm.k.REQUEST_TO_MATCHMAKING, {
+         severity: "low",
+         bQ: !0
+       })
```

#### 25. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L176-L180` → after: `L237-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L237-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L237-L309) · [Before (L176-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/172.js#L176-L180)

```diff
-     const cm = {
-       now: () => performance.now(),
-       requestIdle: "function" === typeof requestIdleCallback ? mm => {
-         requestIdleCallback(mm)
-       } : null
+ 
+     function Xx(mm, xm, Qm, am, Xm) {
+       const Om = Ox(mm);
+       !(0, Jm.F)(Om) && (0, pm.g)() && Um.b.getLobbyKnownPlayers(Qm, xm, Om).then((mm => {
+         !0 !== (null === am || void 0 === am ? void 0 : am.aborted) && (0, pm.k)(mm.knownPlayers, Xm)
+       })).catch((mm => {
+         console.warn("Couldn't read the lobby's friends and network players", mm), !0 !== (null === am || void 0 === am ? void 0 : am.aborted) && (0, pm.k)([], Xm)
+       }))
+     }
+ 
+     function Ox(mm) {
+       return mm instanceof Am.f ? mm.getLobbyName() : mm
+     }
+     setTimeout((() => {
+       window.initialD ? Date.now = window.initialD : console.error("window.initialD not defined")
+     }), 3e3);
+ ... (57 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L182-L195` → after: `L311-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L311-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L311-L361) · [Before (L182-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/172.js#L182-L195)

```diff
-     class Xm {
-       constructor(mm, Hm, Um) {
-         let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : cm;
-         this.memory = mm, this.readPeakStoredChunks = Hm, this.onError = Um, this.clock = dm, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt … [truncated]
-           reserves: 0,
-           allocations: 0
-         }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.shedUntilBallast = !1, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
-       }
-       setShed(mm, Hm, Um) {
-         this.shedding = {
-           shed: mm,
-           report: Hm,
-           readDistanceInUse: Um
-         }
+     var vx = Qm(2724),
+       cx = Qm(2282),
+       Kx = Qm(6102);
+ 
+     function yx(mm) {
+       const xm = document.activeElement;
+       "click" === mm.type && 0 === mm.detail || (0, cx.u)(mm) || "inGame" !== Om.e.get("gameState") || xm instanceof HTMLElement && xm.matches("button, [role=button], [role=switch], [role=checkbox]") && !xm.matches("[aria-haspopup], [role=dialog] *, .GenericPopup *, .CodeEditorBg … [truncated]
+         var mm;
+         if (document.activeElement !== xm) return;
+         const Qm = xm.closest(".GameBackgroundScreen");
+         if (null === Qm) return void xm.blur();
+         const am = null !== (mm = (0, Kx.i)(xm, "y", Qm)) && void 0 !== mm ? mm : Qm,
+           Xm = am.hasAttribute("tabindex");
+         Xm || (am.tabIndex = -1), am.style.outline = "none";
+         const Om = mm => {
+           " " === mm.key && mm.target === am && mm.preventDefault()
+ ... (35 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L197-L198` → after: `L363-L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L363-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L363-L648) · [Before (L197-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/172.js#L197-L198)

```diff
-       setShedUntilBallast() {
-         this.shedUntilBallast = !0
+     }
+ 
+     function dx() {
+       return new Promise((mm => {
+         (0, tx.u)(mm)
+       }))
+     }
+ 
+     function sx() {
+       (0, nm.b)() || (0, Sx.loadWasmPlayAhead)().catch((mm => {
+         console.warn("[bloxd-wasm-client] the play chunk did not load ahead of a join: the join loads it itself", mm)
+       }))
+     }
+ 
+     function Gx(mm) {
+       (0, ox.e)(), Tx || (0, Zx.d)({
+ ... (270 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L200-L201` → after: `L650-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L650-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L650-L669) · [Before (L200-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/172.js#L200-L201)

```diff
-       get shedCount() {
-         return this.sheds
+     }((async function(mm, xm) {
+       let {
+         place: Qm,
+         userContext: Om,
+         direct: nm,
+         matchedAt: gm,
+         rematch: Ym
+       } = mm;
+       const cm = nm ? 1 / 0 : gm;
+       let Km;
+       try {
+         Km = await (0, Sx.loadWasmPlay)()
+       } catch (ym) {
+         return console.error("The wasm client did not load:", ym), (0, hm.r)({
+           websocketUrl: null
+         }), am.b.errorWithCode(String(ym), Xm.k.CONNECT_TO_GAME_SERVER, {
+ ... (4 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L203-L204` → after: `L671-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L671-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L671-L725) · [Before (L203-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/172.js#L203-L204)

```diff
-       shedDistanceInUse() {
-         return this.distanceInUse
+       return Km.playWasmGame({
+         userContext: Om,
+         place: Qm,
+         matchedAt: cm,
+         rematch: Ym
+       }, xm)
+     }));
+ 
+     function Wx() {
+       return (0, Sx.loadWasmPlay)().catch((() => {})), ix(...arguments)
+     }
+   },
+   10254: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => bm,
+       c: () => Jm,
+ ... (39 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L206-L207` → after: `L727-L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L727-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L727-L731) · [Before (L206-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/172.js#L206-L207)

```diff
-       setFootprint(mm) {
-         this.footprint = mm
+     }
+     async function tm(mm) {
+       if (!mm.ok) {
+         const xm = await mm.text().catch((() => ""));
+         return 403 === mm.status && xm === am.e ? "ipv6Refused" : "other"
```

#### 31. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L209-L214` → after: `L733-L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L733-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L733-L738) · [Before (L209-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/172.js#L209-L214)

```diff
-       setGcPressure(mm) {
-         this.gcPressure = {
-           highEpisode: mm,
-           shedEpisode: null,
-           nextAt: null
-         }
+       const xm = await mm.json().catch((() => null));
+       return "object" === typeof xm && null !== xm && Number.isFinite(xm.version) ? "ours" : "other"
+     }
+     const Jm = new class {
+       constructor(mm) {
+         this.deps = mm, this.autoRetriesLeft = 1, this.aliasFailedAt = null, this.directRttTimed = !1
```

#### 32. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L216-L219` → after: `L740-L741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L740-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L740-L741) · [Before (L216-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/172.js#L216-L219)

```diff
-       setCeiling(mm) {
-         this.ceilingBytes = mm, this.call((() => {
-           this.memory.setCeiling(mm)
-         }), void 0)
+       hostFor(mm) {
+         return (0, am.p)(mm) && this.holdsAlias() ? (0, am.h)(mm) : mm
```

#### 33. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L221-L223` → after: `L743-L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L743-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L743-L747) · [Before (L221-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/172.js#L221-L223)

```diff
-       ceilingMayRefuse(mm, Hm) {
-         var Um;
-         return qm(this.memory.memoryBytes(), mm, null !== (Um = this.ceilingBytes) && void 0 !== Um ? Um : Hm)
+       async afterJoinFailed(mm, xm) {
+         let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+         if (!this.deps.enabled) return null;
+         const Xm = um(mm);
+         return (0, am.n)(Xm) ? await this.afterAliasJoinFailed(Xm, xm, Qm) : void 0 !== xm.gameServerUnreachable && this.checksJoinsTo(Xm) && this.settle(await this.check(Xm)) ? "reroute" : null
```

#### 34. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L225` → after: `L749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L749) · [Before (L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/172.js#L225)

```diff
-       reserveAtJoin(mm) {
+       afterAttemptFailed(mm, xm) {
```

#### 35. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L227-L228` → after: `L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L751) · [Before (L227-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/172.js#L227-L228)

```diff
-           targetBytes: Hm,
-           leastBytes: Um
+           joinFailure: Qm
```

#### 36. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L230-L286` → after: `L753-L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L753-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L753-L770) · [Before (L230-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/172.js#L230-L286)

```diff
-         const dm = this.memory.memoryBytes(),
-           xm = dm + Um,
-           Am = Math.max(Hm + (this.ballastOn() ? Fm : 0), xm),
-           Dm = this.call((() => this.memory.reserveUpFront(Am) ? "target" : Am > xm && this.memory.reserveUpFront(xm) ? "least" : "none"), "none");
-         if (this.stopped) return !1;
-         if ("target" !== Dm) {
-           const mm = "least" === Dm ? `took ${xm} bytes instead` : "frames grow it in steps";
-           console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${Am} bytes was refused at ${dm} bytes; ${mm}`)
-         }
-         return this.joinReserveTaken = Dm, this.takePressure(), this.takeBallast(this.clock.now()), this.refreshStats(), "target" !== Dm && this.shedFor("joinReserve"), "none" !== Dm
-       }
-       afterFrame() {
-         if (this.stopped) return;
-         const mm = this.clock.now(),
-           Hm = null !== this.stepsHeldUntil && mm >= this.stepsHeldUntil;
-         if (Hm && (this.stepsHeldUntil = null), this.takePressure() && null === this.stepsHeldUntil && !this.stepsRefused && this.shedFor("allocation"), this.stopped) return;
- ... (41 more removed lines; see GitHub link above)
+         this.deps.enabled && void 0 !== Qm && "refused" !== Qm.at && (0, am.p)(um(mm)) && this.deps.report("game_server_route", `direct_join_failed:${Qm.at}`, Qm.code)
+       }
+       async afterEarlySilence(mm, xm) {
+         const Qm = um(mm),
+           Xm = this.stored();
+         if ((0, am.n)(Qm) && "cloudflare" === (null === Xm || void 0 === Xm ? void 0 : Xm.route) && Xm.until - this.deps.now() <= Fm && this.deps.storage.removeItem(Vm), !this.deps.enabled || !(0, am.p)(Qm)) return null;
+         const Om = (0, am.h)(Qm),
+           nm = this.probeHost(Om, 4e3);
+         if (await this.deps.silenceSwitchOff()) return null;
+         const {
+           answer: gm
+         } = await nm;
+         return "ours" !== gm ? "none" === gm ? "unanswered" : null : (this.deps.report("game_server_route", "early_silence", xm), Dm(mm, Om))
+       }
+       afterCarried(mm) {
+         this.deps.report("game_server_route", "early_silence_carried", mm), "cloudflare" !== this.heldRoute() && this.store({
+ ... (2 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L289-L291` → after: `L773-L774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L773-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L773-L774) · [Before (L289-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/172.js#L289-L291)

```diff
-       workerGone(mm) {
-         const Hm = this.workers.get(mm);
-         Hm && (Hm.gone = !0)
+       holdsAlias() {
+         return this.deps.enabled && "cloudflare" === this.heldRoute()
```

#### 38. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L293-L331` → after: `L776-L777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L776-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L776-L777) · [Before (L293-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/172.js#L293-L331)

```diff
-       details() {
-         var mm, Hm;
-         const Um = this.memory.memoryBytes(),
-           xm = {
-             wasmMemoryNow: `${(0,dm.h)(Um)} MiB`,
-             wasmMemoryMiB: String(Math.floor(Um / dm.e))
-           };
-         null !== this.joinReserveTaken && (xm.wasmMemoryJoinReserve = this.joinReserveTaken), this.sheds > 0 && (xm.wasmMemoryShed = `${this.sheds}, chunk cap ${this.shedCap}`);
-         const Am = this.main;
-         if (Am) {
-           xm.wasmMemoryMain = tm(Am);
-           const mm = Math.max(0, Am.peakLiveBytes - this.ballastPeakBytes),
-             Hm = 0 === this.peakStoredChunks ? "-" : (mm / this.peakStoredChunks / dm.b).toFixed(1);
-           xm.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${Hm} KiB`
-         }
-         for (const [dm, {
- ... (23 more removed lines; see GitHub link above)
+       aliasFailurePending() {
+         return null !== this.aliasFailedAt
```

#### 39. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L333-L340` → after: `L779-L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L779-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L779-L787) · [Before (L333-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/172.js#L333-L340)

```diff
-       workersMemoryBytes() {
-         let mm = 0;
-         for (const {
-             stats: Hm,
-             gone: Um
-           }
-           of this.workers.values()) mm += Um ? 0 : Hm.memoryBytes;
-         return mm
+       hasAutoRetry() {
+         return this.autoRetriesLeft > 0
+       }
+       takeAutoRetry() {
+         return !(this.autoRetriesLeft <= 0) && (this.autoRetriesLeft--, !0)
+       }
+       async waitToRetry(mm) {
+         const xm = 1e3 + 2e3 * this.deps.random();
+         return await this.deps.sleep(xm, mm).then((() => !0), (() => !1))
```

#### 40. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L342-L343` → after: `L789-L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L789-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L789-L790) · [Before (L342-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/172.js#L342-L343)

```diff
-       checkFootprint() {
-         null === this.footprint || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil || this.footprint.takeShed() && this.shedFor("footprint")
+       afterAutoRetryJoined(mm) {
+         this.deps.enabled && this.deps.report("game_server_route", "cf_retry_joined", mm)
```

#### 41. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L345-L351` → after: `L792-L798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L792-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L792-L798) · [Before (L345-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/172.js#L345-L351)

```diff
-       checkGcPressure(mm) {
-         const Hm = this.gcPressure;
-         if (null === Hm) return;
-         if (null !== Hm.nextAt || "undefined" !== typeof document && document.hidden || (Hm.nextAt = mm + 6e4), null === Hm.nextAt || mm < Hm.nextAt) return;
-         if (this.stopped || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil) return;
-         const Um = Hm.highEpisode();
-         null !== Um && Um !== Hm.shedEpisode && (Hm.shedEpisode = Um, Hm.nextAt = mm + 3e4, this.shedFor("gcPressure"))
+       afterAutoRetryFailed(mm) {
+         if (!this.deps.enabled) return;
+         if (null === mm) return void this.deps.report("game_server_route", "cf_retry_failed:matchmake", 0);
+         const {
+           joinFailure: xm
+         } = mm;
+         void 0 === xm ? this.deps.report("game_server_route", "cf_retry_failed:other", 0) : "refused" === xm.at ? this.deps.report("game_server_route", "cf_retry_failed:refused", xm.code) : this.deps.report("game_server_route", `cf_retry_failed:${xm.at}`, xm.code)
```

#### 42. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L353-L354` → after: `L800-L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L800-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L800-L803) · [Before (L353-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/172.js#L353-L354)

```diff
-       step() {
-         this.reserveStep(Lm, !0) || (null === this.shedding ? this.stopSteps("a step ahead was refused (the ceiling, or the browser)") : this.shedFor("step"))
+       afterMatchmade(mm) {
+         if (!this.deps.enabled || null === this.aliasFailedAt) return;
+         const xm = (0, am.n)(um(mm));
+         this.deps.report("game_server_route", xm ? "manual_retry_cf" : "manual_retry_direct", this.deps.now() - this.aliasFailedAt), this.aliasFailedAt = null
```

#### 43. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L356-L357` → after: `L805-L810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L805-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L805-L810) · [Before (L356-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/172.js#L356-L357)

```diff
-       reserveStep(mm, Hm) {
-         return this.pendingSince = null, this.call((() => this.memory.reserveAhead(mm)), Hm)
+       async checkStalledJoin(mm, xm, Qm) {
+         const am = um(mm);
+         if (!this.deps.enabled || !this.checksJoinsTo(am) || !await this.deps.seatLegs.whenSlow(xm)) return null;
+         const Xm = this.deps.seatLegs.answered,
+           Om = await this.check(am);
+         return Qm() ? this.settle(Om) ? "blocked" : "reported" : "blocked" !== Om.outcome || xm.aborted || this.deps.seatLegs.answered !== Xm ? null : (this.settle(Om), "blocked")
```

#### 44. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L359-L360` → after: `L812-L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L812-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L812-L813) · [Before (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/172.js#L359-L360)

```diff
-       ballastOn() {
-         return null !== this.shedding
+       afterAliasJoinLeft(mm) {
+         this.deps.enabled && this.deps.report("game_server_route", "cf_join_left", mm)
```

#### 45. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L362-L366` → after: `L815-L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L815-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L815-L829) · [Before (L362-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/172.js#L362-L366)

```diff
-       takeBallast(mm) {
-         if (!this.ballastOn() || null === this.joinReserveTaken) return null;
-         this.ballastCheckAt = mm + 1e3;
-         const Hm = this.call((() => this.memory.takeBallast()), 0);
-         return this.ballastPeakBytes = Math.max(this.ballastPeakBytes, Hm), Hm
+       afterJoined(mm) {
+         if (!this.deps.enabled) return;
+         this.aliasFailedAt = null;
+         const xm = um(mm),
+           Qm = (0, am.n)(xm);
+         if (!Qm && !(0, am.p)(xm)) return;
+         Qm && this.deps.report("game_server_route", "cf_join", 0);
+         const Xm = Qm || this.deps.random() < .01,
+           Om = this.deps.sampledPage && !this.directRttTimed;
+         if (!Xm && !Om) return;
+         this.directRttTimed = !0;
+         const nm = Qm ? (0, am.k)(xm) : xm;
+         this.deps.delay(2e4).then((async () => {
+           await this.reportRtt(nm, "direct", "direct_failed"), Xm && await this.reportRtt((0, am.h)(nm), "cf", "cf_failed")
+         }))
```

#### 46. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L368-L370` → after: `L831-L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L831-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L831-L840) · [Before (L368-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/172.js#L368-L370)

```diff
-       stepForBallast(mm) {
-         const Hm = this.reserveStep(hm, !1);
-         this.stopped || (Hm ? 0 !== this.takeBallast(mm) || this.stopped || this.shedFor("allocation") : this.shedFor("step"))
+       async afterAliasJoinFailed(mm, xm, Qm) {
+         var am;
+         let {
+           gameServerUnreachable: Xm,
+           joinFailure: Om
+         } = xm;
+         return void 0 === Om ? null : "refused" === Om.at ? (this.deps.report("game_server_route", "cf_join_refused", Om.code), null) : (this.deps.report("game_server_route", `cf_join_failed:${Om.at}`, Om.code), null !== Qm && this.deps.report("game_server_route", "cf_failed_sinc … [truncated]
+           route: "direct",
+           until: this.deps.now() + 36e5
+         }), null))
```

#### 47. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L372-L373` → after: `L842-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L842-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L842-L843) · [Before (L372-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/172.js#L372-L373)

```diff
-       takePressure() {
-         return this.ballastOn() && this.call((() => this.memory.takePressure()), !1)
+       checksJoinsTo(mm) {
+         return (0, am.p)(mm) && "direct" !== this.heldRoute()
```

#### 48. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L375-L376` → after: `L845-L853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L845-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L845-L853) · [Before (L375-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/172.js#L375-L376)

```diff
-       stopSteps(mm) {
-         this.stepsRefused = !0, console.warn(`[bloxd-wasm-client] wasm memory: ${mm}: frames grow on demand from here`)
+       settle(mm) {
+         let {
+           outcome: xm,
+           cfMs: Qm
+         } = mm;
+         return this.deps.report("game_server_route", xm, Qm), "blocked" === xm && (this.store({
+           route: "cloudflare",
+           until: this.deps.now() + 1728e5
+         }), !0)
```

#### 49. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L378` → after: `L855-L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L855-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L855-L860) · [Before (L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/172.js#L378)

```diff
-       shedFor(mm) {
+       async check(mm) {
+         const xm = this.probeHost((0, am.h)(mm));
+         if ("none" !== (await this.probeHost(mm)).answer) return {
+           outcome: "direct_reachable",
+           cfMs: 0
+         };
```

#### 50. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L380-L396` → after: `L862-L873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L862-L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L862-L873) · [Before (L380-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/172.js#L380-L396)

```diff
-           shedding: Hm
-         } = this;
-         if (null === Hm) return;
-         this.pendingSince = null;
-         const Um = this.call((() => Hm.shed(mm)), null);
-         if (this.stopped) return;
-         if (null === Um) return void(bm(mm) && this.stopSteps("nothing is left to shed"));
-         this.sheds++, this.shedCap = Um, this.stepsHeldUntil = this.clock.now() + 5e3, this.refreshStats();
-         const dm = "gcPressure" === mm ? ++this.gcSheds : this.sheds - this.gcSheds;
-         Hm.report(mm, dm, this.details())
-       }
-       call(mm, Hm) {
-         if (this.stopped) return Hm;
-         try {
-           return mm()
-         } catch (Um) {
- ... (1 more removed lines; see GitHub link above)
+           answer: Qm,
+           ms: Xm
+         } = await xm;
+         return "ours" !== Qm && "ipv6Refused" !== Qm ? {
+           outcome: "cf_unreachable",
+           cfMs: 0
+         } : "none" !== (await this.probeHost(mm)).answer ? {
+           outcome: "direct_reachable",
+           cfMs: Xm
+         } : {
+           outcome: "ipv6Refused" === Qm ? "blocked_ipv6" : "blocked",
+           cfMs: Xm
```

#### 51. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L402-L403` → after: `L1127-L1128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1127-L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L1127-L1128) · [Before (L402-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/172.js#L402-L403)

```diff
-       const Hm = (mm, Hm) => `${mm}/${(0,dm.h)(Hm)}`;
-       return `memory ${(0,dm.h)(mm.memoryBytes)} live ${(0,dm.h)(mm.liveBytes)} peak ${(0,dm.h)(mm.peakLiveBytes)} unused ${(0,dm.h)(mm.unusedBytes)} ceiling ${(0,dm.h)(mm.ceilingBytes)} MiB; grows upFront ${Hm(mm.grows.upFront,mm.grownBytes.upFront)} ahead ${Hm(mm.grows.ahead,mm … [truncated]
+       var xm, Qm;
+       return null !== (xm = null === (Qm = (0, am.j)(mm)) || void 0 === Qm ? void 0 : Qm.defaultListedVariation) && void 0 !== xm ? xm : mm
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/173.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/173.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e)

#### 1. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L4-L6` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/173.js#L4-L8) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/173.js#L4-L6)

```diff
-   43778: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       getShaderKitDownloads: () => Fm
+   10258: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => nm,
+       h: () => Xm,
+       i: () => Om
```

#### 2. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L8-L20` → after: `L10-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L10-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/173.js#L10-L13) · [Before (L8-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/173.js#L8-L20)

```diff
-     var dm = Um(10316);
-     const xm = "low high ultra".split(" ");
- 
-     function Am(mm, Hm) {
-       var Um, dm;
-       const xm = null !== (Um = null === (dm = /^\/\/ ?(.*)$/m.exec(Hm)) || void 0 === dm ? void 0 : dm[1]) && void 0 !== Um ? Um : "";
-       return {
-         name: mm,
-         fileName: mm,
-         detail: /^[^.]*\.?/.exec(xm)[0],
-         blob: () => new Blob([Hm], {
-           type: "text/plain"
-         })
+     var am = Qm(1123);
+     class Xm extends Error {
+       constructor(mm) {
+         super("The game server didn't answer in time"), this.leg = mm, this.name = "SeatRequestTimedOut"
```

#### 3. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L23-L26` → after: `L16-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L16-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/173.js#L16-L64) · [Before (L23-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/173.js#L23-L26)

```diff
- 
-     function Dm(mm) {
-       const Hm = xm.indexOf(mm.fileName.replace(/^preset_|\.zip$/g, ""));
-       return -1 === Hm ? xm.length : Hm
+     const Om = new class {
+       constructor() {
+         this.count = 0, this.answers = 0, this.waiting = new Set
+       }
+       get answered() {
+         return this.answers
+       }
+       answer() {
+         this.answers++
+       }
+       add() {
+         this.count++;
+         for (const mm of this.waiting) mm()
+       }
+       remove() {
+         this.count--
+ ... (33 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L29-L30` → after: `L88-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L88-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/173.js#L88-L89) · [Before (L29-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/173.js#L29-L30)

```diff
-     function Bm(mm, Hm) {
-       return mm.name.localeCompare(Hm.name)
+     function cm(mm) {
+       return Math.floor(Xm * mm / Om)
```

#### 5. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L34-L72` → after: `L93-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L93-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/173.js#L93-L97) · [Before (L34-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/173.js#L34-L72)

```diff
-       const Hm = new Map,
-         Um = [];
-       for (const [dm, Dm] of mm) {
-         var xm;
-         const mm = dm.indexOf("/");
-         if (-1 === mm) {
-           dm.endsWith(".wgsl") && Um.push(Am(dm, Dm));
-           continue
-         }
-         const Bm = dm.slice(0, mm),
-           Pm = null !== (xm = Hm.get(Bm)) && void 0 !== xm ? xm : new Map;
-         Pm.set(dm.slice(mm + 1), Dm), Hm.set(Bm, Pm)
-       }
-       const Pm = [...Hm].map((mm => {
-           let [Hm, Um] = mm;
-           return function(mm, Hm) {
- ... (23 more removed lines; see GitHub link above)
+       const xm = ym(mm);
+       let Qm = am.g.maxChunkHorizAddDistance,
+         Xm = am.g.maxChunkVertAddDistance;
+       if (em(Qm + 1, Xm + 1) <= xm) return null;
+       for (; em(Qm + 1, Xm + 1) > xm && (Qm > 0 || Xm > 0);) Qm > Xm ? Qm-- : Xm--;
```

#### 6. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L74-L76` → after: `L99-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/173.js#L99-L100) · [Before (L74-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/173.js#L74-L76)

```diff
-         packs: Pm.filter((mm => !Lm(mm))).sort(((mm, Hm) => Fm(Hm) - Fm(mm) || Bm(mm, Hm))),
-         presets: Pm.filter(Lm).sort(((mm, Hm) => Dm(mm) - Dm(Hm) || Bm(mm, Hm))),
-         apiFiles: Um
+         horizontal: Qm,
+         vertical: Xm
```

#### 7. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L81-L82` → after: `L104-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L104-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/173.js#L104-L120) · [Before (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/173.js#L81-L82)

```diff
-     function Fm() {
-       return Pm(new Map(Lm.keys().filter((mm => mm.startsWith("./"))).sort().map((mm => [mm.slice(2), Lm(mm)]))))
+     function ym(mm) {
+       return mm - Math.floor(mm / 6)
+     }
+ 
+     function em(mm, xm) {
+       const Qm = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && xm >= 2 && mm >= 2.5,
+         am = Math.max(mm, xm);
+       let Xm = 0;
+       for (let Om = -am; Om <= am; Om++)
+         for (let nm = -am; nm <= am; nm++)
+           for (let gm = -am; gm <= am; gm++) Fm(mm, xm, Om, Qm && 1 === Math.abs(nm) ? 0 : nm, gm) && Xm++;
+       return Xm
+     }
+ 
+     function Fm(mm, xm, Qm, am, Xm) {
+       const Om = Qm * Qm + Xm * Xm;
+ ... (1 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L85` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/173.js#L123) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/173.js#L85)

```diff
-   10316: (mm, Hm, Um) => {
+   42221: (mm, xm, Qm) => {
```

#### 9. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L87` → after: `L125-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L125-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/173.js#L125-L129) · [Before (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/173.js#L87)

```diff
-       d: () => Am
+       b: () => Tm,
+       e: () => Zm,
+       g: () => tm,
+       j: () => om,
+       l: () => Fm
```

#### 10. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L89-L95` → after: `L131-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L131-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/173.js#L131-L139) · [Before (L89-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/173.js#L89-L95)

```diff
-     const dm = Array.from({
-       length: 256
-     }, ((mm, Hm) => {
-       let Um = Hm;
-       for (let dm = 0; dm < 8; dm++) Um = 1 & Um ? 3988292384 ^ Um >>> 1 : Um >>> 1;
-       return Um >>> 0
-     }));
+     var am = Qm(41929),
+       Xm = Qm(42212);
+     const Om = 64 * am.d,
+       nm = 40 * am.h,
+       gm = 36 * am.h,
+       Ym = 20 * am.h,
+       cm = 2 * am.h,
+       Km = 5 * am.h,
+       ym = 3 * am.h;
```

#### 11. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L98-L100` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/173.js#L142) · [Before (L98-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/173.js#L98-L100)

```diff
-       let Hm = 4294967295;
-       for (const Um of mm) Hm = dm[255 & (Hm ^ Um)] ^ Hm >>> 8;
-       return (4294967295 ^ Hm) >>> 0
+       return "footprint" !== mm && "gcPressure" !== mm
```

#### 12. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L104-L129` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/173.js#L146) · [Before (L104-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/173.js#L104-L129)

```diff
-       let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Date;
-       const Um = new TextEncoder,
-         dm = {
-           time: (Am = Hm).getHours() << 11 | Am.getMinutes() << 5 | Math.floor(Am.getSeconds() / 2),
-           date: Math.max(1980, Am.getFullYear()) - 1980 << 9 | Am.getMonth() + 1 << 5 | Am.getDate()
-         };
-       var Am;
-       const Dm = [],
-         Bm = [];
-       let Pm = 0;
-       for (const am of mm) {
-         const mm = Um.encode(am.name),
-           Hm = Um.encode(am.text),
-           Am = xm(Hm),
-           Lm = new DataView(new ArrayBuffer(30));
-         Lm.setUint32(0, 67324752, !0), Lm.setUint16(4, 20, !0), Lm.setUint16(6, 2048, !0), Lm.setUint16(8, 0, !0), Lm.setUint16(10, dm.time, !0), Lm.setUint16(12, dm.date, !0), Lm.setUint32(14, Am, !0), Lm.setUint32(18, Hm.length, !0), Lm.setUint32(22, Hm.length, !0), Lm.setUint1 … [truncated]
- ... (10 more removed lines; see GitHub link above)
+       return em(mm) ? "wasm memory was refused" : "gcPressure" === mm ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
```

#### 13. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L131-L181` → after: `L148-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L148-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/173.js#L148-L152) · [Before (L131-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/173.js#L131-L181)

```diff
-   },
-   43786: (mm, Hm, Um) => {
-     var dm = {
-       "./bloxd-api.wgsl": 8499,
-       "./clouds/clouds.wgsl": 43788,
-       "./clouds/pack.json": 43797,
-       "./clouds/pack.wgsl": 43806,
-       "./crack/pack.json": 43814,
-       "./crack/pack.wgsl": 43821,
-       "./default/pack.json": 43829,
-       "./default/pack.wgsl": 8515,
-       "./dissolve/pack.json": 43835,
-       "./dissolve/pack.wgsl": 43840,
-       "./invert/pack.json": 43843,
-       "./invert/pack.wgsl": 43846,
-       "./preset_high/clouds.wgsl": 43854,
- ... (35 more removed lines; see GitHub link above)
+     const bm = 2 * am.h,
+       Vm = 4 * am.h,
+       Dm = 35 * am.h + bm + Vm,
+       um = 6.5 * am.h,
+       Pm = 132.5 * am.d;
```

#### 14. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L184-L185` → after: `L155-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/173.js#L155-L156) · [Before (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/173.js#L184-L185)

```diff
-       var Hm = Am(mm);
-       return Um(Hm)
+       const xm = um + (0, Xm.m)(mm) + mm * Pm;
+       return Math.ceil((2 * Dm + xm) / Om) * Om
```

#### 15. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L189-L191` → after: `L169-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L169-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/173.js#L169-L397) · [Before (L189-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/173.js#L189-L191)

```diff
-       if (!Um.o(dm, mm)) {
-         var Hm = new Error("Cannot find module '" + mm + "'");
-         throw Hm.code = "MODULE_NOT_FOUND", Hm
+       return mm >= Xm.e ? Jm : Am
+     }
+     const km = 2 * Om;
+ 
+     function om(mm, xm, Qm) {
+       return mm + xm + km > Qm
+     }
+     const Sm = {
+       now: () => performance.now(),
+       requestIdle: "function" === typeof requestIdleCallback ? mm => {
+         requestIdleCallback(mm)
+       } : null
+     };
+     class Tm {
+       constructor(mm, xm, Qm) {
+         let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Sm;
+ ... (213 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L195-L329` → after: `L400-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L400-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/173.js#L400-L404) · [Before (L195-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/173.js#L195-L329)

```diff
-     xm.keys = function() {
-       return Object.keys(dm)
-     }, xm.resolve = Am, mm.exports = xm, xm.id = 43786
-   },
-   43788: mm => {
-     mm.exports = "// The clouds pack.wgsl's switches choose between: a flat layer, two layers,\n// or two joined by their sides into blocks, with smooth edges or not.\n\n// Where the sky's walks skip clear sky (skipShare), the cloud texture holds\n// each texel's density less CLO … [truncated]
-   },
-   43797: mm => {
-     mm.exports = '{ "apiVersion": 5, "name": "Clouds", "author": "Bloxd" }\n'
-   },
-   43806: mm => {
-     mm.exports = "// Clouds drift across the sky, and water can reflect them. The switches\n// choose how they look; clouds.wgsl draws them.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n#define SKY_CLOUDS                        // Clouds in the s … [truncated]
-   },
-   43814: mm => {
-     mm.exports = '{ "apiVersion": 5, "name": "Crack", "author": "Bloxd" }\n'
-   },
- ... (119 more removed lines; see GitHub link above)
+ 
+     function rm(mm) {
+       const xm = (mm, xm) => `${mm}/${(0,am.l)(xm)}`;
+       return `memory ${(0,am.l)(mm.memoryBytes)} live ${(0,am.l)(mm.liveBytes)} peak ${(0,am.l)(mm.peakLiveBytes)} unused ${(0,am.l)(mm.unusedBytes)} ceiling ${(0,am.l)(mm.ceilingBytes)} MiB; grows upFront ${xm(mm.grows.upFront,mm.grownBytes.upFront)} ahead ${xm(mm.grows.ahead,mm … [truncated]
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/174.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/174.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045)

#### 1. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L4-L64` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/174.js#L4-L6) · [Before (L4-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/174.js#L4-L64)

```diff
-   43124: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       e: () => Pm,
-       f: () => Rm,
-       h: () => Fm,
-       j: () => Bm,
-       l: () => hm,
-       p: () => km,
-       r: () => Dm,
-       v: () => am
-     });
-     var dm = Um(7555);
-     let xm = !1;
-     const Am = new Set;
- 
-     function Dm(mm) {
- ... (45 more removed lines; see GitHub link above)
+   43437: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       getShaderKitDownloads: () => Km
```

#### 2. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L66-L82` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/174.js#L8-L9) · [Before (L66-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/174.js#L66-L82)

```diff
-     var dm = Um(2678);
-     const xm = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
-       Am = mm => "string" === typeof mm.icon && "" !== mm.icon && "string" === typeof mm.keycode && xm.test(mm.keycode),
-       Dm = mm => "Space" === mm ? "_" : dm.e[mm]
-   },
-   43050: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => Am,
-       f: () => Dm,
-       g: () => Bm
-     });
-     let dm = !1;
-     const xm = [];
- 
-     function Am() {
-       return dm
- ... (1 more removed lines; see GitHub link above)
+     var am = Qm(10268);
+     const Xm = "low high ultra".split(" ");
```

#### 3. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L84-L130` → after: `L11-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L11-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/174.js#L11-L19) · [Before (L84-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/174.js#L84-L130)

```diff
-     function Dm(mm) {
-       if (dm === mm) return !1;
-       dm = mm;
-       for (const Hm of xm) Hm();
-       return !0
-     }
- 
-     function Bm(mm) {
-       xm.push(mm)
-     }
-   },
-   43638: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => dm
-     });
-     class dm {
- ... (31 more removed lines; see GitHub link above)
+     function Om(mm, xm) {
+       var Qm, am;
+       const Xm = null !== (Qm = null === (am = /^\/\/ ?(.*)$/m.exec(xm)) || void 0 === am ? void 0 : am[1]) && void 0 !== Qm ? Qm : "";
+       return {
+         name: mm,
+         fileName: mm,
+         detail: /^[^.]*\.?/.exec(Xm)[0],
+         blob: () => new Blob([xm], {
+           type: "text/plain"
```

#### 4. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L142` → after: `L25-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/174.js#L25-L26) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/174.js#L142)

```diff
-       return mm < 15 ? "<15" : mm < 30 ? "15-30" : mm < 50 ? "30-50" : "50+"
+       const xm = Xm.indexOf(mm.fileName.replace(/^preset_|\.zip$/g, ""));
+       return -1 === xm ? Xm.length : xm
```

#### 5. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L145-L146` → after: `L29-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L29-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/174.js#L29-L30) · [Before (L145-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/174.js#L145-L146)

```diff
-     function Am(mm) {
-       return Math.round(10 * mm) / 10
+     function gm(mm, xm) {
+       return mm.name.localeCompare(xm.name)
```

#### 6. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L156-L164` → after: `L34-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/174.js#L34-L36) · [Before (L156-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/174.js#L156-L164)

```diff
-       if ("error" === mm.type) {
-         const {
-           error: Hm,
-           filename: Um
-         } = mm;
-         return Hm instanceof Error && (Um.startsWith(window.location.origin) || Um.startsWith("wasm://"))
-       }
-       const Hm = mm.reason;
-       if (Hm instanceof Error) {
+       const xm = new Map,
+         Qm = [];
+       for (const [am, nm] of mm) {
```

#### 7. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L166-L313` → after: `L38-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L38-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/174.js#L38-L41) · [Before (L166-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/174.js#L166-L313)

```diff
-         const mm = `${Hm.name}: ${Hm.message}`;
-         return !(0, dm.s)(null !== (Um = Hm.stack) && void 0 !== Um ? Um : "") && !(0, dm.l)(mm) && !(0, dm.o)(mm)
-       }
-       return "string" === typeof Hm && !(0, dm.l)(Hm)
-     }
-   },
-   43619: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       d: () => Cm
-     });
-     var dm = Um(14),
-       xm = Um(2727),
-       Am = Um(43050),
-       Dm = Um(17),
-       Bm = Um(2179),
-       Pm = Um(43625),
- ... (132 more removed lines; see GitHub link above)
+         const mm = am.indexOf("/");
+         if (-1 === mm) {
+           am.endsWith(".wgsl") && Qm.push(Om(am, nm));
+           continue
```

#### 8. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L315-L370` → after: `L43-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L43-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/174.js#L43-L67) · [Before (L315-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/174.js#L315-L370)

```diff
-         for (const [dm, xm] of Km) {
-           const mm = (0, Im.d)(xm);
-           0 !== (this.gameButtons & dm) && 0 === this.held[mm] && this.press(mm, this.mouseShortcut, Um)
-         }
-         this.updateActionBits(Um)
-       }
-       releaseAll() {
-         this.pointersDown.clear();
-         const mm = this.source.now();
-         let Hm = !1;
-         for (let Um = 0; this.heldCount > 0 && Um < this.held.length; Um++) Hm = this.release(Um, mm) || Hm;
-         this.mouseButtons = 0, this.gameButtons = 0, Hm && this.updateActionBits(mm)
-       }
-       press(mm, Hm, Um) {
-         const dm = this.source.isInPlay(),
-           xm = dm ? this.getKeyTable() : null,
- ... (40 more removed lines; see GitHub link above)
+         const gm = am.slice(0, mm),
+           Ym = null !== (Xm = xm.get(gm)) && void 0 !== Xm ? Xm : new Map;
+         Ym.set(am.slice(mm + 1), nm), xm.set(gm, Ym)
+       }
+       const Ym = [...xm].map((mm => {
+           let [xm, Qm] = mm;
+           return function(mm, xm) {
+             var Qm;
+             const Xm = xm.get("pack.json");
+             return {
+               name: Xm && null !== (Qm = JSON.parse(Xm).name) && void 0 !== Qm ? Qm : mm,
+               fileName: `${mm}.zip`,
+               detail: [...xm.keys()].join(", "),
+               blob: () => {
+                 const Qm = (0, am.c)([...xm].map((xm => {
+                   let [Qm, am] = xm;
+ ... (9 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L372-L383` → after: `L69-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L69-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/174.js#L69-L76) · [Before (L372-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/174.js#L372-L383)

```diff
-           }
-           return {
-             bound: Um,
-             actionBits: dm
-           }
-         }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
-       }
-       updateTyping(mm) {
-         this.typingTarget = mm, this.setTyping(this.source.isTyping(mm))
-       }
-       setTyping(mm) {
-         mm && !this.typing ? (this.typing = !0, this.releaseAll()) : !mm && this.typing && this.playStateChanged(), this.typing = mm
+           }(xm, Qm)
+         })),
+         cm = mm => /^preset_/.test(mm.fileName),
+         Km = mm => Number(/^default\.zip$/.test(mm.fileName));
+       return {
+         packs: Ym.filter((mm => !cm(mm))).sort(((mm, xm) => Km(xm) - Km(mm) || gm(mm, xm))),
+         presets: Ym.filter(cm).sort(((mm, xm) => nm(mm) - nm(xm) || gm(mm, xm))),
+         apiFiles: Qm
```

#### 10. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L412-L429` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/174.js#L82) · [Before (L412-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/174.js#L412-L429)

```diff
-       return null === jm && "0" !== String(Rm.f.getItem(Xm)) && (jm = new Qm({
-         isInPlay: () => "inGame" === dm.d.get("gameState") && !(0, Bm.o)() && !(0, Am.c)() && !(0, am.e)(),
-         isTyping: Lm.f,
-         getBindings: () => ({
-           ...km.A,
-           customButtons: Zm(),
-           pageKeys: (0, Pm.f)()
-         }),
-         ignoredActions: tm,
-         onBindingsChanged: mm => {
-           Dm.l.subscribe("customBindingsChanged", mm), xm.c.subscribe("customButtons", mm), xm.c.subscribeReset(mm), (0, Pm.h)(mm)
-         },
-         onPlayStateChanged: mm => {
-           (0, Lm.j)(mm), (0, Am.g)(mm), (0, Bm.C)(mm), Dm.l.subscribe("appManagerUpdated|gameState", mm)
-         },
-         isOnGame: mm => mm instanceof Element && (0, hm.q)(mm) && !(0, bm.k)(mm),
- ... (2 more removed lines; see GitHub link above)
+       return Ym(new Map(cm.keys().filter((mm => mm.startsWith("./"))).sort().map((mm => [mm.slice(2), cm(mm)]))))
```

#### 11. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L432` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/174.js#L85) · [Before (L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/174.js#L432)

```diff
-   43625: (mm, Hm, Um) => {
+   10268: (mm, xm, Qm) => {
```

#### 12. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L434-L436` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/174.js#L87) · [Before (L434-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/174.js#L434-L436)

```diff
-       d: () => Dm,
-       f: () => Bm,
-       h: () => Pm
+       c: () => Om
```

#### 13. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L438-L443` → after: `L89-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L89-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/174.js#L89-L95) · [Before (L438-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/174.js#L438-L443)

```diff
-     const dm = new Map,
-       xm = [];
- 
-     function Am() {
-       for (const mm of xm) mm()
-     }
+     const am = Array.from({
+       length: 256
+     }, ((mm, xm) => {
+       let Qm = xm;
+       for (let am = 0; am < 8; am++) Qm = 1 & Qm ? 3988292384 ^ Qm >>> 1 : Qm >>> 1;
+       return Qm >>> 0
+     }));
```

#### 14. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L446-L454` → after: `L98-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L98-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/174.js#L98-L100) · [Before (L446-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/174.js#L446-L454)

```diff
-       var Hm;
-       return dm.set(mm, (null !== (Hm = dm.get(mm)) && void 0 !== Hm ? Hm : 0) + 1), Am(), () => {
-         const Hm = dm.get(mm) - 1;
-         0 === Hm ? dm.delete(mm) : dm.set(mm, Hm), Am()
-       }
-     }
- 
-     function Bm() {
-       return [...dm.keys()]
+       let xm = 4294967295;
+       for (const Qm of mm) xm = am[255 & (xm ^ Qm)] ^ xm >>> 8;
+       return (4294967295 ^ xm) >>> 0
```

#### 15. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L458` → after: `L104-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L104-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/174.js#L104-L129) · [Before (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/174.js#L458)

```diff
-       xm.push(mm)
+       let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Date;
+       const Qm = new TextEncoder,
+         am = {
+           time: (Om = xm).getHours() << 11 | Om.getMinutes() << 5 | Math.floor(Om.getSeconds() / 2),
+           date: Math.max(1980, Om.getFullYear()) - 1980 << 9 | Om.getMonth() + 1 << 5 | Om.getDate()
+         };
+       var Om;
+       const nm = [],
+         gm = [];
+       let Ym = 0;
+       for (const Fm of mm) {
+         const mm = Qm.encode(Fm.name),
+           xm = Qm.encode(Fm.text),
+           Om = Xm(xm),
+           cm = new DataView(new ArrayBuffer(30));
+         cm.setUint32(0, 67324752, !0), cm.setUint16(4, 20, !0), cm.setUint16(6, 2048, !0), cm.setUint16(8, 0, !0), cm.setUint16(10, am.time, !0), cm.setUint16(12, am.date, !0), cm.setUint32(14, Om, !0), cm.setUint32(18, xm.length, !0), cm.setUint32(22, xm.length, !0), cm.setUint1 … [truncated]
+ ... (10 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L461-L476` → after: `L132-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L132-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/174.js#L132-L180) · [Before (L461-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/174.js#L461-L476)

```diff
-   43633: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       e: () => Rm,
-       g: () => lm,
-       i: () => Im,
-       j: () => Fm,
-       m: () => km,
-       p: () => bm,
-       r: () => Lm,
-       s: () => am,
-       t: () => hm
-     });
-     var dm = Um(42335);
-     const xm = {
-       memoryBytes: () => 0,
-       busy: () => !1
+   43444: (mm, xm, Qm) => {
+     var am = {
+       "./bloxd-api.wgsl": 8479,
+       "./clouds/clouds.wgsl": 43448,
+       "./clouds/pack.json": 43456,
+       "./clouds/pack.wgsl": 43463,
+       "./crack/pack.json": 43465,
+       "./crack/pack.wgsl": 43474,
+       "./default/pack.json": 43481,
+       "./default/pack.wgsl": 8485,
+       "./dissolve/pack.json": 43488,
+       "./dissolve/pack.wgsl": 43495,
+       "./invert/pack.json": 43499,
+       "./invert/pack.wgsl": 43501,
+       "./preset_high/clouds.wgsl": 43507,
+       "./preset_high/common.wgsl": 43514,
+ ... (33 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L484-L488` → after: `L184-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/174.js#L184-L185) · [Before (L484-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/174.js#L484-L488)

```diff
-       Am = mm
-     }
- 
-     function Fm() {
-       return Am
+       var xm = Om(mm);
+       return Qm(xm)
```

#### 18. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L492-L516` → after: `L189-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L189-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/174.js#L189-L191) · [Before (L492-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/174.js#L492-L516)

```diff
-       Dm = mm, Pm = null === mm ? xm : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xm
-     }
- 
-     function bm() {
-       return Dm
-     }
- 
-     function am(mm) {
-       Bm = mm
-     }
- 
-     function km() {
-       return Bm
-     }
- 
-     function Rm() {
- ... (9 more removed lines; see GitHub link above)
+       if (!Qm.o(am, mm)) {
+         var xm = new Error("Cannot find module '" + mm + "'");
+         throw xm.code = "MODULE_NOT_FOUND", xm
```

#### 19. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L519-L523` → after: `L195-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L195-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/174.js#L195-L197) · [Before (L519-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/174.js#L519-L523)

```diff
- 
-     function Im() {
-       var mm, Hm;
-       return lm(null !== (mm = null === (Hm = Dm) || void 0 === Hm ? void 0 : Hm.recorder.current) && void 0 !== mm ? mm : null, Pm.busy(), Pm.memoryBytes())
-     }
+     Xm.keys = function() {
+       return Object.keys(am)
+     }, Xm.resolve = Om, mm.exports = Xm, Xm.id = 43444
```

#### 20. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L525-L536` → after: `L199-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L199-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/174.js#L199-L200) · [Before (L525-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/174.js#L525-L536)

```diff
-   42335: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => dm,
-       e: () => xm,
-       h: () => Am
-     });
-     const dm = 1024,
-       xm = 1024 * dm;
- 
-     function Am(mm) {
-       return (mm / xm).toFixed(1)
-     }
+   43448: mm => {
+     mm.exports = "// The clouds pack.wgsl's switches choose between: a flat layer, two layers,\n// or two joined by their sides into blocks, with smooth edges or not.\n\n// Where the sky's walks skip clear sky (skipShare), the cloud texture holds\n// each texel's density less CLO … [truncated]
```

#### 21. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L538-L558` → after: `L202-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/174.js#L202-L203) · [Before (L538-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/174.js#L538-L558)

```diff
-   10343: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => dm,
-       e: () => Am,
-       g: () => xm,
-       j: () => Dm,
-       n: () => Pm,
-       p: () => Bm
-     });
-     const dm = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
-       xm = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
-       Am = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
-       Dm = 3;
- 
-     function Bm(mm) {
-       return void 0 === mm ? -1 : xm.indexOf(mm)
- ... (5 more removed lines; see GitHub link above)
+   43456: mm => {
+     mm.exports = '{ "apiVersion": 5, "name": "Clouds", "author": "Bloxd" }\n'
```

#### 22. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L560-L589` → after: `L205-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L205-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/174.js#L205-L329) · [Before (L560-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/174.js#L560-L589)

```diff
-   10353: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => dm,
-       d: () => Am,
-       e: () => Bm,
-       g: () => Lm
-     });
-     const dm = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((mm => `Key${mm}`)), ...Array.from({
-         length: 10
-       }, ((mm, Hm) => `Digit${Hm}`)), ...Array.from({
-         length: 12
-       }, ((mm, Hm) => `F${Hm+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown … [truncated]
-         length: 10
-       }, ((mm, Hm) => `Numpad${Hm}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
-       xm = new Map(dm.map(((mm, Hm) => [mm, Hm])));
- 
- ... (14 more removed lines; see GitHub link above)
+   43463: mm => {
+     mm.exports = "// Clouds drift across the sky, and water can reflect them. The switches\n// choose how they look; clouds.wgsl draws them.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n#define SKY_CLOUDS                        // Clouds in the s … [truncated]
+   },
+   43465: mm => {
+     mm.exports = '{ "apiVersion": 5, "name": "Crack", "author": "Bloxd" }\n'
+   },
+   43474: mm => {
+     mm.exports = "// Blocks randomly crack along edges in textures, mostly near the camera.\n\nconst MIN_DARKEN = 0.2;     // The least a block's cracks darken; 0 is none.\nconst MAX_DARKEN = 0.8;     // The most a block's cracks darken; 1 is black.\nconst MIN_THRESHOLD = 0.01; / … [truncated]
+   },
+   43481: mm => {
+     mm.exports = '{ "apiVersion": 5, "name": "Default", "author": "Bloxd" }\n'
+   },
+   43488: mm => {
+     mm.exports = '{ "apiVersion": 5, "name": "Dissolve", "author": "Bloxd" }\n'
+   },
+   43495: mm => {
+ ... (109 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/175.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/175.js` (39 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9)

#### 1. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L4-L6` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L4-L13) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/175.js#L4-L6)

```diff
-   44643: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       default: () => sH
+   42728: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => Ym,
+       d: () => Vm,
+       g: () => Km,
+       i: () => gm,
+       m: () => ym,
+       n: () => bm,
+       p: () => nm,
+       t: () => Fm
```

#### 2. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L8-L59` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L15-L17) · [Before (L8-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/175.js#L8-L59)

```diff
-     Um(8670), Um(10367), Um(10376);
-     var dm = Um(50),
-       xm = Um(1471),
-       Am = Um(8595),
-       Dm = Um(1844),
-       Bm = Um(1957),
-       Pm = Um(1997),
-       Lm = Um(1946),
-       Fm = Um(2028),
-       hm = Um(10395),
-       bm = Um(10400),
-       am = Um(7965),
-       km = Um(10429),
-       Rm = Um(1544),
-       lm = Um(1820),
-       Im = Um(1376),
- ... (36 more removed lines; see GitHub link above)
+     var am = Qm(1557);
+     let Xm = !1;
+     const Om = new Set;
```

#### 3. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L62-L77` → after: `L20-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L20-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L20-L23) · [Before (L62-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/175.js#L62-L77)

```diff
-       let {
-         names: Hm,
-         assets: Um,
-         picked: dm,
-         onPick: xm
-       } = mm;
-       const Am = (0, qm.e)();
-       return (0, tm.jsx)("div", {
-         className: "CreatorProductIconGrid",
-         children: (Am ? Hm : Hm.slice(0, jm)).map((mm => (0, tm.jsx)(Zm, {
-           name: mm,
-           assets: Um,
-           picked: mm === dm,
-           onPick: xm
-         }, mm)))
-       })
+       if (mm !== Xm) {
+         Xm = mm;
+         for (const mm of Om) mm()
+       }
```

#### 4. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L81-L128` → after: `L27-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L27-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L27-L29) · [Before (L81-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/175.js#L81-L128)

```diff
-       let {
-         picked: Hm,
-         assets: Um,
-         onPick: Am
-       } = mm;
-       const {
-         t: Dm
-       } = (0, xm.I)(), [Bm, Pm] = (0, dm.useState)((() => (0, Mm.m)(Hm) ? "symbols" : "items")), [Lm, Fm] = (0, dm.useState)(""), hm = (0, Xm.l)(Lm), bm = "" !== hm, {
-         shown: am,
-         total: km
-       } = (0, dm.useMemo)((() => (0, Xm.d)(Bm, hm)), [Bm, hm]), Rm = (0, dm.useMemo)((() => [{
-         value: "items",
-         label: Dm("creatorMonetise:iconKind_items")
-       }, {
-         value: "symbols",
-         label: Dm("creatorMonetise:iconKind_symbols")
- ... (32 more removed lines; see GitHub link above)
+       return Om.add(mm), () => {
+         Om.delete(mm)
+       }
```

#### 5. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L137-L166` → after: `L32-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L32-L33) · [Before (L137-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/175.js#L137-L166)

```diff
-     function Sm(mm) {
-       let {
-         code: Hm
-       } = mm;
-       const {
-         t: Um
-       } = (0, xm.I)(), [Am, Bm] = (0, em.k)(), Pm = (0, dm.useRef)(null), Lm = Um(Am ? "general:copied" : "general:copy");
-       return (0, tm.jsxs)("div", {
-         className: "CodeSnippet",
-         children: [(0, tm.jsx)("pre", {
-           ref: Pm,
-           className: "CodeSnippetText",
-           children: Hm
-         }), (0, tm.jsx)("button", {
-           type: "button",
-           className: pm()("CodeSnippetCopy", {
- ... (14 more removed lines; see GitHub link above)
+     function Ym() {
+       return Xm
```

#### 6. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L168-L180` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L35) · [Before (L168-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/175.js#L168-L180)

```diff
-     var rm = Um(10369);
-     const gm = {
-       product: {
-         promptMethod: "api.promptProductPurchase",
-         callback: "onPlayerProductPurchased = (playerId, productId, promptId, isTest) => {",
-         idParam: "productId"
-       },
-       membership: {
-         promptMethod: "api.promptMembershipPurchase",
-         callback: "onPlayerMembershipChanged = (playerId, membershipId, isActive, isTest) => {",
-         idParam: "membershipId"
-       }
-     };
+     const cm = new Set;
```

#### 7. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L182-L189` → after: `L37-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L37-L38) · [Before (L182-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/175.js#L182-L189)

```diff
-     function ym(mm, Hm, Um) {
-       const dm = JSON.stringify(Hm),
-         {
-           promptMethod: xm,
-           callback: Am,
-           idParam: Dm
-         } = gm[mm];
-       return [`// ${Um.prompt}`, `// ${xm}(playerId, ${dm})`, "", Am, `\tif (${Dm} === ${dm}) {`, `\t\t// ${Um.grant}`, "\t}", "}"].join("\n")
+     function Km() {
+       for (const mm of cm) mm()
```

#### 8. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L193-L218` → after: `L42-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L42-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L42-L44) · [Before (L193-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/175.js#L193-L218)

```diff
-       let {
-         kind: Hm,
-         sku: Um
-       } = mm;
-       const {
-         t: dm
-       } = (0, xm.I)();
-       return (0, tm.jsxs)(tm.Fragment, {
-         children: [(0, tm.jsx)(Sm, {
-           code: ym(Hm, Um, {
-             prompt: dm(`creatorMonetise:codePrompt_${Hm}`),
-             grant: dm(`creatorMonetise:codeGrant_${Hm}`)
-           })
-         }), (0, tm.jsxs)("a", {
-           className: "StudioMonetiseLink StudioMonetiseArrowLink",
-           href: rm.j,
- ... (10 more removed lines; see GitHub link above)
+       return cm.add(mm), () => {
+         cm.delete(mm)
+       }
```

#### 9. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L220-L221` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L46) · [Before (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/175.js#L220-L221)

```diff
-     var Vm = Um(10682),
-       Wm = Um(10639);
+     let em = null;
```

#### 10. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L224-L356` → after: `L49-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L49-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L49-L88) · [Before (L224-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/175.js#L224-L356)

```diff
-       let {
-         kind: Hm,
-         product: Um,
-         statusAction: Am,
-         form: Bm,
-         assets: Pm,
-         skuFollowsName: Fm,
-         iconFollowsName: hm,
-         showCode: bm,
-         problemOf: am,
-         update: Rm,
-         showProblem: lm,
-         onSkuTyped: Im,
-         onPickIcon: Nm
-       } = mm;
-       const {
- ... (117 more removed lines; see GitHub link above)
+       em = mm
+     }
+ 
+     function bm() {
+       null !== em ? em() : console.warn("Chat button tapped with no chat box mounted")
+     }
+ 
+     function Vm() {
+       let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
+       return Xm || (0, am.g)(mm)
+     }
+   },
+   13519: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => nm,
+       f: () => Om
+ ... (24 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L360-L390` → after: `L92-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L92-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L92-L130) · [Before (L360-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/175.js#L360-L390)

```diff
-       let {
-         kind: Hm,
-         price: Um,
-         locked: dm,
-         problem: Am,
-         onChange: Dm,
-         onBlur: Bm
-       } = mm;
-       const {
-         t: Pm
-       } = (0, xm.I)();
-       return (0, tm.jsx)(zm.c, {
-         label: Pm(`creatorMonetise:priceLabel_${Hm}`),
-         caption: Pm(dm ? "creatorMonetise:membershipPriceLocked" : `creatorMonetise:priceHint_${Hm}`, om.h),
-         problem: Am,
-         children: (0, tm.jsxs)("div", {
- ... (15 more removed lines; see GitHub link above)
+       Xm.push(mm)
+     }
+   },
+   43283: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => am
+     });
+     class am {
+       constructor(mm) {
+         this.events = mm, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
+       }
+       addSample(mm, xm) {
+         if (null === mm) return this.recent.length = 0, void this.endEpisode(xm);
+         if (this.sampleSum += mm, this.sampleCount++, this.recent.push(mm), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, mm), this.episode.sum += mm, this.episode.count++), this.recent.length < 5) ret … [truncated]
+         const Qm = function(mm) {
+           let xm = 0;
+ ... (23 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L392` → after: `L132-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L132-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L132-L146) · [Before (L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/175.js#L392)

```diff
-       })
+       }
+       getTags() {
+         return null === this.minWindowAvg ? null : {
+           fps_min_bucket: Xm(this.minWindowAvg),
+           fps_avg_bucket: Xm(this.sampleSum / this.sampleCount)
+         }
+       }
+     }
+ 
+     function Xm(mm) {
+       return mm < 15 ? "<15" : mm < 30 ? "15-30" : mm < 50 ? "30-50" : "50+"
+     }
+ 
+     function Om(mm) {
+       return Math.round(10 * mm) / 10
```

#### 13. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L394-L396` → after: `L148-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L148-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L148-L153) · [Before (L394-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/175.js#L394-L396)

```diff
-     var Gm = Um(10654),
-       wm = Um(10622),
-       Ym = Um(10412);
+   },
+   43254: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => Xm
+     });
+     var am = Qm(1629);
```

#### 14. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L399-L414` → after: `L156-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L156-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L156-L218) · [Before (L399-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/175.js#L399-L414)

```diff
-       let {
-         kind: Hm,
-         game: Um,
-         product: Am,
-         assets: Dm,
-         onSaved: Bm,
-         close: Pm
-       } = mm;
-       const {
-         t: Fm
-       } = (0, xm.I)(), {
-         userContext: hm
-       } = (0, Im.e)(), bm = null === Am, [am, km] = (0, dm.useState)((() => null === Am ? (0, om.x)(Hm) : (0, om.d)(Am))), [Rm, sm] = (0, dm.useState)(new Set), [pm, Mm] = (0, dm.useState)(!1), [Km, Qm] = (0, dm.useState)(!1), [qm, cm] = (0, dm.useState)(!1), [jm, Zm] = (0, dm.us … [truncated]
-       (0, dm.useEffect)((() => {
-         if (bm) return (0, Nm.e)((() => {
-           (0, Xm.h)()
+       if ("error" === mm.type) {
+         const {
+           error: xm,
+           filename: Qm
+         } = mm;
+         return xm instanceof Error && (Qm.startsWith(window.location.origin) || Qm.startsWith("wasm://"))
+       }
+       const xm = mm.reason;
+       if (xm instanceof Error) {
+         var Qm;
+         const mm = `${xm.name}: ${xm.message}`;
+         return !(0, am.m)(null !== (Qm = xm.stack) && void 0 !== Qm ? Qm : "") && !(0, am.g)(mm) && !(0, am.j)(mm)
+       }
+       return "string" === typeof xm && !(0, am.g)(xm)
+     }
+   },
+ ... (47 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L416-L499` → after: `L220-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L220-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L220-L246) · [Before (L416-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/175.js#L416-L499)

```diff
-       }), [bm]);
-       const Tm = (0, om.i)(Hm, am, bm ? Um.products : null),
-         em = Object.keys(Tm).length > 0,
-         Sm = (0, om.u)(Am, am),
-         rm = mm => {
-           um(null), km((Hm => ({
-             ...Hm,
-             ...mm
-           })))
-         },
-         gm = mm => {
-           Bm(mm), Pm()
-         },
-         ym = mm => {
-           zm(!0), um(null), (0, Ym.D)(hm, {
-             schematicId: Um.schematicId,
- ... (68 more removed lines; see GitHub link above)
+       }
+       onKey(mm) {
+         return Sm(this.keyListeners, mm)
+       }
+       onUnboundKey(mm) {
+         return this.onKey(((xm, Qm, am, Xm, Om, nm) => {
+           Qm && Xm && !am && mm(xm, nm)
+         }))
+       }
+       onActions(mm) {
+         return Sm(this.actionsListeners, mm)
+       }
+       onPointerLock(mm) {
+         return Sm(this.pointerLockListeners, mm)
+       }
+       getActionBits() {
+ ... (11 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L501-L511` → after: `L248-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L248-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L248-L264) · [Before (L501-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/175.js#L501-L511)

```diff
-       }) : (0, tm.jsxs)(lm.k, {
-         close: Pm,
-         className: "CreatorProductEditor",
-         title: Km ? "creatorMonetise:iconTitle" : mH,
-         padStartsOn: "content",
-         confirm: Km ? void 0 : {
-           text: "creatorMonetise:sendForReview",
-           disabled: Sm || Cm,
-           loading: Cm,
-           onClick: () => {
-             em ? sm(new Set(Object.keys(Tm))) : ym((0, om.m)(am))
+         return !1
+       }
+       listen(mm, xm) {
+         this.doc = xm, this.typingTarget = xm.activeElement, this.typing = this.source.isTyping(xm.activeElement), this.pointerLocked = null !== xm.pointerLockElement;
+         const Qm = {
+           capture: !0,
+           passive: !0
+         };
+         mm.addEventListener("keydown", (mm => {
+           this.updateTyping(om(mm)), mm.isComposing || this.typing || this.keyDown(mm.code, mm.altKey || mm.ctrlKey || mm.metaKey)
+         }), Qm), mm.addEventListener("keyup", (mm => {
+           this.typing || ("MetaLeft" === mm.code || "MetaRight" === mm.code ? this.releaseAll() : this.keyUp((0, um.e)(mm.code)))
+         }), Qm);
+         const am = mm => {
+           if ("pointerdown" === mm.type ? this.pointersDown.set(mm.pointerId, this.source.now()) : "pointerup" === mm.type && this.pointersDown.delete(mm.pointerId), "mouse" === mm.pointerType && mm.isTrusted) {
+             const xm = ("pointerdown" === mm.type || 0 !== this.gameButtons) && this.source.isOnGame(om(mm));
+ ... (1 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L513-L517` → after: `L266-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L266-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L266-L282) · [Before (L513-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/175.js#L513-L517)

```diff
-         },
-         cancel: Km ? {
-           text: "general:back",
-           onClick: () => {
-             Qm(!1)
+         };
+         mm.addEventListener("pointerdown", am, Qm), mm.addEventListener("pointermove", am, Qm), mm.addEventListener("pointerup", am, Qm), mm.addEventListener("pointercancel", (mm => {
+           this.pointersDown.delete(mm.pointerId)
+         }), Qm), mm.addEventListener("focusin", (mm => {
+           this.updateTyping(om(mm))
+         }), Qm), mm.addEventListener("focusout", (mm => {
+           this.updateTyping(mm.relatedTarget)
+         }), Qm), mm.addEventListener("blur", (xm => {
+           xm.target === mm && this.releaseAll()
+         }), Qm), xm.addEventListener("visibilitychange", (() => {
+           xm.hidden && this.releaseAll()
+         })), xm.addEventListener("pointerlockchange", (() => {
+           const mm = null !== xm.pointerLockElement;
+           if (mm !== this.pointerLocked) {
+             this.pointerLocked = mm;
+             const xm = this.source.now();
+ ... (1 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L519-L530` → after: `L284-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L284-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L284-L371) · [Before (L519-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/175.js#L519-L530)

```diff
-         } : {
-           text: "general:cancel",
-           onClick: Pm
-         },
-         footer: fm,
-         children: [Km && (0, tm.jsx)(nm, {
-           picked: am.icon,
-           assets: Dm,
-           onPick: mm => {
-             rm({
-               icon: mm
-             }), cm(!0), Qm(!1)
+         }))
+       }
+       keyDown(mm, xm) {
+         const Qm = (0, um.e)(mm);
+         if (0 === this.held[Qm]) {
+           const mm = this.source.now();
+           this.press(Qm, xm, mm) && this.updateActionBits(mm)
+         }
+       }
+       keyUp(mm) {
+         const xm = this.source.now();
+         this.release(mm, xm) && this.updateActionBits(xm)
+       }
+       setMouseButtons(mm, xm, Qm) {
+         const am = mm ^ this.mouseButtons;
+         if (0 === am) return;
+ ... (72 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L532-L554` → after: `L373-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L373-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L373-L375) · [Before (L532-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/175.js#L532-L554)

```diff
-         }), !Km && (0, tm.jsx)(Om, {
-           kind: Hm,
-           product: Am,
-           statusAction: im,
-           form: am,
-           assets: Dm,
-           skuFollowsName: bm && !pm,
-           iconFollowsName: bm && !qm,
-           showCode: void 0 === Tm.sku,
-           problemOf: mm => {
-             if ((null === Jm || void 0 === Jm ? void 0 : Jm.field) === mm) return Fm(Jm.key, om.h);
-             const Hm = Rm.has(mm) ? Tm[mm] : void 0;
-             return void 0 === Hm ? null : Fm(Hm, om.h)
-           },
-           update: rm,
-           showProblem: mm => {
- ... (7 more removed lines; see GitHub link above)
+           return {
+             bound: Qm,
+             actionBits: am
```

#### 20. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L556-L557` → after: `L377-L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L377-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L377-L389) · [Before (L556-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/175.js#L556-L557)

```diff
-         })]
-       })
+         }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
+       }
+       updateTyping(mm) {
+         this.typingTarget = mm, this.setTyping(this.source.isTyping(mm))
+       }
+       setTyping(mm) {
+         mm && !this.typing ? (this.typing = !0, this.releaseAll()) : !mm && this.typing && this.playStateChanged(), this.typing = mm
+       }
+       emit(mm, xm, Qm, am, Xm, Om) {
+         const nm = um.d[mm];
+         this.lastRecordMs = Math.max(this.lastRecordMs, Om);
+         for (const gm of this.keyListeners) gm(nm, xm, Qm, am, Xm, Om)
+       }
```

#### 21. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L564-L590` → after: `L393-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L393-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L393-L394) · [Before (L564-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/175.js#L564-L590)

```diff
-       let {
-         ZC: Hm
-       } = mm;
-       const {
-         t: Um
-       } = (0, xm.I)(), dm = (0, mH.k)();
-       return (0, tm.jsxs)(Rm.d, {
-         level: 2,
-         surface: "card",
-         className: "CreatorProductEmpty",
-         children: [(0, tm.jsx)("ol", {
-           className: "CreatorProductEmptySteps",
-           children: UH.map(((mm, Hm) => (0, tm.jsxs)("li", {
-             children: [(0, tm.jsx)("span", {
-               className: "CreatorProductEmptyStepNumber",
-               children: Hm + 1
- ... (11 more removed lines; see GitHub link above)
+       var xm;
+       return null !== (xm = mm.composedPath()[0]) && void 0 !== xm ? xm : mm.target
```

#### 22. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L593` → after: `L397-L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L397-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L397-L406) · [Before (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/175.js#L593)

```diff
-     function xH(mm) {
+     function Sm(mm, xm) {
+       return mm.push(xm), () => {
+         const Qm = mm.indexOf(xm); - 1 !== Qm && mm.splice(Qm, 1)
+       }
+     }
+     const Tm = "replayInput",
+       rm = new Set([...bm.D, ...bm.j].filter((mm => "replayViewerOpen" !== mm && "toggleFreeCam" !== mm)));
+     let dm = null;
+ 
+     function sm() {
```

#### 23. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L595-L669` → after: `L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L408) · [Before (L595-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/175.js#L595-L669)

```diff
-       let {
-         kind: Um,
-         game: Am,
-         countBySku: Bm,
-         assets: Pm,
-         canEdit: Fm,
-         isDeveloper: hm,
-         onProduct: bm,
-         onDeleted: am
-       } = mm;
-       const {
-         t: Rm
-       } = (0, xm.I)(), lm = (0, mH.k)(), [Im, Nm] = (0, dm.useState)(void 0), sm = (0, dm.useMemo)((() => (0, wm.y)(Am.products.filter((mm => mm.kind === Um)))), [Am.products, Um]), pm = sm.filter((mm => "approved" === mm.status || "pendingReview" === mm.status)).length >= km.l[U … [truncated]
-         Nm(mm)
-       }), []), Qm = (0, dm.useCallback)((() => {
-         Nm(null)
- ... (59 more removed lines; see GitHub link above)
+       return (null !== (mm = Xm.d.get("customButtons")) && void 0 !== mm ? mm : []).filter(Km.f).map((mm => mm.keycode))
```

#### 24. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L695-L707` → after: `L411-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L411-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L411-L418) · [Before (L695-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/175.js#L695-L707)

```diff
-     function FH(mm) {
-       let {
-         label: Hm,
-         icon: Um,
-         value: dm,
-         lead: xm
-       } = mm;
-       return (0, tm.jsxs)(Rm.d, {
-         level: 2,
-         surface: "card",
-         as: "li",
-         className: pm()("StudioMonetiseSalesStat", {
-           StudioMonetiseSalesStatLead: xm
+     function Gm() {
+       return null === dm && "0" !== String(Vm.f.getItem(Tm)) && (dm = new km({
+         isInPlay: () => "inGame" === am.e.get("gameState") && !(0, gm.s)() && !(0, Om.b)() && !(0, Fm.e)(),
+         isTyping: cm.d,
+         getBindings: () => ({
+           ...bm.t,
+           customButtons: sm(),
+           pageKeys: (0, Ym.e)()
```

#### 25. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L709-L716` → after: `L420-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L420-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L420-L442) · [Before (L709-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/175.js#L709-L716)

```diff
-         children: [(0, tm.jsxs)("span", {
-           className: "StudioMonetiseSalesStatLabel",
-           children: [Um, Hm]
-         }), (0, tm.jsx)("span", {
-           className: "StudioMonetiseSalesStatValue",
-           children: dm
-         })]
-       })
+         ignoredActions: rm,
+         onBindingsChanged: mm => {
+           nm.k.subscribe("customBindingsChanged", mm), Xm.d.subscribe("customButtons", mm), Xm.d.subscribeReset(mm), (0, Ym.f)(mm)
+         },
+         onPlayStateChanged: mm => {
+           (0, cm.i)(mm), (0, Om.h)(mm), (0, gm.E)(mm), nm.k.subscribe("appManagerUpdated|gameState", mm)
+         },
+         isOnGame: mm => mm instanceof Element && (0, ym.q)(mm) && !(0, em.g)(mm),
+         now: Dm.b
+       }), dm.listen(window, document)), dm
+     }
+   },
+   43266: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => nm,
+       e: () => gm,
+ ... (7 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L720-L781` → after: `L446-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L446-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L446-L450) · [Before (L720-L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/175.js#L720-L781)

```diff
-       let {
-         state: Hm,
-         hasApproved: Um,
-         earnings: dm
-       } = mm;
-       const {
-         t: Am
-       } = (0, xm.I)(), Bm = "loaded" === Hm.status && (Hm.data.superGems > 0 || Hm.data.bySku.length > 0);
-       return Um || Bm || "error" === Hm.status ? (0, tm.jsxs)("section", {
-         className: "StudioMonetiseSection StudioMonetiseSales",
-         children: [(0, tm.jsxs)("h2", {
-           className: "StudioMonetiseSectionTitle",
-           children: [(0, tm.jsx)(Dm.d, {
-             name: "coins"
-           }), Am("creatorMonetise:salesTitle")]
-         }), (0, tm.jsx)("ul", {
- ... (46 more removed lines; see GitHub link above)
+       var xm;
+       return am.set(mm, (null !== (xm = am.get(mm)) && void 0 !== xm ? xm : 0) + 1), Om(), () => {
+         const xm = am.get(mm) - 1;
+         0 === xm ? am.delete(mm) : am.set(mm, xm), Om()
+       }
```
