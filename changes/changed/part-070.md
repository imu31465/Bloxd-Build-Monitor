# Changed — Bundle Modifications Report (Part 070 / 133)

- **Updated at**: `2026-12-19T01:24 JST`
- **Part**: `70 / 133` (**256** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 069](part-069.md) · [Part 071 →](part-071.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/366.js` (kq0h7.48001e13 → wnn0nb.b9159c50 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/366.js` (26 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3)

#### 24. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L1989-L2053` → after: `L279-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L279-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/366.js#L279-L293) · [Before (L1989-L2053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/366.js#L1989-L2053)

```diff
-                 sendCursor() {
-                   const OO = Date.now();
-                   if (OO - this.lastCursorSent < lO) return void(this.cursorTimeout || (this.cursorTimeout = setTimeout((() => {
-                     this.cursorTimeout = null, this.sendCursor()
-                   }), lO)));
-                   this.lastCursorSent = OO;
-                   const DO = this.view.state.selection.main;
-                   yO.gameBridge.send("sendCodeCollab", {
-                     sT: ZO.d.Cursor,
-                     AT: IO,
-                     fT: DO.anchor,
-                     NT: DO.head
-                   })
-                 }
-                 destroy() {
-                   this.destroyed = !0, YO.k.unsubscribe(this.subToken), YO.k.unsubscribe(this.runToken), this.clearPushState(), this.cursorTimeout && clearTimeout(this.cursorTimeout)
- ... (49 more removed lines; see GitHub link above)
+               ee && ee._texture && (qe && !ye && ee._texture._setUniqueId(Pe.internalTextureUniqueId), ee._texture.label = Pe.internalTextureLabel)
+             };
+             return Xe.e.Parse((() => {
+               let qe = !0;
+               if (Pe.noMipmap && (qe = !1), Pe.mirrorPlane) {
+                 const Me = ee._CreateMirror(Pe.name, Pe.renderTargetSize, Ne, qe);
+                 return Me._waitingRenderList = Pe.renderList, Me.mirrorPlane = Re.c.FromArray(Pe.mirrorPlane), Ye(Me), Me
+               }
+               if (Pe.isRenderTarget && !Pe.base64String) {
+                 let Me = null;
+                 if (Pe.isCube) {
+                   if (Ne.reflectionProbes)
+                     for (let ee = 0; ee < Ne.reflectionProbes.length; ee++) {
+                       const Me = Ne.reflectionProbes[ee];
+                       if (Me.name === Pe.name) return Me.cubeTexture
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L2055-L2062` → after: `L295-L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L295-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/366.js#L295-L332) · [Before (L2055-L2062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/366.js#L2055-L2062)

```diff
-                   })),
-                   SO = setInterval((() => {
-                     OO.dom.isConnected ? OO.dispatch({
-                       effects: mO.of(Date.now())
-                     }) : clearInterval(SO)
-                   }), cO);
-                 return () => {
-                   YO.k.unsubscribe(TO), clearInterval(SO)
+                 } else Me = ee._CreateRenderTargetTexture(Pe.name, Pe.renderTargetSize, Ne, qe, Pe._creationFlags ?? 0), Me._waitingRenderList = Pe.renderList;
+                 return Ye(Me), Me
+               }
+               if (Pe.isVideo) {
+                 const ye = ee._CreateVideoTexture(Me + (Pe.url || Pe.name), Me + (Pe.src || Pe.url), Ne, qe, Pe.invertY, Pe.samplingMode, Pe.settings || {});
+                 return Ye(ye), ye
+               } {
+                 let te;
+                 if ("string" === typeof Pe.base64String && Pe.base64String && !ye) {
+                   const Me = {
+                       buffer: Pe.base64String,
+                       noMipmap: !qe,
+                       invertY: Pe.invertY,
+                       samplingMode: Pe.samplingMode,
+                       useSRGBBuffer: Pe._useSRGBBuffer ?? !1,
+                       creationFlags: Pe._creationFlags ?? 0,
+ ... (22 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L2065-L2088` → after: `L336-L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L336-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/366.js#L336-L539) · [Before (L2065-L2088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/366.js#L2065-L2088)

```diff
-             }
-           }(aO.docKey, aO.existingCursors);
-           uO.push(...OO.extensions), KD.current = OO.connect
-         } else KD.current = null;
-         return uO
-       }), [DO, QD, FO, gD, zD, WD, GO, OD, DD, gO, ID, uD, RD, jD, yD, aD]);
-       if (!QD || !vO && !OD) return (0, dM.jsx)("div", {
-         className: "CodeEditorContent",
-         children: (0, dM.jsx)(pO.c, {})
-       });
-       const qD = OD ? `plugin-${OD}-${null!==DD&&void 0!==DD?DD:"index.ts"}` : vO ? `collab-${vO.clientID}` : `local-${DO}`;
-       return (0, dM.jsx)(HO.r, {
-         value: OD ? null !== MD && void 0 !== MD ? MD : "" : MO,
-         onChange: uO,
-         extensions: lD,
-         className: "CodeEditorContent",
- ... (8 more removed lines; see GitHub link above)
+             }), Pe, Ne)
+           }
+           static CreateFromBase64String(Pe, Ne, Me, qe, ye) {
+             let Ye = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ee.TRILINEAR_SAMPLINGMODE;
+             return new ee("data:" + Ne, Me, qe, ye, Ye, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, Pe, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0 … [truncated]
+           }
+           static LoadFromDataString(Pe, Ne, Me) {
+             let qe = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+               ye = arguments.length > 4 ? arguments[4] : void 0,
+               Ye = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
+               te = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : ee.TRILINEAR_SAMPLINGMODE,
+               le = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
+               se = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
+               Qe = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
+               xe = arguments.length > 10 ? arguments[10] : void 0,
+               Re = arguments.length > 11 ? arguments[11] : void 0;
+ ... (188 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/367.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/367.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L4-L15515` → after: `L4-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L4-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/367.js#L4-L67) · [Before (L4-L15515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/367.js#L4-L15515)

```diff
-   55478: (OO, DO, MO) => {
-     MO.d(DO, {
-       d: () => WD,
-       h: () => sD,
-       j: () => pD,
-       n: () => kO,
-       r: () => fD,
-       v: () => aO,
-       y: () => gD
-     });
-     var TO = MO(55481),
-       SO = MO(55489),
-       HO = MO(55507);
-     class IO {
-       constructor(OO, DO, MO, TO) {
-         this.state = OO, this.pos = DO, this.explicit = MO, this.view = TO, this.abortListeners = [], this.abortOnDocChange = !1
- ... (15496 more removed lines; see GitHub link above)
+   46159: (ee, Pe, Ne) => {
+     Ne.r(Pe), Ne.d(Pe, {
+       RESET_AFTER_PICK_MS: () => Se,
+       WEBGPU_OFF_RESET_SKIP_VALUES: () => he,
+       chromiumMajorOf: () => Xe,
+       pageGpuClass: () => de,
+       resetStaleWebGpuOff: () => Fe,
+       scheduleWebGpuOffReset: () => je,
+       webGpuOffResetSkip: () => He
+     });
+     var Me = Ne(449),
+       qe = Ne(2308),
+       ye = Ne(957),
+       Ye = Ne(99),
+       te = Ne(846),
+       le = Ne(818),
+ ... (48 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L15559` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/367.js#L73) · [Before (L15559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/367.js#L15559)

```diff
-       return function(MO) {
+       const Ne = null === Pe || void 0 === Pe ? void 0 : Pe.find((ee => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L15561-L15562` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/367.js#L75) · [Before (L15561-L15562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/367.js#L15561-L15562)

```diff
-           state: TO,
-           dispatch: SO
+           brand: Pe
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L15564-L15883` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/367.js#L77) · [Before (L15564-L15883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/367.js#L15564-L15883)

```diff
-         if (!DO && TO.readOnly) return !1;
-         let HO = TO.field(KO, !1);
-         if (!HO) return !1;
-         let IO = HO.pop(OO, TO, DO);
-         return !!IO && (SO(IO), !0)
-       }
-     }
-     const sO = UO(0, !1),
-       AO = UO(1, !1),
-       RO = UO(0, !0),
-       jO = UO(1, !0);
-     class eO {
-       constructor(OO, DO, MO, TO, SO) {
-         this.changes = OO, this.effects = DO, this.mapped = MO, this.startSelection = TO, this.selectionsAfter = SO
-       }
-       setSelAfter(OO) {
- ... (304 more removed lines; see GitHub link above)
+         return "Chromium" === Pe
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L15885-L16090` → after: `L79-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L79-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/367.js#L79-L81) · [Before (L15885-L16090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/367.js#L15885-L16090)

```diff
-       return !MO.eq(OO.state.selection) && (OO.dispatch(JO(OO.state, MO)), !0)
-     }
- 
-     function aD(OO, DO) {
-       return kD(OO, (MO => OO.moveByChar(MO, DO)))
-     }
-     const QD = OO => aD(OO, !tO(OO)),
-       LD = OO => aD(OO, tO(OO));
- 
-     function gD(OO, DO) {
-       return kD(OO, (MO => OO.moveByGroup(MO, DO)))
-     }
- 
-     function zD(OO, DO) {
-       return kD(OO, (MO => OO.moveVertically(MO, DO)))
-     }
- ... (190 more removed lines; see GitHub link above)
+       if (void 0 !== Ne) {
+         const ee = Number.parseInt(Ne.version, 10);
+         return Number.isFinite(ee) ? ee : null
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L16092-L16116` → after: `L83-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L83-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/367.js#L83-L85) · [Before (L16092-L16116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/367.js#L16092-L16116)

```diff
-       return !!TO.length && (DO(OO.update({
-         changes: TO,
-         scrollIntoView: !0,
-         selection: IO.i.create(SO, OO.selection.mainIndex),
-         userEvent: "move.line"
-       })), !0)
-     }
- 
-     function fD(OO, DO, MO) {
-       if (OO.readOnly) return !1;
-       let TO = [];
-       for (let HO of YD(OO)) MO ? TO.push({
-         from: HO.from,
-         insert: OO.doc.slice(HO.from, HO.to) + OO.lineBreak
-       }) : TO.push({
-         from: HO.to,
- ... (9 more removed lines; see GitHub link above)
+       if (/\b(Firefox|FxiOS|Edge)\//.test(ee)) return null;
+       const Me = /\bChrome\/(\d+)/.exec(ee);
+       return null === Me ? null : Number.parseInt(Me[1], 10)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L16120-L16169` → after: `L88-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L88-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/367.js#L88-L91) · [Before (L16120-L16169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/367.js#L16120-L16169)

```diff
-     function lD(OO) {
-       return DO => {
-         let {
-           state: MO,
-           dispatch: TO
-         } = DO;
-         if (MO.readOnly) return !1;
-         let SO = MO.changeByRange((DO => {
-           let {
-             from: TO,
-             to: SO
-           } = DO, HO = MO.doc.lineAt(TO), uO = !OO && TO == SO && function(OO, DO) {
-             if (/\(\)|\[\]|\{\}/.test(OO.sliceDoc(DO - 1, DO + 1))) return {
-               from: DO,
-               to: DO
-             };
- ... (34 more removed lines; see GitHub link above)
+     function de() {
+       var ee;
+       const Pe = (0, le.n)();
+       return "windows" === (0, Ye.getOperatingSystem)() ? null === Pe ? null : (0, ye.t)(Pe) : (0, ye.p)(null !== (ee = null === Pe || void 0 === Pe ? void 0 : Pe.vendor) && void 0 !== ee ? ee : "")
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L16172-L16204` → after: `L95-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L95-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/367.js#L95-L117) · [Before (L16172-L16204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/367.js#L16172-L16204)

```diff
-     function dD(OO, DO) {
-       let MO = -1;
-       return OO.changeByRange((TO => {
-         let SO = [];
-         for (let IO = TO.from; IO <= TO.to;) {
-           let HO = OO.doc.lineAt(IO);
-           HO.number > MO && (TO.empty || TO.to > HO.from) && (DO(HO, SO, TO), MO = HO.number), IO = HO.to + 1
-         }
-         let HO = OO.changes(SO);
-         return {
-           changes: SO,
-           range: IO.i.range(HO.mapPos(TO.anchor, 1), HO.mapPos(TO.head, 1))
-         }
-       }))
-     }
-     const qD = OO => {
- ... (17 more removed lines; see GitHub link above)
+     function Fe() {
+       let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
+           override: () => null !== (0, me.M)(),
+           heldBack: () => Re.d,
+           os: Ye.getOperatingSystem,
+           chromiumMajor: () => {
+             var ee;
+             const Pe = null === (ee = navigator.userAgentData) || void 0 === ee ? void 0 : ee.brands;
+             return Xe(navigator.userAgent, Pe)
+           },
+           stored: ee => Qe.k.getItem(ee),
+           oldIntelSeen: se.q,
+           gpuClass: de,
+           androidApp: () => "mobileAndroid" === te.siteUsed,
+           gpuNames: le.n
+         },
+ ... (7 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L16206-L16847` → after: `L119-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L119-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/367.js#L119-L128) · [Before (L16206-L16847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/367.js#L16206-L16847)

```diff
-         return !DO.readOnly && (MO(DO.update(dD(DO, ((OO, MO) => {
-           let TO = /^\s*/.exec(OO.text)[0];
-           if (!TO) return;
-           let SO = (0, IO.Q)(TO, DO.tabSize),
-             HO = 0,
-             uO = (0, kO.V)(DO, Math.max(0, SO - (0, kO.M)(DO)));
-           for (; HO < TO.length && HO < uO.length && TO.charCodeAt(HO) == uO.charCodeAt(HO);) HO++;
-           MO.push({
-             from: OO.from + HO,
-             to: OO.from + TO.length,
-             insert: uO.slice(HO)
-           })
-         })), {
-           userEvent: "delete.dedent"
-         })), !0)
-       },
- ... (626 more removed lines; see GitHub link above)
+         if (!0 !== Me || "number" !== typeof Ne || !Number.isFinite(Ne) || Pe - Ne >= Ve) return null;
+         return `after:${(0,Le.g)(Pe-Ne)}`
+       }(Ne, Pe);
+       const qe = !1 === Qe.k.getItem(Me.jc) && "nostamp" === (0, Le.j)(!1, Pe);
+       if (qe) {
+         let Pe;
+         try {
+           Pe = He(ee)
+         } catch {
+           Pe = "unread"
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L16850-L16879` → after: `L134-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L134-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/367.js#L134-L138) · [Before (L16850-L16879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/367.js#L16850-L16879)

```diff
-       cancel() {
-         this.isCancelled = !0, this.callbacks.length = 0
-       }
-       reset() {
-         this.timeLeftMS = this.timeoutMS, this.isCancelled = !1, this.isTimeExhausted = !1
-       }
-       get isDone() {
-         return this.isCancelled || this.isTimeExhausted
-       }
-     }
-     class PM {
-       constructor() {
-         this.interval = null, this.latches = new Set
-       }
-       add(OO) {
-         this.latches.add(OO), this.start()
- ... (14 more removed lines; see GitHub link above)
+       const ye = {
+         at: Pe,
+         reset: qe
+       };
+       return Qe.k.setItem(Me.nc, ye), qe ? "reset" : null
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L16881-L16883` → after: `L140-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L140-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/367.js#L140-L141) · [Before (L16881-L16883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/367.js#L16881-L16883)

```diff
-     var xM = null,
-       XM = IO.d.define(),
-       pM = [];
+     const Se = 2e4;
+     let Ze = !1;
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L17114-L17222` → after: `L144-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L144-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/367.js#L144-L152) · [Before (L17114-L17222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/367.js#L17114-L17222)

```diff
-       var OO = arguments[0];
-       "string" == typeof OO && (OO = document.createElement(OO));
-       var DO = 1,
-         MO = arguments[1];
-       if (MO && "object" == typeof MO && null == MO.nodeType && !Array.isArray(MO)) {
-         for (var TO in MO)
-           if (Object.prototype.hasOwnProperty.call(MO, TO)) {
-             var HO = MO[TO];
-             "string" == typeof HO ? OO.setAttribute(TO, HO) : null != HO && (OO[TO] = HO)
-           } DO++
-       }
-       for (; DO < arguments.length; DO++) SO(OO, arguments[DO]);
-       return OO
-     }
- 
-     function SO(OO, DO) {
- ... (93 more removed lines; see GitHub link above)
+       Ze || (Ze = !0, setTimeout((() => {
+         try {
+           const ee = Fe();
+           null !== ee && (0, qe.h)({
+             id: "device.webgpu_off_reset",
+             value: ee
+           })
+         } catch (ee) {
+           console.error("The WebGPU setting's off reset failed", ee)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L17224-L17227` → after: `L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/367.js#L154) · [Before (L17224-L17227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/367.js#L17224-L17227)

```diff
-       }
-       setNonce(OO) {
-         this.styleTag && this.styleTag.getAttribute("nonce") != OO && this.styleTag.setAttribute("nonce", OO)
-       }
+       }), Se))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/368.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/368.js` (79 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L4-L28` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L4-L6) · [Before (L4-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L4-L28)

```diff
-   55481: (OO, DO, MO) => {
-     MO.d(DO, {
-       d: () => pD,
-       e: () => YO,
-       ChangeSet: () => WO,
-       g: () => yD,
-       i: () => cO,
-       k: () => fD,
-       l: () => mO,
-       m: () => iO,
-       n: () => SD,
-       u: () => cD,
-       r: () => JD,
-       v: () => lD,
-       y: () => ZD,
-       A: () => GO,
- ... (9 more removed lines; see GitHub link above)
+   55050: (ee, Pe, Ne) => {
+     Ne.r(Pe), Ne.d(Pe, {
+       default: () => MM
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L30-L40` → after: `L8-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L8-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L8-L59) · [Before (L30-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L30-L40)

```diff
-     let TO = [],
-       SO = [];
- 
-     function HO(OO) {
-       if (OO < 768) return !1;
-       for (let DO = 0, MO = TO.length;;) {
-         let HO = DO + MO >> 1;
-         if (OO < TO[HO]) MO = HO;
-         else {
-           if (!(OO >= SO[HO])) return !0;
-           DO = HO + 1
+     var Me = Ne(55056),
+       qe = Ne(55097),
+       ye = Ne(55105),
+       Ye = Ne(64),
+       te = Ne(80),
+       le = Ne(55123),
+       se = Ne(55130),
+       Qe = Ne(7814),
+       xe = Ne(55132),
+       Re = Ne(2610),
+       Le = Ne(55137),
+       me = Ne(55151),
+       he = Ne.n(me),
+       ue = Ne(55107),
+       He = Ne(55115),
+       Xe = Ne(1982),
+ ... (36 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L42` → after: `L61-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L61-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L61-L70) · [Before (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L42)

```diff
-         if (DO == MO) return !1
+         return ee
+       }
+       eq(ee) {
+         return this.colour === ee.colour && this.playerName === ee.playerName && this.showName === ee.showName
+       }
+       get estimatedHeight() {
+         return -1
+       }
+       ignoreEvent() {
+         return !0
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L47-L52` → after: `L176-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L176-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L176-L211) · [Before (L47-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L47-L52)

```diff
-       return OO >= 127462 && OO <= 127487
-     }(() => {
-       let OO = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7, … [truncated]
-       for (let DO = 0, MO = 0; DO < OO.length; DO++)(DO % 2 ? SO : TO).push(MO += OO[DO])
-     })();
-     const uO = 8205;
+       return ee.field(ae)
+     }
+     const PP = We.L.define(),
+       NP = ["CodeLineFlash", "CodeLineFlashAgain"].map((ee => ke.c.line({
+         class: "CodeLineFlash",
+         attributes: {
+           style: `animation: ${ee} 1500ms ease-out`
+         }
+       }))),
+       MP = [We.M.define({
+         create: () => ke.c.none,
+         update(ee, Pe) {
+           let Ne = ee.map(Pe.changes);
+           for (const Me of Pe.effects)
+             if (Me.is(PP)) {
+               const ee = NP[Ne.iter().value === NP[0] ? 1 : 0];
+ ... (20 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L55` → after: `L214-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L214-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L214-L285) · [Before (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L55)

```diff
-       return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? aO : QO)(OO, DO, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
+       const Ne = (0, Ye.useRef)(null);
+       (0, Ye.useEffect)((() => {
+         var ee;
+         (null === (ee = Ne.current) || void 0 === ee ? void 0 : ee.path) !== Pe && (Ne.current = null)
+       }), [Pe]);
+       const Me = ee => {
+         var Me;
+         const qe = Ne.current;
+         if (null === ee || void 0 === ee || !ee.dom.isConnected || !qe || qe.path !== Pe) return;
+         Ne.current = null;
+         const {
+           Ax: Ye
+         } = qe;
+         if (Ye && null !== Ye.text && performance.now() - Ye.at < qP) {
+           const Pe = function(ee, Pe) {
+             if (ee === Pe) return null;
+ ... (56 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L58-L74` → after: `L290-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L290-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L290-L352) · [Before (L58-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L58-L74)

```diff
-     function aO(OO, DO, MO) {
-       if (DO == OO.length) return DO;
-       DO && gO(OO.charCodeAt(DO)) && zO(OO.charCodeAt(DO - 1)) && DO--;
-       let TO = LO(OO, DO);
-       for (DO += EO(TO); DO < OO.length;) {
-         let SO = LO(OO, DO);
-         if (TO == uO || SO == uO || MO && HO(SO)) DO += EO(SO), TO = SO;
-         else {
-           if (!IO(SO)) break;
-           {
-             let MO = 0,
-               TO = DO - 2;
-             for (; TO >= 0 && IO(LO(OO, TO));) MO++, TO -= 2;
-             if (MO % 2 == 0) break;
-             DO += 2
-           }
- ... (1 more removed lines; see GitHub link above)
+     function lP(ee, Pe) {
+       const {
+         t: Ne
+       } = (0, tP.D)();
+       (0, Ze.i)("CodeEditorInsertText", (Me => {
+         let {
+           text: qe,
+           focus: ye
+         } = Me;
+         const Ye = ee.current,
+           te = null !== Ye && void 0 !== Ye && Ye.dom.isConnected ? function(ee, Pe) {
+             if (!eP(ee)) return null;
+             const {
+               from: Ne,
+               to: Me
+             } = ee.selection.main, qe = Ne + Pe.length;
+ ... (47 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L76` → after: `L354-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L354-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L354-L356) · [Before (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L76)

```diff
-       return DO
+       if ("FunctionDeclaration" === ee.name || "VariableDeclaration" === ee.name) return ee.getChildren("VariableDefinition");
+       const qe = "ExpressionStatement" === ee.name ? null === (Ne = ee.getChild("AssignmentExpression")) || void 0 === Ne ? void 0 : Ne.firstChild : null;
+       return "VariableName" === (null === qe || void 0 === qe ? void 0 : qe.name) ? [qe] : "MemberExpression" === (null === qe || void 0 === qe ? void 0 : qe.name) && "globalThis." === Pe(qe.from, qe.from + 11) && qe.lastChild ? [qe.lastChild] : []
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L79-L83` → after: `L361-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L361-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L361-L376) · [Before (L79-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L79-L83)

```diff
-     function QO(OO, DO, MO) {
-       for (; DO > 0;) {
-         let TO = aO(OO, DO - 2, MO);
-         if (TO < DO) return TO;
-         DO--
+     function LP(ee) {
+       return ee >= 10 ? 5 * Math.round(ee / 5) : Math.max(1, Math.round(ee))
+     }
+ 
+     function mP(ee) {
+       return ee < 10 ? Math.round(10 * ee) / 10 : ee < 1e3 ? Math.round(ee) : 100 * Math.round(ee / 100)
+     }
+ 
+     function hP(ee) {
+       const Pe = Math.floor(ee / 1e3);
+       return Pe < 60 ? {
+         unit: "s",
+         count: Pe
+       } : {
+         unit: "min",
+         count: Math.floor(Pe / 60)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L89-L92` → after: `L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L383) · [Before (L89-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L89-L92)

```diff
-       let MO = OO.charCodeAt(DO);
-       if (!zO(MO) || DO + 1 == OO.length) return MO;
-       let TO = OO.charCodeAt(DO + 1);
-       return gO(TO) ? TO - 56320 + (MO - 55296 << 10) + 65536 : MO
+       return (0, tP.z)(HP.h.get().getCurrentLanguageCode(), ee, Pe)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L95-L96` → after: `L386-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L386-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L386-L440) · [Before (L95-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L95-L96)

```diff
-     function gO(OO) {
-       return OO >= 56320 && OO < 57344
+     function dP() {
+       return HP.h.get().getCurrentLanguageCode() === HP.d.ENGLISH ? uP.p : new Map
+     }
+ 
+     function VP(ee, Pe) {
+       let {
+         agoMs: Ne
+       } = ee;
+       if (null === Ne || Ne < 1e3) return Pe("codeEditorWhatRan:justNow");
+       const {
+         unit: Me,
+         count: qe
+       } = hP(Ne);
+       return Pe("s" === Me ? "codeEditorWhatRan:secondsAgo" : "codeEditorWhatRan:minutesAgo", {
+         count: String(qe)
+       })
+ ... (39 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L100` → after: `L461-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L461-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L461-L474) · [Before (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L100)

```diff
-       return OO >= 55296 && OO < 56320
+       var Pe;
+       return JSON.stringify(null !== (Pe = null === ee || void 0 === ee ? void 0 : ee.map((ee => {
+         let {
+           callback: Pe,
+           state: Ne,
+           runs: Me,
+           errors: qe,
+           ms: ye,
+           fresh: Ye,
+           perSecond: te,
+           agoMs: le
+         } = ee;
+         return [Pe, Ne, Me, qe, mP(ye), Ye, LP(te), null === le ? null : hP(le)]
+       }))) && void 0 !== Pe ? Pe : null)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L104` → after: `L478-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L478-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L478-L517) · [Before (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L104)

```diff
-       return OO < 65536 ? 1 : 2
+       var Pe;
+       let {
+         source: Ne,
+         now: Me
+       } = ee;
+       const {
+         activity: qe,
+         runs: ye
+       } = Ne.getState();
+       return null === qe || "notStarted" === (null === (Pe = (0, sP.k)(ye)) || void 0 === Pe ? void 0 : Pe.verdict) ? null : function(ee, Pe) {
+         const Ne = Math.max(1, ee.windowMs / 1e3);
+         return ee.callbacks.filter((ee => {
+           let {
+             callback: Pe
+           } = ee;
+           return Pe !== xP.f
+ ... (24 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L106-L138` → after: `L519-L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L519-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L519-L527) · [Before (L106-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L106-L138)

```diff
-     class PO {
-       lineAt(OO) {
-         if (OO < 0 || OO > this.length) throw new RangeError(`Invalid position ${OO} in document of length ${this.length}`);
-         return this.lineInner(OO, !1, 1, 0)
-       }
-       line(OO) {
-         if (OO < 1 || OO > this.lines) throw new RangeError(`Invalid line number ${OO} in ${this.lines}-line document`);
-         return this.lineInner(OO, !0, 1, 0)
-       }
-       replace(OO, DO, MO) {
-         [OO, DO] = sO(this, OO, DO);
-         let TO = [];
-         return this.decompose(0, OO, TO, 2), MO.length && MO.decompose(0, MO.length, TO, 3), this.decompose(DO, this.length, TO, 1), XO.from(TO, this.length - (DO - OO) + MO.length)
-       }
-       append(OO) {
-         return this.replace(this.length, this.length, OO)
- ... (17 more removed lines; see GitHub link above)
+ 
+     function vP(ee) {
+       return ke.n.fromClass(class {
+         constructor(Pe) {
+           this.view = Pe, this.shown = void 0, this.clearedAt = null, this.unsubscribe = void 0, this.clock = void 0, this.shown = DP(Pe.state.field(kP)), this.unsubscribe = ee.source.subscribe((() => {
+             this.refresh()
+           })), this.clock = window.setInterval((() => {
+             this.refresh()
+           }), KP)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L140-L154` → after: `L529-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L529-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L529-L536) · [Before (L140-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L140-L154)

```diff
-       }
-       iter() {
-         return new CO(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1)
-       }
-       iterRange(OO) {
-         let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
-         return new ZO(this, OO, DO)
-       }
-       iterLines(OO, DO) {
-         let MO;
-         if (null == OO) MO = this.iter();
-         else {
-           null == DO && (DO = this.lines + 1);
-           let TO = this.line(OO).from;
-           MO = this.iterRange(TO, Math.max(TO, DO == this.lines + 1 ? this.length : DO <= 1 ? 0 : this.line(DO - 1).to))
+         refresh() {
+           let Pe = JP(ee);
+           const Ne = this.view.state.field(kP);
+           null === Pe && null !== Ne ? (this.clearedAt ??= ee.now(), ee.now() - this.clearedAt < zP && (Pe = Ne)) : this.clearedAt = null;
+           const Me = DP(Pe);
+           Me !== this.shown && (this.shown = Me, this.view.dispatch({
+             effects: WP.of(Pe)
+           }))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L156-L159` → after: `L538-L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L538-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L538-L545) · [Before (L156-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L156-L159)

```diff
-         return new KO(MO)
-       }
-       toString() {
-         return this.sliceString(0)
+         destroy() {
+           this.unsubscribe(), window.clearInterval(this.clock)
+         }
+       })
+     }
+     class pP extends ke.q {
+       constructor(ee, Pe) {
+         super(), this.text = ee, this.className = Pe
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L161-L163` → after: `L547-L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L547-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L547-L548) · [Before (L161-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L161-L163)

```diff
-       toJSON() {
-         let OO = [];
-         return this.flatten(OO), OO
+       eq(ee) {
+         return ee.text === this.text && ee.className === this.className
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L165-L168` → after: `L550-L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L550-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L550-L552) · [Before (L165-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L165-L168)

```diff
-       constructor() {}
-       static of (OO) {
-         if (0 == OO.length) throw new RangeError("A document must have at least one line");
-         return 1 != OO.length || OO[0] ? OO.length <= 32 ? new xO(OO) : XO.from(xO.split(OO, [])) : PO.empty
+       toDOM() {
+         const ee = document.createElement("span");
+         return ee.className = this.className, ee.textContent = this.text, ee
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L171-L178` → after: `L555-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L555-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L555-L557) · [Before (L171-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L171-L178)

```diff
-     class xO extends PO {
-       constructor(OO) {
-         let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(OO) {
-           let DO = -1;
-           for (let MO of OO) DO += MO.length + 1;
-           return DO
-         }(OO);
-         super(), this.text = OO, this.length = DO
+     class AP extends ke.q {
+       constructor(ee, Pe) {
+         super(), this.title = ee, this.text = Pe
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L180-L181` → after: `L559-L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L559-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L559-L560) · [Before (L180-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L180-L181)

```diff
-       get lines() {
-         return this.text.length
+       eq(ee) {
+         return ee.title === this.title && ee.text === this.text
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L183-L184` → after: `L562-L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L562-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L562-L566) · [Before (L183-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L183-L184)

```diff
-       get children() {
-         return null
+       toDOM() {
+         const ee = document.createElement("div");
+         ee.className = "WhatRanWaitingBox";
+         const Pe = document.createElement("strong");
+         return Pe.textContent = this.title, ee.append(Pe, ` ${this.text}`), ee
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L186-L191` → after: `L568-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L568-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L568-L593) · [Before (L186-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L186-L191)

```diff
-       lineInner(OO, DO, MO, TO) {
-         for (let SO = 0;; SO++) {
-           let HO = this.text[SO],
-             IO = TO + HO.length;
-           if ((DO ? MO : IO) >= OO) return new UO(TO, IO, MO, HO);
-           TO = IO + 1, MO++
+     }
+ 
+     function nP(ee) {
+       let {
+         state: Pe,
+         fresh: Ne,
+         errors: Me
+       } = ee;
+       return `WhatRan-${Pe}${Ne?" WhatRanFresh":""}${Me>0?" WhatRanErrors":""}`
+     }
+ 
+     function UP(ee, Pe) {
+       let {
+         translate: Ne,
+         plainWords: Me
+       } = Pe;
+ ... (10 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L193-L221` → after: `L595-L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L595-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L595-L627) · [Before (L193-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L193-L221)

```diff
-       }
-       decompose(OO, DO, MO, TO) {
-         let SO = OO <= 0 && DO >= this.length ? this : new xO(wO(this.text, OO, DO), Math.min(DO, this.length) - Math.max(0, OO));
-         if (1 & TO) {
-           let OO = MO.pop(),
-             DO = pO(SO.text, OO.text.slice(), 0, SO.length);
-           if (DO.length <= 32) MO.push(new xO(DO, OO.length + SO.length));
-           else {
-             let OO = DO.length >> 1;
-             MO.push(new xO(DO.slice(0, OO)), new xO(DO.slice(OO)))
-           }
-         } else MO.push(SO)
-       }
-       replace(OO, DO, MO) {
-         if (!(MO instanceof xO)) return super.replace(OO, DO, MO);
-         [OO, DO] = sO(this, OO, DO);
- ... (13 more removed lines; see GitHub link above)
+         of
+         function(ee, Pe, Ne) {
+           const Me = new Map;
+           for (let qe = ee.topNode.firstChild; null !== qe; qe = qe.nextSibling)
+             for (const ee of QP(qe, Pe)) {
+               const ye = Pe(ee.from, ee.to);
+               Ne.has(ye) && (Me.delete(ye), Me.set(ye, {
+                 callback: ye,
+                 from: qe.from,
+                 to: qe.to
+               }))
+             }
+           return [...Me.values()]
+         }((0, Ee.nb)(ee), Ye, new Set(ye.keys()))) {
+         const Pe = ye.get(se),
+           Me = nP(Pe),
+ ... (17 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L238-L258` → after: `L632-L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L632-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L632-L717) · [Before (L238-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L238-L258)

```diff
-     class XO extends PO {
-       constructor(OO, DO) {
-         super(), this.children = OO, this.length = DO, this.lines = 0;
-         for (let MO of OO) this.lines += MO.lines
-       }
-       lineInner(OO, DO, MO, TO) {
-         for (let SO = 0;; SO++) {
-           let HO = this.children[SO],
-             IO = TO + HO.length,
-             uO = MO + HO.lines - 1;
-           if ((DO ? uO : IO) >= OO) return HO.lineInner(OO, DO, MO, TO);
-           TO = IO + 1, MO = uO + 1
-         }
-       }
-       decompose(OO, DO, MO, TO) {
-         for (let SO = 0, HO = 0; HO <= DO && SO < this.children.length; SO++) {
- ... (5 more removed lines; see GitHub link above)
+ 
+     function wP(ee) {
+       return We.M.define({
+         create: Pe => UP(Pe, ee),
+         update: (Pe, Ne) => Ne.state.field(kP) !== Ne.startState.field(kP, !1) || Ne.docChanged || (0, Ee.nb)(Ne.state) !== (0, Ee.nb)(Ne.startState) ? UP(Ne.state, ee) : Pe,
+         provide: ee => ke.i.IP.from(ee)
+       })
+     }
+     var EP = Ne(55095);
+     const TP = "#e45649",
+       oP = "#383a42",
+       gP = "#696c77",
+       GP = "#986801",
+       rP = "#e5e5e6",
+       BP = "#fafafa",
+       CP = "#eaeaeb",
+ ... (70 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L262-L273` → after: `L720-L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L720-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L720-L823) · [Before (L262-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L262-L273)

```diff
-       }
-       replace(OO, DO, MO) {
-         if ([OO, DO] = sO(this, OO, DO), MO.lines < this.lines)
-           for (let TO = 0, SO = 0; TO < this.children.length; TO++) {
-             let HO = this.children[TO],
-               IO = SO + HO.length;
-             if (OO >= SO && DO <= IO) {
-               let uO = HO.replace(OO - SO, DO - SO, MO),
-                 kO = this.lines - HO.lines + uO.lines;
-               if (uO.lines < kO >> 4 && uO.lines > kO >> 6) {
-                 let SO = this.children.slice();
-                 return SO[TO] = uO, new XO(SO, this.length - (DO - OO) + MO.length)
+       }, {
+         dark: !1
+       }),
+       iP = Ee.c.define([{
+         tag: EP.l.keyword,
+         color: "#a626a4"
+       }, {
+         tag: [EP.l.name, EP.l.deleted, EP.l.character, EP.l.propertyName, EP.l.macroName],
+         color: TP
+       }, {
+         tag: [EP.l.function(EP.l.variableName), EP.l.labelName],
+         color: "#4078f2"
+       }, {
+         tag: [EP.l.color, EP.l.constant(EP.l.name), EP.l.standard(EP.l.name)],
+         color: GP
+       }, {
+ ... (88 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L275` → after: `L825-L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L825-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L825-L848) · [Before (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L275)

```diff
-               return super.replace(SO, IO, uO)
+               of PN) {
+               if (!Ne && "explain" !== qe) continue;
+               const Ye = document.createElement("button");
+               Ye.type = "button", Ye.textContent = ye, "change" !== qe && (Ye.title = aP.e, Ye.dataset.asksAi = "true"), Ye.addEventListener("mousedown", (ee => {
+                 ee.preventDefault()
+               })), Ye.addEventListener("click", (() => {
+                 const Ne = ee.state.selection.main;
+                 if (Ne.empty) return;
+                 const Me = {
+                   action: qe,
+                   path: Pe,
+                   fromLine: ee.state.doc.lineAt(Ne.from).number,
+                   toLine: ee.state.doc.lineAt(Ne.to > Ne.from && ee.state.doc.lineAt(Ne.to).from === Ne.to ? Ne.to - 1 : Ne.to).number,
+                   text: ee.state.sliceDoc(Ne.from, Ne.to)
+                 };
+                 ve.l.Dx("WorldCodeAiSelection", Me), ee.dispatch({
+ ... (8 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L317-L323` → after: `L852-L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L852-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L852-L860) · [Before (L317-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L317-L323)

```diff
-         let TO = Math.max(32, MO >> 5),
-           SO = TO << 1,
-           HO = TO >> 1,
-           IO = [],
-           uO = 0,
-           kO = -1,
-           aO = [];
+       }(Ne, ee, Pe)))]
+     }
+     var MN = Ne(42265);
+     const qN = /(?:api|console)\s*\.\s*log\s*\(\s*/y,
+       yN = {
+         n: "\n",
+         t: "\t",
+         r: "\r"
+       };
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L325-L330` → after: `L862-L879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L862-L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L862-L879) · [Before (L325-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L325-L330)

```diff
-         function QO(OO) {
-           let DO;
-           if (OO.lines > SO && OO instanceof XO)
-             for (let MO of OO.children) QO(MO);
-           else OO.lines > HO && (uO > HO || !uO) ? (LO(), IO.push(OO)) : OO instanceof xO && uO && (DO = aO[aO.length - 1]) instanceof xO && OO.lines + DO.lines <= 32 ? (uO += OO.lines, kO += OO.length + 1, aO[aO.length - 1] = new xO(DO.text.concat(OO.text), DO.length + 1 + OO.le … [truncated]
-         }
+     function YN(ee, Pe) {
+       const Ne = ee[Pe];
+       let Me = "",
+         qe = !1,
+         ye = Pe + 1;
+       for (; ye < ee.length && ee[ye] !== Ne && ("`" === Ne || "\n" !== ee[ye]);)
+         if ("\\" !== ee[ye]) "`" === Ne && "$" === ee[ye] && "{" === ee[ye + 1] && (qe = !0), qe || (Me += ee[ye]), ye++;
+         else {
+           var Ye;
+           const Pe = null !== (Ye = ee[ye + 1]) && void 0 !== Ye ? Ye : "";
+           var te;
+           qe || (Me += null !== (te = yN[Pe]) && void 0 !== te ? te : Pe), ye += 2
+         } return {
+         end: ye + 1,
+         text: Me,
+         dynamic: qe
+ ... (2 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L332-L333` → after: `L881-L918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L881-L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L881-L918) · [Before (L332-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L332-L333)

```diff
-         function LO() {
-           0 != uO && (IO.push(1 == aO.length ? aO[0] : XO.from(aO, kO)), kO = -1, uO = aO.length = 0)
+     function tN(ee) {
+       const Pe = [],
+         Ne = new Map,
+         Me = [];
+       let qe = 1,
+         ye = 0;
+       for (; ye < ee.length;) {
+         const te = ee[ye];
+         if ("\n" === te) qe++, ye++;
+         else if ("/" === te && "/" === ee[ye + 1]) ye = ee.indexOf("\n", ye), ye = -1 === ye ? ee.length : ye;
+         else if ("/" === te && "*" === ee[ye + 1]) {
+           const Pe = ee.indexOf("*/", ye + 2),
+             Ne = -1 === Pe ? ee.length : Pe + 2;
+           qe += ee.slice(ye, Ne).split("\n").length - 1, ye = Ne
+         } else if ("'" === te || '"' === te || "`" === te) {
+           const {
+ ... (22 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L335-L336` → after: `L920-L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L920-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L920-L924) · [Before (L335-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L335-L336)

```diff
-         for (let gO of OO) QO(gO);
-         return LO(), 1 == IO.length ? IO[0] : new XO(IO, DO)
+       }
+       return {
+         code: ee,
+         logCalls: Pe,
+         closingBrace: Ne
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L341-L346` → after: `L929-L939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L929-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L929-L939) · [Before (L341-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L341-L346)

```diff
-       let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-         TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
-       for (let SO = 0, HO = 0, IO = !0; HO < OO.length && SO <= TO; HO++) {
-         let uO = OO[HO],
-           kO = SO + uO.length;
-         kO >= MO && (kO > TO && (uO = uO.slice(0, TO - SO)), SO < MO && (uO = uO.slice(MO - SO)), IO ? (DO[DO.length - 1] += uO, IO = !1) : DO.push(uO)), SO = kO + 1
+       const Ne = new RegExp(`^[ \\t]*(?:export[ \\t]+)?(?:(?:const|let|var|function)[ \\t]+|globalThis[ \\t]*\\.[ \\t]*)?${Me=Pe,Me.replace(/[$.*+?^()[\]{}|\\]/g,"\\$&")}[ \\t]*(?:=(?!=)|\\()`, "gm");
+       var Me;
+       const qe = [...ee.matchAll(Ne)];
+       if (1 !== qe.length) return;
+       const {
+         index: ye
+       } = qe[0];
+       return {
+         line: ee.slice(0, ye).split("\n").length,
+         index: ye,
+         end: ye + qe[0][0].length
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L351-L352` → after: `L943-L945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L943-L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L943-L945) · [Before (L351-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L351-L352)

```diff
-     function wO(OO, DO, MO) {
-       return pO(OO, [""], DO, MO)
+     function sN(ee, Pe) {
+       var Ne;
+       return null === (Ne = lN(ee, Pe)) || void 0 === Ne ? void 0 : Ne.line
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L354-L380` → after: `L947-L956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L947-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L947-L956) · [Before (L354-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L354-L380)

```diff
-     PO.empty = new xO([""], 0);
-     class CO {
-       constructor(OO) {
-         let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         this.dir = DO, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [OO], this.offsets = [DO > 0 ? 1 : (OO instanceof xO ? OO.text.length : OO.children.length) << 1]
-       }
-       nextInner(OO, DO) {
-         for (this.done = this.lineBreak = !1;;) {
-           let MO = this.nodes.length - 1,
-             TO = this.nodes[MO],
-             SO = this.offsets[MO],
-             HO = SO >> 1,
-             IO = TO instanceof xO ? TO.text.length : TO.children.length;
-           if (HO == (DO > 0 ? IO : 0)) {
-             if (0 == MO) return this.done = !0, this.value = "", this;
-             DO > 0 && this.offsets[MO - 1]++, this.nodes.pop(), this.offsets.pop()
- ... (11 more removed lines; see GitHub link above)
+ 
+     function QN(ee, Pe) {
+       const Ne = lN(ee.code, Pe);
+       if (!Ne) return;
+       const Me = ee.code.indexOf("\n", ee.code.indexOf("\n", Ne.end) + 1),
+         qe = -1 === Me ? ee.code.length : Me;
+       for (const [ye, Ye] of ee.closingBrace)
+         if (ye >= Ne.end && ye < qe) return {
+           from: ye,
+           to: Ye
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L388-L408` → after: `L959-L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L959-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L959-L973) · [Before (L388-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L388-L408)

```diff
-     class ZO {
-       constructor(OO, DO, MO) {
-         this.value = "", this.done = !1, this.cursor = new CO(OO, DO > MO ? -1 : 1), this.pos = DO > MO ? OO.length : 0, this.from = Math.min(DO, MO), this.to = Math.max(DO, MO)
-       }
-       nextInner(OO, DO) {
-         if (DO < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
-         OO += Math.max(0, DO < 0 ? this.pos - this.to : this.from - this.pos);
-         let MO = DO < 0 ? this.pos - this.from : this.to - this.pos;
-         OO > MO && (OO = MO), MO -= OO;
-         let {
-           value: TO
-         } = this.cursor.next(OO);
-         return this.pos += (TO.length + OO) * DO, this.value = TO.length <= MO ? TO : DO < 0 ? TO.slice(TO.length - MO) : TO.slice(0, MO), this.done = !this.value, this
-       }
-       next() {
-         let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
- ... (5 more removed lines; see GitHub link above)
+ 
+     function xN(ee, Pe, Ne, Me) {
+       const qe = new Map;
+       for (const Ye of new Set([...Me, Ne])) {
+         const Pe = QN(ee, Ye);
+         Pe && qe.set(Ye, Pe)
+       }
+       if (Ne !== xP.f && !qe.has(Ne)) return;
+       const ye = ee.logCalls.filter((ee => {
+         if (null !== ee.literal && !Pe.startsWith(`"${ee.literal}`)) return !1;
+         for (const [Pe, Me] of qe)
+           if (Pe !== Ne && ee.pos > Me.from && ee.pos < Me.to) return !1;
+         return !0
+       }));
+       return 1 === ye.length ? ye[0].line : void 0
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L410-L425` → after: `L975-L979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L975-L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L975-L979) · [Before (L410-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L410-L425)

```diff
-     class KO {
-       constructor(OO) {
-         this.inner = OO, this.afterBreak = !0, this.value = "", this.done = !1
-       }
-       next() {
-         let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           {
-             done: DO,
-             lineBreak: MO,
-             value: TO
-           } = this.inner.next(OO);
-         return DO && this.afterBreak ? (this.value = "", this.afterBreak = !1) : DO ? (this.done = !0, this.value = "") : MO ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = TO, this.afterBreak = !1), this
-       }
-       get lineBreak() {
-         return !1
-       }
+ 
+     function RN(ee) {
+       var Pe;
+       const Ne = ee.runs.at(-1);
+       return "pending" === (null === Ne || void 0 === Ne ? void 0 : Ne.verdict) ? null : null !== (Pe = null === Ne || void 0 === Ne ? void 0 : Ne.id) && void 0 !== Pe ? Pe : 0
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L427-L438` → after: `L981-L983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L981-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L981-L983) · [Before (L427-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L427-L438)

```diff
-     "undefined" != typeof Symbol && (PO.prototype[Symbol.iterator] = function() {
-       return this.iter()
-     }, CO.prototype[Symbol.iterator] = ZO.prototype[Symbol.iterator] = KO.prototype[Symbol.iterator] = function() {
-       return this
-     });
-     class UO {
-       constructor(OO, DO, MO, TO) {
-         this.from = OO, this.to = DO, this.number = MO, this.text = TO
-       }
-       get length() {
-         return this.to - this.from
-       }
+ 
+     function LN(ee, Pe) {
+       return "notStarted" === ee.kind || "notStarted" !== (null === Pe || void 0 === Pe ? void 0 : Pe.verdict) && ("error" === ee.kind || "log" === ee.kind)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L442` → after: `L987-L1001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L987-L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L987-L1001) · [Before (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L442)

```diff
-       return [DO = Math.max(0, Math.min(OO.length, DO)), Math.max(DO, Math.min(OO.length, MO))]
+       const Me = (0, xP.m)(ee.kind);
+       return {
+         line: Pe,
+         kind: Me ? "error" : "log",
+         anchor: Ne,
+         ...void 0 !== ee.callback ? {
+           callback: ee.callback
+         } : {},
+         text: Me ? (0, MN.c)(ee.text).text : ee.text,
+         raw: ee.text,
+         count: ee.count,
+         lastAt: ee.lastAt,
+         emptyValue: Me && /\b(?:undefined|null)\b/.test(ee.text),
+         entryIds: [ee.id]
+       }
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L445-L446` → after: `L1004-L1005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R1004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L1004-L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L1004-L1005) · [Before (L445-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L445-L446)

```diff
-     function AO(OO, DO) {
-       return kO(OO, DO, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
+     function hN(ee) {
+       return ("error" === ee.kind ? 2 : 0) + ("line" === ee.anchor ? 1 : 0)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L449-L451` → after: `L1008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R1008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L1008) · [Before (L449-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L449-L451)

```diff
-     function RO(OO, DO) {
-       let MO = OO.charCodeAt(DO);
-       if (!((TO = MO) >= 55296 && TO < 56320) || DO + 1 == OO.length) return MO;
+     function uN(ee, Pe, Ne, Me) {
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L453-L456` → after: `L1010-L1046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R1010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L1010-L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L1010-L1046) · [Before (L453-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L453-L456)

```diff
-       let SO = OO.charCodeAt(DO + 1);
-       return function(OO) {
-         return OO >= 56320 && OO < 57344
-       }(SO) ? SO - 56320 + (MO - 55296 << 10) + 65536 : MO
+       const ye = ee.runs.at(-1),
+         Ye = null !== (qe = null === ye || void 0 === ye ? void 0 : ye.callbacks) && void 0 !== qe ? qe : [],
+         te = new Map,
+         le = ee => {
+           const Pe = te.get(ee.line);
+           te.set(ee.line, Pe ? function(ee, Pe) {
+             const [Ne, Me] = hN(Pe) > hN(ee) || hN(Pe) === hN(ee) && Pe.lastAt >= ee.lastAt ? [Pe, ee] : [ee, Pe];
+             return {
+               ...Ne,
+               count: Ne.kind === Me.kind ? Ne.count + Me.count : Ne.count,
+               lastAt: Math.max(Ne.lastAt, Me.lastAt),
+               entryIds: [...Ne.entryIds, ...Me.entryIds]
+             }
+           }(Pe, ee) : ee)
+         };
+       let se;
+ ... (21 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L459-L460` → after: `L1049-L1050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R1049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L1049-L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L1049-L1050) · [Before (L459-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L459-L460)

```diff
-     function jO(OO) {
-       return OO <= 65535 ? String.fromCharCode(OO) : (OO -= 65536, String.fromCharCode(55296 + (OO >> 10), 56320 + (1023 & OO)))
+     function HN(ee, Pe) {
+       return (0, tP.z)(HP.h.get().getCurrentLanguageCode(), `codeEditorConsoleNotes:${ee}`, Pe)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L463-L464` → after: `L1053-L1055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R1053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L1053-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L1053-L1055) · [Before (L463-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L463-L464)

```diff
-     function eO(OO) {
-       return OO < 65536 ? 1 : 2
+     function XN(ee, Pe, Ne) {
+       const Me = document.createElement(ee);
+       return Me.className = Pe, Ne.appendChild(Me), Me
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L472` → after: `L1059-L1121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R1059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L1059-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L1059-L1121) · [Before (L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L472)

```diff
-         this.sections = OO
+         this.dom = document.createElement("div"), this.title = void 0, this.value = void 0, this.count = void 0, this.where = void 0, this.stale = void 0, this.raw = void 0, this.rawText = void 0, this.dom.className = "cm-codeNotePopover", this.dom.setAttribute("role", "dialog");
+         const Pe = XN("div", "cm-codeNotePopoverHeader", this.dom);
+         this.title = XN("strong", "cm-codeNotePopoverTitle", Pe);
+         const Ne = XN("button", "cm-codeNotePopoverClose", Pe);
+         Ne.type = "button", Ne.textContent = "\xd7", Ne.setAttribute("aria-label", HN("close")), Ne.addEventListener("mousedown", (ee => {
+           ee.preventDefault()
+         })), Ne.addEventListener("click", ee), this.value = XN("pre", "cm-codeNotePopoverValue", this.dom), this.count = XN("div", "cm-codeNotePopoverCount", this.dom), this.where = XN("div", "cm-codeNotePopoverWhere", this.dom), this.stale = XN("div", "cm-codeNotePopoverStale",  … [truncated]
+       }
+       show(ee) {
+         var Pe;
+         const Ne = "error" === ee.kind;
+         this.dom.classList.toggle("cm-codeNotePopoverError", Ne), this.title.textContent = Ne ? ee.text : HN("logTitle"), this.value.hidden = Ne, this.value.textContent = Ne ? "" : ee.text, this.count.hidden = ee.count < 2, this.count.textContent = HN(Ne ? "happened" : "printed", … [truncated]
+           count: String(ee.count)
+         }), this.where.textContent = HN(function(ee) {
+           return "log" === ee.kind ? "whereLog" : "callback" === ee.anchor ? "whereCallback" : ee.emptyValue ? "whereEmpty" : "whereLine"
+         }(ee), {
+ ... (47 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L474-L564` → after: `L1123-L1143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R1123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L1123-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L1123-L1143) · [Before (L474-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L474-L564)

```diff
-       get length() {
-         let OO = 0;
-         for (let DO = 0; DO < this.sections.length; DO += 2) OO += this.sections[DO];
-         return OO
-       }
-       get newLength() {
-         let OO = 0;
-         for (let DO = 0; DO < this.sections.length; DO += 2) {
-           let MO = this.sections[DO + 1];
-           OO += MO < 0 ? this.sections[DO] : MO
-         }
-         return OO
-       }
-       get empty() {
-         return 0 == this.sections.length || 2 == this.sections.length && this.sections[1] < 0
-       }
- ... (75 more removed lines; see GitHub link above)
+       eq(ee) {
+         const [Pe, Ne] = [this.note, ee.note];
+         return Pe.line === Ne.line && Pe.kind === Ne.kind && Pe.anchor === Ne.anchor && Pe.text === Ne.text && Pe.count === Ne.count && Pe.stale === Ne.stale
+       }
+       toDOM() {
+         const {
+           note: ee
+         } = this, Pe = document.createElement("span");
+         Pe.className = `cm-codeNoteChip cm-codeNote-${ee.kind}`, Pe.classList.toggle("cm-codeNoteSomewhere", "callback" === ee.anchor), Pe.classList.toggle("cm-codeNoteStale", ee.stale), Pe.setAttribute("role", "button"), Pe.title = ee.text;
+         const Ne = document.createElement("span");
+         if (Ne.className = "cm-codeNoteChipText", Ne.textContent = function(ee) {
+             return "log" === ee.kind ? ee.text : (0, MN.c)(ee.raw, void 0, !1).text.replace(/^Your code hit an error: /, "")
+           }(ee), Pe.appendChild(Ne), ee.count > 1) {
+           const Ne = document.createElement("span");
+           Ne.className = "cm-codeNoteChipCount", Ne.textContent = `\xd7${ee.count}`, Pe.appendChild(Ne)
+         }
+ ... (5 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L567-L693` → after: `L1146-L1148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R1146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L1146-L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L1146-L1148) · [Before (L567-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L567-L693)

```diff
-     class WO extends YO {
-       constructor(OO, DO) {
-         super(OO), this.inserted = DO
-       }
-       apply(OO) {
-         if (this.length != OO.length) throw new RangeError("Applying change set to a document with the wrong length");
-         return lO(this, ((DO, MO, TO, SO, HO) => OO = OO.replace(TO, TO + (MO - DO), HO)), !1), OO
-       }
-       mapDesc(OO) {
-         return dO(this, OO, arguments.length > 1 && void 0 !== arguments[1] && arguments[1], !0)
-       }
-       invert(OO) {
-         let DO = this.sections.slice(),
-           MO = [];
-         for (let TO = 0, SO = 0; TO < DO.length; TO += 2) {
-           let HO = DO[TO],
- ... (111 more removed lines; see GitHub link above)
+     class kN extends ke.j {
+       constructor(ee) {
+         super(), this.note = ee
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L695-L696` → after: `L1150-L1152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R1150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L1150-L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L1150-L1152) · [Before (L695-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L695-L696)

```diff
-       static createSet(OO, DO) {
-         return new WO(OO, DO)
+       eq(ee) {
+         var Pe, Ne, Me, qe, ye, Ye;
+         return (null === (Pe = this.note) || void 0 === Pe ? void 0 : Pe.kind) === (null === (Ne = ee.note) || void 0 === Ne ? void 0 : Ne.kind) && (null === (Me = this.note) || void 0 === Me ? void 0 : Me.anchor) === (null === (qe = ee.note) || void 0 === qe ? void 0 : qe.anchor … [truncated]
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L698-L713` → after: `L1154-L1159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R1154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L1154-L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L1154-L1159) · [Before (L698-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L698-L713)

```diff
-     }
- 
-     function fO(OO, DO, MO) {
-       let TO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       if (0 == DO && MO <= 0) return;
-       let SO = OO.length - 2;
-       SO >= 0 && MO <= 0 && MO == OO[SO + 1] ? OO[SO] += DO : SO >= 0 && 0 == DO && 0 == OO[SO] ? OO[SO + 1] += MO : TO ? (OO[SO] += DO, OO[SO + 1] += MO) : OO.push(DO, MO)
-     }
- 
-     function NO(OO, DO, MO) {
-       if (0 == MO.length) return;
-       let TO = DO.length - 2 >> 1;
-       if (TO < OO.length) OO[OO.length - 1] = OO[OO.length - 1].append(MO);
-       else {
-         for (; OO.length < TO;) OO.push(PO.empty);
-         OO.push(MO)
+       toDOM() {
+         const ee = document.createElement("span"),
+           {
+             note: Pe
+           } = this;
+         return ee.className = Pe ? `cm-codeNoteDot cm-codeNote-${Pe.kind}` : "cm-codeNoteDot", ee.classList.toggle("cm-codeNoteSomewhere", "callback" === (null === Pe || void 0 === Pe ? void 0 : Pe.anchor)), ee.classList.toggle("cm-codeNoteStale", !0 === (null === Pe || void 0 == … [truncated]
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L718-L731` → after: `L1164-L1241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R1164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L1164-L1241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L1164-L1241) · [Before (L718-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L718-L731)

```diff
-       let TO = OO.inserted;
-       for (let SO = 0, HO = 0, IO = 0; IO < OO.sections.length;) {
-         let uO = OO.sections[IO++],
-           kO = OO.sections[IO++];
-         if (kO < 0) SO += uO, HO += uO;
-         else {
-           let aO = SO,
-             QO = HO,
-             LO = PO.empty;
-           for (; aO += uO, QO += kO, kO && TO && (LO = LO.append(TO[IO - 2 >> 1])), !(MO || IO == OO.sections.length || OO.sections[IO + 1] < 0);) uO = OO.sections[IO++], kO = OO.sections[IO++];
-           DO(SO, aO, HO, QO, LO), SO = aO, HO = QO
-         }
-       }
-     }
+       var Me;
+       if (!Pe.errors && !Pe.logs) return [];
+       const qe = null !== (Me = SN.get(Ne)) && void 0 !== Me ? Me : new Map;
+       SN.set(Ne, qe);
+       const ye = We.M.define({
+           create(Me) {
+             const ye = Ne.getState(),
+               Ye = RN(ye),
+               te = qe.get(ee),
+               le = {
+                 ran: Me.doc,
+                 changes: We.ChangeSet.empty(Me.doc.length),
+                 lostEdits: !1
+               };
+             let se = le;
+             te && te.runKey === Ye && (se = te.changes.apply(te.ran).eq(Me.doc) ? te : {
+ ... (62 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L733-L768` → after: `L1243-L1258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R1243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L1243-L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L1243-L1258) · [Before (L733-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L733-L768)

```diff
-     function dO(OO, DO, MO) {
-       let TO = [],
-         SO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
-         HO = new hO(OO),
-         IO = new hO(DO),
-         uO = 0;
-       for (let kO = -1;;) {
-         if (++uO > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
-         if (HO.done && IO.len || IO.done && HO.len) throw new Error("Mismatched change set lengths");
-         if (-1 == HO.ins && -1 == IO.ins) {
-           let OO = Math.min(HO.len, IO.len);
-           fO(TO, OO, -1), HO.forward(OO), IO.forward(OO)
-         } else if (IO.ins >= 0 && (HO.ins < 0 || kO == HO.i || 0 == HO.off && (IO.len < HO.len || IO.len == HO.len && !MO))) {
-           let OO = IO.len;
-           for (fO(TO, IO.ins, -1); OO;) {
-             if (++uO > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
- ... (20 more removed lines; see GitHub link above)
+       function te(ee) {
+         let Pe = Ye.get(ee);
+         return Pe || (Pe = Pe => {
+           const Ne = new dN((() => {
+               Pe.dispatch({
+                 effects: jN.of(null)
+               })
+             })),
+             Me = Pe => {
+               const Me = Pe.field(ye).placed.find((Pe => Pe.line === ee));
+               Me && Ne.show(Me)
+             };
+           return Me(Pe.state), {
+             dom: Ne.dom,
+             update: ee => {
+               Me(ee.state)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L773-L877` → after: `L1274-L1276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R1274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L1274-L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L1274-L1276) · [Before (L773-L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L773-L877)

```diff
-       }
-     }
- 
-     function qO(OO, DO) {
-       let MO = [],
-         TO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
-         SO = new hO(OO),
-         HO = new hO(DO),
-         IO = 0;
-       for (let uO = !1;;) {
-         if (++IO > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
-         if (SO.done && HO.done) return TO ? WO.createSet(MO, TO) : YO.create(MO);
-         if (0 == SO.ins) fO(MO, SO.len, 0, uO), SO.next();
-         else if (0 != HO.len || HO.done) {
-           if (SO.done || HO.done) throw new Error("Mismatched change set lengths");
-           {
- ... (89 more removed lines; see GitHub link above)
+         update(Pe) {
+           const Ne = Pe.state.field(ye);
+           (Pe.docChanged || Pe.viewportChanged || Pe.startState.field(ye) !== Ne) && (this.IP = this.chips()), Pe.docChanged && this.schedule(), qe.set(ee, Ne)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L879-L921` → after: `L1278-L1280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R1278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L1278-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L1278-L1280) · [Before (L879-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L879-L921)

```diff
-       }
-       static fromJSON(OO) {
-         if (!OO || "number" != typeof OO.anchor || "number" != typeof OO.head) throw new RangeError("Invalid JSON representation for SelectionRange");
-         return cO.range(OO.anchor, OO.head)
-       }
-       static create(OO, DO, MO) {
-         return new rO(OO, DO, MO)
-       }
-     }
-     class cO {
-       constructor(OO, DO) {
-         this.nL = OO, this.mainIndex = DO
-       }
-       map(OO) {
-         let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
-         return OO.empty ? this : cO.create(this.nL.map((MO => MO.map(OO, DO))), this.mainIndex)
- ... (27 more removed lines; see GitHub link above)
+         destroy() {
+           var ee;
+           window.clearTimeout(null !== (ee = this.timer) && void 0 !== ee ? ee : void 0), this.unsubscribe()
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L923-L938` → after: `L1282-L1298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R1282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L1282-L1298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L1282-L1298) · [Before (L923-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L923-L938)

```diff
-       }
-       static fromJSON(OO) {
-         if (!OO || !Array.isArray(OO.nL) || "number" != typeof OO.main || OO.main >= OO.nL.length) throw new RangeError("Invalid JSON representation for EditorSelection");
-         return new cO(OO.nL.map((OO => rO.fromJSON(OO))), OO.main)
-       }
-       static single(OO) {
-         let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OO;
-         return new cO([cO.range(OO, DO)], 0)
-       }
-       static create(OO) {
-         let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         if (0 == OO.length) throw new RangeError("A selection needs at least one range");
-         for (let MO = 0, TO = 0; TO < OO.length; TO++) {
-           let SO = OO[TO];
-           if (SO.empty ? SO.from <= MO : SO.from < MO) return cO.normalized(OO.slice(), DO);
-           MO = SO.to
+         chips() {
+           const {
+             state: ee
+           } = this.view, Pe = [... function(ee, Pe, Ne) {
+             const Me = ee.filter(Pe).sort(((ee, Pe) => hN(Pe) - hN(ee) || ee.line - Pe.line));
+             return new Set(Me.slice(0, Ne))
+           }(ee.field(ye).placed, (Pe => {
+             const {
+               from: Ne,
+               to: Me
+             } = ee.doc.line(Pe.lineNow);
+             return this.view.pNe.some((ee => ee.from <= Me && ee.to >= Ne))
+           }), VN)].map((Pe => ke.c.widget({
+             widget: new WN(Pe, this.toggle),
+             side: 1
+           }).range(ee.doc.line(Pe.lineNow).to)));
+ ... (1 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L940-L963` → after: `L1300-L1303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R1300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L1300-L1303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L1300-L1303) · [Before (L940-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L940-L963)

```diff
-         return new cO(OO, DO)
-       }
-       static cursor(OO) {
-         let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           MO = arguments.length > 2 ? arguments[2] : void 0,
-           TO = arguments.length > 3 ? arguments[3] : void 0;
-         return rO.create(OO, OO, (0 == DO ? 0 : DO < 0 ? 8 : 16) | (null == MO ? 7 : Math.min(6, MO)) | (null !== TO && void 0 !== TO ? TO : 16777215) << 6)
-       }
-       static range(OO, DO, MO, TO, SO) {
-         let HO = (null !== MO && void 0 !== MO ? MO : 16777215) << 6 | (null == TO ? 7 : Math.min(6, TO));
-         return SO || OO == DO || (SO = DO < OO ? 1 : -1), DO < OO ? rO.create(DO, OO, 48 | HO) : rO.create(OO, DO, (SO ? SO < 0 ? 8 : 16 : 0) | HO)
-       }
-       static normalized(OO) {
-         let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           MO = OO[DO];
-         OO.sort(((OO, DO) => OO.from - DO.from)), DO = OO.indexOf(MO);
- ... (8 more removed lines; see GitHub link above)
+         schedule() {
+           null === this.timer && (this.timer = window.setTimeout((() => {
+             this.timer = null, this.refresh()
+           }), FN))
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L965-L1034` → after: `L1305-L1344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R1305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L1305-L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L1305-L1344) · [Before (L965-L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L965-L1034)

```diff
-         return new cO(OO, DO)
-       }
-     }
- 
-     function JO(OO, DO) {
-       for (let MO of OO.nL)
-         if (MO.to > DO) throw new RangeError("Selection points outside of document")
-     }
-     let BO = 0;
-     class mO {
-       constructor(OO, DO, MO, TO, SO) {
-         this.combine = OO, this.compareInput = DO, this.compare = MO, this.isStatic = TO, this.id = BO++, this.default = OO([]), this.extensions = "function" == typeof SO ? SO(this) : SO
-       }
-       get reader() {
-         return this
-       }
- ... (54 more removed lines; see GitHub link above)
+         refresh() {
+           const Me = Ne.getState(),
+             qe = RN(Me),
+             Ye = this.view.state.field(ye),
+             te = qe !== Ye.runKey && null !== Ye.runKey ? this.view.state.doc : Ye.ran,
+             le = null === qe ? [] : uN(Me, ee, te.toString(), Pe);
+           qe === Ye.runKey && zN(le) === zN(Ye.notes) || this.view.dispatch({
+             effects: ZN.of({
+               runKey: qe,
+               notes: le
+             })
+           })
+         }
+       }, {
+         provide: ee => ke.i.IP.of((Pe => {
+           var Ne, Me;
+ ... (24 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L1037` → after: `L1347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R1347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L1347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L1347) · [Before (L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L1037)

```diff
-       }
+       })]
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L1041-L1044` → after: `L1352-L1354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R1352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L1352-L1354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L1352-L1354) · [Before (L1041-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L1041-L1044)

```diff
-       if (OO.length != DO.length) return !1;
-       for (let TO = 0; TO < OO.length; TO++)
-         if (!MO(OO[TO], DO[TO])) return !1;
-       return !0
+       const Me = Ne || "\n",
+         qe = ee.getSourceFile(Pe);
+       (null === qe || void 0 === qe ? void 0 : qe.text) !== Me && (qe && ee.deleteFile(Pe), ee.createFile(Pe, Me))
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L1048-L1085` → after: `L1359-L1374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R1359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L1359-L1374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L1359-L1374) · [Before (L1048-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L1048-L1085)

```diff
-       let MO = !1;
-       for (let TO of DO) 1 & aD(OO, TO) && (MO = !0);
-       return MO
-     }
- 
-     function VO(OO, DO, MO) {
-       let TO = MO.map((DO => OO[DO.id])),
-         SO = MO.map((OO => OO.type)),
-         HO = TO.filter((OO => !(1 & OO))),
-         IO = OO[DO.id] >> 1;
- 
-       function uO(OO) {
-         let MO = [];
-         for (let DO = 0; DO < TO.length; DO++) {
-           let HO = QD(OO, TO[DO]);
-           if (2 == SO[DO])
- ... (22 more removed lines; see GitHub link above)
+       let Ne;
+       const Me = new Map;
+       return qe => {
+         var ye, Ye, te;
+         null === (ye = Ne) || void 0 === ye || ye.disconnect(), Ne = new UN;
+         const le = Ne.whenVisible,
+           se = ee.languageService.getCompletionsAtPosition(Pe, qe.pos, {}),
+           Qe = ee.getSourceFile(Pe);
+         if (!se) return {
+           from: qe.pos,
+           options: []
+         };
+         let xe = null !== (Ye = null === (te = se.optionalReplacementSpan) || void 0 === te ? void 0 : te.start) && void 0 !== Ye ? Ye : qe.pos;
+         if (!se.optionalReplacementSpan) {
+           const ee = qe.state.doc.sliceString(0, qe.pos);
+           for (; xe > 0 && /[\w$]/.test(ee[xe - 1]);) xe--
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L1087-L1105` → after: `L1376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R1376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L1376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L1376) · [Before (L1087-L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L1087-L1105)

```diff
-       }
-     }
-     const bO = mO.define({
-       static: !0
-     });
-     class GO {
-       constructor(OO, DO, MO, TO, SO) {
-         this.id = OO, this.createF = DO, this.updateF = MO, this.compareF = TO, this.spec = SO, this.provides = void 0
-       }
-       static define(OO) {
-         let DO = new GO(BO++, OO.create, OO.update, OO.compare || ((OO, DO) => OO === DO), OO);
-         return OO.provide && (DO.provides = OO.provide(DO)), DO
-       }
-       create(OO) {
-         let DO = OO.facet(bO).find((OO => OO.field == this));
-         return ((null === DO || void 0 === DO ? void 0 : DO.create) || this.createF)(OO)
- ... (3 more removed lines; see GitHub link above)
+         const Re = se.entries.filter((ee => ee.kind !== he().ScriptElementKind.warning));
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L1107-L1117` → after: `L1378-L1412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R1378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L1378-L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L1378-L1412) · [Before (L1107-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L1107-L1117)

```diff
-           create: OO => (OO.values[DO] = this.create(OO), 1),
-           update: (OO, MO) => {
-             let TO = OO.values[DO],
-               SO = this.updateF(TO, MO);
-             return this.compareF(TO, SO) ? 0 : (OO.values[DO] = SO, 1)
-           },
-           reconfigure: (OO, MO) => {
-             let TO, SO = OO.facet(bO),
-               HO = MO.facet(bO);
-             return (TO = SO.find((OO => OO.field == this))) && TO != HO.find((OO => OO.field == this)) ? (OO.values[DO] = TO.create(OO), 1) : null != MO.config.address[this.id] ? (OO.values[DO] = MO.field(this), 0) : (OO.values[DO] = this.create(OO), 1)
-           }
+           from: xe,
+           options: Re.map((Ne => {
+             var ye, Ye, te, se;
+             const Re = null !== (ye = null === (Ye = Ne.replacementSpan) || void 0 === Ye ? void 0 : Ye.start) && void 0 !== ye ? ye : xe,
+               Le = Ne.replacementSpan ? Ne.replacementSpan.start + Ne.replacementSpan.length : qe.pos,
+               me = null !== (te = Ne.insertText) && void 0 !== te ? te : Ne.name;
+             let ue;
+             const He = () => (ue || ee.getSourceFile(Pe) !== Qe || (ue = ee.languageService.getCompletionEntryDetails(Pe, qe.pos, Ne.name, {}, Ne.source, {}, Ne.data)), ue),
+               Xe = {
+                 label: Ne.name,
+                 info: () => {
+                   var ee;
+                   const Pe = he().displayPartsToString(null === (ee = He()) || void 0 === ee ? void 0 : ee.documentation);
+                   return Pe ? document.createTextNode(Pe) : null
+                 },
+                 apply: ee => {
+ ... (19 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L1139-L1166` → after: `L1417-L1428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R1417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L1417-L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L1417-L1428) · [Before (L1139-L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L1139-L1166)

```diff
-       highest: TD(0),
-       high: TD(MD),
-       default: TD(DD),
-       low: TD(OD),
-       lowest: TD(nO)
-     };
-     class HD {
-       constructor(OO, DO) {
-         this.inner = OO, this.prec = DO
-       }
-     }
-     class ID {
-       of(OO) {
-         return new uD(this, OO)
-       }
-       reconfigure(OO) {
- ... (12 more removed lines; see GitHub link above)
+       position: 80,
+       render(ee) {
+         const Pe = pN.get(ee);
+         if (!Pe) return null;
+         const Ne = document.createElement("span");
+         return Ne.className = "cm-completionDetail", Ne.textContent = Pe.knownType.get(Pe.typeKey) || "\xa0", Pe.whenVisible(Ne, (() => {
+           const ee = Pe.details();
+           if (ee) {
+             const Me = he().displayPartsToString(ee.displayParts);
+             Pe.knownType.set(Pe.typeKey, Me), Ne.textContent = Me || "\xa0"
+           }
+         })), Ne
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L1168` → after: `L1430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R1430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L1430) · [Before (L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L1168)

```diff
-     }
+     };
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L1170-L1232` → after: `L1432-L1436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R1432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L1432-L1436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L1432-L1436) · [Before (L1170-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L1170-L1232)

```diff
-       constructor(OO, DO, MO, TO, SO, HO) {
-         for (this.base = OO, this.compartments = DO, this.dynamicSlots = MO, this.address = TO, this.staticValues = SO, this.facets = HO, this.statusTemplate = []; this.statusTemplate.length < MO.length;) this.statusTemplate.push(0)
-       }
-       staticFacet(OO) {
-         let DO = this.address[OO.id];
-         return null == DO ? OO.default : this.staticValues[DO >> 1]
-       }
-       static resolve(OO, DO, MO) {
-         let TO = [],
-           SO = Object.create(null),
-           HO = new Map;
-         for (let LO of function(OO, DO, MO) {
-             let TO = [
-                 [],
-                 [],
-                 [],
- ... (47 more removed lines; see GitHub link above)
+       constructor() {
+         this.callbacks = new WeakMap, this.observer = "undefined" === typeof IntersectionObserver ? void 0 : new IntersectionObserver((ee => {
+           for (const Me of ee) {
+             var Pe, Ne;
+             if (Me.isIntersecting) null === (Pe = this.observer) || void 0 === Pe || Pe.unobserve(Me.target), null === (Ne = this.callbacks.get(Me.target)) || void 0 === Ne || Ne()
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L1238` → after: `L1442-L1456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R1442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L1442-L1456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L1442-L1456) · [Before (L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L1238)

```diff
-     }
+       disconnect() {
+         var ee;
+         null === (ee = this.observer) || void 0 === ee || ee.disconnect()
+       }
+     }
+     var wN = Ne(1411);
+     const EN = new Set(["(", "{", "[", "<"]),
+       TN = new Set([")", "}", "]", ">"]),
+       oN = {
+         text: "var(--codeTooltipText, white)",
+         parameterName: "var(--codeTooltipParameterName, orange)",
+         parameter: "var(--codeTooltipParameter, cyan)",
+         suffix: "var(--codeTooltipSuffix, pink)",
+         docs: "var(--codeTooltipDocs, gray)"
+       };
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L1240-L1249` → after: `L1458-L1459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R1458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L1458-L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L1458-L1459) · [Before (L1240-L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L1240-L1249)

```diff
-     function aD(OO, DO) {
-       if (1 & DO) return 2;
-       let MO = DO >> 1,
-         TO = OO.status[MO];
-       if (4 == TO) throw new Error("Cyclic dependency between fields and/or facets");
-       if (2 & TO) return TO;
-       OO.status[MO] = 4;
-       let SO = OO.computeSlot(OO, OO.config.dynamicSlots[MO]);
-       return OO.status[MO] = 2 | SO
-     }
+     function gN(ee) {
+       let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L1251-L1309` → after: `L1461-L1472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R1461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L1461-L1472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L1461-L1472) · [Before (L1251-L1309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L1251-L1309)

```diff
-     function QD(OO, DO) {
-       return 1 & DO ? OO.config.staticValues[DO >> 1] : OO.values[DO >> 1]
-     }
-     const LD = mO.define(),
-       gD = mO.define({
-         combine: OO => OO.some((OO => OO)),
-         static: !0
-       }),
-       zD = mO.define({
-         combine: OO => OO.length ? OO[0] : void 0,
-         static: !0
-       }),
-       ED = mO.define(),
-       PD = mO.define(),
-       xD = mO.define(),
-       XD = mO.define({
- ... (43 more removed lines; see GitHub link above)
+       function Ne(ee, Pe) {
+         let Ne = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         const Me = [];
+         for (const qe of ee) {
+           let ee;
+           ee = "punctuation" === qe.kind ? oN.text : "parameterName" === qe.kind ? oN.parameterName : Pe, Me.push({
+             str: qe.text,
+             style: {
+               color: ee,
+               opacity: Ne ? .5 : void 0
+             }
+           })
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L1313-L1355` → after: `L1476-L1482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R1476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L1476-L1482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L1476-L1482) · [Before (L1313-L1355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L1313-L1355)

```diff
-     }
-     ZD.reconfigure = ZD.define(), ZD.appendConfig = ZD.define();
-     class KD {
-       constructor(OO, DO, MO, TO, SO, HO) {
-         this.startState = OO, this.changes = DO, this.selection = MO, this.effects = TO, this.annotations = SO, this.scrollIntoView = HO, this._doc = null, this._state = null, MO && JO(MO, DO.newLength), SO.some((OO => OO.type == KD.time)) || (this.annotations = SO.concat(KD.time … [truncated]
-       }
-       static create(OO, DO, MO, TO, SO, HO) {
-         return new KD(OO, DO, MO, TO, SO, HO)
-       }
-       get newDoc() {
-         return this._doc || (this._doc = this.changes.apply(this.startState.doc))
-       }
-       get newSelection() {
-         return this.selection || this.startState.selection.map(this.changes)
-       }
-       get state() {
- ... (27 more removed lines; see GitHub link above)
+       const Me = [];
+       if (Me.push(...Ne(ee.prefixDisplayParts, oN.text)), ee.parameters.length > 0) {
+         Me.push("\n");
+         for (let qe = 0; qe < ee.parameters.length; qe++) {
+           const ye = ee.parameters[qe];
+           Me.push("\t"), Me.push(...Ne(ye.displayParts, oN.parameter, null !== Pe && qe !== Pe)), Me.push("\n")
+         }
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L1359-L1368` → after: `L1494-L1495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R1494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L1494-L1495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L1494-L1495) · [Before (L1359-L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L1359-L1368)

```diff
-     function sD(OO, DO, MO) {
-       var TO;
-       let SO, HO, IO;
-       return MO ? (SO = DO.changes, HO = WO.empty(DO.changes.length), IO = OO.changes.compose(DO.changes)) : (SO = DO.changes.map(OO.changes), HO = OO.changes.mapDesc(DO.changes, !0), IO = OO.changes.compose(SO)), {
-         changes: IO,
-         selection: DO.selection ? DO.selection.map(HO) : null === (TO = OO.selection) || void 0 === TO ? void 0 : TO.map(SO),
-         effects: ZD.mapEffects(OO.effects, SO).concat(ZD.mapEffects(DO.effects, HO)),
-         annotations: OO.annotations.length ? OO.annotations.concat(DO.annotations) : DO.annotations,
-         scrollIntoView: OO.scrollIntoView || DO.scrollIntoView
-       }
+     function IN(ee) {
+       return "/" + ee
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L1371-L1380` → after: `L1498-L1499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R1498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L1498-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L1498-L1499) · [Before (L1371-L1380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L1371-L1380)

```diff
-     function AD(OO, DO, MO) {
-       let TO = DO.selection,
-         SO = eD(DO.annotations);
-       return DO.userEvent && (SO = SO.concat(KD.userEvent.of(DO.userEvent))), {
-         changes: DO.changes instanceof WO ? DO.changes : WO.of(DO.changes || [], MO, OO.facet(zD)),
-         selection: TO && (TO instanceof cO ? TO : cO.single(TO.anchor, TO.head)),
-         effects: eD(DO.effects),
-         annotations: SO,
-         scrollIntoView: !!DO.scrollIntoView
-       }
+     function iN(ee) {
+       return !!ee && ((0, Fe.r)(ee) || (0, Fe.n)(ee))
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L1384-L1389` → after: `L1503-L1510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R1503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L1503-L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L1503-L1510) · [Before (L1384-L1389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L1384-L1389)

```diff
-       let TO = AD(OO, DO.length ? DO[0] : {}, OO.doc.length);
-       DO.length && !1 === DO[0].filter && (MO = !1);
-       for (let HO = 1; HO < DO.length; HO++) {
-         !1 === DO[HO].filter && (MO = !1);
-         let SO = !!DO[HO].sequential;
-         TO = sD(TO, AD(OO, DO[HO], SO ? TO.changes.newLength : OO.doc.length), SO)
+       return () => {
+         let Me = [...Pe.languageService.getSemanticDiagnostics(Ne), ...Pe.languageService.getSyntacticDiagnostics(Ne)];
+         return Me = Me.filter((ee => !(0, je.B)(ee.start) && !(0, je.B)(ee.length) && !rN.has(ee.code))), ee || (Me = Me.filter((ee => !BN.has(ee.code)))), Me.map((ee => ({
+           from: ee.start,
+           to: ee.start + ee.length,
+           message: "string" === typeof ee.messageText ? ee.messageText : ee.messageText.messageText,
+           severity: CN.has(ee.code) ? "warning" : "error"
+         })))
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L1446-L1635` → after: `L1516-L1528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R1516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L1516-L1528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L1516-L1528) · [Before (L1446-L1635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L1446-L1635)

```diff
-         if (!/\S/.test(DO)) return yD.Space;
-         if (function(OO) {
-             if (YD) return YD.test(OO);
-             for (let DO = 0; DO < OO.length; DO++) {
-               let MO = OO[DO];
-               if (/\w/.test(MO) || MO > "\x80" && (MO.toUpperCase() != MO.toLowerCase() || iD.test(MO))) return !0
-             }
-             return !1
-           }(DO)) return yD.Word;
-         for (let MO = 0; MO < OO.length; MO++)
-           if (DO.indexOf(OO[MO]) > -1) return yD.Word;
-         return yD.Other
-       }
-     }
-     class fD {
-       constructor(OO, DO, MO, TO, SO, HO) {
- ... (174 more removed lines; see GitHub link above)
+         const Ne = document.createElement("div");
+         Ne.className = "CodeEditorTooltip";
+         let Me = !1;
+         return queueMicrotask((() => {
+           Me || (te.render((0, wN.jsx)(Re.b, {
+             text: ee
+           }), Ne), Pe.requestMeasure())
+         })), {
+           dom: Ne,
+           destroy() {
+             Me = !0, queueMicrotask((() => {
+               te.unmountComponentAtNode(Ne)
+             }))
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L1660-L1669` → after: `L1534-L1553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R1534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L1534-L1553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L1534-L1553) · [Before (L1660-L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L1660-L1669)

```diff
-     function dD(OO, DO) {
-       return OO == DO || OO.constructor == DO.constructor && OO.eq(DO)
-     }
-     lD.prototype.startSide = lD.prototype.endSide = 0, lD.prototype.point = !1, lD.prototype.mapMode = iO.TrackDel;
-     class qD {
-       constructor(OO, DO, MO) {
-         this.from = OO, this.to = DO, this.value = MO
-       }
-       static create(OO, DO, MO) {
-         return new qD(OO, DO, MO)
+     function aN(ee, Pe, Ne) {
+       return Me => {
+         var qe;
+         if (!Pe) return [];
+         const ye = null === (qe = Me.selection.FR[0]) || void 0 === qe ? void 0 : qe.head;
+         if (void 0 === ye) return [];
+         const Ye = ee.languageService.getSignatureHelpItems(Ne, ye, {});
+         if (!Ye || !Ye.items.length) return [];
+         const te = Ye.applicableSpan.start - Ye.items[0].prefixDisplayParts.map((ee => ee.text)).join("").length,
+           le = Ye.applicableSpan.start,
+           se = Me.doc.lineAt(ye),
+           Qe = se.from,
+           xe = Math.min(se.to, ye);
+         let Re, Le;
+         return te < Qe ? (Re = Qe, Le = xe) : (Re = te, Le = le), [{
+           pos: Re,
+ ... (4 more added lines; see GitHub link above)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L1674-L1717` → after: `L1558-L1595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R1558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L1558-L1595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L1558-L1595) · [Before (L1674-L1717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L1674-L1717)

```diff
-       return OO.from - DO.from || OO.value.startSide - DO.value.startSide
-     }
-     class rD {
-       constructor(OO, DO, MO, TO) {
-         this.from = OO, this.to = DO, this.value = MO, this.LMO = TO
-       }
-       get length() {
-         return this.to[this.to.length - 1]
-       }
-       findIndex(OO, DO, MO) {
-         let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           SO = MO ? this.to : this.from;
-         for (let HO = TO, IO = SO.length;;) {
-           if (HO == IO) return HO;
-           let TO = HO + IO >> 1,
-             uO = SO[TO] - OO || (MO ? this.value[TO].endSide : this.value[TO].startSide) - DO;
- ... (28 more removed lines; see GitHub link above)
+       return (Ne, Me, qe) => {
+         const ye = ee.languageService.getQuickInfoAtPosition(Pe, Me);
+         if (!ye) return [];
+         const Ye = ye.textSpan.start,
+           te = ye.textSpan.start + ye.textSpan.length;
+         if (Me < Ye || Me >= te) return [];
+         if (ye.kind === he().ScriptElementKind.memberFunctionElement || ye.kind === he().ScriptElementKind.variableElement && "declare" === ye.kindModifiers) {
+           const ee = ye.displayParts.findIndex((ee => "space" === ee.kind)); - 1 !== ee && (ye.displayParts = ye.displayParts.slice(ee));
+           const Pe = {
+               prefixDisplayParts: [],
+               parameters: [],
+               suffixDisplayParts: [],
+               documentation: []
+             },
+             Ne = ye.displayParts.findIndex((ee => "punctuation" === ee.kind && "(" === ee.text)); - 1 !== Ne && (Pe.prefixDisplayParts = ye.displayParts.slice(0, Ne + 1), ye.displayParts = ye.displayParts.slice(Ne + 1));
+           const Me = ye.displayParts.findLastIndex((ee => "punctuation" === ee.kind && ")" === ee.text)); - 1 !== Me && (Pe.suffixDisplayParts = ye.displayParts.slice(Me), ye.displayParts = ye.displayParts.slice(0, Me));
+ ... (22 more added lines; see GitHub link above)
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L1719-L1781` → after: `L1597-L1601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R1597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L1597-L1601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L1597-L1601) · [Before (L1719-L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L1719-L1781)

```diff
-       }
-     }
-     class cD {
-       constructor(OO, DO, MO, TO) {
-         this.chunkPos = OO, this.chunk = DO, this.nextLayer = MO, this.LMO = TO
-       }
-       static create(OO, DO, MO, TO) {
-         return new cD(OO, DO, MO, TO)
-       }
-       get length() {
-         let OO = this.chunk.length - 1;
-         return OO < 0 ? 0 : Math.max(this.chunkEnd(OO), this.nextLayer.length)
-       }
-       get size() {
-         if (this.isEmpty) return 0;
-         let OO = this.nextLayer.size;
- ... (47 more removed lines; see GitHub link above)
+         const le = [];
+         for (const ee of ye.displayParts) le.push({
+           str: ee.text,
+           style: {
+             color: oN.text
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L1784-L2003` → after: `L1613-L1618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R1613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L1613-L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L1613-L1618) · [Before (L1784-L2003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L1784-L2003)

```diff
-         let SO = this.nextLayer.map(OO);
-         return 0 == DO.length ? SO : new cD(MO, DO, SO || cD.empty, TO)
-       }
-       between(OO, DO, MO) {
-         if (!this.isEmpty) {
-           for (let TO = 0; TO < this.chunk.length; TO++) {
-             let SO = this.chunkPos[TO],
-               HO = this.chunk[TO];
-             if (DO >= SO && OO <= SO + HO.length && !1 === HO.between(SO, OO - SO, DO - SO, MO)) return
-           }
-           this.nextLayer.between(OO, DO, MO)
-         }
-       }
-       iter() {
-         let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
-         return FD.from([this]).goto(OO)
- ... (204 more removed lines; see GitHub link above)
+         return [{
+           pos: Ye,
+           end: te,
+           above: !0,
+           create: cN(le)
+         }]
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L2007-L2051` → after: `L1648-L1709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R1648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L1648-L1709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L1648-L1709) · [Before (L2007-L2051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L2007-L2051)

```diff
-     function tD(OO, DO) {
-       for (let MO = OO[DO];;) {
-         let TO = 1 + (DO << 1);
-         if (TO >= OO.length) break;
-         let SO = OO[TO];
-         if (TO + 1 < OO.length && SO.compare(OO[TO + 1]) >= 0 && (SO = OO[TO + 1], TO++), MO.compare(SO) < 0) break;
-         OO[TO] = MO, OO[DO] = SO, DO = TO
-       }
-     }
-     class oD {
-       constructor(OO, DO, MO) {
-         this.gMO = MO, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = FD.from(OO, DO, MO)
-       }
-       goto(OO) {
-         let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
-         return this.cursor.goto(OO, DO), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = OO, this.endSide = DO, this.openStart = -1, this.next(), this
- ... (29 more removed lines; see GitHub link above)
+     function MM(ee) {
+       let {
+         isLobbyCode: Pe,
+         code: Ne,
+         onChange: te,
+         canEditCode: Re,
+         setTemporaryMessage: me,
+         onEscape: je,
+         showTooltips: Ce,
+         lightMode: fe,
+         collabState: ie,
+         onRemoteDocChange: Oe,
+         files: ce,
+         activePath: ae,
+         pluginName: eP,
+         pluginFile: PP,
+ ... (46 more added lines; see GitHub link above)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L2053-L2057` → after: `L1711-L1718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R1711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L1711-L1718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L1711-L1718) · [Before (L2053-L2057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L2053-L2057)

```diff
-             this.removeActive(TO), MO && bD(MO, TO)
-           } else {
-             if (!this.cursor.value) {
-               this.to = this.endSide = 1e9;
-               break
+           }, ye = new Map, Ye = [];
+           if (ee) {
+             const ee = null !== Pe && void 0 !== Pe ? Pe : {
+               [Ve.c]: Ne || "\n"
+             };
+             for (const [Pe, Ne] of Object.entries(ee)) {
+               const ee = IN(Pe);
+               ye.set(ee, Ne || "\n"), Ye.push(ee)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L2059-L2070` → after: `L1720-L1751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R1720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L1720-L1751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L1720-L1751) · [Before (L2059-L2070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L2059-L2070)

```diff
-             if (this.cursor.from > OO) {
-               this.to = this.cursor.from, this.endSide = this.cursor.startSide;
-               break
-             } {
-               let OO = this.cursor.value;
-               if (OO.point) {
-                 if (!(DO && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
-                   this.point = OO, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = OO.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
-                   break
-                 }
-                 this.cursor.next()
-               } else this.addActive(MO), this.cursor.next()
+             const qe = IN(null !== Me && void 0 !== Me ? Me : Ve.c);
+             ye.has(qe) ? ye.set(qe, Ne || "\n") : (ye.set(qe, Ne || "\n"), Ye.push(qe)), ye.set("/node_modules/@bloxd/index.d.ts", Qe.default), Ye.push("/node_modules/@bloxd/index.d.ts");
+             for (const Pe of Object.values(de.f)) {
+               ye.set(Pe.typesVfsPath, Pe.types), Ye.push(Pe.typesVfsPath);
+               for (const [ee, Ne] of Object.entries(Pe.files)) {
+                 const Me = `/plugin-preview/${Pe.name}/${ee}`;
+                 ye.set(Me, Ne || "\n"), Ye.push(Me)
+               }
+             }
+           } else ye.set(fN, Ne || "\n"), Ye.push(fN);
+           ye.set("/globals.d.ts", ee ? se.d : le.e), ye.set("/lib.d.ts", xe.c), Ye.push("/globals.d.ts", "/lib.d.ts");
+           const te = Le.e(ye),
+             Re = Le.i(te, Ye, he(), qe);
+           xP({
+             eR: Re,
+             fsMap: ye
+ ... (16 more added lines; see GitHub link above)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L2073-L2085` → after: `L1780-L1791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R1780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L1780-L1791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L1780-L1791) · [Before (L2073-L2085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L2073-L2085)

```diff
-         }
-         if (MO) {
-           this.openStart = 0;
-           for (let DO = MO.length - 1; DO >= 0 && MO[DO] < OO; DO--) this.openStart++
-         }
-       }
-       activeForPoint(OO) {
-         if (!this.active.length) return this.active;
-         let DO = [];
-         for (let MO = this.active.length - 1; MO >= 0 && !(this.activeRank[MO] < this.pointRank); MO--)(this.activeTo[MO] > OO || this.activeTo[MO] == OO && this.active[MO].endSide >= this.point.endSide) && DO.push(this.active[MO]);
-         return DO.reverse()
-       }
-       openEnd(OO) {
+         }), !0
+       })), () => {
+         uP.current = null, VP.current = null, qP(null)
+       })), [qP, eP]);
+       const AP = Pe ? eP ? null : null !== ae && void 0 !== ae ? ae : Ve.c : cP.d,
+         nP = yP(uP, AP);
+       lP(uP, me), (0, Ze.i)("FormatCode", (() => {
+         if (!QP || !uP.current || eP) return;
+         const {
+           eR: ee,
+           fsMap: Ne
+         } = QP, Me = ee.getSourceFile(pP).getFullText();
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L2087` → after: `L1793-L2068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R1793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L1793-L2068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L1793-L2068) · [Before (L2087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L2087)

```diff
-         for (let MO = this.activeTo.length - 1; MO >= 0 && this.activeTo[MO] > OO; MO--) DO++;
+         if (Pe && ce)
+           for (const [Pe, te] of Object.entries(ce)) Pe !== (null !== ae && void 0 !== ae ? ae : Ve.c) && (qe += te.length);
+         const ye = function(ee, Pe, Ne, Me, qe) {
+           const ye = ee.languageService.getFormattingEditsForDocument(Me, eM);
+           if (!ye.length) return Ke.e.error("Code is already formatted.");
+           ye.sort(((ee, Pe) => Pe.span.start - ee.span.start));
+           let Ye = ee.getSourceFile(Me).getFullText();
+           for (const te of ye) Ye = Ye.slice(0, te.span.start) + te.ft + Ye.slice(te.span.start + te.span.length);
+           return Ye !== (Ne ? (0, Se.m)(Ye, qe) : (0, Se.l)(Ye)) ? Ke.e.error("Formatting the code will go beyond the character limit.") : Ke.e.value(Ye)
+         }(ee, 0, Pe, pP, qe);
+         if (ye.isError()) return void me({
+           message: ye.asError().message,
+           type: "warning"
+         });
+         const Ye = ye.getValue();
+         Ye && (uP.current.dispatch({
+ ... (260 more added lines; see GitHub link above)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L2089-L2145` → after: `L2070-L2088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R2070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L2070-L2088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/368.js#L2070-L2088) · [Before (L2089-L2145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/368.js#L2089-L2145)

```diff
-       }
-     }
- 
-     function vD(OO, DO, MO, TO, SO, HO) {
-       OO.goto(DO), MO.goto(TO);
-       let IO = TO + SO,
-         uO = TO,
-         kO = TO - DO,
-         aO = !!HO.boundChange;
-       for (let QO = !1;;) {
-         let DO = OO.to + kO - MO.to,
-           TO = DO || OO.endSide - MO.endSide,
-           SO = TO < 0 ? OO.to + kO : MO.to,
-           LO = Math.min(SO, IO);
-         if (OO.point || MO.point ? (OO.point && MO.point && dD(OO.point, MO.point) && VD(OO.activeForPoint(OO.to), MO.activeForPoint(MO.to)) || HO.comparePoint(uO, LO, OO.point, MO.point), QO = !1) : (QO && HO.boundChange(uO), LO > uO && !VD(OO.active, MO.active) && HO.compareRan … [truncated]
-         uO = SO, TO <= 0 && OO.next(), TO >= 0 && MO.next()
- ... (41 more removed lines; see GitHub link above)
+       }), [Pe, QP, Ce, RP, LP, pP, ae, eP, PP, Re, YP, tP, zP, WP, DP, sP]);
+       if (!QP || !ie && !eP) return (0, wN.jsx)("div", {
+         className: "CodeEditorContent",
+         children: (0, wN.jsx)(Xe.b, {})
+       });
+       const EP = eP ? `plugin-${eP}-${null!==PP&&void 0!==PP?PP:"index.ts"}` : ie ? `collab-${ie.clientID}` : `local-${Pe}`;
+       return (0, wN.jsx)(ye.m, {
+         value: eP ? null !== NP && void 0 !== NP ? NP : "" : Ne,
+         onChange: te,
+         extensions: UP,
+         className: "CodeEditorContent",
+         theme: fe ? OP : "dark",
+         editable: Re && !eP,
+         basicSetup: NM,
+         onCreateEditor: ee => {
+           var Pe;
+ ... (3 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/369.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/369.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/369.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/369.js#L4)

```diff
-   55554: (OO, DO, MO) => {
+   55056: (ee, Pe, Ne) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L6` → after: `L6-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L6-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/369.js#L6-L256) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/369.js#L6)

```diff
-       b: () => TO
+       d: () => pP,
+       e: () => jP,
+       i: () => XP,
+       j: () => le,
+       m: () => AP,
+       p: () => se,
+       r: () => RP
+     });
+     var Me = Ne(55060),
+       qe = Ne(55064),
+       ye = Ne(55088);
+     class Ye {
+       constructor(ee, Pe, Ne, Me) {
+         this.state = ee, this.pos = Pe, this.explicit = Ne, this.view = Me, this.abortListeners = [], this.abortOnDocChange = !1
+       }
+       tokenBefore(ee) {
+ ... (235 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L6362` → after: `L259-L1275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L259-L1275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/369.js#L259-L1275) · [Before (L6362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/369.js#L6362)

```diff
- declare var RegExp: RegExpConstructor;
+     function Se(ee, Pe) {
+       return ee ? Pe ? ee + " " + Pe : ee : Pe
+     }
+ 
+     function Ze(ee, Pe, Ne, Me, ye, Ye) {
+       let te, le, se = ee.textDirection == qe.e.RTL,
+         Qe = se,
+         xe = !1,
+         Re = "top",
+         Le = Pe.left - ye.left,
+         me = ye.right - Pe.right,
+         he = Me.right - Me.left,
+         ue = Me.bottom - Me.top;
+       if (Qe && Le < Math.min(he, me) ? Qe = !1 : !Qe && me < Math.min(he, Le) && (Qe = !0), he <= (Qe ? Le : me)) te = Math.max(ye.top, Math.min(Ne.top, ye.bottom - ue)) - Pe.top, le = Math.min(400, Qe ? Le : me);
+       else {
+         xe = !0, le = Math.min(400, (se ? Pe.right : ye.right - Pe.left) - 30);
+ ... (1001 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L6364` → after: `L1277-L4026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R1277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L1277-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/369.js#L1277-L4026) · [Before (L6364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/369.js#L6364)

```diff
- declare var Error: ErrorConstructor;
+     function XP() {
+       return [ZP, HP]
+     }
+     const dP = "()[]{}<>\xab\xbb\xbb\xab\uff3b\uff3d\uff5b\uff5d";
+ 
+     function VP(ee) {
+       for (let Pe = 0; Pe < 16; Pe += 2)
+         if (dP.charCodeAt(Pe) == ee) return dP.charAt(Pe + 1);
+       return (0, Me.kb)(ee < 128 ? ee : ee + 1)
+     }
+ 
+     function FP(ee, Pe) {
+       return ee.languageDataAt("closeBrackets", Pe)[0] || mP
+     }
+     const SP = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
+       ZP = qe.i.inputHandler.of(((ee, Pe, Ne, qe) => {
+ ... (2734 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L6366-L6369` → after: `L4028-L4737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R4028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L4028-L4737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/369.js#L4028-L4737) · [Before (L6366-L6369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/369.js#L6366-L6369)

```diff
- /**
-  * An intrinsic object that provides functions to convert JavaScript values to and from the JavaScript Object Notation (JSON) format.
-  */
- declare var JSON: JSON;
+     function qP(ee, Pe) {
+       let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Pe,
+         Me = !1;
+       return ee.between(Pe, Ne, ((ee, qe) => {
+         ee < Ne && qe > Pe && (Me = !0)
+       })), Me ? ee.update({
+         filterFrom: Pe,
+         filterTo: Ne,
+         filter: (ee, Me) => ee >= Ne || Me <= Pe
+       }) : ee
+     }
+ 
+     function yP(ee, Pe, Ne) {
+       var Me;
+       let qe = null;
+       return null === (Me = ee.field(MP, !1)) || void 0 === Me || Me.between(Pe, Ne, ((ee, Pe) => {
+ ... (694 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L6371` → after: `L4739-L4865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R4739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L4739-L4865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/369.js#L4739-L4865) · [Before (L6371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/369.js#L6371)

```diff
- declare var Array: ArrayConstructor;
+     function ue(ee, Pe, Ne) {
+       let Me, {
+           diagnostics: qe
+         } = ee.state.field(me),
+         ye = -1,
+         Ye = -1;
+       qe.between(Pe - (Ne < 0 ? 1 : 0), Pe + (Ne > 0 ? 1 : 0), ((ee, qe, te) => {
+         let {
+           spec: le
+         } = te;
+         if (Pe >= ee && Pe <= qe && (ee == qe || (Pe > ee || Ne > 0) && (Pe < qe || Ne < 0))) return Me = le.diagnostics, ye = ee, Ye = qe, !1
+       }));
+       let te = ee.state.facet(Fe).tooltipFilter;
+       return Me && te && (Me = te(Me, ee.state)), Me ? {
+         pos: ye,
+         end: Ye,
+ ... (111 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L6373` → after: `L4867-L5201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R4867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L4867-L5201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/369.js#L4867-L5201) · [Before (L6373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/369.js#L6373)

```diff
- declare var ArrayBuffer: ArrayBufferConstructor;
+     function Se(ee, Pe) {
+       return ee ? Pe ? (Ne, Me) => Pe(ee(Ne, Me), Me) : ee : Pe
+     }
+ 
+     function Ze(ee) {
+       let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       return [Fe.of({
+         source: ee,
+         config: Pe
+       }), Ve, ne]
+     }
+ 
+     function je(ee) {
+       let Pe = [];
+       if (ee) ee: for (let {
+           name: Ne
+ ... (319 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L6375` → after: `L5203-L6281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R5203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L5203-L6281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/369.js#L5203-L6281) · [Before (L6375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/369.js#L6375)

```diff
- declare var Int8Array: Int8ArrayConstructor;
+     function pe(ee) {
+       return "error" == ee ? 4 : "warning" == ee ? 3 : "info" == ee ? 2 : 1
+     }
+ 
+     function Ae(ee) {
+       let Pe = "hint",
+         Ne = 1;
+       for (let Me of ee) {
+         let ee = pe(Me.severity);
+         ee > Ne && (Ne = ee, Pe = Me.severity)
+       }
+       return Pe
+     }
+     Me.j;
+     const ne = [me, Me.i.IP.compute([me], (ee => {
+       let {
+ ... (1063 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L6377` → after: `L6283-L7985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R6283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L6283-L7985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/369.js#L6283-L7985) · [Before (L6377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/369.js#L6377)

```diff
- declare var Uint8Array: Uint8ArrayConstructor;
+     function je(ee, Pe) {
+       for (let Ne in ee) "class" == Ne && Pe.class ? Pe.class += " " + ee.class : "style" == Ne && Pe.style ? Pe.style += ";" + ee.style : Pe[Ne] = ee[Ne];
+       return Pe
+     }
+     const Ke = Object.create(null);
+ 
+     function ze(ee, Pe, Ne) {
+       if (ee == Pe) return !0;
+       ee || (ee = Ke), Pe || (Pe = Ke);
+       let Me = Object.keys(ee),
+         qe = Object.keys(Pe);
+       if (Me.length - (Ne && Me.indexOf(Ne) > -1 ? 1 : 0) != qe.length - (Ne && qe.indexOf(Ne) > -1 ? 1 : 0)) return !1;
+       for (let ye of Me)
+         if (ye != Ne && (-1 == qe.indexOf(ye) || ee[ye] !== Pe[ye])) return !1;
+       return !0
+     }
+ ... (1687 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L6379` → after: `L7987-L10579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R7987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L7987-L10579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/369.js#L7987-L10579) · [Before (L6379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/369.js#L6379)

```diff
- declare var Int16Array: Int16ArrayConstructor;
+     function pN(ee) {
+       let Pe = RN.get(ee);
+       return Pe && Pe.setDOM(ee.cloneNode()), ee
+     }
+     class AN extends De {
+       constructor(ee) {
+         super(), this.tag = ee
+       }
+       eq(ee) {
+         return ee.tag == this.tag
+       }
+       toDOM() {
+         return document.createElement(this.tag)
+       }
+       updateDOM(ee) {
+         return ee.nodeName.toLowerCase() == this.tag
+ ... (2577 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L6381` → after: `L10581-L12229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R10581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L10581-L12229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/369.js#L10581-L12229) · [Before (L6381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/369.js#L6381)

```diff
- declare var Uint16Array: Uint16ArrayConstructor;
+     function lq(ee) {
+       let Pe = ee.facet(eN).filter((ee => "function" != typeof ee)),
+         Ne = ee.facet(NN).filter((ee => "function" != typeof ee));
+       return Ne.length && Pe.push(Me.H.join(Ne)), Pe
+     }
+     class sq {
+       constructor(ee, Pe, Ne) {
+         let Me = 0,
+           qe = 0,
+           ye = 0;
+         this.viewports = Ne.map((Ne => {
+           let {
+             from: qe,
+             to: ye
+           } = Ne, Ye = Pe.lineAt(qe, oM.ByPos, ee, 0, 0).top, te = Pe.lineAt(ye, oM.ByPos, ee, 0, 0).bottom;
+           return Me += te - Ye, {
+ ... (1633 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L6383` → after: `L12231-L12264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R12231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L12231-L12264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/369.js#L12231-L12264) · [Before (L6383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/369.js#L6383)

```diff
- declare var Int32Array: Int32ArrayConstructor;
+     function Oq() {
+       let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+       return [iq.of(ee), aq, ey, Py, oP.of(!0)]
+     }
+ 
+     function cq(ee) {
+       return ee.startState.facet(iq) != ee.state.facet(iq)
+     }
+     const aq = Iq({
+       above: !0,
+       markers(ee) {
+         let {
+           state: Pe
+         } = ee, Ne = Pe.facet(iq), qe = [];
+         for (let ye of Pe.selection.FR) {
+           let Ye = ye == Pe.selection.main;
+ ... (18 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L6385` → after: `L12266-L12515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R12266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L12266-L12515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/369.js#L12266-L12515) · [Before (L6385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/369.js#L6385)

```diff
- declare var Uint32Array: Uint32ArrayConstructor;
+     function bq(ee, Pe) {
+       Pe.style.animationDuration = ee.facet(iq).cursorBlinkRate + "ms"
+     }
+     const ey = Iq({
+         above: !1,
+         markers(ee) {
+           let Pe = [],
+             {
+               main: Ne,
+               FR: qe
+             } = ee.state.selection;
+           for (let Me of qe)
+             if (!Me.empty)
+               for (let Ne of Gq.forRange(ee, "cm-selectionBackground", Me)) Pe.push(Ne);
+           if (Ze.ios && !Ne.empty && ee.state.facet(iq).iosSelectionHandles) {
+             for (let qe of Gq.forRange(ee, "cm-selectionHandle cm-selectionHandle-start", Me.q.cursor(Ne.from, 1))) Pe.push(qe);
+ ... (234 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L6387` → after: `L12517-L13313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R12517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L12517-L13313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/369.js#L12517-L13313) · [Before (L6387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/369.js#L6387)

```diff
- declare var Float32Array: Float32ArrayConstructor;
+     function Ly() {
+       let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+       return [Ry.of(ee), my || (my = OP.fromClass(class {
+         constructor(ee) {
+           this.view = ee, this.IP = ve.none, this.decorationCache = Object.create(null), this.decorator = this.makeDecorator(ee.state.facet(Ry)), this.IP = this.decorator.createDeco(ee)
+         }
+         makeDecorator(ee) {
+           return new ty({
+             regexp: ee.specialChars,
+             decoration: (Pe, Ne, qe) => {
+               let {
+                 doc: ye
+               } = Ne.state, Ye = (0, Me.W)(Pe[0], 0);
+               if (9 == Ye) {
+                 let ee = ye.lineAt(qe),
+                   Pe = Ne.state.tabSize,
+ ... (781 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L6389` → after: `L13315-L13398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R13315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L13315-L13398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/369.js#L13315-L13398) · [Before (L6389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/369.js#L6389)

```diff
- declare var Float64Array: Float64ArrayConstructor;
+     function Oy(ee, Pe) {
+       let Ne = ee.plugin(cy),
+         Me = Ne ? Ne.specs.indexOf(Pe) : -1;
+       return Me > -1 ? Ne.panels[Me] : null
+     }
+     const cy = OP.fromClass(class {
+       constructor(ee) {
+         this.input = ee.state.facet(eY), this.specs = this.input.filter((ee => ee)), this.panels = this.specs.map((Pe => Pe(ee)));
+         let Pe = ee.state.facet(iy);
+         this.top = new ay(ee, !0, Pe.topContainer), this.bottom = new ay(ee, !1, Pe.bottomContainer), this.top.sync(this.panels.filter((ee => ee.top))), this.bottom.sync(this.panels.filter((ee => !ee.top)));
+         for (let Ne of this.panels) Ne.dom.classList.add("cm-panel"), Ne.mount && Ne.mount()
+       }
+       update(ee) {
+         let Pe = ee.state.facet(iy);
+         this.top.container != Pe.topContainer && (this.top.sync([]), this.top = new ay(ee.view, !0, Pe.topContainer)), this.bottom.container != Pe.bottomContainer && (this.bottom.sync([]), this.bottom = new ay(ee.view, !1, Pe.bottomContainer)), this.top.syncClasses(), this.bottom … [truncated]
+         let Ne = ee.state.facet(eY);
+ ... (68 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L6391-L6395` → after: `L13400-L13505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R13400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L13400-L13505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/369.js#L13400-L13505) · [Before (L6391-L6395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/369.js#L6391-L6395)

```diff
- /**
-  * Evaluates JavaScript code and executes it.
-  * @param x A String value that contains valid JavaScript code.
-  */
- declare function eval(x: string): any;
+     function PY(ee, Pe) {
+       let Ne, qe = new Promise((ee => Ne = ee)),
+         ye = ee => function(ee, Pe, Ne) {
+           let Me = Pe.content ? Pe.content(ee, (() => Ye(null))) : null;
+           if (!Me) {
+             if (Me = (0, xe.e)("form"), Pe.input) {
+               let ee = (0, xe.e)("input", Pe.input);
+               /^(text|password|number|email|tel|url)$/.test(ee.type) && ee.classList.add("cm-textfield"), ee.name || (ee.name = "input"), Me.appendChild((0, xe.e)("label", (Pe.label || "") + ": ", ee))
+             } else Me.appendChild(document.createTextNode(Pe.label || ""));
+             Me.appendChild(document.createTextNode(" ")), Me.appendChild((0, xe.e)("button", {
+               class: "cm-button",
+               type: "submit"
+             }, Pe.submitLabel || "OK"))
+           }
+           let qe = "FORM" == Me.nodeName ? [Me] : Me.querySelectorAll("form");
+           for (let te = 0; te < qe.length; te++) {
+ ... (90 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L6397-L6402` → after: `L13507-L13594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R13507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L13507-L13594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/369.js#L13507-L13594) · [Before (L6397-L6402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/369.js#L6397-L6402)

```diff
- interface ErrorConstructor {
-     /**
-      * Indicates whether the argument provided is a built-in Error instance or not.
-      */
-     isError(error: unknown): error is Error;
- }
+     function RY(ee) {
+       let Pe = [LY];
+       return ee && !1 === ee.fixed && Pe.push(xY.of(!0)), Pe
+     }
+     const LY = OP.fromClass(class {
+       constructor(ee) {
+         this.view = ee, this.domAfter = null, this.prevViewport = ee.viewport, this.dom = document.createElement("div"), this.dom.className = "cm-gutters cm-gutters-before", this.dom.setAttribute("aria-hidden", "true"), this.dom.style.minHeight = this.view.contentHeight / this.vi … [truncated]
+         for (let Pe of this.gutters) "after" == Pe.config.side ? this.getDOMAfter().appendChild(Pe.dom) : this.dom.appendChild(Pe.dom);
+         this.fixed && (this.dom.style.position = "sticky"), this.syncGutters(!1), ee.scrollDOM.insertBefore(this.dom, ee.contentDOM)
+       }
+       getDOMAfter() {
+         return this.domAfter || (this.domAfter = document.createElement("div"), this.domAfter.className = "cm-gutters cm-gutters-after", this.domAfter.setAttribute("aria-hidden", "true"), this.domAfter.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.domA … [truncated]
+       }
+       update(ee) {
+         if (this.updateGutters(ee)) {
+           let Pe = this.prevViewport,
+ ... (72 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L6404-L6410` → after: `L13596-L17140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R13596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L13596-L17140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/369.js#L13596-L17140) · [Before (L6404-L6410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/369.js#L6404-L6410)

```diff
- interface Math {
-     /**
-      * Returns the nearest half precision float representation of a number.
-      * @param x A numeric expression.
-      */
-     f16round(x: number): number;
- }`
+     function mY(ee) {
+       return Array.isArray(ee) ? ee : [ee]
+     }
+ 
+     function hY(ee, Pe, Ne) {
+       for (; ee.value && ee.from <= Ne;) ee.from == Ne && Pe.push(ee.value), ee.next()
+     }
+     class uY {
+       constructor(ee, Pe, Ne) {
+         this.gutter = ee, this.height = Ne, this.i = 0, this.cursor = Me.H.iter(ee.markers, Pe.from)
+       }
+       addElement(ee, Pe, Ne) {
+         let {
+           gutter: Me
+         } = this, qe = (Pe.top - this.height) / ee.scaleY, ye = Pe.height / ee.scaleY;
+         if (this.i == Me.elements.length) {
+ ... (3529 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L6412` → after: `L17142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R17142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L17142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/369.js#L17142) · [Before (L6412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/369.js#L6412)

```diff
-   55551: (OO, DO, MO) => {
+   55072: (ee, Pe, Ne) => {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L6414` → after: `L17144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R17144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L17144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/369.js#L17144) · [Before (L6414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/369.js#L6414)

```diff
-       d: () => TO
+       e: () => Ye
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L6416-L7448` → after: `L17146-L17228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R17146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L17146-L17228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/369.js#L17146-L17228) · [Before (L6416-L7448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/369.js#L6416-L7448)

```diff
-     const TO = String.raw`import type {
- 	GameApi,
- 	Console,
- 	EntityId,
- 	Pos,
- 	LifeformId,
- 	PlayerId,
- 	PlayerDbId,
- 	LifeformBodyPart,
- 	PlayerAttemptDamageOtherPlayerOpts,
- 	HittingSoundOverride,
- 	DamageCause,
- 	ItemName,
- 	EnchantmentAttributes,
- 	EnchantmentPerk,
- 	EnchantmentTier,
- ... (1017 more removed lines; see GitHub link above)
+     const Me = "undefined" == typeof Symbol ? "__\u037c" : Symbol.for("\u037c"),
+       qe = "undefined" == typeof Symbol ? "__styleSet" + Math.floor(1e8 * Math.random()) : Symbol("styleSet"),
+       ye = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : {};
+     class Ye {
+       constructor(ee, Pe) {
+         this.rules = [];
+         let {
+           finish: Ne
+         } = Pe || {};
+ 
+         function Me(ee) {
+           return /^@/.test(ee) ? [ee] : ee.split(/,\s*/)
+         }
+ 
+         function qe(ee, Pe, ye, Ye) {
+           let te = [],
+ ... (67 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/370.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/370.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87)

#### 1. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L4-L9` → after: `L4-L1309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L4-L1309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/370.js#L4-L1309) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/370.js#L4-L9)

```diff
-   55562: (OO, DO, MO) => {
-     function TO() {
-       return TO = Object.assign ? Object.assign.bind() : function(OO) {
-         for (var DO = 1; DO < arguments.length; DO++) {
-           var MO = arguments[DO];
-           for (var TO in MO)({}).hasOwnProperty.call(MO, TO) && (OO[TO] = MO[TO])
+   55060: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       e: () => XP,
+       i: () => ve,
+       ChangeSet: () => pe,
+       m: () => DP,
+       q: () => ge,
+       u: () => AP,
+       y: () => Be,
+       B: () => Je,
+       D: () => qP,
+       H: () => gP,
+       E: () => GP,
+       I: () => UP,
+       L: () => FP,
+       M: () => ae,
+ ... (1290 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L12` → after: `L1312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R1312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L1312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/370.js#L1312) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/370.js#L12)

```diff
-       }, TO.apply(null, arguments)
+       }
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L14-L18` → after: `L1314-L1439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R1314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L1314-L1439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/370.js#L1314-L1439) · [Before (L14-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/370.js#L14-L18)

```diff
-     MO.d(DO, {
-       b: () => gO,
-       d: () => uO
-     });
-     var SO = !1;
+     FP.reconfigure = FP.define(), FP.appendConfig = FP.define();
+     class SP {
+       constructor(ee, Pe, Ne, Me, qe, ye) {
+         this.startState = ee, this.changes = Pe, this.selection = Ne, this.effects = Me, this.annotations = qe, this.scrollIntoView = ye, this._doc = null, this._state = null, Ne && Ge(Ne, Pe.newLength), qe.some((ee => ee.type == SP.time)) || (this.annotations = qe.concat(SP.time … [truncated]
+       }
+       static create(ee, Pe, Ne, Me, qe, ye) {
+         return new SP(ee, Pe, Ne, Me, qe, ye)
+       }
+       get newDoc() {
+         return this._doc || (this._doc = this.changes.apply(this.startState.doc))
+       }
+       get newSelection() {
+         return this.selection || this.startState.selection.map(this.changes)
+       }
+       get state() {
+         return this._state || this.startState.applyTransaction(this), this._state
+ ... (110 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L20` → after: `L1441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R1441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L1441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/370.js#L1441) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/370.js#L20)

```diff
-       SO = "undefined" !== typeof localStorage
+       vP = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L22-L87` → after: `L1443-L1457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R1443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L1443-L1457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/370.js#L1443-L1457) · [Before (L22-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/370.js#L22-L87)

```diff
-     var HO = "undefined" !== typeof process,
-       IO = SO && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || HO && {
-         NODE_ENV: "production",
-         PUBLIC_URL: "",
-         WDS_SOCKET_HOST: void 0,
-         WDS_SOCKET_PATH: void 0,
-         WDS_SOCKET_PORT: void 0,
-         FAST_REFRESH: !0,
-         REACT_APP_DEV_URLS: "false"
-       }.DEBUG ? console.log : function(OO) {
-         return ""
-       };
- 
-     function uO(OO, DO, MO, SO, HO) {
-       void 0 === SO && (SO = {});
-       var IO = TO({}, QO(MO), SO),
- ... (50 more removed lines; see GitHub link above)
+ 
+     function pP(ee) {
+       return Pe => {
+         if (!/\S/.test(Pe)) return DP.Space;
+         if (function(ee) {
+             if (vP) return vP.test(ee);
+             for (let Pe = 0; Pe < ee.length; Pe++) {
+               let Ne = ee[Pe];
+               if (/\w/.test(Ne) || Ne > "\x80" && (Ne.toUpperCase() != Ne.toLowerCase() || JP.test(Ne))) return !0
+             }
+             return !1
+           }(Pe)) return DP.Word;
+         for (let Ne = 0; Ne < ee.length; Ne++)
+           if (Pe.indexOf(ee[Ne]) > -1) return DP.Word;
+         return DP.Other
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L89-L114` → after: `L1459-L1613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R1459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L1459-L1613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/370.js#L1459-L1613) · [Before (L89-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/370.js#L89-L114)

```diff
-       return {
-         name: "vfs",
-         sys: OO,
-         languageService: gO,
-         getSourceFile: function(OO) {
-           var DO;
-           return null == (DO = gO.getProgram()) ? void 0 : DO.getSourceFile(OO)
-         },
-         createFile: function(OO, DO) {
-           aO(MO.createSourceFile(OO, DO, IO.target, !1))
-         },
-         updateFile: function(OO, DO, TO) {
-           var SO = gO.getProgram().getSourceFile(OO);
-           if (!SO) throw new Error("Did not find a source file for " + OO);
-           var HO = SO.text,
-             IO = null != TO ? TO : MO.createTextSpan(0, HO.length),
- ... (10 more removed lines; see GitHub link above)
+     }
+     class AP {
+       constructor(ee, Pe, Ne, Me, qe, ye) {
+         this.config = ee, this.doc = Pe, this.selection = Ne, this.values = Me, this.status = ee.statusTemplate.slice(), this.computeSlot = qe, ye && (ye._state = this);
+         for (let Ye = 0; Ye < this.config.dynamicSlots.length; Ye++) sP(this, Ye << 1);
+         this.computeSlot = null
+       }
+       field(ee) {
+         let Pe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           Ne = this.config.address[ee.id];
+         if (null != Ne) return sP(this, Ne), QP(this, Ne);
+         if (Pe) throw new RangeError("Field is not present in this state")
+       }
+       update() {
+         for (var ee = arguments.length, Pe = new Array(ee), Ne = 0; Ne < ee; Ne++) Pe[Ne] = arguments[Ne];
+         return zP(this, Pe, !0)
+ ... (139 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L119-L120` → after: `L1624-L1657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R1624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L1624-L1657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/370.js#L1624-L1657) · [Before (L119-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/370.js#L119-L120)

```diff
-     function kO(OO) {
-       throw new Error("Method '" + OO + "' is not implemented.")
+     function nP(ee, Pe) {
+       let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
+         Me = {};
+       for (let qe of ee)
+         for (let ee of Object.keys(qe)) {
+           let Pe = qe[ee],
+             ye = Me[ee];
+           if (void 0 === ye) Me[ee] = Pe;
+           else if (ye === Pe || void 0 === Pe);
+           else {
+             if (!Object.hasOwnProperty.call(Ne, ee)) throw new Error("Config merge conflict for field " + ee);
+             Me[ee] = Ne[ee](ye, Pe)
+           }
+         }
+       for (let qe in Pe) void 0 === Me[qe] && (Me[qe] = Pe[qe]);
+       return Me
+ ... (18 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L124-L128` → after: `L1661-L1669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R1661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L1661-L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/370.js#L1661-L1669) · [Before (L124-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/370.js#L124-L128)

```diff
-       return function() {
-         for (var MO = arguments.length, TO = new Array(MO), SO = 0; SO < MO; SO++) TO[SO] = arguments[SO];
-         var HO = DO.apply(void 0, TO),
-           uO = "string" === typeof HO ? HO.slice(0, 80) + "..." : HO;
-         return IO.apply(void 0, ["> " + OO].concat(TO)), IO("< " + uO), HO
+       return ee == Pe || ee.constructor == Pe.constructor && ee.eq(Pe)
+     }
+     UP.prototype.startSide = UP.prototype.endSide = 0, UP.prototype.point = !1, UP.prototype.mapMode = Je.TrackDel;
+     class EP {
+       constructor(ee, Pe, Ne) {
+         this.from = ee, this.to = Pe, this.value = Ne
+       }
+       static create(ee, Pe, Ne) {
+         return new EP(ee, Pe, Ne)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L150-L195` → after: `L1673-L1846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R1673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L1673-L1846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/370.js#L1673-L1846) · [Before (L150-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/370.js#L150-L195)

```diff
-     function gO(OO) {
-       return {
-         args: [],
-         createDirectory: function() {
-           return kO("createDirectory")
-         },
-         directoryExists: aO("directoryExists", (function(DO) {
-           return Array.from(OO.keys()).some((function(OO) {
-             return OO.startsWith(DO)
-           }))
-         })),
-         exit: function() {
-           return kO("exit")
-         },
-         fileExists: aO("fileExists", (function(DO) {
-           return OO.has(DO) || OO.has(LO(DO))
- ... (30 more removed lines; see GitHub link above)
+     function TP(ee, Pe) {
+       return ee.from - Pe.from || ee.value.startSide - Pe.value.startSide
+     }
+     class oP {
+       constructor(ee, Pe, Ne, Me) {
+         this.from = ee, this.to = Pe, this.value = Ne, this.ENe = Me
+       }
+       get length() {
+         return this.to[this.to.length - 1]
+       }
+       findIndex(ee, Pe, Ne) {
+         let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+           qe = Ne ? this.to : this.from;
+         for (let ye = Me, Ye = qe.length;;) {
+           if (ye == Ye) return ye;
+           let Me = ye + Ye >> 1,
+ ... (158 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L201-L218` → after: `L1904-L1954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R1904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L1904-L1954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/370.js#L1904-L1954) · [Before (L201-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/370.js#L201-L218)

```diff
-       var SO = new Map;
-       return {
-         compilerHost: TO({}, OO, {
-           getCanonicalFileName: function(OO) {
-             return OO
-           },
-           getDefaultLibFileName: function() {
-             return "/" + MO.getDefaultLibFileName(DO)
-           },
-           getNewLine: function() {
-             return OO.newLine
-           },
-           getSourceFile: function(TO, HO) {
-             var IO, uO;
-             return SO.get(TO) || (uO = MO.createSourceFile(TO, OO.readFile(TO), null != (IO = null != HO ? HO : DO.target) ? IO : QO(MO).target, !1), SO.set(uO.fileName, uO), uO)
-           },
- ... (2 more removed lines; see GitHub link above)
+       let Me = new Map;
+       for (let ye of ee)
+         for (let ee = 0; ee < ye.chunk.length; ee++) ye.chunk[ee].ENe <= 0 && Me.set(ye.chunk[ee], ye.chunkPos[ee]);
+       let qe = new Set;
+       for (let ye of Pe)
+         for (let ee = 0; ee < ye.chunk.length; ee++) {
+           let Pe = Me.get(ye.chunk[ee]);
+           null == Pe || (Ne ? Ne.mapPos(Pe) : Pe) != ye.chunkPos[ee] || (null === Ne || void 0 === Ne ? void 0 : Ne.touchesRange(Pe, Pe + ye.chunk[ee].length)) || qe.add(ye.chunk[ee])
+         }
+       return qe
+     }
+     class BP {
+       constructor(ee, Pe, Ne) {
+         let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+         this.layer = ee, this.skip = Pe, this.TNe = Ne, this.rank = Me
+       }
+ ... (35 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/371.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/371.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L4-L22973` → after: `L4-L6291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L4-L6291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/371.js#L4-L6291) · [Before (L4-L22973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/371.js#L4-L22973)

```diff
-   55583: (OO, DO, MO) => {
-     var TO = "/index.js",
-       SO = {};
-     (OO => {
-       var DO = Object.defineProperty,
-         SO = (Object.getOwnPropertyDescriptor, Object.getOwnPropertyNames, Object.prototype.hasOwnProperty, (OO, MO) => {
-           for (var TO in MO) DO(OO, TO, {
-             get: MO[TO],
-             enumerable: !0
-           })
-         }),
-         HO = {};
-       SO(HO, {
-         ANONYMOUS: () => o7,
-         AccessFlags: () => IH,
-         AssertionLevel: () => wM,
- ... (22954 more removed lines; see GitHub link above)
+   55132: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       c: () => Me
+     });
+     const Me = String.raw`interface Map<K, V> {
+     clear(): void;
+     /**
+      * @returns true if an element in the Map existed and has been removed, or false if the element does not exist.
+      */
+     delete(key: K): boolean;
+     /**
+      * Executes a provided function once per each key/value pair in the Map, in insertion order.
+      */
+     forEach(callbackfn: (value: V, key: K, map: Map<K, V>) => void, thisArg?: any): void;
+     /**
+      * Returns a specified element from the Map object. If the value that is associated to the provided key is an object, then you will get a reference to that object and any change made to that object will effectively modify it inside the Map.
+ ... (6272 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L22975-L22977` → after: `L6293-L6298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR6293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L6293-L6298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/371.js#L6293-L6298) · [Before (L22975-L22977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/371.js#L22975-L22977)

```diff
-       function tf(OO) {
-         return 321 === OO.kind
-       }
+ /**
+  * Make all properties in T required
+  */
+ type Required<T> = {
+     [P in keyof T]-?: T[P];
+ };
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L22979-L22981` → after: `L6300-L6305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR6300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L6300-L6305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/371.js#L6300-L6305) · [Before (L22979-L22981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/371.js#L22979-L22981)

```diff
-       function of(OO) {
-         return 323 === OO.kind
-       }
+ /**
+  * Make all properties in T readonly
+  */
+ type Readonly<T> = {
+     readonly [P in keyof T]: T[P];
+ };
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L22983-L22985` → after: `L6307-L6312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR6307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L6307-L6312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/371.js#L6307-L6312) · [Before (L22983-L22985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/371.js#L22983-L22985)

```diff
-       function vf(OO) {
-         return 324 === OO.kind
-       }
+ /**
+  * From T, pick a set of properties whose keys are in the union K
+  */
+ type Pick<T, K extends keyof T> = {
+     [P in K]: T[P];
+ };
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L22987-L22989` → after: `L6314-L6319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR6314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L6314-L6319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/371.js#L6314-L6319) · [Before (L22987-L22989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/371.js#L22987-L22989)

```diff
-       function Vf(OO) {
-         return 329 === OO.kind
-       }
+ /**
+  * Construct a type with a set of properties K of type T
+  */
+ type Record<K extends keyof any, T> = {
+     [P in K]: T;
+ };
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L22991-L22993` → after: `L6321-L6324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR6321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L6321-L6324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/371.js#L6321-L6324) · [Before (L22991-L22993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/371.js#L22991-L22993)

```diff
-       function bf(OO) {
-         return 331 === OO.kind
-       }
+ /**
+  * Exclude from T those types that are assignable to U
+  */
+ type Exclude<T, U> = T extends U ? never : T;
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L22995-L22997` → after: `L6326-L6329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR6326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L6326-L6329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/371.js#L6326-L6329) · [Before (L22995-L22997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/371.js#L22995-L22997)

```diff
-       function Gf(OO) {
-         return 333 === OO.kind
-       }
+ /**
+  * Extract from T those types that are assignable to U
+  */
+ type Extract<T, U> = T extends U ? T : never;
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L22999-L125586` → after: `L6331-L7448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR6331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L6331-L7448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/371.js#L6331-L7448) · [Before (L22999-L125586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/371.js#L22999-L125586)

```diff
-       function nf(OO) {
-         return 339 === OO.kind
-       }
- 
-       function ON(OO) {
-         return 334 === OO.kind
-       }
- 
-       function DN(OO) {
-         return 335 === OO.kind
-       }
- 
-       function MN(OO) {
-         return 336 === OO.kind
-       }
- 
- ... (102572 more removed lines; see GitHub link above)
+ /**
+  * Construct a type with the properties of T except for those in type K.
+  */
+ type Omit<T, K extends keyof any> = Pick<T, Exclude<keyof T, K>>;
+ 
+ type ArrayBufferLike = ArrayBufferTypes[keyof ArrayBufferTypes];
+ 
+ declare var NaN: number;
+ 
+ declare var Infinity: number;
+ 
+ /**
+  * Provides functionality common to all JavaScript objects.
+  */
+ declare var Object: ObjectConstructor;
+ 
+ ... (1102 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/372.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/372.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659)

#### 1. `bundles/preprod.bloxd.io/chunks/js/372.js` (Changed code · before: `L4` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659) · [After (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/372.js#L4-L13) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/372.js#L4)

```diff
-   55880: (OO, DO, MO) => {
+   55137: (ee, Pe, Ne) => {
+     function Me() {
+       return Me = Object.assign ? Object.assign.bind() : function(ee) {
+         for (var Pe = 1; Pe < arguments.length; Pe++) {
+           var Ne = arguments[Pe];
+           for (var Me in Ne)({}).hasOwnProperty.call(Ne, Me) && (ee[Me] = Ne[Me])
+         }
+         return ee
+       }, Me.apply(null, arguments)
+     }
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/372.js` (Changed code · before: `L6` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/372.js#L15-L16) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/372.js#L6)

```diff
-       collectImportedWorldCodePluginNames: () => aO
+       e: () => Re,
+       i: () => te
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/372.js` (Changed code · before: `L8-L11` → after: `L18-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659) · [After (L18-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/372.js#L18-L117) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/372.js#L8-L11)

```diff
-     var TO = MO(4232),
-       SO = MO(42254),
-       HO = MO(55583),
-       IO = MO.n(HO);
+     var qe = !1;
+     try {
+       qe = "undefined" !== typeof localStorage
+     } catch (me) {}
+     var ye = "undefined" !== typeof process,
+       Ye = qe && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || ye && {
+         NODE_ENV: "production",
+         PUBLIC_URL: "",
+         WDS_SOCKET_HOST: void 0,
+         WDS_SOCKET_PATH: void 0,
+         WDS_SOCKET_PORT: void 0,
+         FAST_REFRESH: !0,
+         REACT_APP_DEV_URLS: "false"
+       }.DEBUG ? console.log : function(ee) {
+         return ""
+       };
+ ... (84 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/372.js` (Changed code · before: `L14-L22` → after: `L120-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659) · [After (L120-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/372.js#L120-L197) · [Before (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/372.js#L14-L22)

```diff
-       return IO().isImportDeclaration(OO) && IO().isStringLiteral(OO.moduleSpecifier) && function(OO) {
-         const DO = OO.importClause;
-         if (!DO) return !0;
-         if (DO.isTypeOnly) return !1;
-         const MO = DO.namedBindings;
-         return !(MO && !IO().isNamespaceImport(MO)) || !!DO.name || MO.elements.some((OO => !OO.isTypeOnly))
-       }(OO) || IO().isExportDeclaration(OO) && OO.moduleSpecifier && IO().isStringLiteral(OO.moduleSpecifier) && function(OO) {
-         return !OO.isTypeOnly && (!OO.exportClause || !IO().isNamedExports(OO.exportClause) || 0 === OO.exportClause.elements.length || OO.exportClause.elements.some((OO => !OO.isTypeOnly)))
-       }(OO) ? OO.moduleSpecifier.text : IO().isImportEqualsDeclaration(OO) && !OO.isTypeOnly && IO().isExternalModuleReference(OO.moduleReference) && OO.moduleReference.expression && IO().isStringLiteral(OO.moduleReference.expression) ? OO.moduleReference.expression.text : IO().i … [truncated]
+       throw new Error("Method '" + ee + "' is not implemented.")
+     }
+ 
+     function se(ee, Pe) {
+       return function() {
+         for (var Ne = arguments.length, Me = new Array(Ne), qe = 0; qe < Ne; qe++) Me[qe] = arguments[qe];
+         var ye = Pe.apply(void 0, Me),
+           te = "string" === typeof ye ? ye.slice(0, 80) + "..." : ye;
+         return Ye.apply(void 0, ["> " + ee].concat(Me)), Ye("< " + te), ye
+       }
+     }
+     var Qe = function(ee) {
+         return Me({}, ee.getDefaultCompilerOptions(), {
+           jsx: ee.JsxEmit.React,
+           strict: !0,
+           esModuleInterop: !0,
+ ... (62 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/372.js` (Changed code · before: `L26-L79` → after: `L201-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659) · [After (L201-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/372.js#L201-L231) · [Before (L26-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/372.js#L26-L79)

```diff
-       if (!DO.startsWith("./") && !DO.startsWith("../")) return;
-       const SO = ((OO.includes("/") ? OO.slice(0, OO.lastIndexOf("/") + 1) : "") + DO).split("/"),
-         HO = [];
-       for (const TO of SO)
-         if ("" !== TO && "." !== TO)
-           if (".." !== TO) HO.push(TO);
-           else {
-             if (0 === HO.length) return;
-             HO.pop()
-           } const IO = HO.join("/");
-       for (const uO of [IO, `${IO}.ts`, `${IO}.js`])
-         if (uO in MO && !(0, TO.n)(uO)) return uO
-     }
- 
-     function aO(OO) {
-       const DO = new Set,
- ... (38 more removed lines; see GitHub link above)
+       var qe = new Map;
+       return {
+         compilerHost: Me({}, ee, {
+           getCanonicalFileName: function(ee) {
+             return ee
+           },
+           getDefaultLibFileName: function() {
+             return "/" + Ne.getDefaultLibFileName(Pe)
+           },
+           getNewLine: function() {
+             return ee.newLine
+           },
+           getSourceFile: function(Me, ye) {
+             var Ye, te;
+             return qe.get(Me) || (te = Ne.createSourceFile(Me, ee.readFile(Me), null != (Ye = null != ye ? ye : Pe.target) ? Ye : Qe(Ne).target, !1), qe.set(te.fileName, te), te)
+           },
+ ... (15 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/373.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/373.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35)

#### 1. `bundles/preprod.bloxd.io/chunks/js/373.js` (Changed code · before: `L4-L32` → after: `L4-L113816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35) · [After (L4-L113816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/373.js#L4-L113816) · [Before (L4-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/373.js#L4-L32)

```diff
-   55642: (OO, DO, MO) => {
-     MO.r(DO), MO.d(DO, {
-       default: () => sO
-     });
-     var TO = MO(63),
-       SO = MO(7660),
-       HO = MO(2236),
-       IO = MO(1348),
-       uO = MO.n(IO),
-       kO = MO(1940),
-       aO = MO(1489),
-       QO = MO(7641),
-       LO = MO(7694),
-       gO = MO(7651),
-       zO = MO(7658),
-       EO = MO(1386);
- ... (13 more removed lines; see GitHub link above)
+   55151: (ee, Pe, Ne) => {
+     var Me = "/index.js",
+       qe = {};
+     (ee => {
+       var Pe = Object.defineProperty,
+         qe = (Object.getOwnPropertyDescriptor, Object.getOwnPropertyNames, Object.prototype.hasOwnProperty, (ee, Ne) => {
+           for (var Me in Ne) Pe(ee, Me, {
+             get: Ne[Me],
+             enumerable: !0
+           })
+         }),
+         ye = {};
+       qe(ye, {
+         ANONYMOUS: () => I5,
+         AccessFlags: () => Yy,
+         AssertionLevel: () => dN,
+ ... (113797 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/373.js` (Changed code · before: `L35-L95` → after: `L113819-L122568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35R113819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35) · [After (L113819-L122568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/373.js#L113819-L122568) · [Before (L35-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/373.js#L35-L95)

```diff
-       let MO = "";
-       const TO = [],
-         SO = "-" !== DO[0].marker ? "ol" : "ul";
-       for (const {
-           indent: HO,
-           content: IO
-         }
-         of DO) {
-         for (; TO.length > 0 && HO < TO[TO.length - 1];) MO += `</${SO}></li>`, TO.pop();
-         (0 === TO.length || HO > TO[TO.length - 1]) && (TO.length > 0 && (MO = MO.replace(/<\/li>$/, "")), MO += `<${SO} class="DocsList">`, TO.push(HO)), MO += `<li class="DocsListItem">${IO}</li>`
-       }
-       for (; TO.length > 0;) MO += `</${SO}>`, TO.pop(), TO.length > 0 && (MO += "</li>");
-       return MO
-     }
-     QO.e.registerLanguage("javascript", gO.c), QO.e.registerLanguage("typescript", zO.e);
- 
- ... (45 more removed lines; see GitHub link above)
+ 
+       function fHe(ee, Pe, Ne, Me) {
+         const qe = HM.checkDefined(IHe.SmartIndenter.getContainingList(Me, Ne)),
+           ye = Jm(qe, Me);
+         HM.assert(-1 !== ye), 1 !== qe.length ? (HM.assert(!Pe.has(Me), "Deleting a node twice"), Pe.add(Me), ee.deleteRange(Ne, {
+           pos: nHe(Ne, Me),
+           end: ye === qe.length - 1 ? DHe(Ne, Me, {}) : UHe(Ne, Me, qe[ye - 1], qe[ye + 1])
+         })) : CHe(ee, Ne, Me)
+       }(ee => {
+         function Pe(ee, Pe, Ne) {
+           if (Ne.parent.name) {
+             const Me = HM.checkDefined(F3(Pe, Ne.pos - 1));
+             ee.deleteRange(Pe, {
+               pos: Me.getStart(Pe),
+               end: Ne.end
+             })
+ ... (8734 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/373.js` (Changed code · before: `L97-L112` → after: `L122570-L124395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35R122570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35) · [After (L122570-L124395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/373.js#L122570-L124395) · [Before (L97-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/373.js#L97-L112)

```diff
-       },
-       sO = (0, TO.memo)((function(OO) {
-         var DO, MO, IO, gO, zO, sO, AO;
-         let {
-           popOutDocs: RO,
-           hideDocs: jO,
-           tutorialEnabled: eO
-         } = OO;
-         const [yO, iO] = (0, TO.useState)(SO.c[0].id), YO = (0, TO.useRef)(null), WO = (0, TO.useRef)(null), [fO, NO] = (0, TO.useState)(""), [lO, dO] = (0, TO.useState)(0), [qO, hO] = (0, TO.useState)(null), [rO, cO] = (0, TO.useState)(!1), [JO, BO] = (0, TO.useState)(160), mO = … [truncated]
-         (0, TO.useEffect)((() => {
-           VO && fO.length > 0 && (NO(""), vO((OO => OO + 1)))
-         }), [VO, fO]);
-         const bO = fO.length > 0,
-           GO = (0, TO.useMemo)((() => function(OO) {
-             if (!OO) return [];
-             const DO = OO.toLowerCase(),
+         return 1 === te.size ? VP(te.values()) : te;
+ 
+         function me(ee, Pe) {
+           const Ne = ye(ee, Pe);
+           if (!Ne || !Ye) return Ne;
+           for (const Me of Ne) Ye(Me, (Pe => {
+             const Ne = se.getOriginalLocationEnsuringConfiguredProject(ee, Pe);
+             if (!Ne) return;
+             const Me = se.getScriptInfo(Ne.fileName);
+             for (const ee of Me.containingProjects) ee.isOrphan() || te.has(ee) || le.enqueue({
+               project: ee,
+               location: Ne
+             });
+             const qe = se.getSymlinkedProjects(Me);
+             qe && qe.forEach(((ee, Pe) => {
+               for (const Me of ee) Me.isOrphan() || te.has(Me) || le.enqueue({
+ ... (1810 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/373.js` (Changed code · before: `L114-L129` → after: `L124397-L124420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35R124397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35) · [After (L124397-L124420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/373.js#L124397-L124420) · [Before (L114-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/373.js#L114-L129)

```diff
-             for (const TO of SO.c) {
-               const OO = TO.content.toLowerCase();
-               let SO = 0,
-                 HO = -1,
-                 IO = 0,
-                 uO = OO.indexOf(DO, IO);
-               for (; - 1 !== uO;) - 1 === HO && (HO = uO), SO++, IO = uO + DO.length, uO = OO.indexOf(DO, IO);
-               if (0 === SO) continue;
-               const kO = Math.max(0, HO - 40),
-                 aO = Math.min(TO.content.length, HO + DO.length + 40),
-                 QO = (kO > 0 ? "..." : "") + TO.content.slice(kO, aO).replace(/\n/g, " ") + (aO < TO.content.length ? "..." : "");
-               MO.push({
-                 doc: TO,
-                 matchCount: SO,
-                 snippet: QO
-               })
+             return this.projectService.loadAncestorProjectTree(), this.projectService.forEachEnabledProject((ee => {
+               const Pe = ee.getLanguageService().getEditsForFileRename(Ne, Me, qe, ye),
+                 le = [];
+               for (const Ne of Pe) Ye.has(Ne.fileName) || (te.push(Ne), le.push(Ne.fileName));
+               for (const Ne of le) Ye.add(Ne)
+             })), Pe ? te.map((ee => this.mapTextChangeToCodeEdit(ee))) : te
+           }
+           getCodeFixes(ee, Pe) {
+             const {
+               file: Ne,
+               project: Me
+             } = this.getFileAndProject(ee), qe = Me.getScriptInfoForNormalizedPath(Ne), {
+               startPosition: ye,
+               endPosition: Ye
+             } = this.getStartAndEndPosition(ee, qe);
+             let te;
+ ... (8 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/373.js` (Changed code · before: `L131-L150` → after: `L124422-L124532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35R124422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35) · [After (L124422-L124532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/373.js#L124422-L124532) · [Before (L131-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/373.js#L131-L150)

```diff
-             return MO.sort(((OO, DO) => DO.matchCount - OO.matchCount)), MO
-           }(fO)), [fO]),
-           nO = bO ? null !== (DO = null !== (MO = null === (IO = GO.find((OO => OO.doc.id === yO))) || void 0 === IO ? void 0 : IO.doc) && void 0 !== MO ? MO : null === (gO = GO[0]) || void 0 === gO ? void 0 : gO.doc) && void 0 !== DO ? DO : null : null !== (zO = SO.c.find((OO => … [truncated]
-           {
-             t: OD
-           } = (0, aO.E)(),
-           DD = OD("codeEditor:copySnippet"),
-           MD = (0, TO.useMemo)((() => nO ? function(OO, DO, MO, TO) {
-             let SO = DO;
-             SO = SO.replace(/\r\n/g, "\n");
-             const HO = [];
-             SO = SO.replace(/```(\w*)\n([\s\S]*?)```/g, ((OO, DO, TO) => {
-               const SO = HO.length;
-               let IO = PO(TO);
-               try {
-                 IO = QO.e.highlight(TO.trimEnd(), {
- ... (4 more removed lines; see GitHub link above)
+             return Pe ? te.map((ee => this.mapCodeFixAction(ee))) : te
+           }
+           getCombinedCodeFix(ee, Pe) {
+             let {
+               scope: Ne,
+               fixId: Me
+             } = ee;
+             HM.assert("file" === Ne.type);
+             const {
+               file: qe,
+               project: ye
+             } = this.getFileAndProject(Ne.args), Ye = ye.getLanguageService().getCombinedCodeFix({
+               type: "file",
+               fileName: qe
+             }, Me, this.getFormatOptions(qe), this.getPreferences(qe));
+             return Pe ? {
+ ... (95 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/373.js` (Changed code · before: `L152-L162` → after: `L124534-L124763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35R124534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35) · [After (L124534-L124763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/373.js#L124534-L124763) · [Before (L152-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/373.js#L152-L162)

```diff
-               return HO.push(`<div class="DocsCodeBlockRow"><pre class="DocsCodeBlock" data-lang="${DO}"><code>${IO}</code></pre>${XO(MO,"DocsCopyBlock")}</div>`), `\0PLACEHOLDER_${SO}\0`
-             })), SO = SO.replace(/(`{1,2})([^\n]+?)\1(?!`)/g, ((DO, TO, SO) => {
-               const IO = HO.length,
-                 uO = 2 === TO.length ? SO.replace(/^ (.*) $/, "$1") : SO;
-               let kO = PO(uO);
-               try {
-                 "apiReference" !== OO && "callbacks" !== OO || (kO = QO.e.highlight(uO.trimEnd().replaceAll("\\|", "|"), {
-                   language: "typescript"
-                 }).value)
-               } catch (aO) {
-                 console.warn("Could not highlight documentation snippet", aO)
+             }(ee)
+           }
+           convertTextChangeToCodeEdit(ee, Pe) {
+             return {
+               start: Pe.positionToLineOffset(ee.span.start),
+               end: Pe.positionToLineOffset(ee.span.start + ee.span.length),
+               ft: ee.ft ? ee.ft : ""
+             }
+           }
+           getBraceMatching(ee, Pe) {
+             const {
+               file: Ne,
+               languageService: Me
+             } = this.getFileAndLanguageServiceForSyntacticOperation(ee), qe = this.projectService.getScriptInfoForNormalizedPath(Ne), ye = this.oV(ee, qe), Ye = Me.getBraceMatchingAtPosition(Ne, ye);
+             return Ye ? Pe ? Ye.map((ee => PZe(ee, qe))) : Ye : void 0
+           }
+ ... (214 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/373.js` (Changed code · before: `L164-L170` → after: `L124765-L124783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35R124765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35) · [After (L124765-L124783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/373.js#L124765-L124783) · [Before (L164-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/373.js#L164-L170)

```diff
-               return HO.push(`<span class="DocsInlineCodeRow"><code class="DocsInlineCode">${kO}</code>${XO(MO,"DocsCopyInline")}</span>`), `\0PLACEHOLDER_${IO}\0`
-             })), SO = PO(SO), SO = SO.replace(/^#### (.+)$/gm, '<h4 class="DocsH4">$1</h4>'), SO = SO.replace(/^### (.+)$/gm, '<h3 class="DocsH3">$1</h3>'), SO = SO.replace(/^## (.+)$/gm, '<h2 class="DocsH2">$1</h2>'), SO = SO.replace(/^# (.+)$/gm, '<h1 class="DocsH1">$1</h1>'),  … [truncated]
-             for (let IO = 0; IO < HO.length; IO++) SO = SO.replace(`\0PLACEHOLDER_${IO}\0`, HO[IO]);
-             if (TO) {
-               const OO = PO(TO).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
-                 DO = new RegExp(OO, "gi");
-               SO = SO.replace(/([^<>]+)(?=<|$)/g, (OO => OO.replace(DO, (OO => `<mark class="DocsHighlight">${OO}</mark>`))))
+               null == (qe = Pq) || qe.instant(Pq.Phase.Session, "response", {
+                 seq: Qe.seq,
+                 command: Qe.command,
+                 success: !!ye
+               }), ye ? this.doOutput(ye, Qe.command, Qe.seq, !0, te) : Ye && this.doOutput(void 0, Qe.command, Qe.seq, !1, te, "No content available.")
+             } catch (Le) {
+               if (null == (ye = Pq) || ye.popAll(), Le instanceof Aq) return null == (Ye = Pq) || Ye.instant(Pq.Phase.Session, "commandCanceled", {
+                 seq: null == Qe ? void 0 : Qe.seq,
+                 command: null == Qe ? void 0 : Qe.command
+               }), void this.doOutput({
+                 canceled: !0
+               }, Qe.command, Qe.seq, !0, this.performanceData);
+               this.logErrorWorker(Le, this.toStringMessage(ee), xe), null == (te = Pq) || te.instant(Pq.Phase.Session, "commandError", {
+                 seq: null == Qe ? void 0 : Qe.seq,
+                 command: null == Qe ? void 0 : Qe.command,
+                 message: Le.message
+ ... (3 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/373.js` (Changed code · before: `L173-L225` → after: `L124792-L125357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35R124792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35) · [After (L124792-L125357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/373.js#L124792-L125357) · [Before (L173-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/373.js#L173-L225)

```diff
-           }(nO.id, nO.content, DD, bO ? fO : void 0) : ""), [nO, DD, bO, fO]);
-         (0, TO.useEffect)((() => {
-           const OO = WO.current;
-           if (!OO) return;
-           const DO = OO => {
-             var DO, MO, TO, SO, HO;
-             const IO = null === (DO = (MO = OO.target).closest) || void 0 === DO ? void 0 : DO.call(MO, ".DocsCopyButton");
-             if (!IO) return;
-             OO.preventDefault(), OO.stopPropagation();
-             const uO = null !== (TO = null === (SO = IO.parentElement) || void 0 === SO || null === (HO = SO.querySelector("code")) || void 0 === HO ? void 0 : HO.textContent) && void 0 !== TO ? TO : "";
-             navigator.clipboard.writeText(uO.trimEnd()).then((() => {
-               IO.classList.add("Copied"), setTimeout((() => {
-                 IO.classList.remove("Copied")
-               }), 1500)
-             })).catch((OO => {
-               console.warn("Could not copy documentation code", OO)
- ... (37 more removed lines; see GitHub link above)
+           }
+           getFormatOptions(ee) {
+             return this.projectService.getFormatCodeOptions(ee)
+           }
+           getPreferences(ee) {
+             return this.projectService.getPreferences(ee)
+           }
+           getHostFormatOptions() {
+             return this.projectService.getHostFormatCodeOptions()
+           }
+           getHostPreferences() {
+             return this.projectService.getHostPreferences()
+           }
+         };
+ 
+       function eZe(ee) {
+ ... (550 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/373.js` (Changed code · before: `L227-L233` → after: `L125359-L125384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35R125359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35) · [After (L125359-L125384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/373.js#L125359-L125384) · [Before (L227-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/373.js#L227-L233)

```diff
-             const MO = Array.from((null === (DO = WO.current) || void 0 === DO ? void 0 : DO.querySelectorAll(".DocsH2, .DocsH3")) || []).find((DO => {
-               var MO;
-               return null === (MO = DO.textContent) || void 0 === MO ? void 0 : MO.includes(OO)
-             }));
-             MO && MO.scrollIntoView({
-               block: "start",
-               behavior: "smooth"
+             return L1.validatePackageName(ee) === L1.NameValidationResult.Ok && (this.requestedRegistry || (this.requestedRegistry = !0, this.installer.send({
+               kind: "typesRegistry"
+             })), !!(null == (Pe = this.typesRegistryCache) ? void 0 : Pe.has(ee)))
+           }
+           installPackage(ee) {
+             this.packageInstallId++;
+             const Pe = {
+                 kind: "installPackage",
+                 ...ee,
+                 id: this.packageInstallId
+               },
+               Ne = new Promise(((ee, Pe) => {
+                 (this.packageInstalledPromise ?? (this.packageInstalledPromise = new Map)).set(this.packageInstallId, {
+                   resolve: ee,
+                   reject: Pe
+                 })
+ ... (10 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/373.js` (Changed code · before: `L235-L236` → after: `L125386-L125391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35R125386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35) · [After (L125386-L125391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/373.js#L125386-L125391) · [Before (L235-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/373.js#L235-L236)

```diff
-           }), [WO]),
-           kD = (0, TO.useCallback)((OO => {
+           }
+           enqueueInstallTypingsRequest(ee, Pe, Ne) {
+             const Me = ZVe(ee, Pe, Ne);
+             this.logger.hasLevel(3) && this.logger.info(`TIAdapter:: Scheduling throttled operation:${D1(Me)}`), this.activeRequestCount < this.maxActiveRequestCount ? this.scheduleRequest(Me) : (this.logger.hasLevel(3) && this.logger.info(`TIAdapter:: Deferring request for: ${Me … [truncated]
+           }
+           handleMessage(ee) {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/373.js` (Changed code · before: `L238-L411` → after: `L125393-L125429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35R125393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35) · [After (L125393-L125429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/373.js#L125393-L125429) · [Before (L238-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/373.js#L238-L411)

```diff
-             const TO = null !== (DO = null === (MO = YO.current) || void 0 === MO ? void 0 : MO.clientWidth) && void 0 !== DO ? DO : window.innerWidth,
-               SO = Math.max(120, TO - 200);
-             return Math.min(Math.max(OO, 120), SO)
-           }), []),
-           aD = (0, TO.useCallback)((() => {
-             var OO;
-             mO.current && (mO.current = !1, null === (OO = YO.current) || void 0 === OO || OO.classList.remove("DocsSidebarResizing"))
-           }), []),
-           QD = (0, TO.useCallback)((OO => {
-             var DO;
-             OO.preventDefault(), mO.current = !0, null === (DO = YO.current) || void 0 === DO || DO.classList.add("DocsSidebarResizing")
-           }), []);
-         (0, TO.useEffect)((() => {
-           const OO = YO.current,
-             DO = OO => {
-               if (!mO.current || !YO.current) return;
- ... (158 more removed lines; see GitHub link above)
+             switch (this.logger.hasLevel(3) && this.logger.info(`TIAdapter:: Received response:${D1(ee)}`), ee.kind) {
+               case d1:
+                 this.typesRegistryCache = new Map(Object.entries(ee.typesRegistry));
+                 break;
+               case X1: {
+                 const Me = null == (Pe = this.packageInstalledPromise) ? void 0 : Pe.get(ee.id);
+                 HM.assertIsDefined(Me, "Should find the promise for package install"), null == (Ne = this.packageInstalledPromise) || Ne.delete(ee.id), ee.success ? Me.resolve({
+                   successMessage: ee.message
+                 }) : Me.reject(ee.message), this.projectService.updateTypingsForProject(ee), this.event(ee, "setTypings");
+                 break
+               }
+               case S1: {
+                 const Pe = {
+                     message: ee.message
+                   },
+                   Ne = "typesInstallerInitializationFailed";
+ ... (21 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/373.js` (Changed code · before: `L413-L419` → after: `L125431-L125451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35R125431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35) · [After (L125431-L125451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/373.js#L125431-L125451) · [Before (L413-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/373.js#L413-L419)

```diff
-                     children: "\u25bc"
-                   })]
-                 }), (0, EO.jsx)("div", {
-                   className: "DocsContent",
-                   ref: WO,
-                   dangerouslySetInnerHTML: {
-                     __html: MD
+                     Ne = "telemetry";
+                   this.event(Pe, Ne)
+                 }
+                 const Pe = {
+                     eventId: ee.eventId,
+                     packages: ee.packagesToInstall,
+                     success: ee.installSuccess
+                   },
+                   Ne = "endInstallTypes";
+                 this.event(Pe, Ne);
+                 break
+               }
+               case H1:
+                 this.projectService.updateTypingsForProject(ee);
+                 break;
+               case u1:
+ ... (5 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/373.js` (Changed code · before: `L421-L426` → after: `L125453-L125586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35R125453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35) · [After (L125453-L125586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/373.js#L125453-L125586) · [Before (L421-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/373.js#L421-L426)

```diff
-                 })]
-               })]
-             })]
-           })
-         })
-       }))
+                   this.logger.hasLevel(3) && this.logger.info(`TIAdapter:: Skipping defunct request for: ${ee.projectName}`)
+                 }
+                 this.projectService.updateTypingsForProject(ee), this.event(ee, "setTypings");
+                 break;
+               case Z1:
+                 this.projectService.watchTypingLocations(ee)
+             }
+           }
+           scheduleRequest(Pe) {
+             this.logger.hasLevel(3) && this.logger.info(`TIAdapter:: Scheduling request for: ${Pe.projectName}`), this.activeRequestCount++, this.host.setTimeout((() => {
+               this.logger.hasLevel(3) && this.logger.info(`TIAdapter:: Sending request:${D1(Pe)}`), this.installer.send(Pe)
+             }), ee.requestDelayMillis, `${Pe.projectName}::${Pe.kind}`)
+           }
+         };
+       uZe.requestDelayMillis = 100;
+       var HZe = uZe,
+ ... (118 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/374.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/374.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936)

#### 1. `bundles/preprod.bloxd.io/chunks/js/374.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/374.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/374.js#L4-L6)

```diff
-   55865: (OO, DO, MO) => {
-     MO.r(DO), MO.d(DO, {
-       openSeasonPassRewardsCreditedPopup: () => IO
+   55434: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       collectImportedWorldCodePluginNames: () => se
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/374.js` (Changed code · before: `L8-L10` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/374.js#L8-L11) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/374.js#L8-L10)

```diff
-     var TO = MO(1804),
-       SO = MO(1809),
-       HO = MO(1386);
+     var Me = Ne(4256),
+       qe = Ne(42204),
+       ye = Ne(55151),
+       Ye = Ne.n(ye);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/374.js` (Changed code · before: `L13-L36` → after: `L14-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936) · [After (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/374.js#L14-L22) · [Before (L13-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/374.js#L13-L36)

```diff
-       TO.NotificationProvider.showCustomPopup({
-         body: DO => (0, HO.jsx)(SO.h, {
-           className: "SeasonPassRewardsCreditedPopup",
-           title: "seasonPass:rewardsCreditedTitle",
-           subtitle: "seasonPass:rewardsCreditedText",
-           confirm: {
-             text: "general:ok",
-             onClick: DO
-           },
-           children: (0, HO.jsx)("ul", {
-             className: "SeasonPassRewardsCreditedList",
-             children: OO.map((OO => {
-               let {
-                 name: DO,
-                 amount: MO
-               } = OO;
- ... (8 more removed lines; see GitHub link above)
+       return Ye().isImportDeclaration(ee) && Ye().isStringLiteral(ee.moduleSpecifier) && function(ee) {
+         const Pe = ee.importClause;
+         if (!Pe) return !0;
+         if (Pe.isTypeOnly) return !1;
+         const Ne = Pe.namedBindings;
+         return !(Ne && !Ye().isNamespaceImport(Ne)) || !!Pe.name || Ne.elements.some((ee => !ee.isTypeOnly))
+       }(ee) || Ye().isExportDeclaration(ee) && ee.moduleSpecifier && Ye().isStringLiteral(ee.moduleSpecifier) && function(ee) {
+         return !ee.isTypeOnly && (!ee.exportClause || !Ye().isNamedExports(ee.exportClause) || 0 === ee.exportClause.elements.length || ee.exportClause.elements.some((ee => !ee.isTypeOnly)))
+       }(ee) ? ee.moduleSpecifier.text : Ye().isImportEqualsDeclaration(ee) && !ee.isTypeOnly && Ye().isExternalModuleReference(ee.moduleReference) && ee.moduleReference.expression && Ye().isStringLiteral(ee.moduleReference.expression) ? ee.moduleReference.expression.text : Ye().i … [truncated]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/374.js` (Changed code · before: `L38` → after: `L24-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936) · [After (L24-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/374.js#L24-L79) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/374.js#L38)

```diff
-   }
+ 
+     function le(ee, Pe, Ne) {
+       if (!Pe.startsWith("./") && !Pe.startsWith("../")) return;
+       const qe = ((ee.includes("/") ? ee.slice(0, ee.lastIndexOf("/") + 1) : "") + Pe).split("/"),
+         ye = [];
+       for (const Me of qe)
+         if ("" !== Me && "." !== Me)
+           if (".." !== Me) ye.push(Me);
+           else {
+             if (0 === ye.length) return;
+             ye.pop()
+           } const Ye = ye.join("/");
+       for (const te of [Ye, `${Ye}.ts`, `${Ye}.js`])
+         if (te in Ne && !(0, Me.n)(te)) return te
+     }
+ 
+ ... (40 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/375.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/375.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/375.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/375.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/375.js#L4-L6)

```diff
-   55886: (OO, DO, MO) => {
-     MO.d(DO, {
-       ensureLocalBloxdTypes: () => XO
+   55223: (ee, Pe, Ne) => {
+     Ne.r(Pe), Ne.d(Pe, {
+       default: () => je
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/375.js` (Changed code · before: `L8-L17` → after: `L8-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a) · [After (L8-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/375.js#L8-L19) · [Before (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/375.js#L8-L17)

```diff
-     var TO = MO(7698),
-       SO = MO(55554),
-       HO = MO(55551),
-       IO = MO(42248),
-       uO = MO(42254),
-       kO = MO(42260);
-     const aO = JSON.stringify({
-       name: "@bloxd",
-       types: "index.d.ts"
-     }, null, "\t") + "\n";
+     var Me = Ne(64),
+       qe = Ne(7775),
+       ye = Ne(2327),
+       Ye = Ne(1373),
+       te = Ne.n(Ye),
+       le = Ne(1974),
+       se = Ne(1535),
+       Qe = Ne(7755),
+       xe = Ne(7807),
+       Re = Ne(7767),
+       Le = Ne(7773),
+       me = Ne(1411);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/375.js` (Changed code · before: `L20` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9aR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/375.js#L22) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/375.js#L20)

```diff
-       return OO.replace(/^\//, "")
+       return ee.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/375.js` (Changed code · before: `L24` → after: `L26-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9aR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a) · [After (L26-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/375.js#L26-L53) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/375.js#L24)

```diff
-       return QO((0, uO.t)(OO.name, "")).replace(/\/$/, "")
+       const Pe = [];
+       for (const ye of ee.split("\n")) {
+         const ee = ye.match(/^([ \t]*)([*-]|\d+\.)[ \t]+(.+)$/);
+         ee && Pe.push({
+           indent: ee[1].replace(/\t/g, "  ").length,
+           marker: ee[2],
+           content: ee[3]
+         })
+       }
+       let Ne = "";
+       const Me = [],
+         qe = "-" !== Pe[0].marker ? "ol" : "ul";
+       for (const {
+           indent: ye,
+           content: Ye
+         }
+ ... (12 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/375.js` (Changed code · before: `L27-L42` → after: `L56-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9aR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a) · [After (L56-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/375.js#L56-L70) · [Before (L27-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/375.js#L27-L42)

```diff
-     function gO(OO) {
-       return OO.typesVfsPath.slice(OO.typesVfsPath.lastIndexOf("/") + 1)
-     }
- 
-     function zO(OO) {
-       return JSON.stringify({
-         name: OO.specifier,
-         types: gO(OO)
-       }, null, "\t") + "\n"
-     }
-     async function EO(OO) {
-       let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
-       const MO = [];
-       for await (const [TO, SO] of OO.entries()) {
-         const OO = DO ? `${DO}/${TO}` : TO;
-         "directory" !== SO.kind ? MO.push(OO) : MO.push(...await EO(SO, OO))
+     function Xe(ee, Pe) {
+       const Ne = [],
+         Me = ee.toLowerCase(),
+         qe = Pe.toLowerCase();
+       let ye = 0;
+       for (; ye < ee.length;) {
+         const Ye = Me.indexOf(qe, ye);
+         if (-1 === Ye) {
+           Ne.push(ee.slice(ye));
+           break
+         }
+         Ye > ye && Ne.push(ee.slice(ye, Ye)), Ne.push((0, me.jsx)("mark", {
+           className: "DocsHighlight",
+           children: ee.slice(Ye, Ye + Pe.length)
+         }, Ye)), ye = Ye + Pe.length
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/375.js` (Changed code · before: `L46-L90` → after: `L74-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9aR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a) · [After (L74-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/375.js#L74-L83) · [Before (L46-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/375.js#L46-L90)

```diff
-     async function PO(OO, DO, MO) {
-       const TO = LO(DO),
-         SO = await (0, kO.n)(OO, TO);
-       if (!SO) return;
-       const HO = new Set([gO(DO), "package.json"]);
-       if (MO)
-         for (const kO of Object.keys(DO.files)) HO.add(kO);
-       const IO = await EO(SO),
-         uO = new Set;
-       for (const LO of IO) {
-         if (HO.has(LO)) continue;
-         await (0, kO.F)(OO, `${TO}/${LO}`);
-         const DO = LO.split("/");
-         for (let OO = 1; OO < DO.length; OO++) uO.add(DO.slice(0, OO).join("/"))
-       }
-       const aO = [...uO].sort(((OO, DO) => DO.split("/").length - OO.split("/").length));
- ... (29 more removed lines; see GitHub link above)
+     var de = Ne(1874),
+       Ve = Ne(1847),
+       Fe = Ne(38633),
+       Se = Ne(38635);
+     const Ze = {
+         clientOptions: {
+           tabStep: "docsClientOptionsTab",
+           tabText: "codeEditor:tutorialClientOptionsTab",
+           pageStep: "docsClientOptions",
+           pageText: "codeEditor:tutorialClientOptions"
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/375.js` (Changed code · before: `L92-L108` → after: `L85-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9aR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a) · [After (L85-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/375.js#L85-L426) · [Before (L92-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/375.js#L92-L108)

```diff
-         include: ["./**/*.ts", "./**/*.js", "./**/*.d.ts"],
-         files: ["node_modules/@bloxd/globals.d.ts", "node_modules/@bloxd/lib.d.ts", ...MO]
-       }, null, "\t") + "\n"
-     }
-     async function XO(OO) {
-       let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
-       const MO = new Set(DO.map((OO => OO.name))),
-         gO = Object.values(IO.e).flatMap((DO => {
-           const TO = QO(DO.typesVfsPath),
-             SO = `${LO(DO)}/package.json`;
-           return [...MO.has(DO.name) ? Object.entries(DO.files).map((MO => {
-             let [TO, SO] = MO;
-             return (0, kO.P)(OO, QO((0, uO.t)(DO.name, TO)), SO)
-           })) : [], (0, kO.P)(OO, TO, DO.types), (0, kO.P)(OO, SO, zO(DO))]
-         }));
-       await Promise.all([(0, kO.P)(OO, "node_modules/@bloxd/index.d.ts", TO.default), (0, kO.P)(OO, "node_modules/@bloxd/globals.d.ts", HO.d), (0, kO.P)(OO, "node_modules/@bloxd/lib.d.ts", SO.b), (0, kO.P)(OO, "node_modules/@bloxd/package.json", aO), (0, kO.P)(OO, "tsconfig.json" … [truncated]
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
+       je = (0, Me.memo)((function(ee) {
+         var Pe, Ne, Ye, Re, Le, je, Ke;
+         let {
+ ... (326 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/376.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/376.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/376.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7e) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/376.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/376.js#L4-L6)

```diff
-   56069: (OO, DO, MO) => {
-     MO.d(DO, {
-       d: () => aO
+   55405: (ee, Pe, Ne) => {
+     Ne.r(Pe), Ne.d(Pe, {
+       handleLobbyPromoMessage: () => Qe
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/376.js` (Changed code · before: `L8-L156` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7e) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/376.js#L8-L12) · [Before (L8-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/376.js#L8-L156)

```diff
-     var TO = MO(43183),
-       SO = MO(43201),
-       HO = MO(43175),
-       IO = MO(43192),
-       uO = MO(43256);
-     class kO {
-       constructor(OO, DO, MO, TO) {
-         this.name = OO, this.worldAxisForNormal = DO, this.worldAxisForFileX = MO, this.worldAxisForFileY = TO
-       }
-     }
-     class aO {
-       static _NearestPow2Floor(OO) {
-         return OO <= 1 ? 1 : 1 << Math.floor(Math.log2(OO))
-       }
-       static ConvertCubeMapTextureToSphericalPolynomial(OO) {
-         if (!OO.isCube) return null;
- ... (133 more removed lines; see GitHub link above)
+     var Me = Ne(1005),
+       qe = Ne(42172),
+       ye = Ne(2640),
+       Ye = Ne(1775);
+     const te = 6e5;
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/376.js` (Changed code · before: `L159` → after: `L15-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7eR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7e) · [After (L15-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/376.js#L15-L19) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/376.js#L159)

```diff
-       return OO.charCodeAt(0) + (OO.charCodeAt(1) << 8) + (OO.charCodeAt(2) << 16) + (OO.charCodeAt(3) << 24)
+       null !== (0, qe.q)(ee) && (0, Ye.u)(Me.r, {
+         maxAgeMs: te
+       }).catch((() => null)).then((ee => {
+         null !== ee && ye.gameBridge.send("setLobbyPromoShown", ee)
+       }))
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/376.js` (Changed code · before: `L161-L427` → after: `L21-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7eR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7e) · [After (L21-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/376.js#L21-L41) · [Before (L161-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/376.js#L161-L427)

```diff
-     const QO = aO("DXT1"),
-       LO = aO("DXT3"),
-       gO = aO("DXT5"),
-       zO = aO("DX10");
-     class EO {
-       static GetDDSInfo(OO) {
-         const DO = new Int32Array(OO.buffer, OO.byteOffset, 31),
-           MO = new Int32Array(OO.buffer, OO.byteOffset, 35);
-         let TO = 1;
-         DO[2] & uO && (TO = Math.max(1, DO[7]));
-         const SO = DO[21],
-           HO = SO === zO ? MO[32] : 0;
-         let IO = 0;
-         switch (SO) {
-           case 113:
-             IO = 2;
- ... (251 more removed lines; see GitHub link above)
+     let se = !1;
+ 
+     function Qe(ee, Pe) {
+       ee === qe.g ? le(Pe) : ee === qe.j ? function(ee) {
+         const Pe = (0, qe.q)(ee);
+         null !== Pe && (se = !0, Ne.e(263).then((() => Ne(66615))).then((ee => {
+           let {
+             openLobbyPromoPopup: Ne
+           } = ee;
+           Ne(Pe.pack)
+         })).catch((ee => {
+           console.error("Lobby promo popup failed to load", ee)
+         })))
+       }(Pe) : ee === qe.e && se && Ne.e(263).then((() => Ne(66615))).then((ee => {
+         let {
+           closeLobbyPromoPopup: Pe
+ ... (5 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/377.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/377.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/377.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/377.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/377.js#L2)

```diff
- export const ids = [376, 377];
+ export const ids = [377];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/377.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/377.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/377.js#L4)

```diff
-   56082: (OO, DO, MO) => {
+   55412: (ee, Pe, Ne) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/377.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/377.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/377.js#L6)

```diff
-       _DDSTextureLoader: () => HO
+       openSeasonPassRewardsCreditedPopup: () => Ye
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/377.js` (Changed code · before: `L8-L195` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/377.js#L8-L10) · [Before (L8-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/377.js#L8-L195)

```diff
-     var TO = MO(43175),
-       SO = MO(56062);
-     class HO {
-       constructor() {
-         this.supportCascades = !0
-       }
-       loadCubeData(OO, DO, MO, HO) {
-         const IO = DO.Dp();
-         let uO, kO = !1,
-           aO = 1e3;
-         if (Array.isArray(OO))
-           for (let TO = 0; TO < OO.length; TO++) {
-             const MO = OO[TO];
-             uO = SO.DDSTools.GetDDSInfo(MO), DO.width = uO.width, DO.height = uO.height, kO = (uO.isRGB || uO.isLuminance || uO.mipmapCount > 1) && DO.generateMipMaps, IO._unpackFlipY(uO.isCompressed), SO.DDSTools.UploadDDSLevels(IO, DO, MO, uO, kO, 6, -1, TO), uO.isFourCC || 1 ! … [truncated]
-           } else {
-             const HO = OO;
- ... (172 more removed lines; see GitHub link above)
+     var Me = Ne(1834),
+       qe = Ne(1838),
+       ye = Ne(1411);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/377.js` (Changed code · before: `L198` → after: `L13-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5) · [After (L13-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/377.js#L13-L36) · [Before (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/377.js#L198)

```diff
-       return OO.charCodeAt(0) + (OO.charCodeAt(1) << 8) + (OO.charCodeAt(2) << 16) + (OO.charCodeAt(3) << 24)
+       Me.NotificationProvider.showCustomPopup({
+         body: Pe => (0, ye.jsx)(qe.m, {
+           className: "SeasonPassRewardsCreditedPopup",
+           title: "seasonPass:rewardsCreditedTitle",
+           subtitle: "seasonPass:rewardsCreditedText",
+           confirm: {
+             text: "general:ok",
+             onClick: Pe
+           },
+           children: (0, ye.jsx)("ul", {
+             className: "SeasonPassRewardsCreditedList",
+             children: ee.map((ee => {
+               let {
+                 name: Pe,
+                 amount: Ne
+               } = ee;
+ ... (8 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/378.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/378.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/378.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/378.js#L4-L6)

```diff
-   56097: (OO, DO, MO) => {
-     MO.r(DO), MO.d(DO, {
-       _ENVTextureLoader: () => nO
+   55443: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       ensureLocalBloxdTypes: () => He
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L8-L553` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/378.js#L8-L17) · [Before (L8-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/378.js#L8-L553)

```diff
-     var TO = MO(43122),
-       SO = MO(43183),
-       HO = MO(43201),
-       IO = MO(43175),
-       uO = MO(43022),
-       kO = MO(43220),
-       aO = (MO(43316), MO(43223)),
-       QO = MO(43336),
-       LO = MO(43027),
-       gO = MO(43044),
-       zO = MO(43227),
-       EO = MO(43247),
-       PO = MO(43214),
-       xO = MO(43088),
-       XO = MO(56104);
-     let pO = (() => {
- ... (530 more removed lines; see GitHub link above)
+     var Me = Ne(7814),
+       qe = Ne(55132),
+       ye = Ne(55130),
+       Ye = Ne(42191),
+       te = Ne(42204),
+       le = Ne(42218);
+     const se = JSON.stringify({
+       name: "@bloxd",
+       types: "index.d.ts"
+     }, null, "\t") + "\n";
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L555-L1358` → after: `L19-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L19-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/378.js#L19-L20) · [Before (L555-L1358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/378.js#L555-L1358)

```diff
-     function CO() {
-       wO || (wO = !0, xO.d.prototype.setTextureFromPostProcess = function(OO, DO, MO) {
-         let TO = null;
-         DO && (DO._forcedOutputTexture ? TO = DO._forcedOutputTexture : DO._textures.data[DO._currentRenderTextureInd] && (TO = DO._textures.data[DO._currentRenderTextureInd])), this._bindTexture(OO, TO?.texture ?? null, MO)
-       }, xO.d.prototype.setTextureFromPostProcessOutput = function(OO, DO, MO) {
-         this._bindTexture(OO, DO?._outputTexture?.texture ?? null, MO)
-       }, gO.e.prototype.setTextureFromPostProcess = function(OO, DO) {
-         this._engine.setTextureFromPostProcess(this._samplers[OO], DO, OO)
-       }, gO.e.prototype.setTextureFromPostProcessOutput = function(OO, DO) {
-         this._engine.setTextureFromPostProcessOutput(this._samplers[OO], DO, OO)
-       }, (0, PO.d)("BABYLON.PostProcess", pO))
-     }
-     var ZO = MO(43048),
-       KO = MO(45678),
-       UO = MO(43366),
-       sO = MO(43349),
- ... (788 more removed lines; see GitHub link above)
+     function Qe(ee) {
+       return ee.replace(/^\//, "")
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L1423-L1430` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/378.js#L24) · [Before (L1423-L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/378.js#L1423-L1430)

```diff
-       const DO = new DataView(OO.buffer, OO.byteOffset, OO.byteLength);
-       let MO = 0;
-       for (let IO = 0; IO < hO.length; IO++)
-         if (DO.getUint8(MO++) !== hO[IO]) return ZO.e.Error("Not a babylon environment map"), null;
-       let TO, SO = "";
-       for (; TO = DO.getUint8(MO++);) SO += String.fromCharCode(TO);
-       let HO = JSON.parse(SO);
-       return HO = cO(HO), HO.binaryDataPosition = MO, HO.specular && (HO.specular.lodGenerationScale = HO.specular.lodGenerationScale || .8), HO
+       return Qe((0, te.r)(ee.name, "")).replace(/\/$/, "")
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L1434-L1439` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/378.js#L28) · [Before (L1434-L1439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/378.js#L1434-L1439)

```diff
-       if (OO.version > 2) throw new Error(`Unsupported babylon environment map version "${OO.version}". Latest supported version is "2".`);
-       return 2 === OO.version ? OO : OO = {
-         ...OO,
-         version: 2,
-         imageType: qO
-       }
+       return ee.typesVfsPath.slice(ee.typesVfsPath.lastIndexOf("/") + 1)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L1442-L1454` → after: `L31-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L31-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/378.js#L31-L35) · [Before (L1442-L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/378.js#L1442-L1454)

```diff
-     function JO(OO, DO) {
-       const MO = (DO = cO(DO)).specular;
-       let TO = Math.log2(DO.width);
-       if (TO = Math.round(TO) + 1, MO.mipmaps.length !== 6 * TO) throw new Error(`Unsupported specular mipmaps number "${MO.mipmaps.length}"`);
-       const SO = new Array(TO);
-       for (let HO = 0; HO < TO; HO++) {
-         SO[HO] = new Array(6);
-         for (let TO = 0; TO < 6; TO++) {
-           const IO = MO.mipmaps[6 * HO + TO];
-           SO[HO][TO] = new Uint8Array(OO.buffer, OO.byteOffset + DO.binaryDataPosition + IO.position, IO.length)
-         }
-       }
-       return SO
+     function Le(ee) {
+       return JSON.stringify({
+         name: ee.specifier,
+         types: Re(ee)
+       }, null, "\t") + "\n"
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L1456-L1466` → after: `L37-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L37-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/378.js#L37-L42) · [Before (L1456-L1466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/378.js#L1456-L1466)

```diff
- 
-     function BO(OO, DO) {
-       DO = cO(DO);
-       const MO = new Array(6),
-         TO = DO.irradiance?.irradianceTexture;
-       if (TO) {
-         if (6 !== TO.faces.length) throw new Error(`Incorrect irradiance texture faces number "${TO.faces.length}"`);
-         for (let SO = 0; SO < 6; SO++) {
-           const HO = TO.faces[SO];
-           MO[SO] = new Uint8Array(OO.buffer, OO.byteOffset + DO.binaryDataPosition + HO.position, HO.length)
-         }
+     async function me(ee) {
+       let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
+       const Ne = [];
+       for await (const [Me, qe] of ee.entries()) {
+         const ee = Pe ? `${Pe}/${Me}` : Me;
+         "directory" !== qe.kind ? Ne.push(ee) : Ne.push(...await me(qe, ee))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L1522-L1619` → after: `L47-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/378.js#L47-L48) · [Before (L1522-L1619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/378.js#L1522-L1619)

```diff
-       let IO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : qO;
-       if (!(0, TO.k)(OO.width)) throw new Error("Texture size must be a power of two");
-       const aO = (0, HO.h)(OO.width) + 1,
-         QO = OO.Dp();
-       let LO = !1,
-         gO = !1,
-         zO = null,
-         EO = null,
-         PO = null;
-       const xO = QO.getCaps();
-       xO.textureLOD ? QO._features.supportRenderAndCopyToLodForFloatTextures ? xO.textureHalfFloatRender && xO.textureHalfFloatLinearFiltering ? (LO = !0, OO.type = 2) : xO.textureFloatRender && xO.textureFloatLinearFiltering && (LO = !0, OO.type = 1) : LO = !1 : (LO = !1, gO = S … [truncated]
-       let XO = 0;
-       if (LO) QO.isWebGPU ? (XO = 1, await MO.e(399).then((() => MO(67201)))) : await MO.e(389).then((() => MO(67209))), zO = new pO("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, QO, !1, void 0, OO.type, void 0, null, !1, void 0, XO), OO._isRGBD = !1, OO.invertY = !1, EO =  … [truncated]
-         generateDepthBuffer: !1,
-         generateMipMaps: !0,
-         generateStencilBuffer: !1,
- ... (82 more removed lines; see GitHub link above)
+       const Me = xe(Pe),
+         qe = await (0, le.m)(ee, Me);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L1621-L1794` → after: `L50-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L50-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/378.js#L50-L66) · [Before (L1621-L1794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/378.js#L1621-L1794)

```diff
-       const TO = new IO.e;
-       SO.p.FromArrayToRef(MO.x, 0, TO.x), SO.p.FromArrayToRef(MO.y, 0, TO.y), SO.p.FromArrayToRef(MO.z, 0, TO.z), SO.p.FromArrayToRef(MO.xx, 0, TO.xx), SO.p.FromArrayToRef(MO.yy, 0, TO.yy), SO.p.FromArrayToRef(MO.zz, 0, TO.zz), SO.p.FromArrayToRef(MO.yz, 0, TO.yz), SO.p.FromArray … [truncated]
-     }
-     var bO = MO(56069);
-     let GO = !1;
-     class nO {
-       constructor() {
-         this.supportCascades = !1
-       }
-       loadCubeData(OO, DO, MO, TO, SO) {
-         if (Array.isArray(OO)) return;
-         const HO = rO(OO);
-         if (HO) {
-           DO.width = HO.width, DO.height = HO.width;
-           try {
-             GO || (GO = !0, kO.e.prototype._sphericalPolynomialTargetSize = 0, kO.e.prototype.forceSphericalPolynomialsRecompute = function() {
- ... (158 more removed lines; see GitHub link above)
+       const ye = new Set([Re(Pe), "package.json"]);
+       if (Ne)
+         for (const le of Object.keys(Pe.files)) ye.add(le);
+       const Ye = await me(qe),
+         te = new Set;
+       for (const xe of Ye) {
+         if (ye.has(xe)) continue;
+         await (0, le.G)(ee, `${Me}/${xe}`);
+         const Pe = xe.split("/");
+         for (let ee = 1; ee < Pe.length; ee++) te.add(Pe.slice(0, ee).join("/"))
+       }
+       const se = [...te].sort(((ee, Pe) => Pe.split("/").length - ee.split("/").length));
+       for (const xe of se) try {
+         await (0, le.G)(ee, `${Me}/${xe}`)
+       } catch (Qe) {
+         if (Qe instanceof DOMException && "InvalidModificationError" === Qe.name) continue;
+ ... (1 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L2123-L2146` → after: `L70-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L70-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/378.js#L70-L107) · [Before (L2123-L2146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/378.js#L2123-L2146)

```diff
-     function XO(OO, DO, MO, TO) {
-       let SO = arguments.length > 5 ? arguments[5] : void 0;
-       void 0 !== SO || TO || (SO = ""), xO(OO, DO, MO, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", SO, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.len … [truncated]
-         TO && TO(OO)
-       }))
-     }
- 
-     function pO() {
-       LO && (LO?.then((OO => {
-         OO.canvas instanceof HTMLCanvasElement && OO.canvas.remove(), OO.dumpEngine && (OO.dumpEngine.engine.dispose(), OO.dumpEngine.renderer.dispose(), OO.dumpEngine.wrapper.dispose())
-       })), LO = null)
-     }
-     const wO = {
-       DumpData: XO,
-       DumpDataAsync: xO,
-       DumpFramebuffer: PO,
- ... (8 more removed lines; see GitHub link above)
+     function ue(ee) {
+       const Pe = {
+         "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
+       };
+       for (const Me of Object.values(Ye.f)) Pe[Me.specifier] = [`.${Me.typesVfsPath}`];
+       const Ne = [];
+       for (const Me of ee)
+         for (const ee of Object.keys(Me.files)) Ne.push(Qe((0, te.r)(Me.name, ee)));
+       return JSON.stringify({
+         compilerOptions: {
+           allowJs: !0,
+           checkJs: !1,
+           strict: !1,
+           module: "ESNext",
+           moduleResolution: "bundler",
+           target: "ES2015",
+ ... (22 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/379.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/379.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21)

#### 1. `bundles/preprod.bloxd.io/chunks/js/379.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/379.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/379.js#L4-L6)

```diff
-   56073: (OO, DO, MO) => {
-     MO.r(DO), MO.d(DO, {
-       _IESTextureLoader: () => uO
+   55599: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       b: () => se
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/379.js` (Changed code · before: `L8` → after: `L8-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21) · [After (L8-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/379.js#L8-L156) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/379.js#L8)

```diff
-     var TO = MO(43201);
+     var Me = Ne(43110),
+       qe = Ne(43127),
+       ye = Ne(43107),
+       Ye = Ne(43117),
+       te = Ne(43184);
+     class le {
+       constructor(ee, Pe, Ne, Me) {
+         this.name = ee, this.worldAxisForNormal = Pe, this.worldAxisForFileX = Ne, this.worldAxisForFileY = Me
+       }
+     }
+     class se {
+       static _NearestPow2Floor(ee) {
+         return ee <= 1 ? 1 : 1 << Math.floor(Math.log2(ee))
+       }
+       static ConvertCubeMapTextureToSphericalPolynomial(ee) {
+         if (!ee.isCube) return null;
+ ... (133 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/379.js` (Changed code · before: `L11` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21) · [After (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/379.js#L159) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/379.js#L11)

```diff
-       return OO.split(" ").filter((OO => "" !== OO)).map((OO => parseFloat(OO)))
+       return ee.charCodeAt(0) + (ee.charCodeAt(1) << 8) + (ee.charCodeAt(2) << 16) + (ee.charCodeAt(3) << 24)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/379.js` (Changed code · before: `L13-L17` → after: `L161-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21) · [After (L161-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/379.js#L161-L426) · [Before (L13-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/379.js#L13-L17)

```diff
- 
-     function HO(OO, DO, MO) {
-       for (; MO.length !== DO;) {
-         const DO = SO(OO.lines[OO.index++]);
-         MO.push(...DO)
+     const Qe = se("DXT1"),
+       xe = se("DXT3"),
+       Re = se("DXT5"),
+       Le = se("DX10");
+     class me {
+       static GetDDSInfo(ee) {
+         const Pe = new Int32Array(ee.buffer, ee.byteOffset, 31),
+           Ne = new Int32Array(ee.buffer, ee.byteOffset, 35);
+         let Me = 1;
+         Pe[2] & te && (Me = Math.max(1, Pe[7]));
+         const qe = Pe[21],
+           ye = qe === Le ? Ne[32] : 0;
+         let Ye = 0;
+         switch (qe) {
+           case 113:
+             Ye = 2;
+ ... (250 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/379.js` (Changed code · before: `L20-L101` → after: `L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21) · [After (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/379.js#L429) · [Before (L20-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/379.js#L20-L101)

```diff
- 
-     function IO(OO, DO, MO) {
-       let SO = 0,
-         HO = 0,
-         IO = 0,
-         uO = 0,
-         kO = 0,
-         aO = 0;
-       for (let TO = 0; TO < OO.numberOfHorizontalAngles - 1; TO++)
-         if (MO < OO.horizontalAngles[TO + 1] || TO === OO.numberOfHorizontalAngles - 2) {
-           HO = TO, IO = OO.horizontalAngles[TO], uO = OO.horizontalAngles[TO + 1];
-           break
-         } for (let TO = 0; TO < OO.numberOfVerticalAngles - 1; TO++)
-         if (DO < OO.verticalAngles[TO + 1] || TO === OO.numberOfVerticalAngles - 2) {
-           SO = TO, kO = OO.verticalAngles[TO], aO = OO.verticalAngles[TO + 1];
-           break
- ... (66 more removed lines; see GitHub link above)
+     me.StoreLODInAlphaChannel = !1
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/380.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/380.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/380.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfdR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfd) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/380.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/380.js#L2)

```diff
- export const ids = [380];
+ export const ids = [379, 380];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/380.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfd) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/380.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/380.js#L4)

```diff
-   56089: (OO, DO, MO) => {
+   55613: (ee, Pe, Ne) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/380.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfdR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfd) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/380.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/380.js#L6)

```diff
-       _BasisTextureLoader: () => pO
+       _DDSTextureLoader: () => ye
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/380.js` (Changed code · before: `L8-L202` → after: `L8-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfdR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfd) · [After (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/380.js#L8-L18) · [Before (L8-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/380.js#L8-L202)

```diff
-     var TO, SO = MO(43320),
-       HO = MO(43048),
-       IO = MO(45678),
-       uO = MO(43022);
- 
-     function kO() {
-       const OO = 0,
-         DO = 1,
-         MO = 2,
-         TO = 3,
-         SO = 6,
-         HO = 8,
-         IO = 9,
-         uO = 10,
-         kO = 14;
-       let aO = null;
- ... (179 more removed lines; see GitHub link above)
+     var Me = Ne(43107),
+       qe = Ne(55590);
+     class ye {
+       constructor() {
+         this.supportCascades = !0
+       }
+       loadCubeData(ee, Pe, Ne, ye) {
+         const Ye = Pe.IH();
+         let te, le = !1,
+           se = 1e3;
+         if (Array.isArray(ee))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/380.js` (Changed code · before: `L205-L213` → after: `L21-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfdR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfd) · [After (L21-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/380.js#L21-L212) · [Before (L205-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/380.js#L205-L213)

```diff
-             MO._uploadCompressedDataToTextureDirectly(OO, TO, HO.width, HO.height, HO.transcodedPixels, SO, DO)
-           }!MO._features.basisNeedsPOT || Math.log2(OO.width) % 1 === 0 && Math.log2(OO.height) % 1 === 0 || (HO.e.Warn("Loaded .basis texture width and height are not a power of two. Texture wrapping will be set to Texture.CLAMP_ADDRESSMODE as other modes are not supported with  … [truncated]
-         }
-       }
-     }, XO = {
-       JSModuleURL: aO.JSModuleURL,
-       WasmModuleURL: aO.WasmModuleURL,
-       GetInternalFormatFromBasisFormat: (OO, DO) => {
-         let MO;
+             te = qe.DDSTools.GetDDSInfo(Ne), Pe.width = te.width, Pe.height = te.height, le = (te.isRGB || te.isLuminance || te.mipmapCount > 1) && Pe.generateMipMaps, Ye._unpackFlipY(te.isCompressed), qe.DDSTools.UploadDDSLevels(Ye, Pe, Ne, te, le, 6, -1, Me), te.isFourCC || 1 ! … [truncated]
+           } else {
+             const ye = ee;
+             te = qe.DDSTools.GetDDSInfo(ye), Pe.width = te.width, Pe.height = te.height, Ne && (te.sphericalPolynomial = new Me.e), le = (te.isRGB || te.isLuminance || te.mipmapCount > 1) && Pe.generateMipMaps, Ye._unpackFlipY(te.isCompressed), qe.DDSTools.UploadDDSLevels(Ye, Pe, … [truncated]
+           }
+         Ye._setCubeMapTextureParams(Pe, le, se), Pe.isReady = !0, Pe.onLoadedObservable.notifyObservers(Pe), Pe.onLoadedObservable.clear(), ye && ye({
+           isDDS: !0,
+           width: Pe.width,
+           info: te,
+           data: ee,
+           texture: Pe
+         })
+       }
+       loadData(ee, Pe, Ne) {
+         const Me = qe.DDSTools.GetDDSInfo(ee),
+           ye = (Me.isRGB || Me.isLuminance || Me.mipmapCount > 1) && Pe.generateMipMaps && Math.max(Me.width, Me.height) >> Me.mipmapCount - 1 === 1;
+ ... (176 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/380.js` (Changed code · before: `L215-L283` → after: `L214-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfdR214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfd) · [After (L214-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/380.js#L214-L465) · [Before (L215-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/380.js#L215-L283)

```diff
-           case TO.cTFETC1:
-             MO = 36196;
-             break;
-           case TO.cTFBC1:
-             MO = 33776;
-             break;
-           case TO.cTFBC4:
-             MO = 33779;
-             break;
-           case TO.cTFASTC_4x4:
-             MO = 37808;
-             break;
-           case TO.cTFETC2:
-             MO = 37496;
-             break;
-           case TO.cTFBC7:
- ... (53 more removed lines; see GitHub link above)
+           case 113:
+             Ye = 2;
+             break;
+           case 116:
+             Ye = 1;
+             break;
+           case Le:
+             if (10 === ye) {
+               Ye = 2;
+               break
+             }
+             if (2 === ye) {
+               Ye = 1;
+               break
+             }
+         }
+ ... (236 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/381.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/381.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/381.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/381.js#L4)

```diff
-   56108: (OO, DO, MO) => {
+   55628: (ee, Pe, Ne) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/381.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/381.js#L6)

```diff
-       _HDRTextureLoader: () => QO
+       _ENVTextureLoader: () => be
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L8` → after: `L8-L574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L8-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/381.js#L8-L574) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/381.js#L8)

```diff
-     var TO = MO(43183);
+     var Me = Ne(43062),
+       qe = Ne(43110),
+       ye = Ne(43127),
+       Ye = Ne(43107),
+       te = Ne(42931),
+       le = Ne(43141),
+       se = (Ne(43234), Ne(43148)),
+       Qe = Ne(43258),
+       xe = Ne(42938),
+       Re = Ne(42948),
+       Le = Ne(43155),
+       me = Ne(43177),
+       he = Ne(43137),
+       ue = Ne(43016),
+       He = Ne(55630);
+     let Xe = (() => {
+ ... (551 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L10-L41` → after: `L576-L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L576-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/381.js#L576-L813) · [Before (L10-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/381.js#L10-L41)

```diff
-       static ConvertPanoramaToCubemap(OO, DO, MO, TO) {
-         let SO, HO = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           IO = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
-         if (!OO) throw "ConvertPanoramaToCubemap: input cannot be null";
-         if (OO.length != DO * MO * 3) {
-           if (OO.length != DO * MO * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
-           SO = 4
-         } else SO = 3;
-         return {
-           front: this.CreateCubemapTexture(TO, this.FACE_FRONT, OO, DO, MO, HO, IO, SO),
-           back: this.CreateCubemapTexture(TO, this.FACE_BACK, OO, DO, MO, HO, IO, SO),
-           left: this.CreateCubemapTexture(TO, this.FACE_LEFT, OO, DO, MO, HO, IO, SO),
-           right: this.CreateCubemapTexture(TO, this.FACE_RIGHT, OO, DO, MO, HO, IO, SO),
-           up: this.CreateCubemapTexture(TO, this.FACE_UP, OO, DO, MO, HO, IO, SO),
-           down: this.CreateCubemapTexture(TO, this.FACE_DOWN, OO, DO, MO, HO, IO, SO),
-           size: TO,
- ... (16 more removed lines; see GitHub link above)
+       get renderList() {
+         return this._renderList
+       }
+       set renderList(ee) {
+         this._renderList !== ee && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), ee && (this._unObserveRenderList = (0, ze.g)(ee, this._renderListHasChanged)), this._renderList = ee)
+       }
+       get disableImageProcessing() {
+         return this._disableImageProcessing
+       }
+       set disableImageProcessing(ee) {
+         ee !== this._disableImageProcessing && (this._disableImageProcessing = ee, this._scene.markAllMaterialsAsDirty(64))
+       }
+       get disableDepthPrePass() {
+         return this._disableDepthPrePass
+       }
+       set disableDepthPrePass(ee) {
+ ... (222 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L43-L50` → after: `L815-L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L815-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/381.js#L815-L840) · [Before (L43-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/381.js#L43-L50)

```diff
-             let HO = DO[0],
-               kO = DO[2];
-             for (let DO = 0; DO < OO; DO++)
-               for (let LO = 0; LO < QO; LO++) {
-                 const QO = kO.subtract(HO).scale(xO).add(HO);
-                 QO.normalize();
-                 const LO = this.CalcProjectionSpherical(QO, MO, TO, SO, uO, IO);
-                 aO[XO * OO * 3 + 3 * DO + 0] += LO.r * gO, aO[XO * OO * 3 + 3 * DO + 1] += LO.g * gO, aO[XO * OO * 3 + 3 * DO + 2] += LO.b * gO, HO = HO.add(zO), kO = kO.add(EO)
+             const Me = ye[Ye];
+             if (Me && !Me.isBlocked) {
+               if (this.customIsReadyFunction) {
+                 if (!this.customIsReadyFunction(Me, this.refreshRate, !1)) {
+                   this.resetRefreshCounter();
+                   continue
+                 }
+               } else if (!Me.isReady(0 === this.refreshRate)) {
+                 this.resetRefreshCounter();
+                 continue
+               }
+               let ye, Ye;
+               if (se) {
+                 const ee = Me._internalAbstractMeshDataInfo._currentLOD.get(se);
+                 ee && ee[1] === Pe ? ye = ee[0] : (ye = Ne.customLODSelector ? Ne.customLODSelector(Me, se) : Me.getLOD(se), ee ? (ee[0] = ye, ee[1] = Pe) : Me._internalAbstractMeshDataInfo._currentLOD.set(se, [ye, Pe]))
+               } else ye = Me;
+ ... (10 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L52` → after: `L842-L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L842-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/381.js#L842-L848) · [Before (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/381.js#L52)

```diff
-             xO += PO * LO
+             }
+           }
+         }
+         if (this.enableBoundingBoxRendering && Qe && Pe)
+           for (let xe = 0; xe < Qe.renderList.length; xe++) {
+             const ee = Qe.renderList.data[xe];
+             this._activeBoundingBoxes.push(ee)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L56-L72` → after: `L862-L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L862-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/381.js#L862-L885) · [Before (L56-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/381.js#L56-L72)

```diff
-       static CalcProjectionSpherical(OO, DO, MO, TO, SO, HO) {
-         let IO = Math.atan2(OO.z, OO.x);
-         const uO = Math.acos(OO.y);
-         for (; IO < -Math.PI;) IO += 2 * Math.PI;
-         for (; IO > Math.PI;) IO -= 2 * Math.PI;
-         let kO = IO / Math.PI;
-         const aO = uO / Math.PI;
-         kO = .5 * kO + .5;
-         let QO = Math.round(kO * MO);
-         QO < 0 ? QO = 0 : QO >= MO && (QO = MO - 1);
-         let LO = Math.round(aO * TO);
-         LO < 0 ? LO = 0 : LO >= TO && (LO = TO - 1);
-         const gO = HO ? TO - LO - 1 : LO;
-         return {
-           r: DO[gO * MO * SO + QO * SO + 0],
-           g: DO[gO * MO * SO + QO * SO + 1],
- ... (1 more removed lines; see GitHub link above)
+       get renderingManager() {
+         return this._renderingManager
+       }
+       setRenderingOrder(ee) {
+         let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+           Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+         this._renderingManager.setRenderingOrder(ee, Pe, Ne, Me)
+       }
+       setRenderingAutoClearDepthStencil(ee, Pe) {
+         let Ne = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
+           Me = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+         this._renderingManager.setRenderingAutoClearDepthStencil(ee, Pe, Ne, Me), this._renderingManager._useSceneAutoClearSetup = !1
+       }
+       clone() {
+         const ee = new De(this.name, this._scene, this.options);
+ ... (8 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L76-L80` → after: `L898-L1297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L898-L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/381.js#L898-L1297) · [Before (L76-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/381.js#L76-L80)

```diff
- 
-     function HO(OO, DO, MO, TO, SO, HO) {
-       SO > 0 ? (SO = function(OO, DO) {
-         return DO > 1023 ? OO * Math.pow(2, 1023) * Math.pow(2, DO - 1023) : DO < -1074 ? OO * Math.pow(2, -1074) * Math.pow(2, DO + 1074) : OO * Math.pow(2, DO)
-       }(1, SO - 136), OO[HO + 0] = DO * SO, OO[HO + 1] = MO * SO, OO[HO + 2] = TO * SO) : (OO[HO + 0] = 0, OO[HO + 1] = 0, OO[HO + 2] = 0)
+     De.REFRESHRATE_RENDER_ONCE = 0, De.REFRESHRATE_RENDER_ONEVERYFRAME = 1, De.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
+     var Je = Ne(43e3);
+     class ve extends Se.g {
+       get renderListPredicate() {
+         return this._objectRenderer.renderListPredicate
+       }
+       set renderListPredicate(ee) {
+         this._objectRenderer.renderListPredicate = ee
+       }
+       get renderList() {
+         return this._objectRenderer.renderList
+       }
+       set renderList(ee) {
+         this._objectRenderer.renderList = ee
+       }
+       get particleSystemList() {
+ ... (384 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L83` → after: `L1422-L1426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R1422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L1422-L1426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/381.js#L1422-L1426) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/381.js#L83)

```diff
-     function IO(OO, DO) {
+     function oe(ee) {
+       const Pe = new DataView(ee.buffer, ee.byteOffset, ee.byteLength);
+       let Ne = 0;
+       for (let Ye = 0; Ye < Te.length; Ye++)
+         if (Pe.getUint8(Ne++) !== Te[Ye]) return Fe.c.Error("Not a babylon environment map"), null;
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L85-L86` → after: `L1428-L1430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R1428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L1428-L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/381.js#L1428-L1430) · [Before (L85-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/381.js#L85-L86)

```diff
-       for (let SO = DO; SO < OO.length - DO && (MO = String.fromCharCode(OO[SO]), "\n" != MO); SO++) TO += MO;
-       return TO
+       for (; Me = Pe.getUint8(Ne++);) qe += String.fromCharCode(Me);
+       let ye = JSON.parse(qe);
+       return ye = ge(ye), ye.binaryDataPosition = Ne, ye.specular && (ye.specular.lodGenerationScale = ye.specular.lodGenerationScale || .8), ye
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L90-L108` → after: `L1434-L1438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R1434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L1434-L1438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/381.js#L1434-L1438) · [Before (L90-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/381.js#L90-L108)

```diff
-       let DO = IO(OO, 0);
-       if ("#" != DO[0] || "?" != DO[1]) throw "Bad HDR Format.";
-       let MO = !1,
-         TO = !1,
-         SO = 0;
-       do {
-         SO += DO.length + 1, DO = IO(OO, SO), "FORMAT=32-bit_rle_rgbe" == DO ? TO = !0 : 0 == DO.length && (MO = !0)
-       } while (!MO);
-       if (!TO) throw "HDR Bad header format, unsupported FORMAT";
-       SO += DO.length + 1, DO = IO(OO, SO);
-       const HO = /^-Y (.*) \+X (.*)$/g.exec(DO);
-       if (!HO || HO.length < 3) throw "HDR Bad header format, no size";
-       const uO = parseInt(HO[2]),
-         kO = parseInt(HO[1]);
-       if (uO < 8 || uO > 32767) throw "HDR Bad header format, unsupported size";
-       return SO += DO.length + 1, {
- ... (3 more removed lines; see GitHub link above)
+       if (ee.version > 2) throw new Error(`Unsupported babylon environment map version "${ee.version}". Latest supported version is "2".`);
+       return 2 === ee.version ? ee : ee = {
+         ...ee,
+         version: 2,
+         imageType: Ee
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L113-L134` → after: `L1443-L1451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R1443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L1443-L1451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/381.js#L1443-L1451) · [Before (L113-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/381.js#L113-L134)

```diff
-       return function(OO, DO) {
-         let MO = DO.height;
-         const TO = DO.width;
-         let SO, IO, uO, kO, QO, LO, gO, zO, EO = DO.dataPosition;
-         const PO = new ArrayBuffer(4 * TO),
-           xO = new Uint8Array(PO),
-           XO = new ArrayBuffer(DO.width * DO.height * 4 * 3),
-           pO = new Float32Array(XO);
-         for (; MO > 0;) {
-           if (SO = OO[EO++], IO = OO[EO++], uO = OO[EO++], kO = OO[EO++], 2 != SO || 2 != IO || 128 & uO || DO.width < 8 || DO.width > 32767) return aO(OO, DO);
-           if ((uO << 8 | kO) != TO) throw "HDR Bad header format, wrong scan line width";
-           for (LO = 0, zO = 0; zO < 4; zO++)
-             for (gO = (zO + 1) * TO; LO < gO;)
-               if (SO = OO[EO++], IO = OO[EO++], SO > 128) {
-                 if (QO = SO - 128, 0 == QO || QO > gO - LO) throw "HDR Bad Format, bad scanline data (run)";
-                 for (; QO-- > 0;) xO[LO++] = IO
- ... (6 more removed lines; see GitHub link above)
+       const Ne = (Pe = ge(Pe)).specular;
+       let Me = Math.log2(Pe.width);
+       if (Me = Math.round(Me) + 1, Ne.mipmaps.length !== 6 * Me) throw new Error(`Unsupported specular mipmaps number "${Ne.mipmaps.length}"`);
+       const qe = new Array(Me);
+       for (let ye = 0; ye < Me; ye++) {
+         qe[ye] = new Array(6);
+         for (let Me = 0; Me < 6; Me++) {
+           const Ye = Ne.mipmaps[6 * ye + Me];
+           qe[ye][Me] = new Uint8Array(ee.buffer, ee.byteOffset + Pe.binaryDataPosition + Ye.position, Ye.length)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L136-L137` → after: `L1453-L1454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R1453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L1453-L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/381.js#L1453-L1454) · [Before (L136-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/381.js#L136-L137)

```diff
-         return pO
-       }(OO, DO)
+       }
+       return qe
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L141-L148` → after: `L1458-L1466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R1458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L1458-L1466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/381.js#L1458-L1466) · [Before (L141-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/381.js#L141-L148)

```diff
-       let MO = DO.height;
-       const TO = DO.width;
-       let SO, IO, uO, kO, aO, QO = DO.dataPosition;
-       const LO = new ArrayBuffer(DO.width * DO.height * 4 * 3),
-         gO = new Float32Array(LO);
-       for (; MO > 0;) {
-         for (aO = 0; aO < DO.width; aO++) SO = OO[QO++], IO = OO[QO++], uO = OO[QO++], kO = OO[QO++], HO(gO, SO, IO, uO, kO, (DO.height - MO) * TO * 3 + 3 * aO);
-         MO--
+       Pe = ge(Pe);
+       const Ne = new Array(6),
+         Me = Pe.irradiance?.irradianceTexture;
+       if (Me) {
+         if (6 !== Me.faces.length) throw new Error(`Incorrect irradiance texture faces number "${Me.faces.length}"`);
+         for (let qe = 0; qe < 6; qe++) {
+           const ye = Me.faces[qe];
+           Ne[qe] = new Uint8Array(ee.buffer, ee.byteOffset + Pe.binaryDataPosition + ye.position, ye.length)
+         }
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L152` → after: `L1470-L1625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R1470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L1470-L1625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/381.js#L1470-L1625) · [Before (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/381.js#L152)

```diff
-     SO.FACE_LEFT = [new TO.p(-1, -1, -1), new TO.p(1, -1, -1), new TO.p(-1, 1, -1), new TO.p(1, 1, -1)], SO.FACE_RIGHT = [new TO.p(1, -1, 1), new TO.p(-1, -1, 1), new TO.p(1, 1, 1), new TO.p(-1, 1, 1)], SO.FACE_FRONT = [new TO.p(1, -1, -1), new TO.p(1, -1, 1), new TO.p(1, 1, -1), … [truncated]
+ 
+     function Be(ee, Pe, Ne) {
+       const Me = (Ne = ge(Ne)).specular;
+       if (!Me) return Promise.resolve([]);
+       ee._lodGenerationScale = Me.lodGenerationScale;
+       const ye = [],
+         Ye = Ge(Pe, Ne);
+       ye.push(fe(ee, Ye, Ne.imageType));
+       const te = Ne.irradiance?.irradianceTexture;
+       if (te) {
+         const Me = re(Pe, Ne);
+         let Ye = null;
+         Ne.irradiance?.irradianceTexture?.dominantDirection && (Ye = qe.q.FromArray(Ne.irradiance.irradianceTexture.dominantDirection)), ye.push(Ie(ee, Me, te.size, Ne.imageType, Ye))
+       }
+       return Promise.all(ye)
+     }
+ ... (140 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L157-L169` → after: `L1630-L1913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R1630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L1630-L1913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/381.js#L1630-L1913) · [Before (L157-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/381.js#L157-L169)

```diff
-       loadCubeData() {
-         throw ".hdr not supported in Cube."
-       }
-       loadData(OO, DO, MO) {
-         const TO = new Uint8Array(OO.buffer, OO.byteOffset, OO.byteLength),
-           SO = uO(TO),
-           HO = kO(TO, SO),
-           IO = SO.width * SO.height,
-           aO = new Float32Array(4 * IO);
-         for (let uO = 0; uO < IO; uO += 1) aO[4 * uO] = HO[3 * uO], aO[4 * uO + 1] = HO[3 * uO + 1], aO[4 * uO + 2] = HO[3 * uO + 2], aO[4 * uO + 3] = 1;
-         MO(SO.width, SO.height, DO.generateMipMaps, !1, (() => {
-           const OO = DO.Dp();
-           DO.type = 1, DO.format = 5, DO._gammaSpace = !1, OO._uploadDataToTextureDirectly(DO, aO)
+       loadCubeData(ee, Pe, Ne, Me, qe) {
+         if (Array.isArray(ee)) return;
+         const ye = oe(ee);
+         if (ye) {
+           Pe.width = ye.width, Pe.height = ye.width;
+           try {
+             ae || (ae = !0, le.d.prototype._sphericalPolynomialTargetSize = 0, le.d.prototype.forceSphericalPolynomialsRecompute = function() {
+               this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
+             }, Object.defineProperty(le.d.prototype, "sphericalPolynomial", {
+               get: function() {
+                 if (this._texture) {
+                   if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
+                   if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = ce.b.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolyno … [truncated]
+                     this._texture._sphericalPolynomial = ee, this._texture._sphericalPolynomialComputed = !0
+                   }))), null
+                 }
+ ... (268 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/382.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/382.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/382.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/382.js#L4)

```diff
-   56110: (OO, DO, MO) => {
+   55607: (ee, Pe, Ne) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/382.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/382.js#L6)

```diff
-       _KTXTextureLoader: () => PO
+       _IESTextureLoader: () => te
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L8-L111` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/382.js#L8) · [Before (L8-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/382.js#L8-L111)

```diff
-     var TO = MO(43048);
-     class SO {
-       constructor(OO, DO) {
-         if (this.data = OO, this.isInvalid = !1, !SO.IsValid(OO)) return this.isInvalid = !0, void TO.e.Error("texture missing KTX identifier");
-         const MO = Uint32Array.BYTES_PER_ELEMENT,
-           HO = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * MO),
-           IO = 67305985 === HO.getUint32(0, !0);
-         return this.glType = HO.getUint32(1 * MO, IO), this.glTypeSize = HO.getUint32(2 * MO, IO), this.glFormat = HO.getUint32(3 * MO, IO), this.glInternalFormat = HO.getUint32(4 * MO, IO), this.glBaseInternalFormat = HO.getUint32(5 * MO, IO), this.pixelWidth = HO.getUint32(6 *  … [truncated]
-       }
-       uploadLevels(OO, DO) {
-         switch (this.loadType) {
-           case SO.COMPRESSED_2D:
-             this._upload2DCompressedLevels(OO, DO);
-           case SO.TEX_2D:
-           case SO.COMPRESSED_3D:
-           case SO.TEX_3D:
- ... (88 more removed lines; see GitHub link above)
+     var Me = Ne(43127);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L113-L115` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/382.js#L10-L11) · [Before (L113-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/382.js#L113-L115)

```diff
-     function LO(OO, DO) {
-       const MO = DO?.jsDecoderModule || KTX2DECODER;
-       OO && (OO.wasmBaseUrl && (MO.Transcoder.WasmBaseUrl = OO.wasmBaseUrl), OO.wasmUASTCToASTC && (MO.LiteTranscoder_UASTC_ASTC.WasmModuleURL = OO.wasmUASTCToASTC), OO.wasmUASTCToBC7 && (MO.LiteTranscoder_UASTC_BC7.WasmModuleURL = OO.wasmUASTCToBC7), OO.wasmUASTCToRGBA_UNORM &&  … [truncated]
+     function qe(ee) {
+       return ee.split(" ").filter((ee => "" !== ee)).map((ee => parseFloat(ee)))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L118-L301` → after: `L14-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L14-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/382.js#L14-L17) · [Before (L118-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/382.js#L118-L301)

```diff
-     function gO(OO) {
-       let DO;
-       "undefined" === typeof OO && "undefined" !== typeof KTX2DECODER && (OO = KTX2DECODER), onmessage = MO => {
-         if (MO.data) switch (MO.data.action) {
-           case "init": {
-             const TO = MO.data.urls;
-             TO && (TO.jsDecoderModule && "undefined" === typeof OO && (importScripts(TO.jsDecoderModule), OO = KTX2DECODER), LO(TO)), MO.data.wasmBinaries && LO(void 0, {
-               ...MO.data.wasmBinaries,
-               jsDecoderModule: OO
-             }), DO = new OO.KTX2Decoder, postMessage({
-               action: "init"
-             });
-             break
-           }
-           case "setDefaultDecoderOptions":
-             OO.KTX2Decoder.DefaultDecoderOptions = MO.data.options;
- ... (168 more removed lines; see GitHub link above)
+     function ye(ee, Pe, Ne) {
+       for (; Ne.length !== Pe;) {
+         const Pe = qe(ee.lines[ee.index++]);
+         Ne.push(...Pe)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L305-L350` → after: `L21-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L21-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/382.js#L21-L44) · [Before (L305-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/382.js#L305-L350)

```diff
-     function EO(OO) {
-       switch (OO) {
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
-           return 37808;
- ... (30 more removed lines; see GitHub link above)
+     function Ye(ee, Pe, Ne) {
+       let qe = 0,
+         ye = 0,
+         Ye = 0,
+         te = 0,
+         le = 0,
+         se = 0;
+       for (let Me = 0; Me < ee.numberOfHorizontalAngles - 1; Me++)
+         if (Ne < ee.horizontalAngles[Me + 1] || Me === ee.numberOfHorizontalAngles - 2) {
+           ye = Me, Ye = ee.horizontalAngles[Me], te = ee.horizontalAngles[Me + 1];
+           break
+         } for (let Me = 0; Me < ee.numberOfVerticalAngles - 1; Me++)
+         if (Pe < ee.verticalAngles[Me + 1] || Me === ee.numberOfVerticalAngles - 2) {
+           qe = Me, le = ee.verticalAngles[Me], se = ee.verticalAngles[Me + 1];
+           break
+         } const Qe = te - Ye,
+ ... (8 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L426-L434` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/382.js#L50-L51) · [Before (L426-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/382.js#L426-L434)

```diff
-       loadCubeData(OO, DO, MO, TO) {
-         if (Array.isArray(OO)) return;
-         DO._invertVScale = !DO.invertY;
-         const HO = DO.Dp(),
-           IO = new SO(OO, 6),
-           uO = EO(IO.glInternalFormat);
-         null !== uO ? (DO.format = uO, DO._useSRGBBuffer = HO._getUseSRGBBuffer(!0, !DO.generateMipMaps), DO._gammaSpace = !0) : DO.format = IO.glInternalFormat;
-         const kO = IO.numberOfMipmapLevels > 1 && DO.generateMipMaps;
-         HO._unpackFlipY(!0), IO.uploadLevels(DO, DO.generateMipMaps), DO.width = IO.pixelWidth, DO.height = IO.pixelHeight, HO._setCubeMapTextureParams(DO, kO, IO.numberOfMipmapLevels - 1), DO.isReady = !0, DO.onLoadedObservable.notifyObservers(DO), DO.onLoadedObservable.clear(), … [truncated]
+       loadCubeData() {
+         throw ".ies not supported in Cube."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L436-L450` → after: `L53-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L53-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/382.js#L53-L99) · [Before (L436-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/382.js#L436-L450)

```diff
-       loadData(OO, DO, MO, HO) {
-         if (SO.IsValid(OO)) {
-           DO._invertVScale = !DO.invertY;
-           const TO = new SO(OO, 1),
-             HO = EO(TO.glInternalFormat);
-           null !== HO ? (DO.format = HO, DO._useSRGBBuffer = DO.Dp()._getUseSRGBBuffer(!0, !DO.generateMipMaps), DO._gammaSpace = !0) : DO.format = TO.glInternalFormat, MO(TO.pixelWidth, TO.pixelHeight, DO.generateMipMaps, !0, (() => {
-             TO.uploadLevels(DO, DO.generateMipMaps)
-           }), TO.isInvalid)
-         } else if (zO.IsValid(OO)) {
-           new zO(DO.Dp())._uploadAsync(OO, DO, HO).then((() => {
-             MO(DO.width, DO.height, DO.generateMipMaps, !0, (() => {}), !1)
-           }), (OO => {
-             TO.e.Warn(`Failed to load KTX2 texture data: ${OO.message}`), MO(0, 0, !1, !1, (() => {}), !0)
-           }))
-         } else TO.e.Error("texture missing KTX identifier"), MO(0, 0, !1, !1, (() => {}), !0)
+       loadData(ee, Pe, Ne) {
+         const Me = function(ee) {
+           const Pe = {
+               lines: new TextDecoder("utf-8").decode(ee).split("\n"),
+               index: 0
+             },
+             Ne = {
+               version: Pe.lines[0],
+               candelaValues: [],
+               horizontalAngles: [],
+               verticalAngles: [],
+               numberOfHorizontalAngles: 0,
+               numberOfVerticalAngles: 0
+             };
+           for (Pe.index = 1; Pe.lines.length > 0 && !Pe.lines[Pe.index].includes("TILT=");) Pe.index++;
+           Pe.lines[Pe.index].includes("INCLUDE"), Pe.index++;
+ ... (31 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/383.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/383.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08)

#### 1. `bundles/preprod.bloxd.io/chunks/js/383.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/383.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/383.js#L4)

```diff
-   56116: (OO, DO, MO) => {
+   55620: (ee, Pe, Ne) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/383.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/383.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/383.js#L6)

```diff
-       _TGATextureLoader: () => uO
+       _BasisTextureLoader: () => Xe
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/383.js` (Changed code · before: `L8` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/383.js#L8-L11) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/383.js#L8)

```diff
-     var TO = MO(43048);
+     var Me, qe = Ne(43243),
+       ye = Ne(42956),
+       Ye = Ne(45456),
+       te = Ne(42931);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/383.js` (Changed code · before: `L10-L25` → after: `L13-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08) · [After (L13-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/383.js#L13-L23) · [Before (L10-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/383.js#L10-L25)

```diff
-     function SO(OO) {
-       let DO = 0;
-       return {
-         id_length: OO[DO++],
-         colormap_type: OO[DO++],
-         image_type: OO[DO++],
-         colormap_index: OO[DO++] | OO[DO++] << 8,
-         colormap_length: OO[DO++] | OO[DO++] << 8,
-         colormap_size: OO[DO++],
-         origin: [OO[DO++] | OO[DO++] << 8, OO[DO++] | OO[DO++] << 8],
-         width: OO[DO++] | OO[DO++] << 8,
-         height: OO[DO++] | OO[DO++] << 8,
-         pixel_size: OO[DO++],
-         flags: OO[17]
-       }
-     }
+     function le() {
+       const ee = 0,
+         Pe = 1,
+         Ne = 2,
+         Me = 3,
+         qe = 6,
+         ye = 8,
+         Ye = 9,
+         te = 10,
+         le = 14;
+       let se = null;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/383.js` (Changed code · before: `L27-L66` → after: `L25-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08) · [After (L25-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/383.js#L25-L58) · [Before (L27-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/383.js#L27-L66)

```diff
-     function HO(OO, DO) {
-       if (DO.length < 19) return void TO.e.Error("Unable to load TGA file - Not enough data to contain header");
-       let MO = 18;
-       const HO = SO(DO);
-       if (HO.id_length + MO > DO.length) return void TO.e.Error("Unable to load TGA file - Not enough data");
-       MO += HO.id_length;
-       let uO, kO = !1,
-         aO = !1,
-         QO = !1;
-       switch (HO.image_type) {
-         case 9:
-           kO = !0;
-         case 1:
-           aO = !0;
-           break;
-         case 10:
- ... (24 more removed lines; see GitHub link above)
+       function Qe(ee, Pe, Ne, Me, qe) {
+         const ye = ee.getImageTranscodedSizeInBytes(Pe, Ne, Me);
+         let Ye = new Uint8Array(ye);
+         if (!ee.transcodeImage(Ye, Pe, Ne, Me, 1, 0)) return null;
+         if (qe) {
+           Ye = function(ee, Pe, Ne, Me) {
+             const qe = new Uint16Array(4),
+               ye = new Uint16Array(Ne * Me),
+               Ye = Ne / 4,
+               te = Me / 4;
+             for (let le = 0; le < te; le++)
+               for (let Me = 0; Me < Ye; Me++) {
+                 const te = Pe + 8 * (le * Ye + Me);
+                 qe[0] = ee[te] | ee[te + 1] << 8, qe[1] = ee[te + 2] | ee[te + 3] << 8, qe[2] = (2 * (31 & qe[0]) + 1 * (31 & qe[1])) / 3 | (2 * (2016 & qe[0]) + 1 * (2016 & qe[1])) / 3 & 2016 | (2 * (63488 & qe[0]) + 1 * (63488 & qe[1])) / 3 & 63488, qe[3] = (2 * (31 & qe[1]) +  … [truncated]
+                 for (let Pe = 0; Pe < 4; Pe++) {
+                   const Ye = ee[te + 4 + Pe];
+ ... (18 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/383.js` (Changed code · before: `L68-L86` → after: `L60-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08) · [After (L60-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/383.js#L60-L135) · [Before (L68-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/383.js#L68-L86)

```diff
-       } else uO = DO.subarray(MO, MO + (aO ? HO.width * HO.height : gO));
-       switch ((48 & HO.flags) >> 4) {
-         default:
-         case 2:
-           EO = 0, xO = 1, wO = HO.width, PO = 0, XO = 1, pO = HO.height;
-           break;
-         case 0:
-           EO = 0, xO = 1, wO = HO.width, PO = HO.height - 1, XO = -1, pO = -1;
-           break;
-         case 3:
-           EO = HO.width - 1, xO = -1, wO = -1, PO = 0, XO = 1, pO = HO.height;
-           break;
-         case 1:
-           EO = HO.width - 1, xO = -1, wO = -1, PO = HO.height - 1, XO = -1, pO = -1
-       }
-       const CO = "_getImageData" + (QO ? "Grey" : "") + HO.pixel_size + "bits",
- ... (3 more removed lines; see GitHub link above)
+           se || (se = BASIS({
+             wasmBinary: xe.data.wasmBinary
+           })), null !== se && se.then((ee => {
+             BASIS = ee, ee.initializeBasis(), postMessage({
+               action: "init"
+             })
+           }))
+         } else if ("transcode" === xe.data.action) {
+           const se = xe.data.config,
+             Re = xe.data.imageData,
+             Le = new BASIS.BasisFile(Re),
+             me = function(ee) {
+               const Pe = ee.getHasAlpha(),
+                 Ne = ee.getNumImages(),
+                 Me = [];
+               for (let qe = 0; qe < Ne; qe++) {
+ ... (60 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/383.js` (Changed code · before: `L88-L98` → after: `L137-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08) · [After (L137-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/383.js#L137-L233) · [Before (L88-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/383.js#L88-L98)

```diff
-       GetTGAHeader: SO,
-       UploadContent: HO,
-       _getImageData8bits: function(OO, DO, MO, TO, SO, HO, IO, uO, kO) {
-         const aO = MO,
-           QO = DO,
-           LO = OO.width,
-           gO = OO.height;
-         let zO, EO, PO, xO = 0;
-         const XO = new Uint8Array(LO * gO * 4);
-         for (PO = TO; PO !== HO; PO += SO)
-           for (EO = IO; EO !== kO; EO += uO, xO++) zO = aO[xO], XO[4 * (EO + LO * PO) + 3] = 255, XO[4 * (EO + LO * PO) + 2] = QO[3 * zO + 0], XO[4 * (EO + LO * PO) + 1] = QO[3 * zO + 1], XO[4 * (EO + LO * PO) + 0] = QO[3 * zO + 2];
+       JSModuleURL: `${qe.f._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
+       WasmModuleURL: `${qe.f._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
+     };
+     let Qe = null,
+       xe = null,
+       Re = 0;
+     const Le = async () => (Qe || (Qe = new Promise(((ee, Pe) => {
+       xe ? ee(xe) : qe.f.LoadFileAsync(qe.f.GetBabylonScriptURL(se.WasmModuleURL)).then((Ne => {
+         if ("function" !== typeof URL) return Pe("Basis transcoder requires an environment with a URL constructor");
+         const Me = URL.createObjectURL(new Blob([`(${le})()`], {
+           type: "application/javascript"
+         }));
+         xe = new Worker(Me), async function(ee, Pe, Ne) {
+           return await new Promise(((Me, ye) => {
+             const Ye = Pe => {
+               "init" === Pe.data.action ? (ee.removeEventListener("message", Ye), Me(ee)) : "error" === Pe.data.action && ye(Pe.data.error || "error initializing worker")
+ ... (81 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/383.js` (Changed code · before: `L101-L156` → after: `L236-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08) · [After (L236-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/383.js#L236-L237) · [Before (L101-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/383.js#L101-L156)

```diff
-       _getImageData16bits: function(OO, DO, MO, TO, SO, HO, IO, uO, kO) {
-         const aO = MO,
-           QO = OO.width,
-           LO = OO.height;
-         let gO, zO, EO, PO = 0;
-         const xO = new Uint8Array(QO * LO * 4);
-         for (EO = TO; EO !== HO; EO += SO)
-           for (zO = IO; zO !== kO; zO += uO, PO += 2) {
-             gO = aO[PO + 0] + (aO[PO + 1] << 8);
-             const OO = 255 * ((31744 & gO) >> 10) / 31 | 0,
-               DO = 255 * ((992 & gO) >> 5) / 31 | 0,
-               MO = 255 * (31 & gO) / 31 | 0;
-             xO[4 * (zO + QO * EO) + 0] = OO, xO[4 * (zO + QO * EO) + 1] = DO, xO[4 * (zO + QO * EO) + 2] = MO, xO[4 * (zO + QO * EO) + 3] = 32768 & gO ? 0 : 255
-           }
-         return xO
-       },
- ... (40 more removed lines; see GitHub link above)
+       TranscodeAsync: me,
+       LoadTextureFromTranscodeResult: ue
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/383.js` (Changed code · before: `L162-L163` → after: `L243-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08) · [After (L243-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/383.js#L243-L261) · [Before (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/383.js#L162-L163)

```diff
-       loadCubeData() {
-         throw ".env not supported in Cube."
+       loadCubeData(ee, Pe, Ne, Me, ye) {
+         if (Array.isArray(ee)) return;
+         const Ye = Pe.IH().getCaps(),
+           te = {
+             supportedCompressionFormats: {
+               etc1: !!Ye.etc1,
+               s3tc: !!Ye.s3tc,
+               pvrtc: !!Ye.pvrtc,
+               etc2: !!Ye.etc2,
+               astc: !!Ye.astc,
+               bc7: !!Ye.bptc
+             }
+           };
+         me(ee, te).then((ee => {
+           const Ne = ee.fileInfo.images[0].levels.length > 1 && Pe.generateMipMaps;
+           ue(Pe, ee), Pe.IH()._setCubeMapTextureParams(Pe, Ne), Pe.isReady = !0, Pe.onLoadedObservable.notifyObservers(Pe), Pe.onLoadedObservable.clear(), Me && Me()
+ ... (3 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/383.js` (Changed code · before: `L166-L169` → after: `L264-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08) · [After (L264-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/383.js#L264-L282) · [Before (L166-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/383.js#L166-L169)

```diff
-         const TO = new Uint8Array(OO.buffer, OO.byteOffset, OO.byteLength),
-           IO = SO(TO);
-         MO(IO.width, IO.height, DO.generateMipMaps, !1, (() => {
-           HO(DO, TO)
+         const Me = Pe.IH().getCaps(),
+           ye = {
+             supportedCompressionFormats: {
+               etc1: !!Me.etc1,
+               s3tc: !!Me.s3tc,
+               pvrtc: !!Me.pvrtc,
+               etc2: !!Me.etc2,
+               astc: !!Me.astc,
+               bc7: !!Me.bptc
+             }
+           };
+         me(ee, ye).then((ee => {
+           const Me = ee.fileInfo.images[0].levels[0],
+             qe = ee.fileInfo.images[0].levels.length > 1 && Pe.generateMipMaps;
+           Ne(Me.width, Me.height, qe, -1 !== ee.format, (() => {
+             ue(Pe, ee)
+ ... (3 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/384.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/384.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/384.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/384.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/384.js#L4)

```diff
-   56124: (OO, DO, MO) => {
+   55639: (ee, Pe, Ne) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/384.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/384.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/384.js#L6-L7)

```diff
-       ReadExrDataAsync: () => LD,
-       _ExrTextureLoader: () => QD
+       _HDRTextureLoader: () => Qe
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/384.js` (Changed code · before: `L9-L26` → after: `L8-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b) · [After (L8-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/384.js#L8-L75) · [Before (L9-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/384.js#L9-L26)

```diff
-     var TO = MO(43048),
-       SO = MO(43201),
-       HO = MO(43295);
-     const IO = 4,
-       uO = 4,
-       kO = 1,
-       aO = 2,
-       QO = 8,
-       LO = 65536,
-       gO = LO >> 3,
-       zO = 14,
-       EO = 65537,
-       PO = 1 << zO,
-       xO = PO - 1,
-       XO = 59,
-       pO = 63,
- ... (2 more removed lines; see GitHub link above)
+     var Me = Ne(43110);
+     class qe {
+       static ConvertPanoramaToCubemap(ee, Pe, Ne, Me) {
+         let qe, ye = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           Ye = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
+         if (!ee) throw "ConvertPanoramaToCubemap: input cannot be null";
+         if (ee.length != Pe * Ne * 3) {
+           if (ee.length != Pe * Ne * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
+           qe = 4
+         } else qe = 3;
+         return {
+           front: this.CreateCubemapTexture(Me, this.FACE_FRONT, ee, Pe, Ne, ye, Ye, qe),
+           back: this.CreateCubemapTexture(Me, this.FACE_BACK, ee, Pe, Ne, ye, Ye, qe),
+           left: this.CreateCubemapTexture(Me, this.FACE_LEFT, ee, Pe, Ne, ye, Ye, qe),
+           right: this.CreateCubemapTexture(Me, this.FACE_RIGHT, ee, Pe, Ne, ye, Ye, qe),
+           up: this.CreateCubemapTexture(Me, this.FACE_UP, ee, Pe, Ne, ye, Ye, qe),
+ ... (52 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/384.js` (Changed code · before: `L28-L33` → after: `L77-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7bR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b) · [After (L77-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/384.js#L77-L80) · [Before (L28-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/384.js#L28-L33)

```diff
-     function KO(OO, DO) {
-       const MO = new Uint8Array(OO);
-       let TO = 0;
-       for (; 0 != MO[DO.value + TO];) TO += 1;
-       const SO = (new TextDecoder).decode(MO.slice(DO.value, DO.value + TO));
-       return DO.value = DO.value + TO + 1, SO
+     function ye(ee, Pe, Ne, Me, qe, ye) {
+       qe > 0 ? (qe = function(ee, Pe) {
+         return Pe > 1023 ? ee * Math.pow(2, 1023) * Math.pow(2, Pe - 1023) : Pe < -1074 ? ee * Math.pow(2, -1074) * Math.pow(2, Pe + 1074) : ee * Math.pow(2, Pe)
+       }(1, qe - 136), ee[ye + 0] = Pe * qe, ee[ye + 1] = Ne * qe, ee[ye + 2] = Me * qe) : (ee[ye + 0] = 0, ee[ye + 1] = 0, ee[ye + 2] = 0)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/384.js` (Changed code · before: `L37-L164` → after: `L84-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7bR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b) · [After (L84-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/384.js#L84-L86) · [Before (L37-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/384.js#L37-L164)

```diff
-       const MO = OO.getInt32(DO.value, !0);
-       return DO.value += IO, MO
-     }
- 
-     function sO(OO, DO) {
-       const MO = OO.getUint32(DO.value, !0);
-       return DO.value += IO, MO
-     }
- 
-     function AO(OO, DO) {
-       const MO = OO.getUint8(DO.value);
-       return DO.value += kO, MO
-     }
- 
-     function RO(OO, DO) {
-       const MO = OO.getUint16(DO.value, !0);
- ... (112 more removed lines; see GitHub link above)
+       let Ne, Me = "";
+       for (let qe = Pe; qe < ee.length - Pe && (Ne = String.fromCharCode(ee[qe]), "\n" != Ne); qe++) Me += Ne;
+       return Me
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/384.js` (Changed code · before: `L168-L170` → after: `L90-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7bR90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b) · [After (L90-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/384.js#L90-L108) · [Before (L168-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/384.js#L168-L170)

```diff
-       for (let DO = 1; DO < OO.length; DO++) {
-         const MO = OO[DO - 1] + OO[DO] - 128;
-         OO[DO] = MO
+       let Pe = Ye(ee, 0);
+       if ("#" != Pe[0] || "?" != Pe[1]) throw "Bad HDR Format.";
+       let Ne = !1,
+         Me = !1,
+         qe = 0;
+       do {
+         qe += Pe.length + 1, Pe = Ye(ee, qe), "FORMAT=32-bit_rle_rgbe" == Pe ? Me = !0 : 0 == Pe.length && (Ne = !0)
+       } while (!Ne);
+       if (!Me) throw "HDR Bad header format, unsupported FORMAT";
+       qe += Pe.length + 1, Pe = Ye(ee, qe);
+       const ye = /^-Y (.*) \+X (.*)$/g.exec(Pe);
+       if (!ye || ye.length < 3) throw "HDR Bad header format, no size";
+       const te = parseInt(ye[2]),
+         le = parseInt(ye[1]);
+       if (te < 8 || te > 32767) throw "HDR Bad header format, unsupported size";
+       return qe += Pe.length + 1, {
+ ... (3 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/384.js` (Changed code · before: `L175-L274` → after: `L113-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7bR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b) · [After (L113-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/384.js#L113-L133) · [Before (L175-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/384.js#L175-L274)

```diff
-       let MO = 0,
-         TO = Math.floor((OO.length + 1) / 2),
-         SO = 0;
-       const HO = OO.length - 1;
-       for (; !(SO > HO) && (DO[SO++] = OO[MO++], !(SO > HO));) DO[SO++] = OO[TO++]
-     }! function(OO) {
-       OO[OO.NO_COMPRESSION = 0] = "NO_COMPRESSION", OO[OO.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", OO[OO.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", OO[OO.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", OO[OO.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", OO[OO.PXR24_COMPRESSION = 5] = "PX … [truncated]
-     }(CO || (CO = {})),
-     function(OO) {
-       OO[OO.INCREASING_Y = 0] = "INCREASING_Y", OO[OO.DECREASING_Y = 1] = "DECREASING_Y"
-     }(ZO || (ZO = {}));
-     const lO = 20000630;
- 
-     function dO(OO, DO) {
-       if (OO.getUint32(0, !0) != lO) throw new Error("Incorrect OpenEXR format");
-       const MO = OO.getUint8(4),
- ... (84 more removed lines; see GitHub link above)
+       return function(ee, Pe) {
+         let Ne = Pe.height;
+         const Me = Pe.width;
+         let qe, Ye, te, le, Qe, xe, Re, Le, me = Pe.dataPosition;
+         const he = new ArrayBuffer(4 * Me),
+           ue = new Uint8Array(he),
+           He = new ArrayBuffer(Pe.width * Pe.height * 4 * 3),
+           Xe = new Float32Array(He);
+         for (; Ne > 0;) {
+           if (qe = ee[me++], Ye = ee[me++], te = ee[me++], le = ee[me++], 2 != qe || 2 != Ye || 128 & te || Pe.width < 8 || Pe.width > 32767) return se(ee, Pe);
+           if ((te << 8 | le) != Me) throw "HDR Bad header format, wrong scan line width";
+           for (xe = 0, Le = 0; Le < 4; Le++)
+             for (Re = (Le + 1) * Me; xe < Re;)
+               if (qe = ee[me++], Ye = ee[me++], qe > 128) {
+                 if (Qe = qe - 128, 0 == Qe || Qe > Re - xe) throw "HDR Bad Format, bad scanline data (run)";
+                 for (; Qe-- > 0;) ue[xe++] = Ye
+ ... (5 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/384.js` (Changed code · before: `L277-L388` → after: `L136-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7bR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b) · [After (L136-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/384.js#L136-L137) · [Before (L277-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/384.js#L277-L388)

```diff
-       }! function(OO) {
-         for (let MO = 0; MO <= 58; ++MO) BO[MO] = 0;
-         for (let MO = 0; MO < EO; ++MO) BO[OO[MO]] += 1;
-         let DO = 0;
-         for (let MO = 58; MO > 0; --MO) {
-           const OO = DO + BO[MO] >> 1;
-           BO[MO] = DO, DO = OO
-         }
-         for (let MO = 0; MO < EO; ++MO) {
-           const DO = OO[MO];
-           DO > 0 && (OO[MO] = DO | BO[DO]++ << 6)
-         }
-       }(HO)
-     }
- 
-     function FO(OO) {
- ... (96 more removed lines; see GitHub link above)
+         return Xe
+       }(ee, Pe)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/384.js` (Changed code · before: `L392-L454` → after: `L141-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7bR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b) · [After (L141-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/384.js#L141-L148) · [Before (L392-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/384.js#L392-L454)

```diff
-       const MO = VO(OO),
-         TO = VO(DO),
-         SO = MO + (1 & TO) + (TO >> 1);
-       return {
-         a: SO,
-         b: SO - TO
-       }
-     }
- 
-     function GO(OO, DO) {
-       const MO = vO(OO),
-         TO = vO(DO),
-         SO = MO - (TO >> 1) & hO;
-       return {
-         a: TO + SO - qO & hO,
-         b: SO
- ... (47 more removed lines; see GitHub link above)
+       let Ne = Pe.height;
+       const Me = Pe.width;
+       let qe, Ye, te, le, se, Qe = Pe.dataPosition;
+       const xe = new ArrayBuffer(Pe.width * Pe.height * 4 * 3),
+         Re = new Float32Array(xe);
+       for (; Ne > 0;) {
+         for (se = 0; se < Pe.width; se++) qe = ee[Qe++], Ye = ee[Qe++], te = ee[Qe++], le = ee[Qe++], ye(Re, qe, Ye, te, le, (Pe.height - Ne) * Me * 3 + 3 * se);
+         Ne--
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/384.js` (Changed code · before: `L458-L720` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7bR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b) · [After (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/384.js#L152) · [Before (L458-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/384.js#L458-L720)

```diff
- 
-     function OD(OO) {
-       return new DataView(OO.array.buffer, OO.offset.value, OO.size)
-     }
- 
-     function DD(OO) {
-       const DO = OO.viewer.buffer.slice(OO.offset.value, OO.offset.value + OO.size),
-         MO = new Uint8Array(function(OO) {
-           let DO = OO.byteLength;
-           const MO = [];
-           let TO = 0;
-           const SO = new DataView(OO);
-           for (; DO > 0;) {
-             const OO = SO.getInt8(TO++);
-             if (OO < 0) {
-               const HO = -OO;
- ... (247 more removed lines; see GitHub link above)
+     qe.FACE_LEFT = [new Me.q(-1, -1, -1), new Me.q(1, -1, -1), new Me.q(-1, 1, -1), new Me.q(1, 1, -1)], qe.FACE_RIGHT = [new Me.q(1, -1, 1), new Me.q(-1, -1, 1), new Me.q(1, 1, 1), new Me.q(-1, 1, 1)], qe.FACE_FRONT = [new Me.q(1, -1, -1), new Me.q(1, -1, 1), new Me.q(1, 1, -1), … [truncated]
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/384.js` (Changed code · before: `L725-L726` → after: `L157-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7bR157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b) · [After (L157-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/384.js#L157-L158) · [Before (L725-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/384.js#L725-L726)

```diff
-       loadCubeData(OO, DO, MO, TO, SO) {
-         throw ".exr not supported in Cube."
+       loadCubeData() {
+         throw ".hdr not supported in Cube."
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/384.js` (Changed code · before: `L729-L743` → after: `L161-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7bR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b) · [After (L161-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/384.js#L161-L169) · [Before (L729-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/384.js#L729-L743)

```diff
-         const SO = new DataView(OO.buffer),
-           HO = {
-             value: 0
-           },
-           IO = dO(SO, HO);
-         kD(IO, SO, HO, uD.DefaultOutputType).then((OO => {
-           aD(OO, IO, SO, HO);
-           const TO = IO.dataWindow.xMax - IO.dataWindow.xMin + 1,
-             uO = IO.dataWindow.yMax - IO.dataWindow.yMin + 1;
-           MO(TO, uO, DO.generateMipMaps, !1, (() => {
-             const MO = DO.Dp();
-             DO.format = IO.format, DO.type = OO.textureType, DO.invertY = !1, DO._gammaSpace = !IO.linearSpace, OO.byteArray && MO._uploadDataToTextureDirectly(DO, OO.byteArray, 0, 0, void 0, !0)
-           }))
-         })).catch((OO => {
-           TO.e.Error("Failed to load EXR texture: ", OO)
+         const Me = new Uint8Array(ee.buffer, ee.byteOffset, ee.byteLength),
+           qe = te(Me),
+           ye = le(Me, qe),
+           Ye = qe.width * qe.height,
+           se = new Float32Array(4 * Ye);
+         for (let te = 0; te < Ye; te += 1) se[4 * te] = ye[3 * te], se[4 * te + 1] = ye[3 * te + 1], se[4 * te + 2] = ye[3 * te + 2], se[4 * te + 3] = 1;
+         Ne(qe.width, qe.height, Pe.generateMipMaps, !1, (() => {
+           const ee = Pe.IH();
+           Pe.type = 1, Pe.format = 5, Pe._gammaSpace = !1, ee._uploadDataToTextureDirectly(Pe, se)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/385.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/385.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703)

#### 1. `bundles/preprod.bloxd.io/chunks/js/385.js` (Changed code · before: `L4-L163` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/385.js#L4-L6) · [Before (L4-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/385.js#L4-L163)

```diff
-   56215: (OO, DO, MO) => {
-     MO.d(DO, {
-       b: () => IO
-     });
-     var TO = MO(43051);
-     const SO = "bakedVertexAnimation",
-       HO = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
-     TO.e.IncludesShadersStore[SO] || (TO.e.IncludesShadersStore[SO] = HO);
-     const IO = {
-       name: SO,
-       shader: HO
-     }
-   },
-   56166: (OO, DO, MO) => {
-     MO.d(DO, {
-       e: () => IO
- ... (144 more removed lines; see GitHub link above)
+   55644: (ee, Pe, Ne) => {
+     Ne.r(Pe), Ne.d(Pe, {
+       _KTXTextureLoader: () => he
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/385.js` (Changed code · before: `L165-L171` → after: `L8-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703) · [After (L8-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/385.js#L8-L47) · [Before (L165-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/385.js#L165-L171)

```diff
-     var TO = MO(43051);
-     const SO = "logDepthDeclaration",
-       HO = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
-     TO.e.IncludesShadersStore[SO] || (TO.e.IncludesShadersStore[SO] = HO);
-     const IO = {
-       name: SO,
-       shader: HO
+     var Me = Ne(42956);
+     class qe {
+       constructor(ee, Pe) {
+         if (this.data = ee, this.isInvalid = !1, !qe.IsValid(ee)) return this.isInvalid = !0, void Me.c.Error("texture missing KTX identifier");
+         const Ne = Uint32Array.BYTES_PER_ELEMENT,
+           ye = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * Ne),
+           Ye = 67305985 === ye.getUint32(0, !0);
+         return this.glType = ye.getUint32(1 * Ne, Ye), this.glTypeSize = ye.getUint32(2 * Ne, Ye), this.glFormat = ye.getUint32(3 * Ne, Ye), this.glInternalFormat = ye.getUint32(4 * Ne, Ye), this.glBaseInternalFormat = ye.getUint32(5 * Ne, Ye), this.pixelWidth = ye.getUint32(6 *  … [truncated]
+       }
+       uploadLevels(ee, Pe) {
+         switch (this.loadType) {
+           case qe.COMPRESSED_2D:
+             this._upload2DCompressedLevels(ee, Pe);
+           case qe.TEX_2D:
+           case qe.COMPRESSED_3D:
+           case qe.TEX_3D:
+ ... (24 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/385.js` (Changed code · before: `L173-L184` → after: `L49-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703) · [After (L49-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/385.js#L49-L78) · [Before (L173-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/385.js#L173-L184)

```diff
-   },
-   56245: (OO, DO, MO) => {
-     MO.d(DO, {
-       d: () => IO
-     });
-     var TO = MO(43051);
-     const SO = "logDepthVertex",
-       HO = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
-     TO.e.IncludesShadersStore[SO] || (TO.e.IncludesShadersStore[SO] = HO);
-     const IO = {
-       name: SO,
-       shader: HO
+     qe.HEADER_LEN = 64, qe.COMPRESSED_2D = 0, qe.COMPRESSED_3D = 1, qe.TEX_2D = 2, qe.TEX_3D = 3;
+     class ye {
+       constructor(ee) {
+         this._pendingActions = new Array, this._workerInfos = ee.map((ee => ({
+           workerPromise: Promise.resolve(ee),
+           idle: !0
+         })))
+       }
+       dispose() {
+         for (const ee of this._workerInfos) ee.workerPromise.then((ee => {
+           ee.terminate()
+         }));
+         this._workerInfos.length = 0, this._pendingActions.length = 0
+       }
+       push(ee) {
+         this._executeOnIdleWorker(ee) || this._pendingActions.push(ee)
+ ... (14 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/385.js` (Changed code · before: `L186-L197` → after: `L80-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703) · [After (L80-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/385.js#L80-L106) · [Before (L186-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/385.js#L186-L197)

```diff
-   },
-   56177: (OO, DO, MO) => {
-     MO.d(DO, {
-       e: () => IO
-     });
-     var TO = MO(43051);
-     const SO = "mainUVVaryingDeclaration",
-       HO = "#ifdef MAINUV{X}\nvarying vec2 vMainUV{X};\n#endif\n";
-     TO.e.IncludesShadersStore[SO] || (TO.e.IncludesShadersStore[SO] = HO);
-     const IO = {
-       name: SO,
-       shader: HO
+     class Ye extends ye {
+       constructor(ee, Pe) {
+         let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ye.DefaultOptions;
+         super([]), this._maxWorkers = ee, this._createWorkerAsync = Pe, this._options = Ne
+       }
+       push(ee) {
+         if (!this._executeOnIdleWorker(ee))
+           if (this._workerInfos.length < this._maxWorkers) {
+             const Pe = {
+               workerPromise: this._createWorkerAsync(),
+               idle: !1
+             };
+             this._workerInfos.push(Pe), this._execute(Pe, ee)
+           } else this._pendingActions.push(ee)
+       }
+       _execute(ee, Pe) {
+ ... (11 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/385.js` (Changed code · before: `L199-L210` → after: `L108-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703) · [After (L108-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/385.js#L108-L115) · [Before (L199-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/385.js#L199-L210)

```diff
-   },
-   56137: (OO, DO, MO) => {
-     MO.d(DO, {
-       d: () => IO
-     });
-     var TO = MO(43051);
-     const SO = "meshUboDeclaration",
-       HO = "#ifdef WEBGL2\nuniform mat4 world;uniform float visibility;\n#else\nlayout(std140,column_major) uniform;uniform Mesh\n{mat4 world;float visibility;};\n#endif\n#define WORLD_UBO\n";
-     TO.e.IncludesShadersStore[SO] || (TO.e.IncludesShadersStore[SO] = HO);
-     const IO = {
-       name: SO,
-       shader: HO
+     Ye.DefaultOptions = {
+       idleTimeElapsedBeforeRelease: 1e3
+     };
+     var te, le, se, Qe = Ne(43243);
+ 
+     function xe(ee, Pe) {
+       const Ne = Pe?.jsDecoderModule || KTX2DECODER;
+       ee && (ee.wasmBaseUrl && (Ne.Transcoder.WasmBaseUrl = ee.wasmBaseUrl), ee.wasmUASTCToASTC && (Ne.LiteTranscoder_UASTC_ASTC.WasmModuleURL = ee.wasmUASTCToASTC), ee.wasmUASTCToBC7 && (Ne.LiteTranscoder_UASTC_BC7.WasmModuleURL = ee.wasmUASTCToBC7), ee.wasmUASTCToRGBA_UNORM &&  … [truncated]
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/385.js` (Changed code · before: `L212-L223` → after: `L117-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703) · [After (L117-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/385.js#L117-L302) · [Before (L212-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/385.js#L212-L223)

```diff
-   },
-   56130: (OO, DO, MO) => {
-     MO.d(DO, {
-       d: () => IO
-     });
-     var TO = MO(43051);
-     const SO = "sceneUboDeclaration",
-       HO = "layout(std140,column_major) uniform;uniform Scene {mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nmat4 view;mat4 projection;vec4 vEyePosition;mat4 inverseProjection;};\n";
-     TO.e.IncludesShadersStore[SO] || (TO.e.IncludesShadersStore[SO] = HO);
-     const IO = {
-       name: SO,
-       shader: HO
+ 
+     function Re(ee) {
+       let Pe;
+       "undefined" === typeof ee && "undefined" !== typeof KTX2DECODER && (ee = KTX2DECODER), onmessage = Ne => {
+         if (Ne.data) switch (Ne.data.action) {
+           case "init": {
+             const Me = Ne.data.urls;
+             Me && (Me.jsDecoderModule && "undefined" === typeof ee && (importScripts(Me.jsDecoderModule), ee = KTX2DECODER), xe(Me)), Ne.data.wasmBinaries && xe(void 0, {
+               ...Ne.data.wasmBinaries,
+               jsDecoderModule: ee
+             }), Pe = new ee.KTX2Decoder, postMessage({
+               action: "init"
+             });
+             break
+           }
+           case "setDefaultDecoderOptions":
+ ... (170 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/385.js` (Changed code · before: `L225-L236` → after: `L304-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703) · [After (L304-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/385.js#L304-L350) · [Before (L225-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/385.js#L225-L236)

```diff
-   },
-   56237: (OO, DO, MO) => {
-     MO.d(DO, {
-       d: () => IO
-     });
-     var TO = MO(43051);
-     const SO = "vertexColorMixing",
-       HO = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvColor=vec4(1.0);\n#ifdef VERTEXCOLOR\n#ifdef VERTEXALPHA\nvColor*=colorUpdated;\n#else\nvColor.rgb*=colorUpdated.rgb;\n#endif\n#endif\n#ifdef INSTANCESCOLOR\nvColor*=instanceColor;\n#endif\n#e … [truncated]
-     TO.e.IncludesShadersStore[SO] || (TO.e.IncludesShadersStore[SO] = HO);
-     const IO = {
-       name: SO,
-       shader: HO
+ 
+     function me(ee) {
+       switch (ee) {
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
+ ... (31 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/385.js` (Changed code · before: `L238-L385` → after: `L352-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703) · [After (L352-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/385.js#L352-L420) · [Before (L238-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/385.js#L238-L385)

```diff
-   },
-   56128: (OO, DO, MO) => {
-     MO.r(DO), MO.d(DO, {
-       defaultVertexShader: () => jD
-     });
-     var TO = MO(43051);
-     const SO = "decalVertexDeclaration",
-       HO = "#ifdef DECAL\nuniform vec4 vDecalInfos;uniform mat4 decalMatrix;\n#endif\n";
-     TO.e.IncludesShadersStore[SO] || (TO.e.IncludesShadersStore[SO] = HO);
-     const IO = {
-         name: SO,
-         shader: HO
-       },
-       uO = "defaultVertexDeclaration",
-       kO = "uniform mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nuniform mat4 view;\n#ifdef DIFFUSE\nuniform mat4 diffuseMatrix;uniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform mat4 ambientMatrix;uniform vec2 vAmbientInfos;\n#endif\n#ifdef O … [truncated]
-     TO.e.IncludesShadersStore[uO] || (TO.e.IncludesShadersStore[uO] = kO);
- ... (132 more removed lines; see GitHub link above)
+     Le.URLConfig = {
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
+     }, Le.DefaultNumWorkers = Le.GetDefaultNumWorkers(), Le.DefaultDecoderOptions = new class {
+       constructor() {
+         this._isDirty = !0, this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = !0, this._ktx2DecoderOptions = {}
+       }
+       get isDirty() {
+ ... (53 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/385.js` (Changed code · before: `L387-L395` → after: `L422-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703R422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703) · [After (L422-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/385.js#L422-L451) · [Before (L387-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/385.js#L387-L395)

```diff
-     var UD = MO(56245);
-     const sD = "defaultVertexShader",
-       AD = "#define CUSTOM_VERTEX_EXTENSION\n#include<__decl__defaultVertex>\n#define CUSTOM_VERTEX_BEGIN\nattribute vec3 position;\n#ifdef NORMAL\nattribute vec3 normal;\n#endif\n#ifdef TANGENT\nattribute vec4 tangent;\n#endif\n#ifdef UV1\nattribute vec2 uv;\n#endif\n#include<uv … [truncated]
-     TO.e.ShadersStore[sD] || (TO.e.ShadersStore[sD] = AD);
-     const RD = [IO, aO, QO.d, LO.d, gO.b, PO, xO.d, XO.e, pO.e, wO.b, KO, UO.e, RO, yO, iO.e, YO.c, NO, qO, cO, mO, FO.b, vO, GO, nO.c, OD.b, DD.b, SD, uD, QD, zD, ED.c, PD.d, pD, wD.d, KD, UD.d];
-     for (const eD of RD) TO.e.IncludesShadersStore[eD.name] || (TO.e.IncludesShadersStore[eD.name] = eD.shader);
-     const jD = {
-       name: sD,
-       shader: AD
+     class he {
+       constructor() {
+         this.supportCascades = !1
+       }
+       loadCubeData(ee, Pe, Ne, Me) {
+         if (Array.isArray(ee)) return;
+         Pe._invertVScale = !Pe.invertY;
+         const ye = Pe.IH(),
+           Ye = new qe(ee, 6),
+           te = me(Ye.glInternalFormat);
+         null !== te ? (Pe.format = te, Pe._useSRGBBuffer = ye._getUseSRGBBuffer(!0, !Pe.generateMipMaps), Pe._gammaSpace = !0) : Pe.format = Ye.glInternalFormat;
+         const le = Ye.numberOfMipmapLevels > 1 && Pe.generateMipMaps;
+         ye._unpackFlipY(!0), Ye.uploadLevels(Pe, Pe.generateMipMaps), Pe.width = Ye.pixelWidth, Pe.height = Ye.pixelHeight, ye._setCubeMapTextureParams(Pe, le, Ye.numberOfMipmapLevels - 1), Pe.isReady = !0, Pe.onLoadedObservable.notifyObservers(Pe), Pe.onLoadedObservable.clear(), … [truncated]
+       }
+       loadData(ee, Pe, Ne, ye) {
+         if (qe.IsValid(ee)) {
+ ... (14 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/386.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/386.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-85ddbb5c8dcecf97483550c985fe9634b1bf2b0dc35b7b826154a2e62b065d9e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/386.js` (Changed code · before: `L4-L33` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-85ddbb5c8dcecf97483550c985fe9634b1bf2b0dc35b7b826154a2e62b065d9eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-85ddbb5c8dcecf97483550c985fe9634b1bf2b0dc35b7b826154a2e62b065d9e) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/386.js#L4-L6) · [Before (L4-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/386.js#L4-L33)

```diff
-   56146: (OO, DO, MO) => {
-     MO.d(DO, {
-       b: () => IO
-     });
-     var TO = MO(43051);
-     MO(56130), MO(56137);
-     const SO = "defaultUboDeclaration",
-       HO = "layout(std140,column_major) uniform;uniform Material\n{vec4 diffuseLeftColor;vec4 diffuseRightColor;vec4 opacityParts;vec4 reflectionLeftColor;vec4 reflectionRightColor;vec4 refractionLeftColor;vec4 refractionRightColor;vec4 emissiveLeftColor;vec4 emissiveRightColor;v … [truncated]
-     TO.e.IncludesShadersStore[SO] || (TO.e.IncludesShadersStore[SO] = HO);
-     const IO = {
-       name: SO,
-       shader: HO
-     }
-   },
-   56177: (OO, DO, MO) => {
-     MO.d(DO, {
- ... (14 more removed lines; see GitHub link above)
+   55646: (ee, Pe, Ne) => {
+     Ne.r(Pe), Ne.d(Pe, {
+       _TGATextureLoader: () => te
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/386.js` (Changed code · before: `L35-L41` → after: `L8-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-85ddbb5c8dcecf97483550c985fe9634b1bf2b0dc35b7b826154a2e62b065d9eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-85ddbb5c8dcecf97483550c985fe9634b1bf2b0dc35b7b826154a2e62b065d9e) · [After (L8-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/386.js#L8-L24) · [Before (L35-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/386.js#L35-L41)

```diff
-     var TO = MO(43051);
-     const SO = "meshUboDeclaration",
-       HO = "#ifdef WEBGL2\nuniform mat4 world;uniform float visibility;\n#else\nlayout(std140,column_major) uniform;uniform Mesh\n{mat4 world;float visibility;};\n#endif\n#define WORLD_UBO\n";
-     TO.e.IncludesShadersStore[SO] || (TO.e.IncludesShadersStore[SO] = HO);
-     const IO = {
-       name: SO,
-       shader: HO
+     var Me = Ne(42956);
+ 
+     function qe(ee) {
+       let Pe = 0;
+       return {
+         id_length: ee[Pe++],
+         colormap_type: ee[Pe++],
+         image_type: ee[Pe++],
+         colormap_index: ee[Pe++] | ee[Pe++] << 8,
+         colormap_length: ee[Pe++] | ee[Pe++] << 8,
+         colormap_size: ee[Pe++],
+         origin: [ee[Pe++] | ee[Pe++] << 8, ee[Pe++] | ee[Pe++] << 8],
+         width: ee[Pe++] | ee[Pe++] << 8,
+         height: ee[Pe++] | ee[Pe++] << 8,
+         pixel_size: ee[Pe++],
+         flags: ee[17]
+ ... (1 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/386.js` (Changed code · before: `L43-L54` → after: `L26-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-85ddbb5c8dcecf97483550c985fe9634b1bf2b0dc35b7b826154a2e62b065d9eR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-85ddbb5c8dcecf97483550c985fe9634b1bf2b0dc35b7b826154a2e62b065d9e) · [After (L26-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/386.js#L26-L85) · [Before (L43-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/386.js#L43-L54)

```diff
-   },
-   56130: (OO, DO, MO) => {
-     MO.d(DO, {
-       d: () => IO
-     });
-     var TO = MO(43051);
-     const SO = "sceneUboDeclaration",
-       HO = "layout(std140,column_major) uniform;uniform Scene {mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nmat4 view;mat4 projection;vec4 vEyePosition;mat4 inverseProjection;};\n";
-     TO.e.IncludesShadersStore[SO] || (TO.e.IncludesShadersStore[SO] = HO);
-     const IO = {
-       name: SO,
-       shader: HO
+ 
+     function ye(ee, Pe) {
+       if (Pe.length < 19) return void Me.c.Error("Unable to load TGA file - Not enough data to contain header");
+       let Ne = 18;
+       const ye = qe(Pe);
+       if (ye.id_length + Ne > Pe.length) return void Me.c.Error("Unable to load TGA file - Not enough data");
+       Ne += ye.id_length;
+       let te, le = !1,
+         se = !1,
+         Qe = !1;
+       switch (ye.image_type) {
+         case 9:
+           le = !0;
+         case 1:
+           se = !0;
+           break;
+ ... (44 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/386.js` (Changed code · before: `L73-L74` → after: `L88-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-85ddbb5c8dcecf97483550c985fe9634b1bf2b0dc35b7b826154a2e62b065d9eR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-85ddbb5c8dcecf97483550c985fe9634b1bf2b0dc35b7b826154a2e62b065d9e) · [After (L88-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/386.js#L88-L156) · [Before (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/386.js#L73-L74)

```diff
-       name: uO,
-       shader: kO
+       GetTGAHeader: qe,
+       UploadContent: ye,
+       _getImageData8bits: function(ee, Pe, Ne, Me, qe, ye, Ye, te, le) {
+         const se = Ne,
+           Qe = Pe,
+           xe = ee.width,
+           Re = ee.height;
+         let Le, me, he, ue = 0;
+         const He = new Uint8Array(xe * Re * 4);
+         for (he = Me; he !== ye; he += qe)
+           for (me = Ye; me !== le; me += te, ue++) Le = se[ue], He[4 * (me + xe * he) + 3] = 255, He[4 * (me + xe * he) + 2] = Qe[3 * Le + 0], He[4 * (me + xe * he) + 1] = Qe[3 * Le + 1], He[4 * (me + xe * he) + 0] = Qe[3 * Le + 2];
+         return He
+       },
+       _getImageData16bits: function(ee, Pe, Ne, Me, qe, ye, Ye, te, le) {
+         const se = Ne,
+           Qe = ee.width,
+ ... (53 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/386.js` (Changed code · before: `L76-L231` → after: `L158-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-85ddbb5c8dcecf97483550c985fe9634b1bf2b0dc35b7b826154a2e62b065d9eR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-85ddbb5c8dcecf97483550c985fe9634b1bf2b0dc35b7b826154a2e62b065d9e) · [After (L158-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/386.js#L158-L171) · [Before (L76-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/386.js#L76-L231)

```diff
-     var QO = MO(56130),
-       LO = MO(56137),
-       gO = MO(56146),
-       zO = MO(56255),
-       EO = MO(56258);
-     const PO = "oitDeclaration",
-       xO = "#ifdef ORDER_INDEPENDENT_TRANSPARENCY\n#extension GL_EXT_draw_buffers : require\nlayout(location=0) out vec2 depth; \nlayout(location=1) out vec4 frontColor;layout(location=2) out vec4 backColor;\n#define MAX_DEPTH 99999.0\nhighp vec4 gl_FragColor;uniform sampler2D oi … [truncated]
-     TO.e.IncludesShadersStore[PO] || (TO.e.IncludesShadersStore[PO] = xO);
-     const XO = {
-       name: PO,
-       shader: xO
-     };
-     var pO = MO(56177),
-       wO = MO(56154);
-     const CO = "lightFragmentDeclaration",
-       ZO = "#ifdef LIGHT{X}\nuniform vec4 vLightData{X};uniform vec4 vLightDiffuse{X};\n#ifdef SPECULARTERM\nuniform vec4 vLightSpecular{X};\n#else\nvec4 vLightSpecular{X}=vec4(0.);\n#endif\n#ifdef SHADOW{X}\n#ifdef SHADOWCSM{X}\nuniform mat4 lightMatrix{X}[SHADOWCSMNUM_CASCADES{ … [truncated]
- ... (140 more removed lines; see GitHub link above)
+     class te {
+       constructor() {
+         this.supportCascades = !1
+       }
+       loadCubeData() {
+         throw ".env not supported in Cube."
+       }
+       loadData(ee, Pe, Ne) {
+         const Me = new Uint8Array(ee.buffer, ee.byteOffset, ee.byteLength),
+           Ye = qe(Me);
+         Ne(Ye.width, Ye.height, Pe.generateMipMaps, !1, (() => {
+           ye(Pe, Me)
+         }))
+       }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/387.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/387.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-bbed0cd75350073ed4cc8d514e3fc003c0ebee9e0ea9d5156357fdcb6a698358)

#### 1. `bundles/preprod.bloxd.io/chunks/js/387.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-bbed0cd75350073ed4cc8d514e3fc003c0ebee9e0ea9d5156357fdcb6a698358R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-bbed0cd75350073ed4cc8d514e3fc003c0ebee9e0ea9d5156357fdcb6a698358) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/387.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/387.js#L4-L6)

```diff
-   56292: (OO, DO, MO) => {
-     MO.d(DO, {
-       c: () => IO
+   55648: (ee, Pe, Ne) => {
+     Ne.r(Pe), Ne.d(Pe, {
+       ReadExrDataAsync: () => xP,
+       _ExrTextureLoader: () => QP
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/387.js` (Changed code · before: `L8-L145` → after: `L9-L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-bbed0cd75350073ed4cc8d514e3fc003c0ebee9e0ea9d5156357fdcb6a698358R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-bbed0cd75350073ed4cc8d514e3fc003c0ebee9e0ea9d5156357fdcb6a698358) · [After (L9-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/387.js#L9-L771) · [Before (L8-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/387.js#L8-L145)

```diff
-     var TO = MO(43051);
-     const SO = "clipPlaneFragment",
-       HO = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
-     TO.e.IncludesShadersStore[SO] || (TO.e.IncludesShadersStore[SO] = HO);
-     const IO = {
-       name: SO,
-       shader: HO
-     }
-   },
-   56277: (OO, DO, MO) => {
-     MO.d(DO, {
-       d: () => IO
-     });
-     var TO = MO(43051);
-     const SO = "clipPlaneFragmentDeclaration",
-       HO = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
- ... (122 more removed lines; see GitHub link above)
+     var Me = Ne(42956),
+       qe = Ne(43127),
+       ye = Ne(43220);
+     const Ye = 4,
+       te = 4,
+       le = 1,
+       se = 2,
+       Qe = 8,
+       xe = 65536,
+       Re = xe >> 3,
+       Le = 14,
+       me = 65537,
+       he = 1 << Le,
+       ue = he - 1,
+       He = 59,
+       Xe = 63,
+ ... (747 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/388.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/388.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/388.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/388.js#L4)

```diff
-   56292: (OO, DO, MO) => {
+   55729: (ee, Pe, Ne) => {
```
