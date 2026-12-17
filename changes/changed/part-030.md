# Changed — Bundle Modifications Report (Part 030 / 106)

- **Updated at**: `2026-12-18T01:11 JST`
- **Part**: `30 / 106` (**290** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 029](part-029.md) · [Part 031 →](part-031.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/196.js` (kqlyxh.90a31328 → kq0h7.48001e13 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/196.js` (45 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e)

#### 8. `bundles/preprod.bloxd.io/chunks/js/196.js` (Changed code · before: `L491-L510` → after: `L35-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015eR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e) · [After (L35-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/196.js#L35-L39) · [Before (L491-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/196.js#L491-L510)

```diff
-     function PI() {
-       const {
-         t: II
-       } = (0, gI.D)(), JI = (0, mI.s)(), iI = EI.h.filter((II => void 0 !== JI[II])).length;
-       return (0, eI.jsx)("div", {
-         className: "ControlsContainer QuickChatPhrasesSection",
-         children: (0, eI.jsxs)(kI.d, {
-           title: II("quickChat:settingsTitle"),
-           defaultOpen: !1,
-           children: [EI.h.map(((II, iI) => (0, eI.jsx)(DI, {
-             phraseKey: II,
-             number: iI + 1,
-             custom: JI[II]
-           }, II))), iI > 1 && (0, eI.jsx)(uI.Q, {
-             className: "QuickChatPhrasesResetAll",
-             onClick: mI.h,
- ... (4 more removed lines; see GitHub link above)
+     function gO(OO, DO, MO) {
+       return {
+         ...(0, SO.toStoredShaderPack)(OO, DO),
+         preset: MO
+       }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/196.js` (Changed code · before: `L512-L526` → after: `L41-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015eR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e) · [After (L41-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/196.js#L41-L63) · [Before (L512-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/196.js#L512-L526)

```diff
- 
-     function DI(II) {
-       let {
-         phraseKey: JI,
-         number: iI,
-         custom: EI
-       } = II;
-       const {
-         t: kI
-       } = (0, gI.D)(), PI = kI(JI), DI = null !== EI && void 0 !== EI ? EI : PI, LI = (0, rI.useRef)(null);
-       return (0, rI.useEffect)((() => {
-         const II = LI.current;
-         return () => {
-           var iI;
-           II && (null !== (iI = (0, mI.d)()[JI]) && void 0 !== iI ? iI : PI) === DI && (0, mI.o)(JI, II.value, PI)
+     async function zO(OO, DO) {
+       if (!aO(OO.preset)) return OO;
+       const MO = await PO(OO.preset);
+       return null === MO || xO(OO, MO) && !(0, uO.o)(OO.validation) ? OO : await (0, SO.replaceShaderPack)(OO, MO, DO) ? MO : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), OO)
+     }
+     async function EO(OO) {
+       var DO, MO;
+       if (!aO(OO.preset)) return;
+       const TO = null !== (0, uO.j)(OO),
+         kO = TO ? await PO(OO.preset) : null,
+         QO = await (0, HO.f)(!0);
+       if ((null === QO || void 0 === QO ? void 0 : QO.preset) !== OO.preset) return;
+       if (!TO && (!0 !== (null === (DO = QO.validation) || void 0 === DO ? void 0 : DO.ok) || !xO(QO, OO))) return;
+       const LO = null !== kO && void 0 !== kO ? kO : QO,
+         gO = {
+           clientBuild: (0, IO.c)()
+ ... (7 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/196.js` (Changed code · before: `L528-L563` → after: `L65-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015eR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e) · [After (L65-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/196.js#L65-L72) · [Before (L528-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/196.js#L528-L563)

```diff
-       }), [JI, PI, DI]), (0, eI.jsxs)(MI.d, {
-         level: 3,
-         surface: "panel",
-         className: "ControlRow QuickChatPhraseRow",
-         "data-replay-mask-input": !0,
-         children: [(0, eI.jsx)(xI.e, {
-           domRef: LI,
-           className: "QuickChatPhraseInput",
-           defaultValue: DI,
-           maxLength: pI._c,
-           ariaLabel: kI("quickChat:phraseNumber", {
-             number: iI
-           }),
-           onEnter: () => {
-             var II;
-             null === (II = LI.current) || void 0 === II || II.blur()
- ... (20 more removed lines; see GitHub link above)
+       }, null)
+     }
+     async function PO(OO) {
+       try {
+         return gO(await LO(OO), null, OO)
+       } catch (DO) {
+         return console.error(`Failed to load shader pack preset ${OO}`, DO), null
+       }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/196.js` (Changed code · before: `L574-L626` → after: `L75-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015eR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e) · [After (L75-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/196.js#L75-L77) · [Before (L574-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/196.js#L574-L626)

```diff
-     function EI(II) {
-       let {
-         label: JI,
-         value: iI,
-         swatches: pI,
-         customLabel: EI,
-         onChange: gI
-       } = II;
-       const wI = !pI.some((II => II.colour === iI));
-       return (0, mI.jsxs)("div", {
-         className: "SettingBox SettingsColourRow",
-         children: [(0, mI.jsx)("div", {
-           className: "SliderText",
-           children: JI
-         }), (0, mI.jsxs)("div", {
-           className: "SettingsSwatches",
- ... (37 more removed lines; see GitHub link above)
+     function xO(OO, DO) {
+       const MO = Object.keys(OO.files);
+       return JSON.stringify(OO.manifest) === JSON.stringify(DO.manifest) && MO.length === Object.keys(DO.files).length && MO.every((MO => Object.hasOwn(DO.files, MO) && OO.files[MO] === DO.files[MO]))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/196.js` (Changed code · before: `L629` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015eR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/196.js#L80) · [Before (L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/196.js#L629)

```diff
-   9932: (II, JI, iI) => {
+   10053: (OO, DO, MO) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/196.js` (Changed code · before: `L631-L634` → after: `L82-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015eR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e) · [After (L82-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/196.js#L82-L83) · [Before (L631-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/196.js#L631-L634)

```diff
-       e: () => DI,
-       i: () => ZI,
-       j: () => LI,
-       l: () => hI
+       c: () => aO,
+       d: () => QO
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/196.js` (Changed code · before: `L636-L733` → after: `L85-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015eR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e) · [After (L85-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/196.js#L85-L95) · [Before (L636-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/196.js#L636-L733)

```diff
-     var pI = iI(66),
-       rI = iI(9934),
-       mI = iI(6857),
-       EI = iI(1868),
-       gI = iI(5158),
-       wI = iI(1427),
-       MI = iI.n(wI),
-       uI = iI(1857),
-       xI = iI(2421),
-       kI = iI(9924),
-       eI = iI(9951),
-       PI = iI(1453);
- 
-     function DI(II) {
-       let {
-         label: JI,
- ... (82 more removed lines; see GitHub link above)
+     var TO = MO(5677),
+       SO = MO(5672),
+       HO = MO(6073);
+     const IO = 33554432,
+       uO = 1024,
+       kO = 65536;
+     async function aO(OO) {
+       const DO = (0, HO.k)(OO);
+       if (DO) {
+         if (DO.size > IO) throw new HO.b("shaderPack:loadZipTooBig", {
+           megabytes: String(IO / 1048576)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/196.js` (Changed code · before: `L735-L863` → after: `L97-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015eR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e) · [After (L97-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/196.js#L97-L116) · [Before (L735-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/196.js#L735-L863)

```diff
-       return (0, PI.jsxs)("div", {
-         className: MI()("SettingBox SettingsSliderDiv", {
-           [eI]: eI,
-           SettingBoxDisabled: LI,
-           SliderCapped: AI
-         }),
-         style: VI,
-         children: [void 0 === yI && WI, void 0 !== yI && (0, PI.jsxs)("div", {
-           className: "SliderHeader",
-           children: [WI, yI]
-         }), (0, PI.jsx)("div", {
-           className: "SliderDiv",
-           children: (0, PI.jsx)(qI, {
-             value: cI,
-             min: rI,
-             max: mI,
- ... (113 more removed lines; see GitHub link above)
+         return async function(OO) {
+           return LO((0, HO.e)(OO, uO).map((DO => ({
+             path: DO.path,
+             read: MO => (0, HO.h)(OO, DO, MO)
+           }))))
+         }(new Uint8Array(await DO.arrayBuffer()))
+       }
+       return LO(OO.map((OO => ({
+         path: (0, HO.g)(OO),
+         read: DO => async function(OO, DO) {
+           return OO.size > DO ? null : new Uint8Array(await OO.arrayBuffer())
+         }(OO, DO)
+       }))))
+     }
+     async function QO(OO) {
+       return LO(Object.keys(OO).map((DO => {
+ ... (4 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/196.js` (Changed code · before: `L865-L894` → after: `L118-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015eR118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e) · [After (L118-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/196.js#L118-L148) · [Before (L865-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/196.js#L865-L894)

```diff
-       }), (0, PI.jsx)("div", {
-         ref: cI,
-         style: {
-           display: "contents"
-         },
-         ...eI.c,
-         children: (0, PI.jsx)(rI.e, {
-           ref: AI,
-           value: JI,
-           min: iI,
-           max: mI,
-           step: EI,
-           onChange: (II, JI) => {
-             if ("keydown" !== JI.type) {
-               if ("mousemove" === JI.type && 0 === JI.buttons) return void AI.current.handleEnd();
-               if (AI.current.state.limit <= 0) return
- ... (14 more removed lines; see GitHub link above)
+       })))
+     }
+     async function LO(OO) {
+       const DO = function(OO) {
+           const DO = OO.length > 0 ? OO[0].path.indexOf("/") : -1;
+           if (-1 === DO) return OO;
+           const MO = OO[0].path.slice(0, DO + 1);
+           if (!OO.every((OO => OO.path.startsWith(MO)))) return OO;
+           return OO.map((OO => ({
+             ...OO,
+             path: OO.path.slice(MO.length)
+           })))
+         }(OO.filter((OO => !(0, HO.d)(OO.path)))),
+         MO = DO.filter((OO => "pack.json" === OO.path.toLowerCase()));
+       if (0 === MO.length) throw new HO.b("shaderPack:loadNoManifest");
+       if (MO.length > 1) throw new HO.b("shaderPack:loadDuplicateManifest");
+ ... (15 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/196.js` (Changed code · before: `L896-L906` → after: `L150-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015eR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e) · [After (L150-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/196.js#L150-L180) · [Before (L896-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/196.js#L896-L906)

```diff
-         })
-       })
-     }
-     async function hI() {
-       const II = uI.NotificationProvider.showPromptPopup({
-         title: "settingsMenu:reloadPagePopupTitle",
-         subtitle: "settingsMenu:reloadPagePopupSubtitle",
-         confirmText: "settingsMenu:reloadPagePopupConfirm",
-         confirmTooltip: "",
-         cancelText: "general:cancel",
-         cancelTooltip: ""
+           if ("object" !== typeof DO || null === DO || Array.isArray(DO)) throw new HO.b("shaderPack:loadManifestNotObject");
+           const {
+             apiVersion: MO,
+             name: TO,
+             author: IO,
+             description: uO,
+             keepCircleShadows: kO
+           } = DO;
+           if (void 0 === MO) throw new HO.b("shaderPack:loadNoApiVersion", {
+             version: String(SO.e)
+           });
+           if (!(0, SO.k)(MO)) throw new HO.b("shaderPack:loadWrongApiVersion", {
+             packVersion: JSON.stringify(MO),
+             version: String(SO.e)
+           });
+           if ("string" !== typeof TO || "" === TO.trim()) throw new HO.b("shaderPack:loadNoName");
+ ... (15 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/196.js` (Changed code · before: `L908-L1043` → after: `L182-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015eR182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e) · [After (L182-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/196.js#L182-L184) · [Before (L908-L1043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/196.js#L908-L1043)

```diff
-       !0 === await II.getResult() && (0, xI.reloadBloxd)()
-     }
- 
-     function ZI(II) {
-       let {
-         label: JI,
-         options: iI,
-         value: pI,
-         onChange: rI,
-         circleInfoText: mI
-       } = II;
-       return (0, PI.jsxs)("div", {
-         className: "SettingBox SegmentedSettingRow",
-         children: [(0, PI.jsxs)("div", {
-           className: "SliderText",
-           children: [JI, mI && (0, PI.jsx)(EI.c, {
- ... (120 more removed lines; see GitHub link above)
+       const LO = QO.find(((OO, DO) => DO > 0 && OO.path === QO[DO - 1].path));
+       if (LO) throw new HO.b("shaderPack:loadDuplicatePath", {
+         path: LO.path
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/196.js` (Changed code · before: `L1045-L1159` → after: `L186-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015eR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e) · [After (L186-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/196.js#L186-L195) · [Before (L1045-L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/196.js#L1045-L1159)

```diff
-       const xI = (0, LI.v)(iI, JI);
-       return (0, XI.jsx)(uI.V, {
-         className: mI,
-         ariaLabel: MI(xI ? "hudLayout:showElement" : "hudLayout:hideElement", {
-           name: (0, DI.B)(JI, pI, MI, rI)
-         }),
-         pressed: !xI,
-         onClick: () => {
-           wI(JI, !xI)
-         },
-         children: (0, XI.jsx)(PI.d, {
-           name: xI ? "eye-slash" : "eye"
-         })
-       })
-     }
- 
- ... (99 more removed lines; see GitHub link above)
+       const zO = [];
+       let EO = TO.c;
+       for (const SO of QO) {
+         const OO = await SO.read(EO);
+         if (null === OO) throw new HO.b("shaderPack:loadSourceTooBig", {
+           kilobytes: String(TO.c / 1024)
+         });
+         EO -= OO.byteLength, zO.push({
+           path: SO.path,
+           source: gO(OO, SO.path)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/196.js` (Changed code · before: `L1161-L1174` → after: `L197-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015eR197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e) · [After (L197-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/196.js#L197-L201) · [Before (L1161-L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/196.js#L1161-L1174)

```diff
-       })
-     }
- 
-     function yI(II, JI) {
-       var iI;
-       II.contains(document.activeElement) && JI.focus({
-         preventScroll: !0
-       }), null === (iI = (0, eI.g)()) || void 0 === iI || iI.handOverPadFocus(II, JI)
-     }
- 
-     function cI(II) {
-       const JI = II.closest("[data-hud-row]"),
-         iI = null === JI || void 0 === JI ? void 0 : JI.querySelector(".HudElementRowName");
-       return !(!JI || !iI) && (yI(JI, iI), !0)
+       }
+       return {
+         manifest: aO,
+         files: zO
+       }
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/196.js` (Changed code · before: `L1179-L1312` → after: `L205-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015eR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e) · [After (L205-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/196.js#L205-L213) · [Before (L1179-L1312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/196.js#L1179-L1312)

```diff
-       return "joystick" === II && !JI
-     }
- 
-     function FI() {
-       const {
-         t: II
-       } = (0, EI.D)();
-       return (0, XI.jsx)(uI.V, {
-         className: "HudFixJoystickButton",
-         analyticsClick: {
-           id: "hud_layout.fix_joystick"
-         },
-         onClick: II => {
-           const JI = II.currentTarget;
-           if (!cI(JI)) {
-             const II = function(II) {
- ... (118 more removed lines; see GitHub link above)
+       try {
+         return new TextDecoder("utf-8", {
+           fatal: !0
+         }).decode(OO)
+       } catch (MO) {
+         throw new HO.b("shaderPack:loadNotUtf8", {
+           path: DO
+         }, {
+           cause: MO
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/196.js` (Changed code · before: `L1314` → after: `L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015eR215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e) · [After (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/196.js#L215) · [Before (L1314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/196.js#L1314)

```diff
-       })
+       }
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/196.js` (Changed code · before: `L1317-L1338` → after: `L249-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015eR249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e) · [After (L249-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/196.js#L249-L257) · [Before (L1317-L1338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/196.js#L1317-L1338)

```diff
-     function UI(II) {
-       let {
-         portraitPhone: JI,
-         hidden: iI,
-         moved: pI
-       } = II;
-       const rI = [...LI.I].reverse(),
-         mI = rI.filter((II => iI.has(II) && !pI.has(II)));
-       return (0, XI.jsx)("div", {
-         className: kI()("TopRightIcons TouchInGame", {
-           Column: JI
-         }),
-         children: rI.map((II => {
-           const JI = mI.indexOf(II);
-           return (0, XI.jsx)(QI, {
-             id: II,
- ... (6 more removed lines; see GitHub link above)
+     function zO(OO, DO, MO) {
+       return {
+         manifest: OO.manifest,
+         files: (0, TO.v)(OO.files),
+         validation: DO,
+         ...MO && {
+           listing: MO
+         }
+       }
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/196.js` (Changed code · before: `L1342-L1393` → after: `L261-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015eR261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e) · [After (L261-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/196.js#L261-L264) · [Before (L1342-L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/196.js#L1342-L1393)

```diff
-       let {
-         portraitPhone: JI,
-         row: iI,
-         hidden: rI,
-         moved: mI
-       } = II;
-       const {
-         rowIcons: EI,
-         pinnedIcons: gI,
-         trayState: wI
-       } = iI, MI = JI ? (0, fI.L)(EI) : [], uI = EI.filter((II => "settings" === II)), xI = EI.filter((II => "settings" !== II && !MI.includes(II))).reverse(), eI = MI.length > 0 && "gone" === wI, DI = [...uI, ...eI ? ["tray"] : [], ...xI].filter((II => "tray" === II || rI.has(II … [truncated]
-         const JI = DI.indexOf(II);
-         return JI < 0 ? void 0 : JI
-       }, HI = (II, JI) => (0, XI.jsx)(QI, {
-         id: II,
-         hidden: rI,
- ... (36 more removed lines; see GitHub link above)
+       return Object.keys(OO.files).map((DO => ({
+         path: DO,
+         source: OO.files[DO]
+       })))
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/196.js` (Changed code · before: `L1397-L1411` → after: `L269-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015eR269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e) · [After (L269-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/196.js#L269-L270) · [Before (L1397-L1411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/196.js#L1397-L1411)

```diff
-       let {
-         icon: JI
-       } = II;
-       return (0, XI.jsx)("div", {
-         className: "TopRightIcon",
-         children: (0, XI.jsx)("div", {
-           className: "UiItemIcon SmallTextBold",
-           children: (0, XI.jsx)("div", {
-             className: "ScaleOnHover",
-             children: (0, XI.jsx)(PI.d, {
-               name: JI
-             })
-           })
-         })
-       })
+       const DO = PO.then(OO);
+       return PO = DO.catch((() => {})), DO
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/196.js` (Changed code · before: `L1414-L1525` → after: `L273-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015eR273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e) · [After (L273-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/196.js#L273-L277) · [Before (L1414-L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/196.js#L1414-L1525)

```diff
-     function zI() {
-       return (0, XI.jsx)("div", {
-         className: "SocialBarContainer",
-         children: (0, XI.jsx)("div", {
-           className: "SocialBarOuter",
-           children: (0, XI.jsx)("div", {
-             className: "SocialBar",
-             children: (0, XI.jsx)("div", {
-               className: "CondensedSocialBarInner",
-               children: (0, XI.jsx)("div", {
-                 className: "CondensedSectionsContainer",
-                 children: (0, XI.jsxs)("div", {
-                   className: "CondensedSections",
-                   children: [(0, XI.jsxs)("div", {
-                     className: "CondensedSection CondensedSectionFriendRequests",
-                     children: [(0, XI.jsx)("div", {
- ... (96 more removed lines; see GitHub link above)
+     function XO(OO, DO) {
+       return xO((async () => {
+         const MO = await UO(OO, DO);
+         return MO && void 0 === OO.preset && await HO.f.removeItem(LO), MO
+       }))
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/196.js` (Changed code · before: `L1529-L1532` → after: `L281-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015eR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e) · [After (L281-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/196.js#L281-L284) · [Before (L1529-L1532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/196.js#L1529-L1532)

```diff
-       return II && {
-         ...II,
-         trayState: (0, fI.N)(JI, (0, fI.L)(II.rowIcons)).state
-       }
+       return xO((async () => {
+         const MO = await (0, aO.f)(!0);
+         return !(null !== MO && void 0 === MO.preset && !await HO.f.setItem(LO, MO)) && (null === OO ? (await sO(), !0) : UO(OO, DO))
+       }))
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/196.js` (Changed code · before: `L1558-L1915` → after: `L288-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015eR288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e) · [After (L288-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/196.js#L288-L292) · [Before (L1558-L1915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/196.js#L1558-L1915)

```diff
-       let {
-         presence: JI,
-         portraitPhone: iI,
-         hidden: pI,
-         actionButtons: rI,
-         joystickFixed: mI,
-         keysAbove: gI,
-         auraBar: wI,
-         moved: MI,
-         legacyRow: uI
-       } = II;
-       const {
-         t: xI
-       } = (0, EI.D)(), {
-         faces: eI,
-         items: LI
- ... (342 more removed lines; see GitHub link above)
+       return xO((async () => {
+         var DO;
+         const MO = null !== (DO = await HO.f.getItem(LO)) && void 0 !== DO ? DO : null;
+         return null !== MO && await UO(MO, OO) ? (await HO.f.removeItem(LO), MO) : null
+       }))
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/196.js` (Changed code · before: `L1917-L1920` → after: `L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015eR294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e) · [After (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/196.js#L294) · [Before (L1917-L1920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/196.js#L1917-L1920)

```diff
-     const wJ = .05,
-       MJ = 2 * wJ;
- 
-     function uJ(II) {
+     async function CO() {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/196.js` (Changed code · before: `L1922-L2107` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015eR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/196.js#L296) · [Before (L1922-L2107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/196.js#L1922-L2107)

```diff
-       let {
-         selected: iI,
-         layout: pI,
-         actionButtons: rI,
-         keyNames: mI,
-         overlaps: gI,
-         scaleCaps: wI,
-         joystickFixed: MI,
-         onScale: xI,
-         onHidden: eI,
-         onReset: HI,
-         locked: KI,
-         lockable: yI,
-         onLocked: cI,
-         extra: nI
-       } = II;
- ... (170 more removed lines; see GitHub link above)
+       return null !== (OO = await HO.f.getItem(LO)) && void 0 !== OO ? OO : null
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/196.js` (Changed code · before: `L2111-L2115` → after: `L300-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015eR300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e) · [After (L300-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/196.js#L300-L302) · [Before (L2111-L2115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/196.js#L2111-L2115)

```diff
-       return (0, sI.J)(mI.d.get("notchSize"), window.innerWidth, window.innerHeight)
-     }
- 
-     function CJ(II) {
-       return (0, sI.v)(nJ(), (0, sI.O)(II))
+       return xO((async () => {
+         await HO.f.removeItem(LO)
+       }))
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/196.js` (Changed code · before: `L2119-L2128` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015eR306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e) · [After (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/196.js#L306) · [Before (L2119-L2128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/196.js#L2119-L2128)

```diff
-       const pI = II.documentElement.style,
-         rI = (0, sI.I)(JI),
-         mI = pI.getPropertyValue(rI);
-       try {
-         return iI((II => {
-           pI.setProperty(rI, String(II))
-         }))
-       } finally {
-         "" === mI ? pI.removeProperty(rI) : pI.setProperty(rI, mI)
-       }
+       return xO((async () => JSON.stringify(await (0, aO.f)()) === JSON.stringify(OO) && (null === DO ? (await sO(), !0) : UO(DO, MO))))
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/196.js` (Changed code · before: `L2130-L2209` → after: `L308-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015eR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e) · [After (L308-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/196.js#L308-L310) · [Before (L2130-L2209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/196.js#L2130-L2209)

```diff
- 
-     function NJ(II, JI) {
-       const [iI, pI] = FJ(II, "hotbar", (JI => {
-         const iI = iI => {
-           var pI, rI;
-           return JI(iI), null !== (pI = null === (rI = II.querySelector(".HotBarGameItemsContainer")) || void 0 === rI ? void 0 : rI.getBoundingClientRect().width) && void 0 !== pI ? pI : 0
-         };
-         return [iI(1), iI(LI.i)]
-       }));
-       return iI <= 0 ? LI.i : Math.min(LI.i, Math.max(1, Math.floor(pI / iI / JI + 1e-6) * JI))
-     }
-     const AJ = 3,
-       VJ = .5,
-       bJ = II => II.right - II.left;
-     const WJ = (II, JI) => Math.abs((0, jI.d)(II).x - (0, jI.d)(JI).x) + Math.abs((0, jI.d)(II).y - (0, jI.d)(JI).y) + Math.abs(bJ(II) - bJ(JI));
- 
- ... (64 more removed lines; see GitHub link above)
+     async function UO(OO, DO) {
+       const MO = await HO.f.setItem(aO.c, OO);
+       return MO && NO(OO, DO), MO
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/196.js` (Changed code · before: `L2211-L2218` → after: `L312-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015eR312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e) · [After (L312-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/196.js#L312-L313) · [Before (L2211-L2218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/196.js#L2211-L2218)

```diff
- 
-     function jJ(II, JI, iI, pI) {
-       let [rI, mI, EI] = II;
-       const gI = {};
-       bJ(iI) > 0 && Math.abs(bJ(JI) - bJ(iI)) > VJ && (gI.scale = Math.max(LI.j, Math.min(LI.i, EI * bJ(JI) / bJ(iI))));
-       const wI = (0, jI.d)(JI).x - (0, jI.d)(iI).x,
-         MI = (0, jI.d)(JI).y - (0, jI.d)(iI).y;
-       return (Math.abs(wI) > VJ || Math.abs(MI) > VJ) && (gI.dx = rI + wI / pI.width, gI.dy = mI + MI / pI.height), void 0 === gI.scale && void 0 === gI.dx ? null : gI
+     async function sO() {
+       await HO.f.removeItem(aO.c), (0, uO.i)(null)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/196.js` (Changed code · before: `L2228` → after: `L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015eR317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e) · [After (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/196.js#L317) · [Before (L2228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/196.js#L2228)

```diff
-       return TJ > 0
+       return xO(sO)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/196.js` (Changed code · before: `L2238-L2439` → after: `L321-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015eR321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e) · [After (L321-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/196.js#L321-L324) · [Before (L2238-L2439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/196.js#L2238-L2439)

```diff
-       let {
-         preview: JI,
-         stageRef: iI,
-         ringRef: rI,
-         centreLineRef: mI,
-         snapCentre: EI,
-         ready: gI,
-         measure: wI,
-         k: MI,
-         viewport: uI,
-         boxes: xI,
-         pieces: kI,
-         selected: eI,
-         insets: PI,
-         layout: XI,
-         canMove: HI,
- ... (186 more removed lines; see GitHub link above)
+       return xO((async () => {
+         const DO = await (0, aO.f)(!0);
+         return !(null === DO || !OO(DO)) && (await sO(), !0)
+       }))
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/196.js` (Changed code · before: `L2449` → after: `L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015eR328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e) · [After (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/196.js#L328) · [Before (L2449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/196.js#L2449)

```diff
-       return Object.keys(II).filter((II => II !== JI)).map((JI => II[JI]))
+       return "active" === eO(OO, DO).kind
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/196.js` (Changed code · before: `L2452-L2496` → after: `L331-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015eR331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e) · [After (L331-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/196.js#L331-L360) · [Before (L2452-L2496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/196.js#L2452-L2496)

```diff
-     function Ji(II) {
-       return II.map((II => {
-         let {
-           id: JI,
-           box: iI
-         } = II;
-         return `${JI}:${iI.left},${iI.top},${iI.right},${iI.bottom}`
-       })).join(";")
-     }
- 
-     function ii(II) {
-       const JI = [],
-         iI = JI => (0, LI.P)(JI) && !II.documentElement.classList.contains((0, sI.E)(JI));
-       for (const gI of II.querySelectorAll(`[${DI.f}]`)) {
-         if (gI.matches(".TouchInventoryKey.Hidden")) continue;
-         const II = iI(gI.getAttribute(DI.f)) ? gI.querySelector(".ScaleOnHover") : null,
- ... (29 more removed lines; see GitHub link above)
+     function eO(OO, DO) {
+       var MO;
+       if (null === OO) return {
+         kind: "none",
+         reason: "nothingStored"
+       };
+       if ((0, IO.g)(OO)) return {
+         kind: "active"
+       };
+       if (yO(OO)) return {
+         kind: "none",
+         reason: "otherApiVersion"
+       };
+       if (!1 === (null === (MO = OO.validation) || void 0 === MO ? void 0 : MO.ok) && (OO.validation.failedInGame || !OO.validation.fromRecheck)) return {
+         kind: "none",
+         reason: "failedWhenLoaded"
+ ... (14 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/196.js` (Changed code · before: `L2533` → after: `L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015eR365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e) · [After (L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/196.js#L365) · [Before (L2533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/196.js#L2533)

```diff
-       return "above" === mi(II)
+       return !(0, SO.k)(OO.manifest.apiVersion)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/196.js` (Changed code · before: `L2537-L2538` → after: `L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015eR369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e) · [After (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/196.js#L369) · [Before (L2537-L2538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/196.js#L2537-L2538)

```diff
-       const JI = II.querySelector(".TouchInventoryKey.ShopKey");
-       return null !== JI && "1" === getComputedStyle(JI).getPropertyValue("--touch-shop-above").trim()
+       return gO ??= OO.eW((0, QO.shaderPackTextures)()), gO
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/196.js` (Changed code · before: `L2680-L3427` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015eR374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e) · [After (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/196.js#L374) · [Before (L2680-L3427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/196.js#L2680-L3427)

```diff
-       const {
-         layout: iI,
-         orientation: rI,
-         selected: mI,
-         onSelect: gI,
-         onMove: wI,
-         canMove: MI,
-         actionButtons: uI,
-         joystickFixed: xI,
-         presence: eI,
-         keyNames: HI,
-         maxHeight: qI,
-         fill: hI = !1,
-         apiRef: ZI
-       } = II, {
-         t: KI
- ... (732 more removed lines; see GitHub link above)
+       return (null === (MO = OO.validation) || void 0 === MO ? void 0 : MO.headerVersion) !== iO(DO)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/196.js` (Changed code · before: `L3433-L3479` → after: `L378-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015eR378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e) · [After (L378-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/196.js#L378-L381) · [Before (L3433-L3479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/196.js#L3433-L3479)

```diff
-       let {
-         safe: JI,
-         onPreview: iI,
-         onCommit: mI
-       } = II;
-       const {
-         t: gI
-       } = (0, EI.D)(), MI = (0, sI.w)(null !== JI && void 0 !== JI ? JI : di, window.innerWidth, window.innerHeight, CJ(document).map(Math.round)), xI = (0, pI.useRef)(null !== JI && void 0 !== JI ? JI : di);
-       xI.current = null !== JI && void 0 !== JI ? JI : di;
-       const kI = II => {
-         const JI = Math.min(Si(II), "sides" === II ? Math.max(MI[1], MI[3]) : Math.max(MI[0], MI[2]));
-         return (0, XI.jsx)(wI.j, {
-           name: gI("sides" === II ? "hudLayout:safeSides" : "hudLayout:safeEnds"),
-           min: 0,
-           max: Si(II),
-           step: ti,
- ... (31 more removed lines; see GitHub link above)
+       return xO((async () => {
+         const DO = await (0, aO.f)(!0);
+         (null !== OO || null !== DO && null !== (0, IO.j)(DO)) && NO(DO, OO)
+       }))
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/196.js` (Changed code · before: `L3492-L3770` → after: `L385-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015eR385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e) · [After (L385-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/196.js#L385-L387) · [Before (L3492-L3770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/196.js#L3492-L3770)

```diff
-       let {
-         legacyRow: II = null
-       } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-       const {
-         t: JI
-       } = (0, EI.D)(), iI = (0, LI.db)(), {
-         clientEscMenuOptions: MI
-       } = (0, mI.o)(["clientEscMenuOptions"]), xI = (0, fi.i)(), kI = iI.hudLayouts[xI], [eI, PI] = (0, pI.useState)(null), {
-         rowIconsOpen: HI,
-         onRowIconsOpen: qI,
-         select: hI
-       } = function(II, JI) {
-         const [iI, rI] = (0, pI.useState)((() => LI.I.some((JI => void 0 !== II.hudElements[JI] || II.hudLocked.includes(JI))))), mI = (0, pI.useCallback)((II => {
-           JI(II), (0, LI.P)(II) && rI(!0)
-         }), [JI]);
-         return {
- ... (263 more removed lines; see GitHub link above)
+       return xO((async () => {
+         (0, uO.i)(null)
+       }))
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/196.js` (Changed code · before: `L3774-L3799` → after: `L390-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015eR390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e) · [After (L390-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/196.js#L390-L391) · [Before (L3774-L3799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/196.js#L3774-L3799)

```diff
-     function Ui(II) {
-       let {
-         Editor: JI = Ri
-       } = II;
-       const {
-         t: iI
-       } = (0, EI.D)(), [rI, mI] = (0, pI.useState)(!1), gI = (0, pI.useRef)(null);
-       return (0, pI.useEffect)((() => {
-         var II;
-         rI && (null === (II = gI.current) || void 0 === II || II.scrollIntoView({
-           block: "start",
-           behavior: "smooth"
-         }))
-       }), [rI]), (0, XI.jsxs)("div", {
-         className: "HudLayoutSection",
-         children: [(0, XI.jsx)(MI.e, {
- ... (10 more removed lines; see GitHub link above)
+     function NO(OO, DO) {
+       null !== OO && jO(OO, DO) && !(0, kO.shaderPackPresetTestStopsForcing)(OO) ? (0, uO.i)(null !== (0, IO.j)(OO) ? "builtIn" : "active") : (0, uO.i)(null)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/196.js` (Changed code · before: `L3801-L4109` → after: `L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015eR393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e) · [After (L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/196.js#L393) · [Before (L3801-L4109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/196.js#L3801-L4109)

```diff
-   },
-   12229: (II, JI, iI) => {
-     iI.d(JI, {
-       b: () => XI,
-       c: () => LI,
-       g: () => uI,
-       j: () => HI,
-       n: () => qI,
-       r: () => kI
-     });
-     var pI = iI(2327),
-       rI = iI(2424);
-     const mI = II => II >= 56320 && II <= 57343,
-       EI = II => II >= 55296 && II <= 56319,
-       gI = (II, JI) => JI >= 2 && mI(II.charCodeAt(JI - 1)) && EI(II.charCodeAt(JI - 2)) ? JI - 2 : Math.max(0, JI - 1),
-       wI = (II, JI) => {
- ... (293 more removed lines; see GitHub link above)
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/197.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/197.js` (66 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee)

#### 1. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L4-L9` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/197.js#L4-L6) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/197.js#L4-L9)

```diff
-   12590: (II, JI, iI) => {
-     iI.d(JI, {
-       e: () => MI,
-       i: () => wI,
-       k: () => eI,
-       l: () => uI
+   10060: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       loadPageShaderPackCompiler: () => ED
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L11-L58` → after: `L8-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L8-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/197.js#L8-L28) · [Before (L11-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/197.js#L11-L58)

```diff
-     var pI = iI(12556),
-       rI = iI(4523);
-     const mI = [{
-         id: "shop",
-         key: ".TouchInventoryKey.ShopKey",
-         x: "--touch-shop-onscreen-x",
-         y: "--touch-shop-onscreen-y",
-         on: "--touch-shop-onscreen-on"
-       }, {
-         id: "bag",
-         key: ".TouchInventoryKey.BagKey",
-         x: "--touch-bag-onscreen-x",
-         y: "--touch-bag-onscreen-y",
-         on: null
-       }],
-       EI = ".HotBarContainer.Touch .TouchInventoryKeys";
- ... (32 more removed lines; see GitHub link above)
+     var TO = {};
+     MO.r(TO), MO.d(TO, {
+       zB: () => SO,
+       UW: () => HO,
+       default: () => FO,
+       pB: () => IO,
+       jB: () => uO,
+       initSync: () => mO,
+       FD: () => kO,
+       jW: () => aO,
+       lB: () => QO,
+       qB: () => LO,
+       fR: () => gO,
+       nB: () => zO,
+       eW: () => EO,
+       Tm: () => PO
+ ... (5 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L60-L87` → after: `L30-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L30-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/197.js#L30-L44) · [Before (L60-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/197.js#L60-L87)

```diff
-     }
- 
-     function uI(II, JI) {
-       return II.classList.contains((0, rI.E)(JI))
-     }
- 
-     function xI(II, JI) {
-       return ["hotbar", "inventory", JI].some((JI => II.classList.contains((0, rI.E)(JI)) || "" !== II.style.getPropertyValue((0, rI.I)(JI))))
-     }
- 
-     function kI(II) {
-       return Math.abs(II) < 1 ? 0 : Math.round(II)
-     }
- 
-     function eI(II) {
-       let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(II) {
- ... (12 more removed lines; see GitHub link above)
+       __destroy_into_raw() {
+         const OO = this.__wbg_ptr;
+         return this.__wbg_ptr = 0, XO.unregister(this), OO
+       }
+       free() {
+         const OO = this.__destroy_into_raw();
+         cO.w7im(OO, 0)
+       }
+       get Rm() {
+         let OO, DO;
+         try {
+           const MO = cO.jsTl(this.__wbg_ptr);
+           return OO = MO[0], DO = MO[1], UO(MO[0], MO[1])
+         } finally {
+           cO.qWBt(OO, DO, 1)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L89-L115` → after: `L46-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L46-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/197.js#L46-L66) · [Before (L89-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/197.js#L89-L115)

```diff
-       }(II);
-       const iI = II.querySelector(EI),
-         rI = II.defaultView;
-       if (!iI || !rI || null === JI || iI.classList.contains("InventoryOpen") || iI.closest(".TouchInventoryOpen") || iI.querySelector("[data-pressing]")) return;
-       const gI = (0, pI.H)(rI.innerWidth, rI.innerHeight, JI),
-         wI = mI.map((JI => {
-           var pI;
-           const rI = iI.querySelector(JI.key),
-             mI = rI ? MI(rI) : null;
-           return {
-             vars: JI,
-             was: null !== (pI = null === mI || void 0 === mI ? void 0 : mI.move) && void 0 !== pI ? pI : {
-               x: 0,
-               y: 0
-             },
-             box: mI && mI.width > 0 && mI.height > 0 ? mI : null,
- ... (11 more removed lines; see GitHub link above)
+       }
+       get features() {
+         const OO = cO.RTTA(this.__wbg_ptr);
+         var DO = wO(OO[0], OO[1]);
+         return cO.qWBt(OO[0], 4 * OO[1], 4), DO
+       }
+       get hooks() {
+         const OO = cO.MfVJ(this.__wbg_ptr);
+         var DO = CO(OO[0], OO[1]).slice();
+         return cO.qWBt(OO[0], 1 * OO[1], 1), DO
+       }
+       mapValidationMessage(OO, DO, MO, TO, SO) {
+         let HO, IO;
+         try {
+           const aO = cO.tfVf(this.__wbg_ptr, OO, DO, MO, pO(TO), pO(SO));
+           var uO = aO[0],
+ ... (5 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L117-L129` → after: `L68-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L68-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/197.js#L68-L80) · [Before (L117-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/197.js#L117-L129)

```diff
-         of wI) {
-         let II = {
-           x: 0,
-           y: 0
-         };
-         if (uI && !MI) continue;
-         const JI = null !== LI && void 0 !== LI ? LI : uI ? MI : null;
-         if (JI) {
-           const iI = (0, pI.K)(JI, gI);
-           II = {
-             x: kI(iI.x),
-             y: kI(iI.y)
-           }
+       }
+       get moduleCodes() {
+         const OO = cO.iyKA(this.__wbg_ptr);
+         var DO = wO(OO[0], OO[1]);
+         return cO.qWBt(OO[0], 4 * OO[1], 4), DO
+       }
+       get Wm() {
+         let OO, DO;
+         try {
+           const MO = cO.QQWl(this.__wbg_ptr);
+           return OO = MO[0], DO = MO[1], UO(MO[0], MO[1])
+         } finally {
+           cO.qWBt(OO, DO, 1)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L133-L182` → after: `L83-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L83-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/197.js#L83-L110) · [Before (L133-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/197.js#L133-L182)

```diff
-     }
-     const PI = new WeakMap
-   },
-   12573: (II, JI, iI) => {
-     iI.d(JI, {
-       D: () => LI,
-       H: () => PI,
-       K: () => uI,
-       N: () => DI,
-       Q: () => cI,
-       R: () => nI,
-       T: () => xI,
-       c: () => rI,
-       f: () => mI,
-       i: () => XI,
-       j: () => wI,
- ... (34 more removed lines; see GitHub link above)
+       get reads() {
+         const OO = cO.IZcN(this.__wbg_ptr);
+         var DO = wO(OO[0], OO[1]);
+         return cO.qWBt(OO[0], 4 * OO[1], 4), DO
+       }
+       get validationModuleCodes() {
+         const OO = cO.CXYk(this.__wbg_ptr);
+         var DO = wO(OO[0], OO[1]);
+         return cO.qWBt(OO[0], 4 * OO[1], 4), DO
+       }
+       get validationModuleKeys() {
+         const OO = cO.Rk4f(this.__wbg_ptr);
+         var DO = CO(OO[0], OO[1]).slice();
+         return cO.qWBt(OO[0], 1 * OO[1], 1), DO
+       }
+       get variantFlags() {
+ ... (12 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L187-L195` → after: `L114-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L114-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/197.js#L114-L131) · [Before (L187-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/197.js#L187-L195)

```diff
-     function xI(II) {
-       let {
-         start: JI,
-         end: iI,
-         width: pI,
-         zoneRight: mI
-       } = II;
-       const EI = Math.max(0, Math.floor(iI - JI - pI));
-       return null === mI ? 0 : Math.min(EI, Math.max(0, Math.ceil(mI + rI - JI)))
+     function HO(OO, DO, MO, TO, HO, IO, uO) {
+       const kO = WO(OO, cO.jF4z),
+         aO = JO,
+         QO = WO(DO, cO.jF4z),
+         LO = JO,
+         gO = WO(MO, cO.jF4z),
+         zO = JO,
+         EO = YO(TO, cO.jF4z),
+         PO = JO,
+         xO = WO(HO, cO.jF4z),
+         XO = JO,
+         pO = WO(IO, cO.jF4z),
+         wO = JO,
+         CO = WO(uO, cO.jF4z),
+         ZO = JO,
+         KO = cO.z4i6(kO, aO, QO, LO, gO, zO, EO, PO, xO, XO, pO, wO, CO, ZO);
+ ... (2 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L198-L204` → after: `L134-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L134-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/197.js#L134-L137) · [Before (L198-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/197.js#L198-L204)

```diff
-     function kI(II) {
-       var JI;
-       const iI = II.querySelector(".JoystickZone"),
-         pI = null === iI || void 0 === iI ? void 0 : iI.getBoundingClientRect();
-       if (!iI || !pI || 0 === pI.width) return null;
-       const rI = null === (JI = iI.parentElement) || void 0 === JI ? void 0 : JI.getBoundingClientRect();
-       return rI && rI.width > 0 ? Math.min(pI.right, rI.left + rI.width * eI) : pI.right
+     function IO() {
+       const OO = cO.Wxwf();
+       var DO = wO(OO[0], OO[1]);
+       return cO.qWBt(OO[0], 4 * OO[1], 4), DO
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L208-L209` → after: `L140-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L140-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/197.js#L140-L143) · [Before (L208-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/197.js#L208-L209)

```diff
-     function PI(II) {
-       return Array.from(II.children).filter((II => !II.classList.contains("HotBarRow")))
+     function uO() {
+       const OO = cO.yU97();
+       var DO = wO(OO[0], OO[1]);
+       return cO.qWBt(OO[0], 4 * OO[1], 4), DO
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L212-L220` → after: `L146-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L146-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/197.js#L146-L147) · [Before (L212-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/197.js#L212-L220)

```diff
-     function DI(II, JI, iI, pI) {
-       let rI = II;
-       for (let mI = 0; mI < JI.length; mI++) {
-         const II = iI(rI),
-           mI = JI.filter((JI => JI.left < II.right && JI.right > II.left && JI.top < II.bottom && JI.bottom > II.top));
-         if (0 === mI.length) break;
-         rI = pI(Math.min(...mI.map((II => II.top))))
-       }
-       return rI
+     function kO() {
+       cO.mCiO()
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L223-L234` → after: `L150-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L150-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/197.js#L150-L173) · [Before (L223-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/197.js#L223-L234)

```diff
-     function LI(II) {
-       return function(II) {
-         const JI = [],
-           iI = (II, pI) => {
-             const rI = II.getBoundingClientRect();
-             if (rI.width > 0 && rI.height > 0) JI.push(II);
-             else if (pI < 2)
-               for (const JI of Array.from(II.children)) iI(JI, pI + 1)
-           };
-         for (const pI of II) iI(pI, 0);
-         return JI
-       }(PI(II).flatMap((II => II.classList.contains("AuraBarWrapper") ? [] : II.classList.contains("BottomScreenStatBarList") ? Array.from(II.children) : [II]))).filter((II => !II.matches(XI)))
+     function aO(OO, DO, MO, TO, SO) {
+       let HO, IO;
+       try {
+         const aO = WO(OO, cO.jF4z),
+           QO = JO,
+           LO = YO(DO, cO.jF4z),
+           gO = JO,
+           zO = WO(MO, cO.jF4z),
+           EO = JO,
+           PO = YO(TO, cO.jF4z),
+           xO = JO,
+           XO = function(OO, DO) {
+             const MO = DO(1 * OO.length, 1) >>> 0;
+             return jO().set(OO, MO / 1), JO = OO.length, MO
+           }(SO, cO.jF4z),
+           pO = JO,
+ ... (8 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L239-L248` → after: `L176-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L176-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/197.js#L176-L182) · [Before (L239-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/197.js#L239-L248)

```diff
-     function qI(II, JI, iI) {
-       const pI = (II.top + II.bottom) / 2;
-       let rI = II.bottom;
-       for (let EI = 0; EI <= JI.length; EI++) {
-         const iI = rI - (II.bottom - II.top),
-           mI = JI.filter((JI => JI.left < II.right && JI.right > II.left && JI.top < rI + HI && JI.bottom > iI));
-         if (0 === mI.length) break;
-         const EI = mI.reduce(((II, JI) => JI.top < II.top ? JI : II));
-         if (EI.top < pI && EI.bottom < II.bottom) return 0;
-         rI = EI.top - HI
+     function QO() {
+       let OO, DO;
+       try {
+         const MO = cO.RznY();
+         return OO = MO[0], DO = MO[1], UO(MO[0], MO[1])
+       } finally {
+         cO.qWBt(OO, DO, 1)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L255-L268` → after: `L187-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L187-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/197.js#L187-L195) · [Before (L255-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/197.js#L255-L268)

```diff
-       const JI = II.querySelector(".BottomMiddleElements"),
-         iI = JI ? Array.from(JI.querySelectorAll(XI)) : [];
-       if (0 === iI.length || II.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
-       const rI = Array.from(II.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(pI.e).filter((II => null !== II));
-       for (const pI of iI) {
-         const II = pI.getBoundingClientRect(),
-           JI = parseFloat(pI.style.getPropertyValue("--over-keys-lift")) || 0,
-           iI = II.width > 0 ? qI({
-             left: II.left,
-             top: II.top + JI,
-             right: II.right,
-             bottom: II.bottom + JI
-           }, rI, 0) : 0;
-         iI !== JI && (0 === iI ? pI.style.removeProperty("--over-keys-lift") : pI.style.setProperty("--over-keys-lift", `${iI}px`))
+       let DO, MO;
+       try {
+         const HO = cO.Ae04(OO);
+         var TO = HO[0],
+           SO = HO[1];
+         if (HO[3]) throw TO = 0, SO = 0, fO(HO[2]);
+         return DO = TO, MO = SO, UO(TO, SO)
+       } finally {
+         cO.qWBt(DO, MO, 1)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L272-L298` → after: `L199-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L199-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/197.js#L199-L200) · [Before (L272-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/197.js#L272-L298)

```diff
-     function ZI(II, JI) {
-       var iI;
-       const pI = null === (iI = II.querySelector(":scope > .AuraBarWrapper")) || void 0 === iI ? void 0 : iI.getBoundingClientRect();
-       return (pI && pI.height > 0 ? pI.top : JI) - mI
-     }
-     const KI = ".BottomScreenMessage, [data-passing-over-row]";
- 
-     function yI(II, JI, iI, pI, rI) {
-       const mI = II => II.map((II => II.getBoundingClientRect())),
-         EI = uI({
-           ...iI,
-           obstacles: mI(iI.obstacles.filter((II => !II.matches(KI))))
-         }),
-         gI = JI.ownerDocument.defaultView,
-         wI = `${null===gI||void 0===gI?void 0:gI.innerWidth}x${null===gI||void 0===gI?void 0:gI.innerHeight}:${pI}:${Math.round(iI.rowTop)}`,
-         MI = II.get(JI),
- ... (11 more removed lines; see GitHub link above)
+     function gO() {
+       return cO.a1b1() >>> 0
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L301-L303` → after: `L203-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L203-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/197.js#L203-L210) · [Before (L301-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/197.js#L301-L303)

```diff
-     function cI(II, JI, iI, pI) {
-       var rI;
-       return (null === JI || void 0 === JI ? void 0 : JI.shift) !== iI.shift && II.style.setProperty(pI.shift, `${iI.shift}px`), (null === JI || void 0 === JI ? void 0 : JI.rise) !== iI.rise && nI(II, pI.riseClass, pI.rise, iI.rise), (null !== (rI = null === JI || void 0 === JI ? … [truncated]
+     function zO() {
+       let OO, DO;
+       try {
+         const MO = cO.SWcP();
+         return OO = MO[0], DO = MO[1], UO(MO[0], MO[1])
+       } finally {
+         cO.qWBt(OO, DO, 1)
+       }
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L306-L307` → after: `L213-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L213-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/197.js#L213-L227) · [Before (L306-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/197.js#L306-L307)

```diff
-     function nI(II, JI, iI, pI) {
-       II.classList.toggle(JI, null !== pI), null === pI ? II.style.removeProperty(iI) : II.style.setProperty(iI, `${pI}px`)
+     function EO(OO, DO) {
+       let MO, TO;
+       try {
+         const IO = WO(OO, cO.jF4z),
+           uO = JO,
+           kO = YO(DO, cO.jF4z),
+           aO = JO,
+           QO = cO.ntpZ(IO, uO, kO, aO);
+         var SO = QO[0],
+           HO = QO[1];
+         if (QO[3]) throw SO = 0, HO = 0, fO(QO[2]);
+         return MO = SO, TO = HO, UO(SO, HO)
+       } finally {
+         cO.qWBt(MO, TO, 1)
+       }
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L324` → after: `L231-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L231-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/197.js#L231-L240) · [Before (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/197.js#L324)

```diff
-       kI(II) && kI(II)
+       let DO, MO;
+       try {
+         const HO = cO.oKvC(pO(OO));
+         var TO = HO[0],
+           SO = HO[1];
+         if (HO[3]) throw TO = 0, SO = 0, fO(HO[2]);
+         return DO = TO, MO = SO, UO(TO, SO)
+       } finally {
+         cO.qWBt(DO, MO, 1)
+       }
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L327-L348` → after: `L243-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L243-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/197.js#L243-L301) · [Before (L327-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/197.js#L327-L348)

```diff
-     function kI(II) {
-       var JI, iI, xI;
-       const kI = II.documentElement,
-         eI = kI.classList;
-       if (!eI.contains("TouchHotbar") || !eI.contains("TouchHotbarKeysAbove") || pI.r.some((II => eI.contains(II))) || !1 !== (null === (JI = II.defaultView) || void 0 === JI || null === (iI = JI.matchMedia) || void 0 === iI ? void 0 : iI.call(JI, mI.g).matches)) return !1;
-       const PI = II.querySelector(".HotBarContainer.Touch.KeysAbove .TouchInventoryKeys"),
-         DI = null === PI || void 0 === PI ? void 0 : PI.closest(".BottomMiddleElements"),
-         LI = null === PI || void 0 === PI ? void 0 : PI.parentElement,
-         XI = null === LI || void 0 === LI ? void 0 : LI.querySelector(".HotBarGameItemsContainer");
-       if (!PI || !DI || !LI || !XI || DI.classList.contains("TouchInventoryOpen") || PI.querySelector("[data-pressing]")) return !1;
-       const HI = function(II, JI) {
-           const iI = II.getBoundingClientRect();
-           if (0 === iI.width) return null;
-           const pI = [iI, ...Array.from(II.children).filter((II => {
-             const iI = (0, EI.i)(II);
-             return null !== iI && !(0, EI.l)(JI, iI)
- ... (6 more removed lines; see GitHub link above)
+     function xO() {
+       return {
+         __proto__: null,
+         g2CP: {
+           __proto__: null,
+           InOx: function(OO, DO) {
+             return pO(Error(UO(OO, DO)))
+           },
+           HjEF: function(OO) {
+             return null === eO(OO)
+           },
+           N132: function(OO) {
+             return "string" === typeof eO(OO)
+           },
+           pFiG: function(OO, DO) {
+             const MO = eO(DO),
+ ... (43 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L391-L410` → after: `L306-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L306-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/197.js#L306-L310) · [Before (L391-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/197.js#L391-L410)

```diff
-   },
-   12598: (II, JI, iI) => {
-     iI.d(JI, {
-       e: () => CI,
-       i: () => WI
-     });
-     var pI = iI(66),
-       rI = iI(19),
-       mI = iI(12556),
-       EI = iI(4523),
-       gI = iI(12581),
-       wI = iI(6446),
-       MI = iI(1477),
-       uI = iI(12573),
-       xI = iI(12590);
-     const kI = 6;
- ... (4 more removed lines; see GitHub link above)
+     Symbol.dispose && (SO.prototype[Symbol.dispose] = SO.prototype.free);
+     const XO = "undefined" === typeof FinalizationRegistry ? {
+       register: () => {},
+       unregister: () => {}
+     } : new FinalizationRegistry((OO => cO.w7im(OO, 1)));
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L413-L441` → after: `L313-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L313-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/197.js#L313-L315) · [Before (L413-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/197.js#L413-L441)

```diff
-       var JI, iI, pI, rI;
-       const mI = II.querySelector(".BottomMiddleElements"),
-         EI = null === mI || void 0 === mI || null === (JI = mI.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer")) || void 0 === JI ? void 0 : JI.getBoundingClientRect();
-       if (!mI || !EI || 0 === EI.width || mI.classList.contains("TouchInventoryOpen")) return;
-       const wI = null === (iI = mI.querySelector(":scope > .AuraBarWrapper")) || void 0 === iI ? void 0 : iI.getBoundingClientRect(),
-         MI = parseFloat(null !== (pI = null === (rI = II.defaultView) || void 0 === rI ? void 0 : rI.getComputedStyle(II.documentElement).fontSize) && void 0 !== pI ? pI : "") || 16,
-         xI = [...(0, uI.D)(mI), ...Array.from(mI.querySelectorAll(uI.i)), ...Array.from(mI.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey"))].map((II => II.classList.contains("TouchInventoryKey") ? (0, gI.e)(II) : II.getBoundingClientRect())).filter((II => null !== I … [truncated]
-         kI = wI && wI.height > 0 ? null : function(II) {
-           let {
-             slotsLeft: JI,
-             slotsRight: iI,
-             slotsTop: pI,
-             reach: rI,
-             minRoom: mI,
-             boxes: EI
-           } = II, gI = iI + PI;
- ... (13 more removed lines; see GitHub link above)
+       iO === yO.length && yO.push(yO.length + 1);
+       const DO = iO;
+       return iO = yO[DO], yO[DO] = OO, DO
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L445-L499` → after: `L318-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L318-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/197.js#L318-L323) · [Before (L445-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/197.js#L445-L499)

```diff
-     function qI(II) {
-       var JI, iI, pI, rI;
-       let mI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JI => (0, uI.K)({
-         ...II,
-         ...JI
-       });
-       if (II.shopMoved) return {
-         overSlots: !0,
-         shift: (0, uI.T)({
-           start: II.slotsLeft,
-           end: II.slotsRight,
-           width: II.width,
-           zoneRight: II.zoneRight
-         }),
-         rise: null
-       };
- ... (39 more removed lines; see GitHub link above)
+     function wO(OO, DO) {
+       OO >>>= 0;
+       const MO = KO(),
+         TO = [];
+       for (let SO = OO; SO < OO + 4 * DO; SO += 4) TO.push(fO(MO.getUint32(SO, !0)));
+       return TO
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L503` → after: `L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/197.js#L327) · [Before (L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/197.js#L503)

```diff
-       return null === JI ? null : Math.min(JI, Math.max(0, Math.floor(II.rowTop - II.height)))
+       return OO >>>= 0, jO().subarray(OO / 1, OO / 1 + DO)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L506-L514` → after: `L331-L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L331-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/197.js#L331-L332) · [Before (L506-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/197.js#L506-L514)

```diff
-     function ZI(II, JI, iI, pI) {
-       var rI;
-       const mI = JI.right - Math.max(II.width, yI);
-       return KI(II, JI, iI, pI, null !== (rI = II.keyFaces) && void 0 !== rI ? rI : [], uI.f, (iI => ({
-         left: mI,
-         top: iI - Math.max(II.height, yI),
-         right: JI.right,
-         bottom: iI
-       })))
+     function KO() {
+       return null !== ZO && ZO.buffer === cO.memory.buffer || (ZO = new DataView(cO.memory.buffer)), ZO
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L517-L526` → after: `L335-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L335-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/197.js#L335-L342) · [Before (L517-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/197.js#L517-L526)

```diff
-     function KI(II, JI, iI, pI, rI, mI, EI) {
-       return (0, uI.N)(iI, rI, (iI => EI(null === iI ? JI.besideBottom : II.rowTop - iI)), (iI => {
-         var rI;
-         const EI = iI - mI;
-         return null !== (rI = pI({
-           ...JI,
-           besideBottom: EI,
-           judge: !0
-         })) && void 0 !== rI ? rI : Math.ceil(II.rowTop - EI)
-       }))
+     function UO(OO, DO) {
+       return function(OO, DO) {
+         dO += DO, dO >= lO && (NO = new TextDecoder("utf-8", {
+           ignoreBOM: !0,
+           fatal: !0
+         }), NO.decode(), dO = DO);
+         return NO.decode(jO().subarray(OO, OO + DO))
+       }(OO >>> 0, DO)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L528-L530` → after: `L344-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L344-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/197.js#L344-L346) · [Before (L528-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/197.js#L528-L530)

```diff
-     const yI = 36,
-       cI = new WeakMap,
-       nI = new WeakMap;
+     let sO = null;
+     let AO = null;
+     let RO = null;
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L532-L536` → after: `L348-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L348-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/197.js#L348-L349) · [Before (L532-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/197.js#L532-L536)

```diff
-     function CI(II) {
-       let {
-         inGame: JI = !0
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       FI(II) && FI(II), (0, eI.c)(II), (0, HI.e)(II), JI && (0, xI.k)(II), (0, uI.z)(II), XI(II)
+     function jO() {
+       return null !== RO && 0 !== RO.byteLength || (RO = new Uint8Array(cO.memory.buffer)), RO
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L540-L599` → after: `L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/197.js#L353) · [Before (L540-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/197.js#L540-L599)

```diff
-       var JI, iI;
-       const pI = II.documentElement.classList,
-         rI = (0, xI.l)(II.documentElement, "shop"),
-         mI = II.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
-         EI = null === mI || void 0 === mI ? void 0 : mI.parentElement,
-         gI = null === mI || void 0 === mI ? void 0 : mI.closest(".BottomMiddleElements"),
-         wI = null === gI || void 0 === gI ? void 0 : gI.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer");
-       if (!mI || !EI || !gI || !wI || gI.classList.contains("TouchInventoryOpen")) return !1;
-       const eI = cI.get(gI);
-       if (function(II, JI) {
-           var iI;
-           return !(!II.contains("TouchHotbar") || !II.contains("TouchHotbarBagOnly")) && (uI.r.some((JI => II.contains(JI))) || II.contains("HudMove-shop") && !0 === (null === JI || void 0 === JI || null === (iI = JI.matchMedia) || void 0 === iI ? void 0 : iI.call(JI, MI.g).match … [truncated]
-         }(pI, II.defaultView)) return NI(gI, eI, {
-         shift: 0,
-         rise: null,
-         overSlots: !1
- ... (44 more removed lines; see GitHub link above)
+       return yO[OO]
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L602-L609` → after: `L359-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L359-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/197.js#L359-L361) · [Before (L602-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/197.js#L602-L609)

```diff
-     function NI(II, JI, iI) {
-       var pI;
-       cI.set(II, iI), (null === JI || void 0 === JI ? void 0 : JI.overSlots) !== iI.overSlots && II.classList.toggle("ShopOverSlots", iI.overSlots);
-       return (0, uI.Q)(II, JI, iI, {
-         shift: "--touch-shop-above-shift",
-         riseClass: "ShopAboveUp",
-         rise: "--touch-shop-above-rise"
-       }) || (null !== (pI = null === JI || void 0 === JI ? void 0 : JI.overSlots) && void 0 !== pI && pI) !== iI.overSlots
+     function YO(OO, DO) {
+       const MO = DO(4 * OO.length, 4) >>> 0;
+       return (null !== AO && 0 !== AO.byteLength || (AO = new Uint32Array(cO.memory.buffer)), AO).set(OO, MO / 4), JO = OO.length, MO
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L612-L616` → after: `L364-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L364-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/197.js#L364-L368) · [Before (L612-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/197.js#L612-L616)

```diff
-     function AI(II) {
-       return Array.from(II.querySelectorAll(VI)).flatMap((II => {
-         const JI = II.firstElementChild ? (0, gI.d)(II) : null;
-         return JI && JI.right > JI.left && JI.bottom > JI.top ? [JI] : []
-       }))
+     function WO(OO, DO) {
+       const MO = DO(4 * OO.length, 4) >>> 0,
+         TO = KO();
+       for (let SO = 0; SO < OO.length; SO++) TO.setUint32(MO + 4 * SO, pO(OO[SO]), !0);
+       return JO = OO.length, MO
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L621-L683` → after: `L372-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L372-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/197.js#L372-L375) · [Before (L621-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/197.js#L621-L683)

```diff
-       return Array.from(II.querySelectorAll(VI)).flatMap((II => {
-         const JI = II.getBoundingClientRect();
-         return JI.width > 0 && JI.height > 0 ? [(0, mI.i)(JI)] : []
-       }))
-     }
- 
-     function WI(II, JI, iI) {
-       (0, pI.useLayoutEffect)((() => {
-         var JI;
-         const pI = null === (JI = II.current) || void 0 === JI ? void 0 : JI.closest(".BottomMiddleElements");
-         if (!pI || iI) return;
-         const mI = new ResizeObserver((() => {
-           PI(!1)
-         }));
-         let gI = "";
-         const MI = new MutationObserver((II => {
- ... (47 more removed lines; see GitHub link above)
+       const DO = eO(OO);
+       return function(OO) {
+         OO < 1028 || (yO[OO] = iO, iO = OO)
+       }(OO), DO
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L685-L689` → after: `L377-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L377-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/197.js#L377-L379) · [Before (L685-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/197.js#L685-L689)

```diff
-   },
-   12604: (II, JI, iI) => {
-     iI.d(JI, {
-       e: () => LI,
-       g: () => DI
+     let NO = new TextDecoder("utf-8", {
+       ignoreBOM: !0,
+       fatal: !0
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L691-L767` → after: `L381-L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L381-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/197.js#L381-L389) · [Before (L691-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/197.js#L691-L767)

```diff
-     var pI = iI(12556),
-       rI = iI(12573),
-       mI = iI(12590),
-       EI = iI(1477),
-       gI = iI(6945);
-     const wI = 36;
- 
-     function MI(II, JI, iI, mI) {
-       var EI, gI;
-       let wI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : rI.c;
-       if (!JI) return {
-         x: 0,
-         y: 0
-       };
-       const MI = {
-         left: JI.left - wI,
- ... (61 more removed lines; see GitHub link above)
+     NO.decode();
+     const lO = 2146435072;
+     let dO = 0;
+     const qO = new TextEncoder;
+     "encodeInto" in qO || (qO.encodeInto = function(OO, DO) {
+       const MO = qO.encode(OO);
+       return DO.set(MO), {
+         read: OO.length,
+         written: MO.length
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L909-L914` → after: `L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/197.js#L392) · [Before (L909-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/197.js#L909-L914)

```diff
-     var pI = iI(66),
-       rI = iI(1182),
-       mI = iI(1477),
-       EI = iI(2002),
-       gI = iI(4523),
-       wI = iI(12573);
+     let hO, rO, cO, JO = 0;
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L917-L962` → after: `L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/197.js#L395) · [Before (L917-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/197.js#L917-L962)

```diff
-       return parseFloat(getComputedStyle(II.documentElement).getPropertyValue(JI))
-     }
- 
-     function uI(II) {
-       var JI, iI;
-       if (MI(II, "--touch-hotbar-ends-spare") >= 0) return "ends";
-       const pI = II.defaultView;
-       return (!0 === (null === pI || void 0 === pI || null === (JI = pI.matchMedia) || void 0 === JI ? void 0 : JI.call(pI, mI.d).matches) || !0 === (null === pI || void 0 === pI || null === (iI = pI.matchMedia) || void 0 === iI ? void 0 : iI.call(pI, mI.g).matches)) && !II.docum … [truncated]
-     }
- 
-     function xI(II) {
-       var JI, iI;
-       const pI = II.documentElement.classList;
-       return wI.j.some((II => pI.contains(II))) || !0 !== (null === (JI = II.defaultView) || void 0 === JI || null === (iI = JI.matchMedia) || void 0 === iI ? void 0 : iI.call(JI, mI.d).matches) ? null : MI(II, "--touch-hotbar-open-ends-spare") >= 0 ? "ends" : "above"
-     }
- 
- ... (30 more removed lines; see GitHub link above)
+       return rO = OO, cO = OO.exports, hO = DO, ZO = null, sO = null, AO = null, RO = null, cO.glZj(), cO
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L966-L969` → after: `L399-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L399-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/197.js#L399-L405) · [Before (L966-L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/197.js#L966-L969)

```diff
-       if (II.classList.contains("TouchInventoryKey") && II.classList.contains("Hidden")) return null;
-       const JI = II.ownerDocument.documentElement.classList,
-         iI = II.classList.contains("ShopKey") ? "HudHide-shop" : II.classList.contains("BagKey") ? "HudHide-bag" : null;
-       return null !== iI && (JI.contains(iI) || JI.contains("HudHide-inventory")) ? null : uI(II)
+       if (void 0 !== cO) return cO;
+       void 0 !== OO && (Object.getPrototypeOf(OO) === Object.prototype ? ({
+         module: OO
+       } = OO) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
+       const DO = xO();
+       OO instanceof WebAssembly.Module || (OO = new WebAssembly.Module(OO));
+       return BO(new WebAssembly.Instance(OO, DO), OO)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L971-L975` → after: `L407-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L407-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/197.js#L407-L413) · [Before (L971-L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/197.js#L971-L975)

```diff
- 
-     function kI(II) {
-       const JI = uI(II),
-         iI = II.firstElementChild;
-       if (null === JI) return null;
+     async function FO(OO) {
+       if (void 0 !== cO) return cO;
+       void 0 !== OO && (Object.getPrototypeOf(OO) === Object.prototype ? ({
+         module_or_path: OO
+       } = OO) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
+       const DO = xO();
+       ("string" === typeof OO || "function" === typeof Request && OO instanceof Request || "function" === typeof URL && OO instanceof URL) && (OO = fetch(OO));
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L977-L1042` → after: `L415-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L415-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/197.js#L415-L432) · [Before (L977-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/197.js#L977-L1042)

```diff
-         x: pI,
-         y: rI
-       } = (0, mI.d)(JI), EI = iI.offsetWidth / 2, gI = iI.offsetHeight / 2;
-       return {
-         left: pI - EI,
-         top: rI - gI,
-         right: pI + EI,
-         bottom: rI + gI
-       }
-     }
-     const eI = `.TouchInventoryKey, .TouchSprintKey, ${EI.c}`;
- 
-     function PI(II, JI) {
-       const iI = JI.map((JI => {
-         const iI = II.ownerDocument.createElement("div");
-         return iI.className = `TouchSlotProbe TouchSlot${JI}`, {
- ... (50 more removed lines; see GitHub link above)
+         instance: MO,
+         module: TO
+       } = await async function(OO, DO) {
+         if ("function" === typeof Response && OO instanceof Response) {
+           if (!OO.ok) throw new Error(`failed to fetch Wasm: ${OO.status} ${OO.statusText} fetching '${OO.url}'`);
+           if ("function" === typeof WebAssembly.instantiateStreaming) try {
+             return await WebAssembly.instantiateStreaming(OO, DO)
+           } catch (MO) {
+             if (! function(OO) {
+                 switch (OO) {
+                   case "basic":
+                   case "cors":
+                   case "default":
+                     return !0
+                 }
+                 return !1
+ ... (2 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L1044` → after: `L434-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L434-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/197.js#L434-L453) · [Before (L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/197.js#L1044)

```diff
-           of iI) II.remove()
+           const TO = await OO.arrayBuffer();
+           return await WebAssembly.instantiate(TO, DO)
+         } {
+           const MO = await WebAssembly.instantiate(OO, DO);
+           return MO instanceof WebAssembly.Instance ? {
+             instance: MO,
+             module: OO
+           } : MO
+         }
+       }(await OO, DO);
+       return BO(MO, TO)
+     }
+     var tO = MO(3338),
+       oO = MO(10066);
+     class vO extends Error {
+       stage;
+ ... (4 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L1048-L1068` → after: `L459-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L459-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/197.js#L459-L472) · [Before (L1048-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/197.js#L1048-L1068)

```diff
-     function DI(II, JI) {
-       const [iI, mI] = (0, pI.useState)((() => (0, gI.i)(II)));
-       return (0, pI.useLayoutEffect)((() => {
-         var iI;
-         const pI = JI.current;
-         if (!pI) return;
-         const wI = (0, gI.i)(II),
-           uI = () => {
-             const II = PI(pI, wI);
-             mI((JI => {
-               const iI = null !== II && void 0 !== II ? II : JI.length === wI.length ? JI : wI;
-               return iI.join() === JI.join() ? JI : iI
-             }))
-           };
-         uI(), window.addEventListener("resize", uI);
-         const xI = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(uI);
- ... (5 more removed lines; see GitHub link above)
+     function GO() {
+       return VO ? Promise.resolve(VO) : (bO || (bO = async function() {
+         let OO;
+         try {
+           OO = await (0, tO.C)(new MO.U(MO(10073)), (0, oO.d)("bloxd_wasm_shader_pack", "optional"))
+         } catch (DO) {
+           throw new vO((0, tO.I)(DO), DO)
+         }
+         try {
+           await FO({
+             module_or_path: OO
+           })
+         } catch (DO) {
+           throw new vO("instantiate", DO)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L1070` → after: `L474-L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L474-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/197.js#L474-L477) · [Before (L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/197.js#L1070)

```diff
-       }), [II, JI]), iI.length === (0, gI.i)(II).length ? iI : (0, gI.i)(II)
+         return VO = TO, VO
+       }(), bO.then(void 0, (() => {
+         bO = null
+       }))), bO)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L1072-L1095` → after: `L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/197.js#L479) · [Before (L1072-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/197.js#L1072-L1095)

```diff
-   },
-   12556: (II, JI, iI) => {
-     iI.d(JI, {
-       A: () => wI,
-       D: () => kI,
-       H: () => MI,
-       K: () => PI,
-       L: () => mI,
-       d: () => rI,
-       f: () => gI,
-       i: () => pI,
-       l: () => DI,
-       m: () => eI,
-       q: () => uI,
-       t: () => EI,
-       v: () => LI,
- ... (8 more removed lines; see GitHub link above)
+     var nO = MO(10077);
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L1098-L1101` → after: `L482-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L482-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/197.js#L482-L488) · [Before (L1098-L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/197.js#L1098-L1101)

```diff
-       return {
-         x: (II.left + II.right) / 2,
-         y: (II.top + II.bottom) / 2
-       }
+       let [DO, MO, TO, SO] = OO;
+       const HO = {
+         file: DO,
+         line: MO,
+         message: TO
+       };
+       return SO && (HO.variants = SO.map(nO.k)), HO
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L1105-L1121` → after: `L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/197.js#L492) · [Before (L1105-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/197.js#L1105-L1121)

```diff
-       return 0 === II.length ? null : II.reduce(((II, JI) => ({
-         left: Math.min(II.left, JI.left),
-         top: Math.min(II.top, JI.top),
-         right: Math.max(II.right, JI.right),
-         bottom: Math.max(II.bottom, JI.bottom)
-       })))
-     }
- 
-     function EI(II, JI) {
-       const iI = Math.max(0, (JI - (II.right - II.left)) / 2),
-         pI = Math.max(0, (JI - (II.bottom - II.top)) / 2);
-       return {
-         left: II.left - iI,
-         top: II.top - pI,
-         right: II.right + iI,
-         bottom: II.bottom + pI
- ... (1 more removed lines; see GitHub link above)
+       return JSON.parse(OO).map(OD)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L1125-L1150` → after: `L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/197.js#L496) · [Before (L1125-L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/197.js#L1125-L1150)

```diff
-       return JI.x >= II.left && JI.x <= II.right && JI.y >= II.top && JI.y <= II.bottom
-     }
- 
-     function wI(II, JI, iI) {
-       let pI = null,
-         mI = 1 / 0;
-       for (const {
-           id: rI,
-           box: EI
-         }
-         of JI) {
-         const JI = (EI.right - EI.left) * (EI.bottom - EI.top);
-         gI(EI, II) && JI < mI && (mI = JI, pI = rI)
-       }
-       if (null !== pI) return pI;
-       let wI = 1 / 0;
- ... (10 more removed lines; see GitHub link above)
+       if (!Number.isInteger(OO) || OO < 0 || OO > 4294967295) throw new Error(`${DO} ${OO} is not a whole number from 0 to 4294967295`);
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L1154-L1186` → after: `L500-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L500-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/197.js#L500-L501) · [Before (L1154-L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/197.js#L1154-L1186)

```diff
-     function MI(II, JI, iI) {
-       return {
-         left: iI.left,
-         top: iI.top,
-         right: II - iI.right,
-         bottom: JI - iI.bottom
-       }
-     }
- 
-     function uI(II, JI, iI, pI) {
-       const rI = (II, JI, iI) => Math.max(Math.min(JI, 0), Math.min(Math.max(iI, 0), II));
-       return {
-         x: rI(JI, pI.left - II.left, pI.right - II.right),
-         y: rI(iI, pI.top - II.top, pI.bottom - II.bottom)
-       }
-     }
- ... (17 more removed lines; see GitHub link above)
+     function TD(OO) {
+       return [OO.named.map((OO => OO.name)), Uint32Array.from(OO.named, (OO => MD(OO.id, "Texture ID")))]
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L1190-L1193` → after: `L508-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L508-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/197.js#L508-L512) · [Before (L1190-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/197.js#L1190-L1193)

```diff
-       const iI = (II, JI, iI, pI) => JI - II > pI - iI ? iI - II > JI - pI ? pI - JI : iI - II : II < iI ? iI - II : JI > pI ? pI - JI : 0;
-       return {
-         x: iI(II.left, II.right, JI.left, JI.right),
-         y: iI(II.top, II.bottom, JI.top, JI.bottom)
+       if (ID.has(OO)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
+       try {
+         return DO()
+       } catch (MO) {
+         throw MO instanceof WebAssembly.RuntimeError && ID.add(OO), MO
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L1365-L1406` → after: `L517-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L517-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/197.js#L517-L577) · [Before (L1365-L1406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/197.js#L1365-L1406)

```diff
-       let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-       const iI = II.querySelector(".InGameUi .TouchComponentsButtons");
-       if (!iI) return wI;
-       const pI = {},
-         rI = {};
-       for (const wI of mI) {
-         const II = iI.querySelector(`.TouchSlot${wI} > .TouchKey`);
-         if (II) {
-           var EI, gI;
-           pI[wI] = II.cloneNode(!0);
-           const JI = (null !== (EI = null === (gI = II.querySelector(".TouchKeyLabel")) || void 0 === gI ? void 0 : gI.textContent) && void 0 !== EI ? EI : "").split(/\s+/).filter((II => !/[\d\xd7]/.test(II))).join(" ");
-           JI && (rI[wI] = JI)
-         }
-       }
-       const MI = JI => {
-           const iI = II.querySelector(`.InGameUi ${JI}`);
- ... (26 more removed lines; see GitHub link above)
+       let DO = HD.get(OO);
+       if (!DO) {
+         let MO, TO;
+         DO = {
+           UW: (DO, MO) => uD(OO, (() => function(OO, DO, MO) {
+             const TO = OO.UW(DO.map((OO => OO.path)), DO.map((OO => OO.source)), ...TD(MO), MO.aliases.map((OO => OO.name)), MO.aliases.map((OO => OO.texture)), MO.aliases.map((OO => OO.kind)));
+             let SO = !1;
+             try {
+               const OO = TO.validationModuleCodes,
+                 DO = Array.from(TO.validationModuleKeys, ((DO, MO) => ({
+                   key: (0, nO.k)(DO),
+                   code: OO[MO]
+                 }))),
+                 MO = {
+                   errors: DD(TO.Rm),
+                   offInStrict: DD(TO.Wm),
+ ... (45 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L1411-L1417` → after: `L587-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L587-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/197.js#L587-L602) · [Before (L1411-L1417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/197.js#L1411-L1417)

```diff
-     function kI(II, JI) {
-       const {
-         faces: iI
-       } = II;
-       if (null === iI) return [];
-       const pI = new Set(Object.keys(iI).map((II => EI[II])));
-       return gI(JI).filter((II => !pI.has(EI[II])))
+     function ED() {
+       return zD ??= async function() {
+         if ("undefined" === typeof WebAssembly) return PD("unsupported", "This browser has no WebAssembly"), null;
+         const OO = (0, LD.c)().then((() => !0), (OO => (console.error("Could not load the shader pack textures, so shader packs can't run", OO), !1)));
+         try {
+           await (0, QD.j)();
+           const DO = await async function() {
+             let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GO;
+             return kD(await OO())
+           }();
+           return await OO ? DO : null
+         } catch (DO) {
+           const OO = DO instanceof Error ? DO.message : String(DO);
+           return PD(aD.b[DO instanceof vO ? DO.stage : "instantiate"], OO), null
+         }
+       }(), zD
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L1421-L1529` → after: `L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/197.js#L606) · [Before (L1421-L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/197.js#L1421-L1529)

```diff
-       II.replaceChildren(...[...JI.childNodes].map((II => II.cloneNode(!0))))
-     }
-   },
-   12558: (II, JI, iI) => {
-     iI.d(JI, {
-       c: () => gI,
-       g: () => uI
-     });
-     var pI = iI(12556),
-       rI = iI(12547),
-       mI = iI(4437),
-       EI = iI(4511);
-     const gI = 2,
-       wI = new Set(["effects"]),
-       MI = (II, JI, iI) => {
-         const pI = (0, rI.u)(JI).includes(II) ? II : (0, rI.u)(II).includes(JI) ? JI : null;
- ... (93 more removed lines; see GitHub link above)
+       (0, aD.f)(gD, `Shader pack wasm ${OO}, so shader packs can't run: ${DO}`, DO, `shader_pack_${OO}`)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L1532-L1657` → after: `L609-L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L609-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/197.js#L609-L610) · [Before (L1532-L1657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/197.js#L1532-L1657)

```diff
-   12222: (II, JI, iI) => {
-     iI.d(JI, {
-       d: () => rI,
-       h: () => pI
-     });
-     const pI = "controllerOpenKeyboard",
-       rI = "controllerKeyboardVisible"
-   },
-   12353: (II, JI, iI) => {
-     iI.d(JI, {
-       d: () => XI,
-       h: () => ZI,
-       k: () => hI,
-       o: () => qI,
-       s: () => KI,
-       t: () => yI
- ... (110 more removed lines; see GitHub link above)
+   10073: (OO, DO, MO) => {
+     OO.exports = MO.p + "static/media/bloxd_wasm_shader_pack_bg.6888b7a88e8ba1caac60.wasm"
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L1659` → after: `L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/197.js#L612) · [Before (L1659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/197.js#L1659)

```diff
-   12527: (II, JI, iI) => {
+   10066: (OO, DO, MO) => {
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L1661-L1662` → after: `L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/197.js#L614) · [Before (L1661-L1662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/197.js#L1661-L1662)

```diff
-       b: () => gI,
-       e: () => wI
+       d: () => IO
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L1664-L1666` → after: `L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/197.js#L616) · [Before (L1664-L1666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/197.js#L1664-L1666)

```diff
-     var pI = iI(12),
-       rI = iI(1829),
-       mI = iI(114);
+     var TO = MO(3338);
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L1668-L1712` → after: `L618-L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L618-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/197.js#L618-L629) · [Before (L1668-L1712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/197.js#L1668-L1712)

```diff
-       blockMined: {
-         pattern: [18],
-         priority: 1,
-         minGapMs: 120
-       },
-       hitLanded: {
-         pattern: [20],
-         priority: 2,
-         minGapMs: 80
-       },
-       damageTaken: {
-         pattern: [45],
-         priority: 3,
-         minGapMs: 250
-       },
-       fishBite: {
- ... (29 more removed lines; see GitHub link above)
+       bloxd_wasm: () => "ac1745b812854f0245e4dcaecd6c4517fd34a0e5cbeae62ae3e5cec2370aef3a",
+       bloxd_wasm_client: () => "b1c62058b6a79b6b6644665e1932d10904aa00b788782516418e1ff72c8403bc",
+       bloxd_wasm_workers: () => "9853c6fa86f7854c166d9d9e5a39c811b2f80ab8466d7158e2fad80ea8bbe1e8",
+       bloxd_wasm_models: () => "0d3fbdd92dc27435d571b4b74c5849530612d424ea837582d540e6c81e273d56",
+       bloxd_wasm_webgpu: () => "67f3d75cfd8aaea5f644c931408cf25c9f5881d164f4b76ffc151d3c0f37b330",
+       bloxd_wasm_webgl: () => "ff98888c91b51657836efeeb58e2e156a8f03b1c854ae285d72b6e318b3f271b",
+       bloxd_wasm_webgl1: () => "fd9a6fc279e51830e6dcfff114425a93a87333cce9e041a85543f48c69f21bea",
+       bloxd_wasm_replay: () => "9b458f53173693283834334c54eec1452c8b1ab08b5037ab7e0bb63432e448dd",
+       bloxd_wasm_recorder: () => "ed4d8434053a4a196614a191a1205d787e6fbd104524fa8ea6471a7ef73a27b8",
+       bloxd_wasm_anim: () => "09f46ac75827827d12893959684881e172a509d0a94435ed90fe37d6b26d4e79",
+       bloxd_wasm_textures: () => "d8e9d184ecdfe946d645e3db58b025e2ec122932639ce3af04d7ffab2d4b6052",
+       bloxd_wasm_shader_pack: () => "ebe393651b15beec8c3cf5761f276cfafe08920002ee98b58dda610998232c77"
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L1715-L1716` → after: `L633-L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L633-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/197.js#L633-L644) · [Before (L1715-L1716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/197.js#L1715-L1716)

```diff
-     function gI() {
-       return (0, mI.isMobile)() && "function" === typeof navigator.vibrate
+     function IO(OO, DO) {
+       const MO = Object.prototype.hasOwnProperty.call(SO, OO) ? SO[OO]() : void 0;
+       if (void 0 !== MO) return {
+         sha256: MO,
+         onMismatch: () => {
+           (0, HO.l)(OO, DO)
+         },
+         onReloaded: () => {
+           (0, HO.l)(OO, "reload")
+         }
+       };
+       throw new TO.k(`${OO} has no release digest, so this build refuses it`)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L1739` → after: `L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/197.js#L647) · [Before (L1739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/197.js#L1739)

```diff
-   12414: (II, JI, iI) => {
+   10077: (OO, DO, MO) => {
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L1742` → after: `L650-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L650-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/197.js#L650-L652) · [Before (L1742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/197.js#L1742)

```diff
-       f: () => rI
+       g: () => eO,
+       j: () => sO,
+       k: () => UO
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L1744-L1750` → after: `L654-L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L654-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/197.js#L654-L676) · [Before (L1744-L1750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/197.js#L1744-L1750)

```diff
-     let pI = null;
- 
-     function rI() {
-       pI = performance.now()
-     }
- 
-     function mI() {
+     var TO = MO(5660);
+     const SO = 8,
+       HO = 3,
+       IO = 1,
+       uO = 2,
+       kO = 4,
+       aO = 8,
+       QO = 16,
+       LO = 32,
+       gO = 64,
+       zO = 128,
+       EO = 256,
+       PO = 512,
+       xO = 1024,
+       XO = 2048,
+       pO = 16384,
+ ... (7 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L1765` → after: `L680-L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L680-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/197.js#L680-L683) · [Before (L1765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/197.js#L1765)

```diff
-     function EI() {
+     function KO(OO) {
+       if (0 === OO) return null;
+       const DO = CO[OO];
+       if (void 0 === DO) throw new Error(`${OO} is not a shader pack hook function id`);
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L1770` → after: `L688-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L688-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/197.js#L688-L692) · [Before (L1770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/197.js#L1770)

```diff
-       II !== mI && (mI = II, pI.p.Mx(rI, II))
+       const DO = TO.c.length;
+       return {
+         strict: OO >= DO,
+         program: TO.c[OO % DO]
+       }
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L1773-L1774` → after: `L695-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L695-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/197.js#L695-L696) · [Before (L1773-L1774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/197.js#L1773-L1774)

```diff
-     function wI(II, JI) {
-       return null !== II && null !== JI && II > JI
+     function sO(OO) {
+       return Number(OO.strict) * TO.c.length + TO.c.indexOf(OO.program)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L1776-L1779` → after: `L698-L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L698-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/197.js#L698-L700) · [Before (L1776-L1779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/197.js#L1776-L1779)

```diff
-   },
-   12343: (II, JI, iI) => {
-     function pI(II, JI) {
-       return !II.hidden && (JI || !II.isRewardedAd)
+ 
+     function AO(OO) {
+       return "" === OO ? [] : OO.split(" ")
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L1783` → after: `L704-L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L704-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/197.js#L704-L707) · [Before (L1783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/197.js#L1783)

```diff
-       return "object" === typeof II ? II.option : II
+       if (null === OO) return 0;
+       if (OO === TO.k) return EO;
+       if (OO === TO.h) return PO;
+       throw new Error(`"${OO}" is not what bloxdSky calls`)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L1786-L1791` → after: `L710-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L710-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/197.js#L710-L725) · [Before (L1786-L1791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/197.js#L1786-L1791)

```diff
-     function mI(II, JI) {
-       var iI;
-       if ("dropdown" === (null === (iI = II.userInput) || void 0 === iI ? void 0 : iI.type) && "object" === typeof II.userInput.dropdownOptions[0]) {
-         for (const iI of II.userInput.dropdownOptions)
-           if (rI(iI) === JI) return "object" === typeof iI ? iI.cost : II.cost;
-         console.error("Didn't find matching option for dropdown item. Item:", II, "input:", JI)
+     function jO(OO) {
+       const DO = {
+         variantFlags: new Uint16Array(SO),
+         hooks: new Uint8Array(SO * HO),
+         moduleCodes: Array(SO).fill(""),
+         reads: Array(2 * SO).fill("")
+       };
+       for (const MO of OO) {
+         const OO = sO(MO.key),
+           TO = (OO, DO) => null === MO.hooks.surface || MO.reads.fragment.includes(OO) ? 0 : DO;
+         DO.variantFlags[OO] = (MO.sceneDepth ? IO : 0) | (MO.movesVertices ? uO : 0) | (MO.sunShadow ? kO : 0) | (MO.airShadow ? aO : 0) | (MO.discards ? QO : 0) | TO("localPosition", LO) | TO("enchantSpeed", gO) | TO("enchantTier", zO) | RO(MO.sky) | (MO.noise ? xO : 0) | (MO.st … [truncated]
+       }
+       if (OO.some((OO => void 0 !== OO.retryModuleCode))) {
+         const MO = Array(SO).fill("");
+         for (const DO of OO) MO[sO(DO.key)] = DO.retryModuleCode ?? "";
+         DO.moduleCodes.push(...MO)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L1793` → after: `L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/197.js#L727) · [Before (L1793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/197.js#L1793)

```diff
-       return II.cost
+       return DO
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L1796-L1799` → after: `L730-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L730-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/197.js#L730-L766) · [Before (L1796-L1799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/197.js#L1796-L1799)

```diff
-     function EI(II, JI, iI) {
-       var pI;
-       const rI = null !== (pI = iI.excludedPlayers) && void 0 !== pI ? pI : [JI];
-       return II.filter((II => !rI.includes(II)))
+     function eO(OO) {
+       const {
+         hooks: DO,
+         moduleCodes: MO,
+         reads: LO
+       } = OO;
+       return Array.from(OO.variantFlags, ((OO, gO) => {
+         const zO = gO * HO,
+           CO = MO[SO + gO];
+         return {
+           key: UO(gO),
+           hooks: {
+             vertex: KO(DO[zO]),
+             surface: KO(DO[zO + 1]),
+             light: KO(DO[zO + 2])
+           },
+ ... (21 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/198.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/198.js` (48 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/198.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/198.js#L2)

```diff
- export const ids = [198, 298];
+ export const ids = [198, 288];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L4-L8` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/198.js#L4-L10) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/198.js#L4-L8)

```diff
-   42069: (II, JI, iI) => {
-     iI.d(JI, {
-       e: () => LI,
-       g: () => eI,
-       j: () => DI
+   38625: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       CAPPED_COUNTS_VISIT_CAP: () => HO,
+       reportCappedWasmFailure: () => kO,
+       reportUncappedWasmFailure: () => uO,
+       reportWasmCrash: () => SO,
+       reportWasmFailure: () => IO
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L10-L18` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/198.js#L12) · [Before (L10-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/198.js#L10-L18)

```diff
-     var pI = iI(1427),
-       rI = iI.n(pI),
-       mI = iI(4566),
-       EI = iI(38357),
-       gI = iI(42073),
-       wI = iI(1566),
-       MI = iI(38350),
-       uI = iI(42071),
-       xI = iI(1453);
+     var TO = MO(2386);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L21-L68` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/198.js#L15) · [Before (L21-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/198.js#L21-L68)

```diff
-       let {
-         achievementKey: JI,
-         unlockedAt: iI
-       } = II;
-       const {
-         t: pI,
-         selectedLanguage: rI
-       } = (0, wI.D)(), gI = (0, mI.j)(JI), kI = EI.d.getDefinition(JI);
-       if (!gI || !kI) return null;
-       const eI = null === iI ? kI.title : `${kI.title}\n${pI("achievements:unlockedOn",{date:(0,uI.b)(rI.code,iI)})}`;
-       return (0, xI.jsx)("span", {
-         className: "UnlockedAchievementIcon",
-         title: eI,
-         children: (0, xI.jsx)(MI.b, {
-           scope: gI.scope,
-           id: gI.name,
- ... (32 more removed lines; see GitHub link above)
+       (0, TO.reportClientError)("wasm_load", OO.message, OO.code)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L71-L79` → after: `L19-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/198.js#L19-L21) · [Before (L71-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/198.js#L71-L79)

```diff
-     function PI(II) {
-       let {
-         scope: JI
-       } = II;
-       return (0, xI.jsx)(MI.b, {
-         scope: JI,
-         id: "",
-         locked: !1,
-         hidden: !0
+     function IO(OO, DO, MO, SO) {
+       (0, TO.reportClientError)(OO, DO, MO, !1, TO.MAX_ERRORS_PER_VISIT, {
+         context: SO
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L83-L84` → after: `L25-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L25-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/198.js#L25-L28) · [Before (L83-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/198.js#L83-L84)

```diff
-     function DI(II) {
-       return EI.d.getKnownKeys(II)
+     function uO(OO, DO, MO, SO) {
+       (0, TO.reportClientError)(OO, DO, MO, !1, 1 / 0, {
+         context: SO
+       })
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L87-L127` → after: `L31-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L31-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/198.js#L31-L33) · [Before (L87-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/198.js#L87-L127)

```diff
-     function LI(II) {
-       let {
-         showcase: JI,
-         compact: iI = !1,
-         showsEmptySlots: pI = !1,
-         onPick: mI
-       } = II;
-       const wI = DI(JI);
-       return (0, xI.jsx)("div", {
-         className: rI()("AchievementShowcaseBanner", {
-           Compact: iI
-         }),
-         children: Array.from({
-           length: pI ? gI.e : wI.length
-         }, ((II, JI) => {
-           const pI = JI < wI.length ? wI[JI] : null,
- ... (25 more removed lines; see GitHub link above)
+     function kO(OO, DO, MO, SO) {
+       (0, TO.reportClientError)(OO, DO, MO, !1, HO, {
+         context: SO
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L131` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/198.js#L37) · [Before (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/198.js#L131)

```diff
-   56058: (II, JI, iI) => {
+   41152: (OO, DO, MO) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L133-L134` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/198.js#L39) · [Before (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/198.js#L133-L134)

```diff
-       PlayerProfileAchievements: () => cI,
-       default: () => yI
+       WasmTextureWorker: () => sO
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L136-L148` → after: `L41-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L41-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/198.js#L41-L44) · [Before (L136-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/198.js#L136-L148)

```diff
-     iI(56063), iI(42060);
-     var pI = iI(66),
-       rI = iI(41661),
-       mI = iI(1566),
-       EI = iI(45104),
-       gI = iI(45119),
-       wI = iI(45111),
-       MI = (iI(56071), iI(1857)),
-       uI = iI(45008),
-       xI = iI(45012),
-       kI = iI(1674),
-       eI = iI(42082),
-       PI = iI(1453);
+     var TO = MO(664),
+       SO = MO(6098),
+       HO = MO(41154),
+       IO = MO.n(HO);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L150-L165` → after: `L46-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/198.js#L46-L47) · [Before (L150-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/198.js#L150-L165)

```diff
-     function DI(II) {
-       let {
-         player: JI,
-         own: iI,
-         openOnKey: pI
-       } = II;
-       const rI = (0, eI.g)({
-         ...(0, eI.e)(JI),
-         achAll: !0
-       });
-       return (0, PI.jsx)(LI, {
-         name: JI.name,
-         state: rI,
-         own: iI,
-         openOnKey: pI
-       })
+     function uO() {
+       return IO()('(()=>{var OO={d:(DO,MO)=>{for(var TO in MO)OO.o(MO,TO)&&!OO.o(DO,TO)&&Object.defineProperty(DO,TO,{enumerable:!0,get:MO[TO]})},o:(OO,DO)=>Object.prototype.hasOwnProperty.call(OO,DO),r:OO=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(O … [truncated]
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L168-L194` → after: `L54-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L54-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/198.js#L54-L58) · [Before (L168-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/198.js#L168-L194)

```diff
-     function LI(II) {
-       let {
-         name: JI,
-         state: iI,
-         own: pI = null,
-         openOnKey: rI = null
-       } = II;
-       const {
-         t: gI
-       } = (0, mI.D)(), MI = (0, uI.b)(), eI = "loaded" === iI.status ? iI.response : null, DI = (0, wI.i)(eI, pI), {
-         snapshot: LI
-       } = DI, XI = {
-         claims: DI.claims,
-         saveShowcase: DI.saveShowcase,
-         rarities: MI,
-         friends: null
- ... (11 more removed lines; see GitHub link above)
+     function gO() {
+       return LO ??= (async () => (0, aO.d)((() => (0, kO.C)(new URL(new URL(new MO.U(MO(41177)).href, globalThis.location?.href).href), (0, QO.d)("bloxd_wasm_textures", "optional")))))().catch((OO => {
+         throw function(OO, DO) {
+           return new Error(`${OO}: ${DO instanceof Error?`${DO.name}: ${DO.message}`:String(DO)}`, {
+             cause: DO
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L196-L239` → after: `L60-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/198.js#L60-L61) · [Before (L196-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/198.js#L196-L239)

```diff
-         }), "loading" === iI.status && (0, PI.jsx)("div", {
-           className: "PlayerAchievementsCabinetLoading"
-         }), ("failed" === iI.status || eI && !LI) && (0, PI.jsx)("div", {
-           className: "PlayerAchievementsCabinetNote",
-           children: gI("achievements:loadFailed")
-         }), LI && (0, PI.jsx)(xI.c, {
-           snapshot: LI,
-           context: XI,
-           openOnKey: rI,
-           tabsInMenuBar: !1
-         })]
-       })
-     }
-     var XI = iI(45066),
-       HI = iI(42069),
-       qI = iI(42071),
- ... (28 more removed lines; see GitHub link above)
+         }((0, kO.I)(OO), OO)
+       })), LO
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L242-L354` → after: `L68-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/198.js#L68-L69) · [Before (L242-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/198.js#L242-L354)

```diff
-     function cI(II) {
-       var JI;
-       let {
-         state: iI,
-         isOwnProfile: pI,
-         onClaim: rI,
-         onSeeAll: EI
-       } = II;
-       const {
-         t: gI
-       } = (0, mI.D)(), wI = (0, hI.b)(), MI = "loaded" === iI.status ? iI.response.achView : void 0;
-       if (null === MI || MI && !(0, ZI.o)(MI, pI)) return null;
-       const uI = "loaded" === iI.status && pI ? iI.response.achOwnClaimable : null;
-       return (0, PI.jsxs)("section", {
-         className: "PlayerProfileAchievements",
-         children: [(0, PI.jsx)("h2", {
- ... (97 more removed lines; see GitHub link above)
+     function PO() {
+       return "undefined" === typeof WebAssembly
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L356-L365` → after: `L71-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L71-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/198.js#L71-L73) · [Before (L356-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/198.js#L356-L365)

```diff
-   },
-   56073: (II, JI, iI) => {
-     iI.d(JI, {
-       d: () => wI
-     });
-     var pI = iI(1566),
-       rI = iI(2008),
-       mI = iI(45036),
-       EI = iI(42071),
-       gI = iI(1453);
+     var xO = MO(6162),
+       XO = MO(6154),
+       pO = MO(6131);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L368-L404` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/198.js#L76) · [Before (L368-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/198.js#L368-L404)

```diff
-       let {
-         claim: JI,
-         onClaim: iI
-       } = II;
-       const {
-         t: wI,
-         selectedLanguage: MI
-       } = (0, pI.D)(), uI = MI.code, xI = (0, mI.h)(JI.keys.join()), kI = JI.keys.length, eI = kI > 0, PI = (0, EI.M)(wI, uI, JI.xp);
-       let DI = null;
-       if (JI.inGames > 0) {
-         const II = {
-           count: JI.inGames.toLocaleString(uI)
-         };
-         DI = null === JI.inGameScope ? wI(eI ? "achievements:profileClaimMoreInGames" : "achievements:profileClaimInGames", II) : wI(eI ? "achievements:profileClaimMoreInGame" : "achievements:profileClaimInGame", {
-           ...II,
-           game: (0, EI.A)(wI, JI.inGameScope)
- ... (21 more removed lines; see GitHub link above)
+       return "" === OO ? [] : OO.split("\0")
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L421` → after: `L80-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L80-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/198.js#L80-L81) · [Before (L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/198.js#L421)

```diff
-       return II.achRecent.length > 0 || II.achSets.some((II => II.achUnlocked > 0))
+       if ("" !== OO)
+         for (const DO of OO.split("\n")) console.error(DO)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L425-L426` → after: `L85-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L85-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/198.js#L85-L129) · [Before (L425-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/198.js#L425-L426)

```diff
-       var iI;
-       return JI || (null !== (iI = II.achXp) && void 0 !== iI ? iI : 0) > 0 || EI(II)
+       return async function(OO, DO) {
+         const MO = Object.keys(OO),
+           TO = [],
+           SO = new Map,
+           HO = new Uint32Array(MO.length);
+         for (const [IO, uO] of MO.entries()) {
+           const {
+             url: DO
+           } = OO[uO];
+           SO.has(DO) || (SO.set(DO, TO.length), TO.push(DO)), HO[IO] = SO.get(DO)
+         }
+         return {
+           sources: await DO(TO),
+           names: MO.join("\0"),
+           sourceOfName: HO
+         }
+ ... (29 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L430-L445` → after: `L133-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/198.js#L133-L134) · [Before (L430-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/198.js#L430-L445)

```diff
-       let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pI.d;
-       const EI = [],
-         gI = [];
-       let wI = 0;
-       for (const pI of II) {
-         const II = iI.getDefinition(pI);
-         II && iI.givesClaimAt(pI, JI) && (iI.isClaimableIn(pI, []) ? (EI.push(pI), wI += (0, rI.ib)(II)) : gI.push((0, mI.j)(pI).scope))
-       }
-       if (0 === EI.length && 0 === gI.length) return null;
-       const MI = new Set(gI);
-       return {
-         keys: EI,
-         xp: wI,
-         inGames: gI.length,
-         inGameScope: 1 === MI.size ? [...MI][0] : null
-       }
+       const MO = xO.n.from(OO, DO ? xO.k.Optional : xO.k.Error);
+       return MO.code !== xO.k.Fetch && MO.code !== xO.k.Error && (0, EO.c)(MO.message), MO
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L449` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/198.js#L138) · [Before (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/198.js#L449)

```diff
-       return II.achSets.filter((II => II.achScope !== rI.mb && II.achUnlocked > 0)).sort(((II, JI) => JI.achUnlocked - II.achUnlocked || JI.achUnlocked / JI.achTotal - II.achUnlocked / II.achTotal))
+       return OO.message ? new Error(`the texture worker failed: ${OO.message}`) : new xO.n(xO.k.Load, "the texture worker failed to start")
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L451-L454` → after: `L140-L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L140-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/198.js#L140-L336) · [Before (L451-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/198.js#L451-L454)

```diff
-     const uI = 4;
- 
-     function xI(II) {
-       return II > uI + 1 ? uI : II
+     class sO {
+       constructor(OO) {
+         this.worker = OO, this.failure = void 0, this.abandonStep = null, OO.addEventListener("error", (OO => {
+           OO.preventDefault(), this.failure ??= UO(OO)
+         }))
+       }
+       static async generateRequired(OO, DO, MO, HO) {
+         let IO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : xO.c,
+           kO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
+         const aO = function() {
+           if (PO()) return "this browser has no WebAssembly";
+           const OO = (0, zO.q)();
+           return "compile" === OO || "instantiate" === OO ? `the core wasm didn't load here (${(0,zO.i)()})` : null
+         }();
+         if (null !== aO) throw KO(new xO.n(xO.k.Load, aO), !1);
+         let QO;
+ ... (181 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L457-L458` → after: `L339-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L339-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/198.js#L339-L340) · [Before (L457-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/198.js#L457-L458)

```diff
-     function kI(II) {
-       return II.achRecent.filter((JI => null === JI.achKey || !II.achShowcase.includes(JI.achKey)))
+     function AO(OO, DO) {
+       return DO > 0 ? `${OO}, its module's memory ${Math.round(DO/2**20)} MiB` : OO
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L461` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/198.js#L343) · [Before (L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/198.js#L461)

```diff
-   38629: (II, JI, iI) => {
+   41160: (OO, DO, MO) => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L463` → after: `L345-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L345-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/198.js#L345-L347) · [Before (L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/198.js#L463)

```diff
-       c: () => XI
+       c: () => TO,
+       d: () => SO,
+       f: () => HO
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L465-L478` → after: `L349-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L349-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/198.js#L349-L350) · [Before (L465-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/198.js#L465-L478)

```diff
-     var pI = iI(1427),
-       rI = iI.n(pI),
-       mI = iI(66),
-       EI = iI(88),
-       gI = iI(38638),
-       wI = iI(38617),
-       MI = iI(9951),
-       uI = iI(5349),
-       xI = iI(5158),
-       kI = iI(1477),
-       eI = iI(38647),
-       PI = iI(1182),
-       DI = iI(5361),
-       LI = iI(1453);
+     const TO = 1024,
+       SO = 1024 * TO;
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L481-L546` → after: `L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/198.js#L353) · [Before (L481-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/198.js#L481-L546)

```diff
-       let {
-         tabs: JI,
-         value: iI,
-         onChange: pI,
-         ariaLabel: XI,
-         reselectable: HI,
-         rowRef: qI,
-         swipeable: hI = !1,
-         dropdown: ZI = !1
-       } = II;
-       const KI = (0, mI.useRef)(null),
-         yI = null !== qI && void 0 !== qI ? qI : KI,
-         {
-           tabs: cI,
-           body: nI
-         } = (0, mI.useContext)(wI.g);
- ... (50 more removed lines; see GitHub link above)
+       return (OO / SO).toFixed(1)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L549` → after: `L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/198.js#L356) · [Before (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/198.js#L549)

```diff
-   38647: (II, JI, iI) => {
+   41164: (OO, DO, MO) => {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L551` → after: `L358-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L358-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/198.js#L358-L360) · [Before (L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/198.js#L551)

```diff
-       b: () => rI
+       e: () => uO,
+       h: () => HO,
+       l: () => aO
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L553` → after: `L362-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L362-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/198.js#L362-L370) · [Before (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/198.js#L553)

```diff
-     var pI = iI(66);
+     var TO = MO(6);
+     const SO = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;
+ 
+     function HO(OO) {
+       if (OO instanceof WebAssembly.RuntimeError) return !0;
+       const DO = OO instanceof Error ? OO.stack : void 0;
+       return "string" === typeof DO && SO.test(DO)
+     }
+     const IO = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L556-L563` → after: `L373-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L373-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/198.js#L373-L383) · [Before (L556-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/198.js#L556-L563)

```diff
-       let {
-         attached: JI = !0,
-         onWheel: iI
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const rI = (0, pI.useRef)(iI);
-       rI.current = iI, (0, pI.useEffect)((() => {
-         if (!JI) return;
-         const iI = II.current;
+       var DO;
+       let MO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
+       if (!(OO instanceof Error) || !IO.test(OO.message)) return {};
+       if (!("detached" in MO)) return {
+         arrayBufferDetached: "absent"
+       };
+       return {
+         arrayBufferDetached: (0, TO.T)(null === (DO = (0, TO.K)(MO, "detached")) || void 0 === DO ? void 0 : DO.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
+       }
+     }
+     const kO = 500;
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L565` → after: `L385-L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L385-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/198.js#L385-L403) · [Before (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/198.js#L565)

```diff
-         function pI(II) {
+     function aO(OO) {
+       let DO = "[object Object]";
+       try {
+         DO = String(OO)
+       } catch {}
+       if ("[object Object]" !== DO) return DO;
+       try {
+         var MO, TO;
+         return null !== (MO = null === (TO = JSON.stringify(OO)) || void 0 === TO ? void 0 : TO.slice(0, kO)) && void 0 !== MO ? MO : DO
+       } catch {
+         return DO
+       }
+     }
+   },
+   41154: OO => {
+     OO.exports = function(OO, DO, MO, TO) {
+ ... (3 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L567-L572` → after: `L405-L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L405-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/198.js#L405-L415) · [Before (L567-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/198.js#L567-L572)

```diff
-           null === (JI = rI.current) || void 0 === JI || JI.call(rI), Math.abs(II.deltaY) <= Math.abs(II.deltaX) || iI.scrollWidth <= iI.clientWidth || (II.preventDefault(), iI.scrollLeft += II.deltaY)
-         }
-         return iI.addEventListener("wheel", pI, {
-           passive: !1
-         }), () => {
-           iI.removeEventListener("wheel", pI)
+           try {
+             HO = new SO.Blob([OO])
+           } catch (aO) {
+             (HO = new(SO.BlobBuilder || SO.WebKitBlobBuilder || SO.MozBlobBuilder || SO.MSBlobBuilder)).append(OO), HO = HO.getBlob()
+           }
+           var IO = SO.URL || SO.webkitURL,
+             uO = IO.createObjectURL(HO),
+             kO = new SO[DO](uO, MO);
+           return IO.revokeObjectURL(uO), kO
+         } catch (aO) {
+           return new SO[DO]("data:application/javascript,".concat(encodeURIComponent(OO)), MO)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L574` → after: `L417-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L417-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/198.js#L417-L420) · [Before (L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/198.js#L574)

```diff
-       }), [II, JI])
+       } catch (aO) {
+         if (!TO) throw Error("Inline worker is not supported");
+         return new SO[DO](TO, MO)
+       }
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L577` → after: `L423-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L423-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/198.js#L423-L426) · [Before (L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/198.js#L577)

```diff
-   38617: (II, JI, iI) => {
+   41177: (OO, DO, MO) => {
+     OO.exports = MO.p + "static/media/bloxd_wasm_textures_bg.a38c6234242a0bd94687.wasm"
+   },
+   41168: (OO, DO, MO) => {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L579-L580` → after: `L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/198.js#L428) · [Before (L579-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/198.js#L579-L580)

```diff
-       b: () => EI,
-       e: () => gI,
+       d: () => kO,
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L582` → after: `L430-L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L430-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/198.js#L430-L431) · [Before (L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/198.js#L582)

```diff
-       h: () => wI
+       h: () => QO,
+       j: () => HO
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L584-L590` → after: `L433-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L433-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/198.js#L433-L443) · [Before (L584-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/198.js#L584-L590)

```diff
-     var pI = iI(66),
-       rI = iI(88);
-     const mI = (0, pI.createContext)({
-         page: null,
-         tabs: null,
-         body: {
-           current: null
+     var TO = MO(3353);
+     let SO = null;
+ 
+     function HO() {
+       if (null === SO) {
+         const OO = (0, TO.h)((OO => {
+           OO()
+         }));
+         SO = {
+           core: OO,
+           optional: OO
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L592-L595` → after: `L445-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L445-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/198.js#L445-L446) · [Before (L592-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/198.js#L592-L595)

```diff
-       }),
-       EI = (0, pI.createContext)((() => {
-         console.warn("useMenuBarHidden outside EverythingMenu")
-       }));
+       }
+     }
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L598-L602` → after: `L449-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L449-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/198.js#L449-L468) · [Before (L598-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/198.js#L598-L602)

```diff
-       let {
-         children: JI
-       } = II;
-       const iI = (0, pI.useContext)(mI).page;
-       return null === iI ? null : (0, rI.createPortal)(JI, iI)
+       return (0, TO.h)((DO => {
+         const MO = () => {
+           DO()
+         };
+         (0, TO.r)(OO, MO, MO)
+       }))
+     }
+ 
+     function uO(OO, DO) {
+       return (0, TO.h)(((MO, SO) => {
+         const HO = () => {
+           let OO;
+           try {
+             OO = DO()
+           } catch (HO) {
+             return void SO(HO)
+ ... (4 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L606-L611` → after: `L472-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L472-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/198.js#L472-L474) · [Before (L606-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/198.js#L606-L611)

```diff
-       const JI = (0, pI.useContext)(EI);
-       (0, pI.useLayoutEffect)((() => {
-         if (II) return JI((II => II + 1)), () => {
-           JI((II => II - 1))
-         }
-       }), [II, JI])
+       if (null === SO) return OO();
+       const DO = uO(SO.core, OO);
+       return SO.core = IO(DO), DO
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L622-L627` → after: `L478-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L478-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/198.js#L478-L499) · [Before (L622-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/198.js#L622-L627)

```diff
-       let {
-         icon: JI
-       } = II;
-       return "string" === typeof JI ? (0, rI.jsx)(pI.d, {
-         name: JI
-       }) : (0, rI.jsx)(JI, {})
+       if (null === SO) return OO();
+       const DO = SO.optional,
+         MO = uO((0, TO.h)((OO => {
+           const MO = () => {
+               OO()
+             },
+             HO = () => {
+               (0, TO.r)((0, TO.h)((OO => {
+                 const DO = () => {
+                   const MO = SO?.core;
+                   if (void 0 === MO) return void OO();
+                   const HO = () => {
+                     SO?.core === MO ? OO() : DO()
+                   };
+                   (0, TO.r)(MO, HO, HO)
+                 };
+ ... (6 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L646-L688` → after: `L502-L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L502-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/198.js#L502-L503) · [Before (L646-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/198.js#L646-L688)

```diff
-     function xI(II, JI, iI) {
-       const rI = (0, pI.useRef)(iI);
-       rI.current = iI, (0, pI.useEffect)((() => {
-         const iI = II.current;
-         if (!JI || null === iI) return;
-         let pI = null;
-         const mI = II => {
-             pI = null;
-             const JI = II.touches[0];
-             1 !== II.touches.length || !(II.target instanceof Element) || JI.clientX < MI || JI.clientX > window.innerWidth - MI || null !== II.target.closest(uI) || (pI = {
-               x: JI.clientX,
-               y: JI.clientY,
-               time: II.timeStamp,
-               target: II.target
-             })
-           },
- ... (27 more removed lines; see GitHub link above)
+     function QO() {
+       return null !== SO
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L691` → after: `L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/198.js#L506) · [Before (L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/198.js#L691)

```diff
-   12527: (II, JI, iI) => {
+   10066: (OO, DO, MO) => {
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L693-L694` → after: `L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/198.js#L508) · [Before (L693-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/198.js#L693-L694)

```diff
-       b: () => gI,
-       e: () => wI
+       d: () => IO
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L696-L698` → after: `L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/198.js#L510) · [Before (L696-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/198.js#L696-L698)

```diff
-     var pI = iI(12),
-       rI = iI(1829),
-       mI = iI(114);
+     var TO = MO(3338);
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L700-L744` → after: `L512-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L512-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/198.js#L512-L523) · [Before (L700-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/198.js#L700-L744)

```diff
-       blockMined: {
-         pattern: [18],
-         priority: 1,
-         minGapMs: 120
-       },
-       hitLanded: {
-         pattern: [20],
-         priority: 2,
-         minGapMs: 80
-       },
-       damageTaken: {
-         pattern: [45],
-         priority: 3,
-         minGapMs: 250
-       },
-       fishBite: {
- ... (29 more removed lines; see GitHub link above)
+       bloxd_wasm: () => "ac1745b812854f0245e4dcaecd6c4517fd34a0e5cbeae62ae3e5cec2370aef3a",
+       bloxd_wasm_client: () => "b1c62058b6a79b6b6644665e1932d10904aa00b788782516418e1ff72c8403bc",
+       bloxd_wasm_workers: () => "9853c6fa86f7854c166d9d9e5a39c811b2f80ab8466d7158e2fad80ea8bbe1e8",
+       bloxd_wasm_models: () => "0d3fbdd92dc27435d571b4b74c5849530612d424ea837582d540e6c81e273d56",
+       bloxd_wasm_webgpu: () => "67f3d75cfd8aaea5f644c931408cf25c9f5881d164f4b76ffc151d3c0f37b330",
+       bloxd_wasm_webgl: () => "ff98888c91b51657836efeeb58e2e156a8f03b1c854ae285d72b6e318b3f271b",
+       bloxd_wasm_webgl1: () => "fd9a6fc279e51830e6dcfff114425a93a87333cce9e041a85543f48c69f21bea",
+       bloxd_wasm_replay: () => "9b458f53173693283834334c54eec1452c8b1ab08b5037ab7e0bb63432e448dd",
+       bloxd_wasm_recorder: () => "ed4d8434053a4a196614a191a1205d787e6fbd104524fa8ea6471a7ef73a27b8",
+       bloxd_wasm_anim: () => "09f46ac75827827d12893959684881e172a509d0a94435ed90fe37d6b26d4e79",
+       bloxd_wasm_textures: () => "d8e9d184ecdfe946d645e3db58b025e2ec122932639ce3af04d7ffab2d4b6052",
+       bloxd_wasm_shader_pack: () => "ebe393651b15beec8c3cf5761f276cfafe08920002ee98b58dda610998232c77"
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L747-L748` → after: `L527-L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L527-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/198.js#L527-L538) · [Before (L747-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/198.js#L747-L748)

```diff
-     function gI() {
-       return (0, mI.isMobile)() && "function" === typeof navigator.vibrate
+     function IO(OO, DO) {
+       const MO = Object.prototype.hasOwnProperty.call(SO, OO) ? SO[OO]() : void 0;
+       if (void 0 !== MO) return {
+         sha256: MO,
+         onMismatch: () => {
+           (0, HO.l)(OO, DO)
+         },
+         onReloaded: () => {
+           (0, HO.l)(OO, "reload")
+         }
+       };
+       throw new TO.k(`${OO} has no release digest, so this build refuses it`)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L750-L778` → after: `L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/198.js#L540) · [Before (L750-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/198.js#L750-L778)

```diff
-     const wI = new class {
-       constructor(II) {
-         this.deps = II, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
-       }
-       play(II, JI) {
-         var iI;
-         if (!this.deps.enabled()) return;
-         const pI = EI[II],
-           rI = null !== JI && void 0 !== JI ? JI : pI.pattern;
-         if (null === rI) return void console.warn("No vibration pattern for", II);
-         const mI = this.deps.now();
-         mI - this.lastAnyAt < 40 && pI.priority < this.playingPriority || mI - (null !== (iI = this.lastAt.get(II)) && void 0 !== iI ? iI : -1 / 0) < pI.minGapMs || mI < this.playingUntil && pI.priority < this.playingPriority || (this.lastAt.set(II, mI), this.lastAnyAt = mI, this … [truncated]
-       }
-     }({
-       vibrate: II => {
-         navigator.vibrate([...II])
- ... (13 more removed lines; see GitHub link above)
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/199.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/199.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df)

#### 1. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/199.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/199.js#L4)

```diff
-   9956: (II, JI, iI) => {
+   43880: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/199.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/199.js#L6)

```diff
-       encodeBinaryMessageWithMetricsCookies: () => rI
+       d: () => uO,
+       e: () => kO
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L8-L11` → after: `L9-L921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L9-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/199.js#L9-L921) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/199.js#L8-L11)

```diff
-     var pI = iI(3519);
- 
-     function rI(II) {
-       return pI.i.toBuffer(II)
+     var TO = MO(41168),
+       SO = MO(43887),
+       HO = MO(5872),
+       IO = MO(3099);
+ 
+     function uO() {
+       (0, IO.k)() && (0, TO.j)()
+     }
+ 
+     function kO() {
+       (0, HO.g)() && (0, SO.j)()
+     }
+   },
+   43900: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => aO,
+ ... (897 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/200.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/200.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L4` → after: `L4-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L4-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/200.js#L4-L350) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/200.js#L4)

```diff
-   9992: (II, JI, iI) => {
+   38634: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => IO,
+       e: () => HO
+     });
+     var TO = MO(901),
+       SO = MO(38638);
+ 
+     function HO() {
+       var OO;
+       return null !== (OO = (0, TO.u)()) && void 0 !== OO ? OO : "unknown"
+     }
+ 
+     function IO(OO, DO, MO, TO, HO) {
+       const IO = null === DO ? "untimed" : `${Math.round(DO)} ms`;
+       return `frames stalled, ${MO}, gpu ${(0,SO.b)(HO)}, blocking ${IO}, drawn ${Math.round(OO)} ms apart, timers ${TO.timers}, timer gap ${Math.round(TO.longestGapMs)} ms`
+ ... (331 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L6-L21` → after: `L352-L2798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L352-L2798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/200.js#L352-L2798) · [Before (L6-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/200.js#L6-L21)

```diff
-       BloxdDiscordSDK: () => LI,
-       DiscordLoginCancelledError: () => DI,
-       discordPopupTimeoutMs: () => PI
-     });
-     var pI = iI(765),
-       rI = iI(448),
-       mI = iI(1488),
-       EI = iI(1508),
-       gI = iI.n(EI),
-       wI = iI(1574),
-       MI = iI(32),
-       uI = iI(784),
-       xI = iI(2557),
-       kI = iI(1857),
-       eI = iI(1576);
-     const PI = 6e5;
+       BUILT_IN_ANIMATIONS_SITE: () => MD,
+       CAMERA_DIRECTOR_SITE: () => kD,
+       CORE_ERRORS_SITE: () => FO,
+       EVENT_OVERFLOW_SITE: () => DD,
+       FIRST_VIEW_SITE: () => HD,
+       GraphicsLostError: () => aM,
+       HIDDEN_KILL_RETRY_WORDS: () => HT,
+       JOIN_SITE: () => oO,
+       LEAVE_SITE: () => vO,
+       MAIN_THREAD_SITE: () => ID,
+       MODEL_FEED_SITE: () => VO,
+       MODEL_POOL_SITE: () => bO,
+       NON_FATAL_LOKI_REPORTS_PER_PAGE: () => gD,
+       NON_FATAL_REPORTS_PER_SESSION: () => fD,
+       PIXEL_N_CHANGE_MEASUREMENT: () => vM,
+       PREVIEW_ANIMATIONS_SITE: () => OD,
+ ... (2431 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L23-L24` → after: `L2800-L3198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR2800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L2800-L3198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/200.js#L2800-L3198) · [Before (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/200.js#L23-L24)

```diff
-       constructor() {
-         super(...arguments), this.name = mI.discordLoginCancelledErrorName
+       constructor(OO, DO) {
+         let MO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         super(`${OO}: the module trapped${MO?" in an earlier call":""}: ${String(DO)}`, {
+           cause: DO
+         }), this.site = OO, this.trap = DO, this.earlier = MO, this.name = "ModuleTrapError", DO instanceof Error && void 0 !== DO.stack && (this.stack = `${this.name}: ${this.message}\n${DO.stack}`)
+       }
+     }
+     const HO = new WeakMap;
+ 
+     function IO(OO) {
+       return HO.has(OO)
+     }
+ 
+     function uO(OO, DO) {
+       HO.has(OO) || HO.set(OO, DO)
+     }
+ ... (383 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L28-L37` → after: `L3209-L3225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR3209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L3209-L3225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/200.js#L3209-L3225) · [Before (L28-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/200.js#L28-L37)

```diff
-       constructor() {
-         this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirect … [truncated]
-         const II = new URL(this.discordRedirectUrl).origin;
-         window.addEventListener("message", (JI => {
-           var iI;
-           if (JI.origin !== II || "oauth_authentication_discord" !== (null === (iI = JI.data) || void 0 === iI ? void 0 : iI.type)) return;
-           if ("string" !== typeof JI.data.code || !JI.data.code) return void this.failPopup(new DI("Discord authentication was cancelled on Discord"));
-           const pI = this.popupWindowPromiseResolve;
-           this.resetPopupState(), null === pI || void 0 === pI || pI(JI.data.code)
-         }))
+       constructor(OO) {
+         this.deps = OO, this.pagePack = void 0, this.loaded = null, this.policy = eO, this.failedPolicies = new Set, this.fallbackPolicies = new Map, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.replayGame = null, this.failedWhileJoining = !1, this. … [truncated]
+           status: "none"
+         }))).then((async OO => (this.loaded = OO, "active" === OO.status && (this.handOverToPreviews(OO.pack, yO(OO)), this.policy = await this.homePolicy(OO), this.handOver()), OO)))
+       }
+       async join(OO) {
+         this.leave();
+         const DO = this.game,
+           [MO, HO] = await Promise.all([this.pagePack, this.policyOf(OO)]);
+         if (DO !== this.game || "none" === MO.status || jO) return null;
+         const IO = "active" === MO.status ? (0, TO.u)(MO.pack, HO) : (0, SO.o)(MO.variants, HO);
+         if (IO && "active" === MO.status && null === this.packCore()) return this.joined = !0, this.offInThisGame = !0, this.couldntRun = this.deps.noWebGpu.messageKey, null;
+         if (IO) {
+           const OO = this.cantRun(MO, HO);
+           if (null !== OO) return OO
+         } else if ("blocked" === MO.status || null === this.packCore()) return null;
+ ... (1 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L39-L40` → after: `L3227-L3232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR3227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L3227-L3232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/200.js#L3227-L3232) · [Before (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/200.js#L39-L40)

```diff
-       resetPopupState() {
-         null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseRe … [truncated]
+       async joinWithoutGame() {
+         this.leave();
+         const OO = await this.pagePack;
+         if ("active" !== OO.status || jO) return;
+         const DO = yO(OO);
+         DO !== this.policy && (this.policy = DO, this.handOver())
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L42` → after: `L3234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR3234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L3234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/200.js#L3234) · [Before (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/200.js#L42)

```diff
-       failPopup(II) {
+       async replay(OO) {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L44-L62` → after: `L3236-L3241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR3236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L3236-L3241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/200.js#L3236-L3241) · [Before (L44-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/200.js#L44-L62)

```diff
-         const iI = this.popupWindowPromiseReject;
-         null === (JI = this.popupWindow) || void 0 === JI || JI.close(), this.resetPopupState(), null === iI || void 0 === iI || iI(II)
-       }
-       openDiscordOAuthWindow() {
-         const II = eI.b.discordClientID;
-         return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${II}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${wi … [truncated]
-       }
-       async showDiscordAuthPrompt() {
-         return new Promise(((II, JI) => {
-           kI.NotificationProvider.showPromptPopup({
-             title: "Discord Login Required",
-             confirmText: "Continue",
-             confirmTooltip: "Open Discord login window",
-             cancelText: "Cancel",
-             cancelTooltip: "Cancel Discord login"
-           }).getResult().then((iI => {
- ... (3 more removed lines; see GitHub link above)
+         const MO = this.join(OO);
+         this.replayGame = this.game;
+         const TO = await MO;
+         null === TO ? (await (null === (DO = this.deps.looks) || void 0 === DO ? void 0 : DO.ensure(this.joinedGlLook()).catch((OO => {
+           this.deps.warn("the replay's WebGL2 look did not load: terrain waits for it", OO)
+         }))), this.playable()) : this.deps.failInGame(TO, !1)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L64-L73` → after: `L3243-L3271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR3243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L3243-L3271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/200.js#L3243-L3271) · [Before (L64-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/200.js#L64-L73)

```diff
-       signInWithPopup() {
-         if (null !== this.popupWindowPromise) return this.popupWindowPromise;
-         const II = new Promise(((II, JI) => {
-           this.popupWindowPromiseResolve = II, this.popupWindowPromiseReject = JI
-         }));
-         return this.popupWindowPromise = II, MI.b.removeItem(this.bloxdDiscordRefreshTokenKey), this.popupWindowTimeout = window.setTimeout((() => {
-           this.failPopup(new Error("Discord authentication timed out"))
-         }), PI), this.openPopup(II).catch((JI => {
-           this.popupWindowPromise === II && this.failPopup(JI instanceof Error ? JI : new Error(String(JI)))
-         })), II
+       cantRun(OO, DO) {
+         const {
+           noWebGpu: MO
+         } = this.deps, TO = this.packCore();
+         if ("blocked" === OO.status) {
+           return "shaderPack:failedUnchecked" === OO.messageKey && null === TO && MO.noAdapter ? MO.messageKey : OO.messageKey
+         }
+         return this.refused || this.failedPolicies.has(DO) ? AO : null
+       }
+       runsInJoinedGame() {
+         return this.joined && !this.offInThisGame && !jO
+       }
+       joinedGlLook() {
+         return this.runsInJoinedGame() ? "low" : "classic"
+       }
+       reachInJoinedGame() {
+ ... (13 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L75-L90` → after: `L3273-L3355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR3273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L3273-L3355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/200.js#L3273-L3355) · [Before (L75-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/200.js#L75-L90)

```diff
-       async openPopup(II) {
-         let JI = this.openDiscordOAuthWindow();
-         if (!JI) {
-           if (await this.showDiscordAuthPrompt(), this.popupWindowPromise !== II) return;
-           JI = this.openDiscordOAuthWindow()
-         }
-         if (console.log("Discord OAuth window opened:", JI), !JI) throw new Error("Failed to open Discord authentication popup - popup may have been blocked");
-         this.popupWindow = JI;
-         const iI = window.setInterval((() => {
-           JI.closed && this.popupWindowPromise === II && (window.clearInterval(iI), this.popupWindowCheckInterval = null, window.setTimeout((() => {
-             this.popupWindowPromise === II && this.failPopup(new DI("Discord authentication was cancelled - popup window was closed"))
-           }), 1e3))
-         }), 200);
-         this.popupWindowCheckInterval = iI
-       }
-       async exchangeAuthorizationCodeForAccessToken(II, JI) {
+       playable() {
+         if (this.joined && !this.playing)
+           if (this.playing = !0, this.failedWhileJoining) this.fail(AO);
+           else {
+             null !== this.couldntRun ? this.notify(uO.b, this.couldntRun) : this.offInThisGame && this.notify("shaderPack:offInThisGame");
+             for (const [OO, DO] of this.fallbackPolicies) DO.has(this.policy) && this.notifyFallback(OO)
+           }
+       }
+       leave() {
+         this.game++, this.joined = !1, this.playing = !1, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified.clear()
+       }
+       coreErrors(OO) {
+         for (const {
+             code: DO,
+             detail: MO
+           }
+ ... (67 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L92-L97` → after: `L3357-L3379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR3357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L3357-L3379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/200.js#L3357-L3379) · [Before (L92-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/200.js#L92-L97)

```diff
-           accessToken: iI,
-           refreshToken: pI
-         } = await gI()((async () => await (0, mI.postJsonWithMetricsCookiesAndJsonResponse)(`${wI.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
-           authorizationCode: II,
-           bloxdClientEnvironment: eI.b.clientEnvironment,
-           instanceId: null
+           previews: MO
+         } = this.deps;
+         null === MO || null !== this.deps.looks && void 0 === OO.builtIn || pO(MO, {
+           ...OO,
+           policy: DO
+         })
+       }
+       homePolicy(OO) {
+         const DO = this.deps.likelyGame();
+         return null !== OO.harnessPolicy || null === DO ? Promise.resolve(yO(OO)) : this.policyOf(DO)
+       }
+       policyOf(OO) {
+         return this.deps.policyOf(OO).catch((OO => (this.deps.warn("the game's shader pack policy could not load: the policy of a game without one", OO), eO)))
+       }
+     }
+     const YO = "wasmShaderPackNotice";
+ ... (7 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L99-L101` → after: `L3381-L3531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR3381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L3381-L3531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/200.js#L3381-L3531) · [Before (L99-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/200.js#L99-L101)

```diff
-           retries: 0
-         }, JI.getMetricsCookies()).catch(xI.c)), {
-           retries: 3
+           noteShaderPackPresetV2Renderer: TO,
+           presetV2RendererOf: SO
+         }] = DO;
+         MO((() => Promise.resolve(null !== OO && "webgpu" === (null === aO || void 0 === aO ? void 0 : aO.backend)))), TO(SO(null !== OO, aO))
+       })).catch((OO => {
+         HO("the shader pack preset test could not load", OO)
+       }));
+       return WO || (WO = !0, IO.k.subscribe(YO, (OO => {
+         let {
+           translationKey: DO,
+           stillCurrent: MO,
+           reasonKey: TO
+         } = OO;
+         MO() && IO.k.kL("chat", (0, uO.l)(DO, TO))
+       }))), new iO({
+         load: async () => (await LO, async function(OO, DO) {
+ ... (135 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L103` → after: `L3533-L3536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR3533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L3533-L3536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/200.js#L3533-L3536) · [Before (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/200.js#L103)

```diff
-         return MI.b.setItem(this.bloxdDiscordRefreshTokenKey, pI), iI
+         if (!MO.ok) throw new uO(OO, MO.status);
+         TO = await MO.blob()
+       } finally {
+         clearTimeout(MO)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L105-L107` → after: `L3538-L3545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR3538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L3538-L3545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/200.js#L3538-L3545) · [Before (L105-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/200.js#L105-L107)

```diff
-       hasCurrentUser() {
-         const II = MI.b.getItem(this.bloxdDiscordRefreshTokenKey);
-         return !(0, uI.G)(II)
+       const SO = await createImageBitmap(TO, {
+         premultiplyAlpha: "none",
+         colorSpaceConversion: "none"
+       });
+       try {
+         return gO(SO)
+       } finally {
+         SO.close()
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L109-L123` → after: `L3547-L3659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR3547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L3547-L3659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/200.js#L3547-L3659) · [Before (L109-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/200.js#L109-L123)

```diff
-       async getCurrentUser(II) {
-         const JI = MI.b.getItem(this.bloxdDiscordRefreshTokenKey);
-         if (!JI) return null;
-         let iI;
-         try {
-           const pI = await gI()((async () => {
-             try {
-               return await (0, mI.postJsonWithMetricsCookiesAndJsonResponse)(`${wI.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
-                 refreshToken: JI
-               }, {
-                 retries: 0
-               }, II.getMetricsCookies())
-             } catch (iI) {
-               if (XI(iI)) throw new(gI().AbortError)(iI);
-               (0, xI.c)(iI)
+     }
+     const LO = 8192;
+ 
+     function gO(OO) {
+       const {
+         width: DO,
+         height: MO
+       } = OO, SO = Math.max(1, Math.min(MO, LO)), HO = (0, TO.c)(DO, SO, {
+         willReadFrequently: !0
+       });
+       if (!HO) throw new Error("no 2D context to read the texture back");
+       HO.globalCompositeOperation = "copy";
+       const IO = new Uint8Array(DO * MO * 4);
+       for (let TO = 0; TO < MO; TO += SO) {
+         const uO = Math.min(SO, MO - TO);
+         HO.drawImage(OO, 0, TO, DO, uO, 0, 0, DO, uO), IO.set(HO.getImageData(0, 0, DO, uO).data, TO * DO * 4)
+ ... (97 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L125-L128` → after: `L3661-L3707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR3661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L3661-L3707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/200.js#L3661-L3707) · [Before (L125-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/200.js#L125-L128)

```diff
-           }), {
-             retries: 3
-           });
-           iI = pI.accessToken, MI.b.setItem(this.bloxdDiscordRefreshTokenKey, pI.refreshToken)
+           }
+         })
+       }
+       restore(OO) {
+         var DO;
+         const MO = this.current;
+         if (null === MO) return Promise.resolve(null);
+         if ((null === (DO = this.restoring) || void 0 === DO ? void 0 : DO.mine) === MO.mine) return this.restoring.done;
+         const TO = {
+           mine: MO.mine,
+           done: this.restoreLanded(MO, OO).finally((() => {
+             this.restoring === TO && (this.restoring = null)
+           }))
+         };
+         return this.restoring = TO, TO.done
+       }
+ ... (31 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L130-L132` → after: `L3709-L3754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR3709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L3709-L3754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/200.js#L3709-L3754) · [Before (L130-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/200.js#L130-L132)

```diff
-           if (XI(pI)) return MI.b.removeItem(this.bloxdDiscordRefreshTokenKey), null;
-           if ((0, xI.b)(pI)) throw pI;
-           return console.error("Failed to refresh Discord access token:", pI), null
+           return TO() ? null : (MO({
+             name: null,
+             url: null,
+             error: xO
+           }), !1)
+         }
+         if (TO() || this.stopped()) return null;
+         for (const kO of aO.failures) MO(kO);
+         const QO = SO.allOrNothingExcept;
+         if (void 0 !== QO && aO.failures.some((OO => {
+             let {
+               name: DO
+             } = OO;
+             return null === DO || !QO.has(DO)
+           })) || !0 === DO.wholeAtlas && aO.failures.some((OO => {
+             let {
+ ... (30 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L135` → after: `L4025-L4049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR4025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L4025-L4049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/200.js#L4025-L4049) · [Before (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/200.js#L135)

```diff
-           accessToken: iI
+           key: UO(gO),
+           hooks: {
+             vertex: KO(DO[zO]),
+             surface: KO(DO[zO + 1]),
+             light: KO(DO[zO + 2])
+           },
+           moduleCode: MO[gO],
+           sceneDepth: 0 !== (OO & IO),
+           sunShadow: 0 !== (OO & kO),
+           airShadow: 0 !== (OO & aO),
+           movesVertices: 0 !== (OO & uO),
+           discards: 0 !== (OO & QO),
+           sky: 0 !== (OO & EO) ? TO.k : 0 !== (OO & PO) ? TO.h : null,
+           noise: 0 !== (OO & xO),
+           stars: 0 !== (OO & XO),
+           texel: 0 !== (OO & pO),
+ ... (9 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L138-L139` → after: `L4147-L4205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR4147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L4147-L4205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/200.js#L4147-L4205) · [Before (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/200.js#L138-L139)

```diff
-       signOut() {
-         this.failPopup(new DI("Signed out of Discord during login")), MI.b.removeItem(this.bloxdDiscordRefreshTokenKey)
+       return OO
+     }
+ 
+     function pO(OO, DO) {
+       const MO = new DataView(OO, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, PO),
+         [TO, SO, HO, IO, uO, kO] = EO;
+       MO.setFloat32(TO.offset, DO.seconds, !0), MO.setUint32(SO.offset, DO.lit ? 1 : 0, !0);
+       for (let aO = 0; aO < 3; aO++) MO.setInt32(HO.offset + 4 * aO, DO.renderOffset[aO], !0), MO.setFloat32(IO.offset + 4 * aO, DO.sunDirection[aO], !0), MO.setFloat32(uO.offset + 4 * aO, DO.eyePosition[aO], !0), MO.setFloat32(kO.offset + 4 * aO, DO.shadowDirection[aO], !0)
+     }
+ 
+     function wO(OO) {
+       const DO = new Uint32Array(Math.max(1, OO.length));
+       return OO.forEach(((OO, MO) => {
+         let {
+           id: TO,
+           rotation: SO
+ ... (43 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L144` → after: `L4211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR4211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L4211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/200.js#L4211) · [Before (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/200.js#L144)

```diff
-       return II instanceof pI.b && 435 === II.httpCode && !(0, xI.b)(II)
+       return OO.replace(/\s*\n\s*/g, " / ").slice(0, uO)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/201.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/201.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/201.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/201.js#L4)

```diff
-   10003: (II, JI, iI) => {
+   10077: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L7` → after: `L136-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L136-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/201.js#L136-L143) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/201.js#L7)

```diff
-       f: () => gI
+       h: () => PO,
+       j: () => zO,
+       m: () => CO,
+       o: () => QO,
+       r: () => LO,
+       t: () => HO,
+       x: () => aO,
+       z: () => uO
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L9-L11` → after: `L145-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L145-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/201.js#L145-L198) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/201.js#L9-L11)

```diff
-     var pI = iI(114);
-     const rI = "AW-16469618203",
-       mI = !(0, pI.isMobileApp)();
+     const TO = 3,
+       SO = 0,
+       HO = 1,
+       IO = 2,
+       uO = {
+         uniform: 3,
+         wg: 4,
+         special: 5,
+         volume: 6,
+         sampler: 7,
+         entities: 8,
+         entityGrids: 9
+       },
+       kO = 10,
+       aO = {
+         uniform: 11,
+ ... (38 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L14` → after: `L201-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L201-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/201.js#L201-L210) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/201.js#L14)

```diff
-       mI && window.gtag("config", rI)
+       const OO = EO.map((OO => {
+           let {
+             name: DO,
+             type: MO
+           } = OO;
+           return `    ${DO}: ${MO},\n`
+         })).join(""),
+         DO = `@group(${TO})`,
+         MO = QO;
+       return `struct ${gO} {\n${OO}}\n${DO} @binding(${SO}) var<uniform> ${zO}: ${gO};\n${DO} @binding(${MO.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${DO} @binding(${MO.sampler}) var bloxdNoiseSampler: sampler;\n`
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L18-L20` → after: `L214-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L214-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/201.js#L214-L242) · [Before (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/201.js#L18-L20)

```diff
-       mI && (window.gtag ? window.gtag("event", "conversion", {
-         send_to: `${rI}/ipUBCJKWoJUZEJvcqa09`
-       }) : console.error("window.gtag not defined"))
+       const OO = new Uint8Array(LO * LO * 4);
+       for (let DO = 0; DO < OO.length; DO++) {
+         let MO = DO ^ DO >>> 16;
+         MO = Math.imul(MO, 2146121005), MO ^= MO >>> 15, MO = Math.imul(MO, 2221713035), OO[DO] = (MO ^ MO >>> 16) >>> 24
+       }
+       return OO
+     }
+ 
+     function pO(OO, DO) {
+       const MO = new DataView(OO, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, PO),
+         [TO, SO, HO, IO, uO, kO] = EO;
+       MO.setFloat32(TO.offset, DO.seconds, !0), MO.setUint32(SO.offset, DO.lit ? 1 : 0, !0);
+       for (let aO = 0; aO < 3; aO++) MO.setInt32(HO.offset + 4 * aO, DO.renderOffset[aO], !0), MO.setFloat32(IO.offset + 4 * aO, DO.sunDirection[aO], !0), MO.setFloat32(uO.offset + 4 * aO, DO.eyePosition[aO], !0), MO.setFloat32(kO.offset + 4 * aO, DO.shadowDirection[aO], !0)
+     }
+ 
+     function wO(OO) {
+ ... (13 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L23` → after: `L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/201.js#L245) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/201.js#L23)

```diff
-   1e4: (II, JI, iI) => {
+   55426: (OO, DO, MO) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L25` → after: `L247-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L247-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/201.js#L247-L278) · [Before (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/201.js#L25)

```diff
-       BloxdFirebaseSdk: () => eI
+       SHADER_PACK_BUILT_IN_PRESETS: () => SO.c,
+       SHADER_PACK_INPUTS_BINDING: () => IO.d,
+       SHADER_PACK_INPUTS_GROUP: () => IO.e,
+       SHADER_PACK_INPUTS_SIZE: () => IO.h,
+       SHADER_PACK_INPUTS_VAR: () => IO.j,
+       SHADER_PACK_MODES: () => IO.m,
+       SHADER_PACK_NOISE_BINDINGS: () => IO.o,
+       SHADER_PACK_NOISE_SIZE: () => IO.r,
+       SHADER_PACK_PROGRAMS: () => TO.c,
+       SHADER_PACK_SCENE_DEPTH_BINDING: () => IO.t,
+       SHADER_PACK_SKY_BINDINGS: () => IO.x,
+       SHADER_PACK_SUN_SHADOW_BINDINGS: () => IO.z,
+       SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => IO.D,
+       SHADER_PACK_TEXTURES_BINDING: () => IO.E,
+       SKY_ACCESSOR: () => TO.d,
+       SKY_DEFAULT_ACCESSOR: () => TO.h,
+ ... (16 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L27-L181` → after: `L280-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L280-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/201.js#L280-L283) · [Before (L27-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/201.js#L27-L181)

```diff
-     var pI = iI(1222),
-       rI = iI(5944),
-       mI = iI(10003),
-       EI = iI(121),
-       gI = iI(114),
-       wI = iI(2358),
-       MI = iI(2870);
-     const uI = {
-       apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
-       authDomain: "bloxd-ee1aa.firebaseapp.com",
-       projectId: "bloxd-ee1aa",
-       storageBucket: "bloxd-ee1aa.appspot.com",
-       messagingSenderId: "758847442742",
-       appId: "1:758847442742:web:7bb74eb261641e30f02d97"
-     };
-     var xI = iI(2462),
- ... (139 more removed lines; see GitHub link above)
+     var TO = MO(5660),
+       SO = MO(5653),
+       HO = MO(10077),
+       IO = MO(41571)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/202.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/202.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783)

#### 1. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/202.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/202.js#L4)

```diff
-   10007: (II, JI, iI) => {
+   38601: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/202.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/202.js#L6)

```diff
-       BloxdDiscordActivitySdk: () => yI
+       compilePagePack: () => QO,
+       prefetchCompiler: () => kO,
+       reconcileHint: () => aO
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L8-L55` → after: `L10-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L10-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/202.js#L10-L27) · [Before (L8-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/202.js#L8-L55)

```diff
-     var pI = iI(10011),
-       rI = iI(448),
-       mI = iI(784),
-       EI = iI(2421),
-       gI = iI(1829),
-       wI = iI(12),
-       MI = iI(1576),
-       uI = iI(134),
-       xI = iI(1566),
-       kI = iI(1612),
-       eI = iI(3153);
-     const PI = {
-         Minigames: "Playing",
-         Puzzle: "Solving",
-         Escape: "Escaping",
-         Parkour: "Parkouring",
- ... (32 more removed lines; see GitHub link above)
+     var TO = MO(10060),
+       SO = MO(10096),
+       HO = MO(5714),
+       IO = MO(10081),
+       uO = MO(10088);
+ 
+     function kO() {
+       (0, TO.loadPageShaderPackCompiler)()
+     }
+     async function aO() {
+       const OO = await (0, TO.loadPageShaderPackCompiler)();
+       await (OO ? (0, SO.reconcileStoredShaderPackHint)(OO) : (0, SO.forgetShaderPackActiveHint)())
+     }
+     async function QO(OO) {
+       var DO;
+       const MO = await (0, TO.loadPageShaderPackCompiler)();
+ ... (2 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L57-L78` → after: `L29-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L29-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/202.js#L29-L58) · [Before (L57-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/202.js#L57-L78)

```diff
-     async function LI() {
-       const II = (0, gI.c)(),
-         {
-           verb: JI,
-           title: iI
-         } = await async function(II) {
-           var JI;
-           const iI = "Playing";
-           if ((0, mI.G)(II)) return {
-             verb: iI,
-             title: "Bloxd"
-           };
-           const pI = (0, uI.m)(II);
-           var rI;
-           if (null !== pI) return {
-             verb: null !== (rI = DI[II]) && void 0 !== rI ? rI : PI[pI.type],
- ... (6 more removed lines; see GitHub link above)
+       const kO = await (0, uO.withCurrentPreset)(OO, MO);
+       let aO = null;
+       const QO = () => aO ??= MO.UW((0, SO.storedShaderPackFiles)(kO), (0, HO.shaderPackTextures)()),
+         LO = await (0, IO.g)(kO, MO, QO),
+         gO = (0, SO.storedPackOutcome)(LO, MO);
+       if ("none" === gO.kind || void 0 !== (null === (DO = OO.validation) || void 0 === DO ? void 0 : DO.failedInGame)) return {
+         status: "none"
+       };
+       const zO = QO();
+       if ("blocked" === gO.kind) return {
+         status: "blocked",
+         messageKey: gO.messageKey,
+         variants: 0 === zO.errors.length ? zO.variants : null
+       };
+       if (zO.errors.length > 0) return console.error("Shader pack failed to compile after passing validation", zO.errors), {
+         status: "none"
+ ... (14 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L159-L179` → after: `L63-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L63-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/202.js#L63-L89) · [Before (L159-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/202.js#L159-L179)

```diff
-     var ZI = function(II) {
-         return II.APPLICATION_COMMANDS = "applications.commands", II.IDENTIFY = "identify", II.GUILDS = "guilds", II.READ_DM_CHANNELS = "dm_channels.read", II.WRITE_ACTIVITIES = "rpc.activities.write", II
-       }(ZI || {}),
-       KI = function(II) {
-         return II[II.PLAYING = 0] = "PLAYING", II
-       }(KI || {});
-     class yI {
-       constructor(II) {
-         this.discordSdk = II, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0, this.authenticatedAccessToken = null, this.presence = null, this.participants = new HI((async () => {
-           const {
-             participants: II
-           } = await (0, qI.e)("getActivityInstanceConnectedParticipants", this.discordSdk.commands.getActivityInstanceConnectedParticipants());
-           return II.length
-         }), (II => (0, qI.e)("subscribe", this.discordSdk.subscribe("ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", (JI => {
-           let {
-             participants: iI
- ... (5 more removed lines; see GitHub link above)
+   },
+   10081: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => QO,
+       g: () => zO,
+       i: () => LO
+     });
+     var TO = MO(5641),
+       SO = MO(10088),
+       HO = MO(10096),
+       IO = MO(5714),
+       uO = MO(720);
+     const kO = 100,
+       aO = ["Not implemented as constant expression", "invalid `switch` case selector value"];
+ 
+     function QO(OO) {
+ ... (11 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L181-L193` → after: `L91-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L91-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/202.js#L91-L141) · [Before (L181-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/202.js#L181-L193)

```diff
-       static async setup() {
-         console.log("Setting up Discord SDK with client id", MI.b.discordClientID);
-         const II = new pI.c(MI.b.discordClientID, {
-           disableConsoleLogOverride: !0
-         });
-         let JI = !1;
-         setTimeout((() => {
-           JI || (console.warn("Discord SDK took too long to initialize"), (0, EI.reloadBloxd)())
-         }), 15e3), await II.ready(), JI = !0;
-         const iI = new yI(II);
-         return iI.isMobilePlatform() ? (iI.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
-           iI.applyDiscordSafeAreaNotch()
-         }))) : await iI.encourageHardwareAcceleration(), iI
+     }
+ 
+     function LO(OO, DO, MO) {
+       let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, uO.z)();
+       return gO(OO, OO.UW(DO, (0, IO.shaderPackTextures)()), MO, TO)
+     }
+     async function gO(OO, DO, MO, SO) {
+       if (DO.errors.length > 0) return EO(OO, DO.errors, DO);
+       const HO = await
+       function(OO) {
+         return (0, uO.e)(OO, "validate the shader pack")
+       }(SO);
+       if (!HO) return null;
+       if (void 0 !== MO && (0, TO.s)(MO)) return EO(OO, [], DO);
+       const IO = await async function(OO) {
+         try {
+ ... (35 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L195-L243` → after: `L143-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L143-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/202.js#L143-L155) · [Before (L195-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/202.js#L195-L243)

```diff
-       async encourageHardwareAcceleration() {
-         try {
-           const {
-             enabled: II
-           } = await (0, qI.e)("encourageHardwareAcceleration", this.discordSdk.commands.encourageHardwareAcceleration());
-           II || console.warn("Hardware acceleration not enabled in the Discord client")
-         } catch (II) {
-           console.error("Failed to encourage hardware acceleration in the Discord client", II)
-         }
-       }
-       async updateActivityDescription(II) {
-         const JI = ++this.activityUpdateId,
-           {
-             primary: iI,
-             secondary: pI
-           } = "homePage" === II ? {
- ... (33 more removed lines; see GitHub link above)
+     }
+     async function zO(OO, DO) {
+       var MO, TO;
+       let kO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => DO.UW((0, HO.storedShaderPackFiles)(OO), (0, IO.shaderPackTextures)());
+       if (!(0, HO.shaderPackNeedsCheck)(OO, DO) || (0, HO.isOtherApiVersion)(OO) || null !== (MO = OO.validation) && void 0 !== MO && MO.failedInGame) return OO;
+       const aO = await gO(DO, kO(), (0, SO.shippedPresetOf)(OO), (0, uO.z)());
+       if (!aO) return OO;
+       const QO = !1 === (null === (TO = OO.validation) || void 0 === TO ? void 0 : TO.ok) && !OO.validation.fromRecheck,
+         LO = {
+           ...OO,
+           validation: QO ? aO : {
+             ...aO,
+             fromRecheck: !0
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L245-L388` → after: `L157-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L157-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/202.js#L157-L168) · [Before (L245-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/202.js#L245-L388)

```diff
-         })).catch((JI => {
-           console.error(`Failed to update Discord activity rich presence with description="${II}":`, JI)
-         }))
-       }
-       async invite(II, JI) {
-         try {
-           return await (0, qI.e)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
-         } catch (pI) {
-           console.log("Discord's invite dialog didn't open, so sharing a link instead:", pI)
-         }
-         const {
-           success: iI
-         } = await (0, qI.e)("shareLink", this.discordSdk.commands.shareLink({
-           message: JI,
-           custom_id: null !== II && void 0 !== II ? II : void 0
-         }));
- ... (128 more removed lines; see GitHub link above)
+         };
+       return await (0, HO.replaceShaderPack)(OO, LO, DO) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), LO
+     }
+ 
+     function EO(OO, DO, MO) {
+       return {
+         headerVersion: (0, HO.pageShaderPackValidationVersion)(OO),
+         ok: 0 === DO.length,
+         errors: DO.slice(0, kO),
+         moreErrors: Math.max(0, DO.length - kO),
+         offInStrict: MO.offInStrict,
+         warnings: MO.warnings
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/203.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/203.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/203.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/203.js#L4)

```diff
-   10011: (II, JI, iI) => {
+   43720: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L7-L349` → after: `L7-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L7-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/203.js#L7-L22) · [Before (L7-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/203.js#L7-L349)

```diff
-       g: () => Ip,
-       j: () => qE,
-       m: () => vi
-     });
-     var pI = {};
-     iI.r(pI), iI.d(pI, {
-       d: () => Sp,
-       j: () => ap,
-       g: () => dp,
-       n: () => Ap,
-       p: () => Np,
-       q: () => kr,
-       v: () => Gp,
-       s: () => jp,
-       x: () => Dr,
-       B: () => Er,
- ... (327 more removed lines; see GitHub link above)
+       installListedShaderPack: () => gO
+     });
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
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L351-L360` → after: `L24-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L24-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/203.js#L24-L27) · [Before (L351-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/203.js#L351-L360)

```diff
-       let gI = "";
-       const wI = pI.filter((II => !!II)).slice().reverse();
-       for (const MI of wI) gI = MI(EI, {
-         data: JI,
-         defaultError: gI
-       }).message;
-       return {
-         ...rI,
-         path: mI,
-         message: gI
+       const MO = await zO(OO, DO);
+       return "failed" === MO.kind ? MO : await (0, QO.saveShaderPack)(MO.stored, DO) ? ((0, kO.f)(), (0, aO.noteShaderPackPresetV2Changed)(), MO) : {
+         kind: "failed",
+         reason: "save"
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L374-L420` → after: `L30-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L30-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/203.js#L30-L46) · [Before (L374-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/203.js#L374-L420)

```diff
-     class ZI {
-       constructor() {
-         this.value = "valid"
-       }
-       GV() {
-         "valid" === this.value && (this.value = "GV")
-       }
-       abort() {
-         "aborted" !== this.value && (this.value = "aborted")
-       }
-       static mergeArray(II, JI) {
-         const iI = [];
-         for (const pI of JI) {
-           if ("aborted" === pI.status) return KI;
-           "GV" === pI.status && II.GV(), iI.push(pI.value)
-         }
- ... (31 more removed lines; see GitHub link above)
+     async function zO(OO, DO) {
+       const MO = await async function(OO) {
+         let {
+           packId: DO,
+           sourceHash: MO
+         } = OO;
+         try {
+           const OO = await fetch(`${HO.clientSideServerUrls.s3Url}/${(0,TO.M)(DO,MO)}`, {
+             headers: {
+               Accept: "application/json"
+             }
+           });
+           if (!OO.ok) return console.error(`Failed to download shader pack ${DO} (${OO.status})`), null;
+           const SO = await OO.json();
+           return "object" !== typeof SO || null === SO ? (console.error(`Shader pack ${DO}'s source isn't an object`), null) : SO
+         } catch (SO) {
+ ... (1 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L422-L467` → after: `L48-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/203.js#L48-L51) · [Before (L422-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/203.js#L422-L467)

```diff
-       }
-     }
-     const KI = Object.freeze({
-         status: "aborted"
-       }),
-       yI = II => ({
-         status: "GV",
-         value: II
-       }),
-       cI = II => ({
-         status: "valid",
-         value: II
-       }),
-       nI = II => "aborted" === II.status,
-       CI = II => "GV" === II.status,
-       FI = II => "valid" === II.status,
- ... (30 more removed lines; see GitHub link above)
+       }(OO);
+       if (null === MO) return {
+         kind: "failed",
+         reason: "download"
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L483-L486` → after: `L54-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/203.js#L54-L55) · [Before (L483-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/203.js#L483-L486)

```diff
-         errorMap: JI,
-         invalid_type_error: iI,
-         required_error: pI,
-         description: rI
+         apiVersion: IO,
+         keepCircleShadows: kO
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L488-L491` → after: `L57-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L57-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/203.js#L57-L76) · [Before (L488-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/203.js#L488-L491)

```diff
-       if (JI && (iI || pI)) throw new Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
-       if (JI) return {
-         errorMap: JI,
-         description: rI
+       if (!(0, uO.k)(IO)) return {
+         kind: "failed",
+         reason: "apiVersion"
+       };
+       const aO = (0, SO.r)(MO.files);
+       if ("string" === typeof aO) return console.error(`A listed shader pack breaks the pack rules: ${aO}`), {
+         kind: "failed",
+         reason: "invalid"
+       };
+       const gO = await (0, LO.i)(DO, aO);
+       if (!1 === (null === gO || void 0 === gO ? void 0 : gO.ok)) return {
+         kind: "failed",
+         reason: "errors"
+       };
+       const zO = {
+         manifest: (0, TO.p)(OO, {
+ ... (4 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L494-L673` → after: `L79-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L79-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/203.js#L79-L82) · [Before (L494-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/203.js#L494-L673)

```diff
-         errorMap: (JI, rI) => {
-           var mI, EI;
-           const {
-             message: gI
-           } = II;
-           return "invalid_enum_value" === JI.code ? {
-             message: null !== gI && void 0 !== gI ? gI : rI.defaultError
-           } : "undefined" === typeof rI.data ? {
-             message: null !== (mI = null !== gI && void 0 !== gI ? gI : pI) && void 0 !== mI ? mI : rI.defaultError
-           } : "invalid_type" !== JI.code ? {
-             message: rI.defaultError
-           } : {
-             message: null !== (EI = null !== gI && void 0 !== gI ? gI : iI) && void 0 !== EI ? EI : rI.defaultError
-           }
-         },
-         description: rI
- ... (164 more removed lines; see GitHub link above)
+         kind: "loaded",
+         stored: (0, QO.toStoredShaderPack)(zO, gO, {
+           packId: OO.packId,
+           sourceHash: OO.sourceHash
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L730-L732` → after: `L102-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L102-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/203.js#L102-L113) · [Before (L730-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/203.js#L730-L732)

```diff
-       let JI = `${vI}T${BI(II)}`;
-       const iI = [];
-       return iI.push(II.local ? "Z?" : "Z"), II.offset && iI.push("([+-]\\d{2}:?\\d{2})"), JI = `${JI}(${iI.join("|")})`, new RegExp(`^${JI}$`)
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
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L735-L736` → after: `L116-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L116-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/203.js#L116-L118) · [Before (L735-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/203.js#L735-L736)

```diff
-     function JJ(II, JI) {
-       return !("v4" !== JI && JI || !QI.test(II)) || !("v6" !== JI && JI || !UI.test(II))
+     function LO(OO, DO, MO) {
+       let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, uO.z)();
+       return gO(OO, OO.UW(DO, (0, IO.shaderPackTextures)()), MO, TO)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L738-L822` → after: `L120-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L120-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/203.js#L120-L130) · [Before (L738-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/203.js#L738-L822)

```diff
-     class iJ extends sI {
-       _parse(II) {
-         this._def.coerce && (II.data = String(II.data));
-         if (this._getType(II) !== kI.string) {
-           const JI = this._getOrReturnCtx(II);
-           return hI(JI, {
-             code: PI.invalid_type,
-             expected: kI.string,
-             received: JI.parsedType
-           }), KI
-         }
-         const JI = new ZI;
-         let iI;
-         for (const rI of this._def.checks)
-           if ("min" === rI.kind) II.data.length < rI.value && (iI = this._getOrReturnCtx(II, iI), hI(iI, {
-             code: PI.too_small,
- ... (69 more removed lines; see GitHub link above)
+     async function gO(OO, DO, MO, SO) {
+       if (DO.errors.length > 0) return EO(OO, DO.errors, DO);
+       const HO = await
+       function(OO) {
+         return (0, uO.e)(OO, "validate the shader pack")
+       }(SO);
+       if (!HO) return null;
+       if (void 0 !== MO && (0, TO.s)(MO)) return EO(OO, [], DO);
+       const IO = await async function(OO) {
+         try {
+           return await OO.requestDevice()
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L824-L894` → after: `L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/203.js#L132) · [Before (L824-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/203.js#L824-L894)

```diff
-           iI = this._getOrReturnCtx(II, iI), hI(iI, {
-             validation: "url",
-             code: PI.invalid_string,
-             message: rI.message
-           }), JI.GV()
-         } else if ("regex" === rI.kind) {
-           rI.regex.lastIndex = 0;
-           rI.regex.test(II.data) || (iI = this._getOrReturnCtx(II, iI), hI(iI, {
-             validation: "regex",
-             code: PI.invalid_string,
-             message: rI.message
-           }), JI.GV())
-         } else if ("trim" === rI.kind) II.data = II.data.trim();
-         else if ("includes" === rI.kind) II.data.includes(rI.value, rI.position) || (iI = this._getOrReturnCtx(II, iI), hI(iI, {
-           code: PI.invalid_string,
-           validation: {
- ... (55 more removed lines; see GitHub link above)
+           return console.error("Couldn't get a WebGPU device to validate the shader pack.", DO), null
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L896-L1137` → after: `L134-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L134-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/203.js#L134-L181) · [Before (L896-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/203.js#L896-L1137)

```diff
-       }
-       _regex(II, JI, iI) {
-         return this.refinement((JI => II.test(JI)), {
-           validation: JI,
-           code: PI.invalid_string,
-           ...bI.errToObj(iI)
-         })
-       }
-       _addCheck(II) {
-         return new iJ({
-           ...this._def,
-           checks: [...this._def.checks, II]
-         })
-       }
-       email(II) {
-         return this._addCheck({
- ... (226 more removed lines; see GitHub link above)
+       }(HO);
+       if (!IO) return null;
+       let kO = !1;
+       IO.lost.then((() => {
+         kO = !0
+       }));
+       try {
+         const MO = await Promise.all(DO.validationModules.map((DO => async function(OO, DO, MO) {
+           DO.pushErrorScope("validation");
+           const TO = DO.createShaderModule({
+               code: MO.code
+             }),
+             SO = DO.popErrorScope(),
+             {
+               messages: HO
+             } = await TO.getCompilationInfo(),
+ ... (32 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L1140-L1322` → after: `L184-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L184-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/203.js#L184-L191) · [Before (L1140-L1322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/203.js#L1140-L1322)

```diff
-     function pJ(II, JI) {
-       const iI = (II.toString().split(".")[1] || "").length,
-         pI = (JI.toString().split(".")[1] || "").length,
-         rI = iI > pI ? iI : pI;
-       return parseInt(II.toFixed(rI).replace(".", "")) % parseInt(JI.toFixed(rI).replace(".", "")) / Math.pow(10, rI)
-     }
-     iJ.create = II => {
-       var JI;
-       return new iJ({
-         checks: [],
-         typeName: QJ.ZodString,
-         coerce: null !== (JI = null === II || void 0 === II ? void 0 : II.coerce) && void 0 !== JI && JI,
-         ...fI(II)
-       })
-     };
-     class rJ extends sI {
- ... (167 more removed lines; see GitHub link above)
+     function EO(OO, DO, MO) {
+       return {
+         headerVersion: (0, HO.pageShaderPackValidationVersion)(OO),
+         ok: 0 === DO.length,
+         errors: DO.slice(0, kO),
+         moreErrors: Math.max(0, DO.length - kO),
+         offInStrict: MO.offInStrict,
+         warnings: MO.warnings
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/204.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/204.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca)

#### 1. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/204.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/204.js#L4)

```diff
-   10019: (II, JI, iI) => {
+   10096: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L6-L7` → after: `L6-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L6-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/204.js#L6-L22) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/204.js#L6-L7)

```diff
-       BloxdMsnAccountSdk: () => xI,
-       MsnSdkAdaptor: () => DI
+       forgetOwnShaderPack: () => ZO,
+       forgetShaderPackActiveHint: () => fO,
+       isOtherApiVersion: () => yO,
+       isShaderPackActive: () => jO,
+       loadOwnShaderPack: () => CO,
+       pageShaderPackValidationVersion: () => iO,
+       reconcileStoredShaderPackHint: () => WO,
+       removeShaderPack: () => AO,
+       removeShaderPackIf: () => RO,
+       replaceShaderPack: () => KO,
+       restoreOwnShaderPack: () => wO,
+       saveShaderPack: () => XO,
+       shaderPackNeedsCheck: () => YO,
+       storedPackOutcome: () => eO,
+       storedShaderPackFiles: () => EO,
+       switchShaderPack: () => pO,
+ ... (1 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L9-L14` → after: `L24-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L24-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/204.js#L24-L32) · [Before (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/204.js#L9-L14)

```diff
-     var pI = iI(1827),
-       rI = iI(1553),
-       mI = iI(6548),
-       EI = iI(784),
-       gI = iI(2400);
-     const wI = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
+     var TO = MO(5677),
+       SO = MO(5672),
+       HO = MO(27),
+       IO = MO(5641),
+       uO = MO(1039),
+       kO = MO(5691),
+       aO = MO(5689),
+       QO = MO(5714);
+     const LO = "shaderPackOwn";
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L17-L32` → after: `L35-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L35-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/204.js#L35-L41) · [Before (L17-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/204.js#L17-L32)

```diff
-     function uI() {
-       return MI ??= async function() {
-         await (0, rI.d)(wI, {}, !1);
-         for (let II = 0; II < 50 && !window.$msstart; II++) await (0, EI.L)(100)
-       }(), MI
-     }
-     class xI {
-       constructor() {}
-       static async setup() {
-         if (null !== (0, gI.e)()) return new xI;
-         try {
-           await Promise.race([uI(), (0, EI.L)(1e4).then((() => {
-             throw new Error("Not loaded after 10000ms")
-           }))])
-         } catch (II) {
-           return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", II), null
+     function zO(OO, DO, MO) {
+       return {
+         manifest: OO.manifest,
+         files: (0, TO.v)(OO.files),
+         validation: DO,
+         ...MO && {
+           listing: MO
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L194-L209` → after: `L47-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L47-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/204.js#L47-L146) · [Before (L194-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/204.js#L194-L209)

```diff
-       let JI, iI;
-       switch (II.placement) {
-         case "top":
-           JI = (window.innerWidth - II.width) / 2, iI = kI;
-           break;
-         case "right":
-           JI = window.innerWidth - II.width - kI, iI = window.innerHeight / 2 - II.height / 2 - 10;
-           break;
-         case "left":
-           JI = kI, iI = window.innerHeight / 2 - II.height / 2 - 10
-       }
-       return {
-         x1: JI,
-         y1: iI,
-         x2: JI + II.width,
-         y2: iI + II.height
+       return Object.keys(OO.files).map((DO => ({
+         path: DO,
+         source: OO.files[DO]
+       })))
+     }
+     let PO = Promise.resolve();
+ 
+     function xO(OO) {
+       const DO = PO.then(OO);
+       return PO = DO.catch((() => {})), DO
+     }
+ 
+     function XO(OO, DO) {
+       return xO((async () => {
+         const MO = await UO(OO, DO);
+         return MO && void 0 === OO.preset && await HO.f.removeItem(LO), MO
+ ... (84 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L214-L216` → after: `L159-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L159-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/204.js#L159-L177) · [Before (L214-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/204.js#L214-L216)

```diff
-       const iI = LI(II),
-         pI = LI(JI);
-       return !(iI.x2 <= pI.x1 || pI.x2 <= iI.x1 || iI.y2 <= pI.y1 || pI.y2 <= iI.y1)
+       var MO;
+       return (null === (MO = OO.validation) || void 0 === MO ? void 0 : MO.headerVersion) !== iO(DO)
+     }
+ 
+     function WO(OO) {
+       return xO((async () => {
+         const DO = await (0, aO.f)(!0);
+         (null !== OO || null !== DO && null !== (0, IO.j)(DO)) && NO(DO, OO)
+       }))
+     }
+ 
+     function fO() {
+       return xO((async () => {
+         (0, uO.i)(null)
+       }))
+     }
+ ... (3 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/205.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/205.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530)

#### 1. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L4-L6` → after: `L4-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L4-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/205.js#L4-L19) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/205.js#L4-L6)

```diff
-   10027: (II, JI, iI) => {
-     iI.r(JI), iI.d(JI, {
-       GameDistributionSdkAdaptor: () => mI
+   12521: (OO, DO, MO) => {
+     function TO(OO) {
+       return !(!OO.lobbyLeaderboardInfo && !OO.lobbyManage)
+     }
+ 
+     function SO(OO, DO) {
+       return "inGame" === OO && TO(DO)
+     }
+     MO.d(DO, {
+       b: () => TO,
+       d: () => SO
+     })
+   },
+   12764: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => uO
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L8-L19` → after: `L21-L1010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L21-L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/205.js#L21-L1010) · [Before (L8-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/205.js#L8-L19)

```diff
-     var pI = iI(1827),
-       rI = iI(1553);
-     class mI extends pI.e {
-       constructor(II) {
-         super(), this.setOnEndCb = II, this.name = "gamedistribution"
-       }
-       static async setup() {
-         let II;
-         let JI;
-         return window.GD_OPTIONS = {
-           gameId: "b35b336d21654aa5a378480d13ed7225",
-           onEvent: iI => {
+     var TO = MO(13),
+       SO = MO(1489),
+       HO = MO(10125),
+       IO = MO(1386);
+ 
+     function uO(OO) {
+       let {
+         note: DO
+       } = OO;
+       const {
+         t: MO
+       } = (0, SO.E)(), {
+         clientEscMenuOptions: uO
+       } = (0, TO.n)(["clientEscMenuOptions"]);
+       return (0, IO.jsx)(HO.b, {
+         label: MO("touchSettings:actionButtons"),
+ ... (974 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L21` → after: `L1012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R1012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/205.js#L1012) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/205.js#L21)

```diff
-               JI && (window.adCompleteSoResume(), JI = !1), II && (II(), II = null)
+               HO.delete(DO), aO()
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L23-L47` → after: `L1014-L1029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R1014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L1014-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/205.js#L1014-L1029) · [Before (L23-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/205.js#L23-L47)

```diff
-             switch (iI.name) {
-               case "SDK_GAME_START":
-                 console.log("Gamedis SDK_GAME_START"), JI = !1, II ? (II(), II = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
-                 break;
-               case "SDK_GAME_PAUSE":
-                 console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
-                   preventMovement: !0
-                 }), JI = !0;
-                 break;
-               case "SDK_ERROR":
-                 console.error("Gamedis SDK_ERROR fired"), pI();
-                 break;
-               case "SDK_GDPR_TRACKING":
-               case "SDK_GDPR_TARGETING":
-               default:
-                 break;
- ... (9 more removed lines; see GitHub link above)
+             DO.addEventListener("load", OO), DO.addEventListener("error", OO), MO && DO.addEventListener("load", MO)
+           }
+           return DO
+         },
+         LO = () => {
+           const TO = function(OO) {
+               const DO = [...OO.body.children].filter((OO => OO.matches(sD)));
+               return [...OO.head.querySelectorAll(sD), ...DO]
+             }(OO).filter(uO),
+             IO = new Set(TO);
+           for (const [OO, DO] of SO) IO.has(OO) || (DO.remove(), SO.delete(OO), HO.delete(DO));
+           let kO = null;
+           for (let OO = TO.length - 1; OO >= 0; OO--) {
+             const HO = TO[OO];
+             let IO = SO.get(HO);
+             IO ? "STYLE" === HO.tagName && IO.textContent !== HO.textContent && (IO.textContent = HO.textContent, null === MO || void 0 === MO || MO()) : (IO = QO(HO), SO.set(HO, IO), DO.head.insertBefore(IO, kO)), kO = IO
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L49-L52` → after: `L1031-L1088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R1031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L1031-L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/205.js#L1031-L1088) · [Before (L49-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/205.js#L49-L52)

```diff
-         }, await (0, rI.d)("https://html5.api.gamedistribution.com/main.min.js", {
-           id: "gamedistribution-jssdk"
-         }), new mI((JI => {
-           II = JI
+           aO()
+         };
+       LO();
+       const gO = new MutationObserver(LO);
+       return gO.observe(OO.head, {
+         childList: !0,
+         subtree: !0,
+         characterData: !0
+       }), gO.observe(OO.body, {
+         childList: !0
+       }), () => {
+         gO.disconnect()
+       }
+     }
+ 
+     function RD(OO, DO, MO) {
+ ... (42 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L55-L56` → after: `L1093-L1171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R1093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L1093-L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/205.js#L1093-L1171) · [Before (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/205.js#L55-L56)

```diff
-       playVideoAd(II, JI) {
-         this.setOnEndCb(II), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
+     }
+ 
+     function fD(OO, DO) {
+       const [MO, TO] = WD(OO, "hotbar", (DO => {
+         const MO = MO => {
+           var TO, SO;
+           return DO(MO), null !== (TO = null === (SO = OO.querySelector(".HotBarGameItemsContainer")) || void 0 === SO ? void 0 : SO.getBoundingClientRect().width) && void 0 !== TO ? TO : 0
+         };
+         return [MO(1), MO(RO.h)]
+       }));
+       return MO <= 0 ? RO.h : Math.min(RO.h, Math.max(1, Math.floor(TO / MO / DO + 1e-6) * DO))
+     }
+     const ND = 3,
+       lD = .5,
+       dD = OO => OO.right - OO.left;
+     const qD = (OO, DO) => Math.abs((0, vO.c)(OO).x - (0, vO.c)(DO).x) + Math.abs((0, vO.c)(OO).y - (0, vO.c)(DO).y) + Math.abs(dD(OO) - dD(DO));
+ ... (63 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L58-L59` → after: `L1173-L1402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R1173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L1173-L1402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/205.js#L1173-L1402) · [Before (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/205.js#L58-L59)

```diff
-       willRequestBanner() {
-         return void 0 !== window.gdsdk.AdType.Display
+       return LO !== CO && SO(CO), CO
+     }
+ 
+     function rD(OO, DO, MO, TO) {
+       let [SO, HO, IO] = OO;
+       const uO = {};
+       dD(MO) > 0 && Math.abs(dD(DO) - dD(MO)) > lD && (uO.scale = Math.max(RO.j, Math.min(RO.h, IO * dD(DO) / dD(MO))));
+       const kO = (0, vO.c)(DO).x - (0, vO.c)(MO).x,
+         aO = (0, vO.c)(DO).y - (0, vO.c)(MO).y;
+       return (Math.abs(kO) > lD || Math.abs(aO) > lD) && (uO.dx = SO + kO / TO.width, uO.dy = HO + aO / TO.height), void 0 === uO.scale && void 0 === uO.dx ? null : uO
+     }
+     const cD = 40,
+       JD = 5,
+       BD = 6,
+       mD = cD / 2,
+       FD = 8;
+ ... (214 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L61-L64` → after: `L1404-L2925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R1404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L1404-L2925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/205.js#L1404-L2925) · [Before (L61-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/205.js#L61-L64)

```diff
-       renderBanner(II) {
-         console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(II.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, II.divId), window.gdsdk.showAd(window.gdsdk. … [truncated]
-           containerId: II.divId
-         }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((II => console.info(II)))) : console.error("window.gdsdk.AdType.Display is undefined")
+     }
+     var nD = MO(10151),
+       OM = MO(12814),
+       DM = MO(12839),
+       MM = MO(12848),
+       TM = MO(12852);
+     const SM = "<!DOCTYPE html><html><head></head><body></body></html>";
+ 
+     function HM(OO) {
+       return OO.map((OO => {
+         let {
+           id: DO,
+           box: MO
+         } = OO;
+         return `${DO}:${MO.left},${MO.top},${MO.right},${MO.bottom}`
+       })).join(";")
+ ... (1506 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/206.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/206.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/206.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/206.js#L2)

```diff
- export const ids = [206];
+ export const ids = [206, 302];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L4` → after: `L4-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L4-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/206.js#L4-L131) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/206.js#L4)

```diff
-   10031: (II, JI, iI) => {
+   41646: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => xO,
+       g: () => zO,
+       k: () => PO
+     });
+     var TO = MO(1348),
+       SO = MO.n(TO),
+       HO = MO(4406),
+       IO = MO(38497),
+       uO = MO(41661),
+       kO = MO(1489),
+       aO = MO(38485),
+       QO = MO(41655),
+       LO = MO(1386);
+ 
+ ... (112 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L6-L16` → after: `L133-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L133-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/206.js#L133-L234) · [Before (L6-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/206.js#L6-L16)

```diff
-       CoolMathGamesSdkAdaptor: () => mI
-     });
-     var pI = iI(1827),
-       rI = iI(1553);
-     class mI extends pI.e {
-       constructor() {
-         super(), this.name = "coolmathgames", this.adBreakStartCallback = () => {
-           console.error("adBreakStartCallback not set")
-         }, this.adBreakCompleteCallback = () => {
-           console.error("adBreakCompleteCallback not set")
-         }, document.addEventListener("adBreakStart", this.doAdBreakStart.bind(this)), document.addEventListener("adBreakComplete", this.doAdBreakComplete.bind(this))
+       PlayerProfileAchievements: () => RO,
+       default: () => AO
+     });
+     MO(41639);
+     var TO = MO(63),
+       SO = MO(41257),
+       HO = MO(1489),
+       IO = MO(44670),
+       uO = MO(44678),
+       kO = MO(44673),
+       aO = MO(1804),
+       QO = MO(44258),
+       LO = MO(44630),
+       gO = MO(1602),
+       zO = MO(41666),
+       EO = MO(1386);
+ ... (86 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L18-L21` → after: `L236-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L236-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/206.js#L236-L427) · [Before (L18-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/206.js#L18-L21)

```diff
-       doAdBreakStart() {
-         this.adBreakStartCallback();
-         const II = document.getElementsByClassName("ads-popup");
-         for (const JI of II) JI instanceof HTMLElement && (JI.style.position = "fixed")
+       return (0, EO.jsxs)("div", {
+         className: "PlayerProfileAchievementsClaim",
+         children: [kO > 0 && (0, EO.jsx)(KO.m, {
+           className: "PlayerProfileAchievementsClaimButton",
+           disabled: uO.claiming,
+           onClick: () => {
+             uO.send((() => MO(DO.keys)))
+           },
+           children: [1 === kO ? TO("achievements:profileClaimOne") : TO("achievements:profileClaimMany", {
+             count: kO.toLocaleString(IO)
+           }), ...null === QO ? [] : [QO]].join(" \xb7 ")
+         }), uO.failed && (0, EO.jsx)("span", {
+           className: "PlayerProfileAchievementsNote",
+           children: TO("achievements:claimFailed")
+         }), null !== LO && (0, EO.jsx)("span", {
+           className: "PlayerProfileAchievementsNote",
+ ... (176 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L23-L24` → after: `L429-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L429-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/206.js#L429-L435) · [Before (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/206.js#L23-L24)

```diff
-       doAdBreakComplete() {
-         this.adBreakCompleteCallback()
+       if (0 === IO.length && 0 === uO.length) return null;
+       const aO = new Set(uO);
+       return {
+         keys: IO,
+         xp: kO,
+         inGames: uO.length,
+         inGameScope: 1 === aO.size ? [...aO][0] : null
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L26-L27` → after: `L437-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L437-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/206.js#L437-L737) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/206.js#L26-L27)

```diff
-       static async setup() {
-         return await (0, rI.d)("https://ajax.googleapis.com/ajax/libs/jquery/3.6.3/jquery.min.js"), await (0, rI.d)("https://www.coolmathgames.com/sites/default/files/cmg-ads.js"), new mI
+     }
+ 
+     function aO(OO) {
+       return OO.achSets.filter((OO => OO.achScope !== SO.ab && OO.achUnlocked > 0)).sort(((OO, DO) => DO.achUnlocked - OO.achUnlocked || DO.achUnlocked / DO.achTotal - OO.achUnlocked / OO.achTotal))
+     }
+     const QO = 4;
+ 
+     function LO(OO) {
+       return OO > QO + 1 ? QO : OO
+     }
+ 
+     function gO(OO) {
+       return OO.achRecent.filter((DO => null === DO.achKey || !OO.achShowcase.includes(DO.achKey)))
+     }
+   },
+   38733: (OO, DO, MO) => {
+ ... (285 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L29-L36` → after: `L739-L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L739-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/206.js#L739-L746) · [Before (L29-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/206.js#L29-L36)

```diff
-       playVideoAd(II, JI) {
-         this.adBreakStartCallback = () => {
-           console.log("CoolMathGames adBreak Started"), window.adStartSoPause(null, {
-             preventMovement: !0
-           })
-         }, this.adBreakCompleteCallback = () => {
-           console.log("CoolMathGames adBreak Complete"), window.adCompleteSoResume(), II()
-         }, window.hasOwnProperty("cmgAdBreak") && window.cmgAdBreak()
+     };
+ 
+     function uO() {
+       return (0, HO.isMobile)() && "function" === typeof navigator.vibrate
+     }
+     const kO = new class {
+       constructor(OO) {
+         this.deps = OO, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L38-L43` → after: `L748-L755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L748-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/206.js#L748-L755) · [Before (L38-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/206.js#L38-L43)

```diff
-       onGameplayStart() {
-         try {
-           window.parent.cmgGameEvent("start")
-         } catch {
-           console.log("Couldn't access cmgGameEvent on parent")
-         }
+       play(OO, DO) {
+         var MO;
+         if (!this.deps.enabled()) return;
+         const TO = IO[OO],
+           SO = null !== DO && void 0 !== DO ? DO : TO.pattern;
+         if (null === SO) return void console.warn("No vibration pattern for", OO);
+         const HO = this.deps.now();
+         HO - this.lastAnyAt < 40 && TO.priority < this.playingPriority || HO - (null !== (MO = this.lastAt.get(OO)) && void 0 !== MO ? MO : -1 / 0) < TO.minGapMs || HO < this.playingUntil && TO.priority < this.playingPriority || (this.lastAt.set(OO, HO), this.lastAnyAt = HO, this … [truncated]
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L45-L54` → after: `L757-L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L757-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/206.js#L757-L769) · [Before (L45-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/206.js#L45-L54)

```diff
-       onGameplayStop() {}
-       onGameEntered() {
-         try {
-           window.parent.cmgGameEvent("start")
-         } catch {
-           console.log("Couldn't access cmgGameEvent on parent")
-         }
-       }
-       onGameExited() {}
-     }
+     }({
+       vibrate: OO => {
+         navigator.vibrate([...OO])
+       },
+       now: () => performance.now(),
+       enabled: () => uO() && TO.e.get("isTouchScreen") && TO.e.get("clientEscMenuOptions").vibration && !(0, SO.c)()
+     })
+   },
+   39102: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => TO
+     });
+     const TO = 10
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/207.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/207.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/207.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/207.js#L4-L6)

```diff
-   10039: (II, JI, iI) => {
-     iI.r(JI), iI.d(JI, {
-       AdMobSdkAdaptor: () => VI
+   10156: (OO, DO, MO) => {
+     MO.d(DO, {
+       encodeBinaryMessageWithMetricsCookies: () => SO
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L8-L36` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/207.js#L8) · [Before (L8-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/207.js#L8-L36)

```diff
-     var pI = iI(1827),
-       rI = iI(12),
-       mI = iI(7273),
-       EI = iI(2358),
-       gI = iI(2387),
-       wI = iI(946),
-       MI = iI(10042),
-       uI = iI(2051),
-       xI = iI(2063),
-       kI = iI(2054);
- 
-     function eI(II, JI, iI) {
-       try {
-         (0, xI.reportClientAnalyticsEvent)({
-           type: "milestone",
-           milestone: II,
- ... (13 more removed lines; see GitHub link above)
+     var TO = MO(3411);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L39-L328` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/207.js#L11) · [Before (L39-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/207.js#L39-L328)

```diff
-       const JI = DI.find((JI => JI.requestName === II));
-       void 0 === JI || JI.opened || (JI.opened = !0, eI("app_ad_opened", performance.now() - JI.requestedAtMs))
-     }
- 
-     function HI(II, JI, iI, pI, rI) {
-       const mI = performance.now();
-       queueMicrotask((() => {
-         ! function(II, JI, iI, pI, rI, mI) {
-           eI("app_ad_requested", iI, II), LI || (LI = !0, (0, EI.observeAppRequestProgress)(XI));
-           const wI = {
-             requestName: JI,
-             requestedAtMs: iI,
-             opened: !1
-           };
-           DI.push(wI);
-           let MI = !1;
- ... (274 more removed lines; see GitHub link above)
+       return TO.h.toBuffer(OO)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/208.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/208.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/208.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/208.js#L4)

```diff
-   10049: (II, JI, iI) => {
+   10183: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/208.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/208.js#L6)

```diff
-       AdsenseForGamesSdkAdaptor: () => mI
+       BloxdDiscordSDK: () => xO,
+       DiscordLoginCancelledError: () => PO,
+       discordPopupTimeoutMs: () => EO
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L8-L10` → after: `L10-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L10-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/208.js#L10-L22) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/208.js#L8-L10)

```diff
-     var pI = iI(1827),
-       rI = iI(1553);
-     class mI extends pI.e {
+     var TO = MO(662),
+       SO = MO(374),
+       HO = MO(1415),
+       IO = MO(1434),
+       uO = MO.n(IO),
+       kO = MO(1501),
+       aO = MO(27),
+       QO = MO(675),
+       LO = MO(2489),
+       gO = MO(1804),
+       zO = MO(1510);
+     const EO = 6e5;
+     class PO extends Error {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L12` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/208.js#L24) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/208.js#L12)

```diff
-         super(), this.name = "adsense"
+         super(...arguments), this.name = HO.discordLoginCancelledErrorName
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L14-L27` → after: `L26-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L26-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/208.js#L26-L37) · [Before (L14-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/208.js#L14-L27)

```diff
-       static async setup() {
-         return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(II) {
-           window.adsbygoogle.push(II)
-         }, window.adConfig({
-           preloadAdBreaks: "on",
-           sound: "on",
-           onReady: () => {
-             console.log("adsense for games ready")
-           }
-         }), await (0, rI.d)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
-           "data-ad-client": "ca-pub-5991928098122027",
-           "data-ad-frequency-hint": "120s",
-           type: "text/javascript"
-         }), console.log("Loaded adsense for games"), new mI
+     }
+     class xO {
+       constructor() {
+         this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirect … [truncated]
+         const OO = new URL(this.discordRedirectUrl).origin;
+         window.addEventListener("message", (DO => {
+           var MO;
+           if (DO.origin !== OO || "oauth_authentication_discord" !== (null === (MO = DO.data) || void 0 === MO ? void 0 : MO.type)) return;
+           if ("string" !== typeof DO.data.code || !DO.data.code) return void this.failPopup(new PO("Discord authentication was cancelled on Discord"));
+           const TO = this.popupWindowPromiseResolve;
+           this.resetPopupState(), null === TO || void 0 === TO || TO(DO.data.code)
+         }))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L29-L49` → after: `L39-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/208.js#L39-L40) · [Before (L29-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/208.js#L29-L49)

```diff
-       playVideoAd(II, JI) {
-         console.log("playPreroll requested");
-         let iI = !1;
-         const pI = setTimeout((() => {
-           console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), iI = !0, II()
-         }), 3e3);
-         window.adBreak({
-           type: "video_start" === JI ? "start" : "next",
-           name: JI,
-           beforeAd: () => {
-             console.log("beforeAd called"), clearTimeout(pI), window.adStartSoPause(null, {
-               preventMovement: !0
-             })
-           },
-           afterAd: () => {
-             console.log("afterAd called"), window.adCompleteSoResume()
- ... (5 more removed lines; see GitHub link above)
+       resetPopupState() {
+         null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseRe … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/209.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/209.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db)

#### 1. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L4` → after: `L4-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L4-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/209.js#L4-L23) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/209.js#L4)

```diff
-   10057: (II, JI, iI) => {
+   10192: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => IO,
+       h: () => uO
+     });
+     var TO = MO(96);
+     const SO = "AW-16469618203",
+       HO = !(0, TO.isMobileApp)();
+ 
+     function IO() {
+       HO && window.gtag("config", SO)
+     }
+ 
+     function uO() {
+       HO && (window.gtag ? window.gtag("event", "conversion", {
+         send_to: `${SO}/ipUBCJKWoJUZEJvcqa09`
+ ... (4 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L6` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/209.js#L25) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/209.js#L6)

```diff
-       AditudeSdkAdaptor: () => EI
+       BloxdFirebaseSdk: () => zO
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L8-L9` → after: `L27-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L27-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/209.js#L27-L33) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/209.js#L8-L9)

```diff
-     var pI = iI(1827),
-       rI = iI(1553);
+     var TO = MO(1150),
+       SO = MO(5791),
+       HO = MO(10192),
+       IO = MO(102),
+       uO = MO(96),
+       kO = MO(2256),
+       aO = MO(2802);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L11-L12` → after: `L35-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L35-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/209.js#L35-L40) · [Before (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/209.js#L11-L12)

```diff
-       video: "pb-slot-interstitial-video",
-       rewarded: "pb-slot-rewarded-video"
+       apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
+       authDomain: "bloxd-ee1aa.firebaseapp.com",
+       projectId: "bloxd-ee1aa",
+       storageBucket: "bloxd-ee1aa.appspot.com",
+       messagingSenderId: "758847442742",
+       appId: "1:758847442742:web:7bb74eb261641e30f02d97"
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L14-L16` → after: `L42-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L42-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/209.js#L42-L51) · [Before (L14-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/209.js#L14-L16)

```diff
-     class EI extends pI.e {
-       constructor() {
-         super(), this.name = "aditude"
+     var LO = MO(2386),
+       gO = MO(2301);
+     class zO {
+       constructor() {}
+       static async setup() {
+         try {
+           return await zO.setupInternal()
+         } catch (OO) {
+           return console.error("Failed to setup Firebase SDK:", OO), null
+         }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L18-L48` → after: `L53-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L53-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/209.js#L53-L65) · [Before (L18-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/209.js#L18-L48)

```diff
-       static async setup() {
-         return window.tude = window.tude || {
-           cmd: []
-         }, await (0, rI.d)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new EI
-       }
-       playVideoAd(II, JI) {
-         this.playVideoOrRewarded("video", II, II)
-       }
-       playRewarded(II, JI) {
-         this.playVideoOrRewarded("rewarded", II, JI)
-       }
-       renderBanner(II) {
-         const JI = this.getBaseDivId(II.adId, II.width, II.height);
-         window.tude.cmd.push((function() {
-           window.tude.refreshAdsViaDivMappings([{
-             divId: II.divId,
- ... (15 more removed lines; see GitHub link above)
+       static async setupInternal() {
+         const OO = await Promise.all([MO.e(346), MO.e(345)]).then((() => MO(43722))),
+           DO = await Promise.all([MO.e(346), MO.e(347)]).then((() => MO(43754))),
+           EO = await Promise.all([MO.e(346), MO.e(348)]).then((() => MO(43759))),
+           PO = OO.initializeApp({
+             ...QO,
+             measurementId: SO.bloxdGa4MeasurementId
+           });
+         (0, SO.setUpGtag)(), window.gtag("config", SO.bloxdGa4MeasurementId), (0, SO.markBloxdGa4Configured)(), (0, HO.d)();
+         const xO = DO.getAnalytics(PO),
+           XO = {
+             portal: IO.currentUrl.getSearchParam("portal") || "root",
+             loggedIn: !1
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L50-L76` → after: `L67-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L67-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/209.js#L67-L107) · [Before (L50-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/209.js#L50-L76)

```diff
-         if (console.log(`AD: Requesting Aditude ${II} ad`), void 0 === (null === (pI = window.tude) || void 0 === pI ? void 0 : pI.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${II} ad playing`), void gI("Aditude ad lib not loaded", null);
-         document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
-           console.log("AD: Inside Aditude window.tude.cmd.push");
-           try {
-             window.tude.requestInstreamPlayer({
-               code: mI[II],
-               divId: "GenericVideoInner",
-               mode: "adOnly"
-             }).then((iI => {
-               console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), iI.on("playerClose", ((iI, pI) => {
-                 console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${II} ad`), EI(), JI()
-               })).on("adPrefetchError", ((II, JI) => {
-                 console.log("AD: Inside Aditude player.on adPrefetchError"), gI("Prefetch error", JI)
-               })).on("adError", ((II, JI) => {
-                 console.log("AD: Inside Aditude player.on adError"), gI("Generic error", JI)
-               }));
- ... (11 more removed lines; see GitHub link above)
+         DO.setUserProperties(xO, XO);
+         const pO = EO.initializeAuth(PO, {
+           persistence: [EO.indexedDBLocalPersistence, EO.browserLocalPersistence, EO.browserSessionPersistence],
+           popupRedirectResolver: (0, uO.isMobileApp)() ? void 0 : EO.browserPopupRedirectResolver
+         });
+         EO.useDeviceLanguage(pO);
+         const wO = new EO.GoogleAuthProvider;
+         wO.setCustomParameters({
+           prompt: "select_account"
+         });
+         const CO = new EO.OAuthProvider(TO.j[TO.c.APPLE]),
+           ZO = new EO.OAuthProvider(TO.j[TO.c.MICROSOFT]);
+         ZO.setCustomParameters({
+           prompt: "select_account",
+           tenant: "consumers"
+         });
+ ... (25 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L78` → after: `L109-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L109-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/209.js#L109-L179) · [Before (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/209.js#L78)

```diff
-         }))
+           onIdTokenChanged(OO) {
+             EO.onIdTokenChanged(pO, OO)
+           }
+           canSignIn() {
+             return !0
+           }
+           async signInWithPopup(OO) {
+             var DO;
+             const MO = await EO.signInWithPopup(pO, KO[OO]);
+             return null !== (DO = null === MO || void 0 === MO ? void 0 : MO.user) && void 0 !== DO ? DO : null
+           }
+           async getCurrentUser(OO) {
+             return await UO(OO)
+           }
+           async getCurrentUserEmail(OO) {
+             return await sO(OO)
+ ... (55 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/210.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/210.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe)

#### 1. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L5-L3005` → after: `L4-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L4-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/210.js#L4-L49) · [Before (L5-L3005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/210.js#L5-L3005)

```diff
-   10083: (II, JI, iI) => {
-     var pI = iI(10089);
-     JI.d = {
-       prefix: pI.prefix,
-       iconName: pI.iconName,
-       icon: [pI.width, pI.height, pI.aliases, pI.unicode, pI.svgPathData]
-     }, JI.e = JI.d, pI.prefix, pI.iconName, pI.width, pI.height, pI.aliases, pI.unicode, pI.svgPathData, pI.aliases
-   },
-   10093: (II, JI) => {
-     var iI = "alarm-clock",
-       pI = [9200],
-       rI = "f34e",
-       mI = "M504.4 132.5c-4.5 10.5-18.4 9.8-24.9 .4-27.8-40-66.1-72.2-111-92.6-10.4-4.7-13.7-18.3-4.1-24.6 15-9.9 33-15.7 52.3-15.7 52.6 0 95.2 42.6 95.2 95.2 0 13.2-2.7 25.8-7.6 37.3zm-471.9 .4c-6.5 9.4-20.5 10.1-24.9-.4-4.9-11.5-7.6-24.1-7.6-37.3 0-52.6 42.6-95.2 95.2-95.2 19.3 … [truncated]
-     JI.d = {
-       prefix: "fas",
-       iconName: iI,
- ... (2985 more removed lines; see GitHub link above)
+   10194: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       BloxdDiscordActivitySdk: () => UO
+     });
+     var TO = MO(10200),
+       SO = MO(374),
+       HO = MO(675),
+       IO = MO(2341),
+       uO = MO(1779),
+       kO = MO(13),
+       aO = MO(1510),
+       QO = MO(111),
+       LO = MO(1489),
+       gO = MO(1540),
+       zO = MO(3073);
+     const EO = {
+ ... (30 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L3007-L3008` → after: `L51-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L51-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/210.js#L51-L390) · [Before (L3007-L3008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/210.js#L3007-L3008)

```diff
-       rI = pI,
-       mI = pI
+       PO = {
+         goalRush: "Playing",
+         heroesvbrainrots: "Battling",
+         hideseek: "Playing",
+         bingo: "Playing"
+       };
+     async function xO() {
+       const OO = (0, uO.b)(),
+         {
+           verb: DO,
+           title: MO
+         } = await async function(OO) {
+           var DO;
+           const MO = "Playing";
+           if ((0, HO.B)(OO)) return {
+             verb: MO,
+ ... (324 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/211.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/211.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327)

#### 1. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L4-L281` → after: `L4-L6867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L4-L6867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/211.js#L4-L6867) · [Before (L4-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/211.js#L4-L281)

```diff
-   11681: (II, JI) => {
-     var iI = "youtube",
-       pI = [61802],
-       rI = "f167",
-       mI = "M549.7 124.1C543.5 100.4 524.9 81.8 501.4 75.5 458.9 64 288.1 64 288.1 64S117.3 64 74.7 75.5C51.2 81.8 32.7 100.4 26.4 124.1 15 167 15 256.4 15 256.4s0 89.4 11.4 132.3c6.3 23.6 24.8 41.5 48.3 47.8 42.6 11.5 213.4 11.5 213.4 11.5s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48. … [truncated]
-     JI.c = {
-       prefix: "fab",
-       iconName: iI,
-       icon: [576, 512, pI, rI, mI]
-     }, JI.d = JI.c
-   },
-   41673: (II, JI) => {
-     var iI = "anchor",
-       pI = [9875],
-       rI = "f13d",
-       mI = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
- ... (262 more removed lines; see GitHub link above)
+   10200: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => fH,
+       e: () => GM,
+       i: () => PI,
+       l: () => vM
+     });
+     var TO = {};
+     MO.r(TO), MO.d(TO, {
+       d: () => dT,
+       i: () => rT,
+       f: () => hT,
+       k: () => RT,
+       o: () => AT,
+       p: () => aS,
+       t: () => iT,
+ ... (6848 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/212.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/212.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L4-L160` → after: `L4-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L4-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/212.js#L4-L14) · [Before (L4-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/212.js#L4-L160)

```diff
-   12360: (II, JI, iI) => {
-     iI.d(JI, {
-       c: () => XI,
-       e: () => DI,
-       h: () => LI,
-       k: () => PI,
-       m: () => eI,
-       p: () => kI
-     });
-     iI(66);
-     var pI = iI(1427),
-       rI = iI.n(pI),
-       mI = iI(813),
-       EI = iI(3371),
-       gI = iI(1566),
-       wI = iI(5093),
- ... (141 more removed lines; see GitHub link above)
+   10204: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       BloxdMsnAccountSdk: () => LO,
+       MsnSdkAdaptor: () => PO
+     });
+     var TO = MO(1774),
+       SO = MO(1476),
+       HO = MO(6457),
+       IO = MO(675),
+       uO = MO(2318);
+     const kO = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L164-L168` → after: `L18-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L18-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/212.js#L18-L21) · [Before (L164-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/212.js#L164-L168)

```diff
-       return null !== nI
-     }
- 
-     function FI() {
-       return "pad" === nI
+       return aO ??= async function() {
+         await (0, SO.c)(kO, {}, !1);
+         for (let OO = 0; OO < 50 && !window.$msstart; OO++) await (0, IO.G)(100)
+       }(), aO
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L170-L267` → after: `L23-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L23-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/212.js#L23-L32) · [Before (L170-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/212.js#L170-L267)

```diff
- 
-     function NI() {
-       return "inGame" === PI.d.get("gameState") && !(0, DI.v)()
-     }
-     const AI = (0, pI.memo)((function() {
-       const {
-         t: II
-       } = (0, eI.D)(), {
-         userContext: JI
-       } = (0, mI.b)(), [iI, PI] = (0, pI.useState)(null), [FI, AI] = (0, pI.useState)(null), VI = (0, pI.useRef)(null), bI = (0, pI.useCallback)((II => {
-         VI.current = II, AI(II)
-       }), []), WI = (0, pI.useRef)(0), GI = (0, pI.useRef)(null), jI = (0, pI.useRef)({
-         x: 0,
-         y: 0
-       }), oI = (0, pI.useRef)(null), [fI, sI] = (0, pI.useState)(0), tI = (0, pI.useMemo)((() => {
-         const II = (0, KI.y)(JI);
- ... (82 more removed lines; see GitHub link above)
+     class LO {
+       constructor() {}
+       static async setup() {
+         if (null !== (0, uO.c)()) return new LO;
+         try {
+           await Promise.race([QO(), (0, IO.G)(1e4).then((() => {
+             throw new Error("Not loaded after 10000ms")
+           }))])
+         } catch (OO) {
+           return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", OO), null
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L269-L292` → after: `L34-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L34-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/212.js#L34-L44) · [Before (L269-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/212.js#L269-L292)

```diff
-       }), [iI]), (0, pI.useEffect)((() => {
-         if ("hold" !== iI) return;
-         const II = parseFloat(window.getComputedStyle(document.documentElement).fontSize),
-           JI = HI.s * II,
-           pI = HI.p * II,
-           rI = II => {
-             let iI = jI.current.x + II.movementX,
-               rI = jI.current.y + II.movementY;
-             const mI = Math.hypot(iI, rI);
-             if (mI > JI) {
-               const II = JI / mI;
-               iI *= II, rI *= II
-             }
-             jI.current = {
-               x: iI,
-               y: rI
- ... (8 more removed lines; see GitHub link above)
+         return window.$msstart ? new LO : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
+       }
+       async getSignedInUser() {
+         const OO = (0, uO.c)();
+         if (null !== OO) return OO;
+         try {
+           return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, IO.G)(1e4).then((() => {
+             throw new Error("No answer after 10000ms")
+           }))])
+         } catch (DO) {
+           return "USER_NOT_CONSENTED" !== (null === DO || void 0 === DO ? void 0 : DO.code) && console.error("Failed to get the signed-in MSN Play player:", DO), null
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L395-L418` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/212.js#L47) · [Before (L395-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/212.js#L395-L418)

```diff
-     }
- 
-     function LI(II) {
-       let JI = () => {};
-       const iI = () => {
-         JI = (0, MI.b)((JI => {
-           JI.timeRemaining() < eI ? iI() : II()
-         }))
-       };
-       return iI(), () => {
-         JI()
-       }
-     }
- 
-     function XI(II, JI) {
-       let iI = () => {},
- ... (8 more removed lines; see GitHub link above)
+       async signIn() {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L420-L549` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/212.js#L49) · [Before (L420-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/212.js#L420-L549)

```diff
-         iI(), null === (II = pI) || void 0 === II || II()
-       }
-     }
- 
-     function HI(II, JI) {
-       return XI((JI => function(II, JI) {
-         let iI, pI = !1,
-           rI = () => {};
-         const mI = () => {
-           if (pI) return;
-           const EI = II.pollMsUntilIdle();
-           EI > 0 ? iI = setTimeout(mI, EI) : rI = (0, MI.b)((iI => {
-             pI || (iI.timeRemaining() < eI || II.pollMsUntilIdle() > 0 ? mI() : JI())
-           }))
-         };
-         return mI(), () => {
- ... (114 more removed lines; see GitHub link above)
+         return null !== (OO = (0, uO.c)()) && void 0 !== OO ? OO : await window.$msstart.signInAsync()
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L551-L692` → after: `L51-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L51-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/212.js#L51-L55) · [Before (L551-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/212.js#L551-L692)

```diff
-   },
-   12392: (II, JI, iI) => {
-     iI.d(JI, {
-       b: () => xI,
-       c: () => eI,
-       e: () => PI
-     });
-     var pI = iI(66),
-       rI = iI(12),
-       mI = iI(12396),
-       EI = iI(12401),
-       gI = iI(5064),
-       wI = iI(12360),
-       MI = iI(12410),
-       uI = iI(1746);
-     const xI = 150,
- ... (126 more removed lines; see GitHub link above)
+       async iap() {
+         var OO;
+         await QO();
+         const DO = null === (OO = window.$msstart) || void 0 === OO ? void 0 : OO.iap;
+         if (void 0 === DO) throw new Error("MSN Play's SDK has no in-app purchases");
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L711-L769` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/212.js#L58-L59) · [Before (L711-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/212.js#L711-L769)

```diff
-   },
-   12296: (II, JI, iI) => {
-     iI.d(JI, {
-       d: () => uI,
-       g: () => eI,
-       h: () => xI,
-       l: () => PI
-     });
-     var pI = iI(66),
-       rI = iI(19),
-       mI = iI(2002),
-       EI = iI(12305),
-       gI = iI(12316);
-     let wI = null;
-     const MI = () => wI,
-       uI = II => {
- ... (43 more removed lines; see GitHub link above)
+     }
+     const gO = 20,
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L771-L782` → after: `L61-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L61-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/212.js#L61-L96) · [Before (L771-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/212.js#L771-L782)

```diff
-         showing: !1,
-         kind: null,
-         holding: !1,
-         slotHasItem: !1,
-         pressHints: null,
-         hasCategories: !1,
-         hasList: !1,
-         openButtonCloses: !1,
-         steppingSlots: !1,
-         quickMoveToHotbar: !1,
-         dropStackHold: null,
-         hotbarPicking: !1
+         top: [{
+           width: 970,
+           height: 250
+         }, {
+           width: 728,
+           height: 90
+         }, {
+           width: 320,
+           height: 50
+         }],
+         right: [{
+           width: 300,
+           height: 600
+         }, {
+           width: 160,
+           height: 600
+ ... (20 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L784-L898` → after: `L98-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L98-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/212.js#L98-L107) · [Before (L784-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/212.js#L784-L898)

```diff
-       gI = () => {
-         var II, JI;
-         return (0, pI.h)(mI, null !== (II = null === (JI = (0, rI.g)()) || void 0 === JI ? void 0 : JI.getInventoryCursorState()) && void 0 !== II ? II : EI)
-       },
-       wI = () => {
-         var II, JI;
-         return null !== (II = null === (JI = (0, rI.g)()) || void 0 === JI ? void 0 : JI.isPadSteppingSlots()) && void 0 !== II && II
-       }
-   },
-   12237: (II, JI, iI) => {
-     iI.d(JI, {
-       d: () => kI,
-       h: () => gI,
-       l: () => wI,
-       n: () => EI,
-       q: () => mI,
- ... (99 more removed lines; see GitHub link above)
+       EO = {
+         leaderboard: {
+           1: ["right", "left"],
+           5: ["top", "left"]
+         },
+         square: {
+           1: []
+         },
+         skyscraper: {
+           2: []
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L900-L946` → after: `L109-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L109-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/212.js#L109-L110) · [Before (L900-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/212.js#L900-L946)

```diff
-       },
-       EI = ((II, JI) => {
-         const iI = pI(II, "index"),
-           mI = pI(II, "id"),
-           EI = pI(II, "connected"),
-           gI = pI(II, "mapping"),
-           wI = pI(II, "buttons"),
-           MI = pI(II, "axes"),
-           uI = pI(JI, "pressed"),
-           xI = pI(JI, "value");
-         return iI && mI && EI && gI && wI && MI && uI && xI ? II => {
-           const JI = wI.call(II),
-             pI = MI.call(II),
-             kI = {
-               index: Number(iI.call(II)),
-               id: String(mI.call(II)),
- ... (31 more removed lines; see GitHub link above)
+       };
+     class PO extends TO.d {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L948` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/212.js#L112) · [Before (L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/212.js#L948)

```diff
-         this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
+         super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L950-L963` → after: `L114-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/212.js#L114-L115) · [Before (L950-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/212.js#L950-L963)

```diff
-       observe(II, JI) {
-         const iI = null === this.lastMs ? 0 : Math.min(Math.max(0, JI - this.lastMs), mI);
-         this.lastMs = JI;
-         const EI = Math.hypot(II.x, II.y);
-         if (EI >= pI.max) return this.anchor = null, void(this.returning = !0);
-         EI >= pI.min || (this.returning = !1);
-         const gI = this.anchor;
-         if (!gI || Math.hypot(II.x - gI.x, II.y - gI.y) > .03) return this.anchorLearned && (this.returning = !1), this.anchor = {
-           x: II.x,
-           y: II.y
-         }, this.steadyMs = 0, void(this.anchorLearned = !1);
-         if (this.steadyMs += iI, this.steadyMs < rI) return;
-         const wI = Math.max(EI, Math.hypot(gI.x, gI.y));
-         wI < pI.min ? this.deadzone = 0 : this.returning && (this.deadzone = wI + .05, this.anchorLearned = !0)
+       static async setup() {
+         return await QO(), new PO
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L965-L966` → after: `L117-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/212.js#L117-L118) · [Before (L965-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/212.js#L965-L966)

```diff
-       getDeadzone() {
-         return this.deadzone
+       playVideoAd(OO, DO) {
+         this.playVideoOrRewarded("video", OO, OO)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L968-L972` → after: `L120-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/212.js#L120-L121) · [Before (L968-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/212.js#L968-L972)

```diff
-       apply(II) {
-         return Math.hypot(II.x, II.y) < this.deadzone ? {
-           x: 0,
-           y: 0
-         } : II
+       playRewarded(OO, DO) {
+         this.playVideoOrRewarded("rewarded", OO, DO)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L974-L1013` → after: `L123-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L123-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/212.js#L123-L126) · [Before (L974-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/212.js#L974-L1013)

```diff
-     }
-   },
-   11712: (II, JI, iI) => {
-     iI.d(JI, {
-       c: () => rI
-     });
-     const pI = II => ({
-         pressed: II,
-         value: II ? 1 : 0
-       }),
-       rI = II => {
-         const JI = JI => {
-             var iI;
-             return null !== (iI = II.buttons[JI]) && void 0 !== iI ? iI : pI(!1)
-           },
-           iI = JI => {
- ... (24 more removed lines; see GitHub link above)
+       canShowBloxdAd(OO) {
+         for (const DO in EO)
+           if (OO.adId in EO[DO]) return !1;
+         return !0
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L1015-L1028` → after: `L128-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L128-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/212.js#L128-L168) · [Before (L1015-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/212.js#L1015-L1028)

```diff
-   },
-   12267: (II, JI, iI) => {
-     iI.d(JI, {
-       e: () => mI,
-       g: () => rI
-     });
-     let pI = null;
-     const rI = function(II) {
-         const JI = {
-           cycle: II,
-           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
-         };
-         return pI = JI, () => {
-           pI === JI && (pI = null)
+       async renderBanner(OO) {
+         if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,HO.c)(OO)}: msn placement is already showing so not requesting`);
+         const DO = EO[OO.adType][OO.adId];
+         if ((0, IO.B)(DO)) return void console.warn(`AD ${(0,HO.c)(OO)}: no msn placement is configured for this bloxd placement so not showing any ad`);
+         const MO = [];
+         for (const TO of DO)
+           for (const OO of zO[TO])
+             if (OO.width <= window.innerWidth - 40 && OO.height <= window.innerHeight - 40) {
+               const DO = {
+                 placement: TO,
+                 width: OO.width,
+                 height: OO.height
+               };
+               if (!MO.some((OO => XO(DO, OO)))) {
+                 MO.push(DO);
+                 break
+ ... (25 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L1056-L1134` → after: `L171-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L171-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/212.js#L171-L173) · [Before (L1056-L1134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/212.js#L1056-L1134)

```diff
-   },
-   12378: (II, JI, iI) => {
-     iI.d(JI, {
-       b: () => mI,
-       d: () => rI
-     });
-     let pI = 0;
-     const rI = () => {
-         pI++
-       },
-       mI = () => pI
-   },
-   12262: (II, JI, iI) => {
-     iI.d(JI, {
-       e: () => wI,
-       h: () => rI,
- ... (63 more removed lines; see GitHub link above)
+       playVideoOrRewarded(OO, DO, MO) {
+         const TO = DO => {
+           console.error(`AD: Error while playing MSN ${OO} ad: `, DO), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), MO()
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L1136-L1152` → after: `L175-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L175-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/212.js#L175-L189) · [Before (L1136-L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/212.js#L1136-L1152)

```diff
-       for (const [rI, mI] of Object.entries(iI)) pI.p.subscribe(rI, (() => {
-         JI(`emote wheel asked for (${mI})`)
-       }))
-     }
- 
-     function PI(II, JI, iI) {
-       (0, EI.r)("frame") && (0, EI.k)("frame", `${II} prewarm ${JI} after ${Math.round(iI)} ms, at ${(0,mI.c)(performance.now())} ms`)
-     }
- 
-     function DI(II, JI) {
-       (0, EI.r)("frame") && (0, EI.k)("frame", `chat effect prewarm scope ${II}, worn in the room: [${JI.join(", ")}], at ${(0,mI.c)(performance.now())} ms`)
-     }
- 
-     function LI(II, JI, iI) {
-       if ((0, EI.r)("frame")) {
-         const pI = "menu" === iI ? "for the menu's tiles" : "for a player present";
- ... (1 more removed lines; see GitHub link above)
+         if (window.$msstart) {
+           console.log(`AD: Attempting to play MSN ${OO} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
+           const MO = async () => {
+             try {
+               const MO = await window.$msstart.loadAdsAsync("rewarded" === OO),
+                 TO = await window.$msstart.showAdsAsync(MO.instanceId);
+               this.clearAllBannerAds(), await TO.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${OO} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), DO()
+             } catch (MO) {
+               TO(MO)
+             }
+           };
+           window.adStartSoPause(null, {
+             preventMovement: !0
+           }), MO()
+         } else TO(`AD: Can't play MSN ${OO} ad because sdk is not loaded`)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L1193-L1200` → after: `L194-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L194-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/212.js#L194-L203) · [Before (L1193-L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/212.js#L1193-L1200)

```diff
-       return II.join(",")
-     }
- 
-     function bI(II, JI) {
-       CI = {
-         atMs: performance.now(),
-         by: II,
-         slots: VI(JI)
+       let DO, MO;
+       switch (OO.placement) {
+         case "top":
+           DO = (window.innerWidth - OO.width) / 2, MO = gO;
+           break;
+         case "right":
+           DO = window.innerWidth - OO.width - gO, MO = window.innerHeight / 2 - OO.height / 2 - 10;
+           break;
+         case "left":
+           DO = gO, MO = window.innerHeight / 2 - OO.height / 2 - 10
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L1202-L1324` → after: `L205-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L205-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/212.js#L205-L209) · [Before (L1202-L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/212.js#L1202-L1324)

```diff
-     }
- 
-     function WI() {
-       var II;
-       const JI = FI;
-       if (null === JI) return;
-       FI = null, null !== JI.timer && clearTimeout(JI.timer);
-       const {
-         longestMs: iI,
-         frames: pI
-       } = yI;
-       yI.watching = !1;
-       const rI = performance.now(),
-         wI = null !== (II = JI.closedMs) && void 0 !== II ? II : rI,
-         MI = `to ${Math.round(rI-wI)} ms after its close ${Math.round(wI-JI.openedMs)} ms in`,
-         uI = 0 === pI ? "no drawn frames counted" : `longest frame ${(0,mI.c)(iI)} ms of ${pI}`;
- ... (107 more removed lines; see GitHub link above)
+       return {
+         x1: DO,
+         y1: MO,
+         x2: DO + OO.width,
+         y2: MO + OO.height
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L1336-L1346` → after: `L213-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L213-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/212.js#L213-L216) · [Before (L1336-L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/212.js#L1336-L1346)

```diff
-     function EI(II) {
-       var JI, iI;
-       if ((0, rI.G)(II)) return !0;
-       const EI = null !== (JI = null === (iI = mI.siteUsedData[mI.siteUsed]) || void 0 === iI ? void 0 : iI.adConfig.showRewardedAds) && void 0 !== JI && JI;
-       for (const rI in II) {
-         const JI = II[rI];
-         if (null !== JI && void 0 !== JI && JI.items)
-           for (const II in JI.items)
-             if ((0, pI.j)(JI.items[II], EI)) return !1
-       }
-       return !0
+     function XO(OO, DO) {
+       const MO = xO(OO),
+         TO = xO(DO);
+       return !(MO.x2 <= TO.x1 || TO.x2 <= MO.x1 || MO.y2 <= TO.y1 || TO.y2 <= MO.y1)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L1348-L1349` → after: `L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/212.js#L218) · [Before (L1348-L1349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/212.js#L1348-L1349)

```diff
-   },
-   12420: () => {}
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/213.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/213.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/213.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/213.js#L4)

```diff
-   38584: (II, JI, iI) => {
+   10207: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/213.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/213.js#L6-L7)

```diff
-       EverythingMenu: () => FE,
-       preloadAchievementsBody: () => CE
+       GameDistributionSdkAdaptor: () => HO
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L9-L415` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/213.js#L8-L12) · [Before (L9-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/213.js#L9-L415)

```diff
-     var pI = iI(66),
-       rI = iI(88),
-       mI = iI(1481),
-       EI = iI(1220),
-       gI = iI(4376),
-       wI = iI(114),
-       MI = iI(1566),
-       uI = iI(2679),
-       xI = iI(6986),
-       kI = iI(1939),
-       eI = iI(12),
-       PI = iI(1429),
-       DI = iI(1441),
-       LI = iI(2002),
-       XI = iI(453),
-       HI = iI(784),
- ... (391 more removed lines; see GitHub link above)
+     var TO = MO(1774),
+       SO = MO(1476);
+     class HO extends TO.d {
+       constructor(OO) {
+         super(), this.setOnEndCb = OO, this.name = "gamedistribution"
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L417-L1631` → after: `L14-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L14-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/213.js#L14-L19) · [Before (L417-L1631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/213.js#L417-L1631)

```diff
-     }
-     iI(38786);
-     var vJ = iI(5489),
-       zJ = iI(6662),
-       BJ = iI(6660);
- 
-     function Ii() {
-       const {
-         t: II
-       } = (0, MI.D)(), {
-         data: JI,
-         failed: iI
-       } = (0, VJ.h)(vJ.c, !0), pI = null === JI ? null : (0, vJ.f)(JI);
-       return (0, UI.jsxs)("div", {
-         className: "SettingBox BlockedAndIgnoredPlayers",
-         children: [(0, UI.jsx)("div", {
- ... (1199 more removed lines; see GitHub link above)
+       static async setup() {
+         let OO;
+         let DO;
+         return window.GD_OPTIONS = {
+           gameId: "b35b336d21654aa5a378480d13ed7225",
+           onEvent: MO => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L1633-L1672` → after: `L21-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L21-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/213.js#L21-L46) · [Before (L1633-L1672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/213.js#L1633-L1672)

```diff
-                 var II;
-                 null !== iI && (clearTimeout(iI), iI = null), null === (II = JI) || void 0 === II || II.disconnect(), JI = null
-               },
-               rI = () => {
-                 const JI = WI(II);
-                 null !== JI && (NI = !0, pI(), (0, CI.reportAnalyticsClick)({
-                   id: "settings.unknown_tab_seen",
-                   value: fI(window.location.hostname, oI(JI))
-                 }))
-               };
-             return iI = setTimeout((() => {
-               iI = null, rI(), NI || (JI = new MutationObserver(rI), JI.observe(II, {
-                 childList: !0,
-                 subtree: !0
-               }))
-             }), 2e3), pI
- ... (24 more removed lines; see GitHub link above)
+               DO && (window.adCompleteSoResume(), DO = !1), OO && (OO(), OO = null)
+             };
+             switch (MO.name) {
+               case "SDK_GAME_START":
+                 console.log("Gamedis SDK_GAME_START"), DO = !1, OO ? (OO(), OO = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
+                 break;
+               case "SDK_GAME_PAUSE":
+                 console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
+                   preventMovement: !0
+                 }), DO = !0;
+                 break;
+               case "SDK_ERROR":
+                 console.error("Gamedis SDK_ERROR fired"), TO();
+                 break;
+               case "SDK_GDPR_TRACKING":
+               case "SDK_GDPR_TARGETING":
+ ... (10 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L2469-L2486` → after: `L55-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/213.js#L55-L56) · [Before (L2469-L2486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/213.js#L2469-L2486)

```diff
-       async function AJ(II) {
-         var JI, iI;
-         if (QI.current) return;
-         VI(null), jI(null);
-         const pI = "gift" === mJ ? {
-           name: (0, Vr.j)(uI.recipient),
-           cosmetics: uI.recipientCosmetics
-         } : null;
-         if (pI && !pI.name) return void zI();
-         const rI = "superRank" === II ? (0, xJ.s)(Date.now()).id : (0, Kr.e)(II),
-           mI = (0, qJ.f)();
-         QI.current = !0;
-         const EI = await (0, Nr.g)(rI, null !== (JI = null === pI || void 0 === pI ? void 0 : pI.name) && void 0 !== JI ? JI : null, iJ.h, mI);
-         if (QI.current = !1, !EI) return;
-         NI(II);
-         const gI = await nr.premiumCurrencyWalletStore.purchase(rI, null !== (iI = null === pI || void 0 === pI ? void 0 : pI.name) && void 0 !== iI ? iI : null, EI, mI);
- ... (2 more removed lines; see GitHub link above)
+       playVideoAd(OO, DO) {
+         this.setOnEndCb(OO), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L2488-L2536` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/213.js#L58-L59) · [Before (L2488-L2536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/213.js#L2488-L2536)

```diff
-       const VJ = nJ()("Store", {
-         StoreGift: "gift" === mJ,
-         StorePortrait: HJ,
-         StoreCompact: hJ
-       });
-       let bJ = null;
-       if ("pack" === DI.kind) {
-         const II = DI.pack,
-           JI = EJ.packs.find((JI => JI.pack === II)),
-           iI = "error" === uI.recipient.status ? uI.recipient.error : null,
-           pI = null !== AI && void 0 !== AI ? AI : iI;
-         bJ = (0, UI.jsx)(SI.e, {
-           ref: TI,
-           className: "CosmeticShopContainer",
-           children: (0, UI.jsx)(Fr.c, {
-             pack: II,
- ... (33 more removed lines; see GitHub link above)
+       willRequestBanner() {
+         return void 0 !== window.gdsdk.AdType.Display
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L2538-L3891` → after: `L61-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L61-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/213.js#L61-L64) · [Before (L2538-L3891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/213.js#L2538-L3891)

```diff
-       var WJ;
-       "superRank" === DI.kind && null !== EJ.superRank && (bJ = (0, UI.jsx)(SI.e, {
-         ref: TI,
-         className: nJ()(VJ, "StoreDetailView"),
-         children: (0, UI.jsx)(Sr.e, {
-           state: EJ.superRank.state,
-           daysLeft: EJ.superRankDaysLeft,
-           wearer: cJ,
-           mode: mJ,
-           giftName: KJ,
-           busy: yJ,
-           highlight: "superRank" === GI,
-           purchaseError: AI,
-           onBack: () => {
-             XI(Ur)
-           },
- ... (1338 more removed lines; see GitHub link above)
+       renderBanner(OO) {
+         console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(OO.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, OO.divId), window.gdsdk.showAd(window.gdsdk. … [truncated]
+           containerId: OO.divId
+         }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((OO => console.info(OO)))) : console.error("window.gdsdk.AdType.Display is undefined")
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/214.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/214.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25)

#### 1. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L4-L12` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/214.js#L4-L6) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/214.js#L4-L12)

```diff
-   42458: (II, JI, iI) => {
-     iI.d(JI, {
-       d: () => LI,
-       f: () => HI,
-       i: () => eI,
-       l: () => hI,
-       p: () => kI,
-       s: () => qI,
-       v: () => XI
+   10215: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       CoolMathGamesSdkAdaptor: () => HO
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L14-L131` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/214.js#L8-L16) · [Before (L14-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/214.js#L14-L131)

```diff
-     var pI = iI(39038),
-       rI = iI(4411),
-       mI = iI(4420),
-       EI = iI(12267),
-       gI = iI(2002),
-       wI = iI(6727),
-       MI = iI(66),
-       uI = iI(88),
-       xI = iI(1453);
- 
-     function kI() {
-       var II;
-       return (0, gI.h)(rI.d, (0, rI.C)()), (0, xI.jsx)(xI.Fragment, {
-         children: null === (II = (0, rI.C)()) || void 0 === II ? void 0 : II.content
-       })
-     }
- ... (102 more removed lines; see GitHub link above)
+     var TO = MO(1774),
+       SO = MO(1476);
+     class HO extends TO.d {
+       constructor() {
+         super(), this.name = "coolmathgames", this.adBreakStartCallback = () => {
+           console.error("adBreakStartCallback not set")
+         }, this.adBreakCompleteCallback = () => {
+           console.error("adBreakCompleteCallback not set")
+         }, document.addEventListener("adBreakStart", this.doAdBreakStart.bind(this)), document.addEventListener("adBreakComplete", this.doAdBreakComplete.bind(this))
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L133-L187` → after: `L18-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L18-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/214.js#L18-L21) · [Before (L133-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/214.js#L133-L187)

```diff
-   },
-   67184: (II, JI, iI) => {
-     iI.d(JI, {
-       b: () => EI
-     });
-     var pI = iI(67191),
-       rI = iI(1453);
-     const mI = 1.5;
- 
-     function EI(II) {
-       let {
-         zoom: JI,
-         zoomInLabel: iI,
-         zoomOutLabel: EI
-       } = II;
-       return (0, rI.jsxs)("div", {
- ... (39 more removed lines; see GitHub link above)
+       doAdBreakStart() {
+         this.adBreakStartCallback();
+         const OO = document.getElementsByClassName("ads-popup");
+         for (const DO of OO) DO instanceof HTMLElement && (DO.style.position = "fixed")
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L189-L228` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/214.js#L23-L24) · [Before (L189-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/214.js#L189-L228)

```diff
-     }
-     iI.d(JI, {
-       b: () => pI
-     })
-   },
-   67191: (II, JI, iI) => {
-     iI.d(JI, {
-       c: () => rI,
-       g: () => pI,
-       k: () => wI,
-       m: () => uI,
-       p: () => kI,
-       q: () => xI
-     });
-     const pI = {
-         zoom: 1,
- ... (24 more removed lines; see GitHub link above)
+       doAdBreakComplete() {
+         this.adBreakCompleteCallback()
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L230-L244` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/214.js#L26-L27) · [Before (L230-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/214.js#L230-L244)

```diff
-     }
- 
-     function MI(II, JI, iI, pI) {
-       const rI = JI * (pI - iI);
-       if (rI <= 1) return .5 - JI * (iI + pI) / 2;
-       const mI = EI * Math.min(1, rI - 1);
-       return gI(II, 1 - JI * pI - mI, mI - JI * iI)
-     }
- 
-     function uI(II, JI) {
-       const iI = gI(II.zoom, 1, rI);
-       return {
-         zoom: iI,
-         x: MI(II.x, iI, JI.x0, JI.x1),
-         y: MI(II.y, iI, JI.y0, JI.y1)
+       static async setup() {
+         return await (0, SO.c)("https://ajax.googleapis.com/ajax/libs/jquery/3.6.3/jquery.min.js"), await (0, SO.c)("https://www.coolmathgames.com/sites/default/files/cmg-ads.js"), new HO
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L246-L525` → after: `L29-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L29-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/214.js#L29-L42) · [Before (L246-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/214.js#L246-L525)

```diff
-     }
- 
-     function xI(II, JI, iI, pI) {
-       let EI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : mI;
-       const wI = gI(II.zoom * JI, 1, rI),
-         MI = wI / II.zoom;
-       return uI({
-         zoom: wI,
-         x: iI - (iI - II.x) * MI,
-         y: pI - (pI - II.y) * MI
-       }, EI)
-     }
- 
-     function kI(II, JI, iI) {
-       let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : mI;
-       return uI({
- ... (264 more removed lines; see GitHub link above)
+       playVideoAd(OO, DO) {
+         this.adBreakStartCallback = () => {
+           console.log("CoolMathGames adBreak Started"), window.adStartSoPause(null, {
+             preventMovement: !0
+           })
+         }, this.adBreakCompleteCallback = () => {
+           console.log("CoolMathGames adBreak Complete"), window.adCompleteSoResume(), OO()
+         }, window.hasOwnProperty("cmgAdBreak") && window.cmgAdBreak()
+       }
+       onGameplayStart() {
+         try {
+           window.parent.cmgGameEvent("start")
+         } catch {
+           console.log("Couldn't access cmgGameEvent on parent")
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/215.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/215.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166)

#### 1. `bundles/preprod.bloxd.io/chunks/js/215.js` (Changed code · before: `L4` → after: `L4-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166) · [After (L4-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/215.js#L4-L347) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/215.js#L4)

```diff
-   42458: (II, JI, iI) => {
+   10218: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       AdMobSdkAdaptor: () => fO
+     });
+     var TO = MO(1774),
+       SO = MO(13),
+       HO = MO(7201),
+       IO = MO(2256),
+       uO = MO(2301),
+       kO = MO(854),
+       aO = MO(10226),
+       QO = MO(1966),
+       LO = MO(1981),
+       gO = MO(1972);
+ 
+     function zO(OO, DO, MO) {
+ ... (328 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/215.js` (Changed code · before: `L6-L96` → after: `L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166) · [After (L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/215.js#L349) · [Before (L6-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/215.js#L6-L96)

```diff
-       d: () => LI,
-       f: () => HI,
-       i: () => eI,
-       l: () => hI,
-       p: () => kI,
-       s: () => qI,
-       v: () => XI
-     });
-     var pI = iI(39038),
-       rI = iI(4411),
-       mI = iI(4420),
-       EI = iI(12267),
-       gI = iI(2002),
-       wI = iI(6727),
-       MI = iI(66),
-       uI = iI(88),
- ... (75 more removed lines; see GitHub link above)
+       c: () => HO,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/215.js` (Changed code · before: `L99-L100` → after: `L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166) · [After (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/215.js#L352) · [Before (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/215.js#L99-L100)

```diff
-     var pI = iI(7082),
-       rI = iI(7064);
+     let TO = null;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/215.js` (Changed code · before: `L103-L138` → after: `L355-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166R355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166) · [After (L355-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/215.js#L355-L356) · [Before (L103-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/215.js#L103-L138)

```diff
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
-   42503: (II, JI, iI) => {
-     iI.d(JI, {
-       B: () => kI,
-       E: () => nI,
-       c: () => HI,
- ... (20 more removed lines; see GitHub link above)
+       TO = OO
+     }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/215.js` (Changed code · before: `L141-L430` → after: `L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166) · [After (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/215.js#L359) · [Before (L141-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/215.js#L141-L430)

```diff
-       const [JI] = (0, rI.e)(), [iI, mI] = (0, pI.useState)(!1);
-       return (0, pI.useLayoutEffect)((() => {
-         if (!II) return;
-         const JI = document.querySelector(`.${MI}`),
-           iI = document.querySelector(`.${uI}`),
-           pI = () => {
-             const pI = II.getBoundingClientRect(),
-               rI = JI ? JI.getBoundingClientRect().right : 0,
-               EI = iI ? iI.getBoundingClientRect().left : window.innerWidth,
-               gI = pI.left < rI + wI,
-               MI = pI.right > EI - wI;
-             mI(gI || MI)
-           };
-         pI();
-         const rI = new ResizeObserver(pI);
-         return rI.observe(II), JI && rI.observe(JI), iI && rI.observe(iI), () => {
- ... (274 more removed lines; see GitHub link above)
+       return null !== TO && TO(OO)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/216.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/216.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800)

#### 1. `bundles/preprod.bloxd.io/chunks/js/216.js` (Changed code · before: `L4-L12` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/216.js#L4-L6) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/216.js#L4-L12)

```diff
-   42458: (II, JI, iI) => {
-     iI.d(JI, {
-       d: () => LI,
-       f: () => HI,
-       i: () => eI,
-       l: () => hI,
-       p: () => kI,
-       s: () => qI,
-       v: () => XI
+   10241: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       AdsenseForGamesSdkAdaptor: () => HO
```
