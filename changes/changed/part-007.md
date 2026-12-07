# Changed — Bundle Modifications Report (Part 007 / 082)

- **Updated at**: `2026-12-08T00:22 JST`
- **Part**: `7 / 82` (**301** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 006](part-006.md) · [Part 008 →](part-008.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/132.js` (g2svyd.62c6887b → c6caxy.bad429cd · continued)

- **File**: `bundles/bloxd.io/chunks/js/132.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f)

#### 7. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L215-L234` → after: `L295-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L295-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/132.js#L295-L307) · [Before (L215-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/132.js#L215-L234)

```diff
-         ...ps({
-           className: Es()("ShaderPackDropZone", {
-             ActiveDrag: Ds,
-             Disabled: ts
-           })
-         }),
-         children: [(0, fs.jsx)("input", {
-           ...xs({
-             webkitdirectory: "true"
-           })
-         }), Cs && (0, fs.jsx)(Os.b, {}), !Cs && (0, fs.jsxs)(fs.Fragment, {
-           children: [(0, fs.jsx)("div", {
-             className: "ShaderPackDropZoneIcon",
-             children: (0, fs.jsx)(zs.c, {
-               name: "up-from-bracket"
-             })
- ... (4 more removed lines; see GitHub link above)
+         className: Vb()("BloxdForm GamemodeForm", {
+           BasicOptions: !Yb
+         }),
+         children: [(0, fb.jsx)("div", {
+           className: "SectionTitle",
+           children: Ab("classic:defaultGamemode")
+         }), (0, fb.jsx)("div", {
+           className: "SectionBody",
+           children: Hb.z.map((bb => Yb || (0, Hb.u)(bb) ? (0, fb.jsx)("button", {
+             type: "button",
+             className: Vb()("WorldGamemode", {
+               Selected: Lb === bb
+             }),
```

#### 8. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L236-L238` → after: `L309-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L309-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/132.js#L309-L316) · [Before (L236-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/132.js#L236-L238)

```diff
-             openFolderPicker: Hs,
-             onFiles: ks
-           })]
+             onClick: () => {
+               Qb(bb)
+             },
+             style: {
+               "--background-image": `url(${Sb.w[bb]})`
+             },
+             children: Sb.t[bb]
+           }, bb) : null))
```

#### 9. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L244-L263` → after: `L322-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L322-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/132.js#L322-L357) · [Before (L244-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/132.js#L244-L263)

```diff
-       const {
-         t: Cs
-       } = (0, hs.F)(), [ts, os] = (0, ks.useState)(!1), [Es, Ps] = (0, ks.useState)(null), Os = (0, ks.useRef)(!1);
-       return {
-         loading: ts,
-         error: Es,
-         setError: Ps,
-         onFiles: async function(ts) {
-           if (!Os.current) {
-             Os.current = !0, os(!0), Ps(null);
-             try {
-               await ss(await (0, ps.b)(ts))
-             } catch (ks) {
-               ks instanceof xs.d ? Ps((0, Ds.g)(Cs, ks.translationKey, ks.params)) : (console.error("Failed to load the shader pack", ks), Ps(Cs("shaderPack:unexpectedError")))
-             } finally {
-               Os.current = !1, os(!1)
- ... (4 more removed lines; see GitHub link above)
+       let {
+         mapTypes: Lb,
+         value: Qb,
+         onChange: Yb,
+         showAll: mb,
+         disabled: Ab = !1,
+         children: Fb
+       } = bb;
+       const {
+         t: wb
+       } = (0, rb.F)();
+       return (0, fb.jsxs)("div", {
+         className: Vb()("BloxdForm MapTypeForm", {
+           BasicOptions: !mb
+         }),
+         children: [(0, fb.jsx)("div", {
+ ... (20 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L266-L599` → after: `L360-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L360-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/132.js#L360-L361) · [Before (L266-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/132.js#L266-L599)

```diff
-   6917: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       b: () => Os,
-       f: () => Ps,
-       g: () => Es
-     });
-     var ks = ts(4557);
-     const os = [ss => ss.strict ? "strict" : "nonStrict", ss => ss.program];
- 
-     function Es(ss, Cs) {
-       let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       const ks = {};
-       for (const os in ts) ks[os] = `\0${os}\0`;
-       return ss(Cs, ks).replace(/\0(\w+)\0/g, ((ss, Cs) => ts[Cs]))
-     }
- 
- ... (318 more removed lines; see GitHub link above)
+   6950: () => {},
+   39596: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/133.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/133.js` (29 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934)

#### 1. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/133.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/133.js#L2)

```diff
- export const ids = [133, 192];
+ export const ids = [133];
```

#### 2. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/133.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/133.js#L4-L6)

```diff
-   11146: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       default: () => NC
+   39615: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => fb
```

#### 3. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L8-L60` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/133.js#L8-L12) · [Before (L8-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/133.js#L8-L60)

```diff
-     var ks = ts(1853),
-       os = ts(12),
-       Es = ts(6155),
-       Ps = ts(49),
-       Os = ts(1762);
-     var zs = ts(2347),
-       hs = ts(1839),
-       ps = ts(1636),
-       xs = ts(1428),
-       Ds = ts(11152),
-       qs = ts(11156),
-       fs = ts(11161),
-       Hs = ts(6027),
-       Ts = ts(692),
-       Ms = ts(1350),
-       ws = ts(1421),
- ... (37 more removed lines; see GitHub link above)
+     var Yb = Qb(1385),
+       Vb = Qb.n(Yb),
+       Hb = Qb(73),
+       Sb = Qb(6157),
+       rb = Qb(1569);
```

#### 4. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L64-L65` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/133.js#L16-L17) · [Before (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/133.js#L64-L65)

```diff
-         onApply: Cs,
-         onSkip: ts
+         locked: Lb,
+         children: Qb
```

#### 5. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L67-L81` → after: `L19-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L19-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/133.js#L19-L25) · [Before (L67-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/133.js#L67-L81)

```diff
-       const {
-         t: ks
-       } = (0, xs.F)();
-       return sC(), (0, ms.jsx)(Qs.g, {
-         icon: "download",
-         title: "customTexturePack:downloadTitle",
-         subtitle: (0, ms.jsxs)("div", {
-           className: "CustomTexturePackDownloaderSubtitleText",
-           children: [ks("customTexturePack:downloadPrompt"), (0, ms.jsx)("div", {
-             className: "CustomTexturePackDownloaderWarningText",
-             children: ks("customTexturePack:authorWarning")
-           }), (0, ms.jsx)("div", {
-             className: "CustomTexturePackDownloaderSecondaryText",
-             children: ks("customTexturePack:existingPackSaved")
-           })]
+       const Yb = (0, Hb.useRef)(null),
+         fb = (0, Sb.i)(Yb, "y");
+       return (0, rb.jsx)("div", {
+         ref: Yb,
+         className: Vb()("CreateCustomLobbyBody", {
+           CreateCustomLobbyBodyMoreAbove: fb.before,
+           CreateCustomLobbyBodyMoreBelow: fb.after
```

#### 6. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L83-L90` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/133.js#L27-L28) · [Before (L83-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/133.js#L83-L90)

```diff
-         confirm: {
-           text: "general:apply",
-           onClick: Cs
-         },
-         cancel: {
-           text: "customTexturePack:skip",
-           onClick: ts
-         }
+         "data-pad-ignore": Lb || void 0,
+         children: Qb
```

#### 7. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L93-L105` → after: `L31-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L31-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/133.js#L31-L69) · [Before (L93-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/133.js#L93-L105)

```diff
- 
-     function tC(ss) {
-       let {
-         onRetry: Cs,
-         onSkip: ts
-       } = ss;
-       return sC(), (0, ms.jsx)(Qs.g, {
-         icon: "face-worried",
-         title: "customTexturePack:errorTitle",
-         subtitle: "customTexturePack:checkFailed",
-         confirm: {
-           text: "general:tryAgain",
-           onClick: Cs
+   },
+   39889: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       showFirstWorldSetupPopup: () => kb
+     });
+     Qb(6950), Qb(39596);
+     var Yb = Qb(6206),
+       Vb = Qb(73),
+       Hb = Qb(6168),
+       Sb = Qb(1477),
+       rb = Qb(1694),
+       fb = Qb(39615),
+       mb = Qb(1729),
+       Ab = Qb(6959),
+       Fb = Qb(1811),
+       wb = Qb(2713),
+ ... (23 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L107-L109` → after: `L71-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L71-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/133.js#L71-L72) · [Before (L107-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/133.js#L107-L109)

```diff
-         cancel: {
-           text: "customTexturePack:skip",
-           onClick: ts
+         onClose: () => {
+           Lb.closed = !0, Lb.requested || (0, Gb.o)("none")
```

#### 9. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L176-L179` → after: `L79-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L79-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/133.js#L79-L84) · [Before (L176-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/133.js#L176-L179)

```diff
-         schematicId: Cs,
-         texturePackKey: ts,
-         fetched: ks,
-         onClose: os
+         flow: Lb,
+         close: Qb,
+         onCreating: rb,
+         onCreated: kb,
+         onFailedClosed: ib,
+         join: ab
```

#### 10. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L439-L565` → after: `L88-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L88-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/133.js#L88-L104) · [Before (L439-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/133.js#L439-L565)

```diff
-       } = (0, xs.F)(), Cs = (0, hs.useNavigatePreserveSearch)(), ts = (0, ks.r)(), Hs = (0, ks.z)(), ws = (0, Ps.useRef)({
-         t: ss,
-         navigate: Cs
-       });
-       ws.current = {
-         t: ss,
-         navigate: Cs
-       };
-       const Ks = (0, Ps.useRef)("");
-       Ks.current = ts.pathname + ts.search;
-       const {
-         gameState: gs,
-         clientEscMenuOptions: ys
-       } = (0, os.j)(["gameState", "clientEscMenuOptions"]), is = (0, Ps.useRef)(null), rs = (0, Ps.useRef)(!1), Zs = (0, Ps.useRef)(!1), [Qs, Is] = (0, Ps.useState)(0);
-       var Ys;
-       (0, Os.e)(BC.e, (() => {
- ... (111 more removed lines; see GitHub link above)
+       } = (0, Sb.F)(), [Nb, sb] = (0, Vb.useState)(Yb.s), [xb, zb] = (0, Vb.useState)(!1), [Pb, gb] = (0, Vb.useState)(!1), [Jb, eb] = (0, Vb.useState)(""), Kb = (0, Vb.useRef)(performance.now()), pb = (0, wb.e)();
+       (0, Vb.useEffect)((() => {
+         (0, Gb.w)()
+       }), []);
+       const Mb = () => (performance.now() - Kb.current) / 1e3,
+         ob = bb => ({
+           isEnabled: () => Nb.plugins[bb],
+           NK: Lb => {
+             (0, Gb.s)({
+               plugin: bb,
+               enabled: Lb
+             }), sb({
+               ...Nb,
+               plugins: {
+                 ...Nb.plugins,
+                 [bb]: Lb
+ ... (1 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L567-L573` → after: `L106-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L106-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/133.js#L106-L116) · [Before (L567-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/133.js#L567-L573)

```diff
-           }(oC.lobbyName, oC.game, sC, qC)
-         };
-         var OC;
-         const hC = null !== is.current;
-         is.current = null, (0, vC.g)(null);
-         const pC = () => {
-           Ys || zs.gameBridge.latest("connectedGame").review ? (0, hs.navigateToHomePage)() : (rs.current = hC, Vs(-1))
+           }
+         }),
+         jb = bb => {
+           (0, Gb.h)(bb, Mb()), Lb.requested = !0, gb(!0), rb(!0), eb(""), (0, Gb.v)(Nb), Hb.d.createPersonalWorld(Nb).then((bb => {
+             rb(!1);
+             const Yb = kb(bb);
+             !Lb.closed && pb.current ? (Qb(), ab(bb)) : Yb || (0, Gb.o)("SF")
+           }), (bb => {
+             if (console.error("Failed to create personal world:", bb), rb(!1), Lb.requested = !1, Lb.closed || !pb.current) return (0, Gb.o)("none"), void ib(bb);
+             eb(bb.message), gb(!1)
+           }))
```

#### 12. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L575-L704` → after: `L118-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L118-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/133.js#L118-L121) · [Before (L575-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/133.js#L575-L704)

```diff
-         let xC = !1;
-         const DC = ts.pathname + ts.search,
-           qC = () => !xC && Ks.current === DC;
-         return (0, lC.d)(gs, EC, (ss => {
-           let {
-             next: Cs,
-             discordContext: ts
-           } = ss;
-           qC() && (sC.mark("phase_gate"), "matchmake" === Cs ? eC(null !== ts && void 0 !== ts ? ts : Gs.lobbyName, ts ? "classic" : Gs.gameNameWithVariation, Gs.directJoinVmUrl, sC).then((ss => {
-             if (null !== ss && qC())
-               if (ss.isError()) {
-                 var Cs, ts;
-                 const ks = ss.asError(),
-                   Es = null !== (Cs = ks.debugResult.severity) && void 0 !== Cs ? Cs : "high";
-                 if (Xs.j.vx("joinFailed", {
-                     step: null !== (ts = ks.code) && void 0 !== ts ? ts : null,
- ... (114 more removed lines; see GitHub link above)
+       (0, Vb.useLayoutEffect)((() => {
+         Lb.requestClose = bb => {
+           if (Lb.requested || Jb) return (0, Gb.h)(bb, Mb()), void Qb();
+           jb(bb)
```

#### 13. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L706-L730` → after: `L123-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L123-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/133.js#L123-L200) · [Before (L706-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/133.js#L706-L730)

```diff
-       }), [gs]), (0, Ps.useEffect)((() => {
-         "inGame" !== gs && os.c.set({
-           openInGameMenuName: null
-         })
-       }), [gs]);
-       const ds = function(ss) {
-         const Cs = (0, os.e)(ss),
-           [ts, ks] = (0, Ps.useState)(0),
-           [Es, zs] = (0, Ps.useState)(!1);
-         (0, Os.e)("gameJoined", (() => {
-           (0, os.e)(os.c.get("gameState")) && (ks((ss => ss + 1)), zs(!0))
-         })), (0, Ps.useEffect)((() => {
-           Cs || zs(!1)
-         }), [Cs]);
-         const hs = "inGame" === ss;
-         return {
- ... (9 more removed lines; see GitHub link above)
+       }));
+       const Ib = (0, Gb.g)(Nb, lb);
+       return (0, Tb.jsxs)("div", {
+         className: "CreateCustomLobby FirstWorldSetup",
+         children: [(0, Tb.jsx)("div", {
+           className: "CreateCustomLobbyTitleContainer",
+           children: (0, Tb.jsx)("div", {
+             className: "CreateCustomLobbyTitle",
+             children: lb("homePage:myWorld")
+           })
+         }), (0, Tb.jsxs)("div", {
+           className: "FirstWorldSetupLead",
+           children: [(0, Tb.jsx)("div", {
+             className: "FirstWorldSetupSummary",
+             children: Ib
+           }), (0, Tb.jsx)(Fb.m, {
+ ... (62 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L734` → after: `L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/133.js#L204) · [Before (L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/133.js#L734)

```diff
-   6861: (ss, Cs, ts) => {
+   6959: (bb, Lb, Qb) => {
```

#### 15. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L736-L737` → after: `L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/133.js#L206) · [Before (L736-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/133.js#L736-L737)

```diff
-       b: () => Ps,
-       e: () => Es
+       c: () => mb
```

#### 16. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L739-L777` → after: `L208-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L208-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/133.js#L208-L213) · [Before (L739-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/133.js#L739-L777)

```diff
-     var ks = ts(1438),
-       os = ts(1824);
-     async function Es(ss, Cs) {
-       try {
-         return await os.e.getGame(ss, Cs, !0)
-       } catch (ts) {
-         if ((0, os.g)(ts)) throw ts;
-         return console.error("Failed to get game, asking again", ts), await os.e.getGame(ss, Cs, !0)
-       }
-     }
-     async function Ps(ss) {
-       const Cs = await fetch(`${ks.clientSideServerUrls.s3Url}/${ss}`, {
-         headers: {
-           Accept: "application/json"
-         }
-       });
- ... (23 more removed lines; see GitHub link above)
+     var Yb = Qb(1385),
+       Vb = Qb.n(Yb),
+       Hb = Qb(6206),
+       Sb = Qb(1477),
+       rb = Qb(1569);
+     const fb = [...Hb.g, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
```

#### 17. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L779-L794` → after: `L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/133.js#L215) · [Before (L779-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/133.js#L779-L794)

```diff
-     function Ts(ss, Cs) {
-       const ts = !0 === Cs.debugResult.gameRefused,
-         Es = ts || Cs.code === ks.j.REQUEST_TO_MATCHMAKING ? (0, qs.o)(Cs.message) : null;
-       if (null !== Es) return Ss(ss, ss((0, qs.v)(Es)), ss(qs.s[Es])), !0;
-       if (ts) return async function(ss) {
-         const {
-           gameNameWithVariation: Cs,
-           lobbyName: ts,
-           shownLobbyName: ks
-         } = zs.gameBridge.latest("connectedGame"), os = "classic" === Cs && (0, Os.x)(ts) ? ks : await (0, hs.h)(ss, Cs, ts);
-         return "" !== os ? ss("general:cantJoinGame", {
-           game: os
-         }) : ss("general:cantJoinThisGame")
-       }(ss).then((ts => {
-         Ss(ss, ts, Cs.message)
-       })), !0;
+     function mb(bb) {
```

#### 18. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L796-L868` → after: `L217-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L217-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/133.js#L217-L231) · [Before (L796-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/133.js#L796-L868)

```diff
-         joinFailure: Ps
-       } = Cs.debugResult, ps = "refused" === (null === Ps || void 0 === Ps ? void 0 : Ps.at) ? Ps.code : null;
-       return ps === os.b.reviewLobbyEmpty.code ? (Ss(ss, ss("general:cantJoinThisGame"), os.b.reviewLobbyEmpty.text), !0) : ps === os.b.schematicNotPublished.code ? (async function(ss, Cs) {
-         const ts = ws(),
-           ks = await As(ts);
-         if (null === ks || ks.gamePublished || !await async function(ss) {
-             const Cs = await Ds.userContextManager.getCurrentUserContext();
-             return !Cs.playerHasRank("developer") || Cs.getPlayerName() === ss.owner.name
-           }(ks)) return void Ss(ss, ss("general:cantJoinThisGame"), Cs);
-         await Xs(ss, "rocket-launch", ss("studio:gameNotPublishedTitle", {
-           game: ks.name
-         }), ss("studio:publishInStudio"), ts)
-       }(ss, Cs.message), !0) : (ps === os.b.schematicBanned.code || ps === os.b.customGameTakenDown.code) && (As(ws()).then((Cs => {
-         Ms(ss, Cs)
-       })), !0)
-     }
- ... (57 more removed lines; see GitHub link above)
+         disabled: Lb,
+         hideWrapper: Qb
+       } = bb, {
+         t: Yb
+       } = (0, Sb.F)(), mb = bb.advancedMode ? fb.map((Lb => [Lb, bb.callbacks[Lb]])) : Hb.g.map((Lb => [Lb, bb.callbacks[Lb]])), Fb = (0, rb.jsx)("div", {
+         className: Vb()("PluginsGrid", {
+           SectionBody: !Qb
+         }),
+         children: mb.map((bb => {
+           let [Qb, Yb] = bb;
+           return (0, rb.jsx)(Ab, {
+             plugin: Qb,
+             callbacks: Yb,
+             disabled: Lb
+           }, Qb)
```

#### 19. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L870-L905` → after: `L233-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L233-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/133.js#L233-L240) · [Before (L870-L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/133.js#L870-L905)

```diff
-       }
-     }
-     const Es = new os;
- 
-     function Ps(ss) {
-       Es.mark(ss)
-     }
-   },
-   11166: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       b: () => Hs,
-       d: () => fs,
-       h: () => qs,
-       k: () => Ds
-     });
-     const ks = {
- ... (20 more removed lines; see GitHub link above)
+       });
+       return Qb ? Fb : (0, rb.jsxs)("div", {
+         className: "BloxdForm",
+         children: [(0, rb.jsx)("div", {
+           className: "SectionTitle",
+           children: Yb("worldBuilder:pluginsSection")
+         }), Fb]
+       })
```

#### 20. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L909-L1042` → after: `L244-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L244-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/133.js#L244-L248) · [Before (L909-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/133.js#L909-L1042)

```diff
-       let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qs();
-       if (null === Cs) return ss;
-       const ts = new URL(ss, window.location.origin);
-       return ts.searchParams.set(hs.MATCH_REPLAY_PARAM, Cs), ts.pathname + ts.search + ts.hash
-     }
-     async function Hs(ss) {
-       (0, xs.g)(xs.b.matchDownloading);
-       try {
-         return {
-           bytes: await zs.e.getMatchReplay(await ps.userContextManager.getCurrentUserContext(), ss),
-           source: {
-             fileName: ss.slice(ss.lastIndexOf("/") + 1)
-           }
-         }
-       } catch (ts) {
-         const ss = ts instanceof Os.b && 435 === ts.httpCode && ("object" === typeof(Cs = ts.responseBody) && null !== Cs && Cs.reason === ks.reason) ? xs.b.matchNotKept : xs.b.matchDownloadFailed;
- ... (118 more removed lines; see GitHub link above)
+       let {
+         plugin: Lb,
+         callbacks: {
+           isEnabled: Qb,
+           NK: Yb
```

#### 21. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L1044-L1046` → after: `L250-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L250-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/133.js#L250-L263) · [Before (L1044-L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/133.js#L1044-L1046)

```diff
-         viewerLoadFailed: {
-           text: "The replay viewer didn't load, so try again.",
-           type: "Error"
+         disabled: Hb
+       } = bb;
+       const {
+         t: fb
+       } = (0, Sb.F)(), mb = Qb();
+       return (0, rb.jsxs)("div", {
+         className: Vb()("PluginCard", {
+           PluginCardEnabled: mb,
+           PluginCardDisabledForm: Hb
+         }),
+         "data-pad-focusable": !0,
+         "aria-disabled": Hb || void 0,
+         onClick: () => {
+           Hb || Yb(!mb)
```

#### 22. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L1048-L1069` → after: `L265-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L265-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/133.js#L265-L283) · [Before (L1048-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/133.js#L1048-L1069)

```diff
-         coreStopped: {
-           text: "Reload the page to watch another replay.",
-           type: "Error"
-         }
-       },
-       Os = new Set(Object.values(Ps).filter((ss => "Error" === ss.type)).map((ss => ss.text)));
- 
-     function zs(ss) {
-       return ss instanceof Error && Os.has(ss.message) ? ss.message : void 0
-     }
- 
-     function hs(ss) {
-       ks.j.vx("hideBottomMessage", ss.text)
-     }
- 
-     function ps(ss) {
- ... (6 more removed lines; see GitHub link above)
+         children: [(0, rb.jsx)("div", {
+           className: "PluginCardIcon",
+           children: (0, rb.jsx)("img", {
+             src: `/textures/games/classic/customGames/${Lb}.png`,
+             alt: Lb
+           })
+         }), (0, rb.jsxs)("div", {
+           className: "PluginCardBody",
+           children: [(0, rb.jsx)("div", {
+             className: "PluginCardTitle",
+             children: fb(Fb[Lb])
+           }), (0, rb.jsx)("div", {
+             className: "PluginCardDescription",
+             children: fb(wb[Lb])
+           })]
+         }), (0, rb.jsx)("span", {
+ ... (3 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L1253-L1257` → after: `L287-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L287-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/133.js#L287-L303) · [Before (L1253-L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/133.js#L1253-L1257)

```diff
-       private: "customLobby:cantJoinPrivate",
-       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
-       banned: "customLobby:cantJoinBanned",
-       adminLocked: "customLobby:cantJoinAdminLocked"
-     }
+         fallDamage: "classic:enableFallDamage",
+         tpRequests: "classic:enableTpRequests",
+         spawnProtection: "classic:enableSpawnProtection",
+         spawnReset: "classic:enableSpawnReset",
+         smpMarketplace: "classic:enableSmpMarketplace",
+         survivalGuns: "classic:enableSurvivalGuns",
+         dayNight: "classic:enableDayNight"
+       },
+       wb = {
+         fallDamage: "classic:enableFallDamageDescription",
+         tpRequests: "classic:enableTpRequestsDescription",
+         spawnProtection: "classic:enableSpawnProtectionDescription",
+         spawnReset: "classic:enableSpawnResetDescription",
+         smpMarketplace: "classic:enableSmpMarketplaceDescription",
+         survivalGuns: "classic:enableSurvivalGunsDescription",
+         dayNight: "classic:enableDayNightDescription"
+ ... (1 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L1259` → after: `L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/133.js#L305) · [Before (L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/133.js#L1259)

```diff
-   11152: (ss, Cs, ts) => {
+   39607: (bb, Lb, Qb) => {
```

#### 25. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L1264-L1315` → after: `L310-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L310-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/133.js#L310-L316) · [Before (L1264-L1315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/133.js#L1264-L1315)

```diff
-     var ks = ts(404);
- 
-     function os(ss) {
-       if (!ss.startsWith("{")) return ss;
-       let Cs;
-       try {
-         Cs = JSON.parse(ss)
-       } catch {
-         return ss
-       }
-       return function(ss) {
-         if (null === (0, ks.hf)(ss)) return !1;
-         const {
-           params: Cs
-         } = ss;
-         return void 0 === Cs || "object" === typeof Cs && null !== Cs && Object.values(Cs).every((ss => "string" === typeof ss))
- ... (36 more removed lines; see GitHub link above)
+     Qb(73);
+     var Yb = Qb(1385),
+       Vb = Qb.n(Yb),
+       Hb = Qb(6206),
+       Sb = Qb(430),
+       rb = Qb(1477),
+       fb = Qb(1569);
```

#### 26. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L1318-L1333` → after: `L319-L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L319-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/133.js#L319-L351) · [Before (L1318-L1333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/133.js#L1318-L1333)

```diff
-       return ss.code !== ks.j.REQUEST_TO_MATCHMAKING || !0 === ss.debugResult.kC ? null : void 0 !== ss.debugResult.error ? (0, Es.d)(ss.debugResult.error) ? "unreachable" : null : ss.message === ks.l ? "noServer" : null
-     }
- 
-     function zs(ss, Cs) {
-       return os.e.errorWithCode(ss, ks.j.REQUEST_TO_MATCHMAKING, {
-         severity: "low",
-         ...void 0 !== Cs && Number.isFinite(Cs) ? {
-           retryAfterMs: Cs
-         } : {}
-       })
-     }
- 
-     function hs(ss) {
-       return os.e.errorWithCode(String(ss), ks.j.REQUEST_TO_MATCHMAKING, {
-         error: ss,
-         severity: "medium"
+       let {
+         value: Lb,
+         onChange: Qb,
+         showAll: Yb,
+         disabled: mb = !1
+       } = bb;
+       const {
+         t: Ab
+       } = (0, rb.F)();
+       return (0, fb.jsxs)("div", {
+         className: Vb()("BloxdForm GamemodeForm", {
+           BasicOptions: !Yb
+         }),
+         children: [(0, fb.jsx)("div", {
+           className: "SectionTitle",
+           children: Ab("classic:defaultGamemode")
+ ... (17 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L1339-L1395` → after: `L356-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L356-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/133.js#L356-L379) · [Before (L1339-L1395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/133.js#L1339-L1395)

```diff
-       ps.add(ss)
-     }
-     class Ds {
-       constructor(ss, Cs) {
-         this.joinSignal = ss, this.onWaiting = Cs, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, ps.has(ss) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
-       }
-       async waitToAskAgain(ss) {
-         let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-         if (this.joinSignal.aborted) return "left";
-         const ts = function(ss, Cs) {
-             let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
-             const ks = Math.min(Math.max(ss * 2 ** Cs, 2e3), 15e3);
-             return Math.round(ks * (.75 + .5 * ts()))
-           }(ss, null === Cs ? this.restartWaits : this.transientWaits),
-           ks = performance.now();
-         let os;
- ... (41 more removed lines; see GitHub link above)
+       let {
+         mapTypes: Lb,
+         value: Qb,
+         onChange: Yb,
+         showAll: mb,
+         disabled: Ab = !1,
+         children: Fb
+       } = bb;
+       const {
+         t: wb
+       } = (0, rb.F)();
+       return (0, fb.jsxs)("div", {
+         className: Vb()("BloxdForm MapTypeForm", {
+           BasicOptions: !mb
+         }),
+         children: [(0, fb.jsx)("div", {
+ ... (8 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L1397-L1402` → after: `L381-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L381-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/133.js#L381-L391) · [Before (L1397-L1402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/133.js#L1397-L1402)

```diff
-             at: ks.at,
-             askedAt: ks.askedAt
-           }
-         }
-         Es ||= null !== xs, ks = await Cs("unreachable" === xs)
-       }
+             disabled: Ab,
+             onClick: () => {
+               Yb(bb)
+             },
+             style: {
+               "--background-image": `url(${Sb.m[bb]})`
+             },
+             children: Sb.k[bb]
+           }, bb) : null))
+         }), Fb]
+       })
```

#### 29. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L1405-L1440` → after: `L394-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L394-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/133.js#L394-L395) · [Before (L1405-L1440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/133.js#L1405-L1440)

```diff
-   6932: (ss, Cs, ts) => {
-     function ks(ss, Cs) {
-       return Ps(ss, Cs)
-     }
- 
-     function os(ss, Cs) {
-       return Ps(Es(ss), Es(Cs))
-     }
- 
-     function Es(ss) {
-       var Cs, ts, ks, os, Es;
-       return {
-         textureOverrides: null !== (Cs = ss.textureOverrides) && void 0 !== Cs ? Cs : {},
-         modelOverrides: null !== (ts = ss.modelOverrides) && void 0 !== ts ? ts : {},
-         skyBoxes: null !== (ks = ss.skyBoxes) && void 0 !== ks ? ks : {},
-         customCss: null !== (os = ss.customCss) && void 0 !== os ? os : {
- ... (20 more removed lines; see GitHub link above)
+   6950: () => {},
+   39596: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/134.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/134.js` (29 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789)

#### 1. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/134.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/134.js#L2)

```diff
- export const ids = [134, 135];
+ export const ids = [134];
```

#### 2. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L4` → after: `L4-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L4-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/134.js#L4-L19) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/134.js#L4)

```diff
-   6861: (ss, Cs, ts) => {
+   7011: (bb, Lb) => {
+     Lb.e = function(bb, Lb) {
+       if (bb && Lb) {
+         var Qb = Array.isArray(Lb) ? Lb : Lb.split(","),
+           Yb = bb.name || "",
+           Vb = (bb.type || "").toLowerCase(),
+           Hb = Vb.replace(/\/.*$/, "");
+         return Qb.some((function(bb) {
+           var Lb = bb.trim().toLowerCase();
+           return "." === Lb.charAt(0) ? Yb.toLowerCase().endsWith(Lb) : Lb.endsWith("/*") ? Hb === Lb.replace(/\/.*$/, "") : Vb === Lb
+         }))
+       }
+       return !0
+     }
+   },
+   6988: (bb, Lb, Qb) => {
```

#### 3. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L6-L7` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/134.js#L21) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/134.js#L6-L7)

```diff
-       b: () => Ps,
-       e: () => Es
+       c: () => XL
```

#### 4. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L9-L11` → after: `L23-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L23-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/134.js#L23-L136) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/134.js#L9-L11)

```diff
-     var ks = ts(1438),
-       os = ts(1824);
-     async function Es(ss, Cs) {
+     var Yb = Qb(73),
+       Vb = Qb(6997),
+       Hb = Qb.n(Vb);
+ 
+     function Sb(bb, Lb, Qb, Yb) {
+       return new(Qb || (Qb = Promise))((function(Vb, Hb) {
+         function Sb(bb) {
+           try {
+             fb(Yb.next(bb))
+           } catch (Lb) {
+             Hb(Lb)
+           }
+         }
+ 
+         function rb(bb) {
+           try {
+ ... (98 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L13` → after: `L138-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/134.js#L138-L139) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/134.js#L13)

```diff
-         return await os.e.getGame(ss, Cs, !0)
+         for (;
+           (void 0 === Lb || Lb-- > 0) && !(Yb = Hb.next()).done;) Sb.push(Yb.value)
```

#### 6. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L15-L16` → after: `L141-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L141-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/134.js#L141-L149) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/134.js#L15-L16)

```diff
-         if ((0, os.g)(ts)) throw ts;
-         return console.error("Failed to get game, asking again", ts), await os.e.getGame(ss, Cs, !0)
+         Vb = {
+           error: rb
+         }
+       } finally {
+         try {
+           Yb && !Yb.done && (Qb = Hb.return) && Qb.call(Hb)
+         } finally {
+           if (Vb) throw Vb.error
+         }
```

#### 7. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L19-L22` → after: `L159-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L159-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/134.js#L159-L255) · [Before (L19-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/134.js#L19-L22)

```diff
-     async function Ps(ss) {
-       const Cs = await fetch(`${ks.clientSideServerUrls.s3Url}/${ss}`, {
-         headers: {
-           Accept: "application/json"
+     Object.create;
+     "function" === typeof SuppressedError && SuppressedError;
+     var Ab = new Map([
+       ["aac", "audio/aac"],
+       ["abw", "application/x-abiword"],
+       ["arc", "application/x-freearc"],
+       ["avif", "image/avif"],
+       ["avi", "video/x-msvideo"],
+       ["azw", "application/vnd.amazon.ebook"],
+       ["bin", "application/octet-stream"],
+       ["bmp", "image/bmp"],
+       ["bz", "application/x-bzip"],
+       ["bz2", "application/x-bzip2"],
+       ["cda", "application/x-cdf"],
+       ["csh", "application/x-csh"],
+       ["css", "text/css"],
+ ... (81 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L24-L27` → after: `L257-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L257-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/134.js#L257-L268) · [Before (L24-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/134.js#L24-L27)

```diff
-       });
-       if (404 === Cs.status || 403 === Cs.status) return null;
-       if (!Cs.ok) throw new Error(`Failed to download the texture pack (${Cs.status})`);
-       return await Cs.json()
+         return bb
+       }(bb);
+       if ("string" !== typeof Qb.path) {
+         var Yb = bb.webkitRelativePath;
+         Object.defineProperty(Qb, "path", {
+           value: "string" === typeof Lb ? Lb : "string" === typeof Yb && Yb.length > 0 ? Yb : bb.name,
+           writable: !1,
+           configurable: !1,
+           enumerable: !0
+         })
+       }
+       return Qb
```

#### 9. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L29-L41` → after: `L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/134.js#L270) · [Before (L29-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/134.js#L29-L41)

```diff
-   },
-   11201: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => Ds,
-       h: () => zs,
-       k: () => hs,
-       l: () => xs,
-       m: () => qs
-     });
-     var ks = ts(692),
-       os = ts(1455),
-       Es = ts(2118);
-     const Ps = 5e3;
+     var wb = [".DS_Store", "Thumbs.db"];
```

#### 10. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L44` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/134.js#L273) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/134.js#L44)

```diff
-       return ss.code !== ks.j.REQUEST_TO_MATCHMAKING || !0 === ss.debugResult.kC ? null : void 0 !== ss.debugResult.error ? (0, Es.d)(ss.debugResult.error) ? "unreachable" : null : ss.message === ks.l ? "noServer" : null
+       return "object" === typeof bb && null !== bb
```

#### 11. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L47-L53` → after: `L276-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L276-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/134.js#L276-L279) · [Before (L47-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/134.js#L47-L53)

```diff
-     function zs(ss, Cs) {
-       return os.e.errorWithCode(ss, ks.j.REQUEST_TO_MATCHMAKING, {
-         severity: "low",
-         ...void 0 !== Cs && Number.isFinite(Cs) ? {
-           retryAfterMs: Cs
-         } : {}
-       })
+     function Gb(bb) {
+       return ab(bb.target.files).map((function(bb) {
+         return Fb(bb)
+       }))
```

#### 12. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L57-L60` → after: `L283-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L283-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/134.js#L283-L316) · [Before (L57-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/134.js#L57-L60)

```diff
-       return os.e.errorWithCode(String(ss), ks.j.REQUEST_TO_MATCHMAKING, {
-         error: ss,
-         severity: "medium"
-       })
+       return Sb(this, void 0, void 0, (function() {
+         return rb(this, (function(Lb) {
+           switch (Lb.label) {
+             case 0:
+               return [4, Promise.all(bb.map((function(bb) {
+                 return bb.getFile()
+               })))];
+             case 1:
+               return [2, Lb.sent().map((function(bb) {
+                 return Fb(bb)
+               }))]
+           }
+         }))
+       }))
+     }
+ 
+ ... (18 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L65` → after: `L320-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L320-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/134.js#L320-L322) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/134.js#L65)

```diff
-       ps.add(ss)
+       return bb.filter((function(bb) {
+         return -1 === wb.indexOf(bb.name)
+       }))
```

#### 14. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L67-L69` → after: `L324-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L324-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/134.js#L324-L329) · [Before (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/134.js#L67-L69)

```diff
-     class Ds {
-       constructor(ss, Cs) {
-         this.joinSignal = ss, this.onWaiting = Cs, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, ps.has(ss) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
+ 
+     function ab(bb) {
+       if (null === bb) return [];
+       for (var Lb = [], Qb = 0; Qb < bb.length; Qb++) {
+         var Yb = bb[Qb];
+         Lb.push(Yb)
```

#### 15. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L71-L93` → after: `L331-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L331-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/134.js#L331-L405) · [Before (L71-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/134.js#L71-L93)

```diff
-       async waitToAskAgain(ss) {
-         let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-         if (this.joinSignal.aborted) return "left";
-         const ts = function(ss, Cs) {
-             let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
-             const ks = Math.min(Math.max(ss * 2 ** Cs, 2e3), 15e3);
-             return Math.round(ks * (.75 + .5 * ts()))
-           }(ss, null === Cs ? this.restartWaits : this.transientWaits),
-           ks = performance.now();
-         let os;
-         return null === Cs ? (this.deadline ??= ks + 18e4, os = this.deadline) : (this.transientDeadline ??= Cs + 6e4, os = this.transientDeadline), ks + ts > os ? "over" : (null === Cs ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, a … [truncated]
-           function(ss, Cs) {
-             if (Cs.aborted) return Promise.resolve(!1);
-             return new Promise((ts => {
-               const ks = () => {
-                   clearTimeout(os), ts(!1)
- ... (7 more removed lines; see GitHub link above)
+       return Lb
+     }
+ 
+     function lb(bb) {
+       if ("function" !== typeof bb.webkitGetAsEntry) return sb(bb);
+       var Lb = bb.webkitGetAsEntry();
+       return Lb && Lb.isDirectory ? zb(Lb) : sb(bb)
+     }
+ 
+     function Nb(bb) {
+       return bb.reduce((function(bb, Lb) {
+         return mb(mb([], fb(bb), !1), fb(Array.isArray(Lb) ? Nb(Lb) : [Lb]), !1)
+       }), [])
+     }
+ 
+     function sb(bb) {
+ ... (59 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L95` → after: `L407-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L407-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/134.js#L407-L429) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/134.js#L95)

```diff
-           }(ts, this.joinSignal) ? "again" : "left")
+           }))]
+         }))
+       }))
+     }
+     var gb = Qb(7011);
+ 
+     function Jb(bb) {
+       return function(bb) {
+         if (Array.isArray(bb)) return jb(bb)
+       }(bb) || function(bb) {
+         if ("undefined" !== typeof Symbol && null != bb[Symbol.iterator] || null != bb["@@iterator"]) return Array.from(bb)
+       }(bb) || ob(bb) || function() {
+         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+       }()
+     }
+ 
+ ... (7 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L97-L98` → after: `L431-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L431-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/134.js#L431-L441) · [Before (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/134.js#L97-L98)

```diff
-       placed() {
-         this.shownWaiting && this.onWaiting(!1)
+       return Qb
+     }
+ 
+     function Kb(bb) {
+       for (var Lb = 1; Lb < arguments.length; Lb++) {
+         var Qb = null != arguments[Lb] ? arguments[Lb] : {};
+         Lb % 2 ? eb(Object(Qb), !0).forEach((function(Lb) {
+           pb(bb, Lb, Qb[Lb])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(bb, Object.getOwnPropertyDescriptors(Qb)) : eb(Object(Qb)).forEach((function(Lb) {
+           Object.defineProperty(bb, Lb, Object.getOwnPropertyDescriptor(Qb, Lb))
+         }))
```

#### 18. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L101-L124` → after: `L445-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L445-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/134.js#L445-L472) · [Before (L101-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/134.js#L101-L124)

```diff
-     async function qs(ss, Cs, ts) {
-       let ks = ss,
-         Es = !1;
-       for (;;) {
-         var zs;
-         if (!ks.result.isError()) return ts.placed(), ks;
-         const ss = ks.result.asError(),
-           {
-             retryAfterMs: hs,
-             ...ps
-           } = ss.debugResult,
-           xs = void 0 === hs ? Os(ss) : null;
-         if (void 0 === hs && null === xs) return ks;
-         const Ds = await ts.waitToAskAgain(null !== hs && void 0 !== hs ? hs : Ps, null === xs ? null : null !== (zs = ks.askedAt) && void 0 !== zs ? zs : ks.at);
-         if ("left" === Ds) return null;
-         if ("over" === Ds) {
- ... (8 more removed lines; see GitHub link above)
+ 
+     function pb(bb, Lb, Qb) {
+       return Lb in bb ? Object.defineProperty(bb, Lb, {
+         value: Qb,
+         enumerable: !0,
+         configurable: !0,
+         writable: !0
+       }) : bb[Lb] = Qb, bb
+     }
+ 
+     function Mb(bb, Lb) {
+       return function(bb) {
+         if (Array.isArray(bb)) return bb
+       }(bb) || function(bb, Lb) {
+         var Qb = null == bb ? null : "undefined" !== typeof Symbol && bb[Symbol.iterator] || bb["@@iterator"];
+         if (null == Qb) return;
+ ... (12 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L127` → after: `L475-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L475-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/134.js#L475-L485) · [Before (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/134.js#L127)

```diff
-         Es ||= null !== xs, ks = await Cs("unreachable" === xs)
+         return Hb
+       }(bb, Lb) || ob(bb, Lb) || function() {
+         throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+       }()
+     }
+ 
+     function ob(bb, Lb) {
+       if (bb) {
+         if ("string" === typeof bb) return jb(bb, Lb);
+         var Qb = Object.prototype.toString.call(bb).slice(8, -1);
+         return "Object" === Qb && bb.constructor && (Qb = bb.constructor.name), "Map" === Qb || "Set" === Qb ? Array.from(bb) : "Arguments" === Qb || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Qb) ? jb(bb, Lb) : void 0
```

#### 20. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L130-L135` → after: `L488-L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L488-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/134.js#L488-L537) · [Before (L130-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/134.js#L130-L135)

```diff
-   },
-   44445: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       gamePackSource: () => os
-     });
-     var ks = ts(6861);
+ 
+     function jb(bb, Lb) {
+       (null == Lb || Lb > bb.length) && (Lb = bb.length);
+       for (var Qb = 0, Yb = new Array(Lb); Qb < Lb; Qb++) Yb[Qb] = bb[Qb];
+       return Yb
+     }
+     var Ib = "file-invalid-type",
+       Eb = "file-too-large",
+       Ob = "file-too-small",
+       Bb = "too-many-files",
+       hb = function(bb) {
+         bb = Array.isArray(bb) && 1 === bb.length ? bb[0] : bb;
+         var Lb = Array.isArray(bb) ? "one of ".concat(bb.join(", ")) : bb;
+         return {
+           code: Ib,
+           message: "File type must be ".concat(Lb)
+ ... (34 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L138-L141` → after: `L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/134.js#L540) · [Before (L138-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/134.js#L138-L141)

```diff
-       return {
-         packKey: async Cs => (await (0, ks.e)(ss, Cs)).customTexturePackKey,
-         fetchPack: ks.b
-       }
+       return void 0 !== bb && null !== bb
```

#### 22. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L163-L164` → after: `L543-L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L543-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/134.js#L543-L544) · [Before (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/134.js#L163-L164)

```diff
-     function qs() {
-       if (Ps.featureFlags.useTurnstile) throw new ps.TurnstilePageError
+     function Wb(bb) {
+       return "function" === typeof bb.isPropagationStopped ? bb.isPropagationStopped() : "undefined" !== typeof bb.cancelBubble && bb.cancelBubble
```

#### 23. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L167-L170` → after: `L547-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L547-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/134.js#L547-L550) · [Before (L167-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/134.js#L167-L170)

```diff
-     function fs() {
-       return (0, hs.fetchAnonymousUserContext)(!0, {
-         canPrompt: !1
-       }).catch((ss => (console.warn("the guest context didn't load", ss), null)))
+     function Db(bb) {
+       return bb.dataTransfer ? Array.prototype.some.call(bb.dataTransfer.types, (function(bb) {
+         return "Files" === bb || "application/x-moz-file" === bb
+       })) : !!bb.target && !!bb.target.files
```

#### 24. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L172-L178` → after: `L552-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L552-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/134.js#L552-L563) · [Before (L172-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/134.js#L172-L178)

```diff
-     async function Hs(ss, Cs, ts, ks) {
-       try {
-         const os = await ts;
-         if (null === os) return void console.warn(`the texture pack step for ${ss} has no guest context: the pack in play stays`);
-         await Cs.packForGame(ss, (0, xs.gamePackSource)(os), ks)
-       } catch (os) {
-         console.warn(`the texture pack step for ${ss} failed: the pack in play stays`, os)
+ 
+     function Ub(bb) {
+       bb.preventDefault()
+     }
+ 
+     function Zb() {
+       for (var bb = arguments.length, Lb = new Array(bb), Qb = 0; Qb < bb; Qb++) Lb[Qb] = arguments[Qb];
+       return function(bb) {
+         for (var Qb = arguments.length, Yb = new Array(Qb > 1 ? Qb - 1 : 0), Vb = 1; Vb < Qb; Vb++) Yb[Vb - 1] = arguments[Vb];
+         return Lb.some((function(Lb) {
+           return !Wb(bb) && Lb && Lb.apply(void 0, [bb].concat(Yb)), Wb(bb)
+         }))
```

#### 25. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L181-L212` → after: `L566-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L566-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/134.js#L566-L602) · [Before (L181-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/134.js#L181-L212)

```diff
-     async function Ts(ss, Cs, ts, ks) {
-       qs();
-       const os = fs();
-       return await ts(((Cs, ts) => Hs(ss, Cs, os, ts))), Ss(ss, Cs, ks(), await os)
-     }
-     let Ms = null,
-       ws = null;
-     async function Xs() {
-       if ((null === Ms || Ms.hasExpired()) && (ws ??= (0, hs.fetchAnonymousUserContext)(!0, {
-           canPrompt: !1
-         }).then((ss => {
-           Ms = ss
-         })).finally((() => {
-           ws = null
-         })), await ws), null === Ms) throw new Error("no guest context to post as");
-       return Ms.getMetricsCookies()
- ... (16 more removed lines; see GitHub link above)
+ 
+     function nb(bb) {
+       return "audio/*" === bb || "video/*" === bb || "image/*" === bb || "text/*" === bb || /\w+\/[-+.\w]+/g.test(bb)
+     }
+ 
+     function vb(bb) {
+       return /^.*\.[\w]+$/.test(bb)
+     }
+     var Rb = ["children"],
+       db = ["open"],
+       bL = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
+       LL = ["refKey", "onChange", "onClick"];
+ 
+     function QL(bb) {
+       return function(bb) {
+         if (Array.isArray(bb)) return HL(bb)
+ ... (21 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L214-L217` → after: `L604-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L604-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/134.js#L604-L606) · [Before (L214-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/134.js#L214-L217)

```diff
-             const Ps = await Es.e.matchmakePlayer(ss, Cs, ts, (0, Os.c)(), os);
-             hs = "gameServerHost" in Ps ? ks.e.value(Ps) : (0, zs.h)(Ps.failReason)
-           } catch (xs) {
-             hs = (0, zs.k)(xs)
+             Sb || null == Qb.return || Qb.return()
+           } finally {
+             if (rb) throw Vb
```

#### 27. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L219-L222` → after: `L608-L835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L608-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/134.js#L608-L835) · [Before (L219-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/134.js#L219-L222)

```diff
-           return {
-             result: hs,
-             at: performance.now(),
-             askedAt: Ps
+         }
+         return Hb
+       }(bb, Lb) || VL(bb, Lb) || function() {
+         throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+       }()
+     }
+ 
+     function VL(bb, Lb) {
+       if (bb) {
+         if ("string" === typeof bb) return HL(bb, Lb);
+         var Qb = Object.prototype.toString.call(bb).slice(8, -1);
+         return "Object" === Qb && bb.constructor && (Qb = bb.constructor.name), "Map" === Qb || "Set" === Qb ? Array.from(bb) : "Arguments" === Qb || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Qb) ? HL(bb, Lb) : void 0
+       }
+     }
+ 
+     function HL(bb, Lb) {
+ ... (212 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L224-L243` → after: `L837-L1004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L837-L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/134.js#L837-L1004) · [Before (L224-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/134.js#L224-L243)

```diff
-         }, Ps = new zs.d((new AbortController).signal, (() => {})), hs = await (0, zs.m)(await os(!1), os, Ps);
-         if (!hs.result.isError()) return hs.result.getValue();
-         const ps = hs.result.asError(),
-           {
-             error: xs
-           } = ps.debugResult;
-         if (xs instanceof Error) throw xs;
-         if (void 0 !== xs) throw new Error(ps.message);
-         throw new Error(`matchmaking refused: ${ps.message}`)
-       }(ps, Cs, ss), fs = performance.now(), Hs = os.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(xs.gameServerHost);
-       if (Hs.isError()) throw new Error(`no socket URL for ${xs.gameServerHost}: ${Hs.asError().message}`);
-       const Ts = {
-         endpoint: Hs.getValue(),
-         gameNameWithVariation: xs.gameNameWithVariation,
-         lobbyName: xs.lobbyName
-       };
- ... (4 more removed lines; see GitHub link above)
+       }), [Bb, db, Eb, VL]);
+       var SL = (0, Yb.useRef)([]),
+         AL = function(bb) {
+           Ob.current && Ob.current.contains(bb.target) || (bb.preventDefault(), SL.current = [])
+         };
+       (0, Yb.useEffect)((function() {
+         return Nb && (document.addEventListener("dragover", Ub, !1), document.addEventListener("drop", AL, !1)),
+           function() {
+             Nb && (document.removeEventListener("dragover", Ub), document.removeEventListener("drop", AL))
+           }
+       }), [Ob, Nb]), (0, Yb.useEffect)((function() {
+         return !Vb && lb && Ob.current && Ob.current.focus(),
+           function() {}
+       }), [Ob, lb, Vb]);
+       var XL = (0, Yb.useCallback)((function(bb) {
+           gb ? gb(bb) : console.error(bb)
+ ... (152 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L245-L246` → after: `L1006-L1111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R1006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L1006-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/134.js#L1006-L1111) · [Before (L245-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/134.js#L245-L246)

```diff
-         matchedAt: fs,
-         freshMs: Ds.d
+         eL = function(bb) {
+           return xb ? null : JL(bb)
+         },
+         KL = function(bb) {
+           return zb ? null : JL(bb)
+         },
+         pL = function(bb) {
+           Pb && bb.stopPropagation()
+         },
+         ML = (0, Yb.useMemo)((function() {
+           return function() {
+             var bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
+               Lb = bb.refKey,
+               Qb = void 0 === Lb ? "ref" : Lb,
+               Yb = bb.role,
+               Hb = bb.onKeyDown,
+ ... (90 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/135.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/135.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13)

#### 1. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L4-L7` → after: `L4-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L4-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/135.js#L4-L446) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/135.js#L4-L7)

```diff
-   6861: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       b: () => Ps,
-       e: () => Es
+   7038: (bb, Lb, Qb) => {
+     function Yb(bb) {
+       return Yb = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(bb) {
+         return typeof bb
+       } : function(bb) {
+         return bb && "function" == typeof Symbol && bb.constructor === Symbol && bb !== Symbol.prototype ? "symbol" : typeof bb
+       }, Yb(bb)
+     }
+     Object.defineProperty(Lb, "__esModule", {
+       value: !0
+     }), Lb.default = void 0;
+     var Vb = Fb(Qb(1385)),
+       Hb = function(bb, Lb) {
+         if (!Lb && bb && bb.__esModule) return bb;
+         if (null === bb || "object" !== Yb(bb) && "function" !== typeof bb) return {
+           default: bb
+ ... (427 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L9-L28` → after: `L448-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L448-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/135.js#L448-L449) · [Before (L9-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/135.js#L9-L28)

```diff
-     var ks = ts(1438),
-       os = ts(1824);
-     async function Es(ss, Cs) {
-       try {
-         return await os.e.getGame(ss, Cs, !0)
-       } catch (ts) {
-         if ((0, os.g)(ts)) throw ts;
-         return console.error("Failed to get game, asking again", ts), await os.e.getGame(ss, Cs, !0)
-       }
-     }
-     async function Ps(ss) {
-       const Cs = await fetch(`${ks.clientSideServerUrls.s3Url}/${ss}`, {
-         headers: {
-           Accept: "application/json"
-         }
-       });
- ... (4 more removed lines; see GitHub link above)
+     var xb = sb;
+     Lb.default = xb
```

#### 3. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L30` → after: `L451-L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L451-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/135.js#L451-L518) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/135.js#L30)

```diff
-   44445: (ss, Cs, ts) => {
+   7034: (bb, Lb, Qb) => {
+     var Yb;
+     Lb.b = void 0;
+     var Vb = ((Yb = Qb(7038)) && Yb.__esModule ? Yb : {
+       default: Yb
+     }).default;
+     Lb.b = Vb
+   },
+   7054: (bb, Lb) => {
+     Object.defineProperty(Lb, "__esModule", {
+       value: !0
+     }), Lb.capitalize = function(bb) {
+       return bb.charAt(0).toUpperCase() + bb.substr(1)
+     }, Lb.clamp = function(bb, Lb, Qb) {
+       return Math.min(Math.max(bb, Lb), Qb)
+     }
+ ... (52 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L32` → after: `L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/135.js#L520) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/135.js#L32)

```diff
-       gamePackSource: () => os
+       default: () => Pb
```

#### 5. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L34-L36` → after: `L522-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L522-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/135.js#L522-L701) · [Before (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/135.js#L34-L36)

```diff
-     var ks = ts(6861);
- 
-     function os(ss) {
+     var Yb = function() {
+         if ("undefined" !== typeof Map) return Map;
+ 
+         function bb(bb, Lb) {
+           var Qb = -1;
+           return bb.some((function(bb, Yb) {
+             return bb[0] === Lb && (Qb = Yb, !0)
+           })), Qb
+         }
+         return function() {
+           function Lb() {
+             this.__entries__ = []
+           }
+           return Object.defineProperty(Lb.prototype, "size", {
+             get: function() {
+               return this.__entries__.length
+ ... (164 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L38-L41` → after: `L703-L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L703-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/135.js#L703-L799) · [Before (L38-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/135.js#L38-L41)

```diff
-         packKey: async Cs => (await (0, ks.e)(ss, Cs)).customTexturePackKey,
-         fetchPack: ks.b
-       }
-     }
+         x: bb,
+         y: Lb,
+         width: Qb,
+         height: Yb
+       }
+     }
+     var lb = function() {
+         function bb(bb) {
+           this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = ab(0, 0, 0, 0), this.target = bb
+         }
+         return bb.prototype.isActive = function() {
+           var bb = ib(this.target);
+           return this.contentRect_ = bb, bb.width !== this.broadcastWidth || bb.height !== this.broadcastHeight
+         }, bb.prototype.broadcastRect = function() {
+           var bb = this.contentRect_;
+           return this.broadcastWidth = bb.width, this.broadcastHeight = bb.height, bb
+ ... (81 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/136.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/136.js` (45 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036)

#### 1. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/136.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/136.js#L2)

```diff
- export const ids = [136];
+ export const ids = [136, 141];
```

#### 2. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L4` → after: `L4-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L4-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/136.js#L4-L54) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/136.js#L4)

```diff
-   6876: (ss, Cs, ts) => {
+   7e3: (bb, Lb, Qb) => {
+     var Yb = Qb(7006);
+ 
+     function Vb() {}
+ 
+     function Hb() {}
+     Hb.resetWarningCache = Vb, bb.exports = function() {
+       function bb(bb, Lb, Qb, Vb, Hb, Sb) {
+         if (Sb !== Yb) {
+           var rb = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
+           throw rb.name = "Invariant Violation", rb
+         }
+       }
+ 
+       function Lb() {
+         return bb
+ ... (35 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L6-L9` → after: `L56-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/136.js#L56-L57) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/136.js#L6-L9)

```diff
-       d: () => fs,
-       f: () => As,
-       j: () => Hs,
-       k: () => Xs
+       b: () => Ab,
+       c: () => mb
```

#### 4. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L11-L21` → after: `L59-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L59-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/136.js#L59-L68) · [Before (L11-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/136.js#L11-L21)

```diff
-     var ks = ts(49),
-       os = ts(6885),
-       Es = ts(5747),
-       Ps = ts(1649),
-       Os = ts(4910),
-       zs = ts(1325),
-       hs = ts.n(zs),
-       ps = ts(1636),
-       xs = ts(2083),
-       Ds = ts(6905),
-       qs = ts(1516);
+     var Yb = Qb(73),
+       Vb = Qb(1811),
+       Hb = Qb(1477),
+       Sb = Qb(111),
+       rb = Qb(5178),
+       fb = Qb(1569);
+ 
+     function mb() {
+       return !(0, Sb.isMobile)()
+     }
```

#### 5. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L31` → after: `L73-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/136.js#L73-L74) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/136.js#L31)

```diff
-         note: ps
+         openFolderPicker: Qb,
+         onFiles: Sb
```

#### 6. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L34-L65` → after: `L80-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L80-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/136.js#L80-L100) · [Before (L34-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/136.js#L34-L65)

```diff
-         "aria-disabled": zs || void 0,
-         "data-pad-focusable": !0,
-         className: hs()("SettingBox CheckboxContainer", {
-           [Os]: Os,
-           SettingBoxDisabled: zs
-         }),
-         onClick: () => {
-           zs || ts(!ks)
-         },
-         children: [(0, qs.jsxs)("div", {
-           className: "CheckboxInputAndText",
-           children: [(0, qs.jsx)("label", {
-             className: "CheckboxClickableLabel",
-             children: (0, qs.jsx)(Es.d, {
-               className: "SettingsCheckbox",
-               checked: ks,
- ... (16 more removed lines; see GitHub link above)
+         className: "PackPickButtons",
+         "data-pad-mouse-only": !0,
+         children: [(0, fb.jsx)("input", {
+           ref: Fb,
+           type: "file",
+           accept: ".zip,application/zip",
+           hidden: !0,
+           onChange: function(bb) {
+             const Lb = Array.from(bb.target.files);
+             bb.target.value = "", Sb(Lb)
+           }
+         }), mb() && (0, fb.jsx)(Vb.e, {
+           disabled: Lb,
+           onClick: Qb,
+           children: Ab("general:chooseFolder")
+         }), (0, fb.jsx)(Vb.e, {
+ ... (5 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L72-L87` → after: `L124-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L124-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/136.js#L124-L126) · [Before (L72-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/136.js#L72-L87)

```diff
-         name: Cs,
-         onChange: ts,
-         min: os,
-         max: Es,
-         step: Os,
-         initValue: zs,
-         circleInfoText: ps,
-         format: xs,
-         className: Ds,
-         padStep: fs,
-         disabled: Hs = !1,
-         selectableMax: Ts,
-         cappedNote: Ms,
-         note: Xs,
-         onChangeComplete: As,
-         labelAction: Ss
+         diagnostics: Lb,
+         more: Qb = 0,
+         t: Yb
```

#### 8. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L89-L132` → after: `L128-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L128-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/136.js#L128-L150) · [Before (L89-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/136.js#L89-L132)

```diff
-       const [us, ns] = (0, ks.useState)(zs), vs = (0, ks.useRef)(zs);
-       (0, ks.useEffect)((() => {
-         vs.current = zs, ns(zs)
-       }), [zs]);
-       const ls = void 0 !== Ts && Ts < Es,
-         Vs = ls ? {
-           "--slider-selectable": (Ts - os) / (Es - os)
-         } : void 0,
-         Gs = ls && Ms ? Ms : Xs,
-         as = (0, qs.jsxs)("div", {
-           className: "SliderText",
-           children: [`${Cs}: ${xs?xs(us):us}`, ps && (0, qs.jsx)(Ps.c, {
-             className: "SettingsTextInputCircleInfo",
-             hoverInfo: ps
-           })]
-         });
- ... (28 more removed lines; see GitHub link above)
+       return (0, Hb.jsxs)("ul", {
+         className: "ShaderPackDiagnostics",
+         children: [Lb.map(((bb, Lb) => {
+           const Qb = (0, Vb.e)(bb),
+             rb = function(bb, Lb) {
+               const Qb = (0, Vb.b)(null !== bb && void 0 !== bb ? bb : []);
+               if (0 === Qb.length) return null;
+               return Qb.map((bb => bb.map((bb => Lb(Sb[bb]))).join(", "))).join("; ")
+             }(bb.variants, Yb);
+           return (0, Hb.jsxs)("li", {
+             children: [Qb && (0, Hb.jsx)("span", {
+               className: "ShaderPackDiagnosticLocation",
+               children: Qb
+             }), bb.message, rb && (0, Hb.jsx)("span", {
+               className: "ShaderPackDiagnosticVariants",
+               children: Yb("shaderPack:onlyIn", {
+ ... (7 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L283-L286` → after: `L160-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L160-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/136.js#L160-L161) · [Before (L283-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/136.js#L283-L286)

```diff
-         options: ts,
-         value: ks,
-         onChange: os,
-         circleInfoText: Es
+         diagnostics: Vb,
+         t: Sb
```

#### 10. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L288-L289` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/136.js#L163) · [Before (L288-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/136.js#L288-L289)

```diff
-       return (0, qs.jsxs)("div", {
-         className: "SettingBox SegmentedSettingRow",
+       return 0 === Vb.length ? null : (0, Hb.jsxs)(Hb.Fragment, {
```

#### 11. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L291-L300` → after: `L165-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L165-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/136.js#L165-L171) · [Before (L291-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/136.js#L291-L300)

```diff
-           className: "SliderText",
-           children: [Cs, Es && (0, qs.jsx)(Ps.c, {
-             className: "SettingsTextInputCircleInfo",
-             hoverInfo: Es
-           })]
-         }), (0, qs.jsx)(Os.c, {
-           ariaLabel: Cs,
-           options: ts,
-           value: ks,
-           onChange: os
+           className: Lb,
+           children: [(0, Hb.jsx)(Yb.b, {
+             name: "triangle-exclamation"
+           }), " ", Sb(Qb)]
+         }), (0, Hb.jsx)(rb, {
+           diagnostics: Vb,
+           t: Sb
```

#### 12. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L305-L307` → after: `L176-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L176-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/136.js#L176-L179) · [Before (L305-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/136.js#L305-L307)

```diff
-   8599: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       default: () => sC
+   8620: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Tb,
+       f: () => kb
```

#### 13. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L309-L328` → after: `L181-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L181-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/136.js#L181-L182) · [Before (L309-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/136.js#L309-L328)

```diff
-     var ks = ts(49),
-       os = ts(1853),
-       Es = ts(8486),
-       Ps = ts(380),
-       Os = ts(404),
-       zs = ts(1879),
-       hs = ts(1778),
-       ps = ts(1839),
-       xs = ts(1766),
-       Ds = ts(1649),
-       qs = ts(1960),
-       fs = ts(4168),
-       Hs = ts(4285),
-       Ts = ts(5995),
-       Ms = ts(1343),
-       ws = ts(1824),
- ... (4 more removed lines; see GitHub link above)
+     var Yb = Qb(73),
+       Vb = Qb(1385),
```

#### 14. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L330-L336` → after: `L184-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L184-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/136.js#L184-L192) · [Before (L330-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/136.js#L330-L336)

```diff
-       vs = ts(1679),
-       ls = ts(1636),
-       Vs = ts(8484),
-       Gs = ts(1516);
-     const as = (0, ks.lazy)((() => Promise.all([ts.e(130), ts.e(99), ts.e(158), ts.e(156), ts.e(137)]).then((() => ts(8521))).then((ss => ({
-       default: ss.ShaderPackPublishForm
-     })))));
+       Sb = Qb(6988),
+       rb = Qb(1821),
+       fb = Qb(1729),
+       mb = Qb(1477),
+       Ab = Qb(8628),
+       Fb = Qb(5238),
+       wb = Qb(7066),
+       Xb = Qb(7070),
+       Gb = Qb(1569);
```

#### 15. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L340-L342` → after: `L196-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L196-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/136.js#L196-L198) · [Before (L340-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/136.js#L340-L342)

```diff
-         details: Cs,
-         owner: ts,
-         onChanged: os
+         busy: Lb,
+         disabled: Qb,
+         onFiles: Yb
```

#### 16. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L346-L477` → after: `L202-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L202-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/136.js#L202-L234) · [Before (L346-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/136.js#L346-L477)

```diff
-       } = (0, As.F)(), Os = (0, ps.useNavigatePreserveSearch)(), {
-         userContext: zs
-       } = (0, Ms.b)(), [Ds, qs] = (0, ks.useState)(!1), [fs, Hs] = (0, ks.useState)(null), [Ts, Xs] = (0, ks.useState)(!1), {
-         packId: Ss,
-         name: us,
-         description: Fs,
-         live: Bs
-       } = Cs;
-       async function bs(ss) {
-         let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : os;
-         qs(!0), Hs(null);
-         try {
-           await ss(), Cs()
-         } catch (ts) {
-           console.error("Failed to change a shader pack", ts), Hs((0, Vs.u)(ts, Ps, "shaderPackListing:ownerActionFailed"))
-         } finally {
- ... (116 more removed lines; see GitHub link above)
+       } = (0, mb.F)(), {
+         getRootProps: Ab,
+         getInputProps: Fb,
+         isDragActive: wb,
+         open: Tb
+       } = (0, Sb.c)({
+         onDrop: Yb,
+         noClick: !0,
+         noKeyboard: !0,
+         useFsAccessApi: !1,
+         disabled: Qb
+       });
+       return (0, Gb.jsxs)("div", {
+         ...Ab({
+           className: Hb()("ShaderPackDropZone", {
+             ActiveDrag: wb,
+ ... (17 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L479-L484` → after: `L236-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L236-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/136.js#L236-L237) · [Before (L479-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/136.js#L479-L484)

```diff
-             onClick: () => {
-               bs((() => ws.e.setShaderPackBanned(zs, Ss, !ts.isBanned)))
-             },
-             children: [(0, Gs.jsx)(vs.c, {
-               name: ts.isBanned ? "circle-check" : "ban"
-             }), " ", ts.isBanned ? "Unban" : "Ban"]
+             openFolderPicker: Tb,
+             onFiles: Yb
```

#### 18. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L516-L581` → after: `L246-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L246-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/136.js#L246-L260) · [Before (L516-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/136.js#L516-L581)

```diff
-       } = (0, As.F)(), [os] = (0, Ls.j)(), [Ps, Os] = (0, ks.useState)(os), [zs, hs] = (0, ks.useState)(!1), [ps, xs] = (0, ks.useState)(!1), {
-         s3Url: Ds
-       } = Rs.clientSideServerUrls, {
-         width: qs,
-         height: fs
-       } = Es.x.large, Hs = (0, Es.B)(Ds, Cs, Ps, "large"), {
-         renderVersion: Ts
-       } = Cs;
-       return (0, Gs.jsxs)("div", {
-         className: "ShaderPackPreviews",
-         children: [(0, Gs.jsx)(Us.d, {
-           selected: Ps,
-           onSelect: ss => {
-             Os(ss), hs(!1)
-           },
-           imageUrl: ss => (0, Es.B)(Ds, Cs, ss, "thumb")
- ... (50 more removed lines; see GitHub link above)
+       } = (0, mb.F)(), [Qb, Vb] = (0, Yb.useState)(!1), [Hb, Sb] = (0, Yb.useState)(null), rb = (0, Yb.useRef)(!1);
+       return {
+         loading: Qb,
+         error: Hb,
+         setError: Sb,
+         onFiles: async function(Qb) {
+           if (!rb.current) {
+             rb.current = !0, Vb(!0), Sb(null);
+             try {
+               await bb(await (0, Ab.d)(Qb))
+             } catch (Yb) {
+               Yb instanceof Fb.e ? Sb((0, wb.i)(Lb, Yb.translationKey, Yb.params)) : (console.error("Failed to load the shader pack", Yb), Sb(Lb("shaderPack:unexpectedError")))
+             } finally {
+               rb.current = !1, Vb(!1)
+             }
```

#### 19. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L583-L584` → after: `L262-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L262-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/136.js#L262-L263) · [Before (L583-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/136.js#L583-L584)

```diff
-         })]
-       })
+         }
+       }
```

#### 20. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L587-L618` → after: `L275-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L275-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/136.js#L275-L279) · [Before (L587-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/136.js#L587-L618)

```diff
-     function Ws(ss) {
-       let {
-         fullUrl: Cs,
-         largeUrl: ts,
-         alt: os,
-         onClose: Es
-       } = ss;
-       const Ps = (0, ks.useRef)(null);
-       return (0, cs.n)("popup", Ps, Es), (0, ks.useEffect)((() => {
-         function ss(ss) {
-           "Escape" === ss.key && (ss.stopPropagation(), Es())
-         }
-         return window.addEventListener("keydown", ss, !0), () => {
-           window.removeEventListener("keydown", ss, !0)
-         }
-       }), [Es]), (0, Bs.createPortal)((0, Gs.jsxs)("div", {
- ... (16 more removed lines; see GitHub link above)
+     function Hb(bb, Lb) {
+       let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const Yb = {};
+       for (const Vb in Qb) Yb[Vb] = `\0${Vb}\0`;
+       return bb(Lb, Yb).replace(/\0(\w+)\0/g, ((bb, Lb) => Qb[Lb]))
```

#### 21. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L623-L637` → after: `L283-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L283-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/136.js#L283-L284) · [Before (L623-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/136.js#L623-L637)

```diff
-       let {
-         item: Cs,
-         packUrl: ts,
-         baselineUrl: os
-       } = ss;
-       const {
-         t: Ps
-       } = (0, As.F)(), [Os, zs] = (0, ks.useState)(50), hs = (0, ks.useRef)(!1), ps = (0, ks.useRef)(null), {
-         width: xs,
-         height: Ds
-       } = Es.x.large;
- 
-       function qs(ss) {
-         zs((Cs => (0, bs.d)(Cs + ss, 0, 100)))
-       }
+       return null === bb.file ? null : bb.line > 0 ? `${bb.file}:${bb.line}` : bb.file
+     }
```

#### 22. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L639-L704` → after: `L286-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L286-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/136.js#L286-L290) · [Before (L639-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/136.js#L639-L704)

```diff
-       function fs(ss) {
-         const Cs = ss.currentTarget.getBoundingClientRect();
-         zs((0, bs.d)((ss.clientX - Cs.left) / Cs.width * 100, 0, 100))
-       }
-       return (0, Ks.h)(ps, {
-         adjust: ss => {
-           qs(ss * is)
-         },
-         setFraction: ss => {
-           zs(100 * ss)
-         },
-         endDrag: () => {}
-       }), (0, Gs.jsxs)("div", {
-         ref: ps,
-         className: "ShaderPackCompare",
-         "data-pad-slider": "",
- ... (50 more removed lines; see GitHub link above)
+     function rb(bb) {
+       const Lb = new Map(bb.map((bb => [fb(bb).join("."), bb])));
+       if (0 === Lb.size) return [];
+       const Qb = Ab([...Lb.values()]);
+       return 0 === Qb[0].length ? [] : Qb
```

#### 23. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L708-L721` → after: `L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/136.js#L294) · [Before (L708-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/136.js#L708-L721)

```diff
-       let {
-         side: Cs,
-         onClick: ts,
-         children: ks
-       } = ss;
-       return (0, Gs.jsx)("button", {
-         type: "button",
-         className: `ShaderPackStageButton ${Cs}`,
-         onClick: ts,
-         children: (0, Gs.jsx)("span", {
-           className: "ShaderPackStageButtonFace SmallTextBold",
-           children: ks
-         })
-       })
+       return Vb.map((Lb => Lb(bb)))
```

#### 24. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L723-L734` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/136.js#L296) · [Before (L723-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/136.js#L723-L734)

```diff
-     var Qs = ts(6876),
-       Is = ts(955),
-       Ys = ts(1116),
-       ds = ts(4570);
-     const es = {
-       compiler: "shaderPack:compilerUnavailable",
-       download: "shaderPackListing:useDownloadFailed",
-       apiVersion: "shaderPackListing:useOtherApiVersion",
-       invalid: "shaderPackListing:useInvalid",
-       errors: "shaderPackListing:useFailsHere",
-       save: "shaderPack:saveFailed"
-     };
+     const mb = Vb.map((bb => new Set(Yb.e.map(bb)).size));
```

#### 25. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L737-L780` → after: `L299-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L299-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/136.js#L299-L307) · [Before (L737-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/136.js#L737-L780)

```diff
-       const {
-         userContext: Cs
-       } = (0, Ms.b)(), [os, Es] = (0, ks.useState)(null), [Ps, Os] = (0, ks.useState)(!1), [zs, hs] = (0, ks.useState)(!1), [ps, xs] = (0, ks.useState)(null), Ds = null === ss || void 0 === ss ? void 0 : ss.packId, qs = null === ss || void 0 === ss ? void 0 : ss.sourceHash;
-       return (0, ks.useEffect)((() => {
-         if (Os(!1), xs(null), void 0 === Ds) return;
-         let ss = !1;
-         return Promise.all([(0, Xs.hasUsableWebGpuAdapter)(), (0, ds.g)()]).then((Cs => {
-           let [ts, ks] = Cs;
-           var os;
-           ss || (Es(ts), Os((null === ks || void 0 === ks || null === (os = ks.listing) || void 0 === os ? void 0 : os.packId) === Ds && ks.listing.sourceHash === qs))
-         })).catch((Cs => {
-           console.error("Failed to check whether this shader pack can be used", Cs), ss || Es(!1)
-         })), () => {
-           ss = !0
-         }
-       }), [Ds, qs]), {
- ... (28 more removed lines; see GitHub link above)
+       const Lb = Vb.map((Lb => new Set(bb.map(Lb)))),
+         Qb = Lb.reduce(((bb, Lb) => bb * Lb.size), 1),
+         Yb = Lb.every(((bb, Lb) => 1 === bb.size || bb.size === mb[Lb]));
+       if (Qb === bb.length && Yb) return [Vb.filter(((bb, Qb) => 1 === Lb[Qb].size)).map((Lb => Lb(bb[0])))];
+       let Hb = null;
+       for (let Sb = 0; Sb < Vb.length; Sb++) {
+         if (1 === Lb[Sb].size) continue;
+         const Qb = Fb(bb, Vb[Sb]).flatMap(Ab);
+         (null === Hb || Qb.length < Hb.length) && (Hb = Qb)
```

#### 26. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L786` → after: `L346-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L346-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/136.js#L346-L347) · [Before (L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/136.js#L786)

```diff
-         packUse: Cs
+         existing: lb,
+         onPublished: sb
```

#### 27. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L828-L844` → after: `L354-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L354-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/136.js#L354-L373) · [Before (L828-L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/136.js#L828-L844)

```diff
-       } = (0, Ms.b)(), [Ds, fs] = (0, ks.useState)(null), [Hs, Xs] = (0, ks.useState)(null), [Ss, us] = (0, ks.useState)(0), ns = (0, ks.useRef)(0);
- 
-       function vs() {
-         var ss;
-         null !== (ss = (0, ps.getPreviousLocation)()) && void 0 !== ss && ss.startsWith(Vs.L) ? ts(-1) : ts(Vs.L)
-       }(0, Ts.d)(vs), (0, Ls.d)(), (0, ks.useEffect)((() => {
-         if (Os || void 0 === Es) return;
-         const ss = ++ns.current;
-         Xs(null), ws.e.getShaderPack(Ps, Es).then((Cs => {
-           ns.current === ss && fs(Cs)
-         })).catch((Cs => {
-           ns.current === ss && (console.error("Failed to get the shader pack", Cs), fs(null), Xs({
-             error: Cs
-           }))
-         }))
-       }), [Es, Ps, Os, Ss]);
- ... (1 more removed lines; see GitHub link above)
+       } = (0, Ab.e)(), [Jb, eb] = (0, Yb.useState)(null), [Kb, pb] = (0, Yb.useState)(0), [Mb, ob] = (0, Yb.useState)(null !== (Lb = null === lb || void 0 === lb ? void 0 : lb.name) && void 0 !== Lb ? Lb : ""), jb = (0, Yb.useRef)(Mb), Ib = (0, Yb.useRef)(""), Eb = bb => {
+         jb.current = bb, ob(bb)
+       }, [Ob, Bb] = (0, Yb.useState)(null !== (Qb = null === lb || void 0 === lb ? void 0 : lb.description) && void 0 !== Qb ? Qb : ""), hb = (0, Yb.useRef)(Ob), tb = (0, Yb.useRef)(""), Cb = bb => {
+         hb.current = bb, Bb(bb)
+       }, [qb, ub] = (0, Yb.useState)(!1), {
+         loading: cb,
+         error: yb,
+         setError: Wb,
+         onFiles: Db
+       } = (0, wb.f)((async bb => {
+         const Lb = await (0, Tb.loadPageShaderPackCompiler)();
+         if (!Lb) return void Wb(zb("shaderPack:compilerUnavailable"));
+         const Qb = await (0, kb.g)(Lb, bb.files, !1);
+         if (eb({
+             pack: bb,
+             validation: Qb,
+ ... (4 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L846-L869` → after: `L375-L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L375-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/136.js#L375-L406) · [Before (L846-L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/136.js#L846-L869)

```diff
-         },
-         as = (null === Ds || void 0 === Ds ? void 0 : Ds.packId) === Es ? Ds : null,
-         Bs = (0, Ls.k)(),
-         bs = Ns(null !== (ss = null === as || void 0 === as ? void 0 : as.live) && void 0 !== ss ? ss : null),
-         cs = null !== as && void 0 !== as && as.live ? (0, Gs.jsx)(CC, {
-           item: as.live,
-           favourites: Bs,
-           packUse: bs
-         }) : null;
-       return (0, Gs.jsxs)("article", {
-         className: "ShaderPackInformation AnimFadeIn",
-         children: [null !== as && (0, Gs.jsx)(qs.c, {
-           meta: (0, zs.S)(as.name)
-         }), (0, Gs.jsx)(xs.b, {
-           onClick: vs,
-           children: Cs("shaderPackListing:backToPacks")
- ... (8 more removed lines; see GitHub link above)
+         }
+       })), Ub = !gb && !Pb.isLoggedIn() && !Hb.d.offlineMode, Zb = Mb.trim(), nb = Zb.length < Vb.K, vb = null !== Jb && !1 !== (null === (Fb = Jb.validation) || void 0 === Fb ? void 0 : Fb.ok) && !cb && !nb && !Ub && !gb;
+       return (0, ab.jsxs)("div", {
+         className: "ShaderPackPublishForm",
+         children: [(0, ab.jsx)("p", {
+           className: "ShaderPackPublishIntro",
+           children: lb ? zb("shaderPackListing:uploadIntro", {
+             minutes: String(Vb.P / 6e4)
+           }) : zb("shaderPackListing:publishIntro")
+         }), (0, ab.jsx)(xb, {}), Ub && (0, ab.jsx)("div", {
+           className: "ShaderPackPublishNote Warning",
+           children: zb("shaderPackListing:publishNeedsLogin")
+         }), (0, ab.jsx)(wb.d, {
+           busy: cb,
+           disabled: cb || qb,
+           onFiles: bb => {
+ ... (16 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L871-L889` → after: `L408-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L408-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/136.js#L408-L434) · [Before (L871-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/136.js#L871-L889)

```diff
-         }), null !== as && null === Hs && (0, Gs.jsxs)("div", {
-           className: "ShaderPackInformationBody",
-           children: [(0, Gs.jsxs)("header", {
-             className: "ShaderPackInformationHeader",
-             children: [(0, Gs.jsx)("h1", {
-               className: "FullyFancyText",
-               children: as.name
-             }), cs]
-           }), as.live && (0, Gs.jsx)(ys, {
-             item: as.live
-           }), as.live && (0, Gs.jsx)(tC, {
-             item: as.live,
-             ownerPreview: as.ownerPreview,
-             bloxdhubSlug: as.bloxdhubSlug,
-             actions: cs
-           }), as.owner && (0, Gs.jsx)(Fs, {
- ... (3 more removed lines; see GitHub link above)
+         }), !lb && (0, ab.jsxs)(ab.Fragment, {
+           children: [(0, ab.jsxs)("label", {
+             className: "ShaderPackPublishField",
+             children: [(0, ab.jsx)("span", {
+               children: zb("general:name")
+             }), (0, ab.jsx)(mb.d, {
+               className: "ShaderPackPublishInput",
+               defaultValue: Mb,
+               maxLength: Vb.H,
+               onValueChange: Eb
+             }, Kb), Jb && nb && (0, ab.jsx)("span", {
+               className: "ShaderPackPublishHint",
+               children: zb("shaderPackListing:nameTooShort", {
+                 min: String(Vb.K)
+               })
+             })]
+ ... (11 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L891-L907` → after: `L436-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L436-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/136.js#L436-L442) · [Before (L891-L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/136.js#L891-L907)

```diff
-         })]
-       })
-     }
- 
-     function CC(ss) {
-       let {
-         item: Cs,
-         favourites: ts,
-         packUse: ks
-       } = ss;
-       const os = ts.isFavourite(Cs.packId);
-       return (0, Gs.jsxs)("div", {
-         className: "ShaderPackInformationActions",
-         children: [Xs.featureFlags.settings.canUseShaderPacks && (0, Gs.jsx)(ms, {
-           packUse: ks
-         }), (0, Gs.jsx)(xs.w, {
- ... (1 more removed lines; see GitHub link above)
+         }), yb && (0, ab.jsx)("div", {
+           className: "ShaderPackPublishNote Error",
+           children: yb
+         }), (0, ab.jsxs)(fb.m, {
+           className: "ShaderPackPublishButton",
+           disabled: !vb,
+           loading: qb,
```

#### 31. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L909` → after: `L444-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L444-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/136.js#L444-L474) · [Before (L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/136.js#L909)

```diff
-             ts.toggle(Cs.packId)
+             !async function() {
+               var bb;
+               if (!Jb) return;
+               const {
+                 name: Lb,
+                 description: Qb
+               } = null !== lb && void 0 !== lb ? lb : {
+                 name: Zb,
+                 description: Ob.trim()
+               }, Yb = {
+                 packId: null !== (bb = null === lb || void 0 === lb ? void 0 : lb.packId) && void 0 !== bb ? bb : null,
+                 name: Lb,
+                 description: Qb,
+                 apiVersion: Jb.pack.manifest.apiVersion,
+                 files: (0, Sb.p)(Jb.pack.files),
+                 keepCircleShadows: !0 === Jb.pack.manifest.keepCircleShadows
+ ... (15 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L911-L912` → after: `L476-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L476-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/136.js#L476-L478) · [Before (L911-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/136.js#L911-L912)

```diff
-           isLiked: !0 === os,
-           isLoading: null === os
+           children: [(0, ab.jsx)(rb.b, {
+             name: "upload"
+           }), " ", zb(lb ? "shaderPackListing:uploadButton" : "shaderPackListing:publishButton")]
```

#### 33. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L919-L922` → after: `L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/136.js#L486) · [Before (L919-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/136.js#L919-L922)

```diff
-         item: Cs,
-         ownerPreview: ts,
-         bloxdhubSlug: ks,
-         actions: os
+         picked: Qb
```

#### 34. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L926-L967` → after: `L490-L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L490-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/136.js#L490-L503) · [Before (L926-L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/136.js#L926-L967)

```diff
-       } = (0, As.F)(), zs = (0, Hs.u)(), hs = null === ks ? null : (0, Es.e)(ks);
-       return (0, Gs.jsxs)("div", {
-         className: "ShaderPackFacts",
-         children: [Cs.description && (0, Gs.jsx)("p", {
-           className: "ShaderPackDescription",
-           children: Cs.description
-         }), (0, Gs.jsxs)("div", {
-           className: "ShaderPackFeatureList",
-           children: [(null !== ts || null !== hs) && (0, Gs.jsx)("div", {
-             className: "ShaderPackAuthor",
-             children: null !== ts ? (0, Gs.jsxs)(Gs.Fragment, {
-               children: [(0, Gs.jsx)(fs.e, {
-                 playerSocialPreview: ts,
-                 showLocation: !1,
-                 linkToProfile: !0
-               }), null !== hs && (0, Gs.jsx)("a", {
- ... (26 more removed lines; see GitHub link above)
+       } = (0, Gb.F)(), {
+         validation: Vb
+       } = Qb;
+       if (null === Vb) return (0, ab.jsx)("div", {
+         className: "ShaderPackPublishNote",
+         children: Yb("shaderPackListing:publishUnchecked")
+       });
+       if (!Vb.ok) {
+         const {
+           forWarnings: bb,
+           errors: Lb,
+           warnings: Qb
+         } = (0, kb.c)(Vb);
+         return (0, ab.jsxs)(ab.Fragment, {
```

#### 35. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L969-L1003` → after: `L505-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L505-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/136.js#L505-L517) · [Before (L969-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/136.js#L969-L1003)

```diff
-             children: [(0, Gs.jsx)("dt", {
-               children: Os("shaderPackListing:downloads")
-             }), (0, Gs.jsx)("dd", {
-               children: (0, Ps.J)(Cs.downloads)
-             })]
-           }), (0, Gs.jsx)(kC, {
-             label: Os("shaderPackListing:updated"),
-             time: Cs.listedUpdatedAt,
-             now: zs
-           }), (0, Gs.jsx)(kC, {
-             label: Os("shaderPackListing:created"),
-             time: Cs.publishedAt,
-             now: zs
-           }), null !== Cs.gpuCost && (0, Gs.jsxs)("div", {
-             children: [(0, Gs.jsx)("dt", {
-               children: Os("shaderPackListing:lag")
- ... (19 more removed lines; see GitHub link above)
+             className: "ShaderPackPublishNote Error",
+             children: [(0, ab.jsx)(rb.b, {
+               name: "triangle-exclamation"
+             }), " ", Yb(bb ? "shaderPack:notThisBrowser" : "shaderPackListing:publishHasErrors")]
+           }), (0, ab.jsx)(Fb.d, {
+             diagnostics: Lb,
+             more: Vb.moreErrors,
+             t: Yb
+           }), (0, ab.jsx)(Fb.e, {
+             className: "ShaderPackPublishNote Warning",
+             label: "shaderPack:notEveryBrowser",
+             diagnostics: Qb,
+             t: Yb
```

#### 36. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1026-L1034` → after: `L521-L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L521-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/136.js#L521-L537) · [Before (L1026-L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/136.js#L1026-L1034)

```diff
-       return (0, Gs.jsx)(Ds.g, {
-         tooltipInner: Ps.toLocaleString(),
-         children: (0, Gs.jsxs)("div", {
-           children: [(0, Gs.jsx)("dt", {
-             children: Cs
-           }), (0, Gs.jsx)("dd", {
-             children: zs
-           })]
-         })
+       return (0, ab.jsxs)(ab.Fragment, {
+         children: [(0, ab.jsxs)("div", {
+           className: "ShaderPackPublishNote Ready",
+           children: [(0, ab.jsx)(rb.b, {
+             name: "circle-check"
+           }), " ", Yb("shaderPackListing:publishReady")]
+         }), (0, ab.jsx)(Fb.e, {
+           className: "ShaderPackPublishNote Warning",
+           label: "shaderPack:offInStrict",
+           diagnostics: Vb.offInStrict,
+           t: Yb
+         }), (0, ab.jsx)(Fb.e, {
+           className: "ShaderPackPublishNote Warning",
+           label: "shaderPack:notEveryBrowser",
+           diagnostics: null !== (Lb = Vb.warnings) && void 0 !== Lb ? Lb : [],
+           t: Yb
+ ... (1 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1037-L1045` → after: `L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/136.js#L540) · [Before (L1037-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/136.js#L1037-L1045)

```diff
-   },
-   8494: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       e: () => Os
-     });
-     var ks = ts(1325),
-       os = ts.n(ks),
-       Es = ts(1428),
-       Ps = ts(1516);
+     const sb = "\0";
```

#### 38. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1047-L1051` → after: `L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/136.js#L542) · [Before (L1047-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/136.js#L1047-L1051)

```diff
-     function Os(ss) {
-       let {
-         item: Cs,
-         className: ts
-       } = ss;
+     function xb() {
```

#### 39. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1054-L1060` → after: `L545-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L545-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/136.js#L545-L557) · [Before (L1054-L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/136.js#L1054-L1060)

```diff
-       } = (0, Es.F)();
-       return null === Cs.renderId || Cs.previewsOutdated ? (0, Ps.jsx)("div", {
-         className: os()("ShaderPackPreviewsNotice", ts),
-         children: (0, Ps.jsx)("span", {
-           children: ks(null === Cs.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
-         })
-       }) : null
+       } = (0, Gb.F)(), [Lb, Qb] = bb("shaderPackListing:bloxdhubHelp", {
+         site: sb
+       }).split(sb);
+       return (0, ab.jsxs)("p", {
+         className: "ShaderPackPublishIntro",
+         children: [Lb, (0, ab.jsx)("a", {
+           className: "ShaderPackPublishLink",
+           href: Vb.g,
+           target: "_blank",
+           rel: "noopener noreferrer",
+           children: Vb.c
+         }), Qb]
+       })
```

#### 40. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1063-L1065` → after: `L560-L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L560-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/136.js#L560-L562) · [Before (L1063-L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/136.js#L1063-L1065)

```diff
-   8512: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => hs
+   8602: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       default: () => Ab
```

#### 41. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1067-L1072` → after: `L564-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L564-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/136.js#L564-L570) · [Before (L1067-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/136.js#L1067-L1072)

```diff
-     var ks = ts(1325),
-       os = ts.n(ks),
-       Es = ts(8486),
-       Ps = ts(1428),
-       Os = ts(8484),
-       zs = ts(1516);
+     var Yb = Qb(1889),
+       Vb = Qb(1811),
+       Hb = Qb(1477),
+       Sb = Qb(8610),
+       rb = Qb(8588),
+       fb = Qb(8567),
+       mb = Qb(1569);
```

#### 42. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1074-L1079` → after: `L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/136.js#L572) · [Before (L1074-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/136.js#L1074-L1079)

```diff
-     function hs(ss) {
-       let {
-         selected: Cs,
-         onSelect: ts,
-         imageUrl: ks
-       } = ss;
+     function Ab() {
```

#### 43. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1082-L1092` → after: `L575-L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L575-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/136.js#L575-L580) · [Before (L1082-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/136.js#L1082-L1092)

```diff
-       } = (0, Ps.F)();
-       return (0, zs.jsx)("div", {
-         className: "ShaderPackViewPicker",
-         children: Es.I.map((ss => {
-           const Es = ks(ss);
-           return (0, zs.jsxs)("button", {
-             type: "button",
-             "aria-pressed": ss === Cs,
-             className: os()("ShaderPackViewOption", {
-               Selected: ss === Cs
-             }),
+       } = (0, Hb.F)(), Lb = (0, Yb.useNavigatePreserveSearch)();
+       return (0, rb.e)(), (0, mb.jsxs)("div", {
+         className: "ShaderPackPublishPage AnimFadeIn",
+         children: [(0, mb.jsx)("div", {
+           className: "ShaderPackPublishBack",
+           children: (0, mb.jsx)(Vb.c, {
```

#### 44. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1094` → after: `L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/136.js#L582) · [Before (L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/136.js#L1094)

```diff
-               ts(ss)
+               Lb(fb.T)
```

#### 45. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1096-L1106` → after: `L584-L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L584-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/136.js#L584-L596) · [Before (L1096-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/136.js#L1096-L1106)

```diff
-             children: [null !== Es && (0, zs.jsx)("img", {
-               src: Es,
-               alt: "",
-               loading: "lazy",
-               draggable: !1
-             }), (0, zs.jsx)("span", {
-               className: "SmallTextBold",
-               children: hs(Os.V[ss])
-             })]
-           }, ss)
-         }))
+             children: bb("shaderPackListing:backToPacks")
+           })
+         }), (0, mb.jsx)("h1", {
+           className: "ShaderPackPublishTitle",
+           children: bb("shaderPackListing:publishTitle")
+         }), (0, mb.jsx)(Sb.ShaderPackPublishForm, {
+           existing: null,
+           onPublished: bb => {
+             Lb((0, fb.Y)(bb.packId), {
+               replace: !0
+             })
+           }
+         })]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/137.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/137.js` (29 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a)

#### 1. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/137.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/137.js#L2)

```diff
- export const ids = [137];
+ export const ids = [137, 196];
```

#### 2. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/137.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/137.js#L4-L7)

```diff
-   6920: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => ps,
-       h: () => hs
+   11140: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       default: () => ZL
```

#### 3. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L9-L14` → after: `L8-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L8-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/137.js#L8-L54) · [Before (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/137.js#L9-L14)

```diff
-     var ks = ts(49),
-       os = ts(1766),
-       Es = ts(1428),
-       Ps = ts(91),
-       Os = ts(5076),
-       zs = ts(1516);
+     var Yb = Qb(1905),
+       Vb = Qb(23),
+       Hb = Qb(6291),
+       Sb = Qb(73),
+       rb = Qb(1804);
+     var fb = Qb(2415),
+       mb = Qb(1889),
+       Ab = Qb(1694),
+       Fb = Qb(1477),
+       wb = Qb(11147),
+       Xb = Qb(11149),
+       Gb = Qb(11154),
+       Tb = Qb(6168),
+       kb = Qb(725),
+       ib = Qb(1403),
+       ab = Qb(1469),
+ ... (31 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L17` → after: `L57-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L57-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/137.js#L57-L59) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/137.js#L17)

```diff
-       return !(0, Ps.isMobile)()
+       (0, Sb.useEffect)((() => {
+         nb.h.skipPlayWait()
+       }), [])
```

#### 5. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L22-L24` → after: `L64-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/137.js#L64-L65) · [Before (L22-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/137.js#L22-L24)

```diff
-         disabled: Cs,
-         openFolderPicker: ts,
-         onFiles: Ps
+         onApply: Lb,
+         onSkip: Qb
```

#### 6. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L28-L51` → after: `L69-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L69-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/137.js#L69-L90) · [Before (L28-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/137.js#L28-L51)

```diff
-       } = (0, Es.F)(), xs = (0, ks.useRef)(null);
-       return (0, zs.jsxs)("div", {
-         className: "PackPickButtons",
-         "data-pad-mouse-only": !0,
-         children: [(0, zs.jsx)("input", {
-           ref: xs,
-           type: "file",
-           accept: ".zip,application/zip",
-           hidden: !0,
-           onChange: function(ss) {
-             const Cs = Array.from(ss.target.files);
-             ss.target.value = "", Ps(Cs)
-           }
-         }), hs() && (0, zs.jsx)(os.c, {
-           disabled: Cs,
-           onClick: ts,
- ... (8 more removed lines; see GitHub link above)
+       } = (0, Fb.F)();
+       return Rb(), (0, vb.jsx)(yb.g, {
+         icon: "download",
+         title: "customTexturePack:downloadTitle",
+         subtitle: (0, vb.jsxs)("div", {
+           className: "CustomTexturePackDownloaderSubtitleText",
+           children: [Yb("customTexturePack:downloadPrompt"), (0, vb.jsx)("div", {
+             className: "CustomTexturePackDownloaderWarningText",
+             children: Yb("customTexturePack:authorWarning")
+           }), (0, vb.jsx)("div", {
+             className: "CustomTexturePackDownloaderSecondaryText",
+             children: Yb("customTexturePack:existingPackSaved")
+           })]
+         }),
+         confirm: {
+           text: "general:apply",
+ ... (6 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L74-L76` → after: `L96-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L96-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/137.js#L96-L97) · [Before (L74-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/137.js#L74-L76)

```diff
-         diagnostics: Cs,
-         more: ts = 0,
-         t: ks
+         onRetry: Lb,
+         onSkip: Qb
```

#### 8. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L78-L102` → after: `L99-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L99-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/137.js#L99-L110) · [Before (L78-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/137.js#L78-L102)

```diff
-       return (0, Es.jsxs)("ul", {
-         className: "ShaderPackDiagnostics",
-         children: [Cs.map(((ss, Cs) => {
-           const ts = (0, os.f)(ss),
-             Os = function(ss, Cs) {
-               const ts = (0, os.b)(null !== ss && void 0 !== ss ? ss : []);
-               if (0 === ts.length) return null;
-               return ts.map((ss => ss.map((ss => Cs(Ps[ss]))).join(", "))).join("; ")
-             }(ss.variants, ks);
-           return (0, Es.jsxs)("li", {
-             children: [ts && (0, Es.jsx)("span", {
-               className: "ShaderPackDiagnosticLocation",
-               children: ts
-             }), ss.message, Os && (0, Es.jsx)("span", {
-               className: "ShaderPackDiagnosticVariants",
-               children: ks("shaderPack:onlyIn", {
- ... (9 more removed lines; see GitHub link above)
+       return Rb(), (0, vb.jsx)(yb.g, {
+         icon: "face-worried",
+         title: "customTexturePack:errorTitle",
+         subtitle: "customTexturePack:checkFailed",
+         confirm: {
+           text: "general:tryAgain",
+           onClick: Lb
+         },
+         cancel: {
+           text: "customTexturePack:skip",
+           onClick: Qb
+         }
```

#### 9. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L107-L123` → after: `L131-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L131-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/137.js#L131-L171) · [Before (L107-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/137.js#L107-L123)

```diff
-       let {
-         className: Cs,
-         label: ts,
-         diagnostics: os,
-         t: Ps
-       } = ss;
-       return 0 === os.length ? null : (0, Es.jsxs)(Es.Fragment, {
-         children: [(0, Es.jsxs)("div", {
-           className: Cs,
-           children: [(0, Es.jsx)(ks.c, {
-             name: "triangle-exclamation"
-           }), " ", Ps(ts)]
-         }), (0, Es.jsx)(Os, {
-           diagnostics: os,
-           t: Ps
-         })]
- ... (1 more removed lines; see GitHub link above)
+       return LL(((bb, Lb) => (0, vb.jsx)(bL, {
+         onRetry: bb,
+         onSkip: Lb
+       })), bb)
+     }
+ 
+     function YL() {
+       return LL(((bb, Lb) => (0, vb.jsx)(db, {
+         onApply: bb,
+         onSkip: Lb
+       })))
+     }
+     YL.failed = (bb, Lb) => (0, Ub.f)(Lb) ? Promise.resolve(!1) : QL();
+     let VL = {
+       wanted: !1
+     };
+ ... (25 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L146-L148` → after: `L176-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L176-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/137.js#L176-L179) · [Before (L146-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/137.js#L146-L148)

```diff
-         busy: Cs,
-         disabled: ts,
-         onFiles: ks
+         schematicId: Lb,
+         texturePackKey: Qb,
+         fetched: Yb,
+         onClose: Vb
```

#### 11. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L150-L168` → after: `L181-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L181-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/137.js#L181-L209) · [Before (L150-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/137.js#L150-L168)

```diff
-       const {
-         t: os
-       } = (0, hs.F)(), {
-         getRootProps: ps,
-         getInputProps: xs,
-         isDragActive: Ds,
-         open: Hs
-       } = (0, Ps.b)({
-         onDrop: ks,
-         noClick: !0,
-         noKeyboard: !0,
-         useFsAccessApi: !1,
-         disabled: ts
-       });
-       return (0, fs.jsxs)("div", {
-         ...ps({
- ... (3 more removed lines; see GitHub link above)
+       const [Hb, rb] = (0, Sb.useState)("prompt"), [fb, mb] = (0, Sb.useState)(null), Ab = (0, rL.e)();
+ 
+       function Fb() {
+         Vb()
+       }
+       return "prompt" === Hb ? (0, vb.jsx)(db, {
+         onApply: async function() {
+           rb("downloading");
+           try {
+             const bb = null !== Yb && void 0 !== Yb ? Yb : await wL(Lb, Qb);
+             if (!Ab.current) return;
+             if (!bb) return void Vb();
+             if ((0, qb.k)(bb.pack)) return void rb("refused");
+             const Hb = cb.b.toJson(),
+               Sb = cb.b.isUsingTemporaryTexturePack() ? "customGame" : "player";
+             if (cb.b.setFromJson(bb.pack, "customGame"), await cb.b.saveTemporaryTexturePack(bb.key), Ab.current) return void(0, sb.reloadBloxd)();
+ ... (13 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L171-L190` → after: `L276-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L276-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/137.js#L276-L281) · [Before (L171-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/137.js#L171-L190)

```diff
-         children: [(0, fs.jsx)("input", {
-           ...xs({
-             webkitdirectory: "true"
-           })
-         }), Cs && (0, fs.jsx)(Os.b, {}), !Cs && (0, fs.jsxs)(fs.Fragment, {
-           children: [(0, fs.jsx)("div", {
-             className: "ShaderPackDropZoneIcon",
-             children: (0, fs.jsx)(zs.c, {
-               name: "up-from-bracket"
-             })
-           }), (0, fs.jsx)("div", {
-             className: "ShaderPackDropZoneInstructions",
-             children: os((0, qs.h)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
-           }), (0, fs.jsx)(qs.d, {
-             disabled: ts,
-             openFolderPicker: Hs,
- ... (4 more removed lines; see GitHub link above)
+         fb = () => {
+           rb.tearDownNotification()
+         };
+       null === Lb || void 0 === Lb || Lb.addEventListener("abort", fb, {
+         once: !0
+       }), await rb.getResult(), null === Lb || void 0 === Lb || Lb.removeEventListener("abort", fb)
```

#### 13. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L194-L209` → after: `L328-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L328-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/137.js#L328-L410) · [Before (L194-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/137.js#L194-L209)

```diff
-       const {
-         t: Cs
-       } = (0, hs.F)(), [ts, os] = (0, ks.useState)(!1), [Es, Ps] = (0, ks.useState)(null), Os = (0, ks.useRef)(!1);
-       return {
-         loading: ts,
-         error: Es,
-         setError: Ps,
-         onFiles: async function(ts) {
-           if (!Os.current) {
-             Os.current = !0, os(!0), Ps(null);
-             try {
-               await ss(await (0, ps.b)(ts))
-             } catch (ks) {
-               ks instanceof xs.d ? Ps((0, Ds.g)(Cs, ks.translationKey, ks.params)) : (console.error("Failed to load the shader pack", ks), Ps(Cs("shaderPack:unexpectedError")))
-             } finally {
-               Os.current = !1, os(!1)
+       return Tb.d.setupDiscordLobby(bb, "classic").then((() => ({
+         next: "matchmake",
+         discordContext: bb
+       }))).catch((bb => (console.error("Failed to setup discord lobby", bb), {
+         next: "back"
+       })))
+     }
+ 
+     function yL(bb) {
+       switch (bb.next) {
+         case "joinWithContext":
+           return cL(bb.discordContext);
+         case "discordLogin":
+           return {
+             next: "discordLogin"
+           };
+ ... (67 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L216` → after: `L760-L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L760-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/137.js#L760-L848) · [Before (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/137.js#L216)

```diff
-   6917: (ss, Cs, ts) => {
+   11154: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => kb,
+       f: () => ib
+     });
+     var Yb = Qb(725),
+       Vb = Qb(901),
+       Hb = Qb(760),
+       Sb = Qb(1360),
+       rb = Qb(424),
+       fb = Qb(2415),
+       mb = Qb(3769),
+       Ab = Qb(1868),
+       Fb = Qb(1694),
+       wb = Qb(1403),
+       Xb = Qb(11149),
+ ... (73 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L222-L223` → after: `L903-L913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L903-L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/137.js#L903-L913) · [Before (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/137.js#L222-L223)

```diff
-     var ks = ts(4557);
-     const os = [ss => ss.strict ? "strict" : "nonStrict", ss => ss.program];
+     const Yb = {
+       reason: "matchNotKept"
+     };
+     const Vb = "replays/m/",
+       Hb = "A-Za-z0-9_",
+       Sb = new RegExp(`^${Vb.replace(/\//g,"\\/")}\\d{8}\\/[${Hb}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
+     var rb = Qb(725),
+       fb = Qb(1868),
+       mb = Qb(116),
+       Ab = Qb(1403),
+       Fb = Qb(11163);
```

#### 16. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L225-L229` → after: `L915-L923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L915-L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/137.js#L915-L923) · [Before (L225-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/137.js#L225-L229)

```diff
-     function Es(ss, Cs) {
-       let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       const ks = {};
-       for (const os in ts) ks[os] = `\0${os}\0`;
-       return ss(Cs, ks).replace(/\0(\w+)\0/g, ((ss, Cs) => ts[Cs]))
+     function wb() {
+       const bb = mb.currentUrl.getSearchParam(mb.MATCH_REPLAY_PARAM);
+       return null === bb ? null : (mb.currentUrl.removeSearchParam(mb.MATCH_REPLAY_PARAM), function(bb) {
+         return "string" === typeof bb && Sb.test(bb)
+       }(bb) ? bb : null)
+     }
+ 
+     function Xb() {
+       return mb.currentUrl.getSearchParam(mb.MATCH_REPLAY_PARAM)
```

#### 17. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L233` → after: `L927-L949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L927-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/137.js#L927-L949) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/137.js#L233)

```diff
-       return null === ss.file ? null : ss.line > 0 ? `${ss.file}:${ss.line}` : ss.file
+       let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Xb();
+       if (null === Lb) return bb;
+       const Qb = new URL(bb, window.location.origin);
+       return Qb.searchParams.set(mb.MATCH_REPLAY_PARAM, Lb), Qb.pathname + Qb.search + Qb.hash
+     }
+     async function Tb(bb) {
+       (0, Fb.h)(Fb.e.matchDownloading);
+       try {
+         return {
+           bytes: await fb.c.getMatchReplay(await Ab.userContextManager.getCurrentUserContext(), bb),
+           source: {
+             fileName: bb.slice(bb.lastIndexOf("/") + 1)
+           }
+         }
+       } catch (Qb) {
+         const bb = Qb instanceof rb.c && 435 === Qb.httpCode && ("object" === typeof(Lb = Qb.responseBody) && null !== Lb && Lb.reason === Yb.reason) ? Fb.e.matchNotKept : Fb.e.matchDownloadFailed;
+ ... (7 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L237-L240` → after: `L1074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/137.js#L1074) · [Before (L237-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/137.js#L237-L240)

```diff
-       const Cs = new Map(ss.map((ss => [zs(ss).join("."), ss])));
-       if (0 === Cs.size) return [];
-       const ts = ps([...Cs.values()]);
-       return 0 === ts[0].length ? [] : ts
+       return bb instanceof Error && rb.has(bb.message) ? bb.message : void 0
```

#### 19. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L244` → after: `L1078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/137.js#L1078) · [Before (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/137.js#L244)

```diff
-       return os.map((Cs => Cs(ss)))
+       Yb.i.YF("hideBottomMessage", bb.text)
```

#### 20. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L249-L258` → after: `L1082-L1102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1082-L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/137.js#L1082-L1102) · [Before (L249-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/137.js#L249-L258)

```diff
-       const Cs = os.map((Cs => new Set(ss.map(Cs)))),
-         ts = Cs.reduce(((ss, Cs) => ss * Cs.size), 1),
-         ks = Cs.every(((ss, Cs) => 1 === ss.size || ss.size === hs[Cs]));
-       if (ts === ss.length && ks) return [os.filter(((ss, ts) => 1 === Cs[ts].size)).map((Cs => Cs(ss[0])))];
-       let Es = null;
-       for (let Ps = 0; Ps < os.length; Ps++) {
-         if (1 === Cs[Ps].size) continue;
-         const ts = xs(ss, os[Ps]).flatMap(ps);
-         (null === Es || ts.length < Es.length) && (Es = ts)
-       }
+       var Lb;
+       const Qb = null !== (Lb = bb.timeoutMs) && void 0 !== Lb ? Lb : "Error" === bb.type ? Vb : Hb;
+       Yb.i.YF("showBottomMessage", {
+         message: bb.text,
+         timeoutLength: Qb,
+         type: bb.type
+       })
+     }
+   },
+   11198: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Hb,
+       e: () => Vb
+     });
+     let Yb = Promise.resolve();
+ 
+ ... (5 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L263-L269` → after: `L1118-L1141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1118-L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/137.js#L1118-L1141) · [Before (L263-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/137.js#L263-L269)

```diff
-       const ts = new Map;
-       for (const os of ss) {
-         var ks;
-         const ss = Cs(os);
-         ts.set(ss, [...null !== (ks = ts.get(ss)) && void 0 !== ks ? ks : [], os])
-       }
-       return [...ts.values()]
+       return `${Lb}\n${null!==bb&&void 0!==bb?bb:""}`
+     }
+ 
+     function Sb(bb) {
+       null === bb && Vb++, Yb = bb
+     }
+ 
+     function rb() {
+       return Vb
+     }
+ 
+     function fb(bb) {
+       const Lb = Yb;
+       return Yb = null, null !== Lb && Lb.key === bb ? Lb.settled : null
+     }
+ 
+ ... (8 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L272` → after: `L1144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/137.js#L1144) · [Before (L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/137.js#L272)

```diff
-   8521: (ss, Cs, ts) => {
+   11168: (bb, Lb, Qb) => {
```

#### 23. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L274` → after: `L1146-L1149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1146-L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/137.js#L1146-L1149) · [Before (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/137.js#L274)

```diff
-       ShaderPackPublishForm: () => Xs
+       importClientLoad: () => Fb,
+       loadWasmPlay: () => Gb,
+       loadWasmPlayAhead: () => Tb,
+       loadWasmPreviews: () => kb
```

#### 24. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L276-L430` → after: `L1151-L1165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1151-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/137.js#L1151-L1165) · [Before (L276-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/137.js#L276-L430)

```diff
-     var ks = ts(49),
-       os = ts(8486),
-       Es = ts(355),
-       Ps = ts(4560),
-       Os = ts(1679),
-       zs = ts(1766),
-       hs = ts(2025),
-       ps = ts(1343),
-       xs = ts(8529),
-       Ds = ts(8537),
-       qs = ts(1824),
-       fs = ts(1428),
-       Hs = ts(8550),
-       Ts = ts(8579),
-       Ms = ts(8484),
-       ws = ts(1516);
- ... (139 more removed lines; see GitHub link above)
+     var Yb = Qb(5228),
+       Vb = Qb(2856),
+       Hb = Qb(2725),
+       Sb = Qb(6271),
+       rb = Qb(4551),
+       fb = Qb(6297),
+       mb = Qb(11171);
+     let Ab = null;
+ 
+     function Fb() {
+       return Promise.all([Qb.e(100), Qb.e(119), Qb.e(147), Qb.e(269), Qb.e(164), Qb.e(165), Qb.e(274), Qb.e(79)]).then((() => Qb(44847)))
+     }
+ 
+     function wb() {
+       return Promise.all([Qb.e(96), Qb.e(100), Qb.e(119), Qb.e(147), Qb.e(269), Qb.e(164), Qb.e(165), Qb.e(244), Qb.e(193), Qb.e(307), Qb.e(118), Qb.e(274), Qb.e(258), Qb.e(342), Qb.e(84)]).then((() => Qb(44865)))
```

#### 25. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L434-L437` → after: `L1210-L1221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1210-L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/137.js#L1210-L1221) · [Before (L434-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/137.js#L434-L437)

```diff
-       var Cs;
-       let {
-         picked: ts
-       } = ss;
+       return !0 !== bb.Hb && !(0, rb.d)(bb.error)
+     }
+ 
+     function Ab(bb) {
+       const Lb = bb.asError(),
+         {
+           debugResult: Qb
+         } = Lb;
+       if (fb.has(Qb) || !mb(Qb)) return;
+       fb.add(Qb), console.log("Failed to join lobby:", Lb.message);
+       const rb = "timedOut" === Qb.gameServerUnreachable;
+       (0, Vb.reportClientError)("matchmake_failed", Lb.message, rb ? "CONNECT_TO_GAME_SERVER_TIMEOUT" : Yb.m[Lb.code]);
```

#### 26. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L439-L441` → after: `L1223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/137.js#L1223) · [Before (L439-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/137.js#L439-L441)

```diff
-         t: ks
-       } = (0, fs.F)(), {
-         validation: os
+         error: Ab
```

#### 27. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L443-L469` → after: `L1225-L1227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1225-L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/137.js#L1225-L1227) · [Before (L443-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/137.js#L443-L469)

```diff
-       if (null === os) return (0, ws.jsx)("div", {
-         className: "ShaderPackPublishNote",
-         children: ks("shaderPackListing:publishUnchecked")
-       });
-       if (!os.ok) {
-         const {
-           forWarnings: ss,
-           errors: Cs,
-           warnings: ts
-         } = (0, Ts.d)(os);
-         return (0, ws.jsxs)(ws.Fragment, {
-           children: [(0, ws.jsxs)("div", {
-             className: "ShaderPackPublishNote Error",
-             children: [(0, ws.jsx)(Os.c, {
-               name: "triangle-exclamation"
-             }), " ", ks(ss ? "shaderPack:notThisBrowser" : "shaderPackListing:publishHasErrors")]
- ... (11 more removed lines; see GitHub link above)
+       if (Ab instanceof Hb.m && "default" !== Ab.packSource) {
+         const bb = (0, Sb.e)("js", "game" === Ab.packSource ? "game" : "page", (0, Sb.f)(Ab));
+         (0, Vb.reportClientError)("texture_pack", Ab, bb)
```

#### 28. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L490` → after: `L1230-L1256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1230-L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/137.js#L1230-L1256) · [Before (L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/137.js#L490)

```diff
-     const Ss = "\0";
+   },
+   11149: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Hb,
+       g: () => fb,
+       k: () => Sb,
+       l: () => Ab,
+       m: () => Fb,
+       q: () => Xb,
+       s: () => wb
+     });
+     var Yb = Qb(901),
+       Vb = Qb(6206);
+ 
+     function Hb(bb) {
+       return Sb(bb) === Yb.d.gameOrPluginOnPlayerAuthRejected.code
+ ... (11 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L493-L506` → after: `L1259-L1351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1259-L1351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/137.js#L1259-L1351) · [Before (L493-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/137.js#L493-L506)

```diff
-       const {
-         t: ss
-       } = (0, fs.F)(), [Cs, ts] = ss("shaderPackListing:bloxdhubHelp", {
-         site: Ss
-       }).split(Ss);
-       return (0, ws.jsxs)("p", {
-         className: "ShaderPackPublishIntro",
-         children: [Cs, (0, ws.jsx)("a", {
-           className: "ShaderPackPublishLink",
-           href: os.h,
-           target: "_blank",
-           rel: "noopener noreferrer",
-           children: os.c
-         }), ts]
+       return mb++, 1 === mb ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
+     }
+ 
+     function Fb(bb) {
+       var Lb;
+       return null !== (Lb = Object.keys(Vb.c).find((Lb => Vb.c[Lb] === bb))) && void 0 !== Lb ? Lb : null
+     }
+ 
+     function wb(bb) {
+       return "notWhitelisted" === bb ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
+     }
+     const Xb = {
+       private: "customLobby:cantJoinPrivate",
+       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
+       banned: "customLobby:cantJoinBanned",
+       adminLocked: "customLobby:cantJoinAdminLocked"
+ ... (77 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/138.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/138.js` (32 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4)

#### 1. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/138.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/138.js#L3)

```diff
- export const ids = [138];
+ export const ids = [138, 139];
```

#### 2. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L5-L19301` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/138.js#L4) · [Before (L5-L19301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/138.js#L5-L19301)

```diff
-   8086: function(ss, Cs, ts) {
-     var ks;
-     ! function() {
-       var os, Es = 1e9,
-         Ps = {
-           precision: 20,
-           rounding: 4,
-           toExpNeg: -7,
-           toExpPos: 21,
-           LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
-         },
-         Os = !0,
-         zs = "[DecimalError] ",
-         hs = zs + "Invalid argument: ",
-         ps = zs + "Exponent out of range: ",
-         xs = Math.floor,
- ... (19281 more removed lines; see GitHub link above)
+   7019: (bb, Lb, Qb) => {
```

#### 3. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L19306-L19440` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/138.js#L7) · [Before (L19306-L19440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/138.js#L19306-L19440)

```diff
-       e: () => vs,
-       h: () => Ss,
-       i: () => ls,
-       l: () => As,
-       m: () => us,
-       q: () => ns,
-       r: () => Ts,
-       u: () => Ms,
-       w: () => Hs,
-       z: () => fs
-     });
-     var ks = ts(7050),
-       os = ts.n(ks),
-       Es = ts(7058),
-       Ps = ts.n(Es),
-       Os = ts(7067),
- ... (119 more removed lines; see GitHub link above)
+       f: () => Hb
```

#### 4. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L19442-L19470` → after: `L9-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L9-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/138.js#L9-L16) · [Before (L19442-L19470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/138.js#L19442-L19470)

```diff
-     ts(7280), ts(49), ts(7138);
- 
-     function ks(ss) {
-       return ks = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
-         return typeof ss
-       } : function(ss) {
-         return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
-       }, ks(ss)
-     }
- 
-     function os(ss, Cs) {
-       var ts = Object.keys(ss);
-       if (Object.getOwnPropertySymbols) {
-         var ks = Object.getOwnPropertySymbols(ss);
-         Cs && (ks = ks.filter((function(Cs) {
-           return Object.getOwnPropertyDescriptor(ss, Cs).enumerable
- ... (13 more removed lines; see GitHub link above)
+     var Yb = Qb(1484),
+       Vb = Qb(1868);
+     async function Hb(bb, Lb) {
+       try {
+         return await Vb.c.getGame(bb, Lb, !0)
+       } catch (Qb) {
+         if ((0, Vb.f)(Qb)) throw Qb;
+         return console.error("Failed to get game, asking again", Qb), await Vb.c.getGame(bb, Lb, !0)
```

#### 5. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L19495-L19531` → after: `L19-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L19-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/138.js#L19-L22) · [Before (L19495-L19531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/138.js#L19495-L19531)

```diff
-     var Os = Math.PI / 180,
-       zs = function(ss) {
-         return 180 * ss / Math.PI
-       },
-       hs = function(ss, Cs, ts, ks) {
-         return {
-           x: ss + Math.cos(-Os * ks) * ts,
-           y: Cs + Math.sin(-Os * ks) * ts
-         }
-       },
-       ps = function(ss, Cs) {
-         var ts = ss.x,
-           ks = ss.y,
-           os = Cs.cx,
-           Es = Cs.cy,
-           Ps = function(ss, Cs) {
- ... (21 more removed lines; see GitHub link above)
+     async function Sb(bb) {
+       const Lb = await fetch(`${Yb.clientSideServerUrls.s3Url}/${bb}`, {
+         headers: {
+           Accept: "application/json"
```

#### 6. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L19533-L19581` → after: `L24-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L24-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/138.js#L24-L28) · [Before (L19533-L19581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/138.js#L19533-L19581)

```diff
-       },
-       xs = function(ss, Cs) {
-         var ts = Cs.startAngle,
-           ks = Cs.endAngle,
-           os = Math.floor(ts / 360),
-           Es = Math.floor(ks / 360);
-         return ss + 360 * Math.min(os, Es)
-       },
-       Ds = function(ss, Cs) {
-         var ts = ss.x,
-           ks = ss.y,
-           os = ps({
-             x: ts,
-             y: ks
-           }, Cs),
-           Ps = os.radius,
- ... (33 more removed lines; see GitHub link above)
+       });
+       if (404 === Lb.status || 403 === Lb.status) return null;
+       if (!Lb.ok) throw new Error(`Failed to download the texture pack (${Lb.status})`);
+       return await Lb.json()
+     }
```

#### 7. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L19583` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/138.js#L30) · [Before (L19583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/138.js#L19583)

```diff
-   7293: (ss, Cs, ts) => {
+   11192: (bb, Lb, Qb) => {
```

#### 8. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L19590-L19594` → after: `L35-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/138.js#L35-L36) · [Before (L19590-L19594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/138.js#L19590-L19594)

```diff
-       n: () => Us,
-       q: () => cs,
-       r: () => Rs,
-       s: () => ys,
-       w: () => gs
+       l: () => Fb,
+       n: () => Xb
```

#### 9. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L19596-L19630` → after: `L38-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L38-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/138.js#L38-L41) · [Before (L19596-L19630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/138.js#L19596-L19630)

```diff
-     var ks = ts(7067),
-       os = ts.n(ks),
-       Es = ts(7280),
-       Ps = ts.n(Es),
-       Os = ts(7050),
-       zs = ts.n(Os),
-       hs = ts(7138),
-       ps = ts.n(hs),
-       xs = ts(6971),
-       Ds = ts.n(xs),
-       qs = ts(49),
-       fs = ts(7302),
-       Hs = ts(7048),
-       Ts = ts(7319),
-       Ms = ts(7326),
-       ws = ["children"],
- ... (19 more removed lines; see GitHub link above)
+     var Yb = Qb(725),
+       Vb = Qb(1513),
+       Hb = Qb(2214);
+     const Sb = 5e3;
```

#### 10. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L19633-L19637` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/138.js#L44) · [Before (L19633-L19637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/138.js#L19633-L19637)

```diff
-       return Ss = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
-         return typeof ss
-       } : function(ss) {
-         return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
-       }, Ss(ss)
+       return bb.code !== Yb.m.REQUEST_TO_MATCHMAKING || !0 === bb.debugResult.Hb ? null : void 0 !== bb.debugResult.error ? (0, Hb.h)(bb.debugResult.error) ? "unreachable" : null : bb.message === Yb.n || bb.message === Yb.l ? "noServer" : null
```

#### 11. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L19669-L19675` → after: `L48-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L48-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/138.js#L48-L53) · [Before (L19669-L19675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/138.js#L19669-L19675)

```diff
-       var ts = [],
-         ks = [];
-       return ks = Array.isArray(Cs) ? Cs.map((function(ss) {
-         return ns(ss)
-       })) : [ns(Cs)], Vs(ss).forEach((function(ss) {
-         var Cs = os()(ss, "type.displayName") || os()(ss, "type.name"); - 1 !== ks.indexOf(Cs) && ts.push(ss)
-       })), ts
+       return Vb.d.errorWithCode(bb, Yb.m.REQUEST_TO_MATCHMAKING, {
+         severity: "low",
+         ...void 0 !== Lb && Number.isFinite(Lb) ? {
+           retryAfterMs: Lb
+         } : {}
+       })
```

#### 12. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L19678-L19768` → after: `L56-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L56-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/138.js#L56-L60) · [Before (L19678-L19768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/138.js#L19678-L19768)

```diff
-     function as(ss, Cs) {
-       var ts = Gs(ss, Cs);
-       return ts && ts[0]
-     }
-     var Fs = function(ss) {
-         if (!ss || !ss.props) return !1;
-         var Cs = ss.props,
-           ts = Cs.width,
-           ks = Cs.height;
-         return !(!(0, Hs.w)(ts) || ts <= 0 || !(0, Hs.w)(ks) || ks <= 0)
-       },
-       Bs = ["a", "altGlyph", "altGlyphDef", "altGlyphItem", "animate", "animateColor", "animateMotion", "animateTransform", "circle", "clipPath", "color-profile", "cursor", "defs", "desc", "ellipse", "feBlend", "feColormatrix", "feComponentTransfer", "feComposite", "feConvolveMat … [truncated]
-       bs = function(ss) {
-         return ss && ss.type && zs()(ss.type) && Bs.indexOf(ss.type) >= 0
-       },
-       cs = function(ss) {
- ... (75 more removed lines; see GitHub link above)
+     function mb(bb) {
+       return Vb.d.errorWithCode(String(bb), Yb.m.REQUEST_TO_MATCHMAKING, {
+         error: bb,
+         severity: "medium"
+       })
```

#### 13. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L19770-L19780` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/138.js#L62) · [Before (L19770-L19780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/138.js#L19770-L19780)

```diff
-     ts.d(Cs, {
-       c: () => ks
-     })
-   },
-   8092: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       b: () => ps
-     });
-     var ks = ts(7914),
-       os = ts(8012),
-       Es = ts(7293);
+     const Ab = new WeakSet;
```

#### 14. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L19783-L19787` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/138.js#L65) · [Before (L19783-L19787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/138.js#L19783-L19787)

```diff
-       return Ps = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
-         return typeof ss
-       } : function(ss) {
-         return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
-       }, Ps(ss)
+       Ab.add(bb)
```

#### 15. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L19789-L19796` → after: `L67-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L67-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/138.js#L67-L95) · [Before (L19789-L19796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/138.js#L19789-L19796)

```diff
- 
-     function Os(ss, Cs) {
-       var ts = Object.keys(ss);
-       if (Object.getOwnPropertySymbols) {
-         var ks = Object.getOwnPropertySymbols(ss);
-         Cs && (ks = ks.filter((function(Cs) {
-           return Object.getOwnPropertyDescriptor(ss, Cs).enumerable
-         }))), ts.push.apply(ts, ks)
+     class wb {
+       constructor(bb, Lb) {
+         this.joinSignal = bb, this.onWaiting = Lb, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, Ab.has(bb) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
+       }
+       async waitToAskAgain(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+         if (this.joinSignal.aborted) return "left";
+         const Qb = function(bb, Lb) {
+             let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
+             const Yb = Math.min(Math.max(bb * 2 ** Lb, 2e3), 15e3);
+             return Math.round(Yb * (.75 + .5 * Qb()))
+           }(bb, null === Lb ? this.restartWaits : this.transientWaits),
+           Yb = performance.now();
+         let Vb;
+         return null === Lb ? (this.deadline ??= Yb + 18e4, Vb = this.deadline) : (this.transientDeadline ??= Lb + 6e4, Vb = this.transientDeadline), Yb + Qb > Vb ? "over" : (null === Lb ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, a … [truncated]
+           function(bb, Lb) {
+ ... (13 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L19798-L19808` → after: `L97-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/138.js#L97-L98) · [Before (L19798-L19808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/138.js#L19798-L19808)

```diff
-       return ts
-     }
- 
-     function zs(ss) {
-       for (var Cs = 1; Cs < arguments.length; Cs++) {
-         var ts = null != arguments[Cs] ? arguments[Cs] : {};
-         Cs % 2 ? Os(Object(ts), !0).forEach((function(Cs) {
-           hs(ss, Cs, ts[Cs])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(ts)) : Os(Object(ts)).forEach((function(Cs) {
-           Object.defineProperty(ss, Cs, Object.getOwnPropertyDescriptor(ts, Cs))
-         }))
+       placed() {
+         this.shownWaiting && this.onWaiting(!1)
```

#### 17. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L19833-L19846` → after: `L101-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L101-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/138.js#L101-L117) · [Before (L19833-L19846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/138.js#L19833-L19846)

```diff
-     var ps = function(ss) {
-       var Cs = ss.children,
-         ts = ss.formattedGraphicalItems,
-         Ps = ss.legendWidth,
-         Os = ss.legendContent,
-         hs = (0, Es.h)(Cs, ks.c);
-       if (!hs) return null;
-       var ps, xs = ks.c.defaultProps,
-         Ds = void 0 !== xs ? zs(zs({}, xs), hs.props) : {};
-       return ps = hs.props && hs.props.payload ? hs.props && hs.props.payload : "children" === Os ? (ts || []).reduce((function(ss, Cs) {
-         var ts = Cs.item,
-           ks = Cs.props,
-           os = ks.sectors || ks.data || [];
-         return ss.concat(os.map((function(ss) {
+     async function Xb(bb, Lb, Qb) {
+       let Yb = bb,
+         Hb = !1;
+       for (;;) {
+         var fb;
+         if (!Yb.result.isError()) return Qb.placed(), Yb;
+         const bb = Yb.result.asError(),
+           {
+             retryAfterMs: mb,
+             ...Ab
+           } = bb.debugResult,
+           Fb = void 0 === mb ? rb(bb) : null;
+         if (void 0 === mb && null === Fb) return Yb;
+         const wb = await Qb.waitToAskAgain(null !== mb && void 0 !== mb ? mb : Sb, null === Fb ? null : null !== (fb = Yb.askedAt) && void 0 !== fb ? fb : Yb.at);
+         if ("left" === wb) return null;
+         if ("over" === wb) {
+ ... (1 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L19848-L19851` → after: `L119-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L119-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/138.js#L119-L124) · [Before (L19848-L19851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/138.js#L19848-L19851)

```diff
-             type: hs.props.iconType || ts.props.legendType,
-             value: ss.name,
-             color: ss.fill,
-             payload: ss
+             result: Vb.d.errorWithCode(bb.message, bb.code, {
+               ...Ab,
+               serverWaitEnded: !0
+             }),
+             at: Yb.at,
+             askedAt: Yb.askedAt
```

#### 19. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L19869-L19885` → after: `L127-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L127-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/138.js#L127-L128) · [Before (L19869-L19885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/138.js#L19869-L19885)

```diff
-       })), zs(zs(zs({}, Ds), ks.c.getWithHeight(hs, Ps)), {}, {
-         payload: ps,
-         item: hs
-       })
-     }
-   },
-   7855: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       e: () => Os
-     });
-     var ks = ts(7859),
-       os = ts.n(ks),
-       Es = ts(7138),
-       Ps = ts.n(Es);
- 
-     function Os(ss, Cs, ts) {
- ... (1 more removed lines; see GitHub link above)
+         Hb ||= null !== Fb, Yb = await Lb("unreachable" === Fb)
+       }
```

#### 20. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L19888-L19894` → after: `L131-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L131-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/138.js#L131-L133) · [Before (L19888-L19894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/138.js#L19888-L19894)

```diff
-   7326: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => ps,
-       f: () => hs,
-       i: () => Os,
-       l: () => xs,
-       n: () => Ds
+   45021: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       gamePackSource: () => Vb
```

#### 21. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L19896-L19898` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/138.js#L135) · [Before (L19896-L19898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/138.js#L19896-L19898)

```diff
-     var ks = ts(49),
-       os = ts(6971),
-       Es = ts.n(os);
+     var Yb = Qb(7019);
```

#### 22. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L19901-L19982` → after: `L138-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L138-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/138.js#L138-L140) · [Before (L19901-L19982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/138.js#L19901-L19982)

```diff
-       return Ps = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
-         return typeof ss
-       } : function(ss) {
-         return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
-       }, Ps(ss)
-     }
-     var Os = ["aria-activedescendant", "aria-atomic", "aria-autocomplete", "aria-busy", "aria-checked", "aria-colcount", "aria-colindex", "aria-colspan", "aria-controls", "aria-current", "aria-describedby", "aria-details", "aria-disabled", "aria-errormessage", "aria-expanded", "a … [truncated]
-       zs = ["points", "pathLength"],
-       hs = {
-         svg: ["viewBox", "children"],
-         polygon: zs,
-         polyline: zs
-       },
-       ps = ["dangerouslySetInnerHTML", "onCopy", "onCopyCapture", "onCut", "onCutCapture", "onPaste", "onPasteCapture", "onCompositionEnd", "onCompositionEndCapture", "onCompositionStart", "onCompositionStartCapture", "onCompositionUpdate", "onCompositionUpdateCapture", "onFocus" … [truncated]
-       xs = function(ss, Cs) {
-         if (!ss || "function" === typeof ss || "boolean" === typeof ss) return null;
- ... (66 more removed lines; see GitHub link above)
+       return {
+         packKey: async Lb => (await (0, Yb.f)(bb, Lb)).customTexturePackKey,
+         fetchPack: Yb.b
```

#### 23. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L19989-L20015` → after: `L144-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L144-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/138.js#L144-L150) · [Before (L19989-L20015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/138.js#L19989-L20015)

```diff
-   7302: (ss, Cs, ts) => {
-     ss.exports = ts(7311)
-   },
-   6954: (ss, Cs, ts) => {
-     function ks(ss) {
-       var Cs, ts, os = "";
-       if ("string" == typeof ss || "number" == typeof ss) os += ss;
-       else if ("object" == typeof ss)
-         if (Array.isArray(ss)) {
-           var Es = ss.length;
-           for (Cs = 0; Cs < Es; Cs++) ss[Cs] && (ts = ks(ss[Cs])) && (os && (os += " "), os += ts)
-         } else
-           for (ts in ss) ss[ts] && (os && (os += " "), os += ts);
-       return os
-     }
-     ts.d(Cs, {
- ... (11 more removed lines; see GitHub link above)
+   58182: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       fetchGuestContext: () => Gb,
+       guestJoinTarget: () => sb,
+       guestJoinWithPack: () => kb,
+       guestPackForGame: () => Tb,
+       invalidateGuestTrafficCode: () => Nb
```

#### 24. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L20017-L20018` → after: `L152-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L152-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/138.js#L152-L161) · [Before (L20017-L20018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/138.js#L20017-L20018)

```diff
-     var ks = ts(8020),
-       os = ts(8028);
+     var Yb = Qb(1513),
+       Vb = Qb(1484),
+       Hb = Qb(1868),
+       Sb = Qb(111),
+       rb = Qb(39924),
+       fb = Qb(11192),
+       mb = Qb(1403),
+       Ab = Qb(39413),
+       Fb = Qb(45021),
+       wb = Qb(44869);
```

#### 25. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L20021-L20075` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/138.js#L164) · [Before (L20021-L20075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/138.js#L20021-L20075)

```diff
-       var ss, Cs, ts = (0, os.e)().unknown(void 0),
-         Ps = ts.domain,
-         Os = ts.range,
-         zs = 0,
-         hs = 1,
-         ps = !1,
-         xs = 0,
-         Ds = 0,
-         qs = .5;
- 
-       function fs() {
-         var ts = Ps().length,
-           ks = hs < zs,
-           os = ks ? hs : zs,
-           Es = ks ? zs : hs;
-         ss = (Es - os) / Math.max(1, ts - xs + 2 * Ds), ps && (ss = Math.floor(ss)), os += (Es - os - ss * (ts - xs)) * qs, Cs = ss * (1 - xs), ps && (os = Math.round(os), Cs = Math.round(Cs));
- ... (39 more removed lines; see GitHub link above)
+       if (Sb.featureFlags.useTurnstile) throw new Ab.TurnstilePageError
```

#### 26. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L20079-L20161` → after: `L168-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L168-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/138.js#L168-L170) · [Before (L20079-L20161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/138.js#L20079-L20161)

```diff
-       return Ps(Es.apply(null, arguments).paddingInner(1))
-     }
-   },
-   8020: (ss, Cs, ts) => {
-     function ks(ss, Cs) {
-       switch (arguments.length) {
-         case 0:
-           break;
-         case 1:
-           this.range(ss);
-           break;
-         default:
-           this.range(Cs).domain(ss)
-       }
-       return this
-     }
- ... (67 more removed lines; see GitHub link above)
+       return (0, mb.fetchAnonymousUserContext)(!0, {
+         canPrompt: !1
+       }).catch((bb => (console.warn("the guest context didn't load", bb), null)))
```

#### 27. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L20163-L20191` → after: `L172-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L172-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/138.js#L172-L178) · [Before (L20163-L20191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/138.js#L20163-L20191)

```diff
- 
-     function Ps(ss, Cs) {
-       let {
-         _intern: ts,
-         _key: ks
-       } = ss;
-       const os = ks(Cs);
-       return ts.has(os) && (Cs = ts.get(os), ts.delete(os)), Cs
-     }
- 
-     function Os(ss) {
-       return null !== ss && "object" === typeof ss ? ss.valueOf() : ss
-     }
-     var zs = ts(8020);
-     const hs = Symbol("implicit");
- 
- ... (13 more removed lines; see GitHub link above)
+     async function Tb(bb, Lb, Qb, Yb) {
+       try {
+         const Vb = await Qb;
+         if (null === Vb) return void console.warn(`the texture pack step for ${bb} has no guest context: the pack in play stays`);
+         await Lb.packForGame(bb, (0, Fb.gamePackSource)(Vb), Yb)
+       } catch (Vb) {
+         console.warn(`the texture pack step for ${bb} failed: the pack in play stays`, Vb)
```

#### 28. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L20206-L20214` → after: `L181-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L181-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/138.js#L181-L184) · [Before (L20206-L20214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/138.js#L20206-L20214)

```diff
-   },
-   8100: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => ks
-     });
-     Array.prototype.slice;
- 
-     function ks(ss) {
-       return "object" === typeof ss && "length" in ss ? ss : Array.from(ss)
+     async function kb(bb, Lb, Qb, Yb) {
+       Xb();
+       const Vb = Gb();
+       return await Qb(((Lb, Qb) => Tb(bb, Lb, Vb, Qb))), sb(bb, Lb, Yb(), await Vb)
```

#### 29. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L20216-L20221` → after: `L186-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L186-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/138.js#L186-L196) · [Before (L20216-L20221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/138.js#L20216-L20221)

```diff
-   },
-   7980: (ss, Cs, ts) => {
-     function ks(ss) {
-       return function() {
-         return ss
-       }
+     let ib = null,
+       ab = null;
+     async function lb() {
+       if ((null === ib || ib.hasExpired()) && (ab ??= (0, mb.fetchAnonymousUserContext)(!0, {
+           canPrompt: !1
+         }).then((bb => {
+           ib = bb
+         })).finally((() => {
+           ab = null
+         })), await ab), null === ib) throw new Error("no guest context to post as");
+       return ib.getMetricsCookies()
```

#### 30. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L20223-L20238` → after: `L198-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L198-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/138.js#L198-L200) · [Before (L20223-L20238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/138.js#L20223-L20238)

```diff
-     ts.d(Cs, {
-       d: () => ks
-     })
-   },
-   7982: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       e: () => hs
-     });
-     const ks = Math.PI,
-       os = 2 * ks,
-       Es = 1e-6,
-       Ps = os - Es;
- 
-     function Os(ss) {
-       this._ += ss[0];
-       for (let Cs = 1, ts = ss.length; Cs < ts; ++Cs) this._ += arguments[Cs] + ss[Cs]
+     async function Nb() {
+       var bb;
+       await (null === (bb = ib) || void 0 === bb ? void 0 : bb.invalidateTrafficCode())
```

#### 31. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L20240-L20249` → after: `L202-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L202-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/138.js#L202-L217) · [Before (L20240-L20249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/138.js#L20240-L20249)

```diff
-     class zs {
-       constructor(ss) {
-         this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == ss ? Os : function(ss) {
-           let Cs = Math.floor(ss);
-           if (!(Cs >= 0)) throw new Error(`invalid digits: ${ss}`);
-           if (Cs > 15) return Os;
-           const ts = 10 ** Cs;
-           return function(ss) {
-             this._ += ss[0];
-             for (let Cs = 1, ks = ss.length; Cs < ks; ++Cs) this._ += Math.round(arguments[Cs] * ts) / ts + ss[Cs]
+     async function sb(bb, Lb, Qb) {
+       let Sb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+       Xb();
+       const Ab = null !== Sb && void 0 !== Sb ? Sb : await (0, mb.fetchAnonymousUserContext)(!0, {
+         canPrompt: !1
+       });
+       if (ib = Ab, Ab.isLoggedIn()) throw new Error("the shell's page joins as a guest only");
+       const Fb = await async function(bb, Lb, Qb) {
+         const Vb = async Vb => {
+           const Sb = performance.now();
+           let mb;
+           try {
+             const Sb = await Hb.c.matchmakePlayer(bb, Lb, Qb, (0, rb.b)(), Vb);
+             mb = "gameServerHost" in Sb ? Yb.d.value(Sb) : (0, fb.f)(Sb.failReason)
+           } catch (Fb) {
+             mb = (0, fb.j)(Fb)
```

#### 32. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L20251-L20338` → after: `L219-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L219-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/138.js#L219-L246) · [Before (L20251-L20338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/138.js#L20251-L20338)

```diff
-         }(ss)
-       }
-       moveTo(ss, Cs) {
-         this._append`M${this._x0=this._x1=+ss},${this._y0=this._y1=+Cs}`
-       }
-       closePath() {
-         null !== this._x1 && (this._x1 = this._x0, this._y1 = this._y0, this._append`Z`)
-       }
-       lineTo(ss, Cs) {
-         this._append`L${this._x1=+ss},${this._y1=+Cs}`
-       }
-       quadraticCurveTo(ss, Cs, ts, ks) {
-         this._append`Q${+ss},${+Cs},${this._x1=+ts},${this._y1=+ks}`
-       }
-       bezierCurveTo(ss, Cs, ts, ks, os, Es) {
-         this._append`C${+ss},${+Cs},${+ts},${+ks},${this._x1=+os},${this._y1=+Es}`
- ... (72 more removed lines; see GitHub link above)
+           return {
+             result: mb,
+             at: performance.now(),
+             askedAt: Sb
+           }
+         }, Sb = new fb.c((new AbortController).signal, (() => {})), mb = await (0, fb.n)(await Vb(!1), Vb, Sb);
+         if (!mb.result.isError()) return mb.result.getValue();
+         const Ab = mb.result.asError(),
+           {
+             error: Fb
+           } = Ab.debugResult;
+         if (Fb instanceof Error) throw Fb;
+         if (void 0 !== Fb) throw new Error(Ab.message);
+         throw new Error(`matchmaking refused: ${Ab.message}`)
+       }(Ab, Lb, bb), Gb = performance.now(), Tb = Vb.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(Fb.gameServerHost);
+       if (Tb.isError()) throw new Error(`no socket URL for ${Fb.gameServerHost}: ${Tb.asError().message}`);
+ ... (12 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/139.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/139.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28)

#### 1. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L5-L30` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/139.js#L4-L7) · [Before (L5-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/139.js#L5-L30)

```diff
-   8342: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       Graph: () => Ws,
-       debug: () => ct,
-       default: () => Rt,
-       graphlib: () => Es,
-       layout: () => Ht,
-       util: () => Kt,
-       version: () => OC
-     });
-     var ks = Object.defineProperty,
-       os = (ss, Cs, ts) => ((ss, Cs, ts) => Cs in ss ? ks(ss, Cs, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: ts
- ... (10 more removed lines; see GitHub link above)
+   7019: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => Sb,
+       f: () => Hb
```

#### 2. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L32-L606` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/139.js#L9-L11) · [Before (L32-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/139.js#L32-L606)

```diff
-     var Ps = Object.defineProperty,
-       Os = (ss, Cs) => {
-         for (var ts in Cs) Ps(ss, ts, {
-           get: Cs[ts],
-           enumerable: !0
-         })
-       },
-       zs = class {
-         constructor(ss) {
-           this._isDirected = !0, this._isMultigraph = !1, this._isCompound = !1, this._nodes = {}, this._in = {}, this._preds = {}, this._out = {}, this._sucs = {}, this._edgeObjs = {}, this._edgeLabels = {}, this._nodeCount = 0, this._edgeCount = 0, this._defaultNodeLabelFn = () … [truncated]
-         }
-         isDirected() {
-           return this._isDirected
-         }
-         isMultigraph() {
-           return this._isMultigraph
- ... (559 more removed lines; see GitHub link above)
+     var Yb = Qb(1484),
+       Vb = Qb(1868);
+     async function Hb(bb, Lb) {
```

#### 3. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L608` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/139.js#L13) · [Before (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/139.js#L608)

```diff
-         Bs(ss)
+         return await Vb.c.getGame(bb, Lb, !0)
```

#### 4. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L610-L1190` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/139.js#L15-L16) · [Before (L610-L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/139.js#L610-L1190)

```diff
-         if (Cs instanceof Fs) return !1;
-         throw Cs
-       }
-       return !0
-     }
- 
-     function cs(ss, Cs, ts, ks, os) {
-       Array.isArray(Cs) || (Cs = [Cs]);
-       let Es = Cs => {
-           var ts;
-           return null != (ts = ss.isDirected() ? ss.successors(Cs) : ss.neighbors(Cs)) ? ts : []
-         },
-         Ps = {};
-       return Cs.forEach((function(Cs) {
-         if (!ss.hasNode(Cs)) throw new Error("Graph does not have node: " + Cs);
-         os = Ks(ss, Cs, "post" === ts, Ps, Es, ks, os)
- ... (565 more removed lines; see GitHub link above)
+         if ((0, Vb.f)(Qb)) throw Qb;
+         return console.error("Failed to get game, asking again", Qb), await Vb.c.getGame(bb, Lb, !0)
```

#### 5. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1198-L1250` → after: `L19-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L19-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/139.js#L19-L22) · [Before (L1198-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/139.js#L1198-L1250)

```diff
-     var yC = function(ss) {
-       let Cs = function(ss) {
-           let Cs = {},
-             ts = 0;
- 
-           function ks(os) {
-             let Es = ts;
-             ss.children(os).forEach(ks), Cs[os] = {
-               low: Es,
-               lim: ts++
-             }
-           }
-           return ss.children(EC).forEach(ks), Cs
-         }(ss),
-         ts = ss.graph();
-       if (!Array.isArray(ts.dummyChains)) return;
- ... (37 more removed lines; see GitHub link above)
+     async function Sb(bb) {
+       const Lb = await fetch(`${Yb.clientSideServerUrls.s3Url}/${bb}`, {
+         headers: {
+           Accept: "application/json"
```

#### 6. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1252-L1275` → after: `L24-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L24-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/139.js#L24-L27) · [Before (L1252-L1275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/139.js#L1252-L1275)

```diff
-       }))
-     };
- 
-     function WC(ss) {
-       let Cs = is(ss, "root", {}, "_root"),
-         ts = function(ss) {
-           let Cs = {};
- 
-           function ts(ks, os) {
-             let Es = ss.children(ks);
-             Es && Es.length && Es.forEach((ss => ts(ss, os + 1))), Cs[ks] = os
-           }
-           return ss.children(EC).forEach((ss => ts(ss, 1))), Cs
-         }(ss),
-         ks = Object.values(ts),
-         os = ds(Math.max, ks) - 1,
- ... (8 more removed lines; see GitHub link above)
+       });
+       if (404 === Lb.status || 403 === Lb.status) return null;
+       if (!Lb.ok) throw new Error(`Failed to download the texture pack (${Lb.status})`);
+       return await Lb.json()
```

#### 7. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1277-L2003` → after: `L29-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L29-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/139.js#L29-L34) · [Before (L1277-L2003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/139.js#L1277-L2003)

```diff
- 
-     function iC(ss, Cs, ts, ks, os, Es, Ps) {
-       var Os;
-       let zs = ss.children(Ps);
-       if (!zs.length) return void(Ps !== Cs && ss.setEdge(Cs, Ps, {
-         weight: 0,
-         minlen: ts
-       }));
-       let hs = Is(ss, "_bt"),
-         ps = Is(ss, "_bb"),
-         xs = ss.node(Ps);
-       ss.setParent(hs, Ps), xs.borderTop = hs, ss.setParent(ps, Ps), xs.borderBottom = ps, zs.forEach((Os => {
-         var zs;
-         iC(ss, Cs, ts, ks, os, Es, Os);
-         let xs = ss.node(Os),
-           Ds = xs.borderTop ? xs.borderTop : Os,
- ... (711 more removed lines; see GitHub link above)
+   },
+   45021: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       gamePackSource: () => Vb
+     });
+     var Yb = Qb(7019);
```

#### 8. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L2006-L2014` → after: `L37-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L37-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/139.js#L37-L39) · [Before (L2006-L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/139.js#L2006-L2014)

```diff
-       return Mt(ss, ms, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}), ss
-     }
- 
-     function Tt(ss, Cs, ts) {
-       let ks = Cs;
-       for (; void 0 !== ks;) {
-         let Cs = ss.parent(ks);
-         if (Cs === ts) return ks;
-         ks = Cs
+       return {
+         packKey: async Lb => (await (0, Yb.f)(bb, Lb)).customTexturePackKey,
+         fetchPack: Yb.b
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/140.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/140.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846)

#### 1. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L4-L4879` → after: `L4-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/140.js#L4-L21) · [Before (L4-L4879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/140.js#L4-L4879)

```diff
-   39754: (ss, Cs, ts) => {
-     function ks(ss, Cs, ts, ks) {
-       return !(ts && !ss.aimable) && (!Cs || ss.gun && "head" !== ks)
-     }
- 
-     function os(ss) {
-       return Math.max(.1 * ss, 1)
-     }
- 
-     function Es(ss, Cs) {
-       return !ss && Cs
-     }
-     ts.d(Cs, {
-       c: () => Es,
-       g: () => os,
-       h: () => ks
- ... (4860 more removed lines; see GitHub link above)
+   7026: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => Gb,
+       g: () => Nb,
+       j: () => Tb,
+       k: () => lb
+     });
+     var Yb = Qb(73),
+       Vb = Qb(7034),
+       Hb = Qb(5878),
+       Sb = Qb(1710),
+       rb = Qb(4449),
+       fb = Qb(1385),
+       mb = Qb.n(fb),
+       Ab = Qb(1694),
+       Fb = Qb(2169),
+ ... (2 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L4881-L4882` → after: `L23-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L23-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/140.js#L23-L67) · [Before (L4881-L4882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/140.js#L4881-L4882)

```diff
-     function Fs() {
-       Fs = function() {}
+     function Gb(bb) {
+       let {
+         label: Lb,
+         onClick: Qb,
+         checked: Yb,
+         circleInfoText: Vb,
+         className: rb,
+         disabled: fb,
+         note: Ab
+       } = bb;
+       return (0, Xb.jsxs)("div", {
+         "aria-disabled": fb || void 0,
+         "data-pad-focusable": !0,
+         className: mb()("SettingBox CheckboxContainer", {
+           [rb]: rb,
+           SettingBoxDisabled: fb
+ ... (29 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L4934-L5005` → after: `L70-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L70-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/140.js#L70-L144) · [Before (L4934-L5005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/140.js#L4934-L5005)

```diff
-         function Hs(...ss) {
-           return ss[Ts[12]] = Ts[0], typeof Os[ss[Ts[2]]] === Ts[17] ? Os[ss[Ts[2]]] = fs(zs[ss[Ts[2]]]) : Os[ss[Ts[2]]]
-         }
-         Fs(as(us, Ss, Gs), as(ns, Gs, Ss), os()[Cs(Ts[106])](vs, Gs, ns));
-         const Ms = os()[Cs(149)](Gs),
-           Xs = os()[Hs(Ts[22])](Ss, Gs) / ss[Ts[35]] / Ms,
-           Vs = Math[Hs(Ts[105])](Xs, Ts[2]) + Ts[0];
-         if (ss[Ts[35]] * ss[Ts[35]] < os()[Ts[101]](ns)) {
-           function Bs(...ss) {
-             for (Fs(ss[Ts[12]] = Ts[0], ss[-Ts[103]] = ':delGVsqQ<A57Jp(B#>)"ja*[!8F_ENn1M%f&u.L`3ZK$HvTP,4;}zoxSXg/Uyt~RhwCO{?DWI|ir2@k+Y^cbm0]6=9', ss[-Ts[10]] = "" + (ss[Ts[2]] || ""), ss[-Ts[102]] = ss[-Ts[10]].length, ss[Ts[65]] = [], ss[Ts[86]] = Ts[2], ss[Ts[24]] = Ts[2],  … [truncated]
-               if (ss[-Ts[30]] = ss[-Ts[103]].indexOf(ss[-Ts[10]][ss[-Ts[82]]]), ss[-Ts[30]] !== -Ts[0])
-                 if (ss[Ts[26]] < Ts[2]) ss[Ts[26]] = ss[-Ts[30]];
-                 else {
-                   Fs(ss[Ts[26]] += ss[-Ts[30]] * Ts[34], ss[Ts[86]] |= ss[Ts[26]] << ss[Ts[24]], ss[Ts[24]] += (ss[Ts[26]] & Ts[36]) > Ts[37] ? Ts[13] : Ts[38]);
-                   do {
-                     Fs(ss[Ts[65]].push(ss[Ts[86]] & Ts[11]), ss[Ts[86]] >>= Ts[10], ss[Ts[24]] -= Ts[10])
- ... (56 more removed lines; see GitHub link above)
+     function Tb(bb) {
+       let {
+         name: Lb,
+         onChange: Qb,
+         min: Vb,
+         max: Hb,
+         step: rb,
+         initValue: fb,
+         circleInfoText: Ab,
+         format: Fb,
+         formatLabel: wb = Fb,
+         className: Gb,
+         padStep: Tb,
+         disabled: kb = !1,
+         selectableMax: ib,
+         cappedNote: lb,
+ ... (59 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L5007-L5023` → after: `L146-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L146-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/140.js#L146-L149) · [Before (L5007-L5023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/140.js#L5007-L5023)

```diff
-         function Ls(...ss) {
-           return ss[Ts[12]] = Ts[0], typeof Os[ss[Ts[2]]] === Ts[17] ? Os[ss[Ts[2]]] = Rs(zs[ss[Ts[2]]]) : Os[ss[Ts[2]]]
-         }
-         let gs = ss[Ts[40]][Ls(Ts[14]) + Ls(169)] * qs;
-         if (!hs) {
-           function ys(...ss) {
-             for (Fs(ss[Ts[12]] = Ts[0], ss[Ts[112]] = 'DqJ!Rncabu>*i%)`LSCBVlToWj?1X^d~<h(ks$v284}6zN5gIMYE=G;p9wrxfA0|"K]F{me:3#_,OPt7UHyZ&[/.+@Q', ss[Ts[40]] = "" + (ss[Ts[2]] || ""), ss[Ts[15]] = ss[Ts[40]].length, ss[Ts[39]] = [], ss[Ts[86]] = Ts[2], ss[Ts[24]] = Ts[2], ss[Ts … [truncated]
-               if (ss[Ts[5]] = ss[Ts[112]].indexOf(ss[Ts[40]][ss[Ts[113]]]), ss[Ts[5]] !== -Ts[0])
-                 if (ss[Ts[6]] < Ts[2]) ss[Ts[6]] = ss[Ts[5]];
-                 else {
-                   Fs(ss[Ts[6]] += ss[Ts[5]] * Ts[34], ss[Ts[86]] |= ss[Ts[6]] << ss[Ts[24]], ss[Ts[24]] += (ss[Ts[6]] & Ts[36]) > Ts[37] ? Ts[13] : Ts[38]);
-                   do {
-                     Fs(ss[Ts[39]].push(ss[Ts[86]] & Ts[11]), ss[Ts[86]] >>= Ts[10], ss[Ts[24]] -= Ts[10])
-                   } while (ss[Ts[24]] > Ts[26]);
-                   ss[Ts[6]] = -Ts[0]
-                 } return ss[Ts[6]] > -Ts[0] && ss[Ts[39]].push((ss[Ts[86]] | ss[Ts[6]] << ss[Ts[24]]) & Ts[11]), ws(ss[Ts[39]])
- ... (1 more removed lines; see GitHub link above)
+     function ib(bb) {
+       var Lb;
+       return (null !== (Lb = String(bb).split(".")[1]) && void 0 !== Lb ? Lb : "").length
+     }
```

#### 5. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L5025-L5026` → after: `L151-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L151-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/140.js#L151-L267) · [Before (L5025-L5026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/140.js#L5025-L5026)

```diff
-           function Ws(...ss) {
-             return ss[Ts[12]] = Ts[0], typeof Os[ss[Ts[2]]] === Ts[17] ? Os[ss[Ts[2]]] = ys(zs[ss[Ts[2]]]) : Os[ss[Ts[2]]]
+     function ab(bb) {
+       let {
+         value: Lb,
+         min: Qb,
+         max: Hb,
+         step: Sb,
+         onChange: rb,
+         orientation: fb,
+         reverse: mb,
+         setIsChanging: Ab,
+         tooltip: Fb,
+         labels: Gb,
+         handleLabel: Tb,
+         format: ab,
+         onChangeStart: lb,
+         onChangeComplete: Nb,
+ ... (101 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L5028-L5033` → after: `L269-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L269-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/140.js#L269-L281) · [Before (L5028-L5033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/140.js#L5028-L5033)

```diff
-           gs *= ss[Ts[40]][Ls(Ts[73]) + Ws(Ts[29])]
-         }
-         let Us = ss[Ts[40]][Ls(172) + Ls(Ts[4]) + "ss"] * Ds;
-         Ds < .3 && (Us *= Ds), gs > Us && (gs = Us), Fs(os()[Ls(174)](ps, ps, gs), ss[Ts[39]][Ls(175) + Ls(176)](ps))
-       }
-       ss[Ts[39]][Cs(Ts[33]) + Ts[114]] = ss[Ts[40]][Cs(178) + Cs(Ts[89]) + Ts[114]] * (hs ? ks : Ps)
+         })
+       })
+     }
+     async function lb() {
+       const bb = Ab.NotificationProvider.showPromptPopup({
+         title: "settingsMenu:reloadPagePopupTitle",
+         subtitle: "settingsMenu:reloadPagePopupSubtitle",
+         confirmText: "settingsMenu:reloadPagePopupConfirm",
+         confirmTooltip: "",
+         cancelText: "general:cancel",
+         cancelTooltip: ""
+       });
+       !0 === await bb.getResult() && (0, Fb.reloadBloxd)()
```

#### 7. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L5085-L5095` → after: `L284-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L284-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/140.js#L284-L306) · [Before (L5085-L5095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/140.js#L5085-L5095)

```diff
-     function zs(ss, Cs, ts, Os, zs, hs, ps) {
-       if (zs.speed) return (0, ks.c)(Cs, ts, Os, zs, hs, ps, ss), void(zs.ticksToReachMaxIdleFriction = Es);
-       const xs = Os.isOnGround(),
-         Ds = Cs.bloxd.getSyncedClientOptions(Cs.bloxd.getPlayerReader(ts)),
-         qs = null === Ds ? Cs.bloxd.getClientPredictedOption(ts, "groundFrictionScale") : Ds.groundFrictionScale,
-         fs = null === Ds ? Cs.bloxd.getClientPredictedOption(ts, "airFrictionScale") : Ds.airFrictionScale,
-         Hs = xs ? qs : fs,
-         Ts = Math.max(Ps, Hs),
-         Ms = zs.ticksToReachMaxIdleFriction / Es,
-         ws = (0, os.w)(Ts, Hs, Ms);
-       hs.friction = ss.standingFriction * ((null === Ds ? Cs.bloxd.getClientPredictedOption(ts, "airMomentumConservation") : Ds.airMomentumConservation) ? ws : Hs), zs.ticksToReachMaxIdleFriction > 0 && zs.ticksToReachMaxIdleFriction--
+     function Nb(bb) {
+       let {
+         label: Lb,
+         options: Qb,
+         value: Yb,
+         onChange: Vb,
+         circleInfoText: Hb
+       } = bb;
+       return (0, Xb.jsxs)("div", {
+         className: "SettingBox SegmentedSettingRow",
+         children: [(0, Xb.jsxs)("div", {
+           className: "SliderText",
+           children: [Lb, Hb && (0, Xb.jsx)(Sb.c, {
+             className: "SettingsTextInputCircleInfo",
+             hoverInfo: Hb
+           })]
+ ... (7 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L5098-L5109` → after: `L309-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L309-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/140.js#L309-L311) · [Before (L5098-L5109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/140.js#L5098-L5109)

```diff
-   41302: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       A: () => fs,
-       e: () => Xs,
-       h: () => us,
-       j: () => ls,
-       k: () => Vs,
-       m: () => Ts,
-       q: () => qs,
-       r: () => Hs,
-       v: () => Gs,
-       z: () => as
+   8691: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       default: () => Rb
```

#### 9. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L5111-L5135` → after: `L313-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L313-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/140.js#L313-L340) · [Before (L5111-L5135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/140.js#L5111-L5135)

```diff
-     var ks = ts(8381),
-       os = ts(40132),
-       Es = ts(11557),
-       Ps = ts(40718);
-     const Os = (0, Es.k)("Water"),
-       zs = (0, Es.k)("Lava"),
-       hs = (0, Es.k)("Air"),
-       ps = {
-         physicsState: {
-           type: ks.q.CAR,
-           tier: ks.h.KART
-         },
-         validBlockIds: "solidBlocks",
-         meshSize: 4,
-         placeSound: null
-       },
- ... (9 more removed lines; see GitHub link above)
+     var Yb = Qb(73),
+       Vb = Qb(1905),
+       Hb = Qb(8572),
+       Sb = Qb(424),
+       rb = Qb(445),
+       fb = Qb(1919),
+       mb = Qb(1821),
+       Ab = Qb(1889),
+       Fb = Qb(1811),
+       wb = Qb(1710),
+       Xb = Qb(1999),
+       Gb = Qb(4343),
+       Tb = Qb(4719),
+       kb = Qb(6135),
+       ib = Qb(1400),
+       ab = Qb(1868),
+ ... (12 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L5137-L5156` → after: `L342-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L342-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/140.js#L342-L366) · [Before (L5137-L5156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/140.js#L5137-L5156)

```diff
-     function Ds(ss, Cs, ts) {
-       return {
-         meshItemName: `INTERNAL_MESH_${ss}`,
-         physicsState: {
-           type: ks.q.CAR,
-           tier: Cs
-         },
-         validBlockIds: "solidBlocks",
-         meshSize: 4,
-         placeSound: null,
-         seats: [{
-           role: "driver",
-           localOffset: [0, .25, -.2]
-         }],
-         settings: {
-           effect: {
- ... (4 more removed lines; see GitHub link above)
+     function pb(bb) {
+       let {
+         details: Lb,
+         owner: Qb,
+         onChanged: Vb
+       } = bb;
+       const {
+         t: Sb
+       } = (0, Nb.F)(), rb = (0, Ab.useNavigatePreserveSearch)(), {
+         userContext: fb
+       } = (0, ib.e)(), [wb, Xb] = (0, Yb.useState)(!1), [Gb, Tb] = (0, Yb.useState)(null), [kb, lb] = (0, Yb.useState)(!1), {
+         packId: sb,
+         name: xb,
+         description: pb,
+         live: Mb
+       } = Lb;
+ ... (9 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L5160-L5335` → after: `L505-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L505-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/140.js#L505-L533) · [Before (L5160-L5335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/140.js#L5160-L5335)

```diff
-     const qs = {
-         Boat: {
-           meshItemName: "INTERNAL_MESH_Boat",
-           physicsState: {
-             type: ks.q.BOAT,
-             tier: ks.e.WOOD
-           },
-           validBlockIds: [Os, zs],
-           meshSize: 1.2,
-           placeSound: "splash1"
-         },
-         "Obsidian Boat": {
-           meshItemName: "INTERNAL_MESH_Obsidian Boat",
-           physicsState: {
-             type: ks.q.BOAT,
-             tier: ks.e.OBSIDIAN
- ... (160 more removed lines; see GitHub link above)
+     var Mb = Qb(90),
+       ob = Qb(2364),
+       jb = Qb(1551),
+       Ib = Qb(7060),
+       Eb = Qb(1484),
+       Ob = Qb(8588),
+       Bb = Qb(8581),
+       hb = Qb(8597);
+ 
+     function tb(bb) {
+       let {
+         item: Lb
+       } = bb;
+       const {
+         t: Qb
+       } = (0, Nb.F)(), [Vb] = (0, Ob.i)(), [Sb, rb] = (0, Yb.useState)(Vb), [fb, mb] = (0, Yb.useState)(!1), [Ab, Fb] = (0, Yb.useState)(!1), {
+ ... (13 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L5337-L5361` → after: `L535-L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L535-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/140.js#L535-L585) · [Before (L5337-L5361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/140.js#L5337-L5361)

```diff
-           validBlockIds: "solidBlocks",
-           meshSize: 4,
-           placeSound: null
-         },
-         "City Mini": Ds("City Mini", ks.h.CAR),
-         "Muscle Car": Ds("Muscle Car", ks.h.CAR),
-         "Police Car": Ds("Police Car", ks.h.CAR),
-         "F1 Racer": Ds("F1 Racer", ks.h.KART),
-         Truck: Ds("Truck", ks.h.ARMORED_CAR),
-         "Monster Truck": Ds("Monster Truck", ks.h.OFF_ROADER),
-         "Amphibious Buggy": {
-           ...Ds("Amphibious Buggy", ks.h.OFF_ROADER, {
-             YP: .5,
-             fluidDragVertical: 2,
-             fluidDragHorizontal: .5,
-             fluidSpeedMultiplier: .6,
- ... (9 more removed lines; see GitHub link above)
+           imageUrl: bb => (0, Hb.A)(wb, Lb, bb, "thumb")
+         }), (0, eb.jsxs)("div", {
+           className: "ShaderPackPreviewStage",
+           children: [!fb && (0, eb.jsxs)("button", {
+             type: "button",
+             className: "ShaderPackPreviewMain",
+             title: null === kb ? void 0 : Qb("shaderPackListing:fullSize"),
+             disabled: null === kb,
+             onClick: () => {
+               Fb(!0)
+             },
+             children: [(0, eb.jsx)("img", {
+               src: Tb,
+               width: Xb,
+               height: Gb,
+               alt: Qb(Jb.eb[Sb]),
+ ... (35 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L5363-L5366` → after: `L587-L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L587-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/140.js#L587-L589) · [Before (L5363-L5366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/140.js#L5363-L5366)

```diff
-         },
-         Motorcycle: Ds("Motorcycle", ks.h.KART)
-       },
-       fs = Object.values(qs).map((ss => ss.meshItemName));
+         })]
+       })
+     }
```

#### 14. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L5369-L5371` → after: `L592-L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L592-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/140.js#L592-L622) · [Before (L5369-L5371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/140.js#L5369-L5371)

```diff
-       for (const Cs of os.c)
-         if (qs[Cs].meshItemName === ss) return Cs;
-       return null
+       let {
+         fullUrl: Lb,
+         largeUrl: Qb,
+         alt: Vb,
+         onClose: Hb
+       } = bb;
+       const Sb = (0, Yb.useRef)(null);
+       return (0, jb.o)("popup", Sb, Hb), (0, Yb.useEffect)((() => {
+         function bb(bb) {
+           "Escape" === bb.key && (bb.stopPropagation(), Hb())
+         }
+         return window.addEventListener("keydown", bb, !0), () => {
+           window.removeEventListener("keydown", bb, !0)
+         }
+       }), [Hb]), (0, Mb.createPortal)((0, eb.jsxs)("div", {
+         ref: Sb,
+ ... (15 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L5374-L5499` → after: `L626-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L626-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/140.js#L626-L693) · [Before (L5374-L5499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/140.js#L5374-L5499)

```diff
-     function Ts(ss, Cs) {
-       const ts = ss.validBlockIds;
-       if (Array.isArray(ts)) return ts.includes(Cs);
-       if (Cs === hs) return !1;
-       if ("solidBlocks" === ts) return !0 !== Es.g[Cs].Jq;
-       if ("solidBlocksOrFluid" === ts) return !0;
-       throw new Error(`Unsupported validBlockIds for ${Cs}: ${JSON.stringify(ts)}`)
-     }
-     const Ms = {
-         meshAttachment: {
-           size: .12,
-           offset: [0, 1.8, -.24],
-           rotation: [0, 0, 0]
-         }
-       },
-       ws = {
- ... (110 more removed lines; see GitHub link above)
+     function ub(bb) {
+       let {
+         item: Lb,
+         packUrl: Qb,
+         baselineUrl: Vb
+       } = bb;
+       const {
+         t: Sb
+       } = (0, Nb.F)(), [rb, fb] = (0, Yb.useState)(50), mb = (0, Yb.useRef)(!1), Ab = (0, Yb.useRef)(null), {
+         width: Fb,
+         height: wb
+       } = Hb.w.large;
+ 
+       function Xb(bb) {
+         fb((Lb => (0, ob.f)(Lb + bb, 0, 100)))
+       }
+ ... (52 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L5501-L5502` → after: `L695-L709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L695-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/140.js#L695-L709) · [Before (L5501-L5502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/140.js#L5501-L5502)

```diff
-         }
-       };
+         }), (0, eb.jsx)("div", {
+           className: "ShaderPackCompareLine"
+         }), (0, eb.jsx)("img", {
+           className: "ShaderPackComparePack",
+           src: Qb,
+           width: Fb,
+           height: wb,
+           alt: "",
+           draggable: !1
+         }), (0, eb.jsx)(Bb.e, {
+           item: Lb,
+           className: "ShaderPackCompareNotice"
+         })]
+       })
+     }
```

#### 17. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L5505-L5506` → after: `L712-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L712-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/140.js#L712-L725) · [Before (L5505-L5506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/140.js#L5505-L5506)

```diff
-       var Cs;
-       return null === ss || void 0 === ss ? null : null !== (Cs = ws[ss]) && void 0 !== Cs ? Cs : null
+       let {
+         side: Lb,
+         onClick: Qb,
+         children: Yb
+       } = bb;
+       return (0, eb.jsx)("button", {
+         type: "button",
+         className: `ShaderPackStageButton ${Lb}`,
+         onClick: Qb,
+         children: (0, eb.jsx)("span", {
+           className: "ShaderPackStageButtonFace SmallTextBold",
+           children: Yb
+         })
+       })
```

#### 18. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L5509-L5544` → after: `L732-L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L732-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/140.js#L732-L738) · [Before (L5509-L5544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/140.js#L5509-L5544)

```diff
-         meshAttachment: {
-           size: 3,
-           offset: [0, .72, .3],
-           rotation: [-Math.PI / 2, Math.PI, Math.PI]
-         }
-       },
-       Ss = {
-         "Wood Hang Glider": {
-           ...As,
-           physicsState: {
-             type: ks.q.GLIDER,
-             tier: ks.l.WOOD
-           }
-         },
-         "Iron Hang Glider": {
-           ...As,
- ... (20 more removed lines; see GitHub link above)
+       compiler: "shaderPack:compilerUnavailable",
+       download: "shaderPackListing:useDownloadFailed",
+       apiVersion: "shaderPackListing:useOtherApiVersion",
+       invalid: "shaderPackListing:useInvalid",
+       errors: "shaderPackListing:useFailsHere",
+       save: "shaderPack:saveFailed"
+     };
```

#### 19. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L5547-L5548` → after: `L741-L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L741-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/140.js#L741-L785) · [Before (L5547-L5548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/140.js#L5547-L5548)

```diff
-       var Cs;
-       return null === ss || void 0 === ss ? null : null !== (Cs = Ss[ss]) && void 0 !== Cs ? Cs : null
+       const {
+         userContext: Lb
+       } = (0, ib.e)(), [Vb, Hb] = (0, Yb.useState)(null), [Sb, rb] = (0, Yb.useState)(!1), [fb, mb] = (0, Yb.useState)(!1), [Ab, Fb] = (0, Yb.useState)(null), wb = null === bb || void 0 === bb ? void 0 : bb.packId, Xb = null === bb || void 0 === bb ? void 0 : bb.sourceHash;
+       return (0, Yb.useEffect)((() => {
+         if (rb(!1), Fb(null), void 0 === wb) return;
+         let bb = !1;
+         return Promise.all([(0, lb.hasUsableWebGpuAdapter)(), (0, Ub.f)()]).then((Lb => {
+           let [Qb, Yb] = Lb;
+           var Vb;
+           bb || (Hb(Qb), rb((null === Yb || void 0 === Yb || null === (Vb = Yb.listing) || void 0 === Vb ? void 0 : Vb.packId) === wb && Yb.listing.sourceHash === Xb))
+         })).catch((Lb => {
+           console.error("Failed to check whether this shader pack can be used", Lb), bb || Hb(!1)
+         })), () => {
+           bb = !0
+         }
+       }), [wb, Xb]), {
+ ... (29 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L5554` → after: `L789-L896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L789-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/140.js#L789-L896) · [Before (L5554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/140.js#L5554)

```diff
-       return ns.has(ss)
+       let {
+         packUse: Lb
+       } = bb;
+       const {
+         t: Qb
+       } = (0, Nb.F)(), {
+         webGpuUsable: Yb,
+         inUse: Vb,
+         busy: Hb,
+         errorKey: Sb,
+         use: rb
+       } = Lb, fb = (0, Db.c)(), mb = Vb && !fb;
+       return (0, eb.jsxs)("div", {
+         className: "ShaderPackUse",
+         children: [(0, eb.jsxs)(Fb.m, {
+           disabled: !0 !== Yb || Vb || fb,
+ ... (92 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L5558` → after: `L900-L918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L900-L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/140.js#L900-L918) · [Before (L5558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/140.js#L5558)

```diff
-       return vs.has(ss)
+       let {
+         item: Lb,
+         favourites: Qb,
+         packUse: Yb
+       } = bb;
+       const Vb = Qb.isFavourite(Lb.packId);
+       return (0, eb.jsxs)("div", {
+         className: "ShaderPackInformationActions",
+         children: [lb.featureFlags.settings.canUseShaderPacks && (0, eb.jsx)(vb, {
+           packUse: Yb
+         }), (0, eb.jsx)(Fb.B, {
+           className: "ShaderPackInformationLike",
+           onClick: () => {
+             Qb.toggle(Lb.packId)
+           },
+           isLiked: !0 === Vb,
+ ... (3 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L5562-L5564` → after: `L922-L1010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L922-L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/140.js#L922-L1010) · [Before (L5562-L5564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/140.js#L5562-L5564)

```diff
-       return ss === ks.q.DEFAULT || function(ss) {
-         return ns.has(ss) || vs.has(ss)
-       }(ss)
+       let {
+         item: Lb,
+         ownerPreview: Qb,
+         bloxdhubSlug: Yb,
+         actions: Vb
+       } = bb;
+       const {
+         t: rb
+       } = (0, Nb.F)(), fb = (0, Tb.p)(), mb = null === Yb ? null : (0, Hb.d)(Yb);
+       return (0, eb.jsxs)("div", {
+         className: "ShaderPackFacts",
+         children: [Lb.description && (0, eb.jsx)("p", {
+           className: "ShaderPackDescription",
+           children: Lb.description
+         }), (0, eb.jsxs)("div", {
+           className: "ShaderPackFeatureList",
+ ... (73 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L5567-L5568` → after: `L1013-L1039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R1013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L1013-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/140.js#L1013-L1039) · [Before (L5567-L5568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/140.js#L5567-L5568)

```diff
-     function as(ss) {
-       return !Gs(ss) && ss !== ks.q.SLEEPING
+     function LL(bb) {
+       let {
+         label: Lb,
+         time: Qb,
+         now: Yb
+       } = bb;
+       const {
+         t: Vb,
+         selectedLanguage: Hb
+       } = (0, Nb.F)(), Sb = new Date(Qb);
+       let fb = Sb.toLocaleDateString();
+       if (Yb - Qb <= 30 * rb.f) {
+         const bb = (0, Nb.p)(Hb.code, "shaderPackListing:timeAgo");
+         fb = Vb("shaderPackListing:timeAgo", {
+           time: (0, rb.fb)(bb, Qb, Yb)
+         })
+ ... (11 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L5571` → after: `L1042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R1042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/140.js#L1042) · [Before (L5571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/140.js#L5571)

```diff
-   8381: (ss, Cs, ts) => {
+   8581: (bb, Lb, Qb) => {
```

#### 25. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L5573-L5579` → after: `L1044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R1044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/140.js#L1044) · [Before (L5573-L5579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/140.js#L5573-L5579)

```diff
-       b: () => Ps,
-       e: () => os,
-       h: () => zs,
-       l: () => Es,
-       n: () => hs,
-       q: () => ks,
-       t: () => Os
+       e: () => rb
```

#### 26. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L5581-L5602` → after: `L1046-L1065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R1046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L1046-L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/140.js#L1046-L1065) · [Before (L5581-L5602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/140.js#L5581-L5602)

```diff
-     let ks = function(ss) {
-         return ss[ss.DEFAULT = 0] = "DEFAULT", ss[ss.BOAT = 1] = "BOAT", ss[ss.GLIDER = 2] = "GLIDER", ss[ss.BALLOON = 3] = "BALLOON", ss[ss.SLEEPING = 4] = "SLEEPING", ss[ss.RIDING_MOB = 5] = "RIDING_MOB", ss[ss.CAR = 6] = "CAR", ss[ss.HOVERCRAFT = 7] = "HOVERCRAFT", ss
-       }({}),
-       os = function(ss) {
-         return ss[ss.WOOD = 0] = "WOOD", ss[ss.OBSIDIAN = 1] = "OBSIDIAN", ss[ss.SPEED = 2] = "SPEED", ss
-       }({}),
-       Es = function(ss) {
-         return ss[ss.WOOD = 0] = "WOOD", ss[ss.IRON = 1] = "IRON", ss[ss.GOLD = 2] = "GOLD", ss[ss.DIAMOND = 3] = "DIAMOND", ss
-       }({}),
-       Ps = function(ss) {
-         return ss[ss.YELLOW = 0] = "YELLOW", ss[ss.WHITE = 1] = "WHITE", ss[ss.RED = 2] = "RED", ss[ss.PURPLE = 3] = "PURPLE", ss[ss.PINK = 4] = "PINK", ss[ss.ORANGE = 5] = "ORANGE", ss[ss.MAGENTA = 6] = "MAGENTA", ss[ss.LIME = 7] = "LIME", ss[ss.LIGHT_GRAY = 8] = "LIGHT_GRAY", s … [truncated]
-       }({}),
-       Os = function(ss) {
-         return ss[ss.ROTATION_1 = 0] = "ROTATION_1", ss[ss.ROTATION_2 = 1] = "ROTATION_2", ss[ss.ROTATION_3 = 2] = "ROTATION_3", ss[ss.ROTATION_4 = 3] = "ROTATION_4", ss
-       }({}),
-       zs = function(ss) {
- ... (6 more removed lines; see GitHub link above)
+     var Yb = Qb(1385),
+       Vb = Qb.n(Yb),
+       Hb = Qb(1477),
+       Sb = Qb(1569);
+ 
+     function rb(bb) {
+       let {
+         item: Lb,
+         className: Qb
+       } = bb;
+       const {
+         t: Yb
+       } = (0, Hb.F)();
+       return null === Lb.renderId || Lb.previewsOutdated ? (0, Sb.jsx)("div", {
+         className: Vb()("ShaderPackPreviewsNotice", Qb),
+         children: (0, Sb.jsx)("span", {
+ ... (4 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L5604` → after: `L1067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R1067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/140.js#L1067) · [Before (L5604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/140.js#L5604)

```diff
-   41318: (ss, Cs, ts) => {
+   8597: (bb, Lb, Qb) => {
```

#### 28. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L5606-L5609` → after: `L1069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R1069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/140.js#L1069) · [Before (L5606-L5609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/140.js#L5606-L5609)

```diff
-       b: () => Es,
-       c: () => Ps,
-       g: () => os,
-       i: () => Os
+       b: () => mb
```

#### 29. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L5611-L5613` → after: `L1071-L1076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R1071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L1071-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/140.js#L1071-L1076) · [Before (L5611-L5613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/140.js#L5611-L5613)

```diff
-     var ks = ts(408);
-     const os = ["Snowball", "Snowball Launcher", "Pebble", "Reinforced Pebble", "Ball", "Reinforced Ball", "Mango", "Moonstone Orb", ...ts(702).A.map((ss => `${ss} Spawn Orb`)), "Fireball", "RPG", "Obby RPG", "Super RPG", "Grenade Launcher", "Iceball", "Bouncy Bomb", "Coconut", " … [truncated]
-       Es = ["Obby RPG"];
+     var Yb = Qb(1385),
+       Vb = Qb.n(Yb),
+       Hb = Qb(8572),
+       Sb = Qb(1477),
+       rb = Qb(8567),
+       fb = Qb(1569);
```

#### 30. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L5616-L5623` → after: `L1079-L1111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R1079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L1079-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/140.js#L1079-L1111) · [Before (L5616-L5623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/140.js#L5616-L5623)

```diff
-       const Cs = ss.indexOf("|");
-       return -1 === Cs ? {
-         item: ss,
-         clientPredictedThrower: null
-       } : {
-         item: ss.slice(0, Cs),
-         clientPredictedThrower: ss.slice(Cs + 1)
-       }
+       let {
+         selected: Lb,
+         onSelect: Qb,
+         imageUrl: Yb
+       } = bb;
+       const {
+         t: mb
+       } = (0, Sb.F)();
+       return (0, fb.jsx)("div", {
+         className: "ShaderPackViewPicker",
+         children: Hb.L.map((bb => {
+           const Hb = Yb(bb);
+           return (0, fb.jsxs)("button", {
+             type: "button",
+             "aria-pressed": bb === Lb,
+             className: Vb()("ShaderPackViewOption", {
+ ... (17 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L5625` → after: `L1113-L1143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R1113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L1113-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/140.js#L1113-L1143) · [Before (L5625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/140.js#L5625)

```diff
-     const Os = [...os, "Arrow", "Arrow of Speed", "Arrow of Slowness", "Arrow of Poison", "Arrow of Weakness", "Arrow of Knockback", "Arrow of Strength", "Arrow of Defense", "Arrow of Invisibility", "Arrow of Jumping", "Arrow of Milk", "Arrow of Instant Damage", "Arrow of Regener … [truncated]
+   },
+   7060: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Hb,
+       g: () => Sb
+     });
+     var Yb = Qb(73);
+     const Vb = new WeakMap,
+       Hb = bb => {
+         var Lb;
+         const Qb = bb.closest("[data-pad-slider]");
+         return Qb && null !== (Lb = Vb.get(Qb)) && void 0 !== Lb ? Lb : null
+       },
+       Sb = (bb, Lb) => {
+         const Qb = (0, Yb.useRef)(Lb);
+         Qb.current = Lb, (0, Yb.useEffect)((() => {
+ ... (15 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/141.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/141.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5)

#### 1. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/141.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/141.js#L4)

```diff
-   8384: (ss, Cs, ts) => {
+   7070: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L9-L47` → after: `L64-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L64-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/141.js#L64-L211) · [Before (L9-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/141.js#L9-L47)

```diff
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
-       airJumpCount: 0,
-       jumpHoldThrust: null,
-       bunnyhopMaxMultiplier: 1.3,
-       music: null,
-       musicVolumeLevel: .6,
- ... (23 more removed lines; see GitHub link above)
+       strict: "shaderPack:variantStrict",
+       nonStrict: "shaderPack:variantNonStrict",
+       terrain: "shaderPack:variantTerrain",
+       liquid: "shaderPack:variantLiquid",
+       model: "shaderPack:variantModel",
+       sky: "shaderPack:variantSky"
+     };
+ 
+     function rb(bb) {
+       let {
+         diagnostics: Lb,
+         more: Qb = 0,
+         t: Yb
+       } = bb;
+       return (0, Hb.jsxs)("ul", {
+         className: "ShaderPackDiagnostics",
+ ... (132 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L49-L173` → after: `L213-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L213-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/141.js#L213-L507) · [Before (L49-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/141.js#L49-L173)

```diff
-       },
-       canCustomiseChar: !0,
-       defaultBlock: "Block of Gold",
-       cantChangeError: "You cannot modify this block",
-       cantBreakError: null,
-       cantBuildError: null,
-       touchscreenActionButton: null,
-       strictFluidBuckets: !0,
-       preserveProtectedFluidSources: !1,
-       fillBrokenBlocksWithWater: !1,
-       fluidFlow: !1,
-       canUseZoomKey: !0,
-       canAltAction: !0,
-       canSeeNametagsThroughWalls: !0,
-       showBasicMovementControls: !0,
-       survivalOnboarding: null,
- ... (109 more removed lines; see GitHub link above)
+       }
+     }
+   },
+   7066: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => rb,
+       e: () => Sb,
+       i: () => Hb
+     });
+     var Yb = Qb(4869);
+     const Vb = [bb => bb.strict ? "strict" : "nonStrict", bb => bb.program];
+ 
+     function Hb(bb, Lb) {
+       let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const Yb = {};
+       for (const Vb in Qb) Yb[Vb] = `\0${Vb}\0`;
+ ... (279 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/142.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/142.js` (66 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0)

#### 1. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L4` → after: `L5-L15797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L5-L15797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/142.js#L5-L15797) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/142.js#L4)

```diff
-   8403: (ss, Cs, ts) => {
+   8224: function(bb, Lb, Qb) {
+     var Yb;
+     ! function() {
+       var Vb, Hb = 1e9,
+         Sb = {
+           precision: 20,
+           rounding: 4,
+           toExpNeg: -7,
+           toExpPos: 21,
+           LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
+         },
+         rb = !0,
+         fb = "[DecimalError] ",
+         mb = fb + "Invalid argument: ",
+         Ab = fb + "Exponent out of range: ",
+         Fb = Math.floor,
+ ... (15777 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L8` → after: `L15801-L18148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R15801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L15801-L18148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/142.js#L15801-L18148) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/142.js#L8)

```diff
-       g: () => Es
+       h: () => cS,
+       j: () => CS,
+       k: () => yS,
+       m: () => Hr,
+       n: () => MS,
+       r: () => pS,
+       s: () => dS,
+       w: () => RS,
+       A: () => vS,
+       B: () => BS,
+       E: () => JS,
+       H: () => ES,
+       I: () => Lr,
+       M: () => KS,
+       P: () => ZS,
+       S: () => br,
+ ... (2332 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L10-L13` → after: `L18150-L18503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R18150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L18150-L18503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/142.js#L18150-L18503) · [Before (L10-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/142.js#L10-L13)

```diff
-     var ks = ts(1170);
-     class os extends Error {
-       constructor(ss) {
-         super("The game server didn't answer in time"), this.leg = ss, this.name = "SeatRequestTimedOut"
+     var GH = Qb(8243),
+       TH = Qb(8114);
+ 
+     function kH(bb) {
+       for (var Lb = bb.length, Qb = new Array(Lb); --Lb >= 0;) Qb[Lb] = Lb;
+       return Qb
+     }
+ 
+     function iH(bb, Lb) {
+       return bb[Lb]
+     }
+ 
+     function aH(bb) {
+       const Lb = [];
+       return Lb.key = bb, Lb
+     }
+ ... (338 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L16-L18` → after: `L18507-L18515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R18507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L18507-L18515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/142.js#L18507-L18515) · [Before (L16-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/142.js#L16-L18)

```diff
-     const Es = new class {
-       constructor() {
-         this.count = 0, this.answers = 0, this.waiting = new Set
+ 
+     function zS(bb) {
+       for (var Lb = 1; Lb < arguments.length; Lb++) {
+         var Qb = null != arguments[Lb] ? arguments[Lb] : {};
+         Lb % 2 ? xS(Object(Qb), !0).forEach((function(Lb) {
+           PS(bb, Lb, Qb[Lb])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(bb, Object.getOwnPropertyDescriptors(Qb)) : xS(Object(Qb)).forEach((function(Lb) {
+           Object.defineProperty(bb, Lb, Object.getOwnPropertyDescriptor(Qb, Lb))
+         }))
```

#### 5. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L20-L21` → after: `L18517-L18553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R18517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L18517-L18553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/142.js#L18517-L18553) · [Before (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/142.js#L20-L21)

```diff
-       get answered() {
-         return this.answers
+       return bb
+     }
+ 
+     function PS(bb, Lb, Qb) {
+       return (Lb = function(bb) {
+         var Lb = function(bb, Lb) {
+           if ("object" != lS(bb) || !bb) return bb;
+           var Qb = bb[Symbol.toPrimitive];
+           if (void 0 !== Qb) {
+             var Yb = Qb.call(bb, Lb || "default");
+             if ("object" != lS(Yb)) return Yb;
+             throw new TypeError("@@toPrimitive must return a primitive value.")
+           }
+           return ("string" === Lb ? String : Number)(bb)
+         }(bb, "string");
+         return "symbol" == lS(Lb) ? Lb : Lb + ""
+ ... (21 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L23-L24` → after: `L18555-L19076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R18555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L18555-L19076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/142.js#L18555-L19076) · [Before (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/142.js#L23-L24)

```diff
-       answer() {
-         this.answers++
+       return (Yb ? Vb.filter((function(bb) {
+         return !PH()(bb)
+       })) : Vb).map((function(bb) {
+         return (0, kS.q)(bb) || bb instanceof Date ? bb : ""
+       }))
+     }
+     var eS = function(bb) {
+         var Lb, Qb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
+           Yb = arguments.length > 2 ? arguments[2] : void 0,
+           Vb = arguments.length > 3 ? arguments[3] : void 0,
+           Hb = -1,
+           Sb = null !== (Lb = null === Qb || void 0 === Qb ? void 0 : Qb.length) && void 0 !== Lb ? Lb : 0;
+         if (Sb <= 1) return 0;
+         if (Vb && "angleAxis" === Vb.axisType && Math.abs(Math.abs(Vb.range[1] - Vb.range[0]) - 360) <= 1e-6)
+           for (var rb = Vb.range, fb = 0; fb < Sb; fb++) {
+             var mb = fb > 0 ? Yb[fb - 1].coordinate : Yb[Sb - 1].coordinate,
+ ... (506 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L26-L28` → after: `L19078-L19184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R19078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L19078-L19184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/142.js#L19078-L19184) · [Before (L26-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/142.js#L26-L28)

```diff
-       add() {
-         this.count++;
-         for (const ss of this.waiting) ss()
+       var fb = gS(Vb, PH()(Sb) ? Lb.dataKey : Sb);
+       return PH()(fb) ? null : Lb.scale(fb)
+     }
+     var RS = function(bb) {
+         var Lb = bb.axis,
+           Qb = bb.ticks,
+           Yb = bb.offset,
+           Vb = bb.bandSize,
+           Hb = bb.entry,
+           Sb = bb.index;
+         if ("category" === Lb.type) return Qb[Sb] ? Qb[Sb].coordinate + Yb : null;
+         var rb = gS(Hb, Lb.dataKey, Lb.domain[Sb]);
+         return PH()(rb) ? null : Lb.scale(rb) - Vb / 2 + Yb
+       },
+       dS = function(bb) {
+         var Lb = bb.numericAxis,
+ ... (91 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L30-L31` → after: `L19186-L19208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R19186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L19186-L19208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/142.js#L19186-L19208) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/142.js#L30-L31)

```diff
-       remove() {
-         this.count--
+   },
+   8150: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => wb,
+       f: () => Fb
+     });
+     var Yb = Qb(8005);
+ 
+     function Vb(bb) {
+       return Vb = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(bb) {
+         return typeof bb
+       } : function(bb) {
+         return bb && "function" == typeof Symbol && bb.constructor === Symbol && bb !== Symbol.prototype ? "symbol" : typeof bb
+       }, Vb(bb)
+     }
+ 
+ ... (7 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L33-L40` → after: `L19210-L19219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R19210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L19210-L19219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/142.js#L19210-L19219) · [Before (L33-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/142.js#L33-L40)

```diff
-       whenSlow(ss) {
-         return this.count > 0 || ss.aborted ? Promise.resolve(!ss.aborted) : new Promise((Cs => {
-           const ts = () => {
-             this.waiting.delete(ts), Cs(!ss.aborted)
-           };
-           this.waiting.add(ts), ss.addEventListener("abort", ts, {
-             once: !0
-           })
+       return Qb
+     }
+ 
+     function Sb(bb) {
+       for (var Lb = 1; Lb < arguments.length; Lb++) {
+         var Qb = null != arguments[Lb] ? arguments[Lb] : {};
+         Lb % 2 ? Hb(Object(Qb), !0).forEach((function(Lb) {
+           rb(bb, Lb, Qb[Lb])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(bb, Object.getOwnPropertyDescriptors(Qb)) : Hb(Object(Qb)).forEach((function(Lb) {
+           Object.defineProperty(bb, Lb, Object.getOwnPropertyDescriptor(Qb, Lb))
```

#### 10. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L43-L48` → after: `L19222-L19414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R19222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L19222-L19414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/142.js#L19222-L19414) · [Before (L43-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/142.js#L43-L48)

```diff
-     };
-     class Ps {
-       constructor(ss) {
-         this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new ks.e(45e3, ss), this.slow = new ks.e(8e3, (() => {
-           this.countedSlow = !0, Es.add()
-         }))
+       return bb
+     }
+ 
+     function rb(bb, Lb, Qb) {
+       return (Lb = function(bb) {
+         var Lb = function(bb, Lb) {
+           if ("object" != Vb(bb) || !bb) return bb;
+           var Qb = bb[Symbol.toPrimitive];
+           if (void 0 !== Qb) {
+             var Yb = Qb.call(bb, Lb || "default");
+             if ("object" != Vb(Yb)) return Yb;
+             throw new TypeError("@@toPrimitive must return a primitive value.")
+           }
+           return ("string" === Lb ? String : Number)(bb)
+         }(bb, "string");
+         return "symbol" == Vb(Lb) ? Lb : Lb + ""
+ ... (177 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L50-L51` → after: `L19416-L19458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R19416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L19416-L19458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/142.js#L19416-L19458) · [Before (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/142.js#L50-L51)

```diff
-       restart() {
-         Es.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
+     }
+   },
+   8263: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => Yb
+     });
+     var Yb = function(bb, Lb) {
+       var Qb = bb.alwaysShow,
+         Yb = bb.ifOverflow;
+       return Qb && (Yb = "extendDomain"), Yb === Lb
+     }
+   },
+   7499: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => Yb
+     });
+ ... (27 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L53-L54` → after: `L19460-L19470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R19460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L19460-L19470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/142.js#L19460-L19470) · [Before (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/142.js#L53-L54)

```diff
-       stop() {
-         this.timeout.stop(), this.slow.stop(), this.uncountSlow()
+       return Qb
+     }
+ 
+     function Hb(bb) {
+       for (var Lb = 1; Lb < arguments.length; Lb++) {
+         var Qb = null != arguments[Lb] ? arguments[Lb] : {};
+         Lb % 2 ? Vb(Object(Qb), !0).forEach((function(Lb) {
+           Sb(bb, Lb, Qb[Lb])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(bb, Object.getOwnPropertyDescriptors(Qb)) : Vb(Object(Qb)).forEach((function(Lb) {
+           Object.defineProperty(bb, Lb, Object.getOwnPropertyDescriptor(Qb, Lb))
+         }))
```

#### 13. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L56-L57` → after: `L19472-L19580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R19472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L19472-L19580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/142.js#L19472-L19580) · [Before (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/142.js#L56-L57)

```diff
-       answered() {
-         this.stop(), Es.answer()
+       return bb
+     }
+ 
+     function Sb(bb, Lb, Qb) {
+       return (Lb = function(bb) {
+         var Lb = function(bb, Lb) {
+           if ("object" != Yb(bb) || !bb) return bb;
+           var Qb = bb[Symbol.toPrimitive];
+           if (void 0 !== Qb) {
+             var Vb = Qb.call(bb, Lb || "default");
+             if ("object" != Yb(Vb)) return Vb;
+             throw new TypeError("@@toPrimitive must return a primitive value.")
+           }
+           return ("string" === Lb ? String : Number)(bb)
+         }(bb, "string");
+         return "symbol" == Yb(Lb) ? Lb : Lb + ""
+ ... (93 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L59-L60` → after: `L19582-L19627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R19582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L19582-L19627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/142.js#L19582-L19627) · [Before (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/142.js#L59-L60)

```diff
-       socketOpened() {
-         this.slow.stop(), this.uncountSlow(), Es.answer()
+   },
+   7501: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => Ib,
+       d: () => eb,
+       e: () => Kb,
+       f: () => zb,
+       j: () => hb,
+       n: () => jb,
+       o: () => Eb,
+       s: () => tb,
+       t: () => Bb,
+       w: () => pb
+     });
+     var Yb = Qb(7255),
+       Vb = Qb.n(Yb),
+ ... (30 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L62-L63` → after: `L19629-L19759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R19629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L19629-L19759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/142.js#L19629-L19759) · [Before (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/142.js#L62-L63)

```diff
-       uncountSlow() {
-         this.countedSlow && (this.countedSlow = !1, Es.remove())
+       return Vb
+     }
+ 
+     function sb(bb) {
+       return sb = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(bb) {
+         return typeof bb
+       } : function(bb) {
+         return bb && "function" == typeof Symbol && bb.constructor === Symbol && bb !== Symbol.prototype ? "symbol" : typeof bb
+       }, sb(bb)
+     }
+     var xb = {
+         click: "onClick",
+         mousedown: "onMouseDown",
+         mouseup: "onMouseUp",
+         mouseover: "onMouseOver",
+         mousemove: "onMouseMove",
+ ... (115 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L67-L82` → after: `L19762-L19768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R19762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L19762-L19768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/142.js#L19762-L19768) · [Before (L67-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/142.js#L67-L82)

```diff
-   38809: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => ks,
-       h: () => os,
-       k: () => Es,
-       l: () => Ps
-     });
-     const ks = 1024,
-       os = 1024 * ks;
- 
-     function Es(ss) {
-       return 2 ** Math.floor(Math.log2(Math.max(1, ss / os)))
-     }
- 
-     function Ps(ss) {
-       return (ss / os).toFixed(1)
+   7516: (bb, Lb, Qb) => {
+     function Yb(bb, Lb) {
+       for (var Qb in bb)
+         if ({}.hasOwnProperty.call(bb, Qb) && (!{}.hasOwnProperty.call(Lb, Qb) || bb[Qb] !== Lb[Qb])) return !1;
+       for (var Yb in Lb)
+         if ({}.hasOwnProperty.call(Lb, Yb) && !{}.hasOwnProperty.call(bb, Yb)) return !1;
+       return !0
```

#### 17. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L85` → after: `L19774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R19774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L19774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/142.js#L19774) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/142.js#L85)

```diff
-   39076: (ss, Cs, ts) => {
+   8237: (bb, Lb, Qb) => {
```

#### 18. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L87-L93` → after: `L19776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R19776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L19776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/142.js#L19776) · [Before (L87-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/142.js#L87-L93)

```diff
-       e: () => Es,
-       h: () => zs,
-       l: () => Os,
-       n: () => Ps,
-       q: () => hs,
-       s: () => ps,
-       v: () => Ds
+       d: () => Ab
```

#### 19. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L95-L105` → after: `L19778-L19780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R19778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L19778-L19780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/142.js#L19778-L19780) · [Before (L95-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/142.js#L95-L105)

```diff
-     var ks = ts(831);
-     const os = 32 * ts(38809).h,
-       Es = 6144,
-       Ps = 4608,
-       Os = 512,
-       zs = function() {
-         const ss = Ds(ks.f.maxChunkHorizAddDistance + 1, ks.f.maxChunkVertAddDistance + 1);
-         let Cs = ss;
-         for (; xs(Cs) < ss;) Cs++;
-         return Cs
-       }();
+     var Yb = Qb(8062),
+       Vb = Qb(8158),
+       Hb = Qb(7501);
```

#### 20. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L108` → after: `L19783-L19787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R19783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L19783-L19787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/142.js#L19783-L19787) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/142.js#L108)

```diff
-       return Math.floor(os * ss / Es)
+       return Sb = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(bb) {
+         return typeof bb
+       } : function(bb) {
+         return bb && "function" == typeof Symbol && bb.constructor === Symbol && bb !== Symbol.prototype ? "symbol" : typeof bb
+       }, Sb(bb)
```

#### 21. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L111-L119` → after: `L19790-L19796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R19790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L19790-L19796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/142.js#L19790-L19796) · [Before (L111-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/142.js#L111-L119)

```diff
-     function ps(ss) {
-       const Cs = xs(ss);
-       let ts = ks.f.maxChunkHorizAddDistance,
-         os = ks.f.maxChunkVertAddDistance;
-       if (Ds(ts + 1, os + 1) <= Cs) return null;
-       for (; Ds(ts + 1, os + 1) > Cs && (ts > 0 || os > 0);) ts > os ? ts-- : os--;
-       return {
-         horizontal: ts,
-         vertical: os
+     function rb(bb, Lb) {
+       var Qb = Object.keys(bb);
+       if (Object.getOwnPropertySymbols) {
+         var Yb = Object.getOwnPropertySymbols(bb);
+         Lb && (Yb = Yb.filter((function(Lb) {
+           return Object.getOwnPropertyDescriptor(bb, Lb).enumerable
+         }))), Qb.push.apply(Qb, Yb)
```

#### 22. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L124-L132` → after: `L19802-L19809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R19802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L19802-L19809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/142.js#L19802-L19809) · [Before (L124-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/142.js#L124-L132)

```diff
-       return ss - Math.floor(ss / 6)
-     }
- 
-     function Ds(ss, Cs) {
-       const ts = Math.max(ss, Cs);
-       let ks = 0;
-       for (let os = -ts; os <= ts; os++)
-         for (let Es = -ts; Es <= ts; Es++)
-           for (let Ps = -ts; Ps <= ts; Ps++) qs(ss, Cs, os, Es, Ps) && ks++;
+       for (var Lb = 1; Lb < arguments.length; Lb++) {
+         var Qb = null != arguments[Lb] ? arguments[Lb] : {};
+         Lb % 2 ? rb(Object(Qb), !0).forEach((function(Lb) {
+           mb(bb, Lb, Qb[Lb])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(bb, Object.getOwnPropertyDescriptors(Qb)) : rb(Object(Qb)).forEach((function(Lb) {
+           Object.defineProperty(bb, Lb, Object.getOwnPropertyDescriptor(Qb, Lb))
+         }))
+       }
```

#### 23. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L136-L138` → after: `L19813-L19872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R19813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L19813-L19872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/142.js#L19813-L19872) · [Before (L136-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/142.js#L136-L138)

```diff
-     function qs(ss, Cs, ts, ks, os) {
-       const Es = ts * ts + os * os;
-       return ss === Cs ? Es + ks * ks <= ss * ss : ss > Cs ? Math.abs(ks) <= Cs && Es + ks * ks <= ss * ss : Es <= ss * ss && Es + ks * ks <= Cs * Cs
+     function mb(bb, Lb, Qb) {
+       return (Lb = function(bb) {
+         var Lb = function(bb, Lb) {
+           if ("object" != Sb(bb) || !bb) return bb;
+           var Qb = bb[Symbol.toPrimitive];
+           if (void 0 !== Qb) {
+             var Yb = Qb.call(bb, Lb || "default");
+             if ("object" != Sb(Yb)) return Yb;
+             throw new TypeError("@@toPrimitive must return a primitive value.")
+           }
+           return ("string" === Lb ? String : Number)(bb)
+         }(bb, "string");
+         return "symbol" == Sb(Lb) ? Lb : Lb + ""
+       }(Lb)) in bb ? Object.defineProperty(bb, Lb, {
+         value: Qb,
+         enumerable: !0,
+ ... (44 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L141` → after: `L19875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R19875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L19875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/142.js#L19875) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/142.js#L141)

```diff
-   39072: (ss, Cs, ts) => {
+   8012: (bb, Lb, Qb) => {
```

#### 25. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L143-L171` → after: `L19877-L19882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R19877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L19877-L19882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/142.js#L19877-L19882) · [Before (L143-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/142.js#L143-L171)

```diff
-       b: () => Gs,
-       f: () => Is,
-       g: () => Qs,
-       k: () => Zs,
-       o: () => Ls,
-       q: () => rs,
-       r: () => Ws
-     });
-     var ks = ts(831),
-       os = ts(91),
-       Es = ts(763),
-       Ps = ts(904),
-       Os = ts(4739),
-       zs = ts(5790),
-       hs = ts(1003),
-       ps = ts(1025),
- ... (13 more removed lines; see GitHub link above)
+       b: () => rb
+     });
+     var Yb = Qb(8015),
+       Vb = Qb.n(Yb),
+       Hb = Qb(7326),
+       Sb = Qb.n(Hb);
```

#### 26. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L173-L208` → after: `L19884-L19885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R19884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L19884-L19885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/142.js#L19884-L19885) · [Before (L173-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/142.js#L173-L208)

```diff
-     function vs(ss, Cs) {
-       const {
-         os: ts,
-         deviceMemory: ks
-       } = ss;
-       if ("ios" === ts) switch ((0, Ps.e)(ss)) {
-         case "ipad_m":
-           return {
-             footprintBytes: Vs(qs.e, Cs), basis: "ipad-m", namesLimit: !1
-           };
-         case "ipad":
-           return {
-             footprintBytes: ns, basis: "ipad", namesLimit: !0
-           };
-         case "iphone_6gb":
-           return {
- ... (20 more removed lines; see GitHub link above)
+     function rb(bb, Lb, Qb) {
+       return !0 === Lb ? Vb()(bb, Qb) : Sb()(Lb) ? Vb()(bb, Lb) : bb
```

#### 27. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L212-L213` → after: `L19901-L19905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R19901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L19901-L19905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/142.js#L19901-L19905) · [Before (L212-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/142.js#L212-L213)

```diff
-       var Cs;
-       return ws + (0, fs.j)(null !== (Cs = ss.jsFloor) && void 0 !== Cs ? Cs : null) - fs.h
+       return Sb = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(bb) {
+         return typeof bb
+       } : function(bb) {
+         return bb && "function" == typeof Symbol && bb.constructor === Symbol && bb !== Symbol.prototype ? "symbol" : typeof bb
+       }, Sb(bb)
```

#### 28. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L217` → after: `L19956-L19983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R19956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L19956-L19983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/142.js#L19956-L19983) · [Before (L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/142.js#L217)

```diff
-       return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ws) + ss * Xs
+       if ("object" === typeof bb && null !== bb) {
+         var Lb = bb.$$typeof;
+         switch (Lb) {
+           case Yb:
+             switch (bb = bb.type) {
+               case Hb:
+               case rb:
+               case Sb:
+               case wb:
+               case Xb:
+                 return bb;
+               default:
+                 switch (bb = bb && bb.$$typeof) {
+                   case Ab:
+                   case mb:
+                   case Fb:
+ ... (12 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L219-L228` → after: `L19985-L19986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R19985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L19985-L19986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/142.js#L19985-L19986) · [Before (L219-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/142.js#L219-L228)

```diff
- 
-     function Gs() {
-       let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ks(),
-         Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Es.siteUsed;
-       if ("android" !== ss.os || "mobileAndroid" === Cs) return !0;
-       const {
-         footprintBytes: ts,
-         basis: ks
-       } = vs(ss, ls(ss));
-       return "android" === ks || ts > 2 * Ms
+     Qb = Symbol.for("react.module.reference"), Lb.isFragment = function(bb) {
+       return ib(bb) === Hb
```

#### 30. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L230-L233` → after: `L19988-L20002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R19988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L19988-L20002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/142.js#L19988-L20002) · [Before (L230-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/142.js#L230-L233)

```diff
- 
-     function as(ss, Cs) {
-       const ts = Math.min(ss, Vs(qs.e, Cs));
-       return Cs + Math.max(0, ts - Cs) / 2
+   },
+   7504: (bb, Lb, Qb) => {
+     bb.exports = Qb(7511)
+   },
+   7117: (bb, Lb, Qb) => {
+     function Yb(bb) {
+       var Lb, Qb, Vb = "";
+       if ("string" == typeof bb || "number" == typeof bb) Vb += bb;
+       else if ("object" == typeof bb)
+         if (Array.isArray(bb)) {
+           var Hb = bb.length;
+           for (Lb = 0; Lb < Hb; Lb++) bb[Lb] && (Qb = Yb(bb[Lb])) && (Vb && (Vb += " "), Vb += Qb)
+         } else
+           for (Qb in bb) bb[Qb] && (Vb && (Vb += " "), Vb += Qb);
+       return Vb
```

#### 31. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L235-L260` → after: `L20004-L20009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R20004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L20004-L20009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/142.js#L20004-L20009) · [Before (L235-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/142.js#L235-L260)

```diff
- 
-     function Fs(ss, Cs, ts) {
-       var os, Es, Ps, zs, hs;
-       let ps = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       const fs = ls(ss);
-       let {
-         footprintBytes: Hs,
-         basis: Ts,
-         namesLimit: Ms
-       } = vs(ss, fs);
-       ts && (Hs = as(Hs, fs), Ts += "+killed", Ms = !0), null !== Cs && Vs(Cs, fs) < Hs && (Hs = Vs(Cs, fs), Ts += "+learned", Ms = !0), Ts += (0, Ds.I)(null !== (os = ss.x32) && void 0 !== os ? os : null) + (0, xs.k)(null !== (Es = ss.lowRam) && void 0 !== Es ? Es : null) + (0,  … [truncated]
-       const As = function(ss) {
-           let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ws;
-           const ts = Math.floor((ss - Cs) / Xs);
-           return Math.min(qs.e, Math.max(qs.l, ts))
-         }(Hs, fs),
- ... (10 more removed lines; see GitHub link above)
+     Qb.d(Lb, {
+       c: () => Vb
+     });
+     const Vb = function() {
+       for (var bb, Lb, Qb = 0, Vb = "", Hb = arguments.length; Qb < Hb; Qb++)(bb = arguments[Qb]) && (Lb = Yb(bb)) && (Vb && (Vb += " "), Vb += Lb);
+       return Vb
```

#### 32. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L262-L264` → after: `L20011-L20018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R20011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L20011-L20018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/142.js#L20011-L20018) · [Before (L262-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/142.js#L262-L264)

```diff
-     let Bs = null,
-       bs = null,
-       cs = null;
+   },
+   8164: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Hb,
+       h: () => rb
+     });
+     var Yb = Qb(8171),
+       Vb = Qb(8177);
```

#### 33. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L267-L276` → after: `L20021-L20044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R20021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L20021-L20044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/142.js#L20021-L20044) · [Before (L267-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/142.js#L267-L276)

```diff
-       var ss, Cs, ts;
-       return Bs ??= {
-         os: (0, os.getOperatingSystem)(),
-         deviceMemory: navigator.deviceMemory,
-         ...(0, Ps.h)()
-       }, {
-         ...Bs,
-         x32: null !== (ss = (0, Ds.E)()) && void 0 !== ss ? ss : void 0,
-         lowRam: null !== (Cs = (0, xs.g)()) && void 0 !== Cs ? Cs : void 0,
-         jsFloor: null !== (ts = (0, Os.b)()) && void 0 !== ts ? ts : void 0
+       var bb, Lb, Qb = (0, Vb.d)().unknown(void 0),
+         Sb = Qb.domain,
+         rb = Qb.range,
+         fb = 0,
+         mb = 1,
+         Ab = !1,
+         Fb = 0,
+         wb = 0,
+         Xb = .5;
+ 
+       function Gb() {
+         var Qb = Sb().length,
+           Yb = mb < fb,
+           Vb = Yb ? mb : fb,
+           Hb = Yb ? fb : mb;
+         bb = (Hb - Vb) / Math.max(1, Qb - Fb + 2 * wb), Ab && (bb = Math.floor(bb)), Vb += (Hb - Vb - bb * (Qb - Fb)) * Xb, Lb = bb * (1 - Fb), Ab && (Vb = Math.round(Vb), Lb = Math.round(Lb));
+ ... (8 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L280-L281` → after: `L20071-L20075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R20071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L20071-L20075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/142.js#L20071-L20075) · [Before (L280-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/142.js#L280-L281)

```diff
-     function Rs() {
-       return Fs(Ks(), (0, zs.e)(), (0, hs.N)("wasm").length > 0, Ws())
+     function Sb(bb) {
+       var Lb = bb.copy;
+       return bb.padding = bb.paddingOuter, delete bb.paddingInner, delete bb.paddingOuter, bb.copy = function() {
+         return Sb(Lb())
+       }, bb
```

#### 35. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L285` → after: `L20079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R20079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L20079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/142.js#L20079) · [Before (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/142.js#L285)

```diff
-       return cs ??= (0, Hs.l)(Fs(Ks(), null, !1, Ws()).chunkCap), cs
+       return Sb(Hb.apply(null, arguments).paddingInner(1))
```

#### 36. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L287-L308` → after: `L20081-L20091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R20081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L20081-L20091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/142.js#L20081-L20091) · [Before (L287-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/142.js#L287-L308)

```diff
-     const gs = "wasmMemoryRecord",
-       Us = {
-         halvedAt: null,
-         reloadSpent: !1
-       };
- 
-     function ys() {
-       let ss = null;
-       try {
-         var Cs;
-         ss = JSON.parse(null !== (Cs = (0, ps.h)((0, ps.n)(), gs)) && void 0 !== Cs ? Cs : "null")
-       } catch {
-         return Us
-       }
-       if ("object" !== typeof ss || null === ss) return Us;
-       const {
- ... (6 more removed lines; see GitHub link above)
+   },
+   8171: (bb, Lb, Qb) => {
+     function Yb(bb, Lb) {
+       switch (arguments.length) {
+         case 0:
+           break;
+         case 1:
+           this.range(bb);
+           break;
+         default:
+           this.range(Lb).domain(bb)
```

#### 37. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L312-L313` → after: `L20096-L20106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R20096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L20096-L20106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/142.js#L20096-L20106) · [Before (L312-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/142.js#L312-L313)

```diff
-     function Ws() {
-       return null !== ys().halvedAt
+     function Vb(bb, Lb) {
+       switch (arguments.length) {
+         case 0:
+           break;
+         case 1:
+           "function" === typeof bb ? this.interpolator(bb) : this.range(bb);
+           break;
+         default:
+           this.domain(bb), "function" === typeof Lb ? this.interpolator(Lb) : this.range(Lb)
+       }
+       return this
```

#### 38. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L315-L322` → after: `L20108-L20141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R20108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L20108-L20141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/142.js#L20108-L20141) · [Before (L315-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/142.js#L315-L322)

```diff
- 
-     function is(ss) {
-       const Cs = (0, ps.n)(),
-         ts = JSON.stringify(ss);
-       try {
-         null === Cs || void 0 === Cs || Cs.setItem(gs, ts)
-       } catch {
-         return !1
+     Qb.d(Lb, {
+       b: () => Vb,
+       f: () => Yb
+     })
+   },
+   8177: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Ab,
+       h: () => mb
+     });
+     class Yb extends Map {
+       constructor(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rb;
+         if (super(), Object.defineProperties(this, {
+             _intern: {
+               value: new Map
+ ... (18 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L327-L337` → after: `L20146-L20152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R20146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L20146-L20152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/142.js#L20146-L20152) · [Before (L327-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/142.js#L327-L337)

```diff
-     function rs() {
-       let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
-         Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       const ts = ys();
-       return null === ts.halvedAt ? is({
-         halvedAt: ss,
-         reloadSpent: Cs
-       }) ? (cs = null, bs = null, "halve") : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent") : ts.reloadSpent ? "spent" : is({
-         ...ts,
-         reloadSpent: !0
-       }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
+     function Vb(bb, Lb) {
+       let {
+         _intern: Qb,
+         _key: Yb
+       } = bb;
+       const Vb = Yb(Lb);
+       return Qb.has(Vb) ? Qb.get(Vb) : Lb
```

#### 40. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L340-L341` → after: `L20155-L20161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R20155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L20155-L20161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/142.js#L20155-L20161) · [Before (L340-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/142.js#L340-L341)

```diff
-     function Zs() {
-       return bs ??= Rs(), bs
+     function Hb(bb, Lb) {
+       let {
+         _intern: Qb,
+         _key: Yb
+       } = bb;
+       const Vb = Yb(Lb);
+       return Qb.has(Vb) ? Qb.get(Vb) : (Qb.set(Vb, Lb), Lb)
```

#### 41. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L344-L346` → after: `L20164-L20170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R20164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L20164-L20170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/142.js#L20164-L20170) · [Before (L344-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/142.js#L344-L346)

```diff
-     function Qs() {
-       var ss;
-       return (null !== (ss = bs) && void 0 !== ss ? ss : Rs()).basis
+     function Sb(bb, Lb) {
+       let {
+         _intern: Qb,
+         _key: Yb
+       } = bb;
+       const Vb = Yb(Lb);
+       return Qb.has(Vb) && (Lb = Qb.get(Vb), Qb.delete(Vb)), Lb
```

#### 42. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L349-L350` → after: `L20173-L20174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R20173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L20173-L20174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/142.js#L20173-L20174) · [Before (L349-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/142.js#L349-L350)

```diff
-     function Is(ss, Cs) {
-       return ss.setChunkCap(Cs.chunkCap)
+     function rb(bb) {
+       return null !== bb && "object" === typeof bb ? bb.valueOf() : bb
```

#### 43. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L352-L365` → after: `L20176-L20177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R20176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L20176-L20177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/142.js#L20176-L20177) · [Before (L352-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/142.js#L352-L365)

```diff
-   },
-   39078: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       e: () => xs,
-       h: () => Ps,
-       j: () => ps,
-       m: () => hs
-     });
-     var ks = ts(38809);
-     const os = 216 * ks.h,
-       Es = 92 * ks.d,
-       Ps = 64 * ks.h,
-       Os = 136 * ks.h,
-       zs = 16 * ks.h;
+     var fb = Qb(8171);
+     const mb = Symbol("implicit");
```

#### 44. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L368-L370` → after: `L20180-L20183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R20180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L20180-L20183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/142.js#L20180-L20183) · [Before (L368-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/142.js#L368-L370)

```diff
-       var ss, Cs;
-       return null !== (ss = null === (Cs = performance.memory) || void 0 === Cs ? void 0 : Cs.tV) && void 0 !== ss ? ss : null
-     }
+       var bb = new Yb,
+         Lb = [],
+         Qb = [],
+         Vb = mb;
```

#### 45. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L372-L423` → after: `L20185-L20189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R20185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L20185-L20189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/142.js#L20185-L20189) · [Before (L372-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/142.js#L372-L423)

```diff
-     function ps(ss) {
-       return "floor" === ss ? Os : Ps
-     }
-     class xs {
-       constructor(ss, Cs) {
-         this.budgetBytes = ss, this.reads = Cs, this.estimate = null, this.shedAt = null
-       }
-       read(ss) {
-         var Cs;
-         const ts = this.reads.storedChunks(),
-           ks = this.reads.gpuBytes(),
-           Ps = Math.max(null !== (Cs = this.reads.jsHeapBytes()) && void 0 !== Cs ? Cs : 0, this.reads.jsHeapFloorBytes),
-           Os = os + ss + Ps + ks + ts * Es;
-         this.estimate = {
-           wasmBytes: ss,
-           jsHeapBytes: Ps,
- ... (36 more removed lines; see GitHub link above)
+       function Hb(Yb) {
+         let Hb = bb.get(Yb);
+         if (void 0 === Hb) {
+           if (Vb !== mb) return Vb;
+           bb.set(Yb, Hb = Lb.push(Yb) - 1)
```

#### 46. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L428` → after: `L20207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R20207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L20207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/142.js#L20207) · [Before (L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/142.js#L428)

```diff
-   39081: (ss, Cs, ts) => {
+   8243: (bb, Lb, Qb) => {
```

#### 47. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L430-L437` → after: `L20209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R20209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L20209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/142.js#L20209) · [Before (L430-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/142.js#L430-L437)

```diff
-       b: () => Vs,
-       h: () => Ss,
-       i: () => xs,
-       j: () => us,
-       l: () => ws,
-       o: () => vs,
-       t: () => ls,
-       w: () => Ds
+       c: () => Yb
```

#### 48. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L439-L459` → after: `L20211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R20211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L20211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/142.js#L20211) · [Before (L439-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/142.js#L439-L459)

```diff
-     var ks = ts(38809),
-       os = ts(39076);
-     const Es = 64 * ks.d,
-       Ps = 40 * ks.h,
-       Os = 36 * ks.h,
-       zs = 20 * ks.h,
-       hs = 2 * ks.h,
-       ps = 5 * ks.h;
- 
-     function xs(ss) {
-       return "footprint" !== ss && "gcPressure" !== ss
-     }
- 
-     function Ds(ss) {
-       return xs(ss) ? "wasm memory was refused" : "gcPressure" === ss ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
-     }
- ... (5 more removed lines; see GitHub link above)
+     Array.prototype.slice;
```

#### 49. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L462-L463` → after: `L20214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R20214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L20214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/142.js#L20214) · [Before (L462-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/142.js#L462-L463)

```diff
-       const Cs = Ts + (0, os.q)(ss) + ss * Ms;
-       return Math.ceil((2 * Hs + Cs) / Es) * Es
+       return "object" === typeof bb && "length" in bb ? bb : Array.from(bb)
```

#### 50. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L465-L474` → after: `L20216-L20217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R20216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L20216-L20217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/142.js#L20216-L20217) · [Before (L465-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/142.js#L465-L474)

```diff
-     ws(os.e), ks.h, ks.h, ks.h;
-     const Xs = {
-         targetBytes: Ps,
-         leastBytes: zs
-       },
-       As = {
-         targetBytes: Os,
-         leastBytes: zs
-       };
- 
+   },
+   8114: (bb, Lb, Qb) => {
```

#### 51. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L476-L478` → after: `L20219-L20220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R20219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L20219-L20220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/142.js#L20219-L20220) · [Before (L476-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/142.js#L476-L478)

```diff
-       return {
-         targetBytes: ss,
-         leastBytes: 0
+       return function() {
+         return bb
```

#### 52. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L483` → after: `L20237-L20238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R20237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L20237-L20238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/142.js#L20237-L20238) · [Before (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/142.js#L483)

```diff
-       return ss >= os.e ? Xs : As
+       this._ += bb[0];
+       for (let Lb = 1, Qb = bb.length; Lb < Qb; ++Lb) this._ += arguments[Lb] + bb[Lb]
```

#### 53. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L497-L502` → after: `L20241-L20251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R20241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L20241-L20251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/142.js#L20241-L20251) · [Before (L497-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/142.js#L497-L502)

```diff
-       constructor(ss, Cs, ts) {
-         let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ls;
-         this.memory = ss, this.readPeakStoredChunks = Cs, this.onError = ts, this.clock = ks, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt … [truncated]
-           reserves: 0,
-           allocations: 0
-         }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
+       constructor(bb) {
+         this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == bb ? rb : function(bb) {
+           let Lb = Math.floor(bb);
+           if (!(Lb >= 0)) throw new Error(`invalid digits: ${bb}`);
+           if (Lb > 15) return rb;
+           const Qb = 10 ** Lb;
+           return function(bb) {
+             this._ += bb[0];
+             for (let Lb = 1, Yb = bb.length; Lb < Yb; ++Lb) this._ += Math.round(arguments[Lb] * Qb) / Qb + bb[Lb]
+           }
+         }(bb)
```

#### 54. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L504-L509` → after: `L20253-L20254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R20253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L20253-L20254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/142.js#L20253-L20254) · [Before (L504-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/142.js#L504-L509)

```diff
-       setShed(ss, Cs, ts) {
-         this.shedding = {
-           shed: ss,
-           Rx: Cs,
-           readDistanceInUse: ts
-         }
+       moveTo(bb, Lb) {
+         this._append`M${this._x0=this._x1=+bb},${this._y0=this._y1=+Lb}`
```

#### 55. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L511-L512` → after: `L20256-L20257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R20256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L20256-L20257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/142.js#L20256-L20257) · [Before (L511-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/142.js#L511-L512)

```diff
-       shedDistanceInUse() {
-         return this.distanceInUse
+       closePath() {
+         null !== this._x1 && (this._x1 = this._x0, this._y1 = this._y0, this._append`Z`)
```

#### 56. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L514-L515` → after: `L20259-L20260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R20259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L20259-L20260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/142.js#L20259-L20260) · [Before (L514-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/142.js#L514-L515)

```diff
-       setFootprint(ss) {
-         this.footprint = ss
+       lineTo(bb, Lb) {
+         this._append`L${this._x1=+bb},${this._y1=+Lb}`
```

#### 57. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L517-L522` → after: `L20262-L20263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R20262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L20262-L20263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/142.js#L20262-L20263) · [Before (L517-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/142.js#L517-L522)

```diff
-       setGcPressure(ss) {
-         this.gcPressure = {
-           highEpisode: ss,
-           shedEpisode: null,
-           nextAt: null
-         }
+       quadraticCurveTo(bb, Lb, Qb, Yb) {
+         this._append`Q${+bb},${+Lb},${this._x1=+Qb},${this._y1=+Yb}`
```

#### 58. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L524-L527` → after: `L20265-L20266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R20265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L20265-L20266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/142.js#L20265-L20266) · [Before (L524-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/142.js#L524-L527)

```diff
-       setCeiling(ss) {
-         this.ceilingBytes = ss, this.call((() => {
-           this.memory.setCeiling(ss)
-         }), void 0)
+       bezierCurveTo(bb, Lb, Qb, Yb, Vb, Hb) {
+         this._append`C${+bb},${+Lb},${+Qb},${+Yb},${this._x1=+Vb},${this._y1=+Hb}`
```

#### 59. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L529-L531` → after: `L20268-L20291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R20268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L20268-L20291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/142.js#L20268-L20291) · [Before (L529-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/142.js#L529-L531)

```diff
-       ceilingMayRefuse(ss, Cs) {
-         var ts;
-         return vs(this.memory.memoryBytes(), ss, null !== (ts = this.ceilingBytes) && void 0 !== ts ? ts : Cs)
+       arcTo(bb, Lb, Qb, Vb, Sb) {
+         if (bb = +bb, Lb = +Lb, Qb = +Qb, Vb = +Vb, (Sb = +Sb) < 0) throw new Error(`negative radius: ${Sb}`);
+         let rb = this._x1,
+           fb = this._y1,
+           mb = Qb - bb,
+           Ab = Vb - Lb,
+           Fb = rb - bb,
+           wb = fb - Lb,
+           Xb = Fb * Fb + wb * wb;
+         if (null === this._x1) this._append`M${this._x1=bb},${this._y1=Lb}`;
+         else if (Xb > Hb)
+           if (Math.abs(wb * mb - Ab * Fb) > Hb && Sb) {
+             let Gb = Qb - rb,
+               Tb = Vb - fb,
+               kb = mb * mb + Ab * Ab,
+               ib = Gb * Gb + Tb * Tb,
+ ... (8 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L533-L538` → after: `L20293-L20296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R20293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L20293-L20296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/142.js#L20293-L20296) · [Before (L533-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/142.js#L533-L538)

```diff
-       reserveAtJoin(ss) {
-         let {
-           targetBytes: Cs,
-           leastBytes: ts
-         } = ss;
-         const ks = this.memory.memoryBytes(),
+       arc(bb, Lb, Qb, rb, fb, mb) {
+         if (bb = +bb, Lb = +Lb, mb = !!mb, (Qb = +Qb) < 0) throw new Error(`negative radius: ${Qb}`);
+         let Ab = Qb * Math.cos(rb),
+           Fb = Qb * Math.sin(rb),
```

#### 61. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L540-L584` → after: `L20298-L20301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R20298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L20298-L20301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/142.js#L20298-L20301) · [Before (L540-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/142.js#L540-L584)

```diff
-           Es = Math.max(Cs + (this.ballastOn() ? ps : 0), os),
-           Ps = this.call((() => this.memory.reserveUpFront(Es) ? "target" : Es > os && this.memory.reserveUpFront(os) ? "least" : "none"), "none");
-         if (this.stopped) return !1;
-         if ("target" !== Ps) {
-           const ss = "least" === Ps ? `took ${os} bytes instead` : "frames grow it in steps";
-           console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${Es} bytes was refused at ${ks} bytes; ${ss}`)
-         }
-         return this.joinReserveTaken = Ps, this.takePressure(), this.takeBallast(this.clock.now()), this.refreshStats(), "target" !== Ps && this.shedFor("joinReserve"), "none" !== Ps
-       }
-       afterFrame() {
-         if (this.stopped) return;
-         const ss = this.clock.now(),
-           Cs = null !== this.stepsHeldUntil && ss >= this.stepsHeldUntil;
-         if (Cs && (this.stepsHeldUntil = null), this.takePressure() && null === this.stepsHeldUntil && !this.stepsRefused && this.shedFor("allocation"), this.stopped) return;
-         if (null === this.stepsHeldUntil && ss >= this.ballastCheckAt && (this.takeBallast(ss), this.stopped)) return;
-         const ts = this.stepsRefused || null !== this.stepsHeldUntil ? "none" : this.call((() => this.memory.lowWater()), "none"),
- ... (29 more removed lines; see GitHub link above)
+           Xb = Lb + Fb,
+           Gb = 1 ^ mb,
+           Tb = mb ? rb - fb : fb - rb;
+         null === this._x1 ? this._append`M${wb},${Xb}` : (Math.abs(this._x1 - wb) > Hb || Math.abs(this._y1 - Xb) > Hb) && this._append`L${wb},${Xb}`, Qb && (Tb < 0 && (Tb = Tb % Vb + Vb), Tb > Sb ? this._append`A${Qb},${Qb},0,1,${Gb},${bb-Ab},${Lb-Fb}A${Qb},${Qb},0,1,${Gb},${thi … [truncated]
```

#### 62. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L586-L591` → after: `L20303-L20304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R20303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L20303-L20304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/142.js#L20303-L20304) · [Before (L586-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/142.js#L586-L591)

```diff
-       noteWorker(ss, Cs) {
-         const ts = this.workers.get(ss);
-         null !== ts && void 0 !== ts && ts.gone && (this.replacedRefusals.reserves += ts.stats.reservesRefused, this.replacedRefusals.allocations += ts.stats.allocationsRefused), this.workers.set(ss, {
-           stats: Cs,
-           gone: !1
-         })
+       rect(bb, Lb, Qb, Yb) {
+         this._append`M${this._x0=this._x1=+bb},${this._y0=this._y1=+Lb}h${Qb=+Qb}v${+Yb}h${-Qb}Z`
```

#### 63. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L593-L595` → after: `L20306-L20307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R20306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L20306-L20307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/142.js#L20306-L20307) · [Before (L593-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/142.js#L593-L595)

```diff
-       workerGone(ss) {
-         const Cs = this.workers.get(ss);
-         Cs && (Cs.gone = !0)
+       toString() {
+         return this._
```

#### 64. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L597-L634` → after: `L20309-L20319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R20309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L20309-L20319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/142.js#L20309-L20319) · [Before (L597-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/142.js#L597-L634)

```diff
-       details() {
-         var ss, Cs;
-         const ts = this.memory.memoryBytes(),
-           os = {
-             wasmMemoryNow: `${(0,ks.l)(ts)} MiB`,
-             wasmMemoryMiB: String(Math.floor(ts / ks.h))
-           };
-         null !== this.joinReserveTaken && (os.wasmMemoryJoinReserve = this.joinReserveTaken), this.sheds > 0 && (os.wasmMemoryShed = `${this.sheds}, chunk cap ${this.shedCap}`);
-         const Es = this.main;
-         if (Es) {
-           os.wasmMemoryMain = Gs(Es);
-           const ss = Math.max(0, Es.peakLiveBytes - this.ballastPeakBytes),
-             Cs = 0 === this.peakStoredChunks ? "-" : (ss / this.peakStoredChunks / ks.d).toFixed(1);
-           os.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${Cs} KiB`
-         }
-         for (const [ks, {
- ... (22 more removed lines; see GitHub link above)
+     }
+ 
+     function mb(bb) {
+       let Lb = 3;
+       return bb.digits = function(Qb) {
+         if (!arguments.length) return Lb;
+         if (null == Qb) Lb = null;
+         else {
+           const bb = Math.floor(Qb);
+           if (!(bb >= 0)) throw new RangeError(`invalid digits: ${Qb}`);
+           Lb = bb
```

#### 65. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L645-L695` → after: `L20322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R20322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L20322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/142.js#L20322) · [Before (L645-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/142.js#L645-L695)

```diff
-       }
-       checkFootprint() {
-         null === this.footprint || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil || this.footprint.takeShed() && this.shedFor("footprint")
-       }
-       checkGcPressure(ss) {
-         const Cs = this.gcPressure;
-         if (null === Cs) return;
-         if (null !== Cs.nextAt || "undefined" !== typeof document && document.hidden || (Cs.nextAt = ss + 6e4), null === Cs.nextAt || ss < Cs.nextAt) return;
-         if (this.stopped || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil) return;
-         const ts = Cs.highEpisode();
-         null !== ts && ts !== Cs.shedEpisode && (Cs.shedEpisode = ts, Cs.nextAt = ss + 3e4, this.shedFor("gcPressure"))
-       }
-       step() {
-         this.pendingSince = null, this.call((() => this.memory.reserveAhead(hs)), !0) || (null === this.shedding ? this.stopSteps("a step ahead was refused (the ceiling, or the browser)") : this.shedFor("step"))
-       }
-       ballastOn() {
- ... (35 more removed lines; see GitHub link above)
+       }, () => new fb(Lb)
```

#### 66. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L698-L700` → after: `L20333-L20339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R20333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L20333-L20339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/142.js#L20333-L20339) · [Before (L698-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/142.js#L698-L700)

```diff
-     function Gs(ss) {
-       const Cs = (ss, Cs) => `${ss}/${(0,ks.l)(Cs)}`;
-       return `memory ${(0,ks.l)(ss.memoryBytes)} live ${(0,ks.l)(ss.liveBytes)} peak ${(0,ks.l)(ss.peakLiveBytes)} unused ${(0,ks.l)(ss.unusedBytes)} ceiling ${(0,ks.l)(ss.ceilingBytes)} MiB; grows upFront ${Cs(ss.grows.upFront,ss.grownBytes.upFront)} ahead ${Cs(ss.grows.ahead,ss … [truncated]
+     function Hb(bb, Lb) {
+       if (!bb) {
+         if (Yb) throw new Error(Vb);
+         var Qb = "function" === typeof Lb ? Lb() : Lb,
+           Hb = Qb ? "".concat(Vb, ": ").concat(Qb) : Vb;
+         throw new Error(Hb)
+       }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/143.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/143.js` (49 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8)

#### 1. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L2` → after: `L3`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R3) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/143.js#L3) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/143.js#L2)

```diff
- export const ids = [143, 748];
+ export const ids = [143];
```

#### 2. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L4` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/143.js#L5) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/143.js#L4)

```diff
-   39238: (ss, Cs, ts) => {
+   8436: (bb, Lb, Qb) => {
```

#### 3. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L6` → after: `L7-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L7-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/143.js#L7-L13) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/143.js#L6)

```diff
-       default: () => iC
+       Graph: () => Cb,
+       debug: () => pQ,
+       default: () => oQ,
+       graphlib: () => Hb,
+       layout: () => XQ,
+       util: () => MQ,
+       version: () => HL
```

#### 4. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L8-L41` → after: `L15-L1193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L15-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/143.js#L15-L1193) · [Before (L8-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/143.js#L8-L41)

```diff
-     var ks = ts(392),
-       os = ts(5448),
-       Es = ts(4445),
-       Ps = ts(5473),
-       Os = ts(5469),
-       zs = ts(1428),
-       hs = ts(21),
-       ps = ts(2083),
-       xs = ts(1649),
-       Ds = ts(1766),
-       qs = ts(1325),
-       fs = ts.n(qs),
-       Hs = ts(2025),
-       Ts = ts(49),
-       Ms = ts(66),
-       ws = ts(3730),
- ... (18 more removed lines; see GitHub link above)
+     var Yb = Object.defineProperty,
+       Vb = (bb, Lb, Qb) => ((bb, Lb, Qb) => Lb in bb ? Yb(bb, Lb, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: Qb
+       }) : bb[Lb] = Qb)(bb, "symbol" != typeof Lb ? Lb + "" : Lb, Qb),
+       Hb = {};
+     ((bb, Lb) => {
+       for (var Qb in Lb) Yb(bb, Qb, {
+         get: Lb[Qb],
+         enumerable: !0
+       })
+     })(Hb, {
+       Graph: () => Cb,
+       alg: () => ib
+ ... (1163 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L44-L58` → after: `L1196-L1208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1196-L1208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/143.js#L1196-L1208) · [Before (L44-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/143.js#L44-L58)

```diff
-       var Cs;
-       let {
-         eventName: ts,
-         children: ks
-       } = ss;
-       const {
-         t: os
-       } = (0, zs.F)(), Es = Gs.f[ts], [Ps, Os] = (0, Ts.useState)((() => Date.now() >= Es.endsAt.getTime())), [hs, ps] = (0, Ts.useState)("overall"), xs = function(ss, Cs) {
-         const {
-           userContext: ts,
-           isUserContextUpdating: ks
-         } = (0, Ss.b)(), os = `${ss}:${Cs}`, [Es, Ps] = (0, Ts.useState)({
-           requestKey: os,
-           leaderboard: {
-             status: "loading"
+       zL(bb)
+     }
+     var BL = function(bb) {
+       let Lb = function(bb) {
+           let Lb = {},
+             Qb = 0;
+ 
+           function Yb(Vb) {
+             let Hb = Qb;
+             bb.children(Vb).forEach(Yb), Lb[Vb] = {
+               low: Hb,
+               lim: Qb++
+             }
```

#### 6. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L60-L83` → after: `L1210-L1232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1210-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/143.js#L1210-L1232) · [Before (L60-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/143.js#L60-L83)

```diff
-         });
-         return (0, Ts.useEffect)((() => {
-           if (ks) return;
-           let Es, Os = !1;
-           const zs = async () => {
-             if ("visible" === document.visibilityState) try {
-               const ks = await as.e.getGameEventLeaderboard(ts, {
-                 event: ss,
-                 scope: Cs
-               });
-               Os || Ps({
-                 requestKey: os,
-                 leaderboard: {
-                   status: "loaded",
-                   leaderboard: ks
-                 }
- ... (8 more removed lines; see GitHub link above)
+           return bb.children(YL).forEach(Yb), Lb
+         }(bb),
+         Qb = bb.graph();
+       if (!Array.isArray(Qb.dummyChains)) return;
+       Qb.dummyChains.forEach((Qb => {
+         let Yb = bb.node(Qb),
+           Vb = Yb.edgeObj,
+           Hb = function(bb, Lb, Qb, Yb) {
+             let Vb, Hb = [],
+               Sb = [],
+               rb = Math.min(Lb[Qb].low, Lb[Yb].low),
+               fb = Math.max(Lb[Qb].lim, Lb[Yb].lim);
+             Vb = Qb;
+             do {
+               Vb = bb.parent(Vb), Hb.push(Vb)
+             } while (Vb && (Lb[Vb].low > rb || fb > Lb[Vb].lim));
+ ... (7 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L85-L88` → after: `L1234-L1244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1234-L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/143.js#L1234-L1244) · [Before (L85-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/143.js#L85-L88)

```diff
-             Os || (Es = setTimeout(zs, Ls))
-           };
-           return zs(), () => {
-             Os = !0, clearTimeout(Es)
+           }(bb, Lb, Vb.v, Vb.w),
+           Sb = Hb.path,
+           rb = Hb.lca,
+           fb = 0,
+           mb = Sb[fb],
+           Ab = !0;
+         for (; Qb !== Vb.w;) {
+           if (Yb = bb.node(Qb), Ab) {
+             for (;
+               (mb = Sb[fb]) !== rb && bb.node(mb).maxRank < Yb.rank;) fb++;
+             mb === rb && (Ab = !1)
```

#### 8. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L90-L110` → after: `L1246-L1248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1246-L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/143.js#L1246-L1248) · [Before (L90-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/143.js#L90-L110)

```diff
-         }), [ss, Cs, os, ts, ks]), Es.requestKey === os ? Es.leaderboard : {
-           status: "loading"
-         }
-       }(ts, hs), Ds = function(ss) {
-         const Cs = (0, Ts.useRef)(null),
-           ts = (0, Ts.useRef)(0),
-           ks = (0, Ts.useRef)(),
-           [os, Es] = (0, Ts.useState)({});
-         return (0, Ts.useEffect)((() => {
-           const os = null === ss || void 0 === ss ? void 0 : ss.entries;
-           if (!os) return;
-           const Ps = new Map(os.map((ss => [ss.player.name, ss.value]))),
-             Os = Cs.current;
-           if (Cs.current = Ps, null === Os) return;
-           const zs = {};
-           for (const [ss, Cs] of Ps) {
- ... (5 more removed lines; see GitHub link above)
+           if (!Ab) {
+             for (; fb < Sb.length - 1 && bb.node(Sb[fb + 1]).minRank <= Yb.rank;) fb++;
+             mb = Sb[fb]
```

#### 9. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L112-L252` → after: `L1250-L1253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1250-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/143.js#L1250-L1253) · [Before (L112-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/143.js#L112-L252)

```diff
-           0 !== Object.keys(zs).length && (Es(zs), clearTimeout(ks.current), ks.current = setTimeout((() => {
-             Es({})
-           }), gs))
-         }), [ss]), (0, Ts.useEffect)((() => () => {
-           clearTimeout(ks.current)
-         }), []), os
-       }("loaded" === xs.status ? xs.leaderboard : null), qs = function(ss) {
-         const [Cs, ts] = (0, Ts.useState)(null), ks = "loaded" === ss.status ? ss.leaderboard.goalProgress : void 0;
-         return (0, Ts.useEffect)((() => {
-           ks && ts(ks)
-         }), [ks]), Cs
-       }(xs), Hs = Bs.g[`profileEffect_${Es.prizePack}`], Ms = Hs ? null : (0, Fs.e)(Es.prizePack);
-       if (Ps) return null;
-       const ws = "loaded" === xs.status ? xs.leaderboard : null,
-         Xs = null !== (Cs = null === ws || void 0 === ws ? void 0 : ws.entries) && void 0 !== Cs ? Cs : null,
-         As = null !== ws && void 0 !== ws && ws.own && null !== Xs && !Xs.some((ss => ss.isOwn)) ? ws.own : null;
- ... (125 more removed lines; see GitHub link above)
+           void 0 !== mb && bb.setParent(Qb, mb), Qb = bb.successors(Qb)[0]
+         }
+       }))
+     };
```

#### 10. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L255-L305` → after: `L1256-L1258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1256-L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/143.js#L1256-L1258) · [Before (L255-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/143.js#L255-L305)

```diff
-       let {
-         event: Cs,
-         progress: ts
-       } = ss;
-       const {
-         t: ks
-       } = (0, zs.F)(), os = null !== ts && Cs.prizeGoals.some(((ss, Cs) => ts[Cs] >= ss.target));
-       let Es = 1 === Cs.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
-       return os && (Es = "gameEvents:prizeEarned"), (0, Rs.jsxs)("div", {
-         className: "GameEventPanelGoals",
-         children: [(0, Rs.jsx)("div", {
-           className: "GameEventPanelGoalsHeading",
-           children: ks(Es)
-         }), (0, Rs.jsx)("div", {
-           className: "GameEventPanelGoalRow",
-           children: Cs.prizeGoals.map(((ss, Cs) => {
- ... (35 more removed lines; see GitHub link above)
+       let Lb = qb(bb, "root", {}, "_root"),
+         Qb = function(bb) {
+           let Lb = {};
```

#### 11. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L307-L321` → after: `L1260-L1262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1260-L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/143.js#L1260-L1262) · [Before (L307-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/143.js#L307-L321)

```diff
-     function Is(ss) {
-       let {
-         gameNameWithVariation: Cs
-       } = ss;
-       const ts = (0, Ws.B)(Cs),
-         [ks, os] = (0, Ts.useState)(null);
-       if ((0, Ts.useEffect)((() => {
-           if (!ts) return;
-           let ss = !0;
-           return (0, is.i)(ts).then((Cs => {
-             ss && os(Cs)
-           })).catch((ss => {
-             console.error(`Failed to load the page copy for ${ts.name}`, ss)
-           })), () => {
-             ss = !1
+           function Qb(Yb, Vb) {
+             let Hb = bb.children(Yb);
+             Hb && Hb.length && Hb.forEach((bb => Qb(bb, Vb + 1))), Lb[Yb] = Vb
```

#### 12. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L323-L399` → after: `L1264-L1303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1264-L1303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/143.js#L1264-L1303) · [Before (L323-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/143.js#L323-L399)

```diff
-         }), [ts]), !ts || !ks || ks.name !== ts.name) return null;
-       const Es = (0, is.h)(ks),
-         Ps = new Set((0, rs.c)((0, Zs.n)()).map((ss => (0, Ws.t)(ss)))),
-         Os = ks.similarGames.filter((ss => Ps.has((0, Ws.t)(ss))));
-       return (0, Rs.jsx)("div", {
-         className: "GamePageContent",
-         children: (0, Rs.jsxs)("div", {
-           className: "GamePageContentColumns",
-           children: [(0, Rs.jsxs)("section", {
-             className: "GamePageContentSection",
-             children: [(0, Rs.jsx)("h2", {
-               children: Es.whatIs
-             }), ks.whatIs.map((ss => (0, Rs.jsx)("p", {
-               children: ss
-             }, ss)))]
-           }), (0, Rs.jsxs)("section", {
- ... (61 more removed lines; see GitHub link above)
+           return bb.children(YL).forEach((bb => Qb(bb, 1))), Lb
+         }(bb),
+         Yb = Object.values(Qb),
+         Vb = Ub(Math.max, Yb) - 1,
+         Hb = 2 * Vb + 1;
+       bb.graph().nestingRoot = Lb, bb.edges().forEach((Lb => bb.edge(Lb).minlen *= Hb));
+       let Sb = function(bb) {
+         return bb.edges().reduce(((Lb, Qb) => Lb + bb.edge(Qb).weight), 0)
+       }(bb) + 1;
+       bb.children(YL).forEach((Yb => {
+         tL(bb, Lb, Hb, Sb, Vb, Qb, Yb)
+       })), bb.graph().nodeRankFactor = Hb
+     }
+ 
+     function tL(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
+       var rb;
+ ... (24 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L403-L426` → after: `L1310-L1319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1310-L1319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/143.js#L1310-L1319) · [Before (L403-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/143.js#L403-L426)

```diff
-     var Ys = ts(1679),
-       ds = ts(91),
-       es = ts(1350),
-       Ns = ts(36619),
-       ms = ts(1987),
-       sC = ts(1853),
-       CC = ts(1839),
-       tC = ts(1951),
-       kC = ts(1789),
-       oC = ts(1636),
-       EC = ts(39243),
-       PC = ts(724),
-       OC = ts(717),
-       zC = ts(404),
-       hC = ts(1300),
-       pC = ts(1870),
- ... (8 more removed lines; see GitHub link above)
+     var CL = function(bb) {
+       bb.children(YL).forEach((function Lb(Qb) {
+         let Yb = bb.children(Qb),
+           Vb = bb.node(Qb);
+         if (Yb.length && Yb.forEach(Lb), Vb && Object.hasOwn(Vb, "minRank")) {
+           Vb.borderLeft = [], Vb.borderRight = [];
+           for (let Lb = Vb.minRank, Yb = Vb.maxRank + 1; Lb < Yb; ++Lb) qL(bb, "borderLeft", "_bl", Qb, Vb, Lb), qL(bb, "borderRight", "_br", Qb, Vb, Lb)
+         }
+       }))
+     };
```

#### 14. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L428-L449` → after: `L1321-L1331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1321-L1331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/143.js#L1321-L1331) · [Before (L428-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/143.js#L428-L449)

```diff
-     function XC(ss) {
-       let {
-         preview: Cs,
-         isBroken: ts
-       } = ss;
-       const ks = null === Cs ? null : (0, Es.f)(Cs, "small"),
-         Ps = (0, os.f)(null !== ks && void 0 !== ks ? ks : Es.q);
-       return null === Cs ? (0, Rs.jsx)("div", {
-         className: fs()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
-           FeaturedGamesPopupSlotThumbnailBroken: ts
-         }),
-         children: (0, Rs.jsx)(Ys.c, {
-           name: ts ? "triangle-exclamation" : "star"
-         })
-       }) : (0, Rs.jsx)("div", {
-         className: fs()("FeaturedGamesPopupSlotThumbnail", Os.l),
- ... (6 more removed lines; see GitHub link above)
+     function qL(bb, Lb, Qb, Yb, Vb, Hb) {
+       let Sb = {
+           width: 0,
+           height: 0,
+           rank: Hb,
+           borderType: Lb
+         },
+         rb = Vb[Lb][Hb - 1],
+         fb = qb(bb, "border", Sb, Qb);
+       Vb[Lb][Hb] = fb, bb.setParent(fb, Yb), rb && bb.setEdge(rb, fb, {
+         weight: 1
```

#### 15. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L454-L464` → after: `L1336-L1342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1336-L1342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/143.js#L1336-L1342) · [Before (L454-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/143.js#L454-L464)

```diff
-       let {
-         schematicId: Cs,
-         gameName: ts
-       } = ss;
-       const {
-         userContext: os
-       } = (0, Ss.b)(), Es = (0, wC.e)(), [Ps, Os] = (0, Ts.useState)(null), [zs, hs] = (0, Ts.useState)(null), [ps, xs] = (0, Ts.useState)(!1), qs = (0, Ts.useCallback)((() => {
-         hs(null), as.e.getFeaturedGames(os).then((ss => {
-           Es.current && Os(ss.slots)
-         })).catch((ss => {
-           console.error("Failed to get featured games", ss), Es.current && hs("Failed to load featured games")
+       var Lb;
+       let Qb = null == (Lb = bb.graph().rankdir) ? void 0 : Lb.toLowerCase();
+       ("bt" === Qb || "rl" === Qb) && function(bb) {
+         bb.nodes().forEach((Lb => WL(bb.node(Lb)))), bb.edges().forEach((Lb => {
+           var Qb;
+           let Yb = bb.edge(Lb);
+           null == (Qb = Yb.points) || Qb.forEach(WL), Object.hasOwn(Yb, "y") && WL(Yb)
```

#### 16. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L466-L559` → after: `L1344-L1350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1344-L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/143.js#L1344-L1350) · [Before (L466-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/143.js#L466-L559)

```diff
-       }), [os, Es]);
-       (0, Ts.useEffect)((() => {
-         qs()
-       }), [qs]);
-       const fs = (ss, Cs) => {
-         ps || (xs(!0), as.e.setFeaturedGame(os, ss, Cs).then((() => {
-           Es.current && qs()
-         })).catch((ss => {
-           console.error("Failed to set featured game", ss), Es.current && hs("Failed to update the featured slot")
-         })).finally((() => {
-           Es.current && xs(!1)
-         })))
-       };
-       return (0, Rs.jsxs)("div", {
-         className: "FeaturedGamesPopupBody",
-         children: [(0, Rs.jsx)("h1", {
- ... (78 more removed lines; see GitHub link above)
+       }(bb), ("lr" === Qb || "rl" === Qb) && (function(bb) {
+         bb.nodes().forEach((Lb => DL(bb.node(Lb)))), bb.edges().forEach((Lb => {
+           var Qb;
+           let Yb = bb.edge(Lb);
+           null == (Qb = Yb.points) || Qb.forEach(DL), Object.hasOwn(Yb, "x") && DL(Yb)
+         }))
+       }(bb), cL(bb))
```

#### 17. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L568-L590` → after: `L1354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/143.js#L1354) · [Before (L568-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/143.js#L568-L590)

```diff
-       let {
-         customLobbies: Cs,
-         favouriteLobbies: ts,
-         toggleLikeLobby: ks,
-         showReport: os
-       } = ss;
-       const [Es, Ps] = (0, Ts.useState)(vC);
-       return (0, Ts.useEffect)((() => {
-         if (Es >= Cs.length) return;
-         let ss = !0;
-         return (0, nC.e)().then((() => {
-           ss && Ps(Es + lC)
-         })), () => {
-           ss = !1
-         }
-       }), [Es, Cs.length]), (0, Rs.jsx)(Rs.Fragment, {
- ... (7 more removed lines; see GitHub link above)
+       bb.nodes().forEach((Lb => yL(bb.node(Lb)))), bb.edges().forEach((Lb => yL(bb.edge(Lb))))
```

#### 18. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L621-L639` → after: `L1357-L1359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1357-L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/143.js#L1357-L1359) · [Before (L621-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/143.js#L621-L639)

```diff
-     function UC(ss, Cs) {
-       const ts = fC.h[ss.schematicId];
-       return {
-         listedVariations: [],
-         backgroundImage: (0, Es.f)(ss, "large"),
-         badges: [],
-         category: ss.gameCategory,
-         title: void 0 !== (null === ts || void 0 === ts ? void 0 : ts.title) ? Cs(ts.title) : ss.name,
-         variationTitle: null,
-         description: void 0 !== (null === ts || void 0 === ts ? void 0 : ts.description) ? Cs(ts.description) : ss.description,
-         ownerSocialPreviewWithoutLocation: "owner" in ss ? ss.owner : null,
-         ccu: ss.ccu,
-         favourites: ss.favourites,
-         isFavourite: null,
-         useRejoinLastLobbyButton: "persistWorld" in ss ? ss.persistWorld : null,
-         showWorldsInsteadOfCustomLobbies: !1,
- ... (3 more removed lines; see GitHub link above)
+     function yL(bb) {
+       let Lb = bb.width;
+       bb.width = bb.height, bb.height = Lb
```

#### 19. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L643-L650` → after: `L1363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/143.js#L1363) · [Before (L643-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/143.js#L643-L650)

```diff
-       var Cs, ts, ks;
-       return null !== (Cs = null !== (ts = (0, KC.l)() ? function(ss) {
-         for (const [Cs, ts] of Object.entries(RC)) {
-           const ks = [Cs, ...ts.map((ss => (0, zC.lc)(Cs, ss)))];
-           if (ks.includes(ss)) return ks
-         }
-         return null
-       }(ss) : null) && void 0 !== ts ? ts : null === (ks = fC.d[ss]) || void 0 === ks ? void 0 : ks.listedVariations) && void 0 !== Cs ? Cs : null
+       bb.y = -bb.y
```
