# Changed — Bundle Modifications Report (Part 040 / 117)

- **Updated at**: `2026-12-12T01:36 JST`
- **Part**: `40 / 117` (**305** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 039](part-039.md) · [Part 041 →](part-041.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/170.js` (b4ruis.e87503e6 → bvbs3a.145410a6 · continued)

- **File**: `bundles/bloxd.io/chunks/js/170.js` (45 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251)

#### 10. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L48` → after: `L142-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L142-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/170.js#L142-L323) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/170.js#L48)

```diff
-     async function zf(ff) {
+ 
+     function Ux(xx) {
+       let {
+         to: Ex,
+         className: Hx,
+         children: Kx
+       } = xx;
+       const rx = Ix(),
+         vx = lx(),
+         Bx = yx(rx);
+       return "leaveGame" === rx ? (0, Ax.jsx)("a", {
+         className: Hx,
+         role: "link",
+         tabIndex: 0,
+         "data-pad-focusable": !0,
+         onClick: () => {
+ ... (166 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L50-L58` → after: `L325-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L325-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/170.js#L325-L381) · [Before (L50-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/170.js#L50-L58)

```diff
-       const If = await (0, Lf.e)(!0);
-       af(ff.preset) && (null === If || void 0 === If ? void 0 : If.preset) === ff.preset && !0 === (null === (tf = If.validation) || void 0 === tf ? void 0 : tf.ok) && uf(If, ff) && await (0, ef.replaceShaderPack)(If, {
-         ...If,
-         validation: {
-           ...If.validation,
-           ok: !1,
-           failedInGame: {
-             clientBuild: (0, nf.f)()
-           }
+       let {
+         setApplySettingsCallback: Hx
+       } = xx;
+       const {
+         t: Sx
+       } = (0, vx.J)(), dx = yx(Ix()), [Gx, ux] = (0, Kx.useState)(null), [Rx, bx] = (0, Kx.useState)(null), [wx, Dx] = (0, Kx.useState)(null), [Fx, Xx] = (0, Kx.useState)(null), [qx] = (0, Kx.useState)(fx.l), [gx, Vx] = (0, Kx.useState)(!1), [lx, kx] = (0, Kx.useState)(!0), [Mx,  … [truncated]
+         loading: Ox,
+         error: Wx,
+         setError: HE,
+         onFiles: KE
+       } = (0, nx.f)((async xx => {
+         const Ex = await (0, ox.loadPageShaderPackCompiler)();
+         if (!Ex) return void HE(Sx("shaderPack:compilerUnavailable"));
+         Dx(Ex);
+         const Hx = (0, Tx.toStoredShaderPack)(xx, await (0, px.g)(Ex, xx.files));
+         (0, Zx.noteShaderPackChosen)(), await (0, Tx.saveShaderPack)(Hx, Ex) ? (bx(null), ux(Hx), rE(Gx, Hx, Ex)) : HE(Sx("shaderPack:saveFailed"))
+ ... (41 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L60` → after: `L383-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L383-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/170.js#L383-L485) · [Before (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/170.js#L60)

```diff
-       }, null)
+       }), []);
+       const BE = null !== mx && void 0 !== mx ? mx : lx ? null : ax(Gx),
+         oE = EE(Gx),
+         fE = null !== oE && void 0 !== oE ? oE : Rx,
+         cE = {
+           checking: Mx,
+           webGpuUsable: Fx,
+           changePending: (0, cx.e)(),
+           compiler: wx,
+           t: Sx
+         };
+       return (0, Ax.jsxs)("div", {
+         className: "ShaderPackCategory SettingsMenuRightInner",
+         children: [(0, Ax.jsx)("div", {
+           className: "ShaderPackIntro",
+           children: Sx("shaderPack:intro")
+ ... (87 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L63-L65` → after: `L505-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L505-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/170.js#L505-L556) · [Before (L63-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/170.js#L63-L65)

```diff
-     function uf(ff, tf) {
-       const If = Object.keys(ff.files);
-       return JSON.stringify(ff.manifest) === JSON.stringify(tf.manifest) && If.length === Object.keys(tf.files).length && If.every((If => Object.hasOwn(tf.files, If) && ff.files[If] === tf.files[If]))
+     function ox(xx) {
+       let {
+         diagnostics: Ex,
+         more: Hx = 0,
+         t: Kx
+       } = xx;
+       return (0, vx.jsxs)("ul", {
+         className: "ShaderPackDiagnostics",
+         children: [Ex.map(((xx, Ex) => {
+           const Hx = (0, rx.d)(xx),
+             ox = function(xx, Ex) {
+               const Hx = (0, rx.c)(null !== xx && void 0 !== xx ? xx : []);
+               if (0 === Hx.length) return null;
+               return Hx.map((xx => xx.map((xx => Ex(Bx[xx]))).join(", "))).join("; ")
+             }(xx.variants, Kx);
+           return (0, vx.jsxs)("li", {
+ ... (36 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L68` → after: `L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/170.js#L559) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/170.js#L68)

```diff
-   8742: (ff, tf, If) => {
+   9025: (xx, Ex, Hx) => {
```

#### 15. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L70-L71` → after: `L561-L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L561-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/170.js#L561-L562) · [Before (L70-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/170.js#L70-L71)

```diff
-       c: () => df,
-       e: () => sf
+       b: () => jx,
+       f: () => Yx
```

#### 16. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L73-L125` → after: `L564-L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L564-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/170.js#L564-L595) · [Before (L73-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/170.js#L73-L125)

```diff
-     var bf = If(5184),
-       ef = If(5179),
-       Lf = If(5474);
-     const nf = 33554432,
-       Ef = 1024,
-       af = 65536;
-     async function df(ff) {
-       const tf = (0, Lf.r)(ff);
-       if (tf) {
-         if (tf.size > nf) throw new Lf.b("shaderPack:loadZipTooBig", {
-           megabytes: String(nf / 1048576)
-         });
-         return async function(ff) {
-           return Df((0, Lf.h)(ff, Ef).map((tf => ({
-             path: tf.path,
-             read: If => (0, Lf.o)(ff, tf, If)
- ... (37 more removed lines; see GitHub link above)
+     var Kx = Hx(76),
+       rx = Hx(1311),
+       vx = Hx.n(rx),
+       Bx = Hx(7351),
+       ox = Hx(1781),
+       fx = Hx(1700),
+       cx = Hx(1391),
+       Tx = Hx(9029),
+       px = Hx(5625),
+       hx = Hx(7398),
+       Px = Hx(7402),
+       Zx = Hx(1482);
+ 
+     function jx(xx) {
+       let {
+         busy: Ex,
+ ... (16 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L127-L135` → after: `L597-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L597-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/170.js#L597-L612) · [Before (L127-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/170.js#L127-L135)

```diff
-       const df = function(ff) {
-           let tf;
-           try {
-             tf = JSON.parse(ff)
-           } catch (df) {
-             throw new Lf.b("shaderPack:loadManifestNotJson", {
-               error: df.message
-             }, {
-               cause: df
+       return (0, Zx.jsxs)("div", {
+         ...Tx({
+           className: vx()("ShaderPackDropZone", {
+             ActiveDrag: hx,
+             Disabled: Hx
+           })
+         }),
+         children: [(0, Zx.jsx)("input", {
+           ...px({
+             webkitdirectory: "true"
+           })
+         }), Ex && (0, Zx.jsx)(ox.d, {}), !Ex && (0, Zx.jsxs)(Zx.Fragment, {
+           children: [(0, Zx.jsx)("div", {
+             className: "ShaderPackDropZoneIcon",
+             children: (0, Zx.jsx)(fx.c, {
+               name: "up-from-bracket"
```

#### 18. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L137-L189` → after: `L614-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L614-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/170.js#L614-L623) · [Before (L137-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/170.js#L137-L189)

```diff
-           }
-           if ("object" !== typeof tf || null === tf || Array.isArray(tf)) throw new Lf.b("shaderPack:loadManifestNotObject");
-           const {
-             apiVersion: If,
-             name: bf,
-             author: nf,
-             description: Ef,
-             keepCircleShadows: af
-           } = tf;
-           if (void 0 === If) throw new Lf.b("shaderPack:loadNoApiVersion", {
-             version: String(ef.c)
-           });
-           if (!(0, ef.g)(If)) throw new Lf.b("shaderPack:loadWrongApiVersion", {
-             packVersion: JSON.stringify(If),
-             version: String(ef.c)
-           });
- ... (37 more removed lines; see GitHub link above)
+           }), (0, Zx.jsx)("div", {
+             className: "ShaderPackDropZoneInstructions",
+             children: rx((0, Px.i)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
+           }), (0, Zx.jsx)(Px.e, {
+             disabled: Hx,
+             openFolderPicker: jx,
+             onFiles: Kx
+           })]
+         })]
+       })
```

#### 19. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L192-L202` → after: `L626-L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L626-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/170.js#L626-L645) · [Before (L192-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/170.js#L192-L202)

```diff
-     function zf(ff, tf) {
-       try {
-         return new TextDecoder("utf-8", {
-           fatal: !0
-         }).decode(ff)
-       } catch (If) {
-         throw new Lf.b("shaderPack:loadNotUtf8", {
-           path: tf
-         }, {
-           cause: If
-         })
+     function Yx(xx) {
+       const {
+         t: Ex
+       } = (0, cx.J)(), [Hx, rx] = (0, Kx.useState)(!1), [vx, Bx] = (0, Kx.useState)(null), ox = (0, Kx.useRef)(!1);
+       return {
+         loading: Hx,
+         error: vx,
+         setError: Bx,
+         onFiles: async function(Hx) {
+           if (!ox.current) {
+             ox.current = !0, rx(!0), Bx(null);
+             try {
+               await xx(await (0, Tx.d)(Hx))
+             } catch (Kx) {
+               Kx instanceof px.c ? Bx((0, hx.h)(Ex, Kx.translationKey, Kx.params)) : (console.error("Failed to load the shader pack", Kx), Bx(Ex("shaderPack:unexpectedError")))
+             } finally {
+ ... (4 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L206-L224` → after: `L649-L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L649-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/170.js#L649-L675) · [Before (L206-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/170.js#L206-L224)

```diff
-   8794: (ff, tf, If) => {
-     If.r(tf), If.d(tf, {
-       forgetOwnShaderPack: () => rf,
-       forgetShaderPackActiveHint: () => jf,
-       isOtherApiVersion: () => Yf,
-       isShaderPackActive: () => Bf,
-       loadOwnShaderPack: () => Jf,
-       pageShaderPackValidationVersion: () => Af,
-       reconcileStoredShaderPackHint: () => Vf,
-       removeShaderPack: () => lf,
-       replaceShaderPack: () => Of,
-       restoreOwnShaderPack: () => Uf,
-       saveShaderPack: () => Cf,
-       saveShaderPackIfNone: () => Tf,
-       shaderPackNeedsCheck: () => Sf,
-       storedPackOutcome: () => Qf,
- ... (3 more removed lines; see GitHub link above)
+   8972: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       $: () => Ix,
+       D: () => Ux,
+       G: () => Zx,
+       K: () => Sx,
+       N: () => nx,
+       R: () => Tx,
+       V: () => Dx,
+       Y: () => jx,
+       Z: () => yx,
+       c: () => dx,
+       db: () => Bx,
+       eb: () => lx,
+       g: () => bx,
+       ib: () => fx,
+ ... (11 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L226-L234` → after: `L677-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L677-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/170.js#L677-L681) · [Before (L226-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/170.js#L226-L234)

```diff
-     var bf = If(5184),
-       ef = If(5179),
-       Lf = If(36),
-       nf = If(1056),
-       Ef = If(5201),
-       af = If(5194),
-       df = If(5205);
-     const sf = "shaderPackOwn";
-     let Df = null;
+     var Kx = Hx(8978),
+       rx = Hx(727),
+       vx = Hx(6455);
+     const Bx = "/shader-packs",
+       ox = `${Bx}/publish`;
```

#### 22. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L236-L244` → after: `L683-L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L683-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/170.js#L683-L684) · [Before (L236-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/170.js#L236-L244)

```diff
-     function zf(ff, tf, If) {
-       return {
-         manifest: ff.manifest,
-         files: (0, bf.z)(ff.files),
-         validation: tf,
-         ...If && {
-           listing: If
-         }
-       }
+     function fx(xx) {
+       return `${Bx}/${encodeURIComponent(xx)}`
```

#### 23. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L248-L251` → after: `L689-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L689-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/170.js#L689-L697) · [Before (L248-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/170.js#L248-L251)

```diff
-       return Object.keys(ff.files).map((tf => ({
-         path: tf,
-         source: ff.files[tf]
-       })))
+       cx = xx
+     }
+ 
+     function px() {
+       return cx
+     }
+ 
+     function hx() {
+       cx = null
```

#### 24. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L255-L257` → after: `L700-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L700-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/170.js#L700-L701) · [Before (L255-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/170.js#L255-L257)

```diff
-     function of(ff) {
-       const tf = Xf.then(ff);
-       return Xf = tf.catch((() => {})), tf
+     function Px(xx) {
+       return xx.playerHasRank("developer") || xx.playerHasRank("admin")
```

#### 25. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L261-L264` → after: `L714-L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L714-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/170.js#L714-L722) · [Before (L261-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/170.js#L261-L264)

```diff
-       return of((async () => {
-         const If = await kf(ff, tf);
-         return If && void 0 === ff.preset && await Lf.h.removeItem(sf), If
-       }))
+       return xx.withFeatures.includes(Ex) ? "with" : xx.withoutFeatures.includes(Ex) ? "without" : null
+     }
+ 
+     function Sx(xx) {
+       return null === xx ? "with" : "with" === xx ? "without" : null
+     }
+ 
+     function dx(xx) {
+       return "with" === xx ? "only" : null === xx ? "include" : void 0
```

#### 26. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L268-L271` → after: `L726-L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L726-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/170.js#L726-L731) · [Before (L268-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/170.js#L268-L271)

```diff
-       return of((async () => {
-         const If = await (0, af.e)(!0);
-         return !(null !== If && void 0 === If.preset && !await Lf.h.setItem(sf, If)) && (null === ff ? (await Kf(), !0) : kf(ff, tf))
-       }))
+       const Hx = Yx(xx, Ex),
+         Kx = xx => xx.filter((xx => xx !== Ex));
+       return {
+         withFeatures: null === Hx ? [...xx.withFeatures, Ex] : Kx(xx.withFeatures),
+         withoutFeatures: "with" === Hx ? [...xx.withoutFeatures, Ex] : Kx(xx.withoutFeatures)
+       }
```

#### 27. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L275-L279` → after: `L742-L754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L742-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/170.js#L742-L754) · [Before (L275-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/170.js#L275-L279)

```diff
-       return of((async () => {
-         var tf;
-         const If = null !== (tf = await Lf.h.getItem(sf)) && void 0 !== tf ? tf : null;
-         return null !== If && await kf(If, ff) ? (await Lf.h.removeItem(sf), If) : null
-       }))
+       var Ex, Hx, rx;
+       const Bx = xx.get(ux),
+         ox = (null !== (Ex = xx.get(Rx)) && void 0 !== Ex ? Ex : Qx).split(","),
+         fx = xx.get(Ax);
+       return {
+         section: "favourites" === Bx || "mine" === Bx ? Bx : "explore",
+         sort: null !== (Hx = Kx.A.find((Ex => Ex === xx.get(ax)))) && void 0 !== Hx ? Hx : bx,
+         withFeatures: Zx.filter((xx => ox.includes(xx) && !ox.includes(`-${xx}`))),
+         withoutFeatures: Zx.filter((xx => ox.includes(`-${xx}`))),
+         searchQuery: (null === (rx = xx.get(tx)) || void 0 === rx ? void 0 : rx.slice(0, Kx.P)) || null,
+         pageNumber: (0, vx.i)(xx.get(vx.e)),
+         banned: "only" === fx ? "with" : "include" === fx ? null : "without"
+       }
```

#### 28. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L281` → after: `L756-L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L756-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/170.js#L756-L757) · [Before (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/170.js#L281)

```diff
-     async function Jf() {
+ 
+     function wx(xx, Ex) {
```

#### 29. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L283` → after: `L759-L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L759-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/170.js#L759-L760) · [Before (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/170.js#L283)

```diff
-       return null !== (ff = await Lf.h.getItem(sf)) && void 0 !== ff ? ff : null
+       const Kx = qx(Ex);
+       (0, vx.m)(xx, ux, "explore" === Ex.section ? null : Ex.section), (0, vx.m)(xx, ax, Ex.sort === bx ? null : Ex.sort), (0, vx.m)(xx, Rx, Kx === Qx ? null : Kx), (0, vx.m)(xx, tx, Ex.searchQuery), (0, vx.m)(xx, Ax, null !== (Hx = dx(Ex.banned)) && void 0 !== Hx ? Hx : null), ( … [truncated]
```

#### 30. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L286-L289` → after: `L763-L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L763-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/170.js#L763-L773) · [Before (L286-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/170.js#L286-L289)

```diff
-     function rf() {
-       return of((async () => {
-         await Lf.h.removeItem(sf)
-       }))
+     function Dx(xx) {
+       const Ex = new URLSearchParams;
+       return wx(Ex, {
+         section: "explore",
+         sort: bx,
+         withFeatures: "strict" === xx ? [xx] : [xx, "strict"],
+         withoutFeatures: [],
+         searchQuery: null,
+         pageNumber: 1,
+         banned: "without"
+       }), `${Bx}?${Ex.toString()}`
```

#### 31. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L292-L293` → after: `L776-L777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L776-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/170.js#L776-L777) · [Before (L292-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/170.js#L292-L293)

```diff
-     function Tf(ff, tf) {
-       return of((async () => null === await (0, af.e)(!0) && kf(ff, tf)))
+     function Fx(xx) {
+       return qx(xx) === Qx
```

#### 32. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L296-L297` → after: `L780-L781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L780-L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/170.js#L780-L781) · [Before (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/170.js#L296-L297)

```diff
-     function Of(ff, tf, If) {
-       return of((async () => JSON.stringify(await (0, af.e)()) === JSON.stringify(ff) && (null === tf ? (await Kf(), !0) : kf(tf, If))))
+     function Xx(xx) {
+       return null !== xx.searchQuery || "with" === xx.banned || qx(xx) !== Qx
```

#### 33. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L299-L301` → after: `L783-L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L783-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/170.js#L783-L788) · [Before (L299-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/170.js#L299-L301)

```diff
-     async function kf(ff, tf) {
-       const If = await Lf.h.setItem(af.b, ff);
-       return If && Rf(ff, tf), If
+ 
+     function qx(xx) {
+       return Zx.flatMap((Ex => {
+         const Hx = Yx(xx, Ex);
+         return "with" === Hx ? [Ex] : "without" === Hx ? [`-${Ex}`] : []
+       })).join(",")
```

#### 34. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L303-L304` → after: `L790-L804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L790-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/170.js#L790-L804) · [Before (L303-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/170.js#L303-L304)

```diff
-     async function Kf() {
-       await Lf.h.removeItem(af.b), Lf.l.removeItem(nf.b)
+     const gx = {
+         popular: "shaderPackListing:sortPopular",
+         updated: "shaderPackListing:sortUpdated",
+         newest: "shaderPackListing:sortNewest"
+       },
+       Vx = {
+         forest: "shaderPackListing:viewForest",
+         desert: "shaderPackListing:viewDesert",
+         water: "shaderPackListing:viewWater",
+         night: "shaderPackListing:viewNight",
+         cave: "shaderPackListing:viewCave"
+       };
+ 
+     function Ix(xx) {
+       return Math.round(100 * Math.max(0, 1 - 1 / xx))
```

#### 35. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L307-L308` → after: `L807-L842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L807-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/170.js#L807-L842) · [Before (L307-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/170.js#L307-L308)

```diff
-     function lf() {
-       return of(Kf)
+     function lx(xx, Ex, Hx, rx) {
+       const vx = [];
+       xx.isBanned && vx.push({
+         tone: "warning",
+         text: rx("shaderPackListing:ownerBanned"),
+         detail: null
+       });
+       const {
+         pending: Bx
+       } = xx;
+       if (null === xx.brokenError || Bx && !Bx.error || vx.push({
+           tone: "warning",
+           text: rx("shaderPackListing:ownerBroken"),
+           detail: xx.brokenError
+         }), null !== Bx && void 0 !== Bx && Bx.error) vx.push({
+         tone: "warning",
+ ... (20 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L311-L312` → after: `L845-L846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L845-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/170.js#L845-L846) · [Before (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/170.js#L311-L312)

```diff
-     function Bf(ff, tf) {
-       return "active" === Qf(ff, tf).kind
+     function yx(xx) {
+       return Math.max(1, Math.round(xx / 1024))
```

#### 37. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L315` → after: `L849-L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L849-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/170.js#L849-L867) · [Before (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/170.js#L315)

```diff
-     function Qf(ff, tf) {
+     function Ux(xx, Ex, Hx) {
+       return xx instanceof rx.c && xx.errorMessageForUser ? xx.errorMessageForUser : Ex(Hx)
+     }
+   },
+   9060: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       b: () => Tx,
+       c: () => Px,
+       g: () => px
+     });
+     var Kx = Hx(5283),
+       rx = Hx(9069),
+       vx = Hx(9076),
+       Bx = Hx(5339),
+       ox = Hx(776);
+     const fx = 100,
+ ... (3 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L317-L338` → after: `L869-L874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L869-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/170.js#L869-L874) · [Before (L317-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/170.js#L317-L338)

```diff
-       if (null === ff) return {
-         kind: "none",
-         reason: "nothingStored"
-       };
-       if (Yf(ff)) return {
-         kind: "none",
-         reason: "otherApiVersion"
-       };
-       if (!1 === (null === (If = ff.validation) || void 0 === If ? void 0 : If.ok) && (ff.validation.failedInGame || !ff.validation.fromRecheck)) return {
-         kind: "none",
-         reason: "failedWhenLoaded"
-       };
-       if (null === tf) return {
-         kind: "none",
-         reason: "noCompiler"
-       };
- ... (6 more removed lines; see GitHub link above)
+       const Hx = null !== (Ex = xx.warnings) && void 0 !== Ex ? Ex : [],
+         Kx = xx.errors.length > 0 && 0 === xx.moreErrors && xx.errors.every((xx => null !== xx.file && cx.some((Ex => xx.message.includes(Ex))) && Hx.some((Ex => Ex.file === xx.file && Ex.line === xx.line))));
+       return Kx ? {
+         forWarnings: Kx,
+         errors: Hx,
+         warnings: []
```

#### 39. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L340-L341` → after: `L876-L878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L876-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/170.js#L876-L878) · [Before (L340-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/170.js#L340-L341)

```diff
-         kind: "blocked",
-         messageKey: bf ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
+         forWarnings: Kx,
+         errors: xx.errors,
+         warnings: Hx
```

#### 40. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L345-L346` → after: `L882-L958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L882-L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/170.js#L882-L958) · [Before (L345-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/170.js#L345-L346)

```diff
-     function Yf(ff) {
-       return !(0, ef.g)(ff.manifest.apiVersion)
+     function px(xx, Ex, Hx) {
+       let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, ox.z)();
+       return hx(xx, xx.Zk(Ex, (0, Bx.shaderPackTextures)()), Hx, Kx)
+     }
+     async function hx(xx, Ex, Hx, rx) {
+       if (Ex.errors.length > 0) return Zx(xx, Ex.errors, Ex);
+       const vx = await
+       function(xx) {
+         return (0, ox.e)(xx, "validate the shader pack")
+       }(rx);
+       if (!vx) return null;
+       if (void 0 !== Hx && (0, Kx.n)(Hx)) return Zx(xx, [], Ex);
+       const Bx = await async function(xx) {
+         try {
+           return await xx.requestDevice()
+         } catch (Ex) {
+ ... (61 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L350` → after: `L1011-L1013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R1011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L1011-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/170.js#L1011-L1013) · [Before (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/170.js#L350)

```diff
-       return Df ??= ff.jR((0, df.shaderPackTextures)()), Df
+       const Ex = xx,
+         Hx = null === Ex || void 0 === Ex ? void 0 : Ex.files;
+       return "number" === typeof(null === Ex || void 0 === Ex ? void 0 : Ex.apiVersion) && "string" === typeof Ex.name && (null === Ex.author || "string" === typeof Ex.author) && (void 0 === Ex.keepCircleShadows || "boolean" === typeof Ex.keepCircleShadows) && "object" === typeof … [truncated]
```

#### 42. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L354-L355` → after: `L1017-L1023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R1017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L1017-L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/170.js#L1017-L1023) · [Before (L354-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/170.js#L354-L355)

```diff
-       var If;
-       return (null === (If = ff.validation) || void 0 === If ? void 0 : If.headerVersion) !== Af(tf)
+       return {
+         apiVersion: Ex.apiVersion,
+         name: xx.name,
+         author: xx.ownerName,
+         description: xx.description || null,
+         keepCircleShadows: !0 === Ex.keepCircleShadows
+       }
```

#### 43. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L359-L361` → after: `L1029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R1029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/170.js#L1029) · [Before (L359-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/170.js#L359-L361)

```diff
-       return of((async () => {
-         Rf(await (0, af.e)(!0), ff)
-       }))
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(xx)}`
```

#### 44. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L364-L367` → after: `L1034-L1036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R1034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L1034-L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/170.js#L1034-L1036) · [Before (L364-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/170.js#L364-L367)

```diff
-     function jf() {
-       return of((async () => {
-         Lf.l.removeItem(nf.b)
-       }))
+     function ux(xx) {
+       var Ex;
+       return xx === dx || null !== (Ex = null === xx || void 0 === xx ? void 0 : xx.startsWith(Gx)) && void 0 !== Ex && Ex
```

#### 45. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L371` → after: `L1040-L1048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R1040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L1040-L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/170.js#L1040-L1048) · [Before (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/170.js#L371)

```diff
-       null !== ff && Bf(ff, tf) && !(0, Ef.shaderPackPresetTestStopsForcing)(ff) ? Lf.l.setItem(nf.b, !0) : Lf.l.removeItem(nf.b)
+       return `shaderPacks/${xx}/${Ex}.json`
+     }
+ 
+     function Rx(xx, Ex, Hx, Kx) {
+       return null === Ex.renderId ? tx(xx, Ex.baselineVersion, Hx, Kx) : `${xx}/${function(xx,Ex,Hx,Kx){return`shaderPacks/${xx}/${Ex}/${Hx}-${Kx}.webp`}(Ex.packId,Ex.renderId,Hx,Kx)}`
+     }
+ 
+     function tx(xx, Ex, Hx, Kx) {
+       return `${xx}/${function(xx,Ex,Hx){return`shaderPacks/baseline/${xx}/${Ex}-${Hx}.webp`}(Ex,Hx,Kx)}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/171.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/171.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d)

#### 1. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/171.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/171.js#L4-L6)

```diff
-   8747: (ff, tf, If) => {
-     If.r(tf), If.d(tf, {
-       loadPageShaderPackCompiler: () => Ct
+   37236: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       startHarnessShaderPack: () => px
```

#### 2. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L8-L249` → after: `L8-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L8-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/171.js#L8-L38) · [Before (L8-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/171.js#L8-L249)

```diff
-     var bf = {};
-     If.r(bf), If.d(bf, {
-       QG: () => ef,
-       rR: () => Lf,
-       default: () => Wf,
-       YG: () => nf,
-       mG: () => Ef,
-       initSync: () => Mf,
-       It: () => af,
-       vG: () => df,
-       xG: () => sf,
-       iG: () => Df,
-       pB: () => zf,
-       WG: () => uf,
-       jR: () => Xf,
-       pG: () => of
- ... (226 more removed lines; see GitHub link above)
+     var Kx = Hx(8978),
+       rx = Hx(5315),
+       vx = Hx(5298),
+       Bx = Hx(9037),
+       ox = Hx(5312),
+       fx = Hx(5269),
+       cx = Hx(5339),
+       Tx = Hx(9060);
+     async function px(xx, Ex) {
+       const {
+         stored: Hx,
+         info: px
+       } = await async function(xx, Ex) {
+         const Hx = await async function(xx) {
+           const Ex = await fetch(xx);
+           if (!Ex.ok) throw new Error(`Couldn't fetch the shader pack at ${xx}: HTTP ${Ex.status}`);
+ ... (15 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L251-L252` → after: `L40-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L40-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/171.js#L40-L46) · [Before (L251-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/171.js#L251-L252)

```diff
-           v0mq: function(ff) {
-             return null === Yf(ff)
+           px = {
+             url: xx,
+             name: Hx.name,
+             features: [],
+             errors: [],
+             runsInMode: !1,
+             programsInMode: []
```

#### 4. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L254-L255` → after: `L48-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L48-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/171.js#L48-L68) · [Before (L254-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/171.js#L254-L255)

```diff
-           Dl9K: function(ff) {
-             return "string" === typeof Yf(ff)
+           hx = (0, rx.y)(Hx.files);
+         if ("string" === typeof hx) return px.errors = [{
+           file: null,
+           line: 0,
+           message: hx
+         }], {
+           stored: fx,
+           info: px
+         };
+         const Px = await (0, Bx.loadPageShaderPackCompiler)();
+         if (!Px) throw new Error("The shader pack compiler couldn't load");
+         const Zx = await (0, Tx.g)(Px, hx);
+         if (!Zx) throw new Error("No WebGPU device could validate the shader pack");
+         if (px.errors = [...Zx.errors], Zx.ok) {
+           const xx = Px.Zk(hx, (0, cx.shaderPackTextures)());
+           px.features = (0, rx.u)(xx), px.runsInMode = (0, vx.r)(xx.variants, Ex), px.programsInMode = vx.e.filter((Hx => (0, vx.r)(xx.variants.filter((xx => xx.key.program === Hx)), Ex)))
+ ... (5 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L257-L606` → after: `L70-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L70-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/171.js#L70-L87) · [Before (L257-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/171.js#L257-L606)

```diff
-           SEMP: function(ff, tf) {
-             const If = Yf(tf),
-               bf = "string" === typeof If ? If : void 0;
-             var ef, Lf = void 0 === (ef = bf) || null === ef ? 0 : function(ff, tf, If) {
-                 if (void 0 === If) {
-                   const If = hf.encode(ff),
-                     bf = tf(If.length, 1) >>> 0;
-                   return Qf().subarray(bf, bf + If.length).set(If), Zf = If.length, bf
-                 }
-                 let bf = ff.length,
-                   ef = tf(bf, 1) >>> 0;
-                 const Lf = Qf();
-                 let nf = 0;
-                 for (; nf < bf; nf++) {
-                   const tf = ff.charCodeAt(nf);
-                   if (tf > 127) break;
- ... (334 more removed lines; see GitHub link above)
+           info: px
+         }
+       }(xx, Ex), [hx] = px.errors;
+       if (hx) {
+         const xx = null === hx.file ? "" : `${hx.file}:${hx.line}: `,
+           Ex = px.errors.length > 1 ? ` (${px.errors.length-1} more)` : "";
+         return {
+           info: px,
+           problem: `The shader pack doesn't compile: ${xx}${hx.message}${Ex}`
+         }
+       }
+       return px.runsInMode ? ((0, fx.setHarnessUrlShaderPack)(Hx, Ex), {
+         info: px,
+         problem: null
+       }) : {
+         info: px,
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L609-L647` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/171.js#L90) · [Before (L609-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/171.js#L609-L647)

```diff
-   8759: (ff, tf, If) => {
-     ff.exports = If.p + "static/media/bloxd_wasm_shader_pack_bg.4a912f96fa6c90f1f8c7.wasm"
-   },
-   8754: (ff, tf, If) => {
-     If.d(tf, {
-       e: () => nf
-     });
-     var bf = If(3091);
-     const ef = {
-       bloxd_wasm: () => "42efe12087543225680282b7381b29361ba139b681d4fbe5ff47d8191db287a3",
-       bloxd_wasm_client: () => "49c3ec4dce4952cff658cdc4bf616bd5d3b4f4e713a3667fa598897ed366ebc4",
-       bloxd_wasm_workers: () => "eb64b18c163debb3cf64864c45cbb7bc645d5149074702526944a86b2a222a34",
-       bloxd_wasm_models: () => "c159119937ad5c92a089ac4aaff49085e17bad73fe563891a87f266f10b9577c",
-       bloxd_wasm_webgpu: () => "3de38877f89aaa9c2b623f3d63385f2b5d55eb296183cb3185295cf413330cc6",
-       bloxd_wasm_webgl: () => "90386e8b168c15dcd9213cb470f9ea27575e6a662b3b4656cd4cd34bd2664ad4",
-       bloxd_wasm_webgl1: () => "65218dad76e6aee51c0163041636b2354646515f06c297192f1474cfd2c4a0c2",
- ... (23 more removed lines; see GitHub link above)
+   9060: (xx, Ex, Hx) => {
```

#### 7. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L650-L652` → after: `L93-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L93-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/171.js#L93-L94) · [Before (L650-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/171.js#L650-L652)

```diff
-       d: () => Yf,
-       g: () => Kf,
-       k: () => kf
+       c: () => Px,
+       g: () => px
```

#### 8. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L654-L688` → after: `L96-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L96-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/171.js#L96-L187) · [Before (L654-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/171.js#L654-L688)

```diff
-     var bf = If(8776);
-     const ef = 8,
-       Lf = 3,
-       nf = 1,
-       Ef = 2,
-       af = 4,
-       df = 8,
-       sf = 16,
-       Df = 32,
-       zf = 64,
-       uf = 128,
-       Xf = 256,
-       of = 512,
-       Cf = 1024,
-       wf = 2048,
-       Uf = 16384,
- ... (19 more removed lines; see GitHub link above)
+     var Kx = Hx(5283),
+       rx = Hx(9069),
+       vx = Hx(9076),
+       Bx = Hx(5339),
+       ox = Hx(776);
+     const fx = 100,
+       cx = ["Not implemented as constant expression", "invalid `switch` case selector value"];
+ 
+     function Tx(xx) {
+       var Ex;
+       const Hx = null !== (Ex = xx.warnings) && void 0 !== Ex ? Ex : [],
+         Kx = xx.errors.length > 0 && 0 === xx.moreErrors && xx.errors.every((xx => null !== xx.file && cx.some((Ex => xx.message.includes(Ex))) && Hx.some((Ex => Ex.file === xx.file && Ex.line === xx.line))));
+       return Kx ? {
+         forWarnings: Kx,
+         errors: Hx,
+         warnings: []
+ ... (76 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L690-L766` → after: `L189-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L189-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/171.js#L189-L195) · [Before (L690-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/171.js#L690-L766)

```diff
-         strict: ff >= tf,
-         program: bf.c[ff % tf]
-       }
-     }
- 
-     function Kf(ff) {
-       return Number(ff.strict) * bf.c.length + bf.c.indexOf(ff.program)
-     }
- 
-     function lf(ff) {
-       return "" === ff ? [] : ff.split(" ")
-     }
- 
-     function Bf(ff) {
-       if (null === ff) return 0;
-       if (ff === bf.k) return Xf;
- ... (61 more removed lines; see GitHub link above)
+         headerVersion: (0, vx.pageShaderPackValidationVersion)(xx),
+         ok: 0 === Ex.length,
+         errors: Ex.slice(0, fx),
+         moreErrors: Math.max(0, Ex.length - fx),
+         offInStrict: Hx.offInStrict,
+         warnings: Hx.warnings
+       }
```

#### 10. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L769` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/171.js#L198) · [Before (L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/171.js#L769)

```diff
-   8776: (ff, tf, If) => {
+   8978: (xx, Ex, Hx) => {
```

#### 11. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L771` → after: `L200-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L200-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/171.js#L200-L208) · [Before (L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/171.js#L771)

```diff
-       c: () => bf,
+       A: () => vx,
+       D: () => ox,
+       G: () => Bx,
+       K: () => Kx,
+       M: () => hx,
+       P: () => Tx,
+       R: () => ax,
+       T: () => px,
+       W: () => cx,
```

#### 12. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L774` → after: `L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/171.js#L211) · [Before (L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/171.js#L774)

```diff
-       k: () => ef,
+       j: () => Yx,
```

#### 13. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L777-L778` → after: `L214-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L214-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/171.js#L214-L218) · [Before (L777-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/171.js#L777-L778)

```diff
-       t: () => Ef,
-       w: () => af
+       q: () => Zx,
+       s: () => tx,
+       u: () => fx,
+       w: () => rx,
+       z: () => Rx
```

#### 14. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L780-L801` → after: `L220-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L220-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/171.js#L220-L238) · [Before (L780-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/171.js#L780-L801)

```diff
-     const bf = ["terrain", "liquid", "model", "sky"],
-       ef = "bloxdSkyLight",
-       Lf = "bloxdSky",
-       nf = "bloxdDefaultSkyLight";
- 
-     function Ef() {
-       const ff = [];
-       for (const tf of [!1, !0])
-         for (const If of bf) ff.push({
-           strict: tf,
-           program: If
-         });
-       return ff
-     }
- 
-     function af(ff) {
- ... (6 more removed lines; see GitHub link above)
+     const Kx = ["forest", "desert", "water", "night", "cave"];
+     const rx = {
+         full: {
+           width: 3840,
+           height: 2160
+         },
+         large: {
+           width: 1920,
+           height: 1080
+         },
+         thumb: {
+           width: 640,
+           height: 360
+         }
+       },
+       vx = ["popular", "updated", "newest"],
+ ... (3 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L804` → after: `L241-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L241-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/171.js#L241-L285) · [Before (L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/171.js#L804)

```diff
-       return "off" !== tf && (null === ff || ff.some((ff => ff.key.strict === ("strict" === tf) && !df(ff))))
+       return xx.slice(0, Ex).replace(/[\uD800-\uDBFF]$/, "")
+     }
+     const Tx = 64,
+       px = 512,
+       hx = 18e5;
+ 
+     function Px(xx) {
+       const Ex = xx,
+         Hx = null === Ex || void 0 === Ex ? void 0 : Ex.files;
+       return "number" === typeof(null === Ex || void 0 === Ex ? void 0 : Ex.apiVersion) && "string" === typeof Ex.name && (null === Ex.author || "string" === typeof Ex.author) && (void 0 === Ex.keepCircleShadows || "boolean" === typeof Ex.keepCircleShadows) && "object" === typeof … [truncated]
+     }
+ 
+     function Zx(xx, Ex) {
+       return {
+         apiVersion: Ex.apiVersion,
+         name: xx.name,
+ ... (29 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/172.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/172.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413)

#### 1. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/172.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/172.js#L2)

```diff
- export const ids = [172, 247];
+ export const ids = [172, 181];
```

#### 2. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L4-L10` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/172.js#L4-L7) · [Before (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/172.js#L4-L10)

```diff
-   37167: (ff, tf, If) => {
-     If.r(tf), If.d(tf, {
-       CAPPED_COUNTS_VISIT_CAP: () => Lf,
-       reportCappedWasmFailure: () => af,
-       reportUncappedWasmFailure: () => Ef,
-       reportWasmCrash: () => ef,
-       reportWasmFailure: () => nf
+   42008: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => hx,
+       installListedShaderPack: () => px
```

#### 3. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L12-L34` → after: `L9-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L9-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/172.js#L9-L83) · [Before (L12-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/172.js#L12-L34)

```diff
-     var bf = If(2200);
- 
-     function ef(ff) {
-       (0, bf.reportClientError)("wasm_load", ff.message, ff.code)
-     }
-     const Lf = bf.MAX_ERRORS_PER_VISIT - 4;
- 
-     function nf(ff, tf, If, ef) {
-       (0, bf.reportClientError)(ff, tf, If, !1, bf.MAX_ERRORS_PER_VISIT, {
-         context: ef
-       })
-     }
- 
-     function Ef(ff, tf, If, ef) {
-       (0, bf.reportClientError)(ff, tf, If, !1, 1 / 0, {
-         context: ef
- ... (7 more removed lines; see GitHub link above)
+     var Kx = Hx(8978),
+       rx = Hx(5315),
+       vx = Hx(1404),
+       Bx = Hx(9037),
+       ox = Hx(5312),
+       fx = Hx(5307),
+       cx = Hx(9076),
+       Tx = Hx(9060);
+     async function px(xx) {
+       const Ex = await (0, Bx.loadPageShaderPackCompiler)();
+       if (null === Ex) return {
+         kind: "failed",
+         reason: "compiler"
+       };
+       const Hx = await hx(xx, Ex);
+       return "failed" === Hx.kind ? Hx : await (0, cx.saveShaderPack)(Hx.stored, Ex) ? ((0, fx.i)(), Hx) : {
+ ... (59 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L37-L39` → after: `L86-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L86-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/172.js#L86-L88) · [Before (L37-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/172.js#L37-L39)

```diff
-   39530: (ff, tf, If) => {
-     If.r(tf), If.d(tf, {
-       WasmTextureWorker: () => Kf
+   53375: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       followListingUpdates: () => Zx
```

#### 5. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L41-L90` → after: `L90-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L90-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/172.js#L90-L114) · [Before (L41-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/172.js#L41-L90)

```diff
-     var bf = If(726),
-       ef = If(5500),
-       Lf = If(39537),
-       nf = If.n(Lf);
- 
-     function Ef() {
-       return nf()('(()=>{var ff={d:(tf,If)=>{for(var bf in If)ff.o(If,bf)&&!ff.o(tf,bf)&&Object.defineProperty(tf,bf,{enumerable:!0,get:If[bf]})},o:(ff,tf)=>Object.prototype.hasOwnProperty.call(ff,tf),r:ff=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(f … [truncated]
-     }
-     var af = If(3091),
-       df = If(39553),
-       sf = If(8754);
-     let Df = null;
- 
-     function zf() {
-       return Df ??= (async () => (0, df.e)((() => (0, af.C)(new URL(new URL(new If.U(If(39560)).href, globalThis.location?.href).href), (0, sf.e)("bloxd_wasm_textures", "optional")))))().catch((ff => {
-         throw function(ff, tf) {
- ... (34 more removed lines; see GitHub link above)
+     var Kx = Hx(142),
+       rx = Hx(25),
+       vx = Hx(1834),
+       Bx = Hx(1331),
+       ox = Hx(9037),
+       fx = Hx(5312),
+       cx = Hx(5307),
+       Tx = Hx(42008),
+       px = Hx(9076),
+       hx = Hx(5330);
+     const Px = ["apiVersion", "invalid", "errors"];
+     async function Zx(xx, Ex) {
+       const Hx = await Bx.userContextManager.getCurrentUserContext(),
+         Zx = await vx.d.getShaderPackVersions(Hx, [Ex.packId]),
+         jx = function(xx, Ex, Hx) {
+           var Kx;
+ ... (9 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L92-L94` → after: `L116-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L116-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/172.js#L116-L178) · [Before (L92-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/172.js#L92-L94)

```diff
-             url: tf
-           } = ff[Ef];
-           ef.has(tf) || (ef.set(tf, bf.length), bf.push(tf)), Lf[nf] = ef.get(tf)
+             sourceHash: rx,
+             name: vx,
+             ownerName: Bx,
+             description: ox
+           } = Hx;
+           return rx !== Ex.sourceHash && rx !== Ex.rejectedSourceHash ? {
+             kind: "update",
+             sourceHash: rx,
+             name: vx,
+             ownerName: Bx,
+             description: ox
+           } : vx !== xx.manifest.name || Bx !== xx.manifest.author || (ox || null) !== (null !== (Kx = xx.manifest.description) && void 0 !== Kx ? Kx : null) ? {
+             kind: "rename",
+             name: vx,
+             ownerName: Bx,
+             description: ox
+ ... (47 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L96-L340` → after: `L180-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L180-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/172.js#L180-L181) · [Before (L96-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/172.js#L96-L340)

```diff
-         return {
-           sources: await tf(bf),
-           names: If.join("\0"),
-           sourceOfName: Lf
-         }
-       }(ff, (async ff => {
-         const If = await async function(ff, tf) {
-           const If = new AbortController,
-             bf = () => {
-               If.abort()
-             };
-           tf.addEventListener("abort", bf);
-           try {
-             const tf = await Promise.all(ff.map((async ff => {
-               try {
-                 const tf = await fetch(ff, {
- ... (229 more removed lines; see GitHub link above)
+       }(xx, Ex, jx, Sx);
+       return void 0 === dx || (await (0, px.replaceShaderPack)(xx, dx, Sx) ? (null !== dx && dx.files === xx.files || (0, cx.i)(), !0) : (console.warn("Didn't apply the shader pack listing's update: the stored pack changed or couldn't be written"), JSON.stringify(await (0, hx.g)( … [truncated]
```

#### 8. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L343` → after: `L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/172.js#L184) · [Before (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/172.js#L343)

```diff
-   39541: (ff, tf, If) => {
+   9060: (xx, Ex, Hx) => {
```

#### 9. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L345-L346` → after: `L186-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L186-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/172.js#L186-L187) · [Before (L345-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/172.js#L345-L346)

```diff
-       e: () => bf,
-       f: () => ef,
+       b: () => Tx,
+       c: () => Px,
```

#### 10. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L349-L370` → after: `L190-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L190-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/172.js#L190-L196) · [Before (L349-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/172.js#L349-L370)

```diff
-     const bf = 1024,
-       ef = 1024 * bf;
- 
-     function Lf(ff) {
-       return (ff / ef).toFixed(1)
-     }
-   },
-   39544: (ff, tf, If) => {
-     If.d(tf, {
-       c: () => Ef,
-       d: () => Lf,
-       f: () => df
-     });
-     var bf = If(6);
-     const ef = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;
- 
- ... (6 more removed lines; see GitHub link above)
+     var Kx = Hx(5283),
+       rx = Hx(9069),
+       vx = Hx(9076),
+       Bx = Hx(5339),
+       ox = Hx(776);
+     const fx = 100,
+       cx = ["Not implemented as constant expression", "invalid `switch` case selector value"];
```

#### 11. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L374-L378` → after: `L200-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L200-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/172.js#L200-L281) · [Before (L374-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/172.js#L374-L378)

```diff
-       let If = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
-       if (!(ff instanceof Error) || !nf.test(ff.message)) return {};
-       if (!("detached" in If)) return {
-         arrayBufferDetached: "absent"
-       };
+       const Hx = null !== (Ex = xx.warnings) && void 0 !== Ex ? Ex : [],
+         Kx = xx.errors.length > 0 && 0 === xx.moreErrors && xx.errors.every((xx => null !== xx.file && cx.some((Ex => xx.message.includes(Ex))) && Hx.some((Ex => Ex.file === xx.file && Ex.line === xx.line))));
+       return Kx ? {
+         forWarnings: Kx,
+         errors: Hx,
+         warnings: []
+       } : {
+         forWarnings: Kx,
+         errors: xx.errors,
+         warnings: Hx
+       }
+     }
+ 
+     function px(xx, Ex, Hx) {
+       let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, ox.z)();
+       return hx(xx, xx.Zk(Ex, (0, Bx.shaderPackTextures)()), Hx, Kx)
+ ... (66 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L380-L383` → after: `L283-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L283-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/172.js#L283-L339) · [Before (L380-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/172.js#L380-L383)

```diff
-         arrayBufferDetached: (0, bf.W)(null === (tf = (0, bf.N)(If, "detached")) || void 0 === tf ? void 0 : tf.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
-       }
-     }
-     const af = 500;
+         headerVersion: (0, vx.pageShaderPackValidationVersion)(xx),
+         ok: 0 === Ex.length,
+         errors: Ex.slice(0, fx),
+         moreErrors: Math.max(0, Ex.length - fx),
+         offInStrict: Hx.offInStrict,
+         warnings: Hx.warnings
+       }
+     }
+   },
+   8978: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       A: () => vx,
+       D: () => ox,
+       G: () => Bx,
+       K: () => Kx,
+       M: () => hx,
+ ... (41 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L386-L446` → after: `L342-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L342-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/172.js#L342-L357) · [Before (L386-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/172.js#L386-L446)

```diff
-       let tf = "[object Object]";
-       try {
-         tf = String(ff)
-       } catch {}
-       if ("[object Object]" !== tf) return tf;
-       try {
-         var If, bf;
-         return null !== (If = null === (bf = JSON.stringify(ff)) || void 0 === bf ? void 0 : bf.slice(0, af)) && void 0 !== If ? If : tf
-       } catch {
-         return tf
-       }
-     }
-   },
-   39537: ff => {
-     ff.exports = function(ff, tf, If, bf) {
-       var ef = self || window;
- ... (45 more removed lines; see GitHub link above)
+       const Ex = xx,
+         Hx = null === Ex || void 0 === Ex ? void 0 : Ex.files;
+       return "number" === typeof(null === Ex || void 0 === Ex ? void 0 : Ex.apiVersion) && "string" === typeof Ex.name && (null === Ex.author || "string" === typeof Ex.author) && (void 0 === Ex.keepCircleShadows || "boolean" === typeof Ex.keepCircleShadows) && "object" === typeof … [truncated]
+     }
+ 
+     function Zx(xx, Ex) {
+       return {
+         apiVersion: Ex.apiVersion,
+         name: xx.name,
+         author: xx.ownerName,
+         description: xx.description || null,
+         keepCircleShadows: !0 === Ex.keepCircleShadows
+       }
+     }
+     const jx = "Bloxdhub",
+       Yx = "https://bloxdhub.com/shaders";
```

#### 14. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L449-L454` → after: `L360-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L360-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/172.js#L360-L367) · [Before (L449-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/172.js#L449-L454)

```diff
-       return (0, bf.g)((tf => {
-         const If = () => {
-           tf()
-         };
-         (0, bf.s)(ff, If, If)
-       }))
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(xx)}`
+     }
+     const dx = "Screenshot generation failed.",
+       Gx = "Its screenshots couldn't be generated:";
+ 
+     function ux(xx) {
+       var Ex;
+       return xx === dx || null !== (Ex = null === xx || void 0 === xx ? void 0 : xx.startsWith(Gx)) && void 0 !== Ex && Ex
```

#### 15. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L458-L538` → after: `L371-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L371-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/172.js#L371-L379) · [Before (L458-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/172.js#L458-L538)

```diff
-       return (0, bf.g)(((If, ef) => {
-         const Lf = () => {
-           let ff;
-           try {
-             ff = tf()
-           } catch (Lf) {
-             return void ef(Lf)
-           }(0, bf.s)(ff, If, ef)
-         };
-         (0, bf.s)(ff, Lf, Lf)
-       }))
-     }
- 
-     function af(ff) {
-       if (null === ef) return ff();
-       const tf = Ef(ef.core, ff);
- ... (65 more removed lines; see GitHub link above)
+       return `shaderPacks/${xx}/${Ex}.json`
+     }
+ 
+     function Rx(xx, Ex, Hx, Kx) {
+       return null === Ex.renderId ? tx(xx, Ex.baselineVersion, Hx, Kx) : `${xx}/${function(xx,Ex,Hx,Kx){return`shaderPacks/${xx}/${Ex}/${Hx}-${Kx}.webp`}(Ex.packId,Ex.renderId,Hx,Kx)}`
+     }
+ 
+     function tx(xx, Ex, Hx, Kx) {
+       return `${xx}/${function(xx,Ex,Hx){return`shaderPacks/baseline/${xx}/${Ex}-${Hx}.webp`}(Ex,Hx,Kx)}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/173.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/173.js` (43 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e)

#### 1. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L4-L49` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/173.js#L4) · [Before (L4-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/173.js#L4-L49)

```diff
-   41998: (ff, tf, If) => {
-     If.d(tf, {
-       c: () => Ef,
-       e: () => af
-     });
-     var bf = If(39553),
-       ef = If(42e3),
-       Lf = If(5315),
-       nf = If(2850);
- 
-     function Ef() {
-       (0, nf.h)() && (0, bf.k)()
-     }
- 
-     function af() {
-       (0, Lf.j)() && (0, ef.h)()
- ... (30 more removed lines; see GitHub link above)
+   9104: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L53-L58` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/173.js#L8-L9) · [Before (L53-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/173.js#L53-L58)

```diff
-       j: () => lf,
-       l: () => of,
-       o: () => kf,
-       r: () => Cf,
-       s: () => Uf,
-       w: () => rf
+       i: () => jx,
+       k: () => Gx
```

#### 3. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L60-L70` → after: `L11-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L11-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/173.js#L11-L21) · [Before (L60-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/173.js#L60-L70)

```diff
-     var bf = If(3087),
-       ef = If(3101),
-       Lf = If(39553),
-       nf = If(8754),
-       Ef = If(6818),
-       af = If(42e3);
-     let df = null,
-       sf = !1;
-     const Df = new Map,
-       zf = new Map;
-     let uf = null;
+     var Kx = Hx(76),
+       rx = Hx(9112),
+       vx = Hx(6256),
+       Bx = Hx(1670),
+       ox = Hx(4667),
+       fx = Hx(1311),
+       cx = Hx.n(fx),
+       Tx = Hx(1662),
+       px = Hx(2185),
+       hx = Hx(9095),
+       Px = Hx(1482);
```

#### 4. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L73-L118` → after: `L24-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L24-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/173.js#L24-L41) · [Before (L73-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/173.js#L73-L118)

```diff
-       const tf = tf => ff.filter((ff => Df.get(ff)?.state === tf)).length,
-         If = tf("compiled");
-       return If > 0 && If === ff.length ? "compiled" : If + tf("compiling") > 0 ? "compiling" : "none"
-     }
- 
-     function of() {
-       return uf ?? Xf([...Df.keys()])
-     }
- 
-     function Cf(ff, tf, If) {
-       if (null === df) df = Of(ff, tf, If?.memoryMaximumBytes);
-       else if (function(ff, tf, If) {
-           tf !== ff.build ? console.warn(`Bloxd wasm: ${tf.name} was asked for after ${ff.build.name} started loading, which this thread keeps`) : If.name !== ff.workers.name && console.warn(`Bloxd wasm: ${If.name} was asked for workers after ${ff.workers.name}, which this thread … [truncated]
-         }(df, ff, tf), df.recycled && null !== df.ls.compiled) return df = Jf(df.build, df.workers, df.ls.compiled, If?.memoryMaximumBytes ?? df.memoryMaximumBytes), df.loaded;
-       return If?.reloadFailedDownload && !sf && (0, bf.V)() && (sf = !0, df = Of(df.build, df.workers, df.memoryMaximumBytes)), df.loaded
-     }
- ... (30 more removed lines; see GitHub link above)
+       let {
+         label: Ex,
+         onClick: Hx,
+         checked: Kx,
+         circleInfoText: rx,
+         className: ox,
+         disabled: fx,
+         note: Tx
+       } = xx;
+       return (0, Px.jsxs)("div", {
+         "aria-disabled": fx || void 0,
+         "data-pad-focusable": !0,
+         className: cx()("SettingBox CheckboxContainer", {
+           [ox]: ox,
+           SettingBoxDisabled: fx
+         }),
+ ... (2 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L120-L121` → after: `L43-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L43-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/173.js#L43-L67) · [Before (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/173.js#L120-L121)

```diff
-         recycled: !1
-       }
+         children: [(0, Px.jsxs)("div", {
+           className: "CheckboxInputAndText",
+           children: [(0, Px.jsx)("label", {
+             className: "CheckboxClickableLabel",
+             children: (0, Px.jsx)(vx.d, {
+               className: "SettingsCheckbox",
+               checked: Kx,
+               disabled: fx,
+               onChange: () => {}
+             })
+           }), (0, Px.jsxs)("div", {
+             className: "CheckboxText",
+             children: [Ex, rx && (0, Px.jsx)("span", {
+               onClick: xx => xx.stopPropagation(),
+               children: (0, Px.jsx)(Bx.d, {
+                 className: "SettingsTextInputCircleInfo",
+ ... (9 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L125` → after: `L71-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L71-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/173.js#L71-L94) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/173.js#L125)

```diff
-       if (null === df) return (0, ef.g)((ff => {
+       let {
+         name: Ex,
+         onChange: Hx,
+         min: rx,
+         max: vx,
+         step: ox,
+         initValue: fx,
+         circleInfoText: Tx,
+         format: px,
+         formatLabel: hx = px,
+         className: Zx,
+         padStep: jx,
+         disabled: Yx = !1,
+         selectableMax: Sx,
+         cappedNote: Gx,
+         cappedNoteOnPush: ux = !1,
+ ... (8 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L127-L201` → after: `L96-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L96-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/173.js#L96-L142) · [Before (L127-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/173.js#L127-L201)

```diff
-       }));
-       if (!df.recycled && (0, bf.U)()) {
-         const {
-           build: tf,
-           workers: If,
-           ls: bf
-         } = df, ef = ff ?? df.memoryMaximumBytes;
-         df = null === bf.compiled ? Of(tf, If, ef) : Jf(tf, If, bf.compiled, ef)
-       }
-       return df.loaded
-     }
- 
-     function Tf(ff, tf) {
-       if (null !== df) return (0, ef.e)([]);
-       const If = ff.filter((ff => !Df.has(ff.name))).map((ff => {
-         const If = new AbortController,
- ... (59 more removed lines; see GitHub link above)
+       }), [Sx]);
+       const Dx = void 0 !== Sx && Sx < vx,
+         Fx = Dx ? {
+           "--slider-selectable": (Sx - rx) / (vx - rx)
+         } : void 0,
+         Xx = Dx && Gx && (!ux || nx) ? Gx : ax,
+         qx = (0, Px.jsxs)("div", {
+           className: "SliderText",
+           children: [`${Ex}: ${hx?hx(Ax):Ax}`, Tx && (0, Px.jsx)(Bx.d, {
+             className: "SettingsTextInputCircleInfo",
+             hoverInfo: Tx
+           })]
+         });
+       return (0, Px.jsxs)("div", {
+         className: cx()("SettingBox SettingsSliderDiv", {
+           [Zx]: Zx,
+ ... (31 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L205` → after: `L147-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/173.js#L147-L148) · [Before (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/173.js#L205)

```diff
-       return zf.get(ff)
+       var Ex;
+       return (null !== (Ex = String(xx).split(".")[1]) && void 0 !== Ex ? Ex : "").length
```

#### 9. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L209-L218` → after: `L152-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L152-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/173.js#L152-L211) · [Before (L209-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/173.js#L209-L218)

```diff
-       let tf = performance.now();
-       const If = Df.get(ff.name);
-       Df.delete(ff.name);
-       const bf = !0 === If?.downloaded ? If : void 0;
-       return void 0 !== If && void 0 === bf && If.cancel.abort(), (0, ef.g)(((If, nf) => {
-         const Ef = (bf, ef) => {
-             zf.set(ff.name, {
-               path: ef,
-               ms: performance.now() - tf
-             }), If(bf)
+       let {
+         value: Ex,
+         min: Hx,
+         max: vx,
+         step: Bx,
+         onChange: ox,
+         orientation: fx,
+         reverse: cx,
+         setIsChanging: Tx,
+         tooltip: px,
+         labels: Zx,
+         handleLabel: jx,
+         format: dx,
+         onChangeStart: Gx,
+         onChangeComplete: ux,
+         padStep: ax,
+ ... (44 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L221-L229` → after: `L214-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L214-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/173.js#L214-L217) · [Before (L221-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/173.js#L221-L229)

```diff
-             (0, ef.s)(Bf(ff, "load", {}, (() => {
-               (0, Lf.j)() && (tf = performance.now())
-             })), (ff => {
-               let {
-                 module: tf,
-                 path: If
-               } = ff;
-               Ef(tf, If)
-             }), nf)
+             Hx || document.hasFocus() || Kx()
+           },
+           Bx = xx => {
+             Hx || xx.buttons !== 1 << [0, 2, 1][xx.button] || Kx()
```

#### 11. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L231-L234` → after: `L219-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L219-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/173.js#L219-L270) · [Before (L231-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/173.js#L231-L234)

```diff
-         void 0 === bf ? af() : (0, ef.s)(bf.compiled, (ff => {
-           Ef(ff, "ahead")
-         }), af)
-       }))
+         return Ex.addEventListener("touchstart", rx, !0), Ex.addEventListener("touchend", rx, !0), Ex.addEventListener("touchcancel", rx, !0), window.addEventListener("blur", vx), document.addEventListener("mousedown", Bx, !0), () => {
+           Ex.removeEventListener("touchstart", rx, !0), Ex.removeEventListener("touchend", rx, !0), Ex.removeEventListener("touchcancel", rx, !0), window.removeEventListener("blur", vx), document.removeEventListener("mousedown", Bx, !0), document.removeEventListener("mousemove",  … [truncated]
+         }
+       }), []);
+       const Fx = (0, Kx.useRef)(!1);
+       return (0, hx.f)(Ax, {
+         adjust: xx => {
+           if (Rx) return;
+           const Kx = null !== ax && void 0 !== ax ? ax : Math.max(Bx, Math.round((vx - Hx) / 20 / Bx) * Bx),
+             rx = Qx(Ex + xx * Kx * (cx ? -1 : 1));
+           rx !== Ex && (null === Gx || void 0 === Gx || Gx(), ox(rx), null === ux || void 0 === ux || ux())
+         },
+         setFraction: xx => {
+           if (Rx) return;
+           const Kx = Qx(Hx + (cx ? 1 - xx : xx) * (vx - Hx));
+           Kx !== Ex && (Fx.current || (Fx.current = !0, null === Gx || void 0 === Gx || Gx()), ox(Kx))
+ ... (36 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L236-L240` → after: `L272-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L272-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/173.js#L272-L279) · [Before (L236-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/173.js#L236-L240)

```diff
-     async function lf(ff, tf) {
-       const {
-         module: If
-       } = await Bf(ff, "optional", {
-         retries: tf
+     async function Gx() {
+       const xx = Tx.NotificationProvider.showPromptPopup({
+         title: "settingsMenu:reloadPagePopupTitle",
+         subtitle: "settingsMenu:reloadPagePopupSubtitle",
+         confirmText: "settingsMenu:reloadPagePopupConfirm",
+         confirmTooltip: "",
+         cancelText: "general:cancel",
+         cancelTooltip: ""
```

#### 13. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L242` → after: `L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/173.js#L281) · [Before (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/173.js#L242)

```diff
-       return If
+       !0 === await xx.getResult() && (0, px.reloadBloxd)()
```

#### 14. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L244-L266` → after: `L283-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L283-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/173.js#L283-L306) · [Before (L244-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/173.js#L244-L266)

```diff
-     async function Bf(ff, tf) {
-       let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
-         bf = arguments.length > 3 ? arguments[3] : void 0;
-       const ef = () => (bf?.(), (0, af.c)(ff, (0, nf.e)(ff.name, tf), If));
-       return await ("optional" === tf ? (0, Lf.f)(ef) : (0, Lf.e)(ef))
-     }
-   },
-   41984: (ff, tf, If) => {
-     If.d(tf, {
-       d: () => ef,
-       h: () => bf
-     });
-     const bf = {
-       name: "bloxd_wasm_workers",
-       url: function() {
-         return new If.U(If(41986))
- ... (7 more removed lines; see GitHub link above)
+ 
+     function ux(xx) {
+       let {
+         label: Ex,
+         options: Hx,
+         value: Kx,
+         onChange: rx,
+         circleInfoText: vx
+       } = xx;
+       return (0, Px.jsxs)("div", {
+         className: "SettingBox SegmentedSettingRow",
+         children: [(0, Px.jsxs)("div", {
+           className: "SliderText",
+           children: [Ex, vx && (0, Px.jsx)(Bx.d, {
+             className: "SettingsTextInputCircleInfo",
+             hoverInfo: vx
+ ... (8 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L269-L274` → after: `L309-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L309-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/173.js#L309-L311) · [Before (L269-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/173.js#L269-L274)

```diff
-   39553: (ff, tf, If) => {
-     If.d(tf, {
-       e: () => af,
-       f: () => df,
-       j: () => sf,
-       k: () => Lf
+   9081: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       default: () => sx
```

#### 16. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L276-L277` → after: `L313-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L313-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/173.js#L313-L340) · [Before (L276-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/173.js#L276-L277)

```diff
-     var bf = If(3101);
-     let ef = null;
+     var Kx = Hx(76),
+       rx = Hx(1857),
+       vx = Hx(8978),
+       Bx = Hx(444),
+       ox = Hx(468),
+       fx = Hx(1873),
+       cx = Hx(1781),
+       Tx = Hx(1845),
+       px = Hx(1772),
+       hx = Hx(1670),
+       Px = Hx(1957),
+       Zx = Hx(4559),
+       jx = Hx(5129),
+       Yx = Hx(6449),
+       Sx = Hx(1326),
+       dx = Hx(1834),
+ ... (12 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L279-L286` → after: `L342-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L342-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/173.js#L342-L366) · [Before (L279-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/173.js#L279-L286)

```diff
-     function Lf() {
-       if (null === ef) {
-         const ff = (0, bf.g)((ff => {
-           ff()
-         }));
-         ef = {
-           core: ff,
-           optional: ff
+     function Dx(xx) {
+       let {
+         details: Ex,
+         owner: Hx,
+         onChanged: rx
+       } = xx;
+       const {
+         t: Bx
+       } = (0, ux.J)(), ox = (0, Tx.useNavigatePreserveSearch)(), {
+         userContext: fx
+       } = (0, Sx.c)(), [hx, Px] = (0, Kx.useState)(!1), [Zx, jx] = (0, Kx.useState)(null), [Yx, Gx] = (0, Kx.useState)(!1), {
+         packId: ax,
+         name: Rx,
+         description: Dx,
+         live: Fx
+       } = Ex;
+ ... (9 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L292-L311` → after: `L516-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L516-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/173.js#L516-L592) · [Before (L292-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/173.js#L292-L311)

```diff
-       return (0, bf.g)((tf => {
-         const If = () => {
-           tf()
-         };
-         (0, bf.s)(ff, If, If)
-       }))
-     }
- 
-     function Ef(ff, tf) {
-       return (0, bf.g)(((If, ef) => {
-         const Lf = () => {
-           let ff;
-           try {
-             ff = tf()
-           } catch (Lf) {
-             return void ef(Lf)
- ... (4 more removed lines; see GitHub link above)
+       let {
+         item: Ex
+       } = xx;
+       const {
+         t: Hx
+       } = (0, ux.J)(), [rx] = (0, Ix.i)(), [Bx, ox] = (0, Kx.useState)(rx), [fx, cx] = (0, Kx.useState)(!1), [Tx, px] = (0, Kx.useState)(!1), {
+         s3Url: hx
+       } = Vx.clientSideServerUrls, {
+         width: Px,
+         height: Zx
+       } = vx.w.large, jx = (0, vx.z)(hx, Ex, Bx, "large"), {
+         renderVersion: Yx
+       } = Ex;
+       return (0, nx.jsxs)("div", {
+         className: "ShaderPackPreviews",
+         children: [(0, nx.jsx)(yx.e, {
+ ... (61 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L315-L317` → after: `L596-L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L596-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/173.js#L596-L626) · [Before (L315-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/173.js#L315-L317)

```diff
-       if (null === ef) return ff();
-       const tf = Ef(ef.core, ff);
-       return ef.core = nf(tf), tf
+       let {
+         fullUrl: Ex,
+         largeUrl: Hx,
+         alt: rx,
+         onClose: vx
+       } = xx;
+       const Bx = (0, Kx.useRef)(null);
+       return (0, qx.t)("popup", Bx, vx), (0, Kx.useEffect)((() => {
+         function xx(xx) {
+           "Escape" === xx.key && (xx.stopPropagation(), vx())
+         }
+         return window.addEventListener("keydown", xx, !0), () => {
+           window.removeEventListener("keydown", xx, !0)
+         }
+       }), [vx]), (0, Fx.createPortal)((0, nx.jsxs)("div", {
+         ref: Bx,
+ ... (15 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L321-L343` → after: `L631-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L631-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/173.js#L631-L641) · [Before (L321-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/173.js#L321-L343)

```diff
-       if (null === ef) return ff();
-       const tf = ef.optional,
-         If = Ef((0, bf.g)((ff => {
-           const If = () => {
-               ff()
-             },
-             Lf = () => {
-               (0, bf.s)((0, bf.g)((ff => {
-                 const tf = () => {
-                   const If = ef?.core;
-                   if (void 0 === If) return void ff();
-                   const Lf = () => {
-                     ef?.core === If ? ff() : tf()
-                   };
-                   (0, bf.s)(If, Lf, Lf)
-                 };
- ... (7 more removed lines; see GitHub link above)
+       let {
+         item: Ex,
+         packUrl: Hx,
+         baselineUrl: rx
+       } = xx;
+       const {
+         t: Bx
+       } = (0, ux.J)(), [ox, fx] = (0, Kx.useState)(50), cx = (0, Kx.useRef)(!1), Tx = (0, Kx.useRef)(null), {
+         width: px,
+         height: hx
+       } = vx.w.large;
```

#### 21. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L345-L368` → after: `L643-L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L643-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/173.js#L643-L645) · [Before (L345-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/173.js#L345-L368)

```diff
-     function sf() {
-       return null !== ef
-     }
-   },
-   8754: (ff, tf, If) => {
-     If.d(tf, {
-       e: () => nf
-     });
-     var bf = If(3091);
-     const ef = {
-       bloxd_wasm: () => "42efe12087543225680282b7381b29361ba139b681d4fbe5ff47d8191db287a3",
-       bloxd_wasm_client: () => "49c3ec4dce4952cff658cdc4bf616bd5d3b4f4e713a3667fa598897ed366ebc4",
-       bloxd_wasm_workers: () => "eb64b18c163debb3cf64864c45cbb7bc645d5149074702526944a86b2a222a34",
-       bloxd_wasm_models: () => "c159119937ad5c92a089ac4aaff49085e17bad73fe563891a87f266f10b9577c",
-       bloxd_wasm_webgpu: () => "3de38877f89aaa9c2b623f3d63385f2b5d55eb296183cb3185295cf413330cc6",
-       bloxd_wasm_webgl: () => "90386e8b168c15dcd9213cb470f9ea27575e6a662b3b4656cd4cd34bd2664ad4",
- ... (8 more removed lines; see GitHub link above)
+       function Px(xx) {
+         fx((Ex => (0, Xx.g)(Ex + xx, 0, 100)))
+       }
```

#### 22. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L370-L375` → after: `L647-L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L647-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/173.js#L647-L653) · [Before (L370-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/173.js#L370-L375)

```diff
-     function nf(ff, tf) {
-       const If = Object.prototype.hasOwnProperty.call(ef, ff) ? ef[ff]() : void 0;
-       if (void 0 !== If) return {
-         sha256: If,
-         onMismatch: () => {
-           (0, Lf.j)(ff, tf)
+       function Zx(xx) {
+         const Ex = xx.currentTarget.getBoundingClientRect();
+         fx((0, Xx.g)((xx.clientX - Ex.left) / Ex.width * 100, 0, 100))
+       }
+       return (0, gx.f)(Tx, {
+         adjust: xx => {
+           Px(xx * Jx)
```

#### 23. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L377-L401` → after: `L655-L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L655-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/173.js#L655-L713) · [Before (L377-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/173.js#L377-L401)

```diff
-         onReloaded: () => {
-           (0, Lf.j)(ff, "reload")
-         }
-       };
-       throw new bf.k(`${ff} has no release digest, so this build refuses it`)
-     }
-   },
-   42005: (ff, tf, If) => {
-     If.d(tf, {
-       b: () => sf,
-       d: () => Df,
-       h: () => df,
-       k: () => af
-     });
-     var bf = If(3097),
-       ef = If(3091),
- ... (9 more removed lines; see GitHub link above)
+         setFraction: xx => {
+           fx(100 * xx)
+         },
+         endDrag: () => {}
+       }), (0, nx.jsxs)(Ux.b, {
+         level: 3,
+         surface: "raised",
+         ref: Tx,
+         className: "ShaderPackCompare",
+         "data-pad-slider": "",
+         "data-pad-focusable": "",
+         role: "slider",
+         tabIndex: 0,
+         "aria-label": Bx("shaderPackListing:compare"),
+         "aria-valuemin": 0,
+         "aria-valuemax": 100,
+ ... (43 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L406-L409` → after: `L718-L730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L718-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/173.js#L718-L730) · [Before (L406-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/173.js#L406-L409)

```diff
-       const tf = ff.url();
-       (0, Lf.j)(tf), nf.set(tf.href, {
-         url: tf,
-         replace: !0
+       let {
+         side: Ex,
+         onClick: Hx,
+         children: Kx
+       } = xx;
+       return (0, nx.jsx)("button", {
+         type: "button",
+         className: `ShaderPackStageButton ${Ex}`,
+         onClick: Hx,
+         children: (0, nx.jsx)("span", {
+           className: "ShaderPackStageButtonFace SmallTextBold",
+           children: Kx
+         })
```

#### 25. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L413-L417` → after: `L746-L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L746-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/173.js#L746-L760) · [Before (L413-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/173.js#L413-L417)

```diff
-     function sf() {
-       let ff = 0;
-       for (const {
-           url: tf,
-           replace: If
+     function Nx(xx) {
+       const {
+         userContext: Ex
+       } = (0, Sx.c)(), [rx, vx] = (0, Kx.useState)(null), [Bx, ox] = (0, Kx.useState)(!1), [fx, cx] = (0, Kx.useState)(!1), [Tx, px] = (0, Kx.useState)(null), hx = null === xx || void 0 === xx ? void 0 : xx.packId, Px = null === xx || void 0 === xx ? void 0 : xx.sourceHash;
+       return (0, Kx.useEffect)((() => {
+         if (ox(!1), px(null), void 0 === hx) return;
+         let xx = !1;
+         return Promise.all([(0, Gx.hasUsableWebGpuAdapter)(), (0, ix.g)()]).then((Ex => {
+           let [Hx, Kx] = Ex;
+           var rx;
+           xx || (vx(Hx), ox((null === Kx || void 0 === Kx || null === (rx = Kx.listing) || void 0 === rx ? void 0 : rx.packId) === hx && Kx.listing.sourceHash === Px))
+         })).catch((Ex => {
+           console.error("Failed to check whether this shader pack can be used", Ex), xx || vx(!1)
+         })), () => {
+           xx = !0
```

#### 26. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L419-L437` → after: `L762-L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L762-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/173.js#L762-L769) · [Before (L419-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/173.js#L419-L437)

```diff
-         of nf.values())(0, Lf.h)(tf, If) && ff++;
-       return {
-         due: nf.size - ff,
-         filledBefore: ff
-       }
-     }
- 
-     function Df() {
-       return Ef ??= async function() {
-         const ff = {
-           downloaded: 0,
-           failed: 0
-         };
-         for (const [If, {
-             url: Ef,
-             replace: af
- ... (3 more removed lines; see GitHub link above)
+       }), [hx, Px]), {
+         webGpuUsable: rx,
+         inUse: Bx,
+         busy: fx,
+         errorKey: Tx,
+         use: () => {
+           null !== xx && async function(xx) {
+             cx(!0), px(null);
```

#### 27. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L439-L443` → after: `L771-L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L771-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/173.js#L771-L783) · [Before (L439-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/173.js#L439-L443)

```diff
-               await (0, ef.D)(Ef, {
-                 priority: "low",
-                 cache: af ? "reload" : "default",
-                 keep: !1
-               })
+               const {
+                 installListedShaderPack: Kx
+               } = await Promise.all([Hx.e(104), Hx.e(174), Hx.e(175), Hx.e(181)]).then((() => Hx(42008))), rx = await Kx({
+                 packId: xx.packId,
+                 sourceHash: xx.sourceHash,
+                 name: xx.name,
+                 ownerName: xx.ownerName,
+                 description: xx.description
+               });
+               if ("failed" === rx.kind) return void px(zx[rx.reason]);
+               ox(!0), dx.d.recordShaderPackDownload(Ex, xx.packId).catch((xx => {
+                 console.error("Failed to count a shader pack's download", xx)
+               })), (0, Lx.k)()
```

#### 28. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L445-L446` → after: `L785-L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L785-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/173.js#L785-L787) · [Before (L445-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/173.js#L445-L446)

```diff
-               console.warn(`Bloxd wasm: ${If} didn't download for the HTTP cache: its next load takes its copy again: ${(0,bf.e)(tf)}`), ff.failed++;
-               continue
+               console.error("Failed to use the shader pack", Kx), px("shaderPack:unexpectedError")
+             } finally {
+               cx(!1)
```

#### 29. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L448-L477` → after: `L789-L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L789-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/173.js#L789-L790) · [Before (L448-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/173.js#L448-L477)

```diff
-             nf.delete(If), (0, Lf.p)(Ef, af), ff.downloaded++
-           } return ff
-       }().finally((() => {
-         Ef = null
-       })), Ef
-     }
-   },
-   42013: (ff, tf, If) => {
-     If.d(tf, {
-       d: () => Df,
-       h: () => of,
-       j: () => uf,
-       l: () => zf,
-       p: () => Cf
-     });
-     const bf = "bloxd-wasmDownloaded",
- ... (14 more removed lines; see GitHub link above)
+           }(xx)
+         }
```

#### 30. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L481-L486` → after: `L794-L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L794-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/173.js#L794-L826) · [Before (L481-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/173.js#L481-L486)

```diff
-     function af(ff, tf, If) {
-       try {
-         localStorage.setItem(ff, JSON.stringify(tf.slice(-Lf)))
-       } catch (bf) {
-         console.warn(`Bloxd wasm: ${If}`, bf)
-       }
+     function Cx(xx) {
+       let {
+         packUse: Ex
+       } = xx;
+       const {
+         t: Hx
+       } = (0, ux.J)(), {
+         webGpuUsable: Kx,
+         inUse: rx,
+         busy: vx,
+         errorKey: Bx,
+         use: ox
+       } = Ex, fx = (0, Wx.d)(), cx = rx && !fx;
+       return (0, nx.jsxs)("div", {
+         className: "ShaderPackUse",
+         children: [(0, nx.jsxs)(px.m, {
+ ... (17 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L489-L491` → after: `L829-L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L829-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/173.js#L829-L838) · [Before (L489-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/173.js#L489-L491)

```diff
-     function df(ff, tf) {
-       return ff.filter((ff => ff !== tf))
-     }
+     function sx() {
+       var xx;
+       const {
+         t: Ex
+       } = (0, ux.J)(), Hx = (0, Tx.useNavigatePreserveSearch)(), {
+         packId: vx
+       } = (0, rx.w)(), {
+         userContext: Bx,
+         isUserContextUpdating: ox
+       } = (0, Sx.c)(), [hx, Zx] = (0, Kx.useState)(null), [jx, Gx] = (0, Kx.useState)(null), [ax, Rx] = (0, Kx.useState)(0), tx = (0, Kx.useRef)(0);
```

#### 32. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L493-L495` → after: `L840-L902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L840-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/173.js#L840-L902) · [Before (L493-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/173.js#L493-L495)

```diff
-     function sf(ff, tf, If) {
-       const bf = Ef(ff);
-       null !== bf && af(ff, [...df(bf, tf), tf], If)
+       function Ax() {
+         var xx;
+         null !== (xx = (0, Tx.getPreviousLocation)()) && void 0 !== xx && xx.startsWith(Qx.db) ? Hx(-1) : Hx(Qx.db)
+       }(0, Yx.e)(Ax), (0, Ix.e)(), (0, Kx.useEffect)((() => {
+         if (ox || void 0 === vx) return;
+         const xx = ++tx.current;
+         Gx(null), dx.d.getShaderPack(Bx, vx).then((Ex => {
+           tx.current === xx && Zx(Ex)
+         })).catch((Ex => {
+           tx.current === xx && (console.error("Failed to get the shader pack", Ex), Zx(null), Gx({
+             error: Ex
+           }))
+         }))
+       }), [vx, Bx, ox, ax]);
+       const bx = () => {
+           Rx((xx => xx + 1))
+ ... (47 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L499-L501` → after: `L906-L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L906-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/173.js#L906-L924) · [Before (L499-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/173.js#L499-L501)

```diff
-       return function(ff, tf) {
-         return Ef(ff)?.includes(nf(tf)) ?? !1
-       }(bf, ff)
+       let {
+         item: Ex,
+         favourites: Hx,
+         packUse: Kx
+       } = xx;
+       const rx = Hx.isFavourite(Ex.packId);
+       return (0, nx.jsxs)("div", {
+         className: "ShaderPackInformationActions",
+         children: [Gx.featureFlags.settings.canUseShaderPacks && (0, nx.jsx)(Cx, {
+           packUse: Kx
+         }), (0, nx.jsx)(px.C, {
+           className: "ShaderPackInformationLike",
+           onClick: () => {
+             Hx.toggle(Ex.packId)
+           },
+           isLiked: !0 === rx,
+ ... (3 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L505` → after: `L928-L1016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L928-L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/173.js#L928-L1016) · [Before (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/173.js#L505)

```diff
-       sf(bf, nf(ff), `${nf(ff)} could not be recorded as downloaded: a later join asks the HTTP cache nothing for it`)
+       let {
+         item: Ex,
+         ownerPreview: Hx,
+         bloxdhubSlug: Kx,
+         actions: rx
+       } = xx;
+       const {
+         t: ox
+       } = (0, ux.J)(), fx = (0, jx.x)(), cx = null === Kx ? null : (0, vx.i)(Kx);
+       return (0, nx.jsxs)("div", {
+         className: "ShaderPackFacts",
+         children: [Ex.description && (0, nx.jsx)("p", {
+           className: "ShaderPackDescription",
+           children: Ex.description
+         }), (0, nx.jsxs)("div", {
+           className: "ShaderPackFeatureList",
+ ... (73 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L509-L519` → after: `L1020-L1045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR1020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L1020-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/173.js#L1020-L1045) · [Before (L509-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/173.js#L509-L519)

```diff
-       const tf = Ef(bf),
-         If = nf(ff);
-       !0 === tf?.includes(If) && af(bf, df(tf, If), `${If} could not be dropped from the record of downloads: a later join asks the HTTP cache for it`)
-     }
- 
-     function Xf(ff, tf) {
-       return tf ? `${nf(ff)}#replace` : nf(ff)
-     }
- 
-     function of(ff, tf) {
-       return Ef(ef)?.includes(Xf(ff, tf)) ?? !1
+       let {
+         label: Ex,
+         time: Hx,
+         now: Kx
+       } = xx;
+       const {
+         t: rx,
+         selectedLanguage: vx
+       } = (0, ux.J)(), Bx = new Date(Hx);
+       let fx = Bx.toLocaleDateString();
+       if (Kx - Hx <= 30 * ox.j) {
+         const xx = (0, ux.r)(vx.code, "shaderPackListing:timeAgo");
+         fx = rx("shaderPackListing:timeAgo", {
+           time: (0, ox.cb)(xx, Hx, Kx)
+         })
+       }
+ ... (10 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L522-L523` → after: `L1057-L1070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR1057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L1057-L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/173.js#L1057-L1070) · [Before (L522-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/173.js#L522-L523)

```diff
-     function Cf(ff, tf) {
-       sf(ef, Xf(ff, tf), `${nf(ff)} could not be recorded as downloaded for the HTTP cache: a later session may download it again`), zf(ff)
+     function ox(xx) {
+       let {
+         item: Ex,
+         className: Hx
+       } = xx;
+       const {
+         t: Kx
+       } = (0, vx.J)();
+       return null === Ex.renderId || Ex.previewsOutdated ? (0, Bx.jsx)("div", {
+         className: rx()("ShaderPackPreviewsNotice", Hx),
+         children: (0, Bx.jsx)("span", {
+           children: Kx(null === Ex.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
+         })
+       }) : null
```

#### 37. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L526` → after: `L1073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR1073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/173.js#L1073) · [Before (L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/173.js#L526)

```diff
-   42e3: (ff, tf, If) => {
+   9e3: (xx, Ex, Hx) => {
```

#### 38. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L528-L531` → after: `L1075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR1075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/173.js#L1075) · [Before (L528-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/173.js#L528-L531)

```diff
-       c: () => mf,
-       b: () => Gf,
-       g: () => hf,
-       h: () => Rf
+       e: () => cx
```

#### 39. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L533-L553` → after: `L1077-L1082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR1077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L1077-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/173.js#L1077-L1082) · [Before (L533-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/173.js#L533-L553)

```diff
-     var bf = If(3097),
-       ef = If(3091),
-       Lf = If(3101),
-       nf = If(42005),
-       Ef = If(42013),
-       af = If(6818);
-     const df = Reflect.apply,
-       sf = "undefined" === typeof Worker ? void 0 : Worker,
-       Df = sf?.prototype.postMessage,
-       zf = sf?.prototype.terminate,
-       uf = "undefined" === typeof EventTarget ? void 0 : EventTarget.prototype.addEventListener,
-       Xf = "undefined" === typeof MessageEvent ? void 0 : Object.getOwnPropertyDescriptor(MessageEvent.prototype, "data")?.get,
-       of = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), "buffer").get,
-       Cf = function() {
-         try {
-           return (0, af.d)(sf, "Worker", !0) && (0, af.d)(Df, "postMessage") && (0, af.d)(zf, "terminate") && (0, af.d)(of, "buffer") && void 0 !== uf && void 0 !== Xf
- ... (5 more removed lines; see GitHub link above)
+     var Kx = Hx(1311),
+       rx = Hx.n(Kx),
+       vx = Hx(8978),
+       Bx = Hx(1391),
+       ox = Hx(8972),
+       fx = Hx(1482);
```

#### 40. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L555-L605` → after: `L1084-L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR1084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L1084-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/173.js#L1084-L1103) · [Before (L555-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/173.js#L555-L605)

```diff
-     function Uf() {
-       return Cf && !wf
-     }
-     class Jf {
-       worker = null;
-       failed = !1;
-       constructor() {
-         if (Uf()) try {
-           this.worker = Tf(), df(uf, this.worker, ["error", () => {
-             this.failed = !0
-           }])
-         } catch {
-           this.stop()
-         }
-       }
-       take() {
- ... (35 more removed lines; see GitHub link above)
+     function cx(xx) {
+       let {
+         selected: Ex,
+         onSelect: Hx,
+         imageUrl: Kx
+       } = xx;
+       const {
+         t: cx
+       } = (0, Bx.J)();
+       return (0, fx.jsx)("div", {
+         className: "ShaderPackViewPicker",
+         children: vx.K.map((xx => {
+           const vx = Kx(xx);
+           return (0, fx.jsxs)("button", {
+             type: "button",
+             "aria-pressed": xx === Ex,
+ ... (4 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L607-L638` → after: `L1105-L1116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L1105-L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/173.js#L1105-L1116) · [Before (L607-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/173.js#L607-L638)

```diff
-             }
-           })), Ef("error", (() => {
-             wf = !0, Lf(new Error("The zstd decoder's worker did not run"))
-           })), Ef("messageerror", (() => {
-             Lf(new Error(`${ff}'s decoder sent a piece that could not be read`))
-           }))
-         })), (0, ef.P)(this.decoded), df(Df, af, [
-           [ff, tf]
-         ])
-       }
-       push(ff) {
-         df(Df, this.worker, [ff, [df(of, ff, [])]])
-       }
-       end() {
-         df(Df, this.worker, [null])
-       }
- ... (16 more removed lines; see GitHub link above)
+             },
+             children: [null !== vx && (0, fx.jsx)("img", {
+               src: vx,
+               alt: "",
+               loading: "lazy",
+               draggable: !1
+             }), (0, fx.jsx)("span", {
+               className: "SmallTextBold",
+               children: cx(ox.tb[xx])
+             })]
+           }, xx)
+         }))
```

#### 42. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L641-L698` → after: `L1119-L1145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR1119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L1119-L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/173.js#L1119-L1145) · [Before (L641-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/173.js#L641-L698)

```diff
-     const Of = Reflect.apply,
-       kf = ArrayBuffer,
-       Kf = "undefined" === typeof Response ? void 0 : Response,
-       lf = "undefined" === typeof ReadableStream ? void 0 : ReadableStream,
-       Bf = function() {
-         let ff;
-         void 0 !== lf && new lf({
-           __proto__: null,
-           start(tf) {
-             const {
-               enqueue: If,
-               close: bf,
-               error: ef
-             } = Object.getPrototypeOf(tf);
-             ff = {
-               enqueue: If,
- ... (42 more removed lines; see GitHub link above)
+   },
+   9095: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       e: () => vx,
+       f: () => Bx
+     });
+     var Kx = Hx(76);
+     const rx = new WeakMap,
+       vx = xx => {
+         var Ex;
+         const Hx = xx.closest("[data-pad-slider]");
+         return Hx && null !== (Ex = rx.get(Hx)) && void 0 !== Ex ? Ex : null
+       },
+       Bx = (xx, Ex) => {
+         const Hx = (0, Kx.useRef)(Ex);
+         Hx.current = Ex, (0, Kx.useEffect)((() => {
+ ... (11 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L744-L785` → after: `L1148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR1148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/173.js#L1148) · [Before (L744-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/173.js#L744-L785)

```diff
-         } catch (Vf) {
-           throw new Error(`Fetching ${ff} failed: ${(0,bf.e)(Vf)}`)
-         }
-         const {
-           ok: df,
-           status: sf,
-           body: Df
-         } = function(ff, tf) {
-           try {
-             const {
-               ok: ff,
-               status: If
-             } = tf;
-             return {
-               ok: ff,
-               status: If,
- ... (26 more removed lines; see GitHub link above)
+         }), [xx])
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/174.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/174.js` (42 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045)

#### 1. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/174.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/174.js#L2)

```diff
- export const ids = [174];
+ export const ids = [174, 182];
```

#### 2. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L4-L31` → after: `L4-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/174.js#L4-L12) · [Before (L4-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/174.js#L4-L31)

```diff
-   37173: (ff, tf, If) => {
-     If.d(tf, {
-       c: () => Ef,
-       d: () => nf
-     });
-     var bf = If(929),
-       ef = If(791),
-       Lf = If(37179);
- 
-     function nf() {
-       var ff, tf, If;
-       return null !== (ff = (0, bf.h)(null !== (tf = null === (If = (0, ef.o)()) || void 0 === If ? void 0 : If.renderer) && void 0 !== tf ? tf : null, (0, ef.k)())) && void 0 !== ff ? ff : "unknown"
-     }
- 
-     function Ef(ff, tf, If, bf, ef) {
-       const nf = null === tf ? "untimed" : `${Math.round(tf)} ms`;
- ... (12 more removed lines; see GitHub link above)
+   9069: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       SHADER_PACK_PRESETS: () => fx,
+       isShaderPackPreset: () => cx,
+       loadShaderPackPreset: () => px,
+       shippedPresetOf: () => Tx,
+       toStoredPreset: () => hx,
+       turnOffFailedPreset: () => Zx,
+       withCurrentPreset: () => Px
```

#### 3. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L33-L38` → after: `L14-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L14-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/174.js#L14-L19) · [Before (L33-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/174.js#L33-L38)

```diff
-     var bf = If(876),
-       ef = If(6368);
- 
-     function Lf(ff) {
-       return nf(ff) === bf.c.gameOrPluginOnPlayerAuthRejected.code
-     }
+     var Kx = Hx(9029),
+       rx = Hx(9076),
+       vx = Hx(5330),
+       Bx = Hx(1185),
+       ox = Hx(5283);
+     const fx = ["low", "high", "ultra"];
```

#### 4. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L41` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/174.js#L22) · [Before (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/174.js#L41)

```diff
-       return "object" === typeof ff && null !== ff ? ff.code : void 0
+       return fx.includes(xx)
```

#### 5. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L46-L51` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/174.js#L26) · [Before (L46-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/174.js#L46-L51)

```diff
-       return "refused" === (null === ff || void 0 === ff ? void 0 : ff.at) && Ef.has(ff.code)
-     }
-     let df = 0;
- 
-     function sf() {
-       return df++, 1 === df ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
+       return cx(xx.preset) ? xx.preset : void 0
```

#### 6. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L53-L56` → after: `L28-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L28-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/174.js#L28-L32) · [Before (L53-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/174.js#L53-L56)

```diff
- 
-     function Df(ff) {
-       var tf;
-       return null !== (tf = Object.keys(ef.b).find((tf => ef.b[tf] === ff))) && void 0 !== tf ? tf : null
+     async function px(xx) {
+       const {
+         PRESET_SOURCES: Ex
+       } = await Hx.e(250).then((() => Hx(37223)));
+       return (0, Kx.g)(Ex[xx])
```

#### 7. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L59-L66` → after: `L35-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L35-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/174.js#L35-L39) · [Before (L59-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/174.js#L59-L66)

```diff
-     function zf(ff) {
-       return "notWhitelisted" === ff ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
-     }
-     const uf = {
-       private: "customLobby:cantJoinPrivate",
-       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
-       banned: "customLobby:cantJoinBanned",
-       adminLocked: "customLobby:cantJoinAdminLocked"
+     function hx(xx, Ex, Hx) {
+       return {
+         ...(0, rx.toStoredShaderPack)(xx, Ex),
+         preset: Hx
+       }
```

#### 8. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L68-L79` → after: `L41-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L41-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/174.js#L41-L44) · [Before (L68-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/174.js#L68-L79)

```diff
-   },
-   39754: (ff, tf, If) => {
-     If.d(tf, {
-       c: () => bf,
-       e: () => ef
-     });
-     const bf = "renderer",
-       ef = "bloxdRenderer"
-   },
-   37179: (ff, tf, If) => {
-     function bf(ff) {
-       return String(ff).replace(/\d/g, (ff => String.fromCharCode(97 + Number(ff))))
+     async function Px(xx, Ex) {
+       if (!cx(xx.preset)) return xx;
+       const Hx = await jx(xx.preset);
+       return null === Hx || Yx(xx, Hx) && !(0, ox.l)(xx.validation) ? xx : await (0, rx.replaceShaderPack)(xx, Hx, Ex) ? Hx : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), xx)
```

#### 9. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L81-L96` → after: `L46-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L46-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/174.js#L46-L63) · [Before (L81-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/174.js#L81-L96)

```diff
-     If.d(tf, {
-       d: () => bf
-     })
-   },
-   39898: (ff, tf, If) => {
-     If.d(tf, {
-       b: () => Lf,
-       d: () => nf
-     });
-     var bf = If(39887);
-     const ef = ["boot", "core_ready", "joined"];
-     class Lf {
-       constructor(ff, tf) {
-         let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
-         this.gap = ff, this.frames = tf, this.onOver = If, this.startMs = null, this.step = "boot", this.stepAtMs = 0, this.visibleFromMs = null, this.visibleMs = 0, this.stepVisibleMs = 0, this.hides = 0, this.frameId = null, this.over = !1, this.onFrame = () => {
-           this.frameId = null, this.open && null !== this.visibleFromMs && (this.gap.animationFrame(), this.frameId = this.frames.request(this.onFrame))
+     async function Zx(xx) {
+       var Ex, Hx;
+       if (!cx(xx.preset)) return;
+       const Kx = null !== (0, ox.f)(xx),
+         fx = Kx ? await jx(xx.preset) : null,
+         Tx = await (0, vx.g)(!0);
+       if ((null === Tx || void 0 === Tx ? void 0 : Tx.preset) !== xx.preset) return;
+       if (!Kx && (!0 !== (null === (Ex = Tx.validation) || void 0 === Ex ? void 0 : Ex.ok) || !Yx(Tx, xx))) return;
+       const px = null !== fx && void 0 !== fx ? fx : Tx,
+         hx = {
+           clientBuild: (0, Bx.e)()
+         };
+       await (0, rx.replaceShaderPack)(Tx, {
+         ...px,
+         validation: {
+           ...null !== (Hx = Tx.validation) && void 0 !== Hx ? Hx : ox.b,
+ ... (2 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L98-L148` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/174.js#L65) · [Before (L98-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/174.js#L98-L148)

```diff
-       }
-       get open() {
-         return null !== this.startMs && !this.over
-       }
-       start(ff, tf) {
-         let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "boot";
-         return null === this.startMs && !this.over && (this.startMs = ff, this.step = If, this.stepAtMs = ff, tf || this.show(ff), !0)
-       }
-       reach(ff, tf) {
-         !this.open || ef.indexOf(ff) <= ef.indexOf(this.step) || (this.step = ff, this.stepAtMs = tf, this.stepVisibleMs = 0, null !== this.visibleFromMs && (this.visibleMs += Math.max(tf - this.visibleFromMs, 0), this.visibleFromMs = tf, this.gap.restart(tf)))
-       }
-       pageShown(ff) {
-         this.open && null === this.visibleFromMs && this.show(ff)
-       }
-       done() {
-         this.over || (this.over = !0, this.stopFrames(), this.gap.stop(), this.onOver())
- ... (35 more removed lines; see GitHub link above)
+       }, null)
```

#### 11. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L150-L182` → after: `L67-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L67-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/174.js#L67-L71) · [Before (L150-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/174.js#L150-L182)

```diff
- 
-     function nf(ff, tf) {
-       const If = [
-         ["", `boot unshown, ${ff.step}, ended ${ff.end}`], ...tf.matchmaking ? [
-           [", ", "matchmaking"]
-         ] : [], ...tf.pack ? [
-           [", ", "pack"]
-         ] : [], ..."none" === tf.videoAd ? [] : [
-           [", ", `ad:${tf.videoAd}`]
-         ],
-         [", ", `step visible ${(0,bf.k)(ff.stepVisibleMs)}`],
-         [", ", `visible ${(0,bf.k)(ff.visibleMs)}`], ...ff.page.split(" ").filter((ff => "" !== ff)).map(((ff, tf) => [0 === tf ? ", " : " ", ff])), [", ", `waited ${(0,bf.k)(ff.waitedMs)}`], ...ff.hides > 0 ? [
-           [", ", "hid"]
-         ] : []
-       ];
-       return (0, bf.i)(If)
- ... (17 more removed lines; see GitHub link above)
+     async function jx(xx) {
+       try {
+         return hx(await px(xx), null, xx)
+       } catch (Ex) {
+         return console.error(`Failed to load shader pack preset ${xx}`, Ex), null
```

#### 12. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L188-L216` → after: `L76-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L76-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/174.js#L76-L77) · [Before (L188-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/174.js#L188-L216)

```diff
-       const If = df(ff);
-       return null !== If.name && "" === bf.c[If.name].text && null !== tf ? tf : If.reason
-     }
-     const af = "You were removed from the game.";
- 
-     function df(ff) {
-       var tf;
-       let If = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-       const Lf = null !== (tf = Object.keys(bf.c).find((tf => bf.c[tf].code === ff))) && void 0 !== tf ? tf : null;
-       if (null === Lf) return {
-         code: ff,
-         name: Lf,
-         reason: null !== If && void 0 !== If ? If : `${nf}\nCode: ${ff}`,
-         canReconnect: !1,
-         automaticallyReconnect: !1,
-         requiresRefresh: !1
- ... (13 more removed lines; see GitHub link above)
+       const Hx = Object.keys(xx.files);
+       return JSON.stringify(xx.manifest) === JSON.stringify(Ex.manifest) && Hx.length === Object.keys(Ex.files).length && Hx.every((Hx => Object.hasOwn(Ex.files, Hx) && xx.files[Hx] === Ex.files[Hx]))
```

#### 13. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L219` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/174.js#L80) · [Before (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/174.js#L219)

```diff
-   39865: (ff, tf, If) => {
+   9029: (xx, Ex, Hx) => {
```

#### 14. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L222-L226` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/174.js#L83) · [Before (L222-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/174.js#L222-L226)

```diff
-       f: () => sf,
-       h: () => nf,
-       k: () => ef,
-       m: () => Ef,
-       o: () => df
+       g: () => Tx
```

#### 15. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L228-L230` → after: `L85-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L85-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/174.js#L85-L102) · [Before (L228-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/174.js#L228-L230)

```diff
-     class bf extends Error {
-       constructor() {
-         super(...arguments), this.name = "CoreCorruption"
+     var Kx = Hx(5315),
+       rx = Hx(5312),
+       vx = Hx(5625);
+     const Bx = 33554432,
+       ox = 1024,
+       fx = 65536;
+     async function cx(xx) {
+       const Ex = (0, vx.j)(xx);
+       if (Ex) {
+         if (Ex.size > Bx) throw new vx.c("shaderPack:loadZipTooBig", {
+           megabytes: String(Bx / 1048576)
+         });
+         return async function(xx) {
+           return px((0, vx.e)(xx, ox).map((Ex => ({
+             path: Ex.path,
+             read: Hx => (0, vx.h)(xx, Ex, Hx)
+ ... (2 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L233-L235` → after: `L111-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L111-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/174.js#L111-L118) · [Before (L233-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/174.js#L233-L235)

```diff
- 
-     function ef(ff) {
-       return ff instanceof RangeError && /call stack/i.test(ff.message) || ff instanceof Error && "InternalError" === ff.name && /recursion/i.test(ff.message)
+     async function Tx(xx) {
+       return px(Object.keys(xx).map((Ex => {
+         const Hx = (new TextEncoder).encode(xx[Ex]);
+         return {
+           path: Ex,
+           read: async xx => Hx.byteLength > xx ? null : Hx
+         }
+       })))
```

#### 17. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L237-L241` → after: `L120-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L120-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/174.js#L120-L201) · [Before (L237-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/174.js#L237-L241)

```diff
-     const Lf = /wasm:\/\/|wasm-function\[|\[wasm code\]/;
- 
-     function nf(ff) {
-       var tf;
-       return ff instanceof WebAssembly.RuntimeError || ff instanceof bf || ef(ff) && Lf.test(null !== (tf = ff.stack) && void 0 !== tf ? tf : "")
+     async function px(xx) {
+       const Ex = function(xx) {
+           const Ex = xx.length > 0 ? xx[0].path.indexOf("/") : -1;
+           if (-1 === Ex) return xx;
+           const Hx = xx[0].path.slice(0, Ex + 1);
+           if (!xx.every((xx => xx.path.startsWith(Hx)))) return xx;
+           return xx.map((xx => ({
+             ...xx,
+             path: xx.path.slice(Hx.length)
+           })))
+         }(xx.filter((xx => !(0, vx.d)(xx.path)))),
+         Hx = Ex.filter((xx => "pack.json" === xx.path.toLowerCase()));
+       if (0 === Hx.length) throw new vx.c("shaderPack:loadNoManifest");
+       if (Hx.length > 1) throw new vx.c("shaderPack:loadDuplicateManifest");
+       const Bx = Hx[0],
+         ox = await Bx.read(fx);
+ ... (66 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L346-L347` → after: `L206-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L206-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/174.js#L206-L208) · [Before (L346-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/174.js#L346-L347)

```diff
-         var If, bf;
-         null === (If = ff.getContext("webgl")) || void 0 === If || null === (bf = If.getExtension("WEBGL_lose_context")) || void 0 === bf || bf.loseContext()
+         return new TextDecoder("utf-8", {
+           fatal: !0
+         }).decode(xx)
```

#### 19. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L349-L358` → after: `L210-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L210-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/174.js#L210-L213) · [Before (L349-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/174.js#L349-L358)

```diff
-         return String(ef)
-       }
-       return tf
-     }
- 
-     function Nf(ff) {
-       let tf;
-       try {
-         tf = ff.getContext("webgl", {
-           powerPreference: Of.c
+         throw new vx.c("shaderPack:loadNotUtf8", {
+           path: Ex
+         }, {
+           cause: Hx
```

#### 20. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L437-L542` → after: `L252-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L252-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/174.js#L252-L257) · [Before (L437-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/174.js#L437-L542)

```diff
-         gpu: null !== (ff = navigator.gpu) && void 0 !== ff ? ff : null,
-         webgl2: jf.g,
-         webgl1: () => function(ff) {
-           let tf, If = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lf.e;
-           try {
-             tf = ff.getContext("webgl")
-           } catch {
-             tf = null
-           }
-           if (null === tf) return [yf];
-           const bf = [];
-           try {
-             for (const ef of If.extensions) null === tf.getExtension(ef) && bf.push(ef);
-             for (const [ef, Lf] of Object.entries(If.limits)) {
-               const ff = tf[ef],
-                 If = "number" === typeof ff ? tf.getParameter(ff) : null;
- ... (90 more removed lines; see GitHub link above)
+         manifest: xx.manifest,
+         files: (0, Kx.C)(xx.files),
+         validation: Ex,
+         ...Hx && {
+           listing: Hx
+         }
```

#### 21. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L547` → after: `L262-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L262-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/174.js#L262-L265) · [Before (L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/174.js#L547)

```diff
-       return "lite" === ff ? "webgpu" : "webgl2" === ff || "babylon" === ff ? "webgl" : null
+       return Object.keys(xx.files).map((Ex => ({
+         path: Ex,
+         source: xx.files[Ex]
+       })))
```

#### 22. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L551-L624` → after: `L270-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L270-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/174.js#L270-L271) · [Before (L551-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/174.js#L551-L624)

```diff
-       return "none" === ff || "compatibility_mode" === ff
-     }
-     async function st() {
-       let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Lt();
-       const tf = await async function(ff) {
-         var tf;
-         const If = ut(ff),
-           {
-             source: bf
-           } = If,
-           ef = !If.asked,
-           nf = "gpu" in If && If.heldBack,
-           Ef = function(ff) {
-             let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-             return nf && !ct(ff) ? {
-               reason: "webgl_holdback",
- ... (58 more removed lines; see GitHub link above)
+       const Ex = jx.then(xx);
+       return jx = Ex.catch((() => {})), Ex
```

#### 23. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L627-L633` → after: `L274-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L274-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/174.js#L274-L278) · [Before (L627-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/174.js#L627-L633)

```diff
-     function Dt(ff, tf, If) {
-       let {
-         intelGen9: bf,
-         webGlArm: ef,
-         webGlDefaultFamily: Lf
-       } = tf;
-       return "default" !== ff ? null : bf && If.intelGen9OnWebGl() ? "intel_gen9" : null !== ef && If.gpuClassOnWebGl(ef) ? "gpu_class_webgl" : Lf ? "gpu_wasm_arm" : null
+     function Sx(xx, Ex) {
+       return Yx((async () => {
+         const Hx = await Ax(xx, Ex);
+         return Hx && void 0 === xx.preset && await vx.h.removeItem(px), Hx
+       }))
```

#### 24. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L637-L640` → after: `L282-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L282-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/174.js#L282-L285) · [Before (L637-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/174.js#L637-L640)

```diff
-       let {
-         source: If
-       } = tf;
-       return "pack" === If || "claim" === If ? void 0 : (0, Vf.j)(If, ff.defaultCompatibility)
+       return Yx((async () => {
+         const Hx = await (0, cx.g)(!0);
+         return !(null !== Hx && void 0 === Hx.preset && !await vx.h.setItem(px, Hx)) && (null === xx ? (await bx(), !0) : Ax(xx, Ex))
+       }))
```

#### 25. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L644-L702` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/174.js#L289) · [Before (L644-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/174.js#L644-L702)

```diff
-       const tf = ff.override(),
-         If = ff.webGpuSetting(),
-         bf = null === tf && !0 !== If && ff.yD(),
-         ef = null !== tf || null !== If || bf ? null : ff.claimed(),
-         Lf = null !== tf ? "override" : !0 === If ? "setting" : bf ? "pack" : !1 === If ? "setting" : null !== ef ? "claim" : "default",
-         nf = function(ff) {
-           return "override" === ff || "setting" === ff
-         }(Lf);
-       if ("webgl" === tf || "webgl1" === tf || "webgl" === ef || "setting" === Lf && !1 === If) return {
-         source: Lf,
-         asked: nf,
-         refused: "not_requested"
-       };
-       if (!ff.gpu) return {
-         source: Lf,
-         asked: nf,
- ... (43 more removed lines; see GitHub link above)
+       return Yx((async () => {
```

#### 26. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L704-L710` → after: `L291-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L291-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/174.js#L291-L293) · [Before (L704-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/174.js#L704-L710)

```diff
-         const ff = await (0, Bf.j)(If.requestAdapter({
-           powerPreference: "low-power"
-         }).then((async ff => (null !== ff && await (0, kf.f)(ff), ff))), Nt, `the low-power requestAdapter didn't settle in ${Nt/1e3} s`);
-         return (0, wf.o)(null !== (Lf = null === ff || void 0 === ff ? void 0 : ff.info) && void 0 !== Lf ? Lf : {}, bf)
-       } catch (nf) {
-         return nf instanceof Bf.e
-       }
+         const Hx = null !== (Ex = await vx.h.getItem(px)) && void 0 !== Ex ? Ex : null;
+         return null !== Hx && await Ax(Hx, xx) ? (await vx.h.removeItem(px), Hx) : null
+       }))
```

#### 27. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L712-L717` → after: `L295-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L295-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/174.js#L295-L297) · [Before (L712-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/174.js#L712-L717)

```diff
- 
-     function wt(ff, tf, If) {
-       let bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, zf.pageOperatingSystem)();
-       if ("webgpu" !== ff.backend) return !1;
-       const ef = Qt(ff, tf, "terrainFetch", "texture", "storage");
-       return null !== ef ? ef : null !== ff.adapter && ((0, wf.k)(ff.adapter, If) || (0, wf.g)(ff.adapter, bf))
+     async function ux() {
+       var xx;
+       return null !== (xx = await vx.h.getItem(px)) && void 0 !== xx ? xx : null
```

#### 28. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L720-L723` → after: `L300-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L300-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/174.js#L300-L303) · [Before (L720-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/174.js#L720-L723)

```diff
-     function Ut(ff, tf) {
-       if ("webgpu" !== ff.backend) return !1;
-       const If = Qt(ff, tf, "skyOrder", "early", "last");
-       return null !== If ? If : null !== ff.adapter && (0, Lf.e)(ff.adapter.vendor, ff.adapter.architecture) === Zf
+     function ax() {
+       return Yx((async () => {
+         await vx.h.removeItem(px)
+       }))
```

#### 29. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L727-L729` → after: `L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/174.js#L307) · [Before (L727-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/174.js#L727-L729)

```diff
-       if ("webgpu" !== ff.backend) return !1;
-       const If = Qt(ff, tf, "uploadCopies", "off", "on");
-       return null !== If ? If : null !== ff.adapter && "powervr_rogue" === (0, Lf.e)(ff.adapter.vendor, ff.adapter.architecture)
+       return Yx((async () => null === await (0, cx.g)(!0) && Ax(xx, Ex)))
```

#### 30. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L733-L735` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/174.js#L311) · [Before (L733-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/174.js#L733-L735)

```diff
-       if ("webgpu" !== ff.backend) return !1;
-       const bf = Qt(ff, tf, "sceneDepth", "off", "on");
-       return null !== bf ? bf : null !== ff.adapter && (0, wf.l)(ff.adapter, If)
+       return Yx((async () => JSON.stringify(await (0, cx.g)()) === JSON.stringify(xx) && (null === Ex ? (await bx(), !0) : Ax(Ex, Hx))))
```

#### 31. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L737-L739` → after: `L313-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L313-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/174.js#L313-L315) · [Before (L737-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/174.js#L737-L739)

```diff
- 
-     function Tt(ff, tf) {
-       return "webgl" === ff.backend ? Qt(ff, tf, "instancedTerrain", "1", "0") : null
+     async function Ax(xx, Ex) {
+       const Hx = await vx.h.setItem(cx.e, xx);
+       return Hx && Ix(xx, Ex), Hx
```

#### 32. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L741-L743` → after: `L317-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L317-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/174.js#L317-L318) · [Before (L741-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/174.js#L741-L743)

```diff
- 
-     function Ot(ff, tf) {
-       return "webgl" === ff.backend ? Qt(ff, tf, "lifeformFold", "1", "0") : null
+     async function bx() {
+       await vx.h.removeItem(cx.e), (0, ox.g)(null)
```

#### 33. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L746-L752` → after: `L321-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L321-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/174.js#L321-L322) · [Before (L746-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/174.js#L746-L752)

```diff
-     function kt(ff, tf) {
-       if ("webgl" === ff.backend) {
-         const If = !0 === Qt(ff, tf, "glFenceTrim", "on", "off"),
-           bf = !0 === Qt(ff, tf, "constantArrays", "on", "off");
-         return (If ? Sf.g : 0) | (bf ? Sf.d : 0)
-       }
-       return "webgpu" === ff.backend && !0 === Qt(ff, tf, "gpuWorkDoneTrim", "on", "off") ? Sf.k : 0
+     function Qx() {
+       return Yx(bx)
```

#### 34. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L755-L761` → after: `L325-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L325-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/174.js#L325-L329) · [Before (L755-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/174.js#L755-L761)

```diff
-     function Kt(ff, tf) {
-       let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, zf.pageOperatingSystem)();
-       if ("webgl" !== ff.backend) return 0;
-       const bf = Qt(ff, tf, "vaoPool", "1", "0");
-       if (!(null !== bf && void 0 !== bf ? bf : "ios" === If)) return 0;
-       const ef = !0 === Qt(ff, tf, "vaoPoolSize", "256", "64");
-       return Sf.o | (ef ? Sf.l : 0)
+     function nx(xx) {
+       return Yx((async () => {
+         const Ex = await (0, cx.g)(!0);
+         return !(null === Ex || !xx(Ex)) && (await bx(), !0)
+       }))
```

#### 35. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L765-L776` → after: `L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/174.js#L333) · [Before (L765-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/174.js#L765-L776)

```diff
-       return "webgpu" !== ff.backend || tf && (null === ff.adapter || !(0, Cf.F)(ff.adapter))
-     }
- 
-     function Bt(ff, tf, If, bf) {
-       const ef = new URLSearchParams(tf).get(If),
-         Lf = null !== ef && void 0 !== ef ? ef : null === ff ? null : (0, af.e)(If);
-       return null !== Lf && bf(Lf) ? (Xt ||= null === ef && "webgpu" === (null === ff || void 0 === ff ? void 0 : ff.backend), Lf) : null
-     }
- 
-     function Qt(ff, tf, If, bf, ef) {
-       const Lf = Bt(ff, tf, If, (ff => ff === bf || ff === ef));
-       return null === Lf ? null : Lf === bf
+       return "active" === Dx(xx, Ex).kind
```

#### 36. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L779-L780` → after: `L336-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L336-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/174.js#L336-L366) · [Before (L779-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/174.js#L779-L780)

```diff
-     function Yt(ff) {
-       return null !== ff && "missing" in ff
+     function Dx(xx, Ex) {
+       var Hx;
+       if (null === xx) return {
+         kind: "none",
+         reason: "nothingStored"
+       };
+       if ((0, Bx.e)(xx)) return {
+         kind: "active"
+       };
+       if (Fx(xx)) return {
+         kind: "none",
+         reason: "otherApiVersion"
+       };
+       if (!1 === (null === (Hx = xx.validation) || void 0 === Hx ? void 0 : Hx.ok) && (xx.validation.failedInGame || !xx.validation.fromRecheck)) return {
+         kind: "none",
+         reason: "failedWhenLoaded"
+ ... (15 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L784` → after: `L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/174.js#L370) · [Before (L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/174.js#L784)

```diff
-       return 1 === ff.missing.length && ff.missing[0] === yf
+       return !(0, rx.f)(xx.manifest.apiVersion)
```

#### 38. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L788-L804` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/174.js#L374) · [Before (L788-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/174.js#L788-L804)

```diff
-       let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !Rt(),
-         If = arguments.length > 2 ? arguments[2] : void 0;
-       return tf ? function(ff) {
-         let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nf.c,
-           If = arguments.length > 2 ? arguments[2] : void 0;
-         try {
-           const bf = "start_failed" === ff || "pipeline_failed" === ff,
-             ef = (0, Rf.h)(ff, If),
-             Lf = tf.turnOffWebGpuAfterDeviceLoss(bf ? "visible" : (0, Cf.m)((0, Xf.k)()), bf, ef);
-           return Xt && (0, af.q)("webgpuLoss"), tf.isWebGpuOffAfterLoss() && "webgpu" === dt(of.l.getItem(sf.e)) && of.l.removeItem(sf.e), (0, Ef.n)("webgpuloss") && (0, df.e)((tf => {
-             var If;
-             tf.noteWebGpuLoss("wasm", Lf ? ff : `${ff}, which storage didn't keep`, null !== (If = ef.message) && void 0 !== If ? If : null)
-           })), Lf
-         } catch {
-           return !1
-         }
- ... (1 more removed lines; see GitHub link above)
+       return hx ??= xx.Rk((0, Tx.shaderPackTextures)()), hx
```

#### 39. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L809-L823` → after: `L378-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L378-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/174.js#L378-L379) · [Before (L809-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/174.js#L809-L823)

```diff
-       const If = Bt("webgpu" === (null === tf || void 0 === tf ? void 0 : tf.backend) ? tf : null, ff, Vt, (ff => /^\d{1,9}$/.test(ff)));
-       return null === If ? void 0 : Number(If)
-     }
- 
-     function Rt() {
-       let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
-       try {
-         return "webgpu" === dt(new URLSearchParams(ff).get(sf.c))
-       } catch {
-         return !1
-       }
-     }
- 
-     function Pt(ff) {
-       return !!yt(ff) || ff instanceof Error && !(ff instanceof WebAssembly.RuntimeError) && ff.message.startsWith(`${Kf.p.RenderSurfaceUnusable}:`)
+       var Hx;
+       return (null === (Hx = xx.validation) || void 0 === Hx ? void 0 : Hx.headerVersion) !== Xx(Ex)
```

#### 40. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L827-L831` → after: `L383-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L383-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/174.js#L383-L386) · [Before (L827-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/174.js#L827-L831)

```diff
-       const {
-         name: tf,
-         message: If
-       } = null !== ff && void 0 !== ff ? ff : {};
-       return "InvalidStateError" === tf && "string" === typeof If && If.startsWith("GPUDevice.")
+       return Yx((async () => {
+         const Ex = await (0, cx.g)(!0);
+         (null !== xx || null !== Ex && null !== (0, Bx.f)(Ex)) && Ix(Ex, xx)
+       }))
```

#### 41. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L834-L5089` → after: `L389-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L389-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/174.js#L389-L392) · [Before (L834-L5089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/174.js#L834-L5089)

```diff
-     function mt(ff) {
-       const tf = ff;
-       return "function" === typeof tf.Xp && "function" === typeof tf.Qp ? tf : null
-     }
- 
-     function ht(ff) {
-       return "function" === typeof ff.dz ? ff : null
-     }
-     const vt = "openRenderer";
-     const Nt = 5e3,
-       Gt = 15e3;
-     async function Zt(ff, tf, If, bf, ef, Lf) {
-       const nf = () => (0, Bf.j)(function(ff, tf, If, bf, ef, Lf) {
-           const nf = (0, Qf.h)(ff, tf, (() => ff.dz(If, bf, ef, Lf.indirectHangs, Lf.storagePullBreaks, Lf.splitPassBreaks, Lf.earlySky, Lf.instancedTerrain, Lf.cellLight, Lf.framesAhead, Lf.webGpuRestores, Lf.bufferCopiesCrash, Lf.khrWarmLinks, Lf.heldFrames, Lf.lifeformFold, Lf … [truncated]
-             {
-               firstVertex: Ef
- ... (4240 more removed lines; see GitHub link above)
+     function Vx() {
+       return Yx((async () => {
+         (0, ox.g)(null)
+       }))
```

#### 42. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L5093-L5116` → after: `L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/174.js#L396) · [Before (L5093-L5116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/174.js#L5093-L5116)

```diff
-       return "unreachable" === ff && tf > 0
-     }
- 
-     function nf(ff, tf, If) {
-       const bf = function(ff) {
-         return ff instanceof WebAssembly.RuntimeError ? /unreachable/i.test(ff.message) ? "unreachable" : /out of bounds/i.test(ff.message) ? "out_of_bounds" : "runtime_error" : (ff instanceof RangeError || ff instanceof Error && "InternalError" === ff.name) && /call stack|recurs … [truncated]
-       }(ff);
-       if ("unreachable" !== bf) return {
-         kind: bf,
-         panic: null,
-         refusedBytes: 0
-       };
-       const ef = tf(),
-         Lf = If();
-       return {
-         kind: bf,
- ... (8 more removed lines; see GitHub link above)
+       null !== xx && wx(xx, Ex) && !(0, fx.shaderPackPresetTestStopsForcing)(xx) ? (0, ox.g)(null !== (0, Bx.f)(xx) ? "builtIn" : "active") : (0, ox.g)(null)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/175.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/175.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9)

#### 1. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L4` → after: `L4-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L4-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/175.js#L4-L612) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/175.js#L4)

```diff
-   8767: (ff, tf, If) => {
+   9037: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       loadPageShaderPackCompiler: () => ZE
+     });
+     var Kx = {};
+     Hx.r(Kx), Hx.d(Kx, {
+       pN: () => rx,
+       Zk: () => vx,
+       default: () => Lx,
+       hN: () => Bx,
+       lN: () => ox,
+       initSync: () => mx,
+       HE: () => fx,
+       Yk: () => cx,
+       yN: () => Tx,
+       JN: () => px,
+ ... (593 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L6` → after: `L614-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L614-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/175.js#L614-L649) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/175.js#L6)

```diff
-       b: () => Qf,
+       b: () => Bx
+     });
+     var Kx = Hx(3148);
+     const rx = {
+       bloxd_wasm: () => "d5510041a48281a46df011292188a65a9b590e28e63f87de7b6b6f96e9565500",
+       bloxd_wasm_client: () => "fac9f9890e3419944485994f0821fb87d764c70334d2a936d92ab5afd0ef0210",
+       bloxd_wasm_workers: () => "9671855d883b8b50171732c7639f1cdb51bde92abbc67f920dd79f5f55f0fa4f",
+       bloxd_wasm_models: () => "459a0e622d21277cae11c2eeb0c78b2e6281842adb1f47966ba12b22bba472d9",
+       bloxd_wasm_webgpu: () => "361e8edd310721edeefebcdb6a42de88bd74c53745af66eb38a93e4874b16a9f",
+       bloxd_wasm_webgl: () => "11a6b556e93ae57e204068f47f28edc6fea5efc73bc013698d63610334aade11",
+       bloxd_wasm_webgl1: () => "5b1c71d2395485582ffa8ee9fbbd0194a5b97e09e1ff64623d0f404db1dc9916",
+       bloxd_wasm_replay: () => "83f9905c9f19e878599908fe5dc21545ec1bd26e22957df1f80a21e5d3c0a431",
+       bloxd_wasm_recorder: () => "d64e5a78f9b2c81b57ada475d3e7c9b7ebbafc9e7031265b7ec0504e1f37ebfe",
+       bloxd_wasm_anim: () => "cdc5cd89112831feb345af2ac1036772afda83fef0c2a512a84a7f466bd4942e",
+       bloxd_wasm_textures: () => "ca6b12ba1b3f1edeba9623081bad8bf127e934187b14c1df5092e84ff6d7ae60",
+       bloxd_wasm_shader_pack: () => "5d13031b094f4cbfdb801b28c69db37565d439a5787b23fb871668197095f040"
+ ... (20 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L8-L9` → after: `L651-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L651-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/175.js#L651-L652) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/175.js#L8-L9)

```diff
-       g: () => Kf,
-       k: () => kf
+       h: () => Ax,
+       j: () => tx
```

#### 4. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L11` → after: `L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/175.js#L654) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/175.js#L11)

```diff
-     var bf = If(8776);
+     var Kx = Hx(5298);
```

#### 5. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L23` → after: `L666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/175.js#L666) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/175.js#L23)

```diff
-       of = 512,
+       jx = 512,
```

#### 6. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L28` → after: `L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/175.js#L671) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/175.js#L28)

```diff
-       rf = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", bf.k, bf.i];
+       ux = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", Kx.l, Kx.j];
```

#### 7. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L33` → after: `L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/175.js#L676) · [Before (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/175.js#L33)

```diff
-       if (tf <= 0) throw new Error(`"${ff}" is not a shader pack hook function`);
+       if (Ex <= 0) throw new Error(`"${xx}" is not a shader pack hook function`);
```

#### 8. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L40` → after: `L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/175.js#L683) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/175.js#L40)

```diff
-       if (void 0 === tf) throw new Error(`${ff} is not a shader pack hook function id`);
+       if (void 0 === Ex) throw new Error(`${xx} is not a shader pack hook function id`);
```

#### 9. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L45` → after: `L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/175.js#L688) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/175.js#L45)

```diff
-       const tf = bf.c.length;
+       const Ex = Kx.e.length;
```

#### 10. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L48-L53` → after: `L691-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L691-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/175.js#L691-L696) · [Before (L48-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/175.js#L48-L53)

```diff
-         program: bf.c[ff % tf]
-       }
-     }
- 
-     function Kf(ff) {
-       return Number(ff.strict) * bf.c.length + bf.c.indexOf(ff.program)
+         program: Kx.e[xx % Ex]
+       }
+     }
+ 
+     function Ax(xx) {
+       return Number(xx.strict) * Kx.e.length + Kx.e.indexOf(xx.program)
```

#### 11. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L62-L64` → after: `L705-L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L705-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/175.js#L705-L707) · [Before (L62-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/175.js#L62-L64)

```diff
-       if (ff === bf.k) return Xf;
-       if (ff === bf.i) return of;
-       throw new Error(`"${ff}" is not what bloxdSky calls`)
+       if (xx === Kx.l) return Zx;
+       if (xx === Kx.j) return jx;
+       throw new Error(`"${xx}" is not what bloxdSky calls`)
```

#### 12. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L77` → after: `L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/175.js#L720) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/175.js#L77)

```diff
-         tf.variantFlags[ff] = (If.sceneDepth ? nf : 0) | (If.movesVertices ? Ef : 0) | (If.sunShadow ? af : 0) | (If.airShadow ? df : 0) | (If.discards ? sf : 0) | bf("localPosition", Df) | bf("enchantSpeed", zf) | bf("enchantTier", uf) | Bf(If.sky) | (If.noise ? Cf : 0) | (If.st … [truncated]
+         Ex.variantFlags[xx] = (Hx.sceneDepth ? Bx : 0) | (Hx.movesVertices ? ox : 0) | (Hx.sunShadow ? fx : 0) | (Hx.airShadow ? cx : 0) | (Hx.discards ? Tx : 0) | Kx("localPosition", px) | Kx("enchantSpeed", hx) | Kx("enchantTier", Px) | Qx(Hx.sky) | (Hx.noise ? Yx : 0) | (Hx.st … [truncated]
```

#### 13. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L109` → after: `L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/175.js#L752) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/175.js#L109)

```diff
-           sky: 0 !== (ff & Xf) ? bf.k : 0 !== (ff & of) ? bf.i : null,
+           sky: 0 !== (xx & Zx) ? Kx.l : 0 !== (xx & jx) ? Kx.j : null,
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/176.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/176.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c)

#### 1. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/176.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/176.js#L2)

```diff
- export const ids = [176];
+ export const ids = [176, 254];
```

#### 2. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/176.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/176.js#L4)

```diff
-   8794: (ff, tf, If) => {
+   37249: (xx, Ex, Hx) => {
```

#### 3. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L6-L22` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/176.js#L6-L10) · [Before (L6-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/176.js#L6-L22)

```diff
-       forgetOwnShaderPack: () => rf,
-       forgetShaderPackActiveHint: () => jf,
-       isOtherApiVersion: () => Yf,
-       isShaderPackActive: () => Bf,
-       loadOwnShaderPack: () => Jf,
-       pageShaderPackValidationVersion: () => Af,
-       reconcileStoredShaderPackHint: () => Vf,
-       removeShaderPack: () => lf,
-       replaceShaderPack: () => Of,
-       restoreOwnShaderPack: () => Uf,
-       saveShaderPack: () => Cf,
-       saveShaderPackIfNone: () => Tf,
-       shaderPackNeedsCheck: () => Sf,
-       storedPackOutcome: () => Qf,
-       storedShaderPackFiles: () => uf,
-       switchShaderPack: () => wf,
- ... (1 more removed lines; see GitHub link above)
+       CAPPED_COUNTS_VISIT_CAP: () => vx,
+       reportCappedWasmFailure: () => fx,
+       reportUncappedWasmFailure: () => ox,
+       reportWasmCrash: () => rx,
+       reportWasmFailure: () => Bx
```

#### 4. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L24-L31` → after: `L12-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L12-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/176.js#L12-L51) · [Before (L24-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/176.js#L24-L31)

```diff
-     var bf = If(5184),
-       ef = If(5179),
-       Lf = If(36),
-       nf = If(1056),
-       Ef = If(5201),
-       af = If(5194),
-       df = If(5205);
-     const sf = "shaderPackOwn";
+     var Kx = Hx(2225);
+ 
+     function rx(xx) {
+       (0, Kx.reportClientError)("wasm_load", xx.message, xx.code)
+     }
+     const vx = Kx.MAX_ERRORS_PER_VISIT - 4;
+ 
+     function Bx(xx, Ex, Hx, rx) {
+       (0, Kx.reportClientError)(xx, Ex, Hx, !1, Kx.MAX_ERRORS_PER_VISIT, {
+         context: rx
+       })
+     }
+ 
+     function ox(xx, Ex, Hx, rx) {
+       (0, Kx.reportClientError)(xx, Ex, Hx, !1, 1 / 0, {
+         context: rx
+ ... (24 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L34` → after: `L54-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L54-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/176.js#L54-L378) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/176.js#L34)

```diff
-     function zf(ff, tf, If) {
+     function hx() {
+       return px ??= (async () => (0, cx.d)((() => (0, fx.E)(new URL(new URL(new Hx.U(Hx(39754)).href, globalThis.location?.href).href), (0, Tx.b)("bloxd_wasm_textures", "optional")))))().catch((xx => {
+         throw function(xx, Ex) {
+           return new Error(`${xx}: ${Ex instanceof Error?`${Ex.name}: ${Ex.message}`:String(Ex)}`, {
+             cause: Ex
+           })
+         }((0, fx.I)(xx), xx)
+       })), px
+     }
+     var Px = Hx(3139),
+       Zx = (Hx(37249), Hx(5680), Hx(5675));
+     Hx(2225), Hx(39739), Hx(39744);
+     Hx(971);
+ 
+     function jx() {
+       return "undefined" === typeof WebAssembly
+ ... (309 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L36-L55` → after: `L380-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L380-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/176.js#L380-L454) · [Before (L36-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/176.js#L36-L55)

```diff
-         manifest: ff.manifest,
-         files: (0, bf.z)(ff.files),
-         validation: tf,
-         ...If && {
-           listing: If
-         }
-       }
-     }
- 
-     function uf(ff) {
-       return Object.keys(ff.files).map((tf => ({
-         path: tf,
-         source: ff.files[tf]
-       })))
-     }
-     let Xf = Promise.resolve();
- ... (4 more removed lines; see GitHub link above)
+         arrayBufferDetached: (0, Kx.Y)(null === (Ex = (0, Kx.Q)(Hx, "detached")) || void 0 === Ex ? void 0 : Ex.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
+       }
+     }
+     const fx = 500;
+ 
+     function cx(xx) {
+       let Ex = "[object Object]";
+       try {
+         Ex = String(xx)
+       } catch {}
+       if ("[object Object]" !== Ex) return Ex;
+       try {
+         var Hx, Kx;
+         return null !== (Hx = null === (Kx = JSON.stringify(xx)) || void 0 === Kx ? void 0 : Kx.slice(0, fx)) && void 0 !== Hx ? Hx : Ex
+       } catch {
+         return Ex
+ ... (59 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L59-L61` → after: `L458-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L458-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/176.js#L458-L467) · [Before (L59-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/176.js#L59-L61)

```diff
-       return of((async () => {
-         const If = await kf(ff, tf);
-         return If && void 0 === ff.preset && await Lf.h.removeItem(sf), If
+       return (0, Kx.g)(((Hx, rx) => {
+         const vx = () => {
+           let xx;
+           try {
+             xx = Ex()
+           } catch (vx) {
+             return void rx(vx)
+           }(0, Kx.p)(xx, Hx, rx)
+         };
+         (0, Kx.p)(xx, vx, vx)
```

#### 8. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L66-L117` → after: `L528-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L528-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/176.js#L528-L536) · [Before (L66-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/176.js#L66-L117)

```diff
-       return of((async () => {
-         const If = await (0, af.e)(!0);
-         return !(null !== If && void 0 === If.preset && !await Lf.h.setItem(sf, If)) && (null === ff ? (await Kf(), !0) : kf(ff, tf))
-       }))
-     }
- 
-     function Uf(ff) {
-       return of((async () => {
-         var tf;
-         const If = null !== (tf = await Lf.h.getItem(sf)) && void 0 !== tf ? tf : null;
-         return null !== If && await kf(If, ff) ? (await Lf.h.removeItem(sf), If) : null
-       }))
-     }
-     async function Jf() {
-       var ff;
-       return null !== (ff = await Lf.h.getItem(sf)) && void 0 !== ff ? ff : null
- ... (36 more removed lines; see GitHub link above)
+       const Hx = Object.prototype.hasOwnProperty.call(rx, xx) ? rx[xx]() : void 0;
+       if (void 0 !== Hx) return {
+         sha256: Hx,
+         onMismatch: () => {
+           (0, vx.k)(xx, Ex)
+         },
+         onReloaded: () => {
+           (0, vx.k)(xx, "reload")
+         }
```

#### 9. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L119-L169` → after: `L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/176.js#L538) · [Before (L119-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/176.js#L119-L169)

```diff
-       if (Yf(ff)) return {
-         kind: "none",
-         reason: "otherApiVersion"
-       };
-       if (!1 === (null === (If = ff.validation) || void 0 === If ? void 0 : If.ok) && (ff.validation.failedInGame || !ff.validation.fromRecheck)) return {
-         kind: "none",
-         reason: "failedWhenLoaded"
-       };
-       if (null === tf) return {
-         kind: "none",
-         reason: "noCompiler"
-       };
-       const bf = Sf(ff, tf);
-       return !bf && ff.validation.ok ? {
-         kind: "active"
-       } : void 0 !== ff.preset ? {
- ... (35 more removed lines; see GitHub link above)
+       throw new Kx.i(`${xx} has no release digest, so this build refuses it`)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/177.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/177.js` (79 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046)

#### 1. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L4)

```diff
-   11387: (ff, tf, If) => {
+   42175: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L6)

```diff
-       c: () => Ef
+       c: () => ox,
+       g: () => fx
```

#### 3. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L8-L11` → after: `L9-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L9-L12) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L8-L11)

```diff
-     var bf = If(22),
-       ef = If(1379),
-       Lf = If(8814),
-       nf = If(1474);
+     var Kx = Hx(39748),
+       rx = Hx(42180),
+       vx = Hx(5467),
+       Bx = Hx(2891);
```

#### 4. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L13-L31` → after: `L14-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L14-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L14-L36) · [Before (L13-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L13-L31)

```diff
-     function Ef(ff) {
-       let {
-         note: tf
-       } = ff;
-       const {
-         t: If
-       } = (0, ef.B)(), {
-         clientEscMenuOptions: Ef
-       } = (0, bf.m)(["clientEscMenuOptions"]);
-       return (0, nf.jsx)(Lf.e, {
-         label: If("touchSettings:actionButtons"),
-         checked: Ef.touchActionButtons,
-         onClick: ff => {
-           bf.c.setClientEscMenuOptions({
-             touchActionButtons: ff
-           })
- ... (3 more removed lines; see GitHub link above)
+     function ox() {
+       (0, Bx.g)() && (0, Kx.m)()
+     }
+ 
+     function fx() {
+       (0, vx.h)() && (0, rx.o)()
+     }
+   },
+   42198: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       c: () => cx,
+       f: () => Tx
+     });
+     var Kx = Hx(42206),
+       rx = Hx(42154),
+       vx = Hx(6315),
+ ... (7 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L35` → after: `L46-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L46-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L46-L49) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L35)

```diff
-   11375: (ff, tf, If) => {
+   42163: (xx, Ex, Hx) => {
+     xx.exports = Hx.p + "static/media/bloxd_wasm_workers_bg.2f873bbccecc9bc5f93d.wasm"
+   },
+   42206: (xx, Ex, Hx) => {
```

#### 6. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L38` → after: `L53-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L53-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L53-L58) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L38)

```diff
-       i: () => iI
+       g: () => bx,
+       h: () => jx,
+       l: () => tx,
+       p: () => Yx,
+       q: () => dx,
+       u: () => ux
```

#### 7. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L40-L73` → after: `L60-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L60-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L60-L70) · [Before (L40-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L40-L73)

```diff
-     var bf = If(1379),
-       ef = If(77),
-       Lf = If(2387),
-       nf = If(2389),
-       Ef = If(1293),
-       af = If.n(Ef),
-       df = If(1768),
-       sf = If(22),
-       Df = If(99),
-       zf = If(766),
-       uf = If(8814),
-       Xf = If(3952),
-       of = If(944),
-       Cf = If(2395),
-       wf = If(2399),
-       Uf = If(11382),
- ... (18 more removed lines; see GitHub link above)
+     var Kx = Hx(3139),
+       rx = Hx(3152),
+       vx = Hx(39748),
+       Bx = Hx(9044),
+       ox = Hx(6999),
+       fx = Hx(42180);
+     let cx = null,
+       Tx = !1;
+     const px = new Map,
+       hx = new Map;
+     let Px = null;
```

#### 8. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L76-L82` → after: `L73-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L73-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L73-L75) · [Before (L76-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L76-L82)

```diff
-       let {
-         className: tf,
-         keepPlace: If
-       } = ff;
-       return If ? (0, Tf.jsx)("div", {
-         className: af()(tf, "Placeholder")
-       }) : null
+       const Ex = Ex => xx.filter((xx => px.get(xx)?.state === Ex)).length,
+         Hx = Ex("compiled");
+       return Hx > 0 && Hx === xx.length ? "compiled" : Hx + Ex("compiling") > 0 ? "compiling" : "none"
```

#### 9. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L85-L115` → after: `L78-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L78-L79) · [Before (L85-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L85-L115)

```diff
-     function Pf(ff) {
-       let {
-         id: tf,
-         elements: If,
-         actionButtons: ef,
-         keyNames: Lf,
-         className: nf,
-         keepPlace: Ef,
-         onHidden: af
-       } = ff;
-       const {
-         t: sf
-       } = (0, bf.B)();
-       if (!jf.k[tf].hide) return (0, Tf.jsx)(Rf, {
-         className: nf,
-         keepPlace: Ef
- ... (15 more removed lines; see GitHub link above)
+     function jx() {
+       return Px ?? Zx([...px.keys()])
```

#### 10. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L118-L152` → after: `L82-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L82-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L82-L87) · [Before (L118-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L118-L152)

```diff
-     function yf(ff) {
-       let {
-         id: tf,
-         elements: If,
-         actionButtons: ef,
-         keyNames: Lf,
-         className: nf,
-         keepPlace: Ef,
-         onlyWhenMoved: af,
-         locked: sf,
-         onReset: Df
-       } = ff;
-       const {
-         t: zf
-       } = (0, bf.B)(), uf = (0, lf.K)(If[tf]);
-       return af && uf ? (0, Tf.jsx)(Rf, {
- ... (19 more removed lines; see GitHub link above)
+     function Yx(xx, Ex, Hx) {
+       if (null === cx) cx = Rx(xx, Ex, Hx?.memoryMaximumBytes);
+       else if (function(xx, Ex, Hx) {
+           Ex !== xx.build ? console.warn(`Bloxd wasm: ${Ex.name} was asked for after ${xx.build.name} started loading, which this thread keeps`) : Hx.name !== xx.workers.name && console.warn(`Bloxd wasm: ${Hx.name} was asked for workers after ${xx.workers.name}, which this thread … [truncated]
+         }(cx, xx, Ex), cx.recycled && null !== cx.Ap.compiled) return cx = Gx(cx.build, cx.workers, cx.Ap.compiled, Hx?.memoryMaximumBytes ?? cx.memoryMaximumBytes), cx.loaded;
+       return Hx?.reloadFailedDownload && !Tx && (0, Kx.gb)() && (Tx = !0, cx = Rx(cx.build, cx.workers, cx.memoryMaximumBytes)), cx.loaded
```

#### 11. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L155-L189` → after: `L90-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L90-L91) · [Before (L155-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L155-L189)

```diff
-     function mf(ff) {
-       let {
-         id: tf,
-         actionButtons: If,
-         keyNames: ef,
-         className: Lf,
-         keepPlace: nf,
-         locked: Ef,
-         lockable: af,
-         onLocked: sf
-       } = ff;
-       const {
-         t: Df
-       } = (0, bf.B)();
-       return af || Ef ? (0, Tf.jsx)(df.db, {
-         className: Lf,
- ... (19 more removed lines; see GitHub link above)
+     function Sx() {
+       return null !== cx && !cx.recycled && null !== cx.Ap.compiled && "ready" === (0, Kx.A)() && (0, Kx.m)() === cx.build && "function" === typeof cx.build.bindings.gh
```

#### 12. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L192-L218` → after: `L94-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L94-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L94-L101) · [Before (L192-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L192-L218)

```diff
-     function hf(ff) {
-       let {
-         className: tf,
-         open: If,
-         name: ef,
-         onToggle: Lf
-       } = ff;
-       const {
-         t: nf
-       } = (0, bf.B)();
-       return (0, Tf.jsx)(df.db, {
-         className: tf,
-         ariaLabel: nf(If ? "hudLayout:hideChildren" : "hudLayout:showChildren", {
-           name: ef
-         }),
-         pressed: If,
- ... (11 more removed lines; see GitHub link above)
+     function dx() {
+       return !(null === cx || !Sx()) && (cx.build.bindings.gh(), (0, Kx.hb)(), hx.clear(), cx = {
+         ...cx,
+         loaded: (0, rx.g)((xx => {
+           xx(!1)
+         })),
+         recycled: !0
+       }, !0)
```

#### 13. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L221-L225` → after: `L104-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L104-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L104-L121) · [Before (L221-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L221-L225)

```diff
-     function vf(ff, tf) {
-       var If;
-       ff.contains(document.activeElement) && tf.focus({
-         preventScroll: !0
-       }), null === (If = (0, Sf.d)()) || void 0 === If || If.handOverPadFocus(ff, tf)
+     function Gx(xx, Ex, Hx, rx) {
+       const vx = (0, Kx.K)((() => ((0, ox.o)(), hx.clear(), hx.set(xx.name, {
+         path: "Ap",
+         ms: 0
+       }), hx.set(Ex.name, {
+         path: "Ap",
+         ms: 0
+       }), Promise.resolve(Hx))), xx, rx);
+       return {
+         build: xx,
+         workers: Ex,
+         memoryMaximumBytes: rx,
+         loaded: vx,
+         Ap: {
+           compiled: Hx
+         },
+ ... (2 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L229-L231` → after: `L125-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L125-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L125-L136) · [Before (L229-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L229-L231)

```diff
-       const tf = ff.closest("[data-hud-row]"),
-         If = null === tf || void 0 === tf ? void 0 : tf.querySelector(".HudElementRowName");
-       return !(!tf || !If) && (vf(tf, If), !0)
+       if (null === cx) return (0, rx.g)((xx => {
+         xx(!1)
+       }));
+       if (!cx.recycled && (0, Kx.db)()) {
+         const {
+           build: Ex,
+           workers: Hx,
+           Ap: Kx
+         } = cx, rx = xx ?? cx.memoryMaximumBytes;
+         cx = null === Kx.compiled ? Rx(Ex, Hx, rx) : Gx(Ex, Hx, Kx.compiled, rx)
+       }
+       return cx.loaded
```

#### 15. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L236` → after: `L140-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L140-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L140-L170) · [Before (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L236)

```diff
-       return "joystick" === ff && !tf
+       if (null !== cx) return (0, rx.e)([]);
+       const Hx = xx.filter((xx => !px.has(xx.name))).map((xx => {
+         const Hx = new AbortController,
+           Kx = () => {
+             ox.downloaded = !1, null !== cx && Hx.abort()
+           },
+           ox = {
+             compiled: (0, vx.d)((() => (0, fx.e)(xx, (0, Bx.b)(xx.name, "ahead"), {
+               priority: Ex,
+               SK: Hx.signal,
+               onDownloaded: () => {
+                 ox.downloaded = !0
+               },
+               onRefetch: Kx,
+               retries: {
+                 onRetry: Kx
+ ... (15 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L239-L263` → after: `L173-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L173-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L173-L201) · [Before (L239-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L239-L263)

```diff
-     function xf() {
-       const {
-         t: ff
-       } = (0, bf.B)();
-       return (0, Tf.jsx)(df.db, {
-         className: "HudFixJoystickButton",
-         analyticsClick: {
-           id: "hud_layout.fix_joystick"
-         },
-         onClick: ff => {
-           const tf = ff.currentTarget;
-           if (!Nf(tf)) {
-             const ff = function(ff) {
-               var tf, If;
-               const bf = [ff.previousElementSibling, ff.nextElementSibling].find((ff => ff instanceof HTMLElement && ff.matches(Gf)));
-               return null !== (tf = null !== bf && void 0 !== bf ? bf : null === (If = ff.closest(".HudLayoutSidePanel, .HudFullScreenToolbar")) || void 0 === If ? void 0 : If.querySelector(`:is(${Gf}):not(.HudFixJoystickButton)`)) && void 0 !== tf ? tf : null
- ... (9 more removed lines; see GitHub link above)
+     function Rx(xx, Ex, Hx) {
+       Px ??= Zx(Ex.name === xx.name ? [xx.name] : [xx.name, Ex.name]);
+       const vx = {
+           compiled: null
+         },
+         Bx = (0, Kx.K)((async () => {
+           (0, ox.o)(), hx.clear();
+           const Hx = Ax(xx),
+             Kx = Ex.name === xx.name ? Hx : Ax(Ex);
+           for (const {
+               cancel: xx
+             }
+             of px.values()) xx.abort();
+           px.clear(), await (0, rx.e)([Hx, Kx]);
+           const Bx = await Hx,
+             fx = await Kx;
+ ... (13 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L281-L314` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L205) · [Before (L281-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L281-L314)

```diff
-       let {
-         id: tf,
-         slot: If,
-         icon: bf,
-         label: Lf,
-         hidden: nf,
-         className: Ef,
-         face: df
-       } = ff;
-       const sf = (0, ef.useRef)(null);
-       return (0, ef.useLayoutEffect)((() => {
-         df && sf.current && (0, bt.l)(sf.current, df)
-       }), [df]), (0, Tf.jsxs)("div", {
-         className: af()("TouchKeyHit", `TouchSlot${If}`, Ef, {
-           HudPreviewGhost: nf.has(tf)
-         }),
- ... (18 more removed lines; see GitHub link above)
+       return hx.get(xx)
```

#### 18. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L318-L330` → after: `L209-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L209-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L209-L248) · [Before (L318-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L318-L330)

```diff
-       let {
-         item: tf,
-         selected: If
-       } = ff;
-       const bf = (0, ef.useRef)(null);
-       return (0, ef.useLayoutEffect)((() => {
-         bf.current && (0, bt.l)(bf.current, tf)
-       }), [tf]), (0, Tf.jsx)("div", {
-         ref: bf,
-         className: af()("InvenItem", {
-           Selected: If
-         })
-       })
+       let Ex = performance.now();
+       const Hx = px.get(xx.name);
+       px.delete(xx.name);
+       const Kx = !0 === Hx?.downloaded ? Hx : void 0;
+       return void 0 !== Hx && void 0 === Kx && Hx.cancel.abort(), (0, rx.g)(((Hx, Bx) => {
+         const ox = (Kx, rx) => {
+             hx.set(xx.name, {
+               path: rx,
+               ms: performance.now() - Ex
+             }), Hx(Kx)
+           },
+           fx = () => {
+             (0, rx.p)(Qx(xx, "load", {}, (() => {
+               (0, vx.k)() && (Ex = performance.now())
+             })), (xx => {
+               let {
+ ... (24 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L333-L343` → after: `L263-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L263-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L263-L286) · [Before (L333-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L333-L343)

```diff
-         emotes: "face-smile",
-         perspective: "video",
-         scoreboard: "list",
-         tasks: "bars",
-         cosmetics: "shirt",
-         invite: "user-plus",
-         settings: "gear"
-       },
-       dt = ff => void 0 === ff ? {} : {
-         style: {
-           "--parked": ff
+       name: "bloxd_wasm_models",
+       url: function() {
+         return new Hx.U(Hx(42170))
+       }
+     }
+   },
+   39748: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => fx,
+       g: () => cx,
+       k: () => Tx,
+       m: () => vx
+     });
+     var Kx = Hx(3152);
+     let rx = null;
+ 
+ ... (8 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L345` → after: `L288-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L288-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L288-L289) · [Before (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L345)

```diff
-       };
+       }
+     }
```

#### 21. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L348-L371` → after: `L292-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L292-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L292-L311) · [Before (L348-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L348-L371)

```diff
-       let {
-         id: tf,
-         hidden: If,
-         parked: bf,
-         unslotted: ef = !1
-       } = ff;
-       return (0, Tf.jsx)("div", {
-         className: af()("TopRightIcon", ft.n[tf], {
-           HudPreviewGhost: If.has(tf),
-           [Hf.e]: void 0 !== bf,
-           [Hf.f]: ef
-         }),
-         ...dt(bf),
-         children: (0, Tf.jsx)("div", {
-           className: "UiItemIcon SmallTextBold",
-           ...et(tf),
- ... (8 more removed lines; see GitHub link above)
+       return (0, Kx.g)((Ex => {
+         const Hx = () => {
+           Ex()
+         };
+         (0, Kx.p)(xx, Hx, Hx)
+       }))
+     }
+ 
+     function ox(xx, Ex) {
+       return (0, Kx.g)(((Hx, rx) => {
+         const vx = () => {
+           let xx;
+           try {
+             xx = Ex()
+           } catch (vx) {
+             return void rx(vx)
+ ... (4 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L375-L428` → after: `L315-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L315-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L315-L317) · [Before (L375-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L375-L428)

```diff
-       let {
-         portraitPhone: tf,
-         icons: If,
-         pinnedIcons: bf,
-         hidden: Lf,
-         moved: nf,
-         trayState: Ef
-       } = ff;
-       const df = tf ? (0, Hf.E)(If) : [],
-         sf = If.filter((ff => "settings" === ff)),
-         Df = If.filter((ff => "settings" !== ff && !df.includes(ff))).reverse(),
-         zf = df.length > 0 && "gone" === Ef,
-         uf = [...sf, ...zf ? ["tray"] : [], ...Df].filter((ff => "tray" === ff || Lf.has(ff) && !nf.has(ff))),
-         Xf = ff => {
-           const tf = uf.indexOf(ff);
-           return tf < 0 ? void 0 : tf
- ... (38 more removed lines; see GitHub link above)
+       if (null === rx) return xx();
+       const Ex = ox(rx.core, xx);
+       return rx.core = Bx(Ex), Ex
```

#### 23. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L432-L446` → after: `L321-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L321-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L321-L342) · [Before (L432-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L432-L446)

```diff
-       let {
-         icon: tf
-       } = ff;
-       return (0, Tf.jsx)("div", {
-         className: "TopRightIcon",
-         children: (0, Tf.jsx)("div", {
-           className: "UiItemIcon SmallTextBold",
-           children: (0, Tf.jsx)("div", {
-             className: "ScaleOnHover",
-             children: (0, Tf.jsx)(Vf.b, {
-               name: tf
-             })
-           })
-         })
-       })
+       if (null === rx) return xx();
+       const Ex = rx.optional,
+         Hx = ox((0, Kx.g)((xx => {
+           const Hx = () => {
+               xx()
+             },
+             vx = () => {
+               (0, Kx.p)((0, Kx.g)((xx => {
+                 const Ex = () => {
+                   const Hx = rx?.core;
+                   if (void 0 === Hx) return void xx();
+                   const vx = () => {
+                     rx?.core === Hx ? xx() : Ex()
+                   };
+                   (0, Kx.p)(Hx, vx, vx)
+                 };
+ ... (6 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L450-L495` → after: `L346-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L346-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L346-L381) · [Before (L450-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L450-L495)

```diff
-       return (0, Tf.jsx)("div", {
-         className: "SocialBarContainer",
-         children: (0, Tf.jsx)("div", {
-           className: "SocialBarOuter",
-           children: (0, Tf.jsx)("div", {
-             className: "SocialBar",
-             children: (0, Tf.jsx)("div", {
-               className: "CondensedSocialBarInner",
-               children: (0, Tf.jsx)("div", {
-                 className: "CondensedSectionsContainer",
-                 children: (0, Tf.jsxs)("div", {
-                   className: "CondensedSections",
-                   children: [(0, Tf.jsxs)("div", {
-                     className: "CondensedSection CondensedSectionFriendRequests",
-                     children: [(0, Tf.jsx)("div", {
-                       className: "CondensedSectionValue",
- ... (30 more removed lines; see GitHub link above)
+       return null !== rx
+     }
+   },
+   9044: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       b: () => Bx
+     });
+     var Kx = Hx(3148);
+     const rx = {
+       bloxd_wasm: () => "d5510041a48281a46df011292188a65a9b590e28e63f87de7b6b6f96e9565500",
+       bloxd_wasm_client: () => "fac9f9890e3419944485994f0821fb87d764c70334d2a936d92ab5afd0ef0210",
+       bloxd_wasm_workers: () => "9671855d883b8b50171732c7639f1cdb51bde92abbc67f920dd79f5f55f0fa4f",
+       bloxd_wasm_models: () => "459a0e622d21277cae11c2eeb0c78b2e6281842adb1f47966ba12b22bba472d9",
+       bloxd_wasm_webgpu: () => "361e8edd310721edeefebcdb6a42de88bd74c53745af66eb38a93e4874b16a9f",
+       bloxd_wasm_webgl: () => "11a6b556e93ae57e204068f47f28edc6fea5efc73bc013698d63610334aade11",
+       bloxd_wasm_webgl1: () => "5b1c71d2395485582ffa8ee9fbbd0194a5b97e09e1ff64623d0f404db1dc9916",
+ ... (20 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L497-L512` → after: `L383-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L383-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L383-L395) · [Before (L497-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L497-L512)

```diff
-     const ut = [{
-       icon: "person-running",
-       labelKey: "hudLayout:previewEffectSpeed",
-       level: 2,
-       leftMs: 45e3
-     }, {
-       icon: "angles-up",
-       labelKey: "hudLayout:previewEffectJump",
-       level: 1,
-       leftMs: 9e4
-     }, {
-       icon: "paw",
-       labelKey: "hudLayout:previewEffectBunnyHop",
-       level: 3,
-       leftMs: null
-     }];
+   },
+   42183: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => Tx,
+       e: () => px,
+       i: () => cx,
+       l: () => fx
+     });
+     var Kx = Hx(3150),
+       rx = Hx(3148),
+       vx = Hx(42191);
+     const Bx = new Map;
+     let ox = null;
```

#### 26. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L515-L559` → after: `L398-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L398-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L398-L401) · [Before (L515-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L515-L559)

```diff
-       let {
-         ghost: tf
-       } = ff;
-       const {
-         t: If
-       } = (0, bf.B)();
-       return (0, Tf.jsx)("div", {
-         className: af()("EffectInfosWrapper", {
-           HudPreviewGhost: tf
-         }),
-         ...et("effects"),
-         children: ut.map((ff => {
-           let {
-             icon: tf,
-             labelKey: bf,
-             level: ef,
- ... (29 more removed lines; see GitHub link above)
+       const Ex = xx.url();
+       Bx.set(Ex.href, {
+         url: Ex,
+         replace: !0 === Bx.get(Ex.href)?.replace
```

#### 27. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L586-L931` → after: `L406-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L406-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L406-L409) · [Before (L586-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L586-L931)

```diff
-       let {
-         presence: tf,
-         portraitPhone: If,
-         hidden: ef,
-         actionButtons: Lf,
-         joystickFixed: nf,
-         keysAbove: Ef,
-         auraBar: df,
-         trayState: sf,
-         moved: zf
-       } = ff;
-       const {
-         t: uf
-       } = (0, bf.B)(), {
-         faces: Xf,
-         items: of
- ... (330 more removed lines; see GitHub link above)
+       const Ex = xx.url();
+       (0, vx.k)(Ex), Bx.set(Ex.href, {
+         url: Ex,
+         replace: !0
```

#### 28. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L936-L939` → after: `L414-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L414-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L414-L452) · [Before (L936-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L936-L939)

```diff
-       const [ff, tf] = (0, ef.useState)({}), If = (0, ef.useCallback)((ff => {
-         tf((tf => [...new Set([...Object.keys(tf), ...Object.keys(ff)])].every((If => tf[If] === ff[If])) ? tf : ff))
-       }), []);
-       return [ff, If]
+       let xx = 0;
+       for (const {
+           url: Ex,
+           replace: Hx
+         }
+         of Bx.values())(0, vx.i)(Ex, Hx) && xx++;
+       return {
+         due: Bx.size - xx,
+         filledBefore: xx
+       }
+     }
+ 
+     function px() {
+       return ox ??= async function() {
+         const xx = {
+           downloaded: 0,
+ ... (23 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L941` → after: `L454-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L454-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L454-L465) · [Before (L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L941)

```diff
-     const Tt = .05;
+   },
+   42191: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       e: () => px,
+       i: () => jx,
+       k: () => Px,
+       l: () => hx,
+       o: () => Yx
+     });
+     const Kx = "bloxd-wasmDownloaded",
+       rx = "bloxd-wasmFilled",
+       vx = 12;
```

#### 30. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L944-L1029` → after: `L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L468) · [Before (L944-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L944-L1029)

```diff
-       var tf;
-       let {
-         selected: If,
-         layout: ef,
-         actionButtons: Lf,
-         keyNames: nf,
-         overlaps: Ef,
-         scaleCaps: sf,
-         joystickFixed: Df,
-         onScale: zf,
-         onHidden: uf,
-         onReset: Xf,
-         locked: of,
-         lockable: Cf,
-         onLocked: wf,
-         extra: Uf
- ... (70 more removed lines; see GitHub link above)
+       return xx.pathname.slice(xx.pathname.lastIndexOf("/") + 1)
```

#### 31. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L1045-L1099` → after: `L471-L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L471-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L471-L477) · [Before (L1045-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L1045-L1099)

```diff
-     function Vt(ff, tf, If, bf) {
-       const ef = new Map,
-         Lf = new Set,
-         nf = new URL(ff.baseURI).origin,
-         Ef = tf => {
-           var If;
-           if ("LINK" !== tf.nodeName) return !0;
-           const bf = null === (If = tf.getAttribute("href")) || void 0 === If ? void 0 : If.trim();
-           if (!bf) return !1;
-           try {
-             return new URL(bf, ff.baseURI).origin === nf
-           } catch {
-             return !1
-           }
-         };
-       let af = null;
- ... (39 more removed lines; see GitHub link above)
+     function ox(xx) {
+       try {
+         if ("undefined" === typeof localStorage) return null;
+         const Ex = JSON.parse(localStorage.getItem(xx) ?? "[]");
+         return Array.isArray(Ex) ? Ex.filter((xx => "string" === typeof xx)) : []
+       } catch (Ex) {
+         return console.warn(`Bloxd wasm: the record ${xx} could not be read: taking it as empty`, Ex), null
```

#### 32. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L1104-L1110` → after: `L482-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L482-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L482-L486) · [Before (L1104-L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L1104-L1110)

```diff
-       let {
-         keysAbove: bf
-       } = If;
-       const ef = [...ff.documentElement.classList].filter((ff => !Qt.has(ff) && !At.has(ff))),
-         Lf = [...tf.documentElement.classList].filter((ff => At.has(ff))),
-         nf = [lt, Bt.hotbar, Bt.hasShop, Bt.hasBag];
-       bf && nf.push(Bt.keysAbove), tf.documentElement.className = [...ef, ...nf, ...Lf].join(" ")
+       try {
+         localStorage.setItem(xx, JSON.stringify(Ex.slice(-vx)))
+       } catch (Kx) {
+         console.warn(`Bloxd wasm: ${Hx}`, Kx)
+       }
```

#### 33. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L1114-L1129` → after: `L489-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L489-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L489-L490) · [Before (L1114-L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L1114-L1129)

```diff
-     function Pt(ff, tf, If, bf, ef) {
-       const Lf = (0, lf.B)(If, bf, "joystick"),
-         nf = (0, ft.K)((0, ft.$)(If, bf, ef), bf),
-         Ef = nf.classes.filter((ff => !Yt.has(ff))),
-         af = tf.documentElement,
-         df = If.hudLayouts[bf].hudSafe,
-         sf = (0, ft.R)(df, window.innerWidth, window.innerHeight, yt(), df ? (0, ft.cb)(tf) : 0);
-       (0, ft.gb)({
-         ...nf,
-         classes: Ef
-       }, {
-         vars: af,
-         safe: af,
-         classes: af
-       }), af.style.setProperty("--preview-joystick-shift-left", `${sf[3]}px`), af.style.setProperty("--preview-joystick-shift-bottom", `${sf[2]}px`), af.style.setProperty("--preview-joystick-scale", String(Lf[2])), (0, Kt.h)(af, tf, If, bf);
-       for (const Df of Rt) af.style.setProperty(Df, ff.documentElement.style.getPropertyValue(Df) || "0px")
+     function cx(xx, Ex) {
+       return xx.filter((xx => xx !== Ex))
```

#### 34. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L1132-L1133` → after: `L493-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L493-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L493-L495) · [Before (L1132-L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L1132-L1133)

```diff
-     function yt() {
-       return (0, ft.Y)(sf.c.get("notchSize"), window.innerWidth, window.innerHeight)
+     function Tx(xx, Ex, Hx) {
+       const Kx = ox(xx);
+       null !== Kx && fx(xx, [...cx(Kx, Ex), Ex], Hx)
```

#### 35. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L1137` → after: `L499-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L499-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L499-L501) · [Before (L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L1137)

```diff
-       return (0, ft.y)(yt(), (0, ft.cb)(ff))
+       return function(xx, Ex) {
+         return ox(xx)?.includes(Bx(Ex)) ?? !1
+       }(Kx, xx)
```

#### 36. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L1140-L1150` → after: `L504-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L504-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L504-L511) · [Before (L1140-L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L1140-L1150)

```diff
-     function ht(ff, tf, If) {
-       const bf = ff.documentElement.style,
-         ef = (0, ft.V)(tf),
-         Lf = bf.getPropertyValue(ef);
-       try {
-         return If((ff => {
-           bf.setProperty(ef, String(ff))
-         }))
-       } finally {
-         "" === Lf ? bf.removeProperty(ef) : bf.setProperty(ef, Lf)
-       }
+     function hx(xx) {
+       Tx(Kx, Bx(xx), `${Bx(xx)} could not be recorded as downloaded: a later join asks the HTTP cache nothing for it`)
+     }
+ 
+     function Px(xx) {
+       const Ex = ox(Kx),
+         Hx = Bx(xx);
+       !0 === Ex?.includes(Hx) && fx(Kx, cx(Ex, Hx), `${Hx} could not be dropped from the record of downloads: a later join asks the HTTP cache for it`)
```

#### 37. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L1154-L1161` → after: `L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L515) · [Before (L1154-L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L1154-L1161)

```diff
-       const [If, bf] = ht(ff, "hotbar", (tf => {
-         const If = If => {
-           var bf, ef;
-           return tf((0, ft.D)(If, (0, ft.eb)())), null !== (bf = null === (ef = ff.querySelector(".HotBarGameItemsContainer")) || void 0 === ef ? void 0 : ef.getBoundingClientRect().width) && void 0 !== bf ? bf : 0
-         };
-         return [If(1), If(lf.g)]
-       }));
-       return If <= 0 ? lf.g : Math.min(lf.g, Math.max(1, Math.floor(bf / If / tf + 1e-6) * tf))
+       return Ex ? `${Bx(xx)}#replace` : Bx(xx)
```

#### 38. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L1168-L1231` → after: `L518-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L518-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L518-L519) · [Before (L1168-L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L1168-L1231)

```diff
-     function it(ff, tf, If, bf, ef) {
-       let {
-         canKeep: Lf = () => !0,
-         passes: nf = Nt,
-         before: Ef
-       } = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {};
-       const af = tf.hudLayouts[If].hudLocked.filter(Lf);
-       if (0 === af.length) return tf;
-       const df = [...jf.d].filter((bf => !af.includes(bf) && (0, lf.B)(ff, If, bf).join() === (0, lf.B)(tf, If, bf).join())),
-         sf = ff => {
-           const tf = (0, pf.G)(df.flatMap((tf => ff[tf] ? [ff[tf]] : [])));
-           return {
-             ...ff,
-             cluster: null !== tf && void 0 !== tf ? tf : void 0
-           }
-         };
- ... (48 more removed lines; see GitHub link above)
+     function jx(xx, Ex) {
+       return ox(rx)?.includes(Zx(xx, Ex)) ?? !1
```

#### 39. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L1234-L1240` → after: `L522-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L522-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L522-L523) · [Before (L1234-L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L1234-L1240)

```diff
-     function Mt(ff, tf, If, bf) {
-       let [ef, Lf, nf] = ff;
-       const Ef = {};
-       Zt(If) > 0 && Math.abs(Zt(tf) - Zt(If)) > Gt && (Ef.scale = Math.max(lf.h, Math.min(lf.g, nf * Zt(tf) / Zt(If))));
-       const af = (0, pf.e)(tf).x - (0, pf.e)(If).x,
-         df = (0, pf.e)(tf).y - (0, pf.e)(If).y;
-       return (Math.abs(af) > Gt || Math.abs(df) > Gt) && (Ef.dx = ef + af / bf.width, Ef.dy = Lf + df / bf.height), void 0 === Ef.scale && void 0 === Ef.dx ? null : Ef
+     function Yx(xx, Ex) {
+       Tx(rx, Zx(xx, Ex), `${Bx(xx)} could not be recorded as downloaded for the HTTP cache: a later session may download it again`), hx(xx)
```

#### 40. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L1242` → after: `L525-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L525-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L525-L553) · [Before (L1242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L1242)

```diff
-     let Wt = 0;
+   },
+   42180: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       i: () => lx,
+       e: () => Mx,
+       k: () => yx,
+       o: () => gx
+     });
+     var Kx = Hx(3150),
+       rx = Hx(3148),
+       vx = Hx(3152),
+       Bx = Hx(42183),
+       ox = Hx(42191),
+       fx = Hx(6999);
+     const cx = Reflect.apply,
+       Tx = "undefined" === typeof Worker ? void 0 : Worker,
+ ... (13 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L1245` → after: `L556-L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L556-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L556-L578) · [Before (L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L1245)

```diff
-       return Wt > 0
+       return Yx && !Sx
+     }
+     class Gx {
+       worker = null;
+       failed = !1;
+       constructor() {
+         if (dx()) try {
+           this.worker = ax(), cx(Px, this.worker, ["error", () => {
+             this.failed = !0
+           }])
+         } catch {
+           this.stop()
+         }
+       }
+       take() {
+         const xx = this.worker;
+ ... (7 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L1247-L1408` → after: `L580-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L580-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L580-L603) · [Before (L1247-L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L1247-L1408)

```diff
-     const gt = ff => 0 === ff.dx && 0 === ff.dy,
-       pt = .001,
-       Ft = ff => Math.abs(ff.dx) >= 5e-4 || Math.abs(ff.dy) >= 5e-4 ? ff : {
-         dx: ff.dx,
-         dy: ff.dy < 0 ? -.001 : pt
-       };
- 
-     function Ht(ff) {
-       let {
-         preview: tf,
-         stageRef: If,
-         ringRef: bf,
-         centreLineRef: Lf,
-         snapCentre: nf,
-         ready: Ef,
-         measure: af,
- ... (146 more removed lines; see GitHub link above)
+     class ux {
+       decoded;
+       worker;
+       reject;
+       constructor(xx, Ex, Hx, Bx, ox) {
+         try {
+           this.worker = ox?.take() ?? ax()
+         } catch (Tx) {
+           throw Sx = !0, new Error(`The zstd decoder's worker did not start: ${(0,Kx.g)(Tx)}`)
+         }
+         const fx = this.worker;
+         this.decoded = (0, vx.g)(((Ex, vx) => {
+           this.reject = vx;
+           const ox = (xx, Ex) => {
+             cx(Px, fx, [xx, Ex])
+           };
+ ... (8 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L1411-L1455` → after: `L608-L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L608-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L608-L615) · [Before (L1411-L1455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L1411-L1455)

```diff
-             const wf = If.home;
-             let Uf = !1;
-             const rf = ff => {
-                 Uf = !1;
-                 let bf = (0, pf.m)(ff.box, ef / df, Ef / df, of);
-                 const Lf = sf.width / 2;
-                 if (nf && Math.abs((0, pf.e)(If.origin).x + bf.x - Lf) <= 8 / df) {
-                   const tf = Lf - (0, pf.e)(If.origin).x,
-                     ef = (0, pf.m)(ff.box, tf, bf.y, of);
-                   Uf = Math.abs(ef.x - tf) < .01, Uf && (bf = ef)
-                 }
-                 const af = (0, pf.s)(If.from, bf.x - ff.skew.x, bf.y - ff.skew.y, sf.width, sf.height);
-                 If.to = Ft(af), If.anchor = ff, tf(If.id, If.to)
-               },
-               Of = (0, pf.m)(wf.anchor.box, ef / df, Ef / df, of),
-               kf = Lf.current,
- ... (29 more removed lines; see GitHub link above)
+           })), ox("error", (() => {
+             Sx = !0, vx(new Error("The zstd decoder's worker did not run"))
+           })), ox("messageerror", (() => {
+             vx(new Error(`${xx}'s decoder sent a piece that could not be read`))
+           }))
+         })), (0, rx.R)(this.decoded), cx(px, fx, [
+           [xx, Ex]
+         ])
```

#### 44. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L1457-L1487` → after: `L617-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L617-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L617-L618) · [Before (L1457-L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L1457-L1487)

```diff
-     }
-     var fI = If(11443),
-       tI = If(11461),
-       II = If(11468);
-     const bI = "<!DOCTYPE html><html><head></head><body></body></html>";
- 
-     function eI(ff, tf) {
-       return Object.keys(ff).filter((ff => ff !== tf)).map((tf => ff[tf]))
-     }
- 
-     function LI(ff) {
-       return ff.map((ff => {
-         let {
-           id: tf,
-           box: If
-         } = ff;
- ... (15 more removed lines; see GitHub link above)
+       push(xx) {
+         cx(px, this.worker, [xx, [cx(jx, xx, [])]])
```

#### 45. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L1489-L1504` → after: `L620-L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L620-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L620-L621) · [Before (L1489-L1504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L1489-L1504)

```diff
-       const bf = ff => (0, pf.G)(tf.filter((tf => {
-           let {
-             id: If
-           } = tf;
-           return ff(If)
-         })).map((ff => {
-           let {
-             box: tf
-           } = ff;
-           return tf
-         }))),
-         ef = {};
-       for (const Ef of new Set(tf.map((ff => ff.id)))) ef[Ef] = bf((ff => ff === Ef));
-       for (const [Ef, af] of jf.u) {
-         const ff = bf((ff => af.has(ff)));
-         ff && (ef[Ef] = ff)
+       end() {
+         cx(px, this.worker, [null])
```

#### 46. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L1506-L1511` → after: `L623-L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L623-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L623-L630) · [Before (L1506-L1511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L1506-L1511)

```diff
-       const Lf = ff.querySelector(".TouchInventoryKeys"),
-         nf = Lf ? (0, pf.g)(Lf.getBoundingClientRect()) : null;
-       return {
-         boxes: ef,
-         pieces: tf,
-         pairHome: nf
+       markWorkerFailed() {
+         Sx = !0
+       }
+       fail(xx) {
+         this.reject(xx), this.terminate()
+       }
+       terminate() {
+         cx(hx, this.worker, [])
```

#### 47. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L1515-L1554` → after: `L634-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L634-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L634-L639) · [Before (L1515-L1554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L1515-L1554)

```diff
-     function EI(ff, tf, If) {
-       const bf = tf.right - tf.left,
-         ef = tf.bottom - tf.top;
-       return ht(ff, "cluster", (tf => {
-         const Lf = If => {
-             tf(If);
-             const bf = [...ff.querySelectorAll(`[${jf.h}]:not(.HudPreviewGhost)`)].filter((ff => jf.d.has(ff.getAttribute(jf.h)))).map((ff => (0, pf.g)(ff.getBoundingClientRect()))),
-               ef = (0, pf.G)(bf);
-             return ef ? {
-               w: ef.right - ef.left,
-               h: ef.bottom - ef.top
-             } : null
-           },
-           nf = ff => !ff || ff.w <= bf && ff.h <= ef,
-           Ef = Lf(1),
-           af = Lf(lf.g);
- ... (24 more removed lines; see GitHub link above)
+     function ax() {
+       if (globalThis.Worker !== Tx) throw new Error("Worker is not the one the page loaded with");
+       return new Worker(new URL(Hx.p + Hx.u(92), Hx.b), {
+         name: "wasmZstdDecoder",
+         type: "module"
+       })
```

#### 48. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L1556-L1578` → after: `L641-L666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L641-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L641-L666) · [Before (L1556-L1578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L1556-L1578)

```diff
- 
-     function cI(ff, tf) {
-       let {
-         layout: If,
-         orientation: bf,
-         viewport: Lf,
-         replicaKey: nf,
-         joystickFixed: Ef,
-         busy: af
-       } = tf;
-       const [df, sf] = (0, ef.useState)(null), [Df, zf] = (0, ef.useState)({
-         boxes: {},
-         pieces: []
-       }), [uf, Xf] = (0, ef.useState)({
-         top: 0,
-         right: 0,
- ... (7 more removed lines; see GitHub link above)
+     const Rx = Reflect.apply,
+       tx = ArrayBuffer,
+       Ax = "undefined" === typeof Response ? void 0 : Response,
+       bx = "undefined" === typeof ReadableStream ? void 0 : ReadableStream,
+       Qx = function() {
+         let xx;
+         void 0 !== bx && new bx({
+           __proto__: null,
+           start(Ex) {
+             const {
+               enqueue: Hx,
+               close: Kx,
+               error: rx
+             } = Object.getPrototypeOf(Ex);
+             xx = {
+               enqueue: Hx,
+ ... (10 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L1580` → after: `L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L668) · [Before (L1580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L1580)

```diff
-           If.open(), If.write(bI), If.close()
+           return "undefined" !== typeof WebAssembly && "function" === typeof WebAssembly.compileStreaming && void 0 !== Qx && (0, fx.e)(Ax, "Response", !0) && (0, fx.e)(bx, "ReadableStream", !0) && (0, fx.e)(Qx.enqueue, "enqueue") && (0, fx.e)(Qx.close, "close") && (0, fx.e)(Qx.e … [truncated]
```

#### 50. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L1582-L1588` → after: `L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L670) · [Before (L1582-L1588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L1582-L1588)

```diff
-           const If = () => {
-             const bf = ff.contentDocument;
-             "about:srcdoc" === (null === bf || void 0 === bf ? void 0 : bf.URL) && "complete" === bf.readyState && (ff.removeEventListener("load", If), tf(bf))
-           };
-           return ff.addEventListener("load", If), ff.srcdoc = bI, () => {
-             ff.removeEventListener("load", If)
-           }
+           return !1
```

#### 51. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L1590-L1595` → after: `L672-L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L672-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L672-L695) · [Before (L1590-L1595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L1590-L1595)

```diff
-         return tf(If), () => {}
-       }(ff.current, sf)), [ff]);
-       const kf = (0, ef.useCallback)((() => {
-           df && ((0, Hf.z)(df), zf(nI(df)), Xf(function(ff, tf) {
-             const If = mt(ff),
-               [bf, ef, Lf, nf] = tf ? (0, ft.B)(tf, window.innerWidth, window.innerHeight, If) : If;
+       }();
+     async function wx(xx, Ex, Hx, Bx, ox, fx, cx) {
+       const Tx = new tx(Ex),
+         {
+           controller: px,
+           compiled: hx
+         } = function(xx) {
+           try {
+             let xx;
+             const Ex = new bx({
+                 __proto__: null,
+                 start(Ex) {
+                   xx = Ex
+                 }
+               }, {
+                 __proto__: null
+ ... (8 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L1597-L1600` → after: `L697-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L697-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L697-L698) · [Before (L1597-L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L1597-L1600)

```diff
-               top: bf,
-               right: ef,
-               bottom: Lf,
-               left: nf
+               controller: xx,
+               compiled: (0, rx.R)((0, rx.z)((0, rx.db)(Hx)))
```

#### 53. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L1602-L1669` → after: `L700-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L700-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L700-L701) · [Before (L1602-L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L1602-L1669)

```diff
-           }(df, Of)))
-         }), [df, Of]),
-         Kf = (0, ef.useCallback)((() => {
-           df && Cf(aI(df))
-         }), [df]),
-         lf = (0, ef.useRef)((() => {}));
-       return lf.current = () => {
-         Kf(), af() || kf()
-       }, (0, ef.useLayoutEffect)((() => {
-         if (df) return Vt(document, df, (() => {
-           lf.current()
-         }), Tf)
-       }), [df, Tf]), (0, ef.useLayoutEffect)(Kf, [Kf, Lf]), (0, ef.useLayoutEffect)((() => {
-         df && (jt(document, df, {
-           keysAbove: of
-         }), Pt(document, df, If, bf, Ef), Kf(), kf())
- ... (52 more removed lines; see GitHub link above)
+           } catch (Ex) {
+             throw new Error(`${xx} could not be streamed into a compile: ${(0,Kx.g)(Ex)}`)
```

#### 54. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L1671-L1677` → after: `L703-L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L703-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L703-L712) · [Before (L1671-L1677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L1671-L1677)

```diff
-         },
-         Df = eI(If, ff),
-         zf = {
-           left: 0,
-           top: 0,
-           right: ef.width,
-           bottom: ef.height
+         }(xx),
+         {
+           enqueue: Px,
+           close: Zx,
+           error: jx
+         } = Qx,
+         Yx = xx => {
+           try {
+             Rx(jx, px, [xx])
+           } catch {}
```

#### 55. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L1679-L1737` → after: `L714-L755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L714-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L714-L755) · [Before (L1679-L1737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L1679-L1737)

```diff
-       return sI[(0, pf.q)(sI.map((ff => sf[ff])), Df, {
-         bounds: zf
-       })]
-     }
- 
-     function zI() {
-       const [ff, tf] = (0, qf.b)();
-       return (0, ef.useMemo)((() => ({
-         width: ff,
-         height: tf
-       })), [ff, tf])
-     }
- 
-     function uI(ff) {
-       var tf;
-       const {
- ... (43 more removed lines; see GitHub link above)
+       let Sx = 0;
+       const dx = (Hx, Kx) => {
+         if (Sx + Kx > Ex) throw new Error(`${xx} decoded past its module's ${Ex} bytes`);
+         Rx(rx.Z, new rx.k(Tx), [new rx.k(Hx), Sx]);
+         try {
+           Rx(Px, px, [new rx.k(Tx, Sx, Kx)])
+         } catch {}
+         Sx += Kx
+       };
+       let Gx, ax;
+       try {
+         Gx = new ux(xx, Ex, dx, Bx, cx)
+       } catch (Xx) {
+         throw Yx(Xx), Xx
+       }
+       const nx = xx => {
+ ... (26 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L1746-L1752` → after: `L758-L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L758-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L758-L760) · [Before (L1746-L1752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L1746-L1752)

```diff
-               ...If,
-               inventory: {
-                 left: nf.x - af,
-                 top: nf.y - df,
-                 right: nf.x + af,
-                 bottom: nf.y + df
-               }
+               ok: xx,
+               status: Hx,
+               body: Rx(rx.X, Ex, [])
```

#### 57. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L1754-L1835` → after: `L762-L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L762-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L762-L763) · [Before (L1754-L1835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L1754-L1835)

```diff
-           }(nI(vf), (tf => (0, lf.B)(ff, Lf, tf)[2]));
-         return {
-           boxes: If,
-           keysAbove: tf,
-           shopAlone: dI(vf)
-         }
-       }), [vf, qf, tt, Lf]), bt = (0, ef.useRef)(null), et = (0, ef.useRef)(null), Lt = (0, ef.useRef)(If);
-       Lt.current = If;
-       const nt = (0, ef.useCallback)((() => {
-         null !== bt.current && (cancelAnimationFrame(bt.current), bt.current = null)
-       }), []);
-       (0, ef.useEffect)((() => nt), [If, nt]);
-       const Et = (0, ef.useRef)(-1 / 0),
-         {
-           lockable: dt
-         } = ff,
- ... (66 more removed lines; see GitHub link above)
+           } catch {
+             throw new Error(`${xx} came in a response a page script made`)
```

#### 58. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L1837-L1887` → after: `L765-L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L765-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L765-L769) · [Before (L1837-L1887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L1837-L1887)

```diff
-         }
-       }), [Nf, Wf]), (0, ef.useImperativeHandle)(Uf, (() => ({
-         setScale: (ff, tf) => {
-           ct((0, lf.fb)(If, Lf, ff, {
-             scale: tf
-           }))
-         },
-         setKeyStyle: ff => {
-           tt({
-             ...If,
-             ...ff
-           })
-         },
-         keepLocks: (ff, tf) => (nt(), it(ff, tf, Lf, rf, It, {
-           canKeep: dt
-         })),
- ... (35 more removed lines; see GitHub link above)
+         }(xx, fx);
+         if (!cx) throw new Error(`Fetching ${xx} failed: HTTP ${Tx}`);
+         Bx();
+         const hx = Rx(rx.K, px, []);
+         ax = hx;
```

#### 59. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L1889-L1901` → after: `L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L771) · [Before (L1889-L1901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L1889-L1901)

```diff
-           const ff = Lt.current;
-           if (!vf || ff === Bt.current.layout && Qt === Bt.current.input) return !1;
-           const ef = Et.current + 250 - performance.now();
-           return ff === Bt.current.layout && (ef > 0 || mf()) ? (If = setTimeout((() => {
-             bf() && tf()
-           }), Math.max(ef, 62.5)), !1) : (Bt.current = {
-             layout: ff,
-             input: Qt,
-             caps: {
-               hotbar: vt(vf, Tt),
-               cluster: EI(vf, (0, pf.B)(rf.width, rf.height, Zf), Tt)
-             }
-           }, !0)
+           Dx(hx)
```

#### 60. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L1903-L2035` → after: `L773-L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L773-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L773-L778) · [Before (L1903-L2035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L1903-L2035)

```diff
-         return bf(), tf(), () => {
-           clearTimeout(If)
-         }
-       }), [Nf, Ot, vf, rf, Zf, Qt, mf]);
-       const Yt = ff => ({
-         left: ff.left * Pf,
-         top: ff.top * Pf,
-         width: (ff.right - ff.left) * Pf,
-         height: (ff.bottom - ff.top) * Pf
-       });
-       return (0, Tf.jsx)("div", {
-         ref: Kf,
-         className: af()("HudPreviewBox", {
-           Fill: wf
-         }),
-         style: {
- ... (117 more removed lines; see GitHub link above)
+         for ((0, vx.p)(Gx.decoded, Px, Px);;) {
+           let Ex;
+           try {
+             Ex = await Rx(rx.V, hx, [])
+           } catch (Xx) {
+             throw new Error(`Downloading ${xx} failed: ${(0,Kx.g)(Xx)}`)
```

#### 61. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L2037-L2180` → after: `L780-L781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L780-L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L780-L781) · [Before (L2037-L2180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L2037-L2180)

```diff
-         }), [])
-       }(sf), (0, ef.useEffect)((() => {
-         function ff(ff) {
-           "Escape" === ff.key && (ff.stopPropagation(), sf())
-         }
-         return window.addEventListener("keydown", ff, !0), () => {
-           window.removeEventListener("keydown", ff, !0)
-         }
-       }), [sf]);
-       const {
-         selected: Xf
-       } = Df, of = (0, ef.useRef)(null), Cf = (0, ef.useRef)(null), [wf, Uf] = (0, ef.useState)(!1);
-       (0, XI.d)(Cf, !wf);
-       const [Jf, rf] = (0, ef.useState)(null), [Of, kf] = (0, ef.useState)([]), [Kf, lf] = rt(), Bf = (0, ef.useRef)(Df.selected);
-       Bf.current = Df.selected;
-       const Qf = (0, ef.useRef)({}),
- ... (128 more removed lines; see GitHub link above)
+           if (Ex.done) break;
+           Bx(), Gx.push(Ex.value)
```

#### 62. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L2182-L2353` → after: `L783-L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L783-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L783-L795) · [Before (L2182-L2353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L2182-L2353)

```diff
-       })
-     }
-     const rI = ff => `${Math.round(100*ff)}%`;
- 
-     function TI(ff) {
-       let {
-         info: tf,
-         tuple: If,
-         props: ef
-       } = ff;
-       const {
-         t: Lf
-       } = (0, bf.B)();
-       return (0, Tf.jsx)(uf.k, {
-         name: Lf("hudLayout:size"),
-         min: lf.h,
- ... (156 more removed lines; see GitHub link above)
+         if (wx = !0, Gx.end(), await Gx.decoded, ox(), Sx !== Ex) throw new Error(`${xx} ended before its module did`)
+       } catch (Xx) {
+         throw Yx(Xx), nx(Xx), Xx
+       }
+       Gx.terminate();
+       try {
+         Rx(Zx, px, [])
+       } catch {}
+       const Fx = await hx;
+       return void 0 !== fx && await (0, rx.w)(xx, new rx.k(Tx), {
+         sha256: fx.sha256,
+         onMismatch: () => {}
+       }), Fx
```

#### 63. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L2357-L2419` → after: `L799-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L799-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L799-L801) · [Before (L2357-L2419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L2357-L2419)

```diff
-       let {
-         preview: tf,
-         quick: If,
-         onFullScreen: Lf,
-         resting: nf,
-         onSidePanel: Ef
-       } = ff;
-       const {
-         t: af
-       } = (0, bf.B)(), sf = zI(), Df = (0, ef.useRef)(null), {
-         width: zf
-       } = (0, gf.b)(Df), uf = Math.floor(sf.width * Math.min(1, tf.maxHeight / sf.height)), Xf = zf - uf - 12, of = Xf >= 130, Cf = zf > 0;
-       (0, ef.useEffect)((() => {
-         Cf && Ef(of)
-       }), [Cf, of, Ef]);
-       const wf = (0, pf.z)(of ? uf : zf, sf.width, sf.height, tf.maxHeight),
- ... (47 more removed lines; see GitHub link above)
+       try {
+         (0, rx.R)(xx.cancel())
+       } catch {}
```

#### 64. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L2421-L2427` → after: `L803-L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L803-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L803-L805) · [Before (L2421-L2427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L2421-L2427)

```diff
-     var KI = If(6206),
-       lI = If(4004),
-       BI = If(3942);
-     const QI = ff => {
-       const tf = ft.q * ("sides" === ff ? window.innerWidth : window.innerHeight);
-       return Math.min(64, 2 * Math.floor(tf / 2))
-     };
+     const Fx = ".zst.bin",
+       Xx = 1e3;
+     let qx = !1;
```

#### 65. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L2429-L2431` → after: `L807-L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L807-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L807-L808) · [Before (L2429-L2431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L2429-L2431)

```diff
-     function YI(ff, tf, If) {
-       const [bf, ef, Lf, nf] = ff;
-       return "sides" === tf ? [bf, If, Lf, If] : [If, ef, If, nf]
+     function gx() {
+       qx = !0
```

#### 66. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L2433-L2434` → after: `L810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L810) · [Before (L2433-L2434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L2433-L2434)

```diff
-     const AI = [null, null, null, null],
-       SI = ff => `${ff}px`;
+     let Vx = null;
```

#### 67. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L2437-L2511` → after: `L813-L818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L813-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L813-L818) · [Before (L2437-L2511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L2437-L2511)

```diff
-       let {
-         safe: tf,
-         onPreview: If,
-         onCommit: Lf
-       } = ff;
-       const {
-         t: nf
-       } = (0, bf.B)(), Ef = (0, ft.B)(null !== tf && void 0 !== tf ? tf : AI, window.innerWidth, window.innerHeight, mt(document).map(Math.round)), af = (0, ef.useRef)(null !== tf && void 0 !== tf ? tf : AI);
-       af.current = null !== tf && void 0 !== tf ? tf : AI;
-       const sf = ff => {
-         const tf = Math.min(QI(ff), "sides" === ff ? Math.max(Ef[1], Ef[3]) : Math.max(Ef[0], Ef[2]));
-         return (0, Tf.jsx)(uf.k, {
-           name: nf("sides" === ff ? "hudLayout:safeSides" : "hudLayout:safeEnds"),
-           min: 0,
-           max: QI(ff),
-           step: 2,
- ... (59 more removed lines; see GitHub link above)
+       return Vx ??= function() {
+         const xx = new Map,
+           Ex = "bloxd_wasm_webgpu:5978854,bloxd_wasm_webgl:6375528,bloxd_wasm_webgl1:5221617,bloxd_wasm_workers:222024,bloxd_wasm_models:479401,bloxd_wasm_client:3847125";
+         for (const Hx of Ex?.split(",") ?? []) {
+           const [Ex = "", Kx] = Hx.split(":"), rx = Number(Kx);
+           Number.isInteger(rx) && rx > 0 && xx.set(Ex, rx)
```

#### 68. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L2513-L2732` → after: `L820-L849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L820-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L820-L849) · [Before (L2513-L2732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L2513-L2732)

```diff
-       }(nf, af), [of, Cf] = (0, ef.useState)([]), [wf, Uf] = (0, ef.useState)(null), [Jf, rf] = rt(), Of = (0, ef.useCallback)(((ff, tf, If) => {
-         Cf(tf), rf(If);
-         const bf = Object.keys(ff);
-         Uf((ff => (null === ff || void 0 === ff ? void 0 : ff.size) === bf.length && bf.every((tf => ff.has(tf))) ? ff : new Set(bf)))
-       }), [rf]), {
-         gameState: Kf
-       } = (0, sf.m)(["gameState"]), Qf = (0, lI.g)(), Af = (0, BI.p)(), [Sf] = (0, ef.useState)((() => {
-         var ff, tf, If, bf;
-         return "inGame" === Kf ? (0, bt.x)(document, Qf, {
-           rightOfCamera: null !== (ff = null === (tf = Af.rightOfCamera) || void 0 === tf ? void 0 : tf.icon) && void 0 !== ff ? ff : null,
-           leftEnd: null !== (If = null === (bf = Af.leftEnd) || void 0 === bf ? void 0 : bf.icon) && void 0 !== If ? If : null
-         }) : bt.c
-       })), Vf = (0, ef.useRef)(null), Rf = (0, ef.useRef)(null), Pf = function(ff) {
-         const [tf, If] = (0, ef.useState)((() => .4 * window.innerHeight));
-         return (0, ef.useLayoutEffect)((() => {
-           var tf;
- ... (204 more removed lines; see GitHub link above)
+         return xx
+       }(), Vx.get(xx)
+     }
+     async function lx(xx, Ex) {
+       let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const fx = Ix(xx.name);
+       if (void 0 === fx) return kx(await Mx(xx, Ex, Hx), "cold-wasm");
+       const cx = nx && !qx ? new Gx : null;
+       let Tx;
+       try {
+         if ((0, ox.e)(xx.url()) && await async function(xx) {
+             const Ex = new AbortController;
+             let Hx;
+             const Kx = (0, vx.g)((xx => {
+               Hx = setTimeout((() => {
+                 Ex.abort(), xx(null)
+ ... (14 more added lines; see GitHub link above)
```

#### 69. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L2734-L2752` → after: `L851-L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L851-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L851-L856) · [Before (L2734-L2752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L2734-L2752)

```diff
-           }), (0, Tf.jsx)(uf.k, {
-             name: ff("hudLayout:opacity"),
-             min: lf.e,
-             max: 1,
-             step: .05,
-             initValue: tf.hudKeyOpacity,
-             format: ff => `${Math.round(100*ff)}%`,
-             circleInfoText: ff("hudLayout:opacityInfo"),
-             onChange: ff => {
-               var tf;
-               null === (tf = Vf.current) || void 0 === tf || tf.setKeyStyle({
-                 hudKeyOpacity: ff
-               })
-             },
-             onChangeComplete: ff => {
-               (0, lf.T)(ff), (0, kf.reportAnalyticsClick)({
- ... (3 more removed lines; see GitHub link above)
+           }(xx.url())) return cx?.stop(), await async function(xx, Ex, Hx, rx) {
+           let vx = !1;
+           const ox = Hx && {
+             sha256: Hx.sha256,
+             onMismatch: () => {
+               vx = !0
```

#### 70. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L2754-L2770` → after: `L858-L871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L858-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L858-L871) · [Before (L2754-L2770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L2754-L2770)

```diff
-           }), (0, Tf.jsx)(JI, {
-             colour: tf.hudKeyColour,
-             previewApi: Vf
-           })]
-         }), (0, Tf.jsx)(df.V, {
-           className: "HudLayoutResetAll",
-           analyticsClick: {
-             id: "hud_layout.reset_all"
-           },
-           onClick: () => {
-             !async function() {
-               const ff = Yf.NotificationProvider.showPromptPopup({
-                 title: "hudLayout:resetAllTitle",
-                 subtitle: "hudLayout:resetAllSubtitle",
-                 confirmText: "hudLayout:resetAllConfirm",
-                 cancelText: "general:cancel",
- ... (1 more removed lines; see GitHub link above)
+           };
+           try {
+             return kx(await Mx(xx, ox, {
+               ...rx,
+               reloadOnMismatch: !1
+             }), "warm")
+           } catch (fx) {
+             const ox = await Jx(xx, Ex, Hx, null);
+             if (null === ox) {
+               if (!vx) throw fx;
+               console.warn(`${(0,Kx.g)(fx)}: downloading it again past the HTTP cache`);
+               const Ex = await Mx(xx, Hx, {
+                 ...rx,
+                 reload: !0
```

#### 71. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L2772-L3011` → after: `L873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L873) · [Before (L2772-L3011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L2772-L3011)

```diff
-               !0 === await ff.getResult() && (0, lf.Q)()
-             }()
-           },
-           children: ff("hudLayout:resetAll")
-         })]
-       })
-     }
-     const PI = 350;
-     const yI = [function() {
-       const {
-         t: ff
-       } = (0, bf.B)(), [tf, If] = (0, ef.useState)(!1), Lf = (0, ef.useRef)(null);
-       return (0, ef.useEffect)((() => {
-         var ff;
-         tf && (null === (ff = Lf.current) || void 0 === ff || ff.scrollIntoView({
-           block: "start",
- ... (224 more removed lines; see GitHub link above)
+               return Hx?.onReloaded?.(), kx(Ex, "warm-reloaded")
```

#### 72. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L3013-L3070` → after: `L875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L875) · [Before (L3013-L3070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L3013-L3070)

```diff
-           })
-         }) : null, tf && (0, Tf.jsx)(mI, {}), (tf || Of) && (0, Tf.jsx)(GI, {}), Cf && (0, Tf.jsx)(uf.e, {
-           label: ff("settingsMenu:ezBridging"),
-           checked: If.ezBridging,
-           onClick: ff => {
-             sf.c.setClientEscMenuOptions({
-               ezBridging: ff
-             })
-           },
-           circleInfoText: ff("settingsMenu:ezBridgingInfo")
-         }), Jf && (0, Tf.jsx)(uf.e, {
-           label: ff("settingsMenu:ezTowering"),
-           checked: If.ezTowering,
-           onClick: ff => {
-             sf.c.setClientEscMenuOptions({
-               ezTowering: ff
- ... (42 more removed lines; see GitHub link above)
+             return console.warn(`${xx.url().href} from the HTTP cache failed: ${(0,Kx.g)(fx)}: loaded its copy instead`), (0, Bx.i)(xx), kx(ox, vx ? "warm-refused" : "warm-broken")
```

#### 73. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L3072-L3151` → after: `L877-L880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L877-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L877-L880) · [Before (L3072-L3151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L3072-L3151)

```diff
-         }), !(0, Df.isMobile)() && (0, Tf.jsxs)("div", {
-           className: "ControlsContainer",
-           children: [(0, Tf.jsx)("div", {
-             className: "SliderText",
-             children: ff("settingsMenu:keyBindings")
-           }), Lf.f.map((tf => (0, Tf.jsx)(MI, {
-             title: ff(tf.name.translationKey, tf.name.params),
-             defaultOpen: Lf.j.has(tf.id),
-             children: tf.actions.map((ff => (0, Tf.jsx)(WI, {
-               noaAction: ff,
-               forceUpdate: rf,
-               clashesWith: tf.clashesWith,
-               showPadGlyph: Of
-             }, ff)))
-           }, tf.name.translationKey))), (0, Tf.jsx)(df.V, {
-             className: "ResetBindingsButton",
- ... (64 more removed lines; see GitHub link above)
+         }(xx, fx, Ex, Hx);
+         Tx = await Jx(xx, fx, Ex, cx)
+       } finally {
+         cx?.stop()
```

#### 74. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L3153-L3251` → after: `L882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L882) · [Before (L3153-L3251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L3153-L3251)

```diff
-       Qf.length > 0 && (Bf = Df("controls:sharedBindingsWarning") + " ", Bf += Qf.join(", "));
-       const Af = () => {
-           Xf(!1), rf(null), Uf("controls:clickToEnterNewBinding"), kf(null)
-         },
-         Sf = () => "BindingInput_" + tf;
-       return (0, Tf.jsxs)("div", {
-         className: af()("ControlRow", {
-           WarningBorder: null !== Bf
-         }),
-         children: [(0, Tf.jsxs)("div", {
-           className: "ControlRowInner",
-           children: [(0, Tf.jsxs)("div", {
-             className: "ControlName",
-             children: [Df(Lf.w[tf].translationKey, Lf.w[tf].params), sf && zf && (0, Tf.jsx)(Cf.e, {
-               glyph: zf,
-               className: "ControlPadGlyph"
- ... (83 more removed lines; see GitHub link above)
+       return null !== Tx ? ((0, Bx.l)(xx), kx(Tx, "cold-worker")) : kx(await Mx(xx, Ex, Hx), "cold-wasm")
```

#### 75. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L3253-L3353` → after: `L884-L889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L884-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L884-L889) · [Before (L3253-L3353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L3253-L3353)

```diff
-   },
-   11406: (ff, tf, If) => {
-     If.d(tf, {
-       b: () => nf
-     });
-     var bf = If(77),
-       ef = If(1686),
-       Lf = If(1474);
-     const nf = (0, bf.forwardRef)((function(ff, tf) {
-       let {
-         icon: If,
-         title: bf,
-         sub: nf,
-         expanded: Ef,
-         onClick: af
-       } = ff;
- ... (85 more removed lines; see GitHub link above)
+     async function yx(xx) {
+       const Ex = xx.url(),
+         Hx = void 0 !== Ix(xx.name);
+       Hx && (0, ox.e)(Ex) || await (0, rx.F)((Hx ? Ux(xx) : null) ?? Ex, {
+         priority: "low",
+         keep: !1
```

#### 76. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L3377-L3420` → after: `L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L894) · [Before (L3377-L3420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L3377-L3420)

```diff
-       let {
-         label: tf,
-         onClick: If,
-         checked: bf,
-         circleInfoText: ef,
-         className: Ef,
-         disabled: af,
-         note: sf
-       } = ff;
-       return (0, uf.jsxs)("div", {
-         "aria-disabled": af || void 0,
-         "data-pad-focusable": !0,
-         className: df()("SettingBox CheckboxContainer", {
-           [Ef]: Ef,
-           SettingBoxDisabled: af
-         }),
- ... (28 more removed lines; see GitHub link above)
+       return !qx && nx && dx() ? `${xx.url().href}${Fx}` : null
```

#### 77. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L3423-L3501` → after: `L897-L902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L897-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L897-L902) · [Before (L3423-L3501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L3423-L3501)

```diff
-     function of(ff) {
-       let {
-         name: tf,
-         onChange: If,
-         min: ef,
-         max: Lf,
-         step: Ef,
-         initValue: af,
-         circleInfoText: sf,
-         format: Df,
-         formatLabel: zf = Df,
-         className: Xf,
-         padStep: of,
-         disabled: Cf = !1,
-         selectableMax: wf,
-         cappedNote: Jf,
- ... (63 more removed lines; see GitHub link above)
+     function kx(xx, Ex) {
+       return {
+         __proto__: null,
+         module: xx,
+         path: Ex
+       }
```

#### 78. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L3504-L3590` → after: `L905-L910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L905-L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L905-L910) · [Before (L3504-L3590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L3504-L3590)

```diff
-     function Uf(ff) {
-       let {
-         value: tf,
-         min: If,
-         max: Lf,
-         step: nf,
-         onChange: Ef,
-         orientation: af,
-         reverse: df,
-         setIsChanging: sf,
-         tooltip: Df,
-         labels: Xf,
-         handleLabel: of,
-         format: Uf,
-         onChangeStart: Jf,
-         onChangeComplete: rf,
- ... (71 more removed lines; see GitHub link above)
+     function Mx(xx, Ex, Hx) {
+       return void 0 === Ix(xx.name) ? (0, rx.E)(xx.url(), Ex, Hx) : (0, rx.E)(xx.url(), Ex, {
+         ...Hx,
+         hideThen: !0,
+         onDownloaded: () => {
+           (0, ox.l)(xx.url()), Hx.onDownloaded?.()
```

#### 79. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L3625-L3756` → after: `L914-L920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L914-L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/177.js#L914-L920) · [Before (L3625-L3756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/177.js#L3625-L3756)

```diff
-     async function Jf() {
-       const ff = sf.NotificationProvider.showPromptPopup({
-         title: "settingsMenu:reloadPagePopupTitle",
-         subtitle: "settingsMenu:reloadPagePopupSubtitle",
-         confirmText: "settingsMenu:reloadPagePopupConfirm",
-         confirmTooltip: "",
-         cancelText: "general:cancel",
-         cancelTooltip: ""
-       });
-       !0 === await ff.getResult() && (0, Df.reloadBloxd)()
-     }
- 
-     function rf(ff) {
-       let {
-         label: tf,
-         options: If,
- ... (116 more removed lines; see GitHub link above)
+     async function Jx(xx, Ex, Hx, vx) {
+       const Bx = Ux(xx);
+       if (null === Bx) return null;
+       try {
+         return await (0, rx.$)(Bx, ((xx, Kx, rx) => wx(Bx, Ex, xx, Kx, rx, Hx, vx)))
+       } catch (ox) {
+         return console.warn(`${(0,Kx.g)(ox)}: loading ${xx.url().href} instead`), null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/178.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/178.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2)

#### 1. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/178.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/178.js#L4)

```diff
-   8842: (ff, tf, If) => {
+   37257: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/178.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/178.js#L6)

```diff
-       encodeBinaryMessageWithMetricsCookies: () => ef
+       d: () => ox,
+       e: () => Bx
```

#### 3. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L8` → after: `L9-L5364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L9-L5364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/178.js#L9-L5364) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/178.js#L8)

```diff
-     var bf = If(3149);
+     var Kx = Hx(911),
+       rx = Hx(792),
+       vx = Hx(37263);
+ 
+     function Bx() {
+       var xx, Ex, Hx;
+       return null !== (xx = (0, Kx.m)(null !== (Ex = null === (Hx = (0, rx.k)()) || void 0 === Hx ? void 0 : Hx.renderer) && void 0 !== Ex ? Ex : null, (0, rx.i)())) && void 0 !== xx ? xx : "unknown"
+     }
+ 
+     function ox(xx, Ex, Hx, Kx, rx) {
+       const Bx = null === Ex ? "untimed" : `${Math.round(Ex)} ms`;
+       return `frames stalled, ${Hx}, gpu ${(0,vx.d)(rx)}, blocking ${Bx}, drawn ${Math.round(xx)} ms apart, timers ${Kx.timers}, timer gap ${Math.round(Kx.longestGapMs)} ms`
+     }
+   },
+   11689: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+ ... (5340 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L11` → after: `L5367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R5367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L5367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/178.js#L5367) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/178.js#L11)

```diff
-       return bf.f.toBuffer(ff)
+       return xx.replace(/\s*\n\s*/g, " / ").slice(0, ox)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/179.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/179.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14)

#### 1. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L4` → after: `L4-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L4-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/179.js#L4-L245) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/179.js#L4)

```diff
-   8858: (ff, tf, If) => {
+   9058: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       c: () => nx,
+       d: () => wx,
+       h: () => Ax,
+       j: () => tx
+     });
+     var Kx = Hx(5298);
+     const rx = 8,
+       vx = 3,
+       Bx = 1,
+       ox = 2,
+       fx = 4,
+       cx = 8,
+       Tx = 16,
+       px = 32,
+ ... (226 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L6-L8` → after: `L247-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L247-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/179.js#L247-L277) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/179.js#L6-L8)

```diff
-       BloxdDiscordSDK: () => Cf,
-       DiscordLoginCancelledError: () => of,
-       discordPopupTimeoutMs: () => Xf
+       SHADER_PACK_BUILT_IN_PRESETS: () => rx.c,
+       SHADER_PACK_INPUTS_BINDING: () => Bx.b,
+       SHADER_PACK_INPUTS_GROUP: () => Bx.f,
+       SHADER_PACK_INPUTS_SIZE: () => Bx.j,
+       SHADER_PACK_INPUTS_VAR: () => Bx.n,
+       SHADER_PACK_MODES: () => Bx.r,
+       SHADER_PACK_NOISE_BINDINGS: () => Bx.s,
+       SHADER_PACK_NOISE_SIZE: () => Bx.u,
+       SHADER_PACK_PROGRAMS: () => Kx.e,
+       SHADER_PACK_SCENE_DEPTH_BINDING: () => Bx.x,
+       SHADER_PACK_SKY_BINDINGS: () => Bx.B,
+       SHADER_PACK_SUN_SHADOW_BINDINGS: () => Bx.E,
+       SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => Bx.I,
+       SHADER_PACK_TEXTURES_BINDING: () => Bx.J,
+       SKY_ACCESSOR: () => Kx.i,
+       SKY_DEFAULT_ACCESSOR: () => Kx.j,
+ ... (15 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L10-L145` → after: `L279-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L279-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/179.js#L279-L282) · [Before (L10-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/179.js#L10-L145)

```diff
-     var bf = If(723),
-       ef = If(433),
-       Lf = If(1303),
-       nf = If(1323),
-       Ef = If.n(nf),
-       af = If(1387),
-       df = If(36),
-       sf = If(730),
-       Df = If(2307),
-       zf = If(1641),
-       uf = If(1395);
-     const Xf = 6e5;
-     class of extends Error {
-       constructor() {
-         super(...arguments), this.name = Lf.discordLoginCancelledErrorName
-       }
- ... (120 more removed lines; see GitHub link above)
+     var Kx = Hx(5298),
+       rx = Hx(5295),
+       vx = Hx(9058),
+       Bx = Hx(40124)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/180.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/180.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19)

#### 1. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L4` → after: `L4-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L4-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/180.js#L4-L64) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/180.js#L4)

```diff
-   8870: (ff, tf, If) => {
+   37215: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       compilePagePack: () => Tx,
+       prefetchCompiler: () => fx,
+       reconcileHint: () => cx
+     });
+     var Kx = Hx(9037),
+       rx = Hx(9076),
+       vx = Hx(5339),
+       Bx = Hx(9060),
+       ox = Hx(9069);
+ 
+     function fx() {
+       (0, Kx.loadPageShaderPackCompiler)()
+     }
+     async function cx() {
+ ... (45 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L7` → after: `L67-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L67-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/180.js#L67-L68) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/180.js#L7)

```diff
-       c: () => Ef
+       c: () => Px,
+       g: () => px
```

#### 3. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L9-L11` → after: `L70-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L70-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/180.js#L70-L76) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/180.js#L9-L11)

```diff
-     var bf = If(99);
-     const ef = "AW-16469618203",
-       Lf = !(0, bf.isMobileApp)();
+     var Kx = Hx(5283),
+       rx = Hx(9069),
+       vx = Hx(9076),
+       Bx = Hx(5339),
+       ox = Hx(776);
+     const fx = 100,
+       cx = ["Not implemented as constant expression", "invalid `switch` case selector value"];
```

#### 4. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L13-L14` → after: `L78-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L78-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/180.js#L78-L90) · [Before (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/180.js#L13-L14)

```diff
-     function nf() {
-       Lf && window.gtag("config", ef)
+     function Tx(xx) {
+       var Ex;
+       const Hx = null !== (Ex = xx.warnings) && void 0 !== Ex ? Ex : [],
+         Kx = xx.errors.length > 0 && 0 === xx.moreErrors && xx.errors.every((xx => null !== xx.file && cx.some((Ex => xx.message.includes(Ex))) && Hx.some((Ex => Ex.file === xx.file && Ex.line === xx.line))));
+       return Kx ? {
+         forWarnings: Kx,
+         errors: Hx,
+         warnings: []
+       } : {
+         forWarnings: Kx,
+         errors: xx.errors,
+         warnings: Hx
+       }
```

#### 5. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L17-L20` → after: `L93-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L93-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/180.js#L93-L95) · [Before (L17-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/180.js#L17-L20)

```diff
-     function Ef() {
-       Lf && (window.gtag ? window.gtag("event", "conversion", {
-         send_to: `${ef}/ipUBCJKWoJUZEJvcqa09`
-       }) : console.error("window.gtag not defined"))
+     function px(xx, Ex, Hx) {
+       let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, ox.z)();
+       return hx(xx, xx.Zk(Ex, (0, Bx.shaderPackTextures)()), Hx, Kx)
```

#### 6. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L22-L46` → after: `L97-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L97-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/180.js#L97-L105) · [Before (L22-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/180.js#L22-L46)

```diff
-   },
-   8867: (ff, tf, If) => {
-     If.r(tf), If.d(tf, {
-       BloxdFirebaseSdk: () => uf
-     });
-     var bf = If(1364),
-       ef = If(5273),
-       Lf = If(8870),
-       nf = If(109),
-       Ef = If(99),
-       af = If(2078),
-       df = If(2577);
-     const sf = {
-       apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
-       authDomain: "bloxd-ee1aa.firebaseapp.com",
-       projectId: "bloxd-ee1aa",
- ... (9 more removed lines; see GitHub link above)
+     async function hx(xx, Ex, Hx, rx) {
+       if (Ex.errors.length > 0) return Zx(xx, Ex.errors, Ex);
+       const vx = await
+       function(xx) {
+         return (0, ox.e)(xx, "validate the shader pack")
+       }(rx);
+       if (!vx) return null;
+       if (void 0 !== Hx && (0, Kx.n)(Hx)) return Zx(xx, [], Ex);
+       const Bx = await async function(xx) {
```

#### 7. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L48` → after: `L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/180.js#L107) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/180.js#L48)

```diff
-           return await uf.setupInternal()
+           return await xx.requestDevice()
```

#### 8. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L50` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/180.js#L109) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/180.js#L50)

```diff
-           return console.error("Failed to setup Firebase SDK:", ff), null
+           return console.error("Couldn't get a WebGPU device to validate the shader pack.", Ex), null
```

#### 9. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L53-L57` → after: `L143-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L143-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/180.js#L143-L153) · [Before (L53-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/180.js#L53-L57)

```diff
-       static async setupInternal() {
-         const ff = await Promise.all([If.e(305), If.e(304)]).then((() => If(41817))),
-           tf = await Promise.all([If.e(305), If.e(306)]).then((() => If(41850))),
-           Xf = await Promise.all([If.e(305), If.e(307)]).then((() => If(41853))),
-           of = ff.initializeApp({
+     }
+     async function Px(xx, Ex) {
+       var Hx, Kx;
+       let fx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => Ex.Zk((0, vx.storedShaderPackFiles)(xx), (0, Bx.shaderPackTextures)());
+       if (!(0, vx.shaderPackNeedsCheck)(xx, Ex) || (0, vx.isOtherApiVersion)(xx) || null !== (Hx = xx.validation) && void 0 !== Hx && Hx.failedInGame) return xx;
+       const cx = await hx(Ex, fx(), (0, rx.shippedPresetOf)(xx), (0, ox.z)());
+       if (!cx) return xx;
+       const Tx = !1 === (null === (Kx = xx.validation) || void 0 === Kx ? void 0 : Kx.ok) && !xx.validation.fromRecheck,
+         px = {
+           ...xx,
+           validation: Tx ? cx : {
```

#### 10. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L59-L86` → after: `L155-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/180.js#L155-L156) · [Before (L59-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/180.js#L59-L86)

```diff
-             measurementId: ef.bloxdGa4MeasurementId
-           });
-         (0, ef.setUpGtag)(), window.gtag("config", ef.bloxdGa4MeasurementId), (0, ef.markBloxdGa4Configured)(), (0, Lf.b)();
-         const Cf = tf.getAnalytics(of),
-           wf = {
-             portal: nf.currentUrl.getSearchParam("portal") || "root",
-             loggedIn: !1
-           };
-         tf.setUserProperties(Cf, wf);
-         const Uf = Xf.initializeAuth(of, {
-           persistence: [Xf.indexedDBLocalPersistence, Xf.browserLocalPersistence, Xf.browserSessionPersistence],
-           popupRedirectResolver: (0, Ef.isMobileApp)() ? void 0 : Xf.browserPopupRedirectResolver
-         });
-         Xf.useDeviceLanguage(Uf);
-         const Jf = new Xf.GoogleAuthProvider;
-         Jf.setCustomParameters({
- ... (12 more removed lines; see GitHub link above)
+             fromRecheck: !0
+           }
```

#### 11. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L88-L180` → after: `L158-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L158-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/180.js#L158-L168) · [Before (L88-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/180.js#L88-L180)

```diff
-         window.gtag("set", {
-           cookie_flags: "SameSite=None;Secure"
-         }), await new Promise((ff => {
-           const tf = Xf.onIdTokenChanged(Uf, (If => {
-             tf(), ff()
-           }))
-         }));
-         class kf extends uf {
-           setUserProperties(ff) {
-             tf.setUserProperties(Cf, ff)
-           }
-           onIdTokenChanged(ff) {
-             Xf.onIdTokenChanged(Uf, ff)
-           }
-           canSignIn() {
-             return !0
- ... (77 more removed lines; see GitHub link above)
+       return await (0, vx.replaceShaderPack)(xx, px, Ex) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), px
+     }
+ 
+     function Zx(xx, Ex, Hx) {
+       return {
+         headerVersion: (0, vx.pageShaderPackValidationVersion)(xx),
+         ok: 0 === Ex.length,
+         errors: Ex.slice(0, fx),
+         moreErrors: Math.max(0, Ex.length - fx),
+         offInStrict: Hx.offInStrict,
+         warnings: Hx.warnings
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/181.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/181.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8)

#### 1. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/181.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/181.js#L4-L6)

```diff
-   8879: (ff, tf, If) => {
-     If.r(tf), If.d(tf, {
-       BloxdDiscordActivitySdk: () => kf
+   42008: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => hx,
+       installListedShaderPack: () => px
```

#### 2. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L8-L55` → after: `L9-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L9-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/181.js#L9-L21) · [Before (L8-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/181.js#L8-L55)

```diff
-     var bf = If(8881),
-       ef = If(433),
-       Lf = If(730),
-       nf = If(2142),
-       Ef = If(1628),
-       af = If(22),
-       df = If(1395),
-       sf = If(120),
-       Df = If(1379),
-       zf = If(1431),
-       uf = If(2819);
-     const Xf = {
-         Minigames: "Playing",
-         Puzzle: "Solving",
-         Escape: "Escaping",
-         Parkour: "Parkouring",
- ... (32 more removed lines; see GitHub link above)
+     var Kx = Hx(8978),
+       rx = Hx(5315),
+       vx = Hx(1404),
+       Bx = Hx(9037),
+       ox = Hx(5312),
+       fx = Hx(5307),
+       cx = Hx(9076),
+       Tx = Hx(9060);
+     async function px(xx) {
+       const Ex = await (0, Bx.loadPageShaderPackCompiler)();
+       if (null === Ex) return {
+         kind: "failed",
+         reason: "compiler"
```

#### 3. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L57-L89` → after: `L23-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L23-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/181.js#L23-L26) · [Before (L57-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/181.js#L57-L89)

```diff
-     async function Cf() {
-       const ff = (0, Ef.c)(),
-         {
-           verb: tf,
-           title: If
-         } = await async function(ff) {
-           var tf;
-           const If = "Playing";
-           if ((0, Lf.D)(ff)) return {
-             verb: If,
-             title: "Bloxd"
-           };
-           const bf = (0, sf.p)(ff);
-           var ef;
-           if (null !== bf) return {
-             verb: null !== (ef = of [ff]) && void 0 !== ef ? ef : Xf[bf.type],
- ... (17 more removed lines; see GitHub link above)
+       const Hx = await hx(xx, Ex);
+       return "failed" === Hx.kind ? Hx : await (0, cx.saveShaderPack)(Hx.stored, Ex) ? ((0, fx.i)(), Hx) : {
+         kind: "failed",
+         reason: "save"
```

#### 4. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L92-L102` → after: `L29-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L29-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/181.js#L29-L34) · [Before (L92-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/181.js#L92-L102)

```diff
-     var wf = If(254);
-     class Uf {
-       constructor(ff, tf, If) {
-         this.fetchCount = ff, this.subscribeToCount = tf, this.onChange = If, this.count = null
-       }
-       async start() {
-         this.subscribeToCount((ff => {
-           this.set(ff)
-         })).catch((ff => {
-           console.error("Failed to follow the Discord Activity's participants:", ff)
-         }));
+     async function hx(xx, Ex) {
+       const Hx = await async function(xx) {
+         let {
+           packId: Ex,
+           sourceHash: Hx
+         } = xx;
```

#### 5. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L104-L105` → after: `L36-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L36-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/181.js#L36-L43) · [Before (L104-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/181.js#L104-L105)

```diff
-           const ff = await this.fetchCount();
-           null === this.count && (this.count = ff)
+           const xx = await fetch(`${vx.clientSideServerUrls.s3Url}/${(0,Kx.R)(Ex,Hx)}`, {
+             headers: {
+               Accept: "application/json"
+             }
+           });
+           if (!xx.ok) return console.error(`Failed to download shader pack ${Ex} (${xx.status})`), null;
+           const rx = await xx.json();
+           return "object" !== typeof rx || null === rx ? (console.error(`Shader pack ${Ex}'s source isn't an object`), null) : rx
```

#### 6. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L107` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/181.js#L45) · [Before (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/181.js#L107)

```diff
-           console.error("Failed to get the Discord Activity's participants:", ff)
+           return console.error(`Failed to download shader pack ${Ex}`, rx), null
```

#### 7. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L109-L114` → after: `L47-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L47-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/181.js#L47-L82) · [Before (L109-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/181.js#L109-L114)

```diff
-       }
-       getCount() {
-         return this.count
-       }
-       set(ff) {
-         ff !== this.count && (this.count = ff, this.onChange())
+       }(xx);
+       if (null === Hx) return {
+         kind: "failed",
+         reason: "download"
+       };
+       const {
+         apiVersion: Bx,
+         keepCircleShadows: fx
+       } = Hx;
+       if (!(0, ox.f)(Bx)) return {
+         kind: "failed",
+         reason: "apiVersion"
+       };
+       const px = (0, rx.y)(Hx.files);
+       if ("string" === typeof px) return console.error(`A listed shader pack breaks the pack rules: ${px}`), {
+         kind: "failed",
+ ... (20 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L117-L156` → after: `L85-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L85-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/181.js#L85-L111) · [Before (L117-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/181.js#L117-L156)

```diff
-     var Jf = If(2313);
-     class rf {
-       constructor(ff) {
-         this.discordSdk = ff
-       }
-       async getSkus() {
-         const {
-           skus: ff
-         } = await (0, Jf.d)("getSkus", this.discordSdk.commands.getSkus()), tf = zf.f.get().getCurrentLanguageCode();
-         return ff.map((ff => {
-           let {
-             id: If,
-             price: ef
-           } = ff;
-           return {
-             id: If,
- ... (24 more removed lines; see GitHub link above)
+   },
+   9060: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       b: () => Tx,
+       c: () => Px,
+       g: () => px
+     });
+     var Kx = Hx(5283),
+       rx = Hx(9069),
+       vx = Hx(9076),
+       Bx = Hx(5339),
+       ox = Hx(776);
+     const fx = 100,
+       cx = ["Not implemented as constant expression", "invalid `switch` case selector value"];
+ 
+     function Tx(xx) {
+ ... (11 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L159-L179` → after: `L114-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L114-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/181.js#L114-L163) · [Before (L159-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/181.js#L159-L179)

```diff
-     var Tf = function(ff) {
-         return ff.APPLICATION_COMMANDS = "applications.commands", ff.IDENTIFY = "identify", ff.GUILDS = "guilds", ff.READ_DM_CHANNELS = "dm_channels.read", ff.WRITE_ACTIVITIES = "rpc.activities.write", ff
-       }(Tf || {}),
-       Of = function(ff) {
-         return ff[ff.PLAYING = 0] = "PLAYING", ff
-       }(Of || {});
-     class kf {
-       constructor(ff) {
-         this.discordSdk = ff, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0, this.authenticatedAccessToken = null, this.presence = null, this.participants = new Uf((async () => {
-           const {
-             participants: ff
-           } = await (0, Jf.d)("getActivityInstanceConnectedParticipants", this.discordSdk.commands.getActivityInstanceConnectedParticipants());
-           return ff.length
-         }), (ff => (0, Jf.d)("subscribe", this.discordSdk.subscribe("ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", (tf => {
-           let {
-             participants: If
- ... (5 more removed lines; see GitHub link above)
+ 
+     function px(xx, Ex, Hx) {
+       let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, ox.z)();
+       return hx(xx, xx.Zk(Ex, (0, Bx.shaderPackTextures)()), Hx, Kx)
+     }
+     async function hx(xx, Ex, Hx, rx) {
+       if (Ex.errors.length > 0) return Zx(xx, Ex.errors, Ex);
+       const vx = await
+       function(xx) {
+         return (0, ox.e)(xx, "validate the shader pack")
+       }(rx);
+       if (!vx) return null;
+       if (void 0 !== Hx && (0, Kx.n)(Hx)) return Zx(xx, [], Ex);
+       const Bx = await async function(xx) {
+         try {
+           return await xx.requestDevice()
+ ... (34 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L181-L243` → after: `L165-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L165-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/181.js#L165-L177) · [Before (L181-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/181.js#L181-L243)

```diff
-       static async setup() {
-         console.log("Setting up Discord SDK with client id", df.e.discordClientID);
-         const ff = new bf.b(df.e.discordClientID, {
-           disableConsoleLogOverride: !0
-         });
-         let tf = !1;
-         setTimeout((() => {
-           tf || (console.warn("Discord SDK took too long to initialize"), (0, nf.reloadBloxd)())
-         }), 15e3), await ff.ready(), tf = !0;
-         const If = new kf(ff);
-         return If.isMobilePlatform() ? (If.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
-           If.applyDiscordSafeAreaNotch()
-         }))) : await If.encourageHardwareAcceleration(), If
-       }
-       async encourageHardwareAcceleration() {
-         try {
- ... (47 more removed lines; see GitHub link above)
+     }
+     async function Px(xx, Ex) {
+       var Hx, Kx;
+       let fx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => Ex.Zk((0, vx.storedShaderPackFiles)(xx), (0, Bx.shaderPackTextures)());
+       if (!(0, vx.shaderPackNeedsCheck)(xx, Ex) || (0, vx.isOtherApiVersion)(xx) || null !== (Hx = xx.validation) && void 0 !== Hx && Hx.failedInGame) return xx;
+       const cx = await hx(Ex, fx(), (0, rx.shippedPresetOf)(xx), (0, ox.z)());
+       if (!cx) return xx;
+       const Tx = !1 === (null === (Kx = xx.validation) || void 0 === Kx ? void 0 : Kx.ok) && !xx.validation.fromRecheck,
+         px = {
+           ...xx,
+           validation: Tx ? cx : {
+             ...cx,
+             fromRecheck: !0
```

#### 11. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L245-L388` → after: `L179-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L179-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/181.js#L179-L190) · [Before (L245-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/181.js#L245-L388)

```diff
-         })).catch((tf => {
-           console.error(`Failed to update Discord activity rich presence with description="${ff}":`, tf)
-         }))
-       }
-       async invite(ff, tf) {
-         try {
-           return await (0, Jf.d)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
-         } catch (bf) {
-           console.log("Discord's invite dialog didn't open, so sharing a link instead:", bf)
-         }
-         const {
-           success: If
-         } = await (0, Jf.d)("shareLink", this.discordSdk.commands.shareLink({
-           message: tf,
-           custom_id: null !== ff && void 0 !== ff ? ff : void 0
-         }));
- ... (128 more removed lines; see GitHub link above)
+         };
+       return await (0, vx.replaceShaderPack)(xx, px, Ex) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), px
+     }
+ 
+     function Zx(xx, Ex, Hx) {
+       return {
+         headerVersion: (0, vx.pageShaderPackValidationVersion)(xx),
+         ok: 0 === Ex.length,
+         errors: Ex.slice(0, fx),
+         moreErrors: Math.max(0, Ex.length - fx),
+         offInStrict: Hx.offInStrict,
+         warnings: Hx.warnings
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/182.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/182.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa)

#### 1. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L4-L3980` → after: `L4-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L4-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/182.js#L4-L34) · [Before (L4-L3980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/182.js#L4-L3980)

```diff
-   8881: (ff, tf, If) => {
-     If.d(tf, {
-       b: () => yL,
-       d: () => tb,
-       h: () => Un,
-       j: () => FI
-     });
-     var bf = {};
-     If.r(bf), If.d(bf, {
-       c: () => vb,
-       k: () => Zb,
-       g: () => Gb,
-       m: () => Yb,
-       q: () => Qb,
-       r: () => De,
-       v: () => jb,
- ... (3961 more removed lines; see GitHub link above)
+   9076: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       forgetOwnShaderPack: () => ax,
+       forgetShaderPackActiveHint: () => Vx,
+       isOtherApiVersion: () => Fx,
+       isShaderPackActive: () => wx,
+       loadOwnShaderPack: () => ux,
+       pageShaderPackValidationVersion: () => Xx,
+       reconcileStoredShaderPackHint: () => gx,
+       removeShaderPack: () => Qx,
+       removeShaderPackIf: () => nx,
+       replaceShaderPack: () => tx,
+       restoreOwnShaderPack: () => Gx,
+       saveShaderPack: () => Sx,
+       saveShaderPackIfNone: () => Rx,
+       shaderPackNeedsCheck: () => qx,
+ ... (15 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L3983-L4126` → after: `L37-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L37-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/182.js#L37-L43) · [Before (L3983-L4126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/182.js#L3983-L4126)

```diff
-       let bf = 0;
-       for (let ef = 0; ef < If; ef++) {
-         const If = ff[tf + ef];
-         if (void 0 === If) break;
-         bf += If * 16 ** ef
-       }
-       return bf
-     }
- 
-     function NI(ff) {
-       const tf = [];
-       for (let If = 0; If < ff.length; If++) {
-         let bf = Number(ff[If]);
-         for (let ff = 0; bf || ff < tf.length; ff++) bf += 10 * (tf[ff] || 0), tf[ff] = bf % 16, bf = (bf - tf[ff]) / 16
-       }
-       return tf
- ... (128 more removed lines; see GitHub link above)
+       return {
+         manifest: xx.manifest,
+         files: (0, Kx.C)(xx.files),
+         validation: Ex,
+         ...Hx && {
+           listing: Hx
+         }
```

#### 3. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L4205-L4209` → after: `L48-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/182.js#L48-L51) · [Before (L4205-L4209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/182.js#L4205-L4209)

```diff
-       const tf = qt().transform((tf => {
-         const If = ff.safeParse(tf);
-         return If.success ? If.data : ff._def.defaultValue()
-       }));
-       return tf.overlayType = ff, tf
+       return Object.keys(xx.files).map((Ex => ({
+         path: Ex,
+         source: xx.files[Ex]
+       })))
```

#### 4. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L4211-L5166` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/182.js#L53) · [Before (L4211-L5166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/182.js#L4211-L5166)

```diff
-     const Lb = PI.object({
-         image_url: PI.string()
-       }).describe('Response for "INITIATE_IMAGE_UPLOAD" Command'),
-       nb = PI.object({
-         mediaUrl: PI.string().max(1024)
-       }).describe('Request for "OPEN_SHARE_MOMENT_DIALOG" Command'),
-       Eb = PI.object({
-         access_token: PI.union([PI.string(), PI.null()]).optional()
-       }).describe('Request for "AUTHENTICATE" Command'),
-       ab = PI.object({
-         access_token: PI.string(),
-         user: PI.object({
-           username: PI.string(),
-           discriminator: PI.string(),
-           id: PI.string(),
-           avatar: PI.union([PI.string(), PI.null()]).optional(),
- ... (940 more removed lines; see GitHub link above)
+     let jx = Promise.resolve();
```

#### 5. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L5169-L5244` → after: `L56-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/182.js#L56-L57) · [Before (L5169-L5244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/182.js#L5169-L5244)

```diff
-       let {
-         cmd: tf,
-         data: If
-       } = ff;
-       switch (tf) {
-         case Yb.AUTHORIZE:
-           return ke.parse(If);
-         case Yb.CAPTURE_SHORTCUT:
-           return Ve.parse(If);
-         case Yb.ENCOURAGE_HW_ACCELERATION:
-           return ve.parse(If);
-         case Yb.GET_CHANNEL:
-           return Be.parse(If);
-         case Yb.GET_CHANNELS:
-           return Qe.parse(If);
-         case Yb.GET_CHANNEL_PERMISSIONS:
- ... (60 more removed lines; see GitHub link above)
+       const Ex = jx.then(xx);
+       return jx = Ex.catch((() => {})), Ex
```

#### 6. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L5266-L5276` → after: `L60-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L60-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/182.js#L60-L64) · [Before (L5266-L5276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/182.js#L5266-L5276)

```diff
-     function qe(ff) {
-       const tf = We.parse(ff);
-       return null != tf.evt ? tf.evt === oe ? Ue.parse(tf) : function(ff) {
-         const tf = ff.evt;
-         if (!(tf in Ce)) throw new Error(`Unrecognized event type ${ff.evt}`);
-         return Te[tf].payload.parse(ff)
-       }(re.parse(tf)) : function(ff) {
-         return Object.assign(Object.assign({}, ff), {
-           data: ie(ff)
-         })
-       }(xe.passthrough().parse(tf))
+     function Sx(xx, Ex) {
+       return Yx((async () => {
+         const Hx = await Ax(xx, Ex);
+         return Hx && void 0 === xx.preset && await vx.h.removeItem(px), Hx
+       }))
```

#### 7. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L5279-L5292` → after: `L67-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L67-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/182.js#L67-L71) · [Before (L5279-L5292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/182.js#L5279-L5292)

```diff
-     function ge(ff, tf, If) {
-       let bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
-       const ef = Ab.extend({
-         cmd: OI(tf),
-         data: If
-       });
-       return async If => {
-         const Lf = await ff({
-           cmd: tf,
-           args: If,
-           transfer: bf(If)
-         });
-         return ef.parse(Lf).data
-       }
+     function dx(xx, Ex) {
+       return Yx((async () => {
+         const Hx = await (0, cx.g)(!0);
+         return !(null !== Hx && void 0 === Hx.preset && !await vx.h.setItem(px, Hx)) && (null === xx ? (await bx(), !0) : Ax(xx, Ex))
+       }))
```

#### 8. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L5296-L5309` → after: `L75-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L75-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/182.js#L75-L79) · [Before (L5296-L5309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/182.js#L5296-L5309)

```diff
-       let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
-       const If = Bb[ff].response,
-         bf = Ab.extend({
-           cmd: OI(ff),
-           data: If
-         });
-       return If => async ef => {
-         const Lf = await If({
-           cmd: ff,
-           args: ef,
-           transfer: tf(ef)
-         });
-         return bf.parse(Lf).data
-       }
+       return Yx((async () => {
+         var Ex;
+         const Hx = null !== (Ex = await vx.h.getItem(px)) && void 0 !== Ex ? Ex : null;
+         return null !== Hx && await Ax(Hx, xx) ? (await vx.h.removeItem(px), Hx) : null
+       }))
```

#### 9. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L5311-L5400` → after: `L81-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L81-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/182.js#L81-L83) · [Before (L5311-L5400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/182.js#L5311-L5400)

```diff
-     const Fe = ff => ge(ff, Yb.AUTHORIZE, ke),
-       He = ff => ge(ff, Yb.CAPTURE_LOG, Oe),
-       fL = ff => ge(ff, Yb.ENCOURAGE_HW_ACCELERATION, ve),
-       tL = ff => ge(ff, Yb.GET_CHANNEL, Be),
-       IL = ff => ge(ff, Yb.GET_ENTITLEMENTS_EMBEDDED, Pe),
-       bL = ff => ge(ff, Yb.GET_SKUS_EMBEDDED, Re),
-       eL = ff => ge(ff, Yb.GET_CHANNEL_PERMISSIONS, Ne),
-       LL = ff => ge(ff, Yb.GET_PLATFORM_BEHAVIORS, Ze),
-       nL = ff => ge(ff, Yb.OPEN_EXTERNAL_LINK, Ge),
-       EL = ff => ge(ff, Yb.OPEN_INVITE_DIALOG, Oe);
-     vb.wz({
-       state: !0,
-       state_url: !0,
-       details: !0,
-       details_url: !0,
-       timestamps: !0,
- ... (74 more removed lines; see GitHub link above)
+     async function ux() {
+       var xx;
+       return null !== (xx = await vx.h.getItem(px)) && void 0 !== xx ? xx : null
```

#### 10. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L5411-L5624` → after: `L86-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/182.js#L86-L89) · [Before (L5411-L5624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/182.js#L5411-L5624)

```diff
-     function jL(ff, tf, If) {
-       if (YL.randomUUID && !tf && !ff) return YL.randomUUID();
-       const bf = (ff = ff || {}).random ?? ff.rng?.() ?? function() {
-         if (!AL) {
-           if ("undefined" === typeof crypto || !crypto.getRandomValues) throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
-           AL = crypto.getRandomValues.bind(crypto)
-         }
-         return AL(SL)
-       }();
-       if (bf.length < 16) throw new Error("Random bytes length must be >= 16");
-       return bf[6] = 15 & bf[6] | 64, bf[8] = 63 & bf[8] | 128,
-         function(ff) {
-           let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-           return (VL[ff[tf + 0]] + VL[ff[tf + 1]] + VL[ff[tf + 2]] + VL[ff[tf + 3]] + "-" + VL[ff[tf + 4]] + VL[ff[tf + 5]] + "-" + VL[ff[tf + 6]] + VL[ff[tf + 7]] + "-" + VL[ff[tf + 8]] + VL[ff[tf + 9]] + "-" + VL[ff[tf + 10]] + VL[ff[tf + 11]] + VL[ff[tf + 12]] + VL[ff[tf + 13] … [truncated]
-         }(bf)
-     }
- ... (198 more removed lines; see GitHub link above)
+     function ax() {
+       return Yx((async () => {
+         await vx.h.removeItem(px)
+       }))
```

#### 11. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L5640-L5649` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/182.js#L93) · [Before (L5640-L5649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/182.js#L5640-L5649)

```diff
-       var If, bf, ef, Lf, nf, Ef, af, df, sf = ff.constructor,
-         Df = sf.precision;
-       if (!ff.s || !tf.s) return tf.s || (tf = new sf(ff)), vL ? an(tf, Df) : tf;
-       if (af = ff.d, df = tf.d, nf = ff.e, ef = tf.e, af = af.slice(), Lf = nf - ef) {
-         for (Lf < 0 ? (bf = af, Lf = -Lf, Ef = df.length) : (bf = df, ef = nf, Ef = af.length), Lf > (Ef = (nf = Math.ceil(Df / 7)) > Ef ? nf + 1 : Ef + 1) && (Lf = Ef, bf.length = 1), bf.reverse(); Lf--;) bf.push(0);
-         bf.reverse()
-       }
-       for ((Ef = af.length) - (Lf = df.length) < 0 && (Lf = Ef, bf = df, df = af, af = bf), If = 0; Lf;) If = (af[--Lf] = af[Lf] + df[Lf] + If) / WL | 0, af[Lf] %= WL;
-       for (If && (af.unshift(If), ++ef), Ef = af.length; 0 == af[--Ef];) af.pop();
-       return tf.d = af, tf.e = ef, vL ? an(tf, Df) : tf
+       return Yx((async () => null === await (0, cx.g)(!0) && Ax(xx, Ex)))
```

#### 12. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L5653` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/182.js#L97) · [Before (L5653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/182.js#L5653)

```diff
-       if (ff !== ~~ff || ff < tf || ff > If) throw Error(GL + ff)
+       return Yx((async () => JSON.stringify(await (0, cx.g)()) === JSON.stringify(xx) && (null === Ex ? (await bx(), !0) : Ax(Ex, Hx))))
```

#### 13. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L5655-L5884` → after: `L99-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L99-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/182.js#L99-L101) · [Before (L5655-L5884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/182.js#L5655-L5884)

```diff
- 
-     function fn(ff) {
-       var tf, If, bf, ef = ff.length - 1,
-         Lf = "",
-         nf = ff[0];
-       if (ef > 0) {
-         for (Lf += nf, tf = 1; tf < ef; tf++)(If = 7 - (bf = ff[tf] + "").length) && (Lf += Ln(If)), Lf += bf;
-         (If = 7 - (bf = (nf = ff[tf]) + "").length) && (Lf += Ln(If))
-       } else if (0 === nf) return "0";
-       for (; nf % 10 === 0;) nf /= 10;
-       return Lf + nf
-     }
-     pL.absoluteValue = pL.abs = function() {
-       var ff = new this.constructor(this);
-       return ff.s && (ff.s = 1), ff
-     }, pL.comparedTo = pL.cmp = function(ff) {
- ... (214 more removed lines; see GitHub link above)
+     async function Ax(xx, Ex) {
+       const Hx = await vx.h.setItem(cx.e, xx);
+       return Hx && Ix(xx, Ex), Hx
```

#### 14. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L5886-L5889` → after: `L103-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L103-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/182.js#L103-L104) · [Before (L5886-L5889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/182.js#L5886-L5889)

```diff
- 
-     function bn(ff) {
-       for (var tf = 7 * ff.e, If = ff.d[0]; If >= 10; If /= 10) tf++;
-       return tf
+     async function bx() {
+       await vx.h.removeItem(cx.e), (0, ox.g)(null)
```

#### 15. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L5892-L5894` → after: `L107-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L107-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/182.js#L107-L108) · [Before (L5892-L5894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/182.js#L5892-L5894)

```diff
-     function en(ff, tf, If) {
-       if (tf > ff.LN10.sd()) throw vL = !0, If && (ff.precision = If), Error(NL + "LN10 precision limit exceeded");
-       return an(new ff(ff.LN10), tf)
+     function Qx() {
+       return Yx(bx)
```

#### 16. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L5898-L5899` → after: `L112-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L112-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/182.js#L112-L115) · [Before (L5898-L5899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/182.js#L5898-L5899)

```diff
-       for (var tf = ""; ff--;) tf += "0";
-       return tf
+       return Yx((async () => {
+         const Ex = await (0, cx.g)(!0);
+         return !(null === Ex || !xx(Ex)) && (await bx(), !0)
+       }))
```

#### 17. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L5903-L5916` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/182.js#L119) · [Before (L5903-L5916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/182.js#L5903-L5916)

```diff
-       var If, bf, ef, Lf, nf, Ef, af, df, sf, Df = 1,
-         zf = ff,
-         uf = zf.d,
-         Xf = zf.constructor,
-         of = Xf.precision;
-       if (zf.s < 1) throw Error(NL + (zf.s ? "NaN" : "-Infinity"));
-       if (zf.eq(mL)) return new Xf(0);
-       if (null == tf ? (vL = !1, df = of) : df = tf, zf.eq(10)) return null == tf && (vL = !0), en(Xf, df);
-       if (df += 10, Xf.precision = df, bf = (If = fn(uf)).charAt(0), Lf = bn(zf), !(Math.abs(Lf) < 15e14)) return af = en(Xf, df + 2, of).times(Lf + ""), zf = nn(new Xf(bf + "." + If.slice(1)), df - 10).plus(af), Xf.precision = of, null == tf ? (vL = !0, an(zf, of)) : zf;
-       for (; bf < 7 && 1 != bf || 1 == bf && If.charAt(1) > 3;) bf = (If = fn((zf = zf.times(ff)).d)).charAt(0), Df++;
-       for (Lf = bn(zf), bf > 1 ? (zf = new Xf("0." + If), Lf++) : zf = new Xf(bf + "." + If.slice(1)), Ef = nf = zf = tn(zf.minus(mL), zf.plus(mL), df), sf = an(zf.times(zf), df), ef = 3;;) {
-         if (nf = an(nf.times(sf), df), fn((af = Ef.plus(tn(nf, new Xf(ef), df))).d).slice(0, df) === fn(Ef.d).slice(0, df)) return Ef = Ef.times(2), 0 !== Lf && (Ef = Ef.plus(en(Xf, df + 2, of).times(Lf + ""))), Ef = tn(Ef, new Xf(Df), df), Xf.precision = of, null == tf ? (vL = ! … [truncated]
-         Ef = af, ef += 2
-       }
+       return "active" === Dx(xx, Ex).kind
```

#### 18. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L5920-L5941` → after: `L123-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L123-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/182.js#L123-L151) · [Before (L5920-L5941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/182.js#L5920-L5941)

```diff
-       var If, bf, ef;
-       for ((If = tf.indexOf(".")) > -1 && (tf = tf.replace(".", "")), (bf = tf.search(/e/i)) > 0 ? (If < 0 && (If = bf), If += +tf.slice(bf + 1), tf = tf.substring(0, bf)) : If < 0 && (If = tf.length), bf = 0; 48 === tf.charCodeAt(bf);) ++bf;
-       for (ef = tf.length; 48 === tf.charCodeAt(ef - 1);) --ef;
-       if (tf = tf.slice(bf, ef)) {
-         if (ef -= bf, If = If - bf - 1, ff.e = xL(If / 7), ff.d = [], bf = (If + 1) % 7, If < 0 && (bf += 7), bf < ef) {
-           for (bf && ff.d.push(+tf.slice(0, bf)), ef -= 7; bf < ef;) ff.d.push(+tf.slice(bf, bf += 7));
-           bf = 7 - (tf = tf.slice(bf)).length
-         } else bf -= ef;
-         for (; bf--;) tf += "0";
-         if (ff.d.push(+tf), vL && (ff.e > gL || ff.e < -gL)) throw Error(ZL + If)
-       } else ff.s = 0, ff.e = 0, ff.d = [0];
-       return ff
-     }
- 
-     function an(ff, tf, If) {
-       var bf, ef, Lf, nf, Ef, af, df, sf, Df = ff.d;
- ... (6 more removed lines; see GitHub link above)
+       var Hx;
+       if (null === xx) return {
+         kind: "none",
+         reason: "nothingStored"
+       };
+       if ((0, Bx.e)(xx)) return {
+         kind: "active"
+       };
+       if (Fx(xx)) return {
+         kind: "none",
+         reason: "otherApiVersion"
+       };
+       if (!1 === (null === (Hx = xx.validation) || void 0 === Hx ? void 0 : Hx.ok) && (xx.validation.failedInGame || !xx.validation.fromRecheck)) return {
+         kind: "none",
+         reason: "failedWhenLoaded"
+       };
+ ... (13 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L5958-L5982` → after: `L155-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/182.js#L155-L156) · [Before (L5958-L5982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/182.js#L5958-L5982)

```diff
-     function dn(ff, tf) {
-       var If, bf, ef, Lf, nf, Ef, af, df, sf, Df, zf = ff.constructor,
-         uf = zf.precision;
-       if (!ff.s || !tf.s) return tf.s ? tf.s = -tf.s : tf = new zf(ff), vL ? an(tf, uf) : tf;
-       if (af = ff.d, Df = tf.d, bf = tf.e, df = ff.e, af = af.slice(), nf = df - bf) {
-         for ((sf = nf < 0) ? (If = af, nf = -nf, Ef = Df.length) : (If = Df, bf = df, Ef = af.length), nf > (ef = Math.max(Math.ceil(uf / 7), Ef) + 2) && (nf = ef, If.length = 1), If.reverse(), ef = nf; ef--;) If.push(0);
-         If.reverse()
-       } else {
-         for ((sf = (ef = af.length) < (Ef = Df.length)) && (Ef = ef), ef = 0; ef < Ef; ef++)
-           if (af[ef] != Df[ef]) {
-             sf = af[ef] < Df[ef];
-             break
-           } nf = 0
-       }
-       for (sf && (If = af, af = Df, Df = If, tf.s = -tf.s), Ef = af.length, ef = Df.length - Ef; ef > 0; --ef) af[Ef++] = 0;
-       for (ef = Df.length; ef > nf;) {
- ... (9 more removed lines; see GitHub link above)
+     function Fx(xx) {
+       return !(0, rx.f)(xx.manifest.apiVersion)
```

#### 20. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L5985-L5989` → after: `L159-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L159-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/182.js#L159-L160) · [Before (L5985-L5989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/182.js#L5985-L5989)

```diff
-     function cn(ff, tf, If) {
-       var bf, ef = bn(ff),
-         Lf = fn(ff.d),
-         nf = Lf.length;
-       return tf ? (If && (bf = If - nf) > 0 ? Lf = Lf.charAt(0) + "." + Lf.slice(1) + Ln(bf) : nf > 1 && (Lf = Lf.charAt(0) + "." + Lf.slice(1)), Lf = Lf + (ef < 0 ? "e" : "e+") + ef) : ef < 0 ? (Lf = "0." + Ln(-ef - 1) + Lf, If && (bf = If - nf) > 0 && (Lf += Ln(bf))) : ef >= nf … [truncated]
+     function Xx(xx) {
+       return hx ??= xx.Rk((0, Tx.shaderPackTextures)()), hx
```

#### 21. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L5993` → after: `L164-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L164-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/182.js#L164-L165) · [Before (L5993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/182.js#L5993)

```diff
-       if (ff.length > tf) return ff.length = tf, !0
+       var Hx;
+       return (null === (Hx = xx.validation) || void 0 === Hx ? void 0 : Hx.headerVersion) !== Xx(Ex)
```

#### 22. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L5997-L6007` → after: `L169-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L169-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/182.js#L169-L172) · [Before (L5997-L6007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/182.js#L5997-L6007)

```diff
-       if (!ff || "object" !== typeof ff) throw Error(NL + "Object expected");
-       var tf, If, bf, ef = ["precision", 1, hL, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
-       for (tf = 0; tf < ef.length; tf += 3)
-         if (void 0 !== (bf = ff[If = ef[tf]])) {
-           if (!(xL(bf) === bf && bf >= ef[tf + 1] && bf <= ef[tf + 2])) throw Error(GL + If + ": " + bf);
-           this[If] = bf
-         } if (void 0 !== (bf = ff[If = "LN10"])) {
-         if (bf != Math.LN10) throw Error(GL + If + ": " + bf);
-         this[If] = new this(bf)
-       }
-       return this
+       return Yx((async () => {
+         const Ex = await (0, cx.g)(!0);
+         (null !== xx || null !== Ex && null !== (0, Bx.f)(Ex)) && Ix(Ex, xx)
+       }))
```

#### 23. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L6823-L6847` → after: `L175-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L175-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/182.js#L175-L179) · [Before (L6823-L6847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/182.js#L6823-L6847)

```diff
-       function nI(ff) {
-         return "number" == typeof ff && ff > -1 && ff % 1 == 0 && ff <= bf
-       }
- 
-       function EI(ff) {
-         var tf = typeof ff;
-         return !!ff && ("object" == tf || "function" == tf)
-       }
- 
-       function aI(ff) {
-         return !!ff && "object" == typeof ff
-       }
- 
-       function dI(ff) {
-         return "symbol" == typeof ff || aI(ff) && tt.call(ff) == Uf
-       }
- ... (9 more removed lines; see GitHub link above)
+     function Vx() {
+       return Yx((async () => {
+         (0, ox.g)(null)
+       }))
+     }
```

#### 24. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L6849-L6867` → after: `L181-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L181-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/182.js#L181-L183) · [Before (L6849-L6867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/182.js#L6849-L6867)

```diff
-       function zI(ff) {
-         return ff
-       }
-       ff.exports = function(ff, tf, If) {
-         var bf, ef = bI(ff) || sI(ff);
-         if (tf = ht(tf), null == If)
-           if (ef || EI(ff)) {
-             var Lf = ff.constructor;
-             If = ef ? bI(ff) ? new Lf : [] : LI(Lf) && EI(bf = Lt(ff)) ? nt(bf) : {}
-           } else If = {};
-         return (ef ? vf : jt)(ff, (function(ff, bf, ef) {
-           return tf(If, ff, bf, ef)
-         })), If
-       }
-     }(Jn, Jn.exports));
-     "function" === typeof SuppressedError && SuppressedError;
- ... (3 more removed lines; see GitHub link above)
+     function Ix(xx, Ex) {
+       null !== xx && wx(xx, Ex) && !(0, fx.shaderPackPresetTestStopsForcing)(xx) ? (0, ox.g)(null !== (0, Bx.f)(xx) ? "builtIn" : "active") : (0, ox.g)(null)
+     }
```
