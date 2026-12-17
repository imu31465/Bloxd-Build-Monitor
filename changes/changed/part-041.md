# Changed — Bundle Modifications Report (Part 041 / 102)

- **Updated at**: `2026-12-18T01:20 JST`
- **Part**: `41 / 102` (**302** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 040](part-040.md) · [Part 042 →](part-042.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/370.js` (awn0ps.888c7eee → kq0h7.48001e13 · continued)

- **File**: `bundles/bloxd.io/chunks/js/370.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4)

#### 1. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L4-L15642` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/370.js#L4-L9) · [Before (L4-L15642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/370.js#L4-L15642)

```diff
-   55383: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       e: () => SP,
-       f: () => HP,
-       j: () => nP,
-       m: () => ow,
-       q: () => iP,
-       u: () => Lw,
-       v: () => QP
-     });
-     var Fw = Uw(55385),
-       Dw = Uw(55391),
-       uw = Uw(55407);
-     class jw {
-       constructor(ww, Pw, Uw, Fw) {
-         this.state = ww, this.pos = Pw, this.explicit = Uw, this.view = Fw, this.abortListeners = [], this.abortOnDocChange = !1
- ... (15623 more removed lines; see GitHub link above)
+   55562: (OO, DO, MO) => {
+     function TO() {
+       return TO = Object.assign ? Object.assign.bind() : function(OO) {
+         for (var DO = 1; DO < arguments.length; DO++) {
+           var MO = arguments[DO];
+           for (var TO in MO)({}).hasOwnProperty.call(MO, TO) && (OO[TO] = MO[TO])
```

#### 2. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L15644-L15646` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/370.js#L11-L12) · [Before (L15644-L15646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/370.js#L15644-L15646)

```diff
-         Pw = Dw.mapped, Uw--, Fw = Dw.selectionsAfter
-       }
-       return Fw.length ? [mw.selection(Fw)] : zw
+         return OO
+       }, TO.apply(null, arguments)
```

#### 3. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L15649-L15714` → after: `L35-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L35-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/370.js#L35-L66) · [Before (L15649-L15714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/370.js#L15649-L15714)

```diff
-     function xw(ww, Pw, Uw) {
-       let Fw = Bw(ww.selectionsAfter.length ? ww.selectionsAfter.map((ww => ww.map(Pw))) : zw, Uw);
-       if (!ww.changes) return mw.selection(Fw);
-       let Dw = ww.changes.map(Pw),
-         uw = Pw.mapDesc(ww.changes, !0),
-         pw = ww.mapped ? ww.mapped.composeDesc(uw) : uw;
-       return new mw(Dw, jw.H.mapEffects(ww.effects, Pw), pw, ww.startSelection.map(uw), Fw)
-     }
-     const Gw = /^(input\.type|delete)($|\.)/;
-     class vw {
-       constructor(ww, Pw) {
-         let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-           Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : void 0;
-         this.done = ww, this.undone = Pw, this.prevTime = Uw, this.prevUserEvent = Fw
-       }
-       isolate() {
- ... (50 more removed lines; see GitHub link above)
+     function uO(OO, DO, MO, SO, HO) {
+       void 0 === SO && (SO = {});
+       var IO = TO({}, QO(MO), SO),
+         uO = function(OO, DO, MO, SO, HO) {
+           var IO = [].concat(DO),
+             uO = zO(OO, MO, SO),
+             kO = uO.compilerHost,
+             aO = uO.updateFile,
+             QO = uO.deleteFile,
+             LO = new Map,
+             gO = 0,
+             EO = TO({}, kO, {
+               getProjectVersion: function() {
+                 return gO.toString()
+               },
+               getCompilationSettings: function() {
+ ... (16 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L15716-L15721` → after: `L68-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L68-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/370.js#L68-L87) · [Before (L15716-L15721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/370.js#L15716-L15721)

```diff
-             filter: !1,
-             userEvent: 0 == ww ? "undo" : "redo",
-             scrollIntoView: !0
-           })
-         }
-         return null
+             PO = {
+               languageServiceHost: EO,
+               updateFile: function(OO) {
+                 gO++, LO.set(OO.fileName, gO.toString()), IO.includes(OO.fileName) || IO.push(OO.fileName), aO(OO)
+               },
+               deleteFile: function(OO) {
+                 gO++, LO.set(OO.fileName, gO.toString());
+                 var DO = IO.indexOf(OO.fileName); - 1 !== DO && IO.splice(DO, 1), QO(OO)
+               }
+             };
+           return PO
+         }(OO, DO, IO, MO, HO),
+         kO = uO.languageServiceHost,
+         aO = uO.updateFile,
+         LO = uO.deleteFile,
+         gO = MO.createLanguageService(kO),
+ ... (4 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L15723-L15800` → after: `L89-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L89-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/370.js#L89-L115) · [Before (L15723-L15800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/370.js#L15723-L15800)

```diff
-     }
-     vw.empty = new vw(zw, zw);
-     const Cw = [{
-       key: "Mod-z",
-       run: dw,
-       preventDefault: !0
-     }, {
-       key: "Mod-y",
-       mac: "Mod-Shift-z",
-       run: Hw,
-       preventDefault: !0
-     }, {
-       linux: "Ctrl-Shift-z",
-       run: Hw,
-       preventDefault: !0
-     }, {
- ... (62 more removed lines; see GitHub link above)
+       return {
+         name: "vfs",
+         sys: OO,
+         languageService: gO,
+         getSourceFile: function(OO) {
+           var DO;
+           return null == (DO = gO.getProgram()) ? void 0 : DO.getSourceFile(OO)
+         },
+         createFile: function(OO, DO) {
+           aO(MO.createSourceFile(OO, DO, IO.target, !1))
+         },
+         updateFile: function(OO, DO, TO) {
+           var SO = gO.getProgram().getSourceFile(OO);
+           if (!SO) throw new Error("Did not find a source file for " + OO);
+           var HO = SO.text,
+             IO = null != TO ? TO : MO.createTextSpan(0, HO.length),
+ ... (11 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L15816-L15831` → after: `L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/370.js#L120) · [Before (L15816-L15831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/370.js#L15816-L15831)

```diff
-       let Pw, Uw = ww.scrollDOM.clientHeight < ww.scrollDOM.scrollHeight - 2,
-         Fw = 0,
-         Dw = 0;
-       if (Uw) {
-         for (let Pw of ww.state.facet(pw.l.scrollMargins)) {
-           let Uw = Pw(ww);
-           (null === Uw || void 0 === Uw ? void 0 : Uw.top) && (Fw = Math.max(null === Uw || void 0 === Uw ? void 0 : Uw.top, Fw)), (null === Uw || void 0 === Uw ? void 0 : Uw.bottom) && (Dw = Math.max(null === Uw || void 0 === Uw ? void 0 : Uw.bottom, Dw))
-         }
-         Pw = ww.scrollDOM.clientHeight - Fw - Dw
-       } else Pw = (ww.dom.ownerDocument.defaultView || window).innerHeight;
-       return {
-         marginTop: Fw,
-         marginBottom: Dw,
-         selfScroll: Uw,
-         height: Math.max(ww.defaultLineHeight, Pw - 5)
-       }
+       throw new Error("Method '" + OO + "' is not implemented.")
```

#### 7. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L15835-L15863` → after: `L124-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L124-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/370.js#L124-L128) · [Before (L15835-L15863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/370.js#L15835-L15863)

```diff
-       let Uw, Fw = FP(ww),
-         {
-           state: Dw
-         } = ww,
-         uw = yw(Dw.selection, (Uw => Uw.empty ? ww.moveVertically(Uw, Pw, Fw.height) : Tw(Uw, Pw)));
-       if (uw.eq(Dw.selection)) return !1;
-       if (Fw.selfScroll) {
-         let Pw = ww.coordsAtPos(Dw.selection.main.head),
-           jw = ww.scrollDOM.getBoundingClientRect(),
-           ow = jw.top + Fw.marginTop,
-           Lw = jw.bottom - Fw.marginBottom;
-         Pw && Pw.top > ow && Pw.bottom < Lw && (Uw = pw.l.scrollIntoView(uw.main.head, {
-           y: "start",
-           yMargin: Pw.top - ow
-         }))
-       }
- ... (13 more removed lines; see GitHub link above)
+       return function() {
+         for (var MO = arguments.length, TO = new Array(MO), SO = 0; SO < MO; SO++) TO[SO] = arguments[SO];
+         var HO = DO.apply(void 0, TO),
+           uO = "string" === typeof HO ? HO.slice(0, 80) + "..." : HO;
+         return IO.apply(void 0, ["> " + OO].concat(TO)), IO("< " + uO), HO
```

#### 8. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L15891-L15935` → after: `L131-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L131-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/370.js#L131-L144) · [Before (L15891-L15935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/370.js#L15891-L15935)

```diff
-     const tP = ww => KP(ww, !Vw(ww)),
-       eP = ww => KP(ww, Vw(ww));
- 
-     function QP(ww, Pw) {
-       return LP(ww, (Uw => ww.moveByGroup(Uw, Pw)))
-     }
- 
-     function hP(ww, Pw) {
-       return LP(ww, (Uw => ww.moveVertically(Uw, Pw)))
-     }
-     const EP = ww => hP(ww, !1),
-       ZP = ww => hP(ww, !0);
- 
-     function gP(ww, Pw) {
-       return LP(ww, (Uw => ww.moveVertically(Uw, Pw, FP(ww).height)))
-     }
- ... (29 more removed lines; see GitHub link above)
+     var QO = function(OO) {
+         return TO({}, OO.getDefaultCompilerOptions(), {
+           jsx: OO.JsxEmit.React,
+           strict: !0,
+           esModuleInterop: !0,
+           module: OO.ModuleKind.ESNext,
+           suppressOutputPathCheck: !0,
+           skipLibCheck: !0,
+           skipDefaultLibCheck: !0
+         }, OO.versionMajorMinor && Number(OO.versionMajorMinor.split(".")[0]) >= 6 ? {
+           ignoreDeprecations: "6.0"
+         } : {
+           moduleResolution: OO.ModuleResolutionKind.NodeJs
+         })
```

#### 9. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L15937-L15945` → after: `L146-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L146-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/370.js#L146-L147) · [Before (L15937-L15945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/370.js#L15937-L15945)

```diff
-       lP = ww => {
-         let {
-           state: Pw,
-           dispatch: Uw
-         } = ww;
-         return Uw(Rw(Pw, {
-           anchor: Pw.selection.main.anchor,
-           head: Pw.doc.length
-         })), !0
+       LO = function(OO) {
+         return OO.replace("/", "/lib.").toLowerCase()
```

#### 10. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L16121-L16326` → after: `L151-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L151-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/370.js#L151-L154) · [Before (L16121-L16326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/370.js#L16121-L16326)

```diff
-       return Pw => {
-         let {
-           state: Uw,
-           dispatch: Fw
-         } = Pw;
-         if (Uw.readOnly) return !1;
-         let Dw = Uw.changeByRange((Pw => {
-           let {
-             from: Fw,
-             to: Dw
-           } = Pw, uw = Uw.doc.lineAt(Fw), pw = !ww && Fw == Dw && function(ww, Pw) {
-             if (/\(\)|\[\]|\{\}/.test(ww.sliceDoc(Pw - 1, Pw + 1))) return {
-               from: Pw,
-               to: Pw
-             };
-             let Uw, Fw = (0, ow.sb)(ww).resolveInner(Pw),
- ... (190 more removed lines; see GitHub link above)
+       return {
+         args: [],
+         createDirectory: function() {
+           return kO("createDirectory")
```

#### 11. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L16328-L16554` → after: `L156-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L156-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/370.js#L156-L159) · [Before (L16328-L16554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/370.js#L16328-L16554)

```diff
-         preventDefault: !0
-       }, {
-         key: "Mod-[",
-         run: CP
-       }, {
-         key: "Mod-]",
-         run: vP
-       }, {
-         key: "Mod-Alt-\\",
-         run: ww => {
-           let {
-             state: Pw,
-             dispatch: Uw
-           } = ww;
-           if (Pw.readOnly) return !1;
-           let Fw = Object.create(null),
- ... (211 more removed lines; see GitHub link above)
+         directoryExists: aO("directoryExists", (function(DO) {
+           return Array.from(OO.keys()).some((function(OO) {
+             return OO.startsWith(DO)
+           }))
```

#### 12. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L16556-L16703` → after: `L161-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L161-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/370.js#L161-L162) · [Before (L16556-L16703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/370.js#L16556-L16703)

```diff
-         preventDefault: !0
-       }].concat([{
-         key: "Ctrl-b",
-         run: rw,
-         shift: tP,
-         preventDefault: !0
-       }, {
-         key: "Ctrl-f",
-         run: Iw,
-         shift: eP
-       }, {
-         key: "Ctrl-p",
-         run: PP,
-         shift: EP
-       }, {
-         key: "Ctrl-n",
- ... (132 more removed lines; see GitHub link above)
+         exit: function() {
+           return kO("exit")
```

#### 13. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L16705-L16746` → after: `L164-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L164-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/370.js#L164-L168) · [Before (L16705-L16746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/370.js#L16705-L16746)

```diff
-         ".cm-content": {
-           caretColor: KU
-         },
-         ".cm-cursor, .cm-dropCursor": {
-           borderLeftColor: KU
-         },
-         "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
-           backgroundColor: LU
-         },
-         ".cm-panels": {
-           backgroundColor: uU,
-           color: bP
-         },
-         ".cm-panels.cm-panels-top": {
-           borderBottom: "2px solid black"
-         },
- ... (26 more removed lines; see GitHub link above)
+         fileExists: aO("fileExists", (function(DO) {
+           return OO.has(DO) || OO.has(LO(DO))
+         })),
+         getCurrentDirectory: function() {
+           return "/"
```

#### 14. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L16748-L16751` → after: `L170-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L170-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/370.js#L170-L171) · [Before (L16748-L16751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/370.js#L16748-L16751)

```diff
-         ".cm-foldPlaceholder": {
-           backgroundColor: "transparent",
-           border: "none",
-           color: "#ddd"
+         getDirectories: function() {
+           return []
```

#### 15. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L16753-L16755` → after: `L173-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L173-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/370.js#L173-L174) · [Before (L16753-L16755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/370.js#L16753-L16755)

```diff
-         ".cm-tooltip": {
-           border: "none",
-           backgroundColor: oU
+         getExecutingFilePath: function() {
+           return kO("getExecutingFilePath")
```

#### 16. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L16757-L16759` → after: `L176-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L176-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/370.js#L176-L184) · [Before (L16757-L16759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/370.js#L16757-L16759)

```diff
-         ".cm-tooltip .cm-tooltip-arrow:before": {
-           borderTopColor: "transparent",
-           borderBottomColor: "transparent"
+         readDirectory: aO("readDirectory", (function(DO) {
+           return "/" === DO ? Array.from(OO.keys()) : []
+         })),
+         readFile: aO("readFile", (function(DO) {
+           var MO;
+           return null != (MO = OO.get(DO)) ? MO : OO.get(LO(DO))
+         })),
+         resolvePath: function(OO) {
+           return OO
```

#### 17. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L16761-L16763` → after: `L186-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L186-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/370.js#L186-L189) · [Before (L16761-L16763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/370.js#L16761-L16763)

```diff
-         ".cm-tooltip .cm-tooltip-arrow:after": {
-           borderTopColor: oU,
-           borderBottomColor: oU
+         newLine: "\n",
+         useCaseSensitiveFileNames: !0,
+         write: function() {
+           return kO("write")
```

#### 18. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L16765-L16920` → after: `L191-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L191-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/370.js#L191-L192) · [Before (L16765-L16920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/370.js#L16765-L16920)

```diff
-         ".cm-tooltip-autocomplete": {
-           "& > ul > li[aria-selected]": {
-             backgroundColor: jU,
-             color: bP
-           }
-         }
-       }, {
-         dark: !0
-       }),
-       eU = ow.b.define([{
-         tag: VP.m.keyword,
-         color: DU
-       }, {
-         tag: [VP.m.name, VP.m.deleted, VP.m.character, VP.m.propertyName, VP.m.macroName],
-         color: IP
-       }, {
- ... (140 more removed lines; see GitHub link above)
+         writeFile: function(DO, MO) {
+           OO.set(DO, MO)
```

#### 19. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L16922-L17027` → after: `L194-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L194-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/370.js#L194-L195) · [Before (L16922-L17027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/370.js#L16922-L17027)

```diff
-         "& .cm-scroller": {
-           height: "100% !important"
-         }
-       }), kw = pw.l.updateListener.of((ww => {
-         if (ww.docChanged && "function" === typeof Fw && !ww.transactions.some((ww => ww.annotation(WU)))) {
-           Yw.current ? Yw.current.reset() : (Yw.current = new EU((() => {
-             if (Sw.current) {
-               var ww = Sw.current;
-               Sw.current = null, ww()
-             }
-             Yw.current = null
-           }), 200), ("undefined" === typeof window ? new ZU : (gU || (gU = new ZU), gU)).add(Yw.current));
-           var Pw = ww.state.doc.toString();
-           Fw(Pw, ww)
-         }
-         Dw && Dw((ww => ({
- ... (90 more removed lines; see GitHub link above)
+         deleteFile: function(DO) {
+           OO.delete(DO)
```

#### 20. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L17160-L17213` → after: `L200-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L200-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/370.js#L200-L218) · [Before (L17160-L17213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/370.js#L17160-L17213)

```diff
-         function Dw(ww, Pw, uw, jw) {
-           let pw = [],
-             ow = /^@(\w+)\b/.exec(ww[0]),
-             Lw = ow && "keyframes" == ow[1];
-           if (ow && null == Pw) return uw.push(ww[0] + ";");
-           for (let Uw in Pw) {
-             let jw = Pw[Uw];
-             if (/&/.test(Uw)) Dw(Uw.split(/,\s*/).map((Pw => ww.map((ww => Pw.replace(/&/, ww))))).reduce(((ww, Pw) => ww.concat(Pw))), jw, uw);
-             else if (jw && "object" == typeof jw) {
-               if (!ow) throw new RangeError("The value of a property (" + Uw + ") should be a primitive value.");
-               Dw(Fw(Uw), jw, pw, Lw)
-             } else null != jw && pw.push(Uw.replace(/_.*/, "").replace(/[A-Z]/g, (ww => "-" + ww.toLowerCase())) + ": " + jw + ";")
-           }(pw.length || Lw) && uw.push((!Uw || ow || jw ? ww : ww.map(Uw)).join(", ") + " {" + pw.join(" ") + "}")
-         }
-         for (let uw in ww) Dw(Fw(uw), ww[uw], this.rules)
-       }
- ... (38 more removed lines; see GitHub link above)
+     function zO(OO, DO, MO) {
+       var SO = new Map;
+       return {
+         compilerHost: TO({}, OO, {
+           getCanonicalFileName: function(OO) {
+             return OO
+           },
+           getDefaultLibFileName: function() {
+             return "/" + MO.getDefaultLibFileName(DO)
+           },
+           getNewLine: function() {
+             return OO.newLine
+           },
+           getSourceFile: function(TO, HO) {
+             var IO, uO;
+             return SO.get(TO) || (uO = MO.createSourceFile(TO, OO.readFile(TO), null != (IO = null != HO ? HO : DO.target) ? IO : QO(MO).target, !1), SO.set(uO.fileName, uO), uO)
+ ... (3 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/371.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/371.js` (171 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2)

#### 1. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L4-L52` → after: `L4-L2266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L4-L2266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L4-L2266) · [Before (L4-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L4-L52)

```diff
-   55385: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       c: () => nP,
-       f: () => zw,
-       ChangeSet: () => Yw,
-       i: () => BP,
-       j: () => yw,
-       n: () => iP,
-       p: () => Tw,
-       t: () => Bw,
-       u: () => uP,
-       A: () => RP,
-       y: () => OP,
-       E: () => xP,
-       H: () => AP,
-       K: () => bw,
- ... (33 more removed lines; see GitHub link above)
+   55583: (OO, DO, MO) => {
+     var TO = "/index.js",
+       SO = {};
+     (OO => {
+       var DO = Object.defineProperty,
+         SO = (Object.getOwnPropertyDescriptor, Object.getOwnPropertyNames, Object.prototype.hasOwnProperty, (OO, MO) => {
+           for (var TO in MO) DO(OO, TO, {
+             get: MO[TO],
+             enumerable: !0
+           })
+         }),
+         HO = {};
+       SO(HO, {
+         ANONYMOUS: () => o7,
+         AccessFlags: () => IH,
+         AssertionLevel: () => wM,
+ ... (2247 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L54-L56` → after: `L2268-L2270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2268-L2270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2268-L2270) · [Before (L54-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L54-L56)

```diff
-     function ow(ww, Pw) {
-       return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? Lw : Kw)(ww, Pw, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
-     }
+       function LO(OO) {
+         return void 0 !== OO ? OO.length : 0
+       }
```

#### 3. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L58-L118` → after: `L2272-L2277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2272-L2277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2272-L2277) · [Before (L58-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L58-L118)

```diff
-     function Lw(ww, Pw, Uw) {
-       if (Pw == ww.length) return Pw;
-       Pw && ew(ww.charCodeAt(Pw)) && Qw(ww.charCodeAt(Pw - 1)) && Pw--;
-       let Fw = tw(ww, Pw);
-       for (Pw += hw(Fw); Pw < ww.length;) {
-         let Dw = tw(ww, Pw);
-         if (Fw == pw || Dw == pw || Uw && uw(Dw)) Pw += hw(Dw), Fw = Dw;
-         else {
-           if (!jw(Dw)) break;
-           {
-             let Uw = 0,
-               Fw = Pw - 2;
-             for (; Fw >= 0 && jw(tw(ww, Fw));) Uw++, Fw -= 2;
-             if (Uw % 2 == 0) break;
-             Pw += 2
-           }
- ... (45 more removed lines; see GitHub link above)
+       function gO(OO, DO) {
+         if (void 0 !== OO)
+           for (let MO = 0; MO < OO.length; MO++) {
+             const TO = DO(OO[MO], MO);
+             if (TO) return TO
+           }
```

#### 4. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L120-L121` → after: `L2279-L2285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2279-L2285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2279-L2285) · [Before (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L120-L121)

```diff
-       append(ww) {
-         return this.replace(this.length, this.length, ww)
+ 
+       function zO(OO, DO) {
+         if (void 0 !== OO)
+           for (let MO = OO.length - 1; MO >= 0; MO--) {
+             const TO = DO(OO[MO], MO);
+             if (TO) return TO
+           }
```

#### 5. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L123-L127` → after: `L2287-L2293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2287-L2293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2287-L2293) · [Before (L123-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L123-L127)

```diff
-       slice(ww) {
-         let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
-         [ww, Pw] = dw(this, ww, Pw);
-         let Uw = [];
-         return this.decompose(ww, Pw, Uw, 0), gw.from(Uw, Pw - ww)
+ 
+       function EO(OO, DO) {
+         if (void 0 !== OO)
+           for (let MO = 0; MO < OO.length; MO++) {
+             const TO = DO(OO[MO], MO);
+             if (void 0 !== TO) return TO
+           }
```

#### 6. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L129-L138` → after: `L2295-L2299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2295-L2299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2295-L2299) · [Before (L129-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L129-L138)

```diff
-       eq(ww) {
-         if (ww == this) return !0;
-         if (ww.length != this.length || ww.lines != this.lines) return !1;
-         let Pw = this.scanIdentical(ww, 1),
-           Uw = this.length - this.scanIdentical(ww, -1),
-           Fw = new sw(this),
-           Dw = new sw(ww);
-         for (let uw = Pw, jw = Pw;;) {
-           if (Fw.next(uw), Dw.next(uw), uw = 0, Fw.lineBreak != Dw.lineBreak || Fw.done != Dw.done || Fw.value != Dw.value) return !1;
-           if (jw += Fw.value.length, Fw.done || jw >= Uw) return !0
+ 
+       function PO(OO, DO) {
+         for (const MO of OO) {
+           const OO = DO(MO);
+           if (void 0 !== OO) return OO
```

#### 7. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L141-L154` → after: `L2302-L2307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2302-L2307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2302-L2307) · [Before (L141-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L141-L154)

```diff
-       iter() {
-         return new sw(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1)
-       }
-       iterRange(ww) {
-         let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
-         return new aw(this, ww, Pw)
-       }
-       iterLines(ww, Pw) {
-         let Uw;
-         if (null == ww) Uw = this.iter();
-         else {
-           null == Pw && (Pw = this.lines + 1);
-           let Fw = this.line(ww).from;
-           Uw = this.iterRange(Fw, Math.max(Fw, Pw == this.lines + 1 ? this.length : Pw <= 1 ? 0 : this.line(Pw - 1).to))
+ 
+       function xO(OO, DO, MO) {
+         let TO = MO;
+         if (OO) {
+           let MO = 0;
+           for (const SO of OO) TO = DO(TO, SO, MO), MO++
```

#### 8. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L156-L159` → after: `L2309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2309) · [Before (L156-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L156-L159)

```diff
-         return new Aw(Uw)
-       }
-       toString() {
-         return this.sliceString(0)
+         return TO
```

#### 9. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L161-L163` → after: `L2311-L2316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2311-L2316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2311-L2316) · [Before (L161-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L161-L163)

```diff
-       toJSON() {
-         let ww = [];
-         return this.flatten(ww), ww
+ 
+       function XO(OO, DO, MO) {
+         const TO = [];
+         XT.assertEqual(OO.length, DO.length);
+         for (let SO = 0; SO < OO.length; SO++) TO.push(MO(OO[SO], DO[SO], SO));
+         return TO
```

#### 10. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L165-L168` → after: `L2318-L2323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2318-L2323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2318-L2323) · [Before (L165-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L165-L168)

```diff
-       constructor() {}
-       static of (ww) {
-         if (0 == ww.length) throw new RangeError("A document must have at least one line");
-         return 1 != ww.length || ww[0] ? ww.length <= 32 ? new Zw(ww) : gw.from(Zw.split(ww, [])) : Ew.empty
+ 
+       function pO(OO, DO) {
+         if (OO.length <= 1) return OO;
+         const MO = [];
+         for (let TO = 0, SO = OO.length; TO < SO; TO++) 0 !== TO && MO.push(DO), MO.push(OO[TO]);
+         return MO
```

#### 11. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L170-L178` → after: `L2325-L2330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2325-L2330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2325-L2330) · [Before (L170-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L170-L178)

```diff
-     }
-     class Zw extends Ew {
-       constructor(ww) {
-         let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(ww) {
-           let Pw = -1;
-           for (let Uw of ww) Pw += Uw.length + 1;
-           return Pw
-         }(ww);
-         super(), this.text = ww, this.length = Pw
+ 
+       function wO(OO, DO) {
+         if (void 0 !== OO)
+           for (let MO = 0; MO < OO.length; MO++)
+             if (!DO(OO[MO], MO)) return !1;
+         return !0
```

#### 12. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L180-L181` → after: `L2332-L2338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2332-L2338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2332-L2338) · [Before (L180-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L180-L181)

```diff
-       get lines() {
-         return this.text.length
+ 
+       function CO(OO, DO, MO) {
+         if (void 0 !== OO)
+           for (let TO = MO ?? 0; TO < OO.length; TO++) {
+             const MO = OO[TO];
+             if (DO(MO, TO)) return MO
+           }
```

#### 13. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L183-L184` → after: `L2340-L2346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2340-L2346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2340-L2346) · [Before (L183-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L183-L184)

```diff
-       get children() {
-         return null
+ 
+       function ZO(OO, DO, MO) {
+         if (void 0 !== OO)
+           for (let TO = MO ?? OO.length - 1; TO >= 0; TO--) {
+             const MO = OO[TO];
+             if (DO(MO, TO)) return MO
+           }
```

#### 14. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L186-L192` → after: `L2348-L2353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2348-L2353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2348-L2353) · [Before (L186-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L186-L192)

```diff
-       lineInner(ww, Pw, Uw, Fw) {
-         for (let Dw = 0;; Dw++) {
-           let uw = this.text[Dw],
-             jw = Fw + uw.length;
-           if ((Pw ? Uw : jw) >= ww) return new lw(Fw, jw, Uw, uw);
-           Fw = jw + 1, Uw++
-         }
+ 
+       function KO(OO, DO, MO) {
+         if (void 0 === OO) return -1;
+         for (let TO = MO ?? 0; TO < OO.length; TO++)
+           if (DO(OO[TO], TO)) return TO;
+         return -1
```

#### 15. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L194-L223` → after: `L2355-L2360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2355-L2360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2355-L2360) · [Before (L194-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L194-L223)

```diff
-       decompose(ww, Pw, Uw, Fw) {
-         let Dw = ww <= 0 && Pw >= this.length ? this : new Zw(nw(this.text, ww, Pw), Math.min(Pw, this.length) - Math.max(0, ww));
-         if (1 & Fw) {
-           let ww = Uw.pop(),
-             Pw = Ww(Dw.text, ww.text.slice(), 0, Dw.length);
-           if (Pw.length <= 32) Uw.push(new Zw(Pw, ww.length + Dw.length));
-           else {
-             let ww = Pw.length >> 1;
-             Uw.push(new Zw(Pw.slice(0, ww)), new Zw(Pw.slice(ww)))
-           }
-         } else Uw.push(Dw)
-       }
-       replace(ww, Pw, Uw) {
-         if (!(Uw instanceof Zw)) return super.replace(ww, Pw, Uw);
-         [ww, Pw] = dw(this, ww, Pw);
-         let Fw = Ww(this.text, Ww(Uw.text, nw(this.text, 0, ww)), Pw),
- ... (14 more removed lines; see GitHub link above)
+ 
+       function UO(OO, DO, MO) {
+         if (void 0 === OO) return -1;
+         for (let TO = MO ?? OO.length - 1; TO >= 0; TO--)
+           if (DO(OO[TO], TO)) return TO;
+         return -1
```

#### 16. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L225-L226` → after: `L2362-L2368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2362-L2368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2362-L2368) · [Before (L225-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L225-L226)

```diff
-       flatten(ww) {
-         for (let Pw of this.text) ww.push(Pw)
+ 
+       function sO(OO, DO) {
+         let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : CM;
+         if (void 0 !== OO)
+           for (let TO = 0; TO < OO.length; TO++)
+             if (MO(OO[TO], DO)) return !0;
+         return !1
```

#### 17. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L228-L229` → after: `L2370-L2374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2370-L2374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2370-L2374) · [Before (L228-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L228-L229)

```diff
-       scanIdentical() {
-         return 0
+ 
+       function AO(OO, DO, MO) {
+         for (let TO = MO ?? 0; TO < OO.length; TO++)
+           if (sO(DO, OO.charCodeAt(TO))) return TO;
+         return -1
```

#### 18. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L231-L258` → after: `L2376-L2381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2376-L2381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2376-L2381) · [Before (L231-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L231-L258)

```diff
-       static split(ww, Pw) {
-         let Uw = [],
-           Fw = -1;
-         for (let Dw of ww) Uw.push(Dw), Fw += Dw.length + 1, 32 == Uw.length && (Pw.push(new Zw(Uw, Fw)), Uw = [], Fw = -1);
-         return Fw > -1 && Pw.push(new Zw(Uw, Fw)), Pw
-       }
-     }
-     class gw extends Ew {
-       constructor(ww, Pw) {
-         super(), this.children = ww, this.length = Pw, this.lines = 0;
-         for (let Uw of ww) this.lines += Uw.lines
-       }
-       lineInner(ww, Pw, Uw, Fw) {
-         for (let Dw = 0;; Dw++) {
-           let uw = this.children[Dw],
-             jw = Fw + uw.length,
- ... (12 more removed lines; see GitHub link above)
+ 
+       function RO(OO, DO) {
+         let MO = 0;
+         if (void 0 !== OO)
+           for (let TO = 0; TO < OO.length; TO++) {
+             DO(OO[TO], TO) && MO++
```

#### 19. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L260-L261` → after: `L2383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2383) · [Before (L260-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L260-L261)

```diff
-           uw = pw + 1
-         }
+         return MO
```

#### 20. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L263-L275` → after: `L2385-L2395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2385-L2395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2385-L2395) · [Before (L263-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L263-L275)

```diff
-       replace(ww, Pw, Uw) {
-         if ([ww, Pw] = dw(this, ww, Pw), Uw.lines < this.lines)
-           for (let Fw = 0, Dw = 0; Fw < this.children.length; Fw++) {
-             let uw = this.children[Fw],
-               jw = Dw + uw.length;
-             if (ww >= Dw && Pw <= jw) {
-               let pw = uw.replace(ww - Dw, Pw - Dw, Uw),
-                 ow = this.lines - uw.lines + pw.lines;
-               if (pw.lines < ow >> 4 && pw.lines > ow >> 6) {
-                 let Dw = this.children.slice();
-                 return Dw[Fw] = pw, new gw(Dw, this.length - (Pw - ww) + Uw.length)
-               }
-               return super.replace(Dw, jw, pw)
+ 
+       function jO(OO, DO) {
+         if (void 0 !== OO) {
+           const MO = OO.length;
+           let TO = 0;
+           for (; TO < MO && DO(OO[TO]);) TO++;
+           if (TO < MO) {
+             const SO = OO.slice(0, TO);
+             for (TO++; TO < MO;) {
+               const MO = OO[TO];
+               DO(MO) && SO.push(MO), TO++
```

#### 21. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L277` → after: `L2397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2397) · [Before (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L277)

```diff
-             Dw = jw + 1
+             return SO
```

#### 22. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L293-L306` → after: `L2402-L2406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2402-L2406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2402-L2406) · [Before (L293-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L293-L306)

```diff
-       flatten(ww) {
-         for (let Pw of this.children) Pw.flatten(ww)
-       }
-       scanIdentical(ww, Pw) {
-         if (!(ww instanceof gw)) return 0;
-         let Uw = 0,
-           [Fw, Dw, uw, jw] = Pw > 0 ? [0, 0, this.children.length, ww.children.length] : [this.children.length - 1, ww.children.length - 1, -1, -1];
-         for (;; Fw += Pw, Dw += Pw) {
-           if (Fw == uw || Dw == jw) return Uw;
-           let pw = this.children[Fw],
-             ow = ww.children[Dw];
-           if (pw != ow) return Uw + pw.scanIdentical(ow, Pw);
-           Uw += pw.length + 1
-         }
+ 
+       function eO(OO, DO) {
+         let MO = 0;
+         for (let TO = 0; TO < OO.length; TO++) DO(OO[TO], TO, OO) && (OO[MO] = OO[TO], MO++);
+         OO.length = MO
```

#### 23. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L325-L330` → after: `L2409-L2411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2409-L2411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2409-L2411) · [Before (L325-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L325-L330)

```diff
-         function Kw(ww) {
-           let Pw;
-           if (ww.lines > Dw && ww instanceof gw)
-             for (let Uw of ww.children) Kw(Uw);
-           else ww.lines > uw && (pw > uw || !pw) ? (tw(), jw.push(ww)) : ww instanceof Zw && pw && (Pw = Lw[Lw.length - 1]) instanceof Zw && ww.lines + Pw.lines <= 32 ? (pw += ww.lines, ow += ww.length + 1, Lw[Lw.length - 1] = new Zw(Pw.text.concat(ww.text), Pw.length + 1 + ww.le … [truncated]
-         }
+       function yO(OO) {
+         OO.length = 0
+       }
```

#### 24. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L332-L333` → after: `L2413-L2417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2413-L2417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2413-L2417) · [Before (L332-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L332-L333)

```diff
-         function tw() {
-           0 != pw && (jw.push(1 == Lw.length ? Lw[0] : gw.from(Lw, ow)), ow = -1, pw = Lw.length = 0)
+       function iO(OO, DO) {
+         let MO;
+         if (void 0 !== OO) {
+           MO = [];
+           for (let TO = 0; TO < OO.length; TO++) MO.push(DO(OO[TO], TO))
```

#### 25. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L335-L336` → after: `L2419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2419) · [Before (L335-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L335-L336)

```diff
-         for (let ew of ww) Kw(ew);
-         return tw(), 1 == jw.length ? jw[0] : new gw(jw, Pw)
+         return MO
```

#### 26. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L340-L346` → after: `L2422-L2423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2422-L2423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2422-L2423) · [Before (L340-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L340-L346)

```diff
-     function Ww(ww, Pw) {
-       let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-         Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
-       for (let Dw = 0, uw = 0, jw = !0; uw < ww.length && Dw <= Fw; uw++) {
-         let pw = ww[uw],
-           ow = Dw + pw.length;
-         ow >= Uw && (ow > Fw && (pw = pw.slice(0, Fw - Dw)), Dw < Uw && (pw = pw.slice(Uw - Dw)), jw ? (Pw[Pw.length - 1] += pw, jw = !1) : Pw.push(pw)), Dw = ow + 1
+       function* YO(OO, DO) {
+         for (const MO of OO) yield DO(MO)
```

#### 27. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L351-L379` → after: `L2426-L2435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2426-L2435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2426-L2435) · [Before (L351-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L351-L379)

```diff
-     function nw(ww, Pw, Uw) {
-       return Ww(ww, [""], Pw, Uw)
-     }
-     Ew.empty = new Zw([""], 0);
-     class sw {
-       constructor(ww) {
-         let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         this.dir = Pw, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [ww], this.offsets = [Pw > 0 ? 1 : (ww instanceof Zw ? ww.text.length : ww.children.length) << 1]
-       }
-       nextInner(ww, Pw) {
-         for (this.done = this.lineBreak = !1;;) {
-           let Uw = this.nodes.length - 1,
-             Fw = this.nodes[Uw],
-             Dw = this.offsets[Uw],
-             uw = Dw >> 1,
-             jw = Fw instanceof Zw ? Fw.text.length : Fw.children.length;
- ... (13 more removed lines; see GitHub link above)
+       function WO(OO, DO) {
+         if (void 0 !== OO)
+           for (let MO = 0; MO < OO.length; MO++) {
+             const TO = OO[MO],
+               SO = DO(TO, MO);
+             if (TO !== SO) {
+               const TO = OO.slice(0, MO);
+               for (TO.push(SO), MO++; MO < OO.length; MO++) TO.push(DO(OO[MO], MO));
+               return TO
+             }
```

#### 28. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L479-L483` → after: `L2439-L2444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2439-L2444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2439-L2444) · [Before (L479-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L479-L483)

```diff
-       get newLength() {
-         let ww = 0;
-         for (let Pw = 0; Pw < this.sections.length; Pw += 2) {
-           let Uw = this.sections[Pw + 1];
-           ww += Uw < 0 ? this.sections[Pw] : Uw
+ 
+       function fO(OO) {
+         const DO = [];
+         for (let MO = 0; MO < OO.length; MO++) {
+           const TO = OO[MO];
+           TO && (MM(TO) ? QD(DO, TO) : DO.push(TO))
```

#### 29. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L487-L514` → after: `L2448-L2456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2448-L2456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2448-L2456) · [Before (L487-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L487-L514)

```diff
-       get empty() {
-         return 0 == this.sections.length || 2 == this.sections.length && this.sections[1] < 0
-       }
-       iterGaps(ww) {
-         for (let Pw = 0, Uw = 0, Fw = 0; Pw < this.sections.length;) {
-           let Dw = this.sections[Pw++],
-             uw = this.sections[Pw++];
-           uw < 0 ? (ww(Uw, Fw, Dw), Fw += Dw) : Fw += uw, Uw += Dw
-         }
-       }
-       iterChangedRanges(ww) {
-         kw(this, ww, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
-       }
-       get invertedDesc() {
-         let ww = [];
-         for (let Pw = 0; Pw < this.sections.length;) {
- ... (12 more removed lines; see GitHub link above)
+ 
+       function NO(OO, DO) {
+         let MO;
+         if (void 0 !== OO)
+           for (let TO = 0; TO < OO.length; TO++) {
+             const SO = DO(OO[TO], TO);
+             SO && (MO = MM(SO) ? QD(MO, SO) : uD(MO, SO))
+           }
+         return MO ?? aO
```

#### 30. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L516-L531` → after: `L2458-L2464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2458-L2464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2458-L2464) · [Before (L516-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L516-L531)

```diff
-       mapPos(ww) {
-         let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
-           Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Bw.Simple,
-           Fw = 0,
-           Dw = 0;
-         for (let uw = 0; uw < this.sections.length;) {
-           let jw = this.sections[uw++],
-             pw = this.sections[uw++],
-             ow = Fw + jw;
-           if (pw < 0) {
-             if (ow > ww) return Dw + (ww - Fw);
-             Dw += jw
-           } else {
-             if (Uw != Bw.Simple && ow >= ww && (Uw == Bw.TrackDel && Fw < ww && ow > ww || Uw == Bw.TrackBefore && Fw < ww || Uw == Bw.TrackAfter && ow > ww)) return null;
-             if (ow > ww || ow == ww && Pw < 0 && !jw) return ww == Fw || Pw < 0 ? Dw : Dw + pw;
-             Dw += pw
+ 
+       function lO(OO, DO) {
+         const MO = [];
+         if (void 0 !== OO)
+           for (let TO = 0; TO < OO.length; TO++) {
+             const SO = DO(OO[TO], TO);
+             SO && (MM(SO) ? QD(MO, SO) : MO.push(SO))
```

#### 31. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L538-L543` → after: `L2468-L2472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2468-L2472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2468-L2472) · [Before (L538-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L538-L543)

```diff
-       touchesRange(ww) {
-         let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ww;
-         for (let Uw = 0, Fw = 0; Uw < this.sections.length && Fw <= Pw;) {
-           let Dw = Fw + this.sections[Uw++];
-           if (this.sections[Uw++] >= 0 && Fw <= Pw && Dw >= ww) return !(Fw < ww && Dw > Pw) || "cover";
-           Fw = Dw
+ 
+       function* dO(OO, DO) {
+         for (const MO of OO) {
+           const OO = DO(MO);
+           OO && (yield* OO)
```

#### 32. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L547-L552` → after: `L2475-L2492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2475-L2492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2475-L2492) · [Before (L547-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L547-L552)

```diff
-       toString() {
-         let ww = "";
-         for (let Pw = 0; Pw < this.sections.length;) {
-           let Uw = this.sections[Pw++],
-             Fw = this.sections[Pw++];
-           ww += (ww ? " " : "") + Uw + (Fw >= 0 ? ":" + Fw : "")
+ 
+       function qO(OO, DO) {
+         let MO;
+         if (void 0 !== OO)
+           for (let TO = 0; TO < OO.length; TO++) {
+             const SO = OO[TO],
+               HO = DO(SO, TO);
+             (MO || SO !== HO || MM(HO)) && (MO || (MO = OO.slice(0, TO)), MM(HO) ? QD(MO, HO) : MO.push(HO))
+           }
+         return MO ?? OO
+       }
+ 
+       function hO(OO, DO) {
+         const MO = [];
+         for (let TO = 0; TO < OO.length; TO++) {
+           const SO = DO(OO[TO], TO);
+ ... (2 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L556-L561` → after: `L2496-L2504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2496-L2504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2496-L2504) · [Before (L556-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L556-L561)

```diff
-       toJSON() {
-         return this.sections
-       }
-       static fromJSON(ww) {
-         if (!Array.isArray(ww) || ww.length % 2 || ww.some((ww => "number" != typeof ww))) throw new RangeError("Invalid JSON representation of ChangeDesc");
-         return new zw(ww)
+ 
+       function rO(OO, DO) {
+         const MO = [];
+         if (void 0 !== OO)
+           for (let TO = 0; TO < OO.length; TO++) {
+             const SO = DO(OO[TO], TO);
+             void 0 !== SO && MO.push(SO)
+           }
+         return MO
```

#### 34. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L563-L564` → after: `L2506-L2511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2506-L2511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2506-L2511) · [Before (L563-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L563-L564)

```diff
-       static create(ww) {
-         return new zw(ww)
+ 
+       function* cO(OO, DO) {
+         for (const MO of OO) {
+           const OO = DO(MO);
+           void 0 !== OO && (yield OO)
+         }
```

#### 35. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L566-L569` → after: `L2513-L2517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2513-L2517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2513-L2517) · [Before (L566-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L566-L569)

```diff
-     }
-     class Yw extends zw {
-       constructor(ww, Pw) {
-         super(ww), this.inserted = Pw
+ 
+       function JO(OO, DO, MO) {
+         if (OO.has(DO)) return OO.get(DO);
+         const TO = MO();
+         return OO.set(DO, TO), TO
```

#### 36. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L571-L573` → after: `L2519-L2521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2519-L2521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2519-L2521) · [Before (L571-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L571-L573)

```diff
-       apply(ww) {
-         if (this.length != ww.length) throw new RangeError("Applying change set to a document with the wrong length");
-         return kw(this, ((Pw, Uw, Fw, Dw, uw) => ww = ww.replace(Fw, Fw + (Uw - Pw), uw)), !1), ww
+ 
+       function BO(OO, DO) {
+         return !OO.has(DO) && (OO.add(DO), !0)
```

#### 37. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L575-L576` → after: `L2523-L2525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2523-L2525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2523-L2525) · [Before (L575-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L575-L576)

```diff
-       mapDesc(ww) {
-         return xw(this, ww, arguments.length > 1 && void 0 !== arguments[1] && arguments[1], !0)
+ 
+       function* mO(OO) {
+         yield OO
```

#### 38. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L578-L579` → after: `L2527-L2530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2527-L2530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2527-L2530) · [Before (L578-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L578-L579)

```diff
-       invert(ww) {
-         let Pw = this.sections.slice(),
+ 
+       function FO(OO, DO, MO) {
+         let TO;
+         if (void 0 !== OO) {
```

#### 39. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L581-L588` → after: `L2532-L2545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2532-L2545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2532-L2545) · [Before (L581-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L581-L588)

```diff
-         for (let Fw = 0, Dw = 0; Fw < Pw.length; Fw += 2) {
-           let uw = Pw[Fw],
-             jw = Pw[Fw + 1];
-           if (jw >= 0) {
-             Pw[Fw] = jw, Pw[Fw + 1] = uw;
-             let pw = Fw >> 1;
-             for (; Uw.length < pw;) Uw.push(Ew.empty);
-             Uw.push(uw ? ww.slice(Dw, Dw + uw) : Ew.empty)
+           const SO = OO.length;
+           let HO, IO, uO = 0,
+             kO = 0;
+           for (; uO < SO;) {
+             for (; kO < SO;) {
+               if (IO = DO(OO[kO], kO), 0 === kO) HO = IO;
+               else if (IO !== HO) break;
+               kO++
+             }
+             if (uO < kO) {
+               const DO = MO(OO.slice(uO, kO), HO, uO, kO);
+               DO && TO.push(DO), uO = kO
+             }
+             HO = IO, kO++
```

#### 40. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L592-L595` → after: `L2548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2548) · [Before (L592-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L592-L595)

```diff
-         return new Yw(Pw, Uw)
-       }
-       compose(ww) {
-         return this.empty ? ww : ww.empty ? this : Gw(this, ww, !0)
+         return TO
```

#### 41. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L597-L599` → after: `L2550-L2557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2550-L2557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2550-L2557) · [Before (L597-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L597-L599)

```diff
-       map(ww) {
-         let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         return ww.empty ? this : xw(this, ww, Pw, !0)
+ 
+       function tO(OO, DO) {
+         if (void 0 === OO) return;
+         const MO = new Map;
+         return OO.forEach(((OO, TO) => {
+           const [SO, HO] = DO(TO, OO);
+           MO.set(SO, HO)
+         })), MO
```

#### 42. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L601-L602` → after: `L2559-L2566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2559-L2566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2559-L2566) · [Before (L601-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L601-L602)

```diff
-       iterChanges(ww) {
-         kw(this, ww, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
+ 
+       function oO(OO, DO) {
+         if (void 0 !== OO) {
+           if (void 0 === DO) return OO.length > 0;
+           for (let MO = 0; MO < OO.length; MO++)
+             if (DO(OO[MO])) return !0
+         }
+         return !1
```

#### 43. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L604-L605` → after: `L2568-L2572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2568-L2572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2568-L2572) · [Before (L604-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L604-L605)

```diff
-       get desc() {
-         return zw.create(this.sections)
+ 
+       function vO(OO, DO, MO) {
+         let TO;
+         for (let SO = 0; SO < OO.length; SO++) DO(OO[SO]) ? TO = void 0 === TO ? SO : TO : void 0 !== TO && (MO(TO, SO), TO = void 0);
+         void 0 !== TO && MO(TO, OO.length)
```

#### 44. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L607-L631` → after: `L2574-L2576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2574-L2576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2574-L2576) · [Before (L607-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L607-L631)

```diff
-       filter(ww) {
-         let Pw = [],
-           Uw = [],
-           Fw = [],
-           Dw = new vw(this);
-         ww: for (let uw = 0, jw = 0;;) {
-           let pw = uw == ww.length ? 1e9 : ww[uw++];
-           for (; jw < pw || jw == pw && 0 == Dw.len;) {
-             if (Dw.done) break ww;
-             let ww = Math.min(Dw.len, pw - jw);
-             Sw(Fw, ww, -1);
-             let uw = -1 == Dw.ins ? -1 : 0 == Dw.off ? Dw.ins : 0;
-             Sw(Pw, ww, uw), uw > 0 && iw(Uw, Pw, Dw.text), Dw.forward(ww), jw += ww
-           }
-           let ow = ww[uw++];
-           for (; jw < ow;) {
- ... (9 more removed lines; see GitHub link above)
+ 
+       function VO(OO, DO) {
+         return void 0 === DO || 0 === DO.length ? OO : void 0 === OO || 0 === OO.length ? DO : [...OO, ...DO]
```

#### 45. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L633-L639` → after: `L2578-L2579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2578-L2579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2578-L2579) · [Before (L633-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L633-L639)

```diff
-       toJSON() {
-         let ww = [];
-         for (let Pw = 0; Pw < this.sections.length; Pw += 2) {
-           let Uw = this.sections[Pw],
-             Fw = this.sections[Pw + 1];
-           Fw < 0 ? ww.push(Uw) : 0 == Fw ? ww.push([Uw]) : ww.push([Uw].concat(this.inserted[Pw >> 1].toJSON()))
-         }
+ 
+       function bO(OO, DO) {
```

#### 46. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L648-L652` → after: `L2583-L2597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2583-L2597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2583-L2597) · [Before (L648-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L648-L652)

```diff
-         function pw() {
-           if (!(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && !Fw.length) return;
-           uw < Pw && Sw(Fw, Pw - uw, -1);
-           let ww = new Yw(Fw, Dw);
-           jw = jw ? jw.compose(ww.map(jw)) : ww, Fw = [], Dw = [], uw = 0
+       function GO(OO) {
+         return OO.map(bO)
+       }
+ 
+       function nO(OO, DO, MO) {
+         const TO = GO(OO);
+         ! function(OO, DO, MO) {
+           DO.sort(((DO, TO) => MO(OO[DO], OO[TO]) || sM(DO, TO)))
+         }(OO, TO, MO);
+         let SO = OO[TO[0]];
+         const HO = [TO[0]];
+         for (let IO = 1; IO < TO.length; IO++) {
+           const MO = TO[IO],
+             uO = OO[MO];
+           DO(SO, uO) || (HO.push(MO), SO = uO)
```

#### 47. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L654-L672` → after: `L2599-L2607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2599-L2607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2599-L2607) · [Before (L654-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L654-L672)

```diff
-         return function ww(ow) {
-           if (Array.isArray(ow))
-             for (let Pw of ow) ww(Pw);
-           else if (ow instanceof Yw) {
-             if (ow.length != Pw) throw new RangeError(`Mismatched change set length (got ${ow.length}, expected ${Pw})`);
-             pw(), jw = jw ? jw.compose(ow.map(jw)) : ow
-           } else {
-             let {
-               from: ww,
-               to: jw = ww,
-               insert: Lw
-             } = ow;
-             if (ww > jw || ww < 0 || jw > Pw) throw new RangeError(`Invalid change range ${ww} to ${jw} (in doc of length ${Pw})`);
-             let Kw = Lw ? "string" == typeof Lw ? Ew.of(Lw.split(Uw || fw)) : Lw : Ew.empty,
-               tw = Kw.length;
-             if (ww == jw && 0 == tw) return;
- ... (3 more removed lines; see GitHub link above)
+         return HO.sort(), HO.map((DO => OO[DO]))
+       }
+ 
+       function OD(OO, DO, MO) {
+         return 0 === OO.length ? [] : 1 === OO.length ? OO.slice() : MO ? nO(OO, DO, MO) : function(OO, DO) {
+           const MO = [];
+           for (let TO = 0; TO < OO.length; TO++) LD(MO, OO[TO], DO);
+           return MO
+         }(OO, DO)
```

#### 48. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L674-L675` → after: `L2609-L2611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2609-L2611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2609-L2611) · [Before (L674-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L674-L675)

```diff
-       static empty(ww) {
-         return new Yw(ww ? [ww, -1] : [], [])
+ 
+       function DD() {
+         return []
```

#### 49. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L677-L690` → after: `L2613-L2621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2613-L2621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2613-L2621) · [Before (L677-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L677-L690)

```diff
-       static fromJSON(ww) {
-         if (!Array.isArray(ww)) throw new RangeError("Invalid JSON representation of ChangeSet");
-         let Pw = [],
-           Uw = [];
-         for (let Fw = 0; Fw < ww.length; Fw++) {
-           let Dw = ww[Fw];
-           if ("number" == typeof Dw) Pw.push(Dw, -1);
-           else {
-             if (!Array.isArray(Dw) || "number" != typeof Dw[0] || Dw.some(((ww, Pw) => Pw && "string" != typeof ww))) throw new RangeError("Invalid JSON representation of ChangeSet");
-             if (1 == Dw.length) Pw.push(Dw[0], 0);
-             else {
-               for (; Uw.length < Fw;) Uw.push(Ew.empty);
-               Uw[Fw] = Ew.of(Dw.slice(1)), Pw.push(Dw[0], Uw[Fw].length)
-             }
+ 
+       function MD(OO, DO, MO, TO, SO) {
+         if (0 === OO.length) return OO.push(DO), !0;
+         const HO = jD(OO, DO, gM, MO);
+         if (HO < 0) {
+           if (TO && !SO) {
+             const MO = ~HO;
+             if (MO > 0 && TO(DO, OO[MO - 1])) return !1;
+             if (MO < OO.length && TO(DO, OO[MO])) return OO.splice(MO, 1, DO), !0
```

#### 50. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L693` → after: `L2625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2625) · [Before (L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L693)

```diff
-         return new Yw(Pw, Uw)
+         return !!SO && (OO.splice(HO, 0, DO), !0)
```

#### 51. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L695-L696` → after: `L2627-L2645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2627-L2645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2627-L2645) · [Before (L695-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L695-L696)

```diff
-       static createSet(ww, Pw) {
-         return new Yw(ww, Pw)
+ 
+       function TD(OO, DO, MO) {
+         return function(OO, DO) {
+           if (0 === OO.length) return aO;
+           let MO = OO[0];
+           const TO = [MO];
+           for (let SO = 1; SO < OO.length; SO++) {
+             const HO = OO[SO];
+             switch (DO(HO, MO)) {
+               case !0:
+               case 0:
+                 continue;
+               case -1:
+                 return XT.fail("Array is unsorted.")
+             }
+             TO.push(MO = HO)
+ ... (3 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L700-L705` → after: `L2648-L2655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2648-L2655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2648-L2655) · [Before (L700-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L700-L705)

```diff
-     function Sw(ww, Pw, Uw) {
-       let Fw = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       if (0 == Pw && Uw <= 0) return;
-       let Dw = ww.length - 2;
-       Dw >= 0 && Uw <= 0 && Uw == ww[Dw + 1] ? ww[Dw] += Pw : Dw >= 0 && 0 == Pw && 0 == ww[Dw] ? ww[Dw + 1] += Uw : Fw ? (ww[Dw] += Pw, ww[Dw + 1] += Uw) : ww.push(Pw, Uw)
-     }
+       function SD(OO, DO) {
+         let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : CM;
+         if (void 0 === OO || void 0 === DO) return OO === DO;
+         if (OO.length !== DO.length) return !1;
+         for (let TO = 0; TO < OO.length; TO++)
+           if (!MO(OO[TO], DO[TO], TO)) return !1;
+         return !0
+       }
```

#### 53. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L707-L713` → after: `L2657-L2664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2657-L2664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2657-L2664) · [Before (L707-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L707-L713)

```diff
-     function iw(ww, Pw, Uw) {
-       if (0 == Uw.length) return;
-       let Fw = Pw.length - 2 >> 1;
-       if (Fw < ww.length) ww[ww.length - 1] = ww[ww.length - 1].append(Uw);
-       else {
-         for (; ww.length < Fw;) ww.push(Ew.empty);
-         ww.push(Uw)
+       function HD(OO) {
+         let DO;
+         if (void 0 !== OO)
+           for (let MO = 0; MO < OO.length; MO++) {
+             const TO = OO[MO];
+             (DO ?? !TO) && (DO ?? (DO = OO.slice(0, MO)), TO && DO.push(TO))
+           }
+         return DO ?? OO
```

#### 54. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L717-L770` → after: `L2667-L2679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2667-L2679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2667-L2679) · [Before (L717-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L717-L770)

```diff
-     function kw(ww, Pw, Uw) {
-       let Fw = ww.inserted;
-       for (let Dw = 0, uw = 0, jw = 0; jw < ww.sections.length;) {
-         let pw = ww.sections[jw++],
-           ow = ww.sections[jw++];
-         if (ow < 0) Dw += pw, uw += pw;
-         else {
-           let Lw = Dw,
-             Kw = uw,
-             tw = Ew.empty;
-           for (; Lw += pw, Kw += ow, ow && Fw && (tw = tw.append(Fw[jw - 2 >> 1])), !(Uw || jw == ww.sections.length || ww.sections[jw + 1] < 0);) pw = ww.sections[jw++], ow = ww.sections[jw++];
-           Pw(Dw, Lw, uw, Kw, tw), Dw = Lw, uw = Kw
-         }
-       }
-     }
- 
- ... (38 more removed lines; see GitHub link above)
+       function ID(OO, DO, MO) {
+         if (!DO || !OO || 0 === DO.length || 0 === OO.length) return DO;
+         const TO = [];
+         OO: for (let SO = 0, HO = 0; HO < DO.length; HO++) {
+           HO > 0 && XT.assertGreaterThanOrEqual(MO(DO[HO], DO[HO - 1]), 0);
+           DO: for (const IO = SO; SO < OO.length; SO++) switch (SO > IO && XT.assertGreaterThanOrEqual(MO(OO[SO], OO[SO - 1]), 0), MO(DO[HO], OO[SO])) {
+             case -1:
+               TO.push(DO[HO]);
+               continue OO;
+             case 0:
+               continue OO;
+             case 1:
+               continue DO
```

#### 55. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L776-L797` → after: `L2685-L2686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2685-L2686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2685-L2686) · [Before (L776-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L776-L797)

```diff
-     function Gw(ww, Pw) {
-       let Uw = [],
-         Fw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
-         Dw = new vw(ww),
-         uw = new vw(Pw),
-         jw = 0;
-       for (let pw = !1;;) {
-         if (++jw > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
-         if (Dw.done && uw.done) return Fw ? Yw.createSet(Uw, Fw) : zw.create(Uw);
-         if (0 == Dw.ins) Sw(Uw, Dw.len, 0, pw), Dw.next();
-         else if (0 != uw.len || uw.done) {
-           if (Dw.done || uw.done) throw new Error("Mismatched change set lengths");
-           {
-             let ww = Math.min(Dw.len2, uw.len),
-               Pw = Uw.length;
-             if (-1 == Dw.ins) {
- ... (6 more removed lines; see GitHub link above)
+       function uD(OO, DO) {
+         return void 0 === DO ? OO : void 0 === OO ? [DO] : (OO.push(DO), OO)
```

#### 56. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L799-L802` → after: `L2688-L2690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2688-L2690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2688-L2690) · [Before (L799-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L799-L802)

```diff
-     }
-     class vw {
-       constructor(ww) {
-         this.set = ww, this.i = 0, this.next()
+ 
+       function kD(OO, DO) {
+         return void 0 === OO ? DO : void 0 === DO ? OO : MM(OO) ? MM(DO) ? VO(OO, DO) : uD(OO, DO) : MM(DO) ? uD(DO, OO) : [OO, DO]
```

#### 57. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L804-L808` → after: `L2692-L2694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2692-L2694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2692-L2694) · [Before (L804-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L804-L808)

```diff
-       next() {
-         let {
-           sections: ww
-         } = this.set;
-         this.i < ww.length ? (this.len = ww[this.i++], this.ins = ww[this.i++]) : (this.len = 0, this.ins = -2), this.off = 0
+ 
+       function aD(OO, DO) {
+         return DO < 0 ? OO.length + DO : DO
```

#### 58. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L810-L811` → after: `L2696-L2702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2696-L2702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2696-L2702) · [Before (L810-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L810-L811)

```diff
-       get done() {
-         return -2 == this.ins
+ 
+       function QD(OO, DO, MO, TO) {
+         if (void 0 === DO || 0 === DO.length) return OO;
+         if (void 0 === OO) return DO.slice(MO, TO);
+         MO = void 0 === MO ? 0 : aD(DO, MO), TO = void 0 === TO ? DO.length : aD(DO, TO);
+         for (let SO = MO; SO < TO && SO < DO.length; SO++) void 0 !== DO[SO] && OO.push(DO[SO]);
+         return OO
```

#### 59. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L813-L814` → after: `L2704-L2706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2704-L2706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2704-L2706) · [Before (L813-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L813-L814)

```diff
-       get len2() {
-         return this.ins < 0 ? this.len : this.ins
+ 
+       function LD(OO, DO, MO) {
+         return !sO(OO, DO, MO) && (OO.push(DO), !0)
```

#### 60. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L816-L820` → after: `L2708-L2710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2708-L2710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2708-L2710) · [Before (L816-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L816-L820)

```diff
-       get text() {
-         let {
-           inserted: ww
-         } = this.set, Pw = this.i - 2 >> 1;
-         return Pw >= ww.length ? Ew.empty : ww[Pw]
+ 
+       function gD(OO, DO, MO) {
+         return void 0 !== OO ? (LD(OO, DO, MO), OO) : [DO]
```

#### 61. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L822-L826` → after: `L2712-L2714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2712-L2714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2712-L2714) · [Before (L822-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L822-L826)

```diff
-       textBit(ww) {
-         let {
-           inserted: Pw
-         } = this.set, Uw = this.i - 2 >> 1;
-         return Uw >= Pw.length && !ww ? Ew.empty : Pw[Uw].slice(this.off, null == ww ? void 0 : this.off + ww)
+ 
+       function zD(OO, DO) {
+         return 0 === OO.length ? aO : OO.slice().sort(DO)
```

#### 62. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L828-L829` → after: `L2716-L2718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2716-L2718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2716-L2718) · [Before (L828-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L828-L829)

```diff
-       forward(ww) {
-         ww == this.len ? this.next() : (this.len -= ww, this.off += ww)
+ 
+       function* ED(OO) {
+         for (let DO = OO.length - 1; DO >= 0; DO--) yield OO[DO]
```

#### 63. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L831-L832` → after: `L2720-L2726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2720-L2726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2720-L2726) · [Before (L831-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L831-L832)

```diff
-       forward2(ww) {
-         -1 == this.ins ? this.forward(ww) : ww == this.ins ? this.next() : (this.ins -= ww, this.off += ww)
+ 
+       function PD(OO, DO, MO, TO) {
+         for (; MO < TO;) {
+           if (OO[MO] !== DO[MO]) return !1;
+           MO++
+         }
+         return !0
```

#### 64. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L834-L837` → after: `L2728-L2733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2728-L2733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2728-L2733) · [Before (L834-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L834-L837)

```diff
-     }
-     class Cw {
-       constructor(ww, Pw, Uw) {
-         this.from = ww, this.to = Pw, this.flags = Uw
+       var xD = Array.prototype.at ? (OO, DO) => null == OO ? void 0 : OO.at(DO) : (OO, DO) => {
+         if (void 0 !== OO && (DO = aD(OO, DO)) < OO.length) return OO[DO]
+       };
+ 
+       function XD(OO) {
+         return void 0 === OO || 0 === OO.length ? void 0 : OO[0]
```

#### 65. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L839-L840` → after: `L2735-L2738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2735-L2738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2735-L2738) · [Before (L839-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L839-L840)

```diff
-       get anchor() {
-         return 32 & this.flags ? this.to : this.from
+ 
+       function pD(OO) {
+         if (void 0 !== OO)
+           for (const DO of OO) return DO
```

#### 66. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L842-L843` → after: `L2740-L2742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2740-L2742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2740-L2742) · [Before (L842-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L842-L843)

```diff
-       get head() {
-         return 32 & this.flags ? this.from : this.to
+ 
+       function wD(OO) {
+         return XT.assert(0 !== OO.length), OO[0]
```

#### 67. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L845-L846` → after: `L2744-L2747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2744-L2747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2744-L2747) · [Before (L845-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L845-L846)

```diff
-       get empty() {
-         return this.from == this.to
+ 
+       function CD(OO) {
+         for (const DO of OO) return DO;
+         XT.fail("iterator is empty")
```

#### 68. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L848-L849` → after: `L2749-L2751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2749-L2751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2749-L2751) · [Before (L848-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L848-L849)

```diff
-       get assoc() {
-         return 8 & this.flags ? -1 : 16 & this.flags ? 1 : 0
+ 
+       function ZD(OO) {
+         return void 0 === OO || 0 === OO.length ? void 0 : OO[OO.length - 1]
```

#### 69. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L851-L853` → after: `L2753-L2755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2753-L2755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2753-L2755) · [Before (L851-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L851-L853)

```diff
-       get bidiLevel() {
-         let ww = 7 & this.flags;
-         return 7 == ww ? null : ww
+ 
+       function KD(OO) {
+         return XT.assert(0 !== OO.length), OO[OO.length - 1]
```

#### 70. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L855-L857` → after: `L2757-L2759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2757-L2759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2757-L2759) · [Before (L855-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L855-L857)

```diff
-       get goalColumn() {
-         let ww = this.flags >> 6;
-         return 16777215 == ww ? void 0 : ww
+ 
+       function UD(OO) {
+         return void 0 !== OO && 1 === OO.length ? OO[0] : void 0
```

#### 71. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L859-L861` → after: `L2761-L2763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2761-L2763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2761-L2763) · [Before (L859-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L859-L861)

```diff
-       map(ww) {
-         let Pw, Uw, Fw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
-         return this.empty ? Pw = Uw = ww.mapPos(this.from, Fw) : (Pw = ww.mapPos(this.from, 1), Uw = ww.mapPos(this.to, -1)), Pw == this.from && Uw == this.to ? this : new Cw(Pw, Uw, this.flags)
+ 
+       function sD(OO) {
+         return XT.checkDefined(UD(OO))
```

#### 72. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L863-L868` → after: `L2765-L2767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2765-L2767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2765-L2767) · [Before (L863-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L863-L868)

```diff
-       extend(ww) {
-         let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ww,
-           Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         if (ww <= this.anchor && Pw >= this.anchor) return yw.range(ww, Pw, void 0, void 0, Uw);
-         let Fw = Math.abs(ww - this.anchor) > Math.abs(Pw - this.anchor) ? ww : Pw;
-         return yw.range(this.anchor, Fw, void 0, void 0, Uw)
+ 
+       function AD(OO) {
+         return void 0 !== OO && 1 === OO.length ? OO[0] : OO
```

#### 73. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L870-L872` → after: `L2769-L2772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2769-L2772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2769-L2772) · [Before (L870-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L870-L872)

```diff
-       eq(ww) {
-         let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         return this.anchor == ww.anchor && this.head == ww.head && this.goalColumn == ww.goalColumn && (!Pw || !this.empty || this.assoc == ww.assoc)
+ 
+       function RD(OO, DO, MO) {
+         const TO = OO.slice(0);
+         return TO[DO] = MO, TO
```

#### 74. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L874-L878` → after: `L2774-L2776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2774-L2776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2774-L2776) · [Before (L874-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L874-L878)

```diff
-       toJSON() {
-         return {
-           anchor: this.anchor,
-           head: this.head
-         }
+ 
+       function jD(OO, DO, MO, TO, SO) {
+         return eD(OO, MO(DO), MO, TO, SO)
```

#### 75. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L880-L882` → after: `L2778-L2795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2778-L2795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2778-L2795) · [Before (L880-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L880-L882)

```diff
-       static fromJSON(ww) {
-         if (!ww || "number" != typeof ww.anchor || "number" != typeof ww.head) throw new RangeError("Invalid JSON representation for SelectionRange");
-         return yw.range(ww.anchor, ww.head)
+ 
+       function eD(OO, DO, MO, TO, SO) {
+         if (!oO(OO)) return -1;
+         let HO = SO ?? 0,
+           IO = OO.length - 1;
+         for (; HO <= IO;) {
+           const SO = HO + (IO - HO >> 1);
+           switch (TO(MO(OO[SO], SO), DO)) {
+             case -1:
+               HO = SO + 1;
+               break;
+             case 0:
+               return SO;
+             case 1:
+               IO = SO - 1
+           }
+ ... (2 more added lines; see GitHub link above)
```

#### 76. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L884-L885` → after: `L2797-L2809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2797-L2809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2797-L2809) · [Before (L884-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L884-L885)

```diff
-       static create(ww, Pw, Uw) {
-         return new Cw(ww, Pw, Uw)
+ 
+       function yD(OO, DO, MO, TO, SO) {
+         if (OO && OO.length > 0) {
+           const HO = OO.length;
+           if (HO > 0) {
+             let IO = void 0 === TO || TO < 0 ? 0 : TO;
+             const uO = void 0 === SO || IO + SO > HO - 1 ? HO - 1 : IO + SO;
+             let kO;
+             for (arguments.length <= 2 ? (kO = OO[IO], IO++) : kO = MO; IO <= uO;) kO = DO(kO, OO[IO], IO), IO++;
+             return kO
+           }
+         }
+         return MO
```

#### 77. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L887-L890` → after: `L2811-L2814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2811-L2814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2811-L2814) · [Before (L887-L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L887-L890)

```diff
-     }
-     class yw {
-       constructor(ww, Pw) {
-         this.Le = ww, this.mainIndex = Pw
+       var iD = Object.prototype.hasOwnProperty;
+ 
+       function YD(OO, DO) {
+         return iD.call(OO, DO)
```

#### 78. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L892-L894` → after: `L2816-L2818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2816-L2818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2816-L2818) · [Before (L892-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L892-L894)

```diff
-       map(ww) {
-         let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
-         return ww.empty ? this : yw.create(this.Le.map((Uw => Uw.map(ww, Pw))), this.mainIndex)
+ 
+       function WD(OO, DO) {
+         return iD.call(OO, DO) ? OO[DO] : void 0
```

#### 79. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L896-L901` → after: `L2820-L2824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2820-L2824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2820-L2824) · [Before (L896-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L896-L901)

```diff
-       eq(ww) {
-         let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         if (this.Le.length != ww.Le.length || this.mainIndex != ww.mainIndex) return !1;
-         for (let Uw = 0; Uw < this.Le.length; Uw++)
-           if (!this.Le[Uw].eq(ww.Le[Uw], Pw)) return !1;
-         return !0
+ 
+       function fD(OO) {
+         const DO = [];
+         for (const MO in OO) iD.call(OO, MO) && DO.push(MO);
+         return DO
```

#### 80. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L903-L904` → after: `L2826-L2833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2826-L2833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2826-L2833) · [Before (L903-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L903-L904)

```diff
-       get main() {
-         return this.Le[this.mainIndex]
+ 
+       function ND(OO) {
+         const DO = [];
+         do {
+           const MO = Object.getOwnPropertyNames(OO);
+           for (const OO of MO) LD(DO, OO)
+         } while (OO = Object.getPrototypeOf(OO));
+         return DO
```

#### 81. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L906-L907` → after: `L2835-L2839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2835-L2839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2835-L2839) · [Before (L906-L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L906-L907)

```diff
-       asSingle() {
-         return 1 == this.Le.length ? this : new yw([this.main], 0)
+ 
+       function lD(OO) {
+         const DO = [];
+         for (const MO in OO) iD.call(OO, MO) && DO.push(OO[MO]);
+         return DO
```

#### 82. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L909-L911` → after: `L2841-L2845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2841-L2845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2841-L2845) · [Before (L909-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L909-L911)

```diff
-       addRange(ww) {
-         let Pw = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         return yw.create([ww].concat(this.Le), Pw ? 0 : this.mainIndex + 1)
+ 
+       function dD(OO, DO) {
+         const MO = new Array(OO);
+         for (let TO = 0; TO < OO; TO++) MO[TO] = DO(TO);
+         return MO
```

#### 83. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L913-L916` → after: `L2847-L2851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2847-L2851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2847-L2851) · [Before (L913-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L913-L916)

```diff
-       replaceRange(ww) {
-         let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.mainIndex,
-           Uw = this.Le.slice();
-         return Uw[Pw] = ww, yw.create(Uw, this.mainIndex)
+ 
+       function qD(OO, DO) {
+         const MO = [];
+         for (const TO of OO) MO.push(DO ? DO(TO) : TO);
+         return MO
```

#### 84. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L918-L922` → after: `L2853-L2859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2853-L2859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2853-L2859) · [Before (L918-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L918-L922)

```diff
-       toJSON() {
-         return {
-           Le: this.Le.map((ww => ww.toJSON())),
-           main: this.mainIndex
-         }
+ 
+       function hD(OO) {
+         for (var DO = arguments.length, MO = new Array(DO > 1 ? DO - 1 : 0), TO = 1; TO < DO; TO++) MO[TO - 1] = arguments[TO];
+         for (const SO of MO)
+           if (void 0 !== SO)
+             for (const DO in SO) YD(SO, DO) && (OO[DO] = SO[DO]);
+         return OO
```

#### 85. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L924-L926` → after: `L2861-L2872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2861-L2872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2861-L2872) · [Before (L924-L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L924-L926)

```diff
-       static fromJSON(ww) {
-         if (!ww || !Array.isArray(ww.Le) || "number" != typeof ww.main || ww.main >= ww.Le.length) throw new RangeError("Invalid JSON representation for EditorSelection");
-         return new yw(ww.Le.map((ww => Cw.fromJSON(ww))), ww.main)
+ 
+       function rD(OO, DO) {
+         let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : CM;
+         if (OO === DO) return !0;
+         if (!OO || !DO) return !1;
+         for (const TO in OO)
+           if (iD.call(OO, TO)) {
+             if (!iD.call(DO, TO)) return !1;
+             if (!MO(OO[TO], DO[TO])) return !1
+           } for (const TO in DO)
+           if (iD.call(DO, TO) && !iD.call(OO, TO)) return !1;
+         return !0
```

#### 86. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L928-L930` → after: `L2874-L2883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2874-L2883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2874-L2883) · [Before (L928-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L928-L930)

```diff
-       static single(ww) {
-         let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ww;
-         return new yw([yw.range(ww, Pw)], 0)
+ 
+       function cD(OO, DO) {
+         let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : gM;
+         const TO = new Map;
+         for (let SO = 0; SO < OO.length; SO++) {
+           const HO = OO[SO],
+             IO = DO(HO);
+           void 0 !== IO && TO.set(IO, MO(HO))
+         }
+         return TO
```

#### 87. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L932-L938` → after: `L2885-L2891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2885-L2891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2885-L2891) · [Before (L932-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L932-L938)

```diff
-       static create(ww) {
-         let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         if (0 == ww.length) throw new RangeError("A selection needs at least one range");
-         for (let Uw = 0, Fw = 0; Fw < ww.length; Fw++) {
-           let Dw = ww[Fw];
-           if (Dw.empty ? Dw.from <= Uw : Dw.from < Uw) return yw.normalized(ww.slice(), Pw);
-           Uw = Dw.to
+ 
+       function JD(OO, DO) {
+         let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : gM;
+         const TO = [];
+         for (let SO = 0; SO < OO.length; SO++) {
+           const HO = OO[SO];
+           TO[DO(HO)] = MO(HO)
```

#### 88. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L940` → after: `L2893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2893) · [Before (L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L940)

```diff
-         return new yw(ww, Pw)
+         return TO
```

#### 89. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L942-L946` → after: `L2895-L2903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2895-L2903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2895-L2903) · [Before (L942-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L942-L946)

```diff
-       static cursor(ww) {
-         let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           Uw = arguments.length > 2 ? arguments[2] : void 0,
-           Fw = arguments.length > 3 ? arguments[3] : void 0;
-         return Cw.create(ww, ww, (0 == Pw ? 0 : Pw < 0 ? 8 : 16) | (null == Uw ? 7 : Math.min(6, Uw)) | (null !== Fw && void 0 !== Fw ? Fw : 16777215) << 6)
+ 
+       function BD(OO, DO) {
+         let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : gM;
+         const TO = bD();
+         for (let SO = 0; SO < OO.length; SO++) {
+           const HO = OO[SO];
+           TO.add(DO(HO), MO(HO))
+         }
+         return TO
```

#### 90. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L948-L950` → after: `L2905-L2908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2905-L2908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2905-L2908) · [Before (L948-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L948-L950)

```diff
-       static range(ww, Pw, Uw, Fw, Dw) {
-         let uw = (null !== Uw && void 0 !== Uw ? Uw : 16777215) << 6 | (null == Fw ? 7 : Math.min(6, Fw));
-         return Dw || ww == Pw || (Dw = Pw < ww ? 1 : -1), Pw < ww ? Cw.create(Pw, ww, 48 | uw) : Cw.create(ww, Pw, (Dw ? Dw < 0 ? 8 : 16 : 0) | uw)
+ 
+       function mD(OO, DO) {
+         let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : gM;
+         return qD(BD(OO, DO).values(), MO)
```

#### 91. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L952-L962` → after: `L2910-L2917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2910-L2917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2910-L2917) · [Before (L952-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L952-L962)

```diff
-       static normalized(ww) {
-         let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           Uw = ww[Pw];
-         ww.sort(((ww, Pw) => ww.from - Pw.from)), Pw = ww.indexOf(Uw);
-         for (let Fw = 1; Fw < ww.length; Fw++) {
-           let Uw = ww[Fw],
-             Dw = ww[Fw - 1];
-           if (Uw.empty ? Uw.from <= Dw.to : Uw.from < Dw.to) {
-             let uw = Dw.from,
-               jw = Math.max(Uw.to, Dw.to);
-             Fw <= Pw && Pw--, ww.splice(--Fw, 2, Uw.anchor > Uw.head ? yw.range(jw, uw) : yw.range(uw, jw))
+ 
+       function FD(OO, DO) {
+         const MO = {};
+         if (void 0 !== OO)
+           for (let TO = 0; TO < OO.length; TO++) {
+             const SO = OO[TO],
+               HO = `${DO(SO)}`;
+             (MO[HO] ?? (MO[HO] = [])).push(SO)
```

#### 92. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L964-L965` → after: `L2919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2919) · [Before (L964-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L964-L965)

```diff
-         }
-         return new yw(ww, Pw)
+         return MO
```

#### 93. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L969-L979` → after: `L2922-L2925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2922-L2925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2922-L2925) · [Before (L969-L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L969-L979)

```diff
-     function Rw(ww, Pw) {
-       for (let Uw of ww.Le)
-         if (Uw.to > Pw) throw new RangeError("Selection points outside of document")
-     }
-     let Ow = 0;
-     class Tw {
-       constructor(ww, Pw, Uw, Fw, Dw) {
-         this.combine = ww, this.compareInput = Pw, this.compare = Uw, this.isStatic = Fw, this.id = Ow++, this.default = ww([]), this.extensions = "function" == typeof Dw ? Dw(this) : Dw
-       }
-       get reader() {
-         return this
+       function tD(OO) {
+         const DO = {};
+         for (const MO in OO) iD.call(OO, MO) && (DO[MO] = OO[MO]);
+         return DO
```

#### 94. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L981-L983` → after: `L2927-L2932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2927-L2932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2927-L2932) · [Before (L981-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L981-L983)

```diff
-       static define() {
-         let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-         return new Tw(ww.combine || (ww => ww), ww.compareInput || ((ww, Pw) => ww === Pw), ww.compare || (ww.combine ? (ww, Pw) => ww === Pw : Jw), !!ww.static, ww.enables)
+ 
+       function oD(OO, DO) {
+         const MO = {};
+         for (const TO in DO) iD.call(DO, TO) && (MO[TO] = DO[TO]);
+         for (const TO in OO) iD.call(OO, TO) && (MO[TO] = OO[TO]);
+         return MO
```

#### 95. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L985-L986` → after: `L2934-L2936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2934-L2936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2934-L2936) · [Before (L985-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L985-L986)

```diff
-       of(ww) {
-         return new Vw([], this, 0, ww)
+ 
+       function vD(OO, DO) {
+         for (const MO in DO) iD.call(DO, MO) && (OO[MO] = DO[MO])
```

#### 96. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L988-L990` → after: `L2938-L2940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2938-L2940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2938-L2940) · [Before (L988-L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L988-L990)

```diff
-       compute(ww, Pw) {
-         if (this.isStatic) throw new Error("Can't compute a static facet");
-         return new Vw(ww, this, 1, Pw)
+ 
+       function VD(OO, DO) {
+         return null == DO ? void 0 : DO.bind(OO)
```

#### 97. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L992-L994` → after: `L2942-L2945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2942-L2945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2942-L2945) · [Before (L992-L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L992-L994)

```diff
-       computeN(ww, Pw) {
-         if (this.isStatic) throw new Error("Can't compute a static facet");
-         return new Vw(ww, this, 2, Pw)
+ 
+       function bD() {
+         const OO = new Map;
+         return OO.add = GD, OO.remove = nD, OO
```

#### 98. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L996-L997` → after: `L2947-L2950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2947-L2950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2947-L2950) · [Before (L996-L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L996-L997)

```diff
-       from(ww, Pw) {
-         return Pw || (Pw = ww => ww), this.compute([ww], (Uw => Pw(Uw.field(ww))))
+ 
+       function GD(OO, DO) {
+         let MO = this.get(OO);
+         return void 0 !== MO ? MO.push(DO) : this.set(OO, MO = [DO]), MO
```

#### 99. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L1001-L1006` → after: `L2953-L2955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2953-L2955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2953-L2955) · [Before (L1001-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L1001-L1006)

```diff
-     function Jw(ww, Pw) {
-       return ww == Pw || ww.length == Pw.length && ww.every(((ww, Uw) => ww === Pw[Uw]))
-     }
-     class Vw {
-       constructor(ww, Pw, Uw, Fw) {
-         this.dependencies = ww, this.facet = Pw, this.type = Uw, this.value = Fw, this.id = Ow++
+       function nD(OO, DO) {
+         const MO = this.get(OO);
+         void 0 !== MO && (bM(MO, DO), MO.length || this.delete(OO))
```

#### 100. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L1008-L1018` → after: `L2957-L2964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2957-L2964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2957-L2964) · [Before (L1008-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L1008-L1018)

```diff
-       dynamicSlot(ww) {
-         var Pw;
-         let Uw = this.value,
-           Fw = this.facet.compareInput,
-           Dw = this.id,
-           uw = ww[Dw] >> 1,
-           jw = 2 == this.type,
-           pw = !1,
-           ow = !1,
-           Lw = [];
-         for (let Kw of this.dependencies) "doc" == Kw ? pw = !0 : "selection" == Kw ? ow = !0 : 0 == (1 & (null !== (Pw = ww[Kw.id]) && void 0 !== Pw ? Pw : 1)) && Lw.push(ww[Kw.id]);
+ 
+       function OM(OO) {
+         const DO = (null == OO ? void 0 : OO.slice()) ?? [];
+         let MO = 0;
+ 
+         function TO() {
+           return MO === DO.length
+         }
```

#### 101. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L1020-L1024` → after: `L2966-L2974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2966-L2974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2966-L2974) · [Before (L1020-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L1020-L1024)

```diff
-           create: ww => (ww.values[uw] = Uw(ww), 1),
-           update(ww, Pw) {
-             if (pw && Pw.docChanged || ow && (Pw.docChanged || Pw.selection) || Iw(ww, Lw)) {
-               let Pw = Uw(ww);
-               if (jw ? !rw(Pw, ww.values[uw], Fw) : !Fw(Pw, ww.values[uw])) return ww.values[uw] = Pw, 1
+           enqueue: function() {
+             DO.push(...arguments)
+           },
+           dequeue: function() {
+             if (TO()) throw new Error("Queue is empty");
+             const OO = DO[MO];
+             if (DO[MO] = void 0, MO++, MO > 100 && MO > DO.length >> 1) {
+               const OO = DO.length - MO;
+               DO.copyWithin(0, MO), DO.length = OO, MO = 0
```

#### 102. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L1026` → after: `L2976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2976) · [Before (L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L1026)

```diff
-             return 0
+             return OO
```

#### 103. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L1028-L1035` → after: `L2978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2978) · [Before (L1028-L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L1028-L1035)

```diff
-           reconfigure: (ww, Pw) => {
-             let pw, ow = Pw.config.address[Dw];
-             if (null != ow) {
-               let Dw = tP(Pw, ow);
-               if (this.dependencies.every((Uw => Uw instanceof Tw ? Pw.facet(Uw) === ww.facet(Uw) : !(Uw instanceof bw) || Pw.field(Uw, !1) == ww.field(Uw, !1))) || (jw ? rw(pw = Uw(ww), Dw, Fw) : Fw(pw = Uw(ww), Dw))) return ww.values[uw] = Dw, 0
-             } else pw = Uw(ww);
-             return ww.values[uw] = pw, 1
-           }
+           isEmpty: TO
```

#### 104. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L1040-L1045` → after: `L2982-L3043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2982-L3043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L2982-L3043) · [Before (L1040-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L1040-L1045)

```diff
-     function rw(ww, Pw, Uw) {
-       if (ww.length != Pw.length) return !1;
-       for (let Fw = 0; Fw < ww.length; Fw++)
-         if (!Uw(ww[Fw], Pw[Fw])) return !1;
-       return !0
-     }
+       function DM(OO, DO) {
+         const MO = new Map;
+         let TO = 0;
+ 
+         function* SO() {
+           for (const OO of MO.values()) MM(OO) ? yield* OO: yield OO
+         }
+         const HO = {
+           has(TO) {
+             const SO = OO(TO);
+             if (!MO.has(SO)) return !1;
+             const HO = MO.get(SO);
+             return MM(HO) ? sO(HO, TO, DO) : DO(HO, TO)
+           },
+           add(SO) {
+             const HO = OO(SO);
+ ... (46 more added lines; see GitHub link above)
```

#### 105. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L1047-L1051` → after: `L3045-L3047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R3045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L3045-L3047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L3045-L3047) · [Before (L1047-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L1047-L1051)

```diff
-     function Iw(ww, Pw) {
-       let Uw = !1;
-       for (let Fw of Pw) 1 & KP(ww, Fw) && (Uw = !0);
-       return Uw
-     }
+       function MM(OO) {
+         return Array.isArray(OO)
+       }
```

#### 106. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L1053-L1057` → after: `L3049-L3051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R3049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L3049-L3051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L3049-L3051) · [Before (L1053-L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L1053-L1057)

```diff
-     function Xw(ww, Pw, Uw) {
-       let Fw = Uw.map((Pw => ww[Pw.id])),
-         Dw = Uw.map((ww => ww.type)),
-         uw = Fw.filter((ww => !(1 & ww))),
-         jw = ww[Pw.id] >> 1;
+       function TM(OO) {
+         return MM(OO) ? OO : [OO]
+       }
```

#### 107. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L1060-L1067` → after: `L3054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R3054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L3054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L3054) · [Before (L1060-L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L1060-L1067)

```diff
-         let Uw = [];
-         for (let Pw = 0; Pw < Fw.length; Pw++) {
-           let uw = tP(ww, Fw[Pw]);
-           if (2 == Dw[Pw])
-             for (let ww of uw) Uw.push(ww);
-           else Uw.push(uw)
-         }
-         return Pw.combine(Uw)
+         return "string" === typeof OO
```

#### 108. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L1069-L1158` → after: `L3056-L3058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R3056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L3056-L3058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L3056-L3058) · [Before (L1069-L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L1069-L1158)

```diff
-       return {
-         create(ww) {
-           for (let Pw of Fw) KP(ww, Pw);
-           return ww.values[jw] = pw(ww), 1
-         },
-         update(ww, Uw) {
-           if (!Iw(ww, uw)) return 0;
-           let Fw = pw(ww);
-           return Pw.compare(Fw, ww.values[jw]) ? 0 : (ww.values[jw] = Fw, 1)
-         },
-         reconfigure(ww, Dw) {
-           let uw = Iw(ww, Fw),
-             ow = Dw.config.facets[Pw.id],
-             Lw = Dw.facet(Pw);
-           if (ow && !uw && Jw(Uw, ow)) return ww.values[jw] = Lw, 0;
-           let Kw = pw(ww);
- ... (74 more removed lines; see GitHub link above)
+ 
+       function HM(OO) {
+         return "number" === typeof OO
```

#### 109. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L1160-L1161` → after: `L3060-L3062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R3060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L3060-L3062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L3060-L3062) · [Before (L1160-L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L1160-L1161)

```diff
-       get(ww) {
-         return ww.config.compartments.get(this)
+ 
+       function IM(OO, DO) {
+         return void 0 !== OO && DO(OO) ? OO : void 0
```

#### 110. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L1163-L1166` → after: `L3064-L3066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R3064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L3064-L3066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L3064-L3066) · [Before (L1163-L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L1163-L1166)

```diff
-     }
-     class oP {
-       constructor(ww, Pw) {
-         this.compartment = ww, this.inner = Pw
+ 
+       function uM(OO, DO) {
+         return void 0 !== OO && DO(OO) ? OO : XT.fail(`Invalid cast. The supplied value ${OO} did not pass the test '${XT.getFunctionName(DO)}'.`)
```

#### 111. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L1168-L1171` → after: `L3068-L3072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R3068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L3068-L3072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L3068-L3072) · [Before (L1168-L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L1168-L1171)

```diff
-     }
-     class LP {
-       constructor(ww, Pw, Uw, Fw, Dw, uw) {
-         for (this.base = ww, this.compartments = Pw, this.dynamicSlots = Uw, this.address = Fw, this.staticValues = Dw, this.facets = uw, this.statusTemplate = []; this.statusTemplate.length < Uw.length;) this.statusTemplate.push(0)
+ 
+       function kM(OO) {}
+ 
+       function aM() {
+         return !1
```

#### 112. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L1173-L1175` → after: `L3074-L3076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R3074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L3074-L3076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L3074-L3076) · [Before (L1173-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L1173-L1175)

```diff
-       staticFacet(ww) {
-         let Pw = this.address[ww.id];
-         return null == Pw ? ww.default : this.staticValues[Pw >> 1]
+ 
+       function QM() {
+         return !0
```

#### 113. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L1191-L1310` → after: `L3079-L3081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R3079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L3079-L3081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L3079-L3081) · [Before (L1191-L1310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L1191-L1310)

```diff
-             function uw(ww, jw) {
-               let pw = Dw.get(ww);
-               if (null != pw) {
-                 if (pw <= jw) return;
-                 let Pw = Fw[pw].indexOf(ww);
-                 Pw > -1 && Fw[pw].splice(Pw, 1), ww instanceof oP && Uw.delete(ww.compartment)
-               }
-               if (Dw.set(ww, jw), Array.isArray(ww))
-                 for (let Pw of ww) uw(Pw, jw);
-               else if (ww instanceof oP) {
-                 if (Uw.has(ww.compartment)) throw new RangeError("Duplicate use of compartment in extensions");
-                 let Fw = Pw.get(ww.compartment) || ww.inner;
-                 Uw.set(ww.compartment, Fw), uw(Fw, jw)
-               } else if (ww instanceof jP) uw(ww.inner, ww.prec);
-               else if (ww instanceof bw) Fw[jw].push(ww), ww.provides && uw(ww.provides, jw);
-               else if (ww instanceof Vw) Fw[jw].push(ww), ww.facet.extensions && uw(ww.facet.extensions, UP);
- ... (104 more removed lines; see GitHub link above)
+       function LM() {}
+ 
+       function gM(OO) {
```

#### 114. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L1313-L1317` → after: `L3084-L3086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R3084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L3084-L3086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L3084-L3086) · [Before (L1313-L1317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L1313-L1317)

```diff
-     }
-     AP.reconfigure = AP.define(), AP.appendConfig = AP.define();
-     class lP {
-       constructor(ww, Pw, Uw, Fw, Dw, uw) {
-         this.startState = ww, this.changes = Pw, this.selection = Uw, this.effects = Fw, this.annotations = Dw, this.scrollIntoView = uw, this._doc = null, this._state = null, Uw && Rw(Uw, Pw.newLength), Dw.some((ww => ww.type == lP.time)) || (this.annotations = Dw.concat(lP.time … [truncated]
+ 
+       function zM(OO) {
+         return OO.toLowerCase()
```

#### 115. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L1319-L1320` → after: `L3088-L3091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R3088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L3088-L3091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L3088-L3091) · [Before (L1319-L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L1319-L1320)

```diff
-       static create(ww, Pw, Uw, Fw, Dw, uw) {
-         return new lP(ww, Pw, Uw, Fw, Dw, uw)
+       var EM = /[^\u0130\u0131\u00DFa-z0-9\\/:\-_. ]+/g;
+ 
+       function PM(OO) {
+         return EM.test(OO) ? OO.replace(EM, zM) : OO
```

#### 116. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L1322-L1323` → after: `L3093-L3095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R3093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L3093-L3095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L3093-L3095) · [Before (L1322-L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L1322-L1323)

```diff
-       get newDoc() {
-         return this._doc || (this._doc = this.changes.apply(this.startState.doc))
+ 
+       function xM() {
+         throw new Error("Not implemented")
```

#### 117. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L1325-L1326` → after: `L3097-L3100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R3097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L3097-L3100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L3097-L3100) · [Before (L1325-L1326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L1325-L1326)

```diff
-       get newSelection() {
-         return this.selection || this.startState.selection.map(this.changes)
+ 
+       function XM(OO) {
+         let DO;
+         return () => (OO && (DO = OO(), OO = void 0), DO)
```

#### 118. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L1328-L1329` → after: `L3102-L3109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R3102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L3102-L3109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L3102-L3109) · [Before (L1328-L1329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L1328-L1329)

```diff
-       get state() {
-         return this._state || this.startState.applyTransaction(this), this._state
+ 
+       function pM(OO) {
+         const DO = new Map;
+         return MO => {
+           const TO = `${typeof MO}:${MO}`;
+           let SO = DO.get(TO);
+           return void 0 !== SO || DO.has(TO) || (SO = OO(MO), DO.set(TO, SO)), SO
+         }
```

#### 119. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L1331-L1333` → after: `L3111-L3114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R3111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L3111-L3114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L3111-L3114) · [Before (L1331-L1333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L1331-L1333)

```diff
-       annotation(ww) {
-         for (let Pw of this.annotations)
-           if (Pw.type == ww) return Pw.value
+       var wM = (OO => (OO[OO.None = 0] = "None", OO[OO.Normal = 1] = "Normal", OO[OO.Aggressive = 2] = "Aggressive", OO[OO.VeryAggressive = 3] = "VeryAggressive", OO))(wM || {});
+ 
+       function CM(OO, DO) {
+         return OO === DO
```

#### 120. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L1335-L1336` → after: `L3116-L3118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R3116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L3116-L3118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L3116-L3118) · [Before (L1335-L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L1335-L1336)

```diff
-       get docChanged() {
-         return !this.changes.empty
+ 
+       function ZM(OO, DO) {
+         return OO === DO || void 0 !== OO && void 0 !== DO && OO.toUpperCase() === DO.toUpperCase()
```

#### 121. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L1338-L1339` → after: `L3120-L3122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R3120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L3120-L3122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L3120-L3122) · [Before (L1338-L1339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L1338-L1339)

```diff
-       get reconfigured() {
-         return this.startState.config != this.state.config
+ 
+       function KM(OO, DO) {
+         return CM(OO, DO)
```

#### 122. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L1341-L1343` → after: `L3124-L3126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R3124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L3124-L3126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L3124-L3126) · [Before (L1341-L1343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L1341-L1343)

```diff
-       isUserEvent(ww) {
-         let Pw = this.annotation(lP.userEvent);
-         return !(!Pw || !(Pw == ww || Pw.length > ww.length && Pw.slice(0, ww.length) == ww && "." == Pw[ww.length]))
+ 
+       function UM(OO, DO) {
+         return OO === DO ? 0 : void 0 === OO ? -1 : void 0 === DO ? 1 : OO < DO ? -1 : 1
```

#### 123. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L1347-L1474` → after: `L3129-L3130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R3129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L3129-L3130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L3129-L3130) · [Before (L1347-L1474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L1347-L1474)

```diff
-     function dP(ww, Pw) {
-       let Uw = [];
-       for (let Fw = 0, Dw = 0;;) {
-         let uw, jw;
-         if (Fw < ww.length && (Dw == Pw.length || Pw[Dw] >= ww[Fw])) uw = ww[Fw++], jw = ww[Fw++];
-         else {
-           if (!(Dw < Pw.length)) return Uw;
-           uw = Pw[Dw++], jw = Pw[Dw++]
-         }!Uw.length || Uw[Uw.length - 1] < uw ? Uw.push(uw, jw) : Uw[Uw.length - 1] < jw && (Uw[Uw.length - 1] = jw)
-       }
-     }
- 
-     function HP(ww, Pw, Uw) {
-       var Fw;
-       let Dw, uw, jw;
-       return Uw ? (Dw = Pw.changes, uw = Yw.empty(Pw.changes.length), jw = ww.changes.compose(Pw.changes)) : (Dw = Pw.changes.map(ww.changes), uw = ww.changes.mapDesc(Pw.changes, !0), jw = ww.changes.compose(Dw)), {
- ... (112 more removed lines; see GitHub link above)
+       function sM(OO, DO) {
+         return UM(OO, DO)
```

#### 124. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L1476-L1488` → after: `L3132-L3134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R3132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L3132-L3134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L3132-L3134) · [Before (L1476-L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L1476-L1488)

```diff
-       applyTransaction(ww) {
-         let Pw, Uw = this.config,
-           {
-             base: Fw,
-             compartments: Dw
-           } = Uw;
-         for (let jw of ww.effects) jw.is(pP.reconfigure) ? (Uw && (Dw = new Map, Uw.compartments.forEach(((ww, Pw) => Dw.set(Pw, ww))), Uw = null), Dw.set(jw.value.compartment, jw.value.extension)) : jw.is(AP.reconfigure) ? (Uw = null, Fw = jw.value) : jw.is(AP.appendConfig) && ( … [truncated]
-         if (Uw) Pw = ww.startState.values.slice();
-         else {
-           Uw = LP.resolve(Fw, Dw, this), Pw = new iP(Uw, this.doc, this.selection, Uw.dynamicSlots.map((() => null)), ((ww, Pw) => Pw.reconfigure(ww, this)), null).values
-         }
-         let uw = ww.startState.facet(QP) ? ww.newSelection : ww.newSelection.asSingle();
-         new iP(Uw, ww.newDoc, uw, Pw, ((Pw, Uw) => Uw.update(Pw, ww)), ww)
+ 
+       function AM(OO, DO) {
+         return sM(null == OO ? void 0 : OO.start, null == DO ? void 0 : DO.start) || sM(null == OO ? void 0 : OO.length, null == DO ? void 0 : DO.length)
```

#### 125. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L1490-L1498` → after: `L3136-L3139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R3136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L3136-L3139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L3136-L3139) · [Before (L1490-L1498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L1490-L1498)

```diff
-       replaceSelection(ww) {
-         return "string" == typeof ww && (ww = this.toText(ww)), this.changeByRange((Pw => ({
-           changes: {
-             from: Pw.from,
-             to: Pw.to,
-             insert: ww
-           },
-           range: yw.cursor(Pw.from + ww.length)
-         })))
+ 
+       function RM(OO, DO, MO) {
+         for (let TO = 0; TO < OO.length; TO++) DO = Math.max(DO, MO(OO[TO]));
+         return DO
```

#### 126. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L1500-L1518` → after: `L3141-L3143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R3141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L3141-L3143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L3141-L3143) · [Before (L1500-L1518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L1500-L1518)

```diff
-       changeByRange(ww) {
-         let Pw = this.selection,
-           Uw = ww(Pw.Le[0]),
-           Fw = this.changes(Uw.changes),
-           Dw = [Uw.range],
-           uw = fP(Uw.effects);
-         for (let jw = 1; jw < Pw.Le.length; jw++) {
-           let Uw = ww(Pw.Le[jw]),
-             pw = this.changes(Uw.changes),
-             ow = pw.map(Fw);
-           for (let ww = 0; ww < jw; ww++) Dw[ww] = Dw[ww].map(ow);
-           let Lw = Fw.mapDesc(pw, !0);
-           Dw.push(Uw.range.map(Lw)), Fw = Fw.compose(ow), uw = AP.mapEffects(uw, ow).concat(AP.mapEffects(fP(Uw.effects), Lw))
-         }
-         return {
-           changes: Fw,
- ... (3 more removed lines; see GitHub link above)
+ 
+       function jM(OO, DO) {
+         return yD(OO, ((OO, MO) => -1 === DO(OO, MO) ? OO : MO))
```

#### 127. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L1520-L1522` → after: `L3145-L3147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R3145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L3145-L3147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L3145-L3147) · [Before (L1520-L1522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L1520-L1522)

```diff
-       changes() {
-         let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
-         return ww instanceof Yw ? ww : Yw.of(ww, this.doc.length, this.facet(iP.lineSeparator))
+ 
+       function eM(OO, DO) {
+         return OO === DO ? 0 : void 0 === OO ? -1 : void 0 === DO ? 1 : (OO = OO.toUpperCase()) < (DO = DO.toUpperCase()) ? -1 : OO > DO ? 1 : 0
```

#### 128. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L1524-L1525` → after: `L3149-L3151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R3149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L3149-L3151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L3149-L3151) · [Before (L1524-L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L1524-L1525)

```diff
-       toText(ww) {
-         return Ew.of(ww.split(this.facet(iP.lineSeparator) || fw))
+ 
+       function yM(OO, DO) {
+         return OO === DO ? 0 : void 0 === OO ? -1 : void 0 === DO ? 1 : (OO = OO.toLowerCase()) < (DO = DO.toLowerCase()) ? -1 : OO > DO ? 1 : 0
```

#### 129. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L1527-L1530` → after: `L3153-L3155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R3153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L3153-L3155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L3153-L3155) · [Before (L1527-L1530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L1527-L1530)

```diff
-       sliceDoc() {
-         let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.doc.length;
-         return this.doc.sliceString(ww, Pw, this.lineBreak)
+ 
+       function iM(OO, DO) {
+         return UM(OO, DO)
```

#### 130. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L1532-L1534` → after: `L3157-L3159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R3157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L3157-L3159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L3157-L3159) · [Before (L1532-L1534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L1532-L1534)

```diff
-       facet(ww) {
-         let Pw = this.config.address[ww.id];
-         return null == Pw ? ww.default : (KP(this, Pw), tP(this, Pw))
+ 
+       function YM(OO) {
+         return OO ? eM : iM
```

#### 131. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L1536-L1545` → after: `L3161-L3176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R3161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L3161-L3176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L3161-L3176) · [Before (L1536-L1545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L1536-L1545)

```diff
-       toJSON(ww) {
-         let Pw = {
-           doc: this.sliceDoc(),
-           selection: this.selection.toJSON()
-         };
-         if (ww)
-           for (let Uw in ww) {
-             let Fw = ww[Uw];
-             Fw instanceof bw && null != this.config.address[Fw.id] && (Pw[Uw] = Fw.spec.toJSON(this.field(ww[Uw]), this))
-           }
+       var WM, fM, NM = (() => function(OO) {
+         const DO = new Intl.Collator(OO, {
+           usage: "sort",
+           sensitivity: "variant",
+           numeric: !0
+         }).compare;
+         return (OO, MO) => function(OO, DO, MO) {
+           if (OO === DO) return 0;
+           if (void 0 === OO) return -1;
+           if (void 0 === DO) return 1;
+           const TO = MO(OO, DO);
+           return TO < 0 ? -1 : TO > 0 ? 1 : 0
+         }(OO, MO, DO)
+       })();
+ 
+       function lM() {
```

#### 132. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L1548-L1570` → after: `L3179-L3181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R3179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L3179-L3181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L3179-L3181) · [Before (L1548-L1570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L1548-L1570)

```diff
-       static fromJSON(ww) {
-         let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-           Uw = arguments.length > 2 ? arguments[2] : void 0;
-         if (!ww || "string" != typeof ww.doc) throw new RangeError("Invalid JSON representation for EditorState");
-         let Fw = [];
-         if (Uw)
-           for (let Dw in Uw)
-             if (Object.prototype.hasOwnProperty.call(ww, Dw)) {
-               let Pw = Uw[Dw],
-                 uw = ww[Dw];
-               Fw.push(Pw.init((ww => Pw.spec.fromJSON(uw, ww))))
-             } return iP.create({
-           doc: ww.doc,
-           selection: yw.fromJSON(ww.selection),
-           extensions: Pw.extensions ? Fw.concat([Pw.extensions]) : Fw
-         })
- ... (7 more removed lines; see GitHub link above)
+ 
+       function dM(OO) {
+         fM !== OO && (fM = OO, WM = void 0)
```

#### 133. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L1572-L1573` → after: `L3183-L3185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R3183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L3183-L3185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L3183-L3185) · [Before (L1572-L1573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L1572-L1573)

```diff
-       get tabSize() {
-         return this.facet(iP.tabSize)
+ 
+       function qM(OO, DO) {
+         return WM ?? (WM = NM(fM)), WM(OO, DO)
```

#### 134. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L1575-L1576` → after: `L3187-L3189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R3187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L3187-L3189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L3187-L3189) · [Before (L1575-L1576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L1575-L1576)

```diff
-       get lineBreak() {
-         return this.facet(iP.lineSeparator) || "\n"
+ 
+       function hM(OO, DO, MO, TO) {
+         return OO === DO ? 0 : void 0 === OO ? -1 : void 0 === DO ? 1 : TO(OO[MO], DO[MO])
```

#### 135. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L1578-L1579` → after: `L3191-L3193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R3191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L3191-L3193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L3191-L3193) · [Before (L1578-L1579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L1578-L1579)

```diff
-       get readOnly() {
-         return this.facet(WP)
+ 
+       function rM(OO, DO) {
+         return sM(OO ? 1 : 0, DO ? 1 : 0)
```

#### 136. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L1581-L1597` → after: `L3195-L3208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R3195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L3195-L3208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L3195-L3208) · [Before (L1581-L1597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L1581-L1597)

```diff
-       phrase(ww) {
-         for (var Pw = arguments.length, Uw = new Array(Pw > 1 ? Pw - 1 : 0), Fw = 1; Fw < Pw; Fw++) Uw[Fw - 1] = arguments[Fw];
-         for (let Dw of this.facet(iP.phrases))
-           if (Object.prototype.hasOwnProperty.call(Dw, ww)) {
-             ww = Dw[ww];
-             break
-           } return Uw.length && (ww = ww.replace(/\$(\$|\d*)/g, ((ww, Pw) => {
-           if ("$" == Pw) return "$";
-           let Fw = +(Pw || 1);
-           return !Fw || Fw > Uw.length ? ww : Uw[Fw - 1]
-         }))), ww
-       }
-       languageDataAt(ww, Pw) {
-         let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
-           Fw = [];
-         for (let Dw of this.facet(eP))
- ... (1 more removed lines; see GitHub link above)
+ 
+       function cM(OO, DO, MO) {
+         const TO = Math.max(2, Math.floor(.34 * OO.length));
+         let SO, HO = Math.floor(.4 * OO.length) + 1;
+         for (const IO of DO) {
+           const DO = MO(IO);
+           if (void 0 !== DO && Math.abs(DO.length - OO.length) <= TO) {
+             if (DO === OO) continue;
+             if (DO.length < 3 && DO.toLowerCase() !== OO.toLowerCase()) continue;
+             const MO = JM(OO, DO, HO - .1);
+             if (void 0 === MO) continue;
+             XT.assert(MO < HO), HO = MO, SO = IO
+           }
+         }
```

#### 137. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L1600-L1618` → after: `L3211-L3232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R3211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L3211-L3232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L3211-L3232) · [Before (L1600-L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L1600-L1618)

```diff
-       charCategorizer(ww) {
-         let Pw = this.languageDataAt("wordChars", ww);
-         return SP(Pw.length ? Pw[0] : "")
-       }
-       wordAt(ww) {
-         let {
-           text: Pw,
-           from: Uw,
-           length: Fw
-         } = this.doc.lineAt(ww), Dw = this.charCategorizer(ww), uw = ww - Uw, jw = ww - Uw;
-         for (; uw > 0;) {
-           let ww = Hw(Pw, uw, !1);
-           if (Dw(Pw.slice(ww, uw)) != BP.Word) break;
-           uw = ww
-         }
-         for (; jw < Fw;) {
- ... (3 more removed lines; see GitHub link above)
+ 
+       function JM(OO, DO, MO) {
+         let TO = new Array(DO.length + 1),
+           SO = new Array(DO.length + 1);
+         const HO = MO + .01;
+         for (let uO = 0; uO <= DO.length; uO++) TO[uO] = uO;
+         for (let uO = 1; uO <= OO.length; uO++) {
+           const IO = OO.charCodeAt(uO - 1),
+             kO = Math.ceil(uO > MO ? uO - MO : 1),
+             aO = Math.floor(DO.length > MO + uO ? MO + uO : DO.length);
+           SO[0] = uO;
+           let QO = uO;
+           for (let OO = 1; OO < kO; OO++) SO[OO] = HO;
+           for (let MO = kO; MO <= aO; MO++) {
+             const HO = OO[uO - 1].toLowerCase() === DO[MO - 1].toLowerCase() ? TO[MO - 1] + .1 : TO[MO - 1] + 2,
+               kO = IO === DO.charCodeAt(MO - 1) ? TO[MO - 1] : Math.min(TO[MO] + 1, SO[MO - 1] + 1, HO);
+ ... (6 more added lines; see GitHub link above)
```

#### 138. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L1620` → after: `L3234-L3235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R3234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L3234-L3235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L3234-L3235) · [Before (L1620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L1620)

```diff
-         return uw == jw ? null : yw.range(uw + Uw, jw + Uw)
+         const IO = TO[DO.length];
+         return IO > MO ? void 0 : IO
```

#### 139. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L1624-L1656` → after: `L3238-L3240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R3238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L3238-L3240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L3238-L3240) · [Before (L1624-L1656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L1624-L1656)

```diff
-     function kP(ww, Pw) {
-       let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
-         Fw = {};
-       for (let Dw of ww)
-         for (let ww of Object.keys(Dw)) {
-           let Pw = Dw[ww],
-             uw = Fw[ww];
-           if (void 0 === uw) Fw[ww] = Pw;
-           else if (uw === Pw || void 0 === Pw);
-           else {
-             if (!Object.hasOwnProperty.call(Uw, ww)) throw new Error("Config merge conflict for field " + ww);
-             Fw[ww] = Uw[ww](uw, Pw)
-           }
-         }
-       for (let Dw in Pw) void 0 === Fw[Dw] && (Fw[Dw] = Pw[Dw]);
-       return Fw
- ... (17 more removed lines; see GitHub link above)
+       function BM(OO, DO, MO) {
+         const TO = OO.length - DO.length;
+         return TO >= 0 && (MO ? ZM(OO.slice(TO), DO) : OO.indexOf(DO, TO) === TO)
```

#### 140. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L1660-L1669` → after: `L3243-L3244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R3243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L3243-L3244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L3243-L3244) · [Before (L1660-L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L1660-L1669)

```diff
-     function GP(ww, Pw) {
-       return ww == Pw || ww.constructor == Pw.constructor && ww.eq(Pw)
-     }
-     xP.prototype.startSide = xP.prototype.endSide = 0, xP.prototype.point = !1, xP.prototype.mapMode = Bw.TrackDel;
-     class vP {
-       constructor(ww, Pw, Uw) {
-         this.from = ww, this.to = Pw, this.value = Uw
-       }
-       static create(ww, Pw, Uw) {
-         return new vP(ww, Pw, Uw)
+       function mM(OO, DO) {
+         return BM(OO, DO) ? OO.slice(0, OO.length - DO.length) : OO
```

#### 141. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L1673-L1678` → after: `L3247-L3248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R3247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L3247-L3248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L3247-L3248) · [Before (L1673-L1678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L1673-L1678)

```diff
-     function CP(ww, Pw) {
-       return ww.from - Pw.from || ww.value.startSide - Pw.value.startSide
-     }
-     class yP {
-       constructor(ww, Pw, Uw, Fw) {
-         this.from = ww, this.to = Pw, this.value = Uw, this.aUw = Fw
+       function FM(OO, DO) {
+         return BM(OO, DO) ? OO.slice(0, OO.length - DO.length) : void 0
```

#### 142. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L1680-L1717` → after: `L3250-L3266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R3250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L3250-L3266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L3250-L3266) · [Before (L1680-L1717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L1680-L1717)

```diff
-       get length() {
-         return this.to[this.to.length - 1]
-       }
-       findIndex(ww, Pw, Uw) {
-         let Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           Dw = Uw ? this.to : this.from;
-         for (let uw = Fw, jw = Dw.length;;) {
-           if (uw == jw) return uw;
-           let Fw = uw + jw >> 1,
-             pw = Dw[Fw] - ww || (Uw ? this.value[Fw].endSide : this.value[Fw].startSide) - Pw;
-           if (Fw == uw) return pw >= 0 ? uw : jw;
-           pw >= 0 ? jw = Fw : uw = Fw + 1
-         }
-       }
-       between(ww, Pw, Uw, Fw) {
-         for (let Dw = this.findIndex(Pw, -1e9, !0), uw = this.findIndex(Uw, 1e9, !1, Dw); Dw < uw; Dw++)
- ... (22 more removed lines; see GitHub link above)
+ 
+       function tM(OO) {
+         let DO = OO.length;
+         for (let MO = DO - 1; MO > 0; MO--) {
+           let TO = OO.charCodeAt(MO);
+           if (TO >= 48 && TO <= 57)
+             do {
+               --MO, TO = OO.charCodeAt(MO)
+             } while (MO > 0 && TO >= 48 && TO <= 57);
+           else {
+             if (!(MO > 4) || 110 !== TO && 78 !== TO) break;
+             if (--MO, TO = OO.charCodeAt(MO), 105 !== TO && 73 !== TO) break;
+             if (--MO, TO = OO.charCodeAt(MO), 109 !== TO && 77 !== TO) break;
+             --MO, TO = OO.charCodeAt(MO)
+           }
+           if (45 !== TO && 46 !== TO) break;
+ ... (1 more added lines; see GitHub link above)
```

#### 143. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L1720-L1723` → after: `L3270-L3274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R3270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L3270-L3274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L3270-L3274) · [Before (L1720-L1723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L1720-L1723)

```diff
-     }
-     class RP {
-       constructor(ww, Pw, Uw, Fw) {
-         this.chunkPos = ww, this.chunk = Pw, this.nextLayer = Uw, this.aUw = Fw
+ 
+       function oM(OO, DO) {
+         for (let MO = 0; MO < OO.length; MO++)
+           if (OO[MO] === DO) return vM(OO, MO), !0;
+         return !1
```

#### 144. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L1725-L1726` → after: `L3276-L3279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R3276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L3276-L3279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L3276-L3279) · [Before (L1725-L1726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L1725-L1726)

```diff
-       static create(ww, Pw, Uw, Fw) {
-         return new RP(ww, Pw, Uw, Fw)
+ 
+       function vM(OO, DO) {
+         for (let MO = DO; MO < OO.length - 1; MO++) OO[MO] = OO[MO + 1];
+         OO.pop()
```

#### 145. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L1728-L1730` → after: `L3281-L3283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R3281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L3281-L3283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L3281-L3283) · [Before (L1728-L1730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L1728-L1730)

```diff
-       get length() {
-         let ww = this.chunk.length - 1;
-         return ww < 0 ? 0 : Math.max(this.chunkEnd(ww), this.nextLayer.length)
+ 
+       function VM(OO, DO) {
+         OO[DO] = OO[OO.length - 1], OO.pop()
```

#### 146. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L1732-L1736` → after: `L3285-L3291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R3285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L3285-L3291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L3285-L3291) · [Before (L1732-L1736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L1732-L1736)

```diff
-       get size() {
-         if (this.isEmpty) return 0;
-         let ww = this.nextLayer.size;
-         for (let Pw of this.chunk) ww += Pw.value.length;
-         return ww
+ 
+       function bM(OO, DO) {
+         return function(OO, DO) {
+           for (let MO = 0; MO < OO.length; MO++)
+             if (DO(OO[MO])) return VM(OO, MO), !0;
+           return !1
+         }(OO, (OO => OO === DO))
```

#### 147. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L1738-L1739` → after: `L3293-L3295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R3293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L3293-L3295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L3293-L3295) · [Before (L1738-L1739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L1738-L1739)

```diff
-       chunkEnd(ww) {
-         return this.chunkPos[ww] + this.chunk[ww].length
+ 
+       function GM(OO) {
+         return OO ? gM : PM
```

#### 148. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L1741` → after: `L3297-L3298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R3297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L3297-L3298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L3297-L3298) · [Before (L1741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L1741)

```diff
-       update(ww) {
+ 
+       function nM(OO) {
```

#### 149. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L1743-L1802` → after: `L3300-L3303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R3300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L3300-L3303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L3300-L3303) · [Before (L1743-L1802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L1743-L1802)

```diff
-           add: Pw = [],
-           sort: Uw = !1,
-           filterFrom: Fw = 0,
-           filterTo: Dw = this.length
-         } = ww, uw = ww.filter;
-         if (0 == Pw.length && !uw) return this;
-         if (Uw && (Pw = Pw.slice().sort(CP)), this.isEmpty) return Pw.length ? RP.of(Pw) : this;
-         let jw = new TP(this, null, -1).goto(0),
-           pw = 0,
-           ow = [],
-           Lw = new OP;
-         for (; jw.value || pw < Pw.length;)
-           if (pw < Pw.length && (jw.from - Pw[pw].from || jw.startSide - Pw[pw].value.startSide) >= 0) {
-             let ww = Pw[pw++];
-             Lw.addInner(ww.from, ww.to, ww.value) || ow.push(ww)
-           } else 1 == jw.rangeIndex && jw.chunkIndex < this.chunk.length && (pw == Pw.length || this.chunkEnd(jw.chunkIndex) < Pw[pw].from) && (!uw || Fw > this.chunkEnd(jw.chunkIndex) || Dw < this.chunkPos[jw.chunkIndex]) && Lw.addChunk(this.chunkPos[jw.chunkIndex], this.chunk[j … [truncated]
- ... (44 more removed lines; see GitHub link above)
+           prefix: DO,
+           suffix: MO
+         } = OO;
+         return `${DO}*${MO}`
```

#### 150. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L1804-L1815` → after: `L3305-L3307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R3305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L3305-L3307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L3305-L3307) · [Before (L1804-L1815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L1804-L1815)

```diff
-       static iter(ww) {
-         let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         return JP.from(ww).goto(Pw)
-       }
-       static compare(ww, Pw, Uw, Fw) {
-         let Dw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
-           uw = ww.filter((ww => ww.aUw > 0 || !ww.isEmpty && ww.aUw >= Dw)),
-           jw = Pw.filter((ww => ww.aUw > 0 || !ww.isEmpty && ww.aUw >= Dw)),
-           pw = cP(uw, jw, Uw),
-           ow = new rP(uw, pw, Dw),
-           Lw = new rP(jw, pw, Dw);
-         Uw.iterGaps(((ww, Pw, Uw) => IP(ow, ww, Lw, Pw, Uw, Fw))), Uw.empty && 0 == Uw.length && IP(ow, 0, Lw, 0, 0, Fw)
+ 
+       function OT(OO, DO) {
+         return XT.assert(HT(OO, DO)), DO.substring(OO.prefix.length, DO.length - OO.suffix.length)
```

#### 151. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L1817-L1831` → after: `L3309-L3315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R3309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L3309-L3315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L3309-L3315) · [Before (L1817-L1831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L1817-L1831)

```diff
-       static eq(ww, Pw) {
-         let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-           Fw = arguments.length > 3 ? arguments[3] : void 0;
-         null == Fw && (Fw = 999999999);
-         let Dw = ww.filter((ww => !ww.isEmpty && Pw.indexOf(ww) < 0)),
-           uw = Pw.filter((Pw => !Pw.isEmpty && ww.indexOf(Pw) < 0));
-         if (Dw.length != uw.length) return !1;
-         if (!Dw.length) return !0;
-         let jw = cP(Dw, uw),
-           pw = new rP(Dw, jw, 0).goto(Uw),
-           ow = new rP(uw, jw, 0).goto(Uw);
-         for (;;) {
-           if (pw.to != ow.to || !XP(pw.active, ow.active) || pw.point && (!ow.point || !GP(pw.point, ow.point))) return !1;
-           if (pw.to > Fw) return !0;
-           pw.next(), ow.next()
+ 
+       function DT(OO, DO, MO) {
+         let TO, SO = -1;
+         for (let HO = 0; HO < OO.length; HO++) {
+           const IO = OO[HO],
+             uO = DO(IO);
+           uO.prefix.length > SO && HT(uO, MO) && (SO = uO.prefix.length, TO = IO)
```

#### 152. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L1870-L1880` → after: `L3319-L3321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R3319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L3319-L3321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L3319-L3321) · [Before (L1870-L1880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L1870-L1880)

```diff
-     }
-     RP.empty = new RP([], [], null, -1), RP.empty.nextLayer = RP.empty;
-     class OP {
-       finishChunk(ww) {
-         this.chunks.push(new yP(this.from, this.to, this.value, this.aUw)), this.chunkPos.push(this.chunkStart), this.chunkStart = -1, this.setMaxPoint = Math.max(this.setMaxPoint, this.aUw), this.aUw = -1, ww && (this.from = [], this.to = [], this.value = [])
-       }
-       constructor() {
-         this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.aUw = -1, this.setMaxPoint = -1, this.nextLayer = null
-       }
-       add(ww, Pw, Uw) {
-         this.addInner(ww, Pw, Uw) || (this.nextLayer || (this.nextLayer = new OP)).add(ww, Pw, Uw)
+ 
+       function MT(OO, DO, MO) {
+         return MO ? ZM(OO.slice(0, DO.length), DO) : 0 === OO.lastIndexOf(DO, 0)
```

#### 153. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L1882-L1885` → after: `L3323-L3325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R3323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L3323-L3325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L3323-L3325) · [Before (L1882-L1885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L1882-L1885)

```diff
-       addInner(ww, Pw, Uw) {
-         let Fw = ww - this.lastTo || Uw.startSide - this.last.endSide;
-         if (Fw <= 0 && (ww - this.lastFrom || Uw.startSide - this.last.startSide) < 0) throw new Error("Ranges must be added sorted by `from` position and `startSide`");
-         return !(Fw < 0) && (250 == this.from.length && this.finishChunk(!0), this.chunkStart < 0 && (this.chunkStart = ww), this.from.push(ww - this.chunkStart), this.to.push(Pw - this.chunkStart), this.last = Uw, this.lastFrom = ww, this.lastTo = Pw, this.value.push(Uw), Uw.poi … [truncated]
+ 
+       function TT(OO, DO) {
+         return MT(OO, DO) ? OO.substr(DO.length) : OO
```

#### 154. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L1887-L1891` → after: `L3327-L3330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R3327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L3327-L3330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L3327-L3330) · [Before (L1887-L1891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L1887-L1891)

```diff
-       addChunk(ww, Pw) {
-         if ((ww - this.lastTo || Pw.value[0].startSide - this.last.endSide) < 0) return !1;
-         this.from.length && this.finishChunk(!0), this.setMaxPoint = Math.max(this.setMaxPoint, Pw.aUw), this.chunks.push(Pw), this.chunkPos.push(ww);
-         let Uw = Pw.value.length - 1;
-         return this.last = Pw.value[Uw], this.lastFrom = Pw.from[Uw] + ww, this.lastTo = Pw.to[Uw] + ww, !0
+ 
+       function ST(OO, DO) {
+         let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : gM;
+         return MT(MO(OO), MO(DO)) ? OO.substring(DO.length) : void 0
```

#### 155. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L1893-L1894` → after: `L3332-L3338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R3332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L3332-L3338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L3332-L3338) · [Before (L1893-L1894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L1893-L1894)

```diff
-       finish() {
-         return this.finishInner(RP.empty)
+ 
+       function HT(OO, DO) {
+         let {
+           prefix: MO,
+           suffix: TO
+         } = OO;
+         return DO.length >= MO.length + TO.length && MT(DO, MO) && BM(DO, TO)
```

#### 156. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L1896-L1899` → after: `L3340-L3342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R3340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L3340-L3342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L3340-L3342) · [Before (L1896-L1899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L1896-L1899)

```diff
-       finishInner(ww) {
-         if (this.from.length && this.finishChunk(!1), 0 == this.chunks.length) return ww;
-         let Pw = RP.create(this.chunkPos, this.chunks, this.nextLayer ? this.nextLayer.finishInner(ww) : ww, this.setMaxPoint);
-         return this.from = null, Pw
+ 
+       function IT(OO, DO) {
+         return MO => OO(MO) && DO(MO)
```

#### 157. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L1903-L1911` → after: `L3345-L3351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R3345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L3345-L3351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L3345-L3351) · [Before (L1903-L1911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L1903-L1911)

```diff
-     function cP(ww, Pw, Uw) {
-       let Fw = new Map;
-       for (let uw of ww)
-         for (let ww = 0; ww < uw.chunk.length; ww++) uw.chunk[ww].aUw <= 0 && Fw.set(uw.chunk[ww], uw.chunkPos[ww]);
-       let Dw = new Set;
-       for (let uw of Pw)
-         for (let ww = 0; ww < uw.chunk.length; ww++) {
-           let Pw = Fw.get(uw.chunk[ww]);
-           null == Pw || (Uw ? Uw.mapPos(Pw) : Pw) != uw.chunkPos[ww] || (null === Uw || void 0 === Uw ? void 0 : Uw.touchesRange(Pw, Pw + uw.chunk[ww].length)) || Dw.add(uw.chunk[ww])
+       function uT() {
+         for (var OO = arguments.length, DO = new Array(OO), MO = 0; MO < OO; MO++) DO[MO] = arguments[MO];
+         return function() {
+           let OO;
+           for (const MO of DO)
+             if (OO = MO(...arguments), OO) return OO;
+           return OO
```

#### 158. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L1923-L1938` → after: `L3354-L3357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R3354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L3354-L3357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L3354-L3357) · [Before (L1923-L1938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L1923-L1938)

```diff
-       get endSide() {
-         return this.value ? this.value.endSide : 0
-       }
-       goto(ww) {
-         let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
-         return this.chunkIndex = this.rangeIndex = 0, this.gotoInner(ww, Pw, !1), this
-       }
-       gotoInner(ww, Pw, Uw) {
-         for (; this.chunkIndex < this.layer.chunk.length;) {
-           let Pw = this.layer.chunk[this.chunkIndex];
-           if (!(this.skip && this.skip.has(Pw) || this.layer.chunkEnd(this.chunkIndex) < ww || Pw.aUw < this.AUw)) break;
-           this.chunkIndex++, Uw = !1
-         }
-         if (this.chunkIndex < this.layer.chunk.length) {
-           let Fw = this.layer.chunk[this.chunkIndex].findIndex(ww - this.layer.chunkPos[this.chunkIndex], Pw, !0);
-           (!Uw || this.rangeIndex < Fw) && this.setRangeIndex(Fw)
+ 
+       function kT(OO) {
+         return function() {
+           return !OO(...arguments)
```

#### 159. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L1942-L1943` → after: `L3360-L3364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R3360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L3360-L3364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L3360-L3364) · [Before (L1942-L1943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L1942-L1943)

```diff
-       forward(ww, Pw) {
-         (this.to - ww || this.endSide - Pw) < 0 && this.gotoInner(ww, Pw, !0)
+ 
+       function aT(OO) {}
+ 
+       function QT(OO) {
+         return void 0 === OO ? void 0 : [OO]
```

#### 160. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L1945-L1955` → after: `L3366-L3377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R3366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L3366-L3377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L3366-L3377) · [Before (L1945-L1955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L1945-L1955)

```diff
-       next() {
-         for (;;) {
-           if (this.chunkIndex == this.layer.chunk.length) {
-             this.from = this.to = 1e9, this.value = null;
-             break
-           } {
-             let ww = this.layer.chunkPos[this.chunkIndex],
-               Pw = this.layer.chunk[this.chunkIndex],
-               Uw = ww + Pw.from[this.rangeIndex];
-             if (this.from = Uw, this.to = ww + Pw.to[this.rangeIndex], this.value = Pw.value[this.rangeIndex], this.setRangeIndex(this.rangeIndex + 1), this.AUw < 0 || this.value.point && this.to - this.from >= this.AUw) break
-           }
+ 
+       function LT(OO, DO, MO, TO, SO, HO) {
+         HO ?? (HO = kM);
+         let IO = 0,
+           uO = 0;
+         const kO = OO.length,
+           aO = DO.length;
+         let QO = !1;
+         for (; IO < kO && uO < aO;) {
+           const kO = OO[IO],
+             aO = DO[uO],
+             LO = MO(kO, aO); - 1 === LO ? (TO(kO), IO++, QO = !0) : 1 === LO ? (SO(aO), uO++, QO = !0) : (HO(aO, kO), IO++, uO++)
```

#### 161. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L1958-L1996` → after: `L3383-L3386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R3383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L3383-L3386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L3383-L3386) · [Before (L1958-L1996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L1958-L1996)

```diff
-       setRangeIndex(ww) {
-         if (ww == this.layer.chunk[this.chunkIndex].value.length) {
-           if (this.chunkIndex++, this.skip)
-             for (; this.chunkIndex < this.layer.chunk.length && this.skip.has(this.layer.chunk[this.chunkIndex]);) this.chunkIndex++;
-           this.rangeIndex = 0
-         } else this.rangeIndex = ww
-       }
-       nextChunk() {
-         this.chunkIndex++, this.rangeIndex = 0, this.next()
-       }
-       compare(ww) {
-         return this.from - ww.from || this.startSide - ww.startSide || this.rank - ww.rank || this.to - ww.to || this.endSide - ww.endSide
-       }
-     }
-     class JP {
-       constructor(ww) {
- ... (23 more removed lines; see GitHub link above)
+ 
+       function gT(OO) {
+         const DO = [];
+         return zT(OO, DO, void 0, 0), DO
```

#### 162. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L1998-L2002` → after: `L3388-L3392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R3388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L3388-L3392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L3388-L3392) · [Before (L1998-L2002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L1998-L2002)

```diff
-       next() {
-         if (0 == this.heap.length) this.from = this.to = 1e9, this.value = null, this.rank = -1;
-         else {
-           let ww = this.heap[0];
-           this.from = ww.from, this.to = ww.to, this.value = ww.value, this.rank = ww.rank, ww.value && ww.next(), VP(this.heap, 0)
+ 
+       function zT(OO, DO, MO, TO) {
+         for (const SO of OO[TO]) {
+           let HO;
+           MO ? (HO = MO.slice(), HO.push(SO)) : HO = [SO], TO === OO.length - 1 ? DO.push(HO) : zT(OO, DO, HO, TO + 1)
```

#### 163. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L2007-L2022` → after: `L3396-L3402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R3396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L3396-L3402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L3396-L3402) · [Before (L2007-L2022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L2007-L2022)

```diff
-     function VP(ww, Pw) {
-       for (let Uw = ww[Pw];;) {
-         let Fw = 1 + (Pw << 1);
-         if (Fw >= ww.length) break;
-         let Dw = ww[Fw];
-         if (Fw + 1 < ww.length && Dw.compare(ww[Fw + 1]) >= 0 && (Dw = ww[Fw + 1], Fw++), Uw.compare(Dw) < 0) break;
-         ww[Fw] = Uw, ww[Pw] = Dw, Pw = Fw
-       }
-     }
-     class rP {
-       constructor(ww, Pw, Uw) {
-         this.AUw = Uw, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = JP.from(ww, Pw, Uw)
-       }
-       goto(ww) {
-         let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
-         return this.cursor.goto(ww, Pw), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = ww, this.endSide = Pw, this.openStart = -1, this.next(), this
+       function ET(OO, DO) {
+         if (void 0 !== OO) {
+           const MO = OO.length;
+           let TO = 0;
+           for (; TO < MO && DO(OO[TO]);) TO++;
+           return OO.slice(0, TO)
+         }
```

#### 164. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L2024-L2026` → after: `L3404-L3411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R3404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L3404-L3411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L3404-L3411) · [Before (L2024-L2026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L2024-L2026)

```diff
-       forward(ww, Pw) {
-         for (; this.minActive > -1 && (this.activeTo[this.minActive] - ww || this.active[this.minActive].endSide - Pw) < 0;) this.removeActive(this.minActive);
-         this.cursor.forward(ww, Pw)
+ 
+       function PT(OO, DO) {
+         if (void 0 !== OO) {
+           const MO = OO.length;
+           let TO = 0;
+           for (; TO < MO && DO(OO[TO]);) TO++;
+           return OO.slice(TO)
+         }
```

#### 165. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L2028-L2029` → after: `L3413-L3415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R3413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L3413-L3415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L3413-L3415) · [Before (L2028-L2029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L2028-L2029)

```diff
-       removeActive(ww) {
-         NP(this.active, ww), NP(this.activeTo, ww), NP(this.activeRank, ww), this.minActive = wU(this.active, this.activeTo)
+ 
+       function xT() {
+         return "undefined" !== typeof process && !!process.nextTick && !process.browser && !0
```

#### 166. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L2031-L2032` → after: `L3417-L3481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R3417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L3417-L3481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L3417-L3481) · [Before (L2031-L2032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L2031-L2032)

```diff
-       addActive(ww) {
-         let Pw = 0,
+       var XT, pT = (OO => (OO[OO.Off = 0] = "Off", OO[OO.Error = 1] = "Error", OO[OO.Warning = 2] = "Warning", OO[OO.Info = 3] = "Info", OO[OO.Verbose = 4] = "Verbose", OO))(pT || {});
+       (OO => {
+         let DO = 0;
+ 
+         function MO(DO) {
+           return OO.currentLogLevel <= DO
+         }
+ 
+         function TO(DO, TO) {
+           OO.loggingHost && MO(DO) && OO.loggingHost.log(DO, TO)
+         }
+ 
+         function SO(OO) {
+           TO(3, OO)
+         }
+         var HO;
+ ... (49 more added lines; see GitHub link above)
```

#### 167. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L2034-L2051` → after: `L3483-L3498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R3483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L3483-L3498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L3483-L3498) · [Before (L2034-L2051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L2034-L2051)

```diff
-             value: Uw,
-             to: Fw,
-             rank: Dw
-           } = this.cursor;
-         for (; Pw < this.activeRank.length && (Dw - this.activeRank[Pw] || Fw - this.activeTo[Pw]) > 0;) Pw++;
-         bP(this.active, Pw, Uw), bP(this.activeTo, Pw, Fw), bP(this.activeRank, Pw, Dw), ww && bP(ww, Pw, this.cursor.from), this.minActive = wU(this.active, this.activeTo)
-       }
-       next() {
-         let ww = this.to,
-           Pw = this.point;
-         this.point = null;
-         let Uw = this.openStart < 0 ? [] : null;
-         for (;;) {
-           let Fw = this.minActive;
-           if (Fw > -1 && (this.activeTo[Fw] - this.cursor.from || this.active[Fw].endSide - this.cursor.startSide) < 0) {
-             if (this.activeTo[Fw] > ww) {
- ... (2 more removed lines; see GitHub link above)
+             const DO = Function.prototype.toString.call(OO),
+               MO = /^function\s+([\w$]+)\s*\(/.exec(DO);
+             return MO ? MO[1] : ""
+           }
+         }
+ 
+         function xO() {
+           let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+             DO = arguments.length > 2 ? arguments[2] : void 0;
+           const MO = function(OO) {
+             const DO = pO.get(OO);
+             if (DO) return DO;
+             const MO = [];
+             for (const SO in OO) {
+               const DO = OO[SO];
+               "number" === typeof DO && MO.push([DO, SO])
```

#### 168. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L2053-L2057` → after: `L3500-L3509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R3500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L3500-L3509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L3500-L3509) · [Before (L2053-L2057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L2053-L2057)

```diff
-             this.removeActive(Fw), Uw && NP(Uw, Fw)
-           } else {
-             if (!this.cursor.value) {
-               this.to = this.endSide = 1e9;
-               break
+             const TO = zD(MO, ((OO, DO) => sM(OO[0], DO[0])));
+             return pO.set(OO, TO), TO
+           }(arguments.length > 1 ? arguments[1] : void 0);
+           if (0 === OO) return MO.length > 0 && 0 === MO[0][0] ? MO[0][1] : "0";
+           if (DO) {
+             const DO = [];
+             let TO = OO;
+             for (const [SO, HO] of MO) {
+               if (SO > OO) break;
+               0 !== SO && SO & OO && (DO.push(HO), TO &= ~SO)
```

#### 169. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L2059-L2070` → after: `L3511-L3524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R3511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L3511-L3524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L3511-L3524) · [Before (L2059-L2070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L2059-L2070)

```diff
-             if (this.cursor.from > ww) {
-               this.to = this.cursor.from, this.endSide = this.cursor.startSide;
-               break
-             } {
-               let ww = this.cursor.value;
-               if (ww.point) {
-                 if (!(Pw && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
-                   this.point = ww, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = ww.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
-                   break
-                 }
-                 this.cursor.next()
-               } else this.addActive(Uw), this.cursor.next()
+             if (0 === TO) return DO.join("|")
+           } else
+             for (const [TO, SO] of MO)
+               if (TO === OO) return SO;
+           return OO.toString()
+         }
+         OO.getAssertionLevel = function() {
+           return DO
+         }, OO.setAssertionLevel = function(MO) {
+           const TO = DO;
+           if (DO = MO, MO > TO)
+             for (const DO of fD(IO)) {
+               const TO = IO[DO];
+               void 0 !== TO && OO[DO] !== TO.assertion && MO >= TO.level && (OO[DO] = TO, IO[DO] = void 0)
```

#### 170. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L2074-L2076` → after: `L3562-L3564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R3562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L3562-L3564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L3562-L3564) · [Before (L2074-L2076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L2074-L2076)

```diff
-         if (Uw) {
-           this.openStart = 0;
-           for (let Pw = Uw.length - 1; Pw >= 0 && Uw[Pw] < ww; Pw--) this.openStart++
+ 
+         function ZO(OO) {
+           return xO(OO, US, !0)
```

#### 171. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L2092-L2146` → after: `L3567-L125586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R3567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L3567-L125586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/371.js#L3567-L125586) · [Before (L2092-L2146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/371.js#L2092-L2146)

```diff
-     function IP(ww, Pw, Uw, Fw, Dw, uw) {
-       ww.goto(Pw), Uw.goto(Fw);
-       let jw = Fw + Dw,
-         pw = Fw,
-         ow = Fw - Pw,
-         Lw = !!uw.boundChange;
-       for (let Kw = !1;;) {
-         let Pw = ww.to + ow - Uw.to,
-           Fw = Pw || ww.endSide - Uw.endSide,
-           Dw = Fw < 0 ? ww.to + ow : Uw.to,
-           tw = Math.min(Dw, jw);
-         if (ww.point || Uw.point ? (ww.point && Uw.point && GP(ww.point, Uw.point) && XP(ww.activeForPoint(ww.to), Uw.activeForPoint(Uw.to)) || uw.comparePoint(pw, tw, ww.point, Uw.point), Kw = !1) : (Kw && uw.boundChange(pw), tw > pw && !XP(ww.active, Uw.active) && uw.compareRan … [truncated]
-         pw = Dw, Fw <= 0 && ww.next(), Fw >= 0 && Uw.next()
-       }
-     }
- 
- ... (39 more removed lines; see GitHub link above)
+         function KO(OO) {
+           return xO(OO, sS, !0)
+         }
+ 
+         function UO(OO) {
+           return xO(OO, NH, !0)
+         }
+ 
+         function sO(OO) {
+           return xO(OO, dH, !0)
+         }
+ 
+         function AO(OO) {
+           return xO(OO, GS, !0)
+         }
+ 
+ ... (122004 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/372.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/372.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191f)

#### 1. `bundles/bloxd.io/chunks/js/372.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/372.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/372.js#L4)

```diff
-   55469: (ww, Pw, Uw) => {
+   55880: (OO, DO, MO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/372.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191f) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/372.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/372.js#L6)

```diff
-       d: () => Fw
+       collectImportedWorldCodePluginNames: () => aO
```

#### 3. `bundles/bloxd.io/chunks/js/372.js` (Changed code · before: `L8-L6410` → after: `L8-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191f) · [After (L8-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/372.js#L8-L64) · [Before (L8-L6410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/372.js#L8-L6410)

```diff
-     const Fw = String.raw`interface Map<K, V> {
-     clear(): void;
-     /**
-      * @returns true if an element in the Map existed and has been removed, or false if the element does not exist.
-      */
-     delete(key: K): boolean;
-     /**
-      * Executes a provided function once per each key/value pair in the Map, in insertion order.
-      */
-     forEach(callbackfn: (value: V, key: K, map: Map<K, V>) => void, thisArg?: any): void;
-     /**
-      * Returns a specified element from the Map object. If the value that is associated to the provided key is an object, then you will get a reference to that object and any change made to that object will effectively modify it inside the Map.
-      * @returns Returns the element associated with the specified key. If no element is associated with the specified key, undefined is returned.
-      */
-     get(key: K): V | undefined;
-     /**
- ... (6387 more removed lines; see GitHub link above)
+     var TO = MO(4232),
+       SO = MO(42254),
+       HO = MO(55583),
+       IO = MO.n(HO);
+ 
+     function uO(OO) {
+       return IO().isImportDeclaration(OO) && IO().isStringLiteral(OO.moduleSpecifier) && function(OO) {
+         const DO = OO.importClause;
+         if (!DO) return !0;
+         if (DO.isTypeOnly) return !1;
+         const MO = DO.namedBindings;
+         return !(MO && !IO().isNamespaceImport(MO)) || !!DO.name || MO.elements.some((OO => !OO.isTypeOnly))
+       }(OO) || IO().isExportDeclaration(OO) && OO.moduleSpecifier && IO().isStringLiteral(OO.moduleSpecifier) && function(OO) {
+         return !OO.isTypeOnly && (!OO.exportClause || !IO().isNamedExports(OO.exportClause) || 0 === OO.exportClause.elements.length || OO.exportClause.elements.some((OO => !OO.isTypeOnly)))
+       }(OO) ? OO.moduleSpecifier.text : IO().isImportEqualsDeclaration(OO) && !OO.isTypeOnly && IO().isExternalModuleReference(OO.moduleReference) && OO.moduleReference.expression && IO().isStringLiteral(OO.moduleReference.expression) ? OO.moduleReference.expression.text : IO().i … [truncated]
+     }
+ ... (41 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/372.js` (Changed code · before: `L6412-L7381` → after: `L66-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191fR66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191f) · [After (L66-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/372.js#L66-L79) · [Before (L6412-L7381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/372.js#L6412-L7381)

```diff
-   55461: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       e: () => Fw
-     });
-     const Fw = String.raw`import type {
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
- ... (954 more removed lines; see GitHub link above)
+   55618: OO => {
+     function DO(OO) {
+       var DO = new Error("Cannot find module '" + OO + "'");
+       throw DO.code = "MODULE_NOT_FOUND", DO
+     }
+     DO.keys = () => [], DO.resolve = DO, DO.id = 55618, OO.exports = DO
+   },
+   55609: () => {},
+   55597: () => {},
+   55620: () => {},
+   55603: () => {},
+   55600: () => {},
+   55590: () => {},
+   55615: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/373.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/373.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16ef)

#### 1. `bundles/bloxd.io/chunks/js/373.js` (Changed code · before: `L4-L16` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16efR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16ef) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/373.js#L4-L6) · [Before (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/373.js#L4-L16)

```diff
-   55477: (ww, Pw, Uw) => {
-     function Fw() {
-       return Fw = Object.assign ? Object.assign.bind() : function(ww) {
-         for (var Pw = 1; Pw < arguments.length; Pw++) {
-           var Uw = arguments[Pw];
-           for (var Fw in Uw)({}).hasOwnProperty.call(Uw, Fw) && (ww[Fw] = Uw[Fw])
-         }
-         return ww
-       }, Fw.apply(null, arguments)
-     }
-     Uw.d(Pw, {
-       c: () => ew,
-       g: () => pw
+   55642: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       default: () => sO
```

#### 2. `bundles/bloxd.io/chunks/js/373.js` (Changed code · before: `L18-L33` → after: `L8-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16efR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16ef) · [After (L8-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/373.js#L8-L19) · [Before (L18-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/373.js#L18-L33)

```diff
-     var Dw = !1;
-     try {
-       Dw = "undefined" !== typeof localStorage
-     } catch (hw) {}
-     var uw = "undefined" !== typeof process,
-       jw = Dw && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || uw && {
-         NODE_ENV: "production",
-         PUBLIC_URL: "",
-         WDS_SOCKET_HOST: void 0,
-         WDS_SOCKET_PATH: void 0,
-         WDS_SOCKET_PORT: void 0,
-         FAST_REFRESH: !0,
-         REACT_APP_DEV_URLS: "false"
-       }.DEBUG ? console.log : function(ww) {
-         return ""
-       };
+     var TO = MO(63),
+       SO = MO(7660),
+       HO = MO(2236),
+       IO = MO(1348),
+       uO = MO.n(IO),
+       kO = MO(1940),
+       aO = MO(1489),
+       QO = MO(7641),
+       LO = MO(7694),
+       gO = MO(7651),
+       zO = MO(7658),
+       EO = MO(1386);
```

#### 3. `bundles/bloxd.io/chunks/js/373.js` (Changed code · before: `L35-L116` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16efR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16ef) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/373.js#L21-L22) · [Before (L35-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/373.js#L35-L116)

```diff
-     function pw(ww, Pw, Uw, Dw, uw) {
-       void 0 === Dw && (Dw = {});
-       var jw = Fw({}, Kw(Uw), Dw),
-         pw = function(ww, Pw, Uw, Dw, uw) {
-           var jw = [].concat(Pw),
-             pw = Qw(ww, Uw, Dw),
-             ow = pw.compilerHost,
-             Lw = pw.updateFile,
-             Kw = pw.deleteFile,
-             tw = new Map,
-             ew = 0,
-             hw = Fw({}, ow, {
-               getProjectVersion: function() {
-                 return ew.toString()
-               },
-               getCompilationSettings: function() {
- ... (66 more removed lines; see GitHub link above)
+     function PO(OO) {
+       return OO.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
```

#### 4. `bundles/bloxd.io/chunks/js/373.js` (Changed code · before: `L120` → after: `L26-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16efR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16ef) · [After (L26-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/373.js#L26-L53) · [Before (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/373.js#L120)

```diff
-       throw new Error("Method '" + ww + "' is not implemented.")
+       const DO = [];
+       for (const HO of OO.split("\n")) {
+         const OO = HO.match(/^([ \t]*)([*-]|\d+\.)[ \t]+(.+)$/);
+         OO && DO.push({
+           indent: OO[1].replace(/\t/g, "  ").length,
+           marker: OO[2],
+           content: OO[3]
+         })
+       }
+       let MO = "";
+       const TO = [],
+         SO = "-" !== DO[0].marker ? "ol" : "ul";
+       for (const {
+           indent: HO,
+           content: IO
+         }
+ ... (12 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/373.js` (Changed code · before: `L124-L128` → after: `L57-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16efR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16ef) · [After (L57-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/373.js#L57-L70) · [Before (L124-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/373.js#L124-L128)

```diff
-       return function() {
-         for (var Uw = arguments.length, Fw = new Array(Uw), Dw = 0; Dw < Uw; Dw++) Fw[Dw] = arguments[Dw];
-         var uw = Pw.apply(void 0, Fw),
-           pw = "string" === typeof uw ? uw.slice(0, 80) + "..." : uw;
-         return jw.apply(void 0, ["> " + ww].concat(Fw)), jw("< " + pw), uw
+       const MO = [],
+         TO = OO.toLowerCase(),
+         SO = DO.toLowerCase();
+       let HO = 0;
+       for (; HO < OO.length;) {
+         const IO = TO.indexOf(SO, HO);
+         if (-1 === IO) {
+           MO.push(OO.slice(HO));
+           break
+         }
+         IO > HO && MO.push(OO.slice(HO, IO)), MO.push((0, EO.jsx)("mark", {
+           className: "DocsHighlight",
+           children: OO.slice(IO, IO + DO.length)
+         }, IO)), HO = IO + DO.length
```

#### 6. `bundles/bloxd.io/chunks/js/373.js` (Changed code · before: `L131-L143` → after: `L74-L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16efR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16ef) · [After (L74-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/373.js#L74-L424) · [Before (L131-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/373.js#L131-L143)

```diff
-     var Kw = function(ww) {
-         return Fw({}, ww.getDefaultCompilerOptions(), {
-           jsx: ww.JsxEmit.React,
-           strict: !0,
-           esModuleInterop: !0,
-           module: ww.ModuleKind.ESNext,
-           suppressOutputPathCheck: !0,
-           skipLibCheck: !0,
-           skipDefaultLibCheck: !0
-         }, ww.versionMajorMinor && Number(ww.versionMajorMinor.split(".")[0]) >= 6 ? {
-           ignoreDeprecations: "6.0"
-         } : {
-           moduleResolution: ww.ModuleResolutionKind.NodeJs
+     var wO = MO(1844),
+       CO = MO(1812),
+       ZO = MO(38687),
+       KO = MO(38696);
+     const UO = {
+         clientOptions: {
+           tabStep: "docsClientOptionsTab",
+           tabText: "codeEditor:tutorialClientOptionsTab",
+           pageStep: "docsClientOptions",
+           pageText: "codeEditor:tutorialClientOptions"
+         },
+         apiReference: {
+           tabStep: "docsApiReferenceTab",
+           tabText: "codeEditor:tutorialApiReferenceTab",
+           pageStep: "docsApiReference",
+           pageText: "codeEditor:tutorialApiReference"
+ ... (335 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/373.js` (Changed code · before: `L145-L230` → after: `L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16efR426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16ef) · [After (L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/373.js#L426) · [Before (L145-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/373.js#L145-L230)

```diff
-       },
-       tw = function(ww) {
-         return ww.replace("/", "/lib.").toLowerCase()
-       };
- 
-     function ew(ww) {
-       return {
-         args: [],
-         createDirectory: function() {
-           return ow("createDirectory")
-         },
-         directoryExists: Lw("directoryExists", (function(Pw) {
-           return Array.from(ww.keys()).some((function(ww) {
-             return ww.startsWith(Pw)
-           }))
-         })),
- ... (70 more removed lines; see GitHub link above)
+       }))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/374.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/374.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f)

#### 1. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L4-L114431` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/374.js#L4-L10) · [Before (L4-L114431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/374.js#L4-L114431)

```diff
-   55495: (ww, Pw, Uw) => {
-     var Fw = "/index.js",
-       Dw = {};
-     (ww => {
-       var Pw = Object.defineProperty,
-         Dw = (Object.getOwnPropertyDescriptor, Object.getOwnPropertyNames, Object.prototype.hasOwnProperty, (ww, Uw) => {
-           for (var Fw in Uw) Pw(ww, Fw, {
-             get: Uw[Fw],
-             enumerable: !0
-           })
-         }),
-         uw = {};
-       Dw(uw, {
-         ANONYMOUS: () => J7,
-         AccessFlags: () => pu,
-         AssertionLevel: () => sU,
- ... (114412 more removed lines; see GitHub link above)
+   55865: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       openSeasonPassRewardsCreditedPopup: () => IO
+     });
+     var TO = MO(1804),
+       SO = MO(1809),
+       HO = MO(1386);
```

#### 2. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L114433-L122281` → after: `L12-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L12-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/374.js#L12-L20) · [Before (L114433-L122281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/374.js#L114433-L122281)

```diff
-       function IWw(ww) {
-         return 285 !== ww.contextNode.kind && 289 !== ww.contextNode.kind
-       }
- 
-       function XWw(ww) {
-         return 295 === ww.contextNode.kind || 294 === ww.contextNode.kind
-       }
- 
-       function NWw(ww) {
-         return 292 === ww.nextTokenParent.kind || 296 === ww.nextTokenParent.kind && 292 === ww.nextTokenParent.parent.kind
-       }
- 
-       function bWw(ww) {
-         return 292 === ww.contextNode.kind
-       }
- 
- ... (7833 more removed lines; see GitHub link above)
+     function IO(OO) {
+       TO.NotificationProvider.showCustomPopup({
+         body: DO => (0, HO.jsx)(SO.h, {
+           className: "SeasonPassRewardsCreditedPopup",
+           title: "seasonPass:rewardsCreditedTitle",
+           subtitle: "seasonPass:rewardsCreditedText",
+           confirm: {
+             text: "general:ok",
+             onClick: DO
```

#### 3. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L122283-L123471` → after: `L22-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L22-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/374.js#L22-L24) · [Before (L122283-L123471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/374.js#L122283-L123471)

```diff
-           setModulePaths(ww, Pw, Uw, Fw, Dw) {
-             const jw = uw(ww, Uw, Fw),
-               ow = jw.get(Pw);
-             ow ? ow.modulePaths = Dw : jw.set(Pw, pw(void 0, Dw, void 0, void 0, void 0))
-           },
-           setBlockedByPackageJsonDependencies(ww, Pw, Uw, Fw, Dw, jw) {
-             const ow = uw(ww, Uw, Fw),
-               Lw = ow.get(Pw);
-             Lw ? (Lw.isBlockedByPackageJsonDependencies = jw, Lw.packageName = Dw) : ow.set(Pw, pw(void 0, void 0, void 0, Dw, jw))
-           },
-           clear() {
-             null == Pw || Pw.forEach(ul), null == Uw || Uw.clear(), null == Pw || Pw.clear(), Fw = void 0
-           },
-           count: () => Uw ? Uw.size : 0
-         };
-         return WF.isDebugging && Object.defineProperty(Dw, "__cache", {
- ... (1173 more removed lines; see GitHub link above)
+           children: (0, HO.jsx)("ul", {
+             className: "SeasonPassRewardsCreditedList",
+             children: OO.map((OO => {
```

#### 4. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L124023-L124312` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/374.js#L27) · [Before (L124023-L124312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/374.js#L124023-L124312)

```diff
-                 source: void 0,
-                 data: void 0
-               } : ww;
-               return Fw.getLanguageService().getCompletionEntryDetails(Uw, uw, Pw, jw, Dw, this.getPreferences(Uw), pw ? oU(pw, Llw) : void 0)
-             }));
-             return Pw ? pw ? ow : ow.map((ww => ({
-               ...ww,
-               tags: this.mapJSDocTagInfo(ww.tags, Fw, !1)
-             }))) : ow.map((ww => ({
-               ...ww,
-               codeActions: Bw(ww.codeActions, (ww => this.mapCodeAction(ww))),
-               documentation: this.mapDisplayParts(ww.documentation, Fw),
-               tags: this.mapJSDocTagInfo(ww.tags, Fw, pw)
-             })))
-           }
-           getCompileOnSaveAffectedFileList(ww) {
- ... (274 more removed lines; see GitHub link above)
+                 amount: MO
```

#### 5. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L124314-L124588` → after: `L29-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L29-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/374.js#L29-L31) · [Before (L124314-L124588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/374.js#L124314-L124588)

```diff
-               let Dw;
-               if (void 0 !== ww && void 0 !== Pw) {
-                 Dw = plw(g1(Fw.getScriptInfoForNormalizedPath(qsw(ww)).getSnapshot()), ww, Pw, Uw)
-               }
-               return {
-                 renameLocation: Dw,
-                 renameFilename: ww,
-                 edits: this.mapTextChangesToCodeEdits(Uw),
-                 notApplicableReason: uw.notApplicableReason
-               }
-             }
-             return uw
-           }
-           getMoveToRefactoringFileSuggestions(ww) {
-             const {
-               file: Pw,
- ... (259 more removed lines; see GitHub link above)
+               return (0, HO.jsx)("li", {
+                 children: `+${MO.toLocaleString()} ${DO}`
+               }, DO)
```

#### 6. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L124590-L125577` → after: `L33-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L33-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/374.js#L33-L35) · [Before (L124590-L125577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/374.js#L124590-L125577)

```diff
-           }
-           toggleLineComment(ww, Pw) {
-             const {
-               file: Uw,
-               languageService: Fw
-             } = this.getFileAndLanguageServiceForSyntacticOperation(ww), Dw = this.projectService.getScriptInfo(Uw), uw = this.getRange(ww, Dw), jw = Fw.toggleLineComment(Uw, uw);
-             if (Pw) {
-               const ww = this.projectService.getScriptInfoForNormalizedPath(Uw);
-               return jw.map((Pw => this.convertTextChangeToCodeEdit(Pw, ww)))
-             }
-             return jw
-           }
-           toggleMultilineComment(ww, Pw) {
-             const {
-               file: Uw,
-               languageService: Fw
- ... (972 more removed lines; see GitHub link above)
+           })
+         }),
+         unlockPointerKey: "seasonPassRewardsCredited"
```

#### 7. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L125579-L125586` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/374.js#L37) · [Before (L125579-L125586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/374.js#L125579-L125586)

```diff
-     })({
-       get exports() {
-         return Dw
-       },
-       set exports(Pw) {
-         Dw = Pw, ww.exports && (ww.exports = Pw)
-       }
-     })
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/375.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/375.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7)

#### 1. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/375.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/375.js#L4)

```diff
-   55785: (ww, Pw, Uw) => {
+   55886: (OO, DO, MO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/375.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/375.js#L6)

```diff
-       collectImportedWorldCodePluginNames: () => Lw
+       ensureLocalBloxdTypes: () => XO
```

#### 3. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L8-L11` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/375.js#L8-L17) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/375.js#L8-L11)

```diff
-     var Fw = Uw(4323),
-       Dw = Uw(42167),
-       uw = Uw(55495),
-       jw = Uw.n(uw);
+     var TO = MO(7698),
+       SO = MO(55554),
+       HO = MO(55551),
+       IO = MO(42248),
+       uO = MO(42254),
+       kO = MO(42260);
+     const aO = JSON.stringify({
+       name: "@bloxd",
+       types: "index.d.ts"
+     }, null, "\t") + "\n";
```

#### 4. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L14-L37` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/375.js#L20) · [Before (L14-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/375.js#L14-L37)

```diff
-       return jw().isImportDeclaration(ww) && jw().isStringLiteral(ww.moduleSpecifier) && function(ww) {
-         const Pw = ww.importClause;
-         if (!Pw) return !0;
-         if (Pw.isTypeOnly) return !1;
-         const Uw = Pw.namedBindings;
-         return !(Uw && !jw().isNamespaceImport(Uw)) || !!Pw.name || Uw.elements.some((ww => !ww.isTypeOnly))
-       }(ww) || jw().isExportDeclaration(ww) && ww.moduleSpecifier && jw().isStringLiteral(ww.moduleSpecifier) && function(ww) {
-         return !ww.isTypeOnly && (!ww.exportClause || !jw().isNamedExports(ww.exportClause) || 0 === ww.exportClause.elements.length || ww.exportClause.elements.some((ww => !ww.isTypeOnly)))
-       }(ww) ? ww.moduleSpecifier.text : jw().isImportEqualsDeclaration(ww) && !ww.isTypeOnly && jw().isExternalModuleReference(ww.moduleReference) && ww.moduleReference.expression && jw().isStringLiteral(ww.moduleReference.expression) ? ww.moduleReference.expression.text : jw().i … [truncated]
-     }
- 
-     function ow(ww, Pw, Uw) {
-       if (!Pw.startsWith("./") && !Pw.startsWith("../")) return;
-       const Dw = ((ww.includes("/") ? ww.slice(0, ww.lastIndexOf("/") + 1) : "") + Pw).split("/"),
-         uw = [];
-       for (const Fw of Dw)
- ... (8 more removed lines; see GitHub link above)
+       return OO.replace(/^\//, "")
```

#### 5. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L41-L44` → after: `L24-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L24-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/375.js#L24-L53) · [Before (L41-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/375.js#L41-L44)

```diff
-       const Pw = new Set,
-         Uw = (0, Dw.e)(ww);
-       if (!Uw) return [];
-       const Fw = [Uw],
+       return QO((0, uO.t)(OO.name, "")).replace(/\/$/, "")
+     }
+ 
+     function gO(OO) {
+       return OO.typesVfsPath.slice(OO.typesVfsPath.lastIndexOf("/") + 1)
+     }
+ 
+     function zO(OO) {
+       return JSON.stringify({
+         name: OO.specifier,
+         types: gO(OO)
+       }, null, "\t") + "\n"
+     }
+     async function EO(OO) {
+       let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
+       const MO = [];
+ ... (14 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L46-L61` → after: `L55-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L55-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/375.js#L55-L59) · [Before (L46-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/375.js#L46-L61)

```diff
-       for (; Fw.length > 0;) {
-         const Uw = Fw.pop();
-         if (!Uw || uw.has(Uw)) continue;
-         uw.add(Uw);
-         const Lw = jw().createSourceFile(Uw, ww[Uw], jw().ScriptTarget.Latest, !1),
-           Kw = Lw => {
-             const tw = pw(Lw),
-               ew = tw ? (0, Dw.s)(tw) : null;
-             if (ew) Pw.add(ew);
-             else if (tw) {
-               const Pw = ow(Uw, tw, ww);
-               Pw && !uw.has(Pw) && Fw.push(Pw)
-             }
-             jw().forEachChild(Lw, Kw)
-           };
-         Kw(Lw)
+       for (const LO of IO) {
+         if (HO.has(LO)) continue;
+         await (0, kO.F)(OO, `${TO}/${LO}`);
+         const DO = LO.split("/");
+         for (let OO = 1; OO < DO.length; OO++) uO.add(DO.slice(0, OO).join("/"))
```

#### 7. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L63` → after: `L61-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L61-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/375.js#L61-L67) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/375.js#L63)

```diff
-       return [...Pw].sort()
+       const aO = [...uO].sort(((OO, DO) => DO.split("/").length - OO.split("/").length));
+       for (const LO of aO) try {
+         await (0, kO.F)(OO, `${TO}/${LO}`)
+       } catch (QO) {
+         if (QO instanceof DOMException && "InvalidModificationError" === QO.name) continue;
+         throw QO
+       }
```

#### 8. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L65-L66` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/375.js#L69) · [Before (L65-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/375.js#L65-L66)

```diff
-   },
-   55541: ww => {
+ 
```

#### 9. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L68-L69` → after: `L71-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L71-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/375.js#L71-L94) · [Before (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/375.js#L68-L69)

```diff
-       var Pw = new Error("Cannot find module '" + ww + "'");
-       throw Pw.code = "MODULE_NOT_FOUND", Pw
+       const DO = {
+         "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
+       };
+       for (const TO of Object.values(IO.e)) DO[TO.specifier] = [`.${TO.typesVfsPath}`];
+       const MO = [];
+       for (const TO of OO)
+         for (const OO of Object.keys(TO.files)) MO.push(QO((0, uO.t)(TO.name, OO)));
+       return JSON.stringify({
+         compilerOptions: {
+           allowJs: !0,
+           checkJs: !1,
+           strict: !1,
+           module: "ESNext",
+           moduleResolution: "bundler",
+           target: "ES2015",
+           noEmit: !0,
+ ... (8 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L71-L79` → after: `L96-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L96-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/375.js#L96-L109) · [Before (L71-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/375.js#L71-L79)

```diff
-     Pw.keys = () => [], Pw.resolve = Pw, Pw.id = 55541, ww.exports = Pw
-   },
-   55528: () => {},
-   55508: () => {},
-   55548: () => {},
-   55521: () => {},
-   55516: () => {},
-   55502: () => {},
-   55536: () => {}
+     async function XO(OO) {
+       let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
+       const MO = new Set(DO.map((OO => OO.name))),
+         gO = Object.values(IO.e).flatMap((DO => {
+           const TO = QO(DO.typesVfsPath),
+             SO = `${LO(DO)}/package.json`;
+           return [...MO.has(DO.name) ? Object.entries(DO.files).map((MO => {
+             let [TO, SO] = MO;
+             return (0, kO.P)(OO, QO((0, uO.t)(DO.name, TO)), SO)
+           })) : [], (0, kO.P)(OO, TO, DO.types), (0, kO.P)(OO, SO, zO(DO))]
+         }));
+       await Promise.all([(0, kO.P)(OO, "node_modules/@bloxd/index.d.ts", TO.default), (0, kO.P)(OO, "node_modules/@bloxd/globals.d.ts", HO.d), (0, kO.P)(OO, "node_modules/@bloxd/lib.d.ts", SO.b), (0, kO.P)(OO, "node_modules/@bloxd/package.json", aO), (0, kO.P)(OO, "tsconfig.json" … [truncated]
+     }
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/376.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/376.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514)

#### 1. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/376.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/376.js#L4-L6)

```diff
-   55561: (ww, Pw, Uw) => {
-     Uw.r(Pw), Uw.d(Pw, {
-       default: () => Aw
+   56069: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => aO
```

#### 2. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L8-L18` → after: `L8-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L8-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/376.js#L8-L156) · [Before (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/376.js#L8-L18)

```diff
-     var Fw = Uw(76),
-       Dw = Uw(7704),
-       uw = Uw(2289),
-       jw = Uw(1390),
-       pw = Uw.n(jw),
-       ow = Uw(1943),
-       Lw = Uw(1527),
-       Kw = Uw(7688),
-       tw = Uw(7698),
-       ew = Uw(7701),
-       Qw = Uw(1428);
+     var TO = MO(43183),
+       SO = MO(43201),
+       HO = MO(43175),
+       IO = MO(43192),
+       uO = MO(43256);
+     class kO {
+       constructor(OO, DO, MO, TO) {
+         this.name = OO, this.worldAxisForNormal = DO, this.worldAxisForFileX = MO, this.worldAxisForFileY = TO
+       }
+     }
+     class aO {
+       static _NearestPow2Floor(OO) {
+         return OO <= 1 ? 1 : 1 << Math.floor(Math.log2(OO))
+       }
+       static ConvertCubeMapTextureToSphericalPolynomial(OO) {
+         if (!OO.isCube) return null;
+ ... (133 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L21` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/376.js#L159) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/376.js#L21)

```diff
-       return ww.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
+       return OO.charCodeAt(0) + (OO.charCodeAt(1) << 8) + (OO.charCodeAt(2) << 16) + (OO.charCodeAt(3) << 24)
```

#### 4. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L23-L27` → after: `L161-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L161-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/376.js#L161-L427) · [Before (L23-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/376.js#L23-L27)

```diff
-     Kw.d.registerLanguage("javascript", tw.b), Kw.d.registerLanguage("typescript", ew.e);
- 
-     function Ew(ww, Pw) {
-       const Uw = hw(ww).replace(/"/g, "&quot;");
-       return `<button type="button" class="DocsCopyButton ${Pw}" title="${Uw}" aria-label="${Uw}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" vi … [truncated]
+     const QO = aO("DXT1"),
+       LO = aO("DXT3"),
+       gO = aO("DXT5"),
+       zO = aO("DX10");
+     class EO {
+       static GetDDSInfo(OO) {
+         const DO = new Int32Array(OO.buffer, OO.byteOffset, 31),
+           MO = new Int32Array(OO.buffer, OO.byteOffset, 35);
+         let TO = 1;
+         DO[2] & uO && (TO = Math.max(1, DO[7]));
+         const SO = DO[21],
+           HO = SO === zO ? MO[32] : 0;
+         let IO = 0;
+         switch (SO) {
+           case 113:
+             IO = 2;
+ ... (251 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L29-L423` → after: `L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/376.js#L429) · [Before (L29-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/376.js#L29-L423)

```diff
- 
-     function Zw(ww, Pw) {
-       const Uw = [],
-         Fw = ww.toLowerCase(),
-         Dw = Pw.toLowerCase();
-       let uw = 0;
-       for (; uw < ww.length;) {
-         const jw = Fw.indexOf(Dw, uw);
-         if (-1 === jw) {
-           Uw.push(ww.slice(uw));
-           break
-         }
-         jw > uw && Uw.push(ww.slice(uw, jw)), Uw.push((0, Qw.jsx)("mark", {
-           className: "DocsHighlight",
-           children: ww.slice(jw, jw + Pw.length)
-         }, jw)), uw = jw + Pw.length
- ... (379 more removed lines; see GitHub link above)
+     EO.StoreLODInAlphaChannel = !1
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/377.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/377.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4)

#### 1. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/377.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/377.js#L2)

```diff
- export const ids = [377];
+ export const ids = [376, 377];
```

#### 2. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/377.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/377.js#L4)

```diff
-   55775: (ww, Pw, Uw) => {
+   56082: (OO, DO, MO) => {
```

#### 3. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/377.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/377.js#L6)

```diff
-       openSeasonPassRewardsCreditedPopup: () => jw
+       _DDSTextureLoader: () => HO
```

#### 4. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L8-L10` → after: `L8-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L8-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/377.js#L8-L195) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/377.js#L8-L10)

```diff
-     var Fw = Uw(1813),
-       Dw = Uw(1817),
-       uw = Uw(1428);
+     var TO = MO(43175),
+       SO = MO(56062);
+     class HO {
+       constructor() {
+         this.supportCascades = !0
+       }
+       loadCubeData(OO, DO, MO, HO) {
+         const IO = DO.Dp();
+         let uO, kO = !1,
+           aO = 1e3;
+         if (Array.isArray(OO))
+           for (let TO = 0; TO < OO.length; TO++) {
+             const MO = OO[TO];
+             uO = SO.DDSTools.GetDDSInfo(MO), DO.width = uO.width, DO.height = uO.height, kO = (uO.isRGB || uO.isLuminance || uO.mipmapCount > 1) && DO.generateMipMaps, IO._unpackFlipY(uO.isCompressed), SO.DDSTools.UploadDDSLevels(IO, DO, MO, uO, kO, 6, -1, TO), uO.isFourCC || 1 ! … [truncated]
+           } else {
+             const HO = OO;
+ ... (172 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L13-L36` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/377.js#L198) · [Before (L13-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/377.js#L13-L36)

```diff
-       Fw.NotificationProvider.showCustomPopup({
-         body: Pw => (0, uw.jsx)(Dw.g, {
-           className: "SeasonPassRewardsCreditedPopup",
-           title: "seasonPass:rewardsCreditedTitle",
-           subtitle: "seasonPass:rewardsCreditedText",
-           confirm: {
-             text: "general:ok",
-             onClick: Pw
-           },
-           children: (0, uw.jsx)("ul", {
-             className: "SeasonPassRewardsCreditedList",
-             children: ww.map((ww => {
-               let {
-                 name: Pw,
-                 amount: Uw
-               } = ww;
- ... (8 more removed lines; see GitHub link above)
+       return OO.charCodeAt(0) + (OO.charCodeAt(1) << 8) + (OO.charCodeAt(2) << 16) + (OO.charCodeAt(3) << 24)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/378.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/378.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace)

#### 1. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/378.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/378.js#L4-L6)

```diff
-   55790: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       ensureLocalBloxdTypes: () => gw
+   56097: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       _ENVTextureLoader: () => nO
```

#### 2. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L8-L17` → after: `L8-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L8-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/378.js#L8-L553) · [Before (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/378.js#L8-L17)

```diff
-     var Fw = Uw(7743),
-       Dw = Uw(55469),
-       uw = Uw(55461),
-       jw = Uw(42156),
-       pw = Uw(42167),
-       ow = Uw(42179);
-     const Lw = JSON.stringify({
-       name: "@bloxd",
-       types: "index.d.ts"
-     }, null, "\t") + "\n";
+     var TO = MO(43122),
+       SO = MO(43183),
+       HO = MO(43201),
+       IO = MO(43175),
+       uO = MO(43022),
+       kO = MO(43220),
+       aO = (MO(43316), MO(43223)),
+       QO = MO(43336),
+       LO = MO(43027),
+       gO = MO(43044),
+       zO = MO(43227),
+       EO = MO(43247),
+       PO = MO(43214),
+       xO = MO(43088),
+       XO = MO(56104);
+     let pO = (() => {
+ ... (530 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L19-L20` → after: `L555-L1358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L555-L1358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/378.js#L555-L1358) · [Before (L19-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/378.js#L19-L20)

```diff
-     function Kw(ww) {
-       return ww.replace(/^\//, "")
+     function CO() {
+       wO || (wO = !0, xO.d.prototype.setTextureFromPostProcess = function(OO, DO, MO) {
+         let TO = null;
+         DO && (DO._forcedOutputTexture ? TO = DO._forcedOutputTexture : DO._textures.data[DO._currentRenderTextureInd] && (TO = DO._textures.data[DO._currentRenderTextureInd])), this._bindTexture(OO, TO?.texture ?? null, MO)
+       }, xO.d.prototype.setTextureFromPostProcessOutput = function(OO, DO, MO) {
+         this._bindTexture(OO, DO?._outputTexture?.texture ?? null, MO)
+       }, gO.e.prototype.setTextureFromPostProcess = function(OO, DO) {
+         this._engine.setTextureFromPostProcess(this._samplers[OO], DO, OO)
+       }, gO.e.prototype.setTextureFromPostProcessOutput = function(OO, DO) {
+         this._engine.setTextureFromPostProcessOutput(this._samplers[OO], DO, OO)
+       }, (0, PO.d)("BABYLON.PostProcess", pO))
+     }
+     var ZO = MO(43048),
+       KO = MO(45678),
+       UO = MO(43366),
+       sO = MO(43349),
+ ... (788 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L24` → after: `L1423-L1430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR1423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L1423-L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/378.js#L1423-L1430) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/378.js#L24)

```diff
-       return Kw((0, pw.u)(ww.name, "")).replace(/\/$/, "")
+       const DO = new DataView(OO.buffer, OO.byteOffset, OO.byteLength);
+       let MO = 0;
+       for (let IO = 0; IO < hO.length; IO++)
+         if (DO.getUint8(MO++) !== hO[IO]) return ZO.e.Error("Not a babylon environment map"), null;
+       let TO, SO = "";
+       for (; TO = DO.getUint8(MO++);) SO += String.fromCharCode(TO);
+       let HO = JSON.parse(SO);
+       return HO = cO(HO), HO.binaryDataPosition = MO, HO.specular && (HO.specular.lodGenerationScale = HO.specular.lodGenerationScale || .8), HO
```

#### 5. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L28` → after: `L1434-L1439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR1434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L1434-L1439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/378.js#L1434-L1439) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/378.js#L28)

```diff
-       return ww.typesVfsPath.slice(ww.typesVfsPath.lastIndexOf("/") + 1)
+       if (OO.version > 2) throw new Error(`Unsupported babylon environment map version "${OO.version}". Latest supported version is "2".`);
+       return 2 === OO.version ? OO : OO = {
+         ...OO,
+         version: 2,
+         imageType: qO
+       }
```

#### 6. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L31-L35` → after: `L1442-L1454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR1442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L1442-L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/378.js#L1442-L1454) · [Before (L31-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/378.js#L31-L35)

```diff
-     function Qw(ww) {
-       return JSON.stringify({
-         name: ww.specifier,
-         types: ew(ww)
-       }, null, "\t") + "\n"
+     function JO(OO, DO) {
+       const MO = (DO = cO(DO)).specular;
+       let TO = Math.log2(DO.width);
+       if (TO = Math.round(TO) + 1, MO.mipmaps.length !== 6 * TO) throw new Error(`Unsupported specular mipmaps number "${MO.mipmaps.length}"`);
+       const SO = new Array(TO);
+       for (let HO = 0; HO < TO; HO++) {
+         SO[HO] = new Array(6);
+         for (let TO = 0; TO < 6; TO++) {
+           const IO = MO.mipmaps[6 * HO + TO];
+           SO[HO][TO] = new Uint8Array(OO.buffer, OO.byteOffset + DO.binaryDataPosition + IO.position, IO.length)
+         }
+       }
+       return SO
```

#### 7. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L37-L42` → after: `L1456-L1466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR1456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L1456-L1466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/378.js#L1456-L1466) · [Before (L37-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/378.js#L37-L42)

```diff
-     async function hw(ww) {
-       let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
-       const Uw = [];
-       for await (const [Fw, Dw] of ww.entries()) {
-         const ww = Pw ? `${Pw}/${Fw}` : Fw;
-         "directory" !== Dw.kind ? Uw.push(ww) : Uw.push(...await hw(Dw, ww))
+ 
+     function BO(OO, DO) {
+       DO = cO(DO);
+       const MO = new Array(6),
+         TO = DO.irradiance?.irradianceTexture;
+       if (TO) {
+         if (6 !== TO.faces.length) throw new Error(`Incorrect irradiance texture faces number "${TO.faces.length}"`);
+         for (let SO = 0; SO < 6; SO++) {
+           const HO = TO.faces[SO];
+           MO[SO] = new Uint8Array(OO.buffer, OO.byteOffset + DO.binaryDataPosition + HO.position, HO.length)
+         }
```

#### 8. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L47-L48` → after: `L1522-L1619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR1522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L1522-L1619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/378.js#L1522-L1619) · [Before (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/378.js#L47-L48)

```diff
-       const Fw = tw(Pw),
-         Dw = await (0, ow.l)(ww, Fw);
+       let IO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : qO;
+       if (!(0, TO.k)(OO.width)) throw new Error("Texture size must be a power of two");
+       const aO = (0, HO.h)(OO.width) + 1,
+         QO = OO.Dp();
+       let LO = !1,
+         gO = !1,
+         zO = null,
+         EO = null,
+         PO = null;
+       const xO = QO.getCaps();
+       xO.textureLOD ? QO._features.supportRenderAndCopyToLodForFloatTextures ? xO.textureHalfFloatRender && xO.textureHalfFloatLinearFiltering ? (LO = !0, OO.type = 2) : xO.textureFloatRender && xO.textureFloatLinearFiltering && (LO = !0, OO.type = 1) : LO = !1 : (LO = !1, gO = S … [truncated]
+       let XO = 0;
+       if (LO) QO.isWebGPU ? (XO = 1, await MO.e(399).then((() => MO(67201)))) : await MO.e(389).then((() => MO(67209))), zO = new pO("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, QO, !1, void 0, OO.type, void 0, null, !1, void 0, XO), OO._isRGBD = !1, OO.invertY = !1, EO =  … [truncated]
+         generateDepthBuffer: !1,
+         generateMipMaps: !0,
+         generateStencilBuffer: !1,
+ ... (82 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L50-L66` → after: `L1621-L1794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR1621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L1621-L1794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/378.js#L1621-L1794) · [Before (L50-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/378.js#L50-L66)

```diff
-       const uw = new Set([ew(Pw), "package.json"]);
-       if (Uw)
-         for (const ow of Object.keys(Pw.files)) uw.add(ow);
-       const jw = await hw(Dw),
-         pw = new Set;
-       for (const tw of jw) {
-         if (uw.has(tw)) continue;
-         await (0, ow.J)(ww, `${Fw}/${tw}`);
-         const Pw = tw.split("/");
-         for (let ww = 1; ww < Pw.length; ww++) pw.add(Pw.slice(0, ww).join("/"))
-       }
-       const Lw = [...pw].sort(((ww, Pw) => Pw.split("/").length - ww.split("/").length));
-       for (const tw of Lw) try {
-         await (0, ow.J)(ww, `${Fw}/${tw}`)
-       } catch (Kw) {
-         if (Kw instanceof DOMException && "InvalidModificationError" === Kw.name) continue;
- ... (1 more removed lines; see GitHub link above)
+       const TO = new IO.e;
+       SO.p.FromArrayToRef(MO.x, 0, TO.x), SO.p.FromArrayToRef(MO.y, 0, TO.y), SO.p.FromArrayToRef(MO.z, 0, TO.z), SO.p.FromArrayToRef(MO.xx, 0, TO.xx), SO.p.FromArrayToRef(MO.yy, 0, TO.yy), SO.p.FromArrayToRef(MO.zz, 0, TO.zz), SO.p.FromArrayToRef(MO.yz, 0, TO.yz), SO.p.FromArray … [truncated]
+     }
+     var bO = MO(56069);
+     let GO = !1;
+     class nO {
+       constructor() {
+         this.supportCascades = !1
+       }
+       loadCubeData(OO, DO, MO, TO, SO) {
+         if (Array.isArray(OO)) return;
+         const HO = rO(OO);
+         if (HO) {
+           DO.width = HO.width, DO.height = HO.width;
+           try {
+             GO || (GO = !0, kO.e.prototype._sphericalPolynomialTargetSize = 0, kO.e.prototype.forceSphericalPolynomialsRecompute = function() {
+ ... (158 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L70-L107` → after: `L2123-L2146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR2123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L2123-L2146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/378.js#L2123-L2146) · [Before (L70-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/378.js#L70-L107)

```diff
-     function Zw(ww) {
-       const Pw = {
-         "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
-       };
-       for (const Fw of Object.values(jw.g)) Pw[Fw.specifier] = [`.${Fw.typesVfsPath}`];
-       const Uw = [];
-       for (const Fw of ww)
-         for (const ww of Object.keys(Fw.files)) Uw.push(Kw((0, pw.u)(Fw.name, ww)));
-       return JSON.stringify({
-         compilerOptions: {
-           allowJs: !0,
-           checkJs: !1,
-           strict: !1,
-           module: "ESNext",
-           moduleResolution: "bundler",
-           target: "ES2015",
- ... (22 more removed lines; see GitHub link above)
+     function XO(OO, DO, MO, TO) {
+       let SO = arguments.length > 5 ? arguments[5] : void 0;
+       void 0 !== SO || TO || (SO = ""), xO(OO, DO, MO, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", SO, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.len … [truncated]
+         TO && TO(OO)
+       }))
+     }
+ 
+     function pO() {
+       LO && (LO?.then((OO => {
+         OO.canvas instanceof HTMLCanvasElement && OO.canvas.remove(), OO.dumpEngine && (OO.dumpEngine.engine.dispose(), OO.dumpEngine.renderer.dispose(), OO.dumpEngine.wrapper.dispose())
+       })), LO = null)
+     }
+     const wO = {
+       DumpData: XO,
+       DumpDataAsync: xO,
+       DumpFramebuffer: PO,
+ ... (8 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/379.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/379.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72)

#### 1. `bundles/bloxd.io/chunks/js/379.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/379.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/379.js#L4-L6)

```diff
-   55948: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       d: () => Lw
+   56073: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       _IESTextureLoader: () => uO
```

#### 2. `bundles/bloxd.io/chunks/js/379.js` (Changed code · before: `L8-L15` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72) · [After (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/379.js#L8-L17) · [Before (L8-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/379.js#L8-L15)

```diff
-     var Fw = Uw(43082),
-       Dw = Uw(43094),
-       uw = Uw(43077),
-       jw = Uw(43085),
-       pw = Uw(43146);
-     class ow {
-       constructor(ww, Pw, Uw, Fw) {
-         this.name = ww, this.worldAxisForNormal = Pw, this.worldAxisForFileX = Uw, this.worldAxisForFileY = Fw
+     var TO = MO(43201);
+ 
+     function SO(OO) {
+       return OO.split(" ").filter((OO => "" !== OO)).map((OO => parseFloat(OO)))
+     }
+ 
+     function HO(OO, DO, MO) {
+       for (; MO.length !== DO;) {
+         const DO = SO(OO.lines[OO.index++]);
+         MO.push(...DO)
```

#### 3. `bundles/bloxd.io/chunks/js/379.js` (Changed code · before: `L19-L20` → after: `L47-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72) · [After (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/379.js#L47-L48) · [Before (L19-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/379.js#L19-L20)

```diff
-       static _NearestPow2Floor(ww) {
-         return ww <= 1 ? 1 : 1 << Math.floor(Math.log2(ww))
+       constructor() {
+         this.supportCascades = !1
```

#### 4. `bundles/bloxd.io/chunks/js/379.js` (Changed code · before: `L22-L57` → after: `L50-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72) · [After (L50-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/379.js#L50-L65) · [Before (L22-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/379.js#L22-L57)

```diff
-       static ConvertCubeMapTextureToSphericalPolynomial(ww) {
-         if (!ww.isCube) return null;
-         ww.K4()?.jW().flushFramebuffer();
-         const Pw = ww.getSize().width,
-           Uw = ww._sphericalPolynomialTargetSize,
-           Fw = Uw > 0 ? this._NearestPow2Floor(Uw) : 0,
-           Dw = !ww.noMipmap && !0 === ww._texture?.generateMipMaps,
-           uw = Fw > 0 && Fw < Pw && Dw,
-           jw = uw ? Math.max(0, Math.round(Math.log2(Pw / Fw))) : 0,
-           pw = uw ? Math.max(1, Math.floor(Pw / Math.pow(2, jw))) : Pw,
-           ow = ww.readPixels(0, jw, void 0, !1),
-           Lw = ww.readPixels(1, jw, void 0, !1);
-         let Kw, tw;
-         ww.isRenderTarget ? (Kw = ww.readPixels(3, jw, void 0, !1), tw = ww.readPixels(2, jw, void 0, !1)) : (Kw = ww.readPixels(2, jw, void 0, !1), tw = ww.readPixels(3, jw, void 0, !1));
-         const ew = ww.readPixels(4, jw, void 0, !1),
-           Qw = ww.readPixels(5, jw, void 0, !1),
- ... (20 more removed lines; see GitHub link above)
+       loadCubeData() {
+         throw ".ies not supported in Cube."
+       }
+       loadData(OO, DO, MO) {
+         const TO = function(OO) {
+           const DO = {
+               lines: new TextDecoder("utf-8").decode(OO).split("\n"),
+               index: 0
+             },
+             MO = {
+               version: DO.lines[0],
+               candelaValues: [],
+               horizontalAngles: [],
+               verticalAngles: [],
+               numberOfHorizontalAngles: 0,
+               numberOfVerticalAngles: 0
```

#### 5. `bundles/bloxd.io/chunks/js/379.js` (Changed code · before: `L59-L60` → after: `L67-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72) · [After (L67-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/379.js#L67-L98) · [Before (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/379.js#L59-L60)

```diff
-             ww(this.ConvertCubeMapToSphericalPolynomial(ew))
-           }))
+           for (DO.index = 1; DO.lines.length > 0 && !DO.lines[DO.index].includes("TILT=");) DO.index++;
+           DO.lines[DO.index].includes("INCLUDE"), DO.index++;
+           const TO = SO(DO.lines[DO.index++]);
+           MO.numberOfLights = TO[0], MO.lumensPerLamp = TO[1], MO.numberOfVerticalAngles = TO[3], MO.numberOfHorizontalAngles = TO[4], MO.photometricType = TO[5], MO.unitsType = TO[6], MO.width = TO[7], MO.length = TO[8], MO.height = TO[9], DO.index++;
+           for (let SO = 0; SO < MO.numberOfHorizontalAngles; SO++) MO.candelaValues[SO] = [];
+           HO(DO, MO.numberOfVerticalAngles, MO.verticalAngles), HO(DO, MO.numberOfHorizontalAngles, MO.horizontalAngles);
+           for (let SO = 0; SO < MO.numberOfHorizontalAngles; SO++) HO(DO, MO.numberOfVerticalAngles, MO.candelaValues[SO]);
+           let uO = -1;
+           for (let SO = 0; SO < MO.numberOfHorizontalAngles; SO++)
+             for (let OO = 0; OO < MO.numberOfVerticalAngles; OO++) uO = Math.max(uO, MO.candelaValues[SO][OO]);
+           if (uO > 0)
+             for (let SO = 0; SO < MO.numberOfHorizontalAngles; SO++)
+               for (let OO = 0; OO < MO.numberOfVerticalAngles; OO++) MO.candelaValues[SO][OO] /= uO;
+           const kO = 180,
+             aO = 360,
+             QO = new Float32Array(64800),
+ ... (16 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/380.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/380.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355)

#### 1. `bundles/bloxd.io/chunks/js/380.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/380.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/380.js#L2)

```diff
- export const ids = [379, 380];
+ export const ids = [380];
```

#### 2. `bundles/bloxd.io/chunks/js/380.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/380.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/380.js#L4)

```diff
-   55957: (ww, Pw, Uw) => {
+   56089: (OO, DO, MO) => {
```

#### 3. `bundles/bloxd.io/chunks/js/380.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/380.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/380.js#L6)

```diff
-       _DDSTextureLoader: () => uw
+       _BasisTextureLoader: () => pO
```

#### 4. `bundles/bloxd.io/chunks/js/380.js` (Changed code · before: `L8-L9` → after: `L8-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355) · [After (L8-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/380.js#L8-L238) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/380.js#L8-L9)

```diff
-     var Fw = Uw(43077),
-       Dw = Uw(55943);
+     var TO, SO = MO(43320),
+       HO = MO(43048),
+       IO = MO(45678),
+       uO = MO(43022);
+ 
+     function kO() {
+       const OO = 0,
+         DO = 1,
+         MO = 2,
+         TO = 3,
+         SO = 6,
+         HO = 8,
+         IO = 9,
+         uO = 10,
+         kO = 14;
+       let aO = null;
+ ... (215 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/380.js` (Changed code · before: `L12-L32` → after: `L241-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355) · [After (L241-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/380.js#L241-L261) · [Before (L12-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/380.js#L12-L32)

```diff
-         this.supportCascades = !0
-       }
-       loadCubeData(ww, Pw, Uw, uw) {
-         const jw = Pw.jW();
-         let pw, ow = !1,
-           Lw = 1e3;
-         if (Array.isArray(ww))
-           for (let Fw = 0; Fw < ww.length; Fw++) {
-             const Uw = ww[Fw];
-             pw = Dw.DDSTools.GetDDSInfo(Uw), Pw.width = pw.width, Pw.height = pw.height, ow = (pw.isRGB || pw.isLuminance || pw.mipmapCount > 1) && Pw.generateMipMaps, jw._unpackFlipY(pw.isCompressed), Dw.DDSTools.UploadDDSLevels(jw, Pw, Uw, pw, ow, 6, -1, Fw), pw.isFourCC || 1 ! … [truncated]
-           } else {
-             const uw = ww;
-             pw = Dw.DDSTools.GetDDSInfo(uw), Pw.width = pw.width, Pw.height = pw.height, Uw && (pw.sphericalPolynomial = new Fw.g), ow = (pw.isRGB || pw.isLuminance || pw.mipmapCount > 1) && Pw.generateMipMaps, jw._unpackFlipY(pw.isCompressed), Dw.DDSTools.UploadDDSLevels(jw, Pw, … [truncated]
-           }
-         jw._setCubeMapTextureParams(Pw, ow, Lw), Pw.isReady = !0, Pw.onLoadedObservable.notifyObservers(Pw), Pw.onLoadedObservable.clear(), uw && uw({
-           isDDS: !0,
- ... (5 more removed lines; see GitHub link above)
+         this.supportCascades = !1
+       }
+       loadCubeData(OO, DO, MO, TO, HO) {
+         if (Array.isArray(OO)) return;
+         const IO = DO.Dp().getCaps(),
+           uO = {
+             supportedCompressionFormats: {
+               etc1: !!IO.etc1,
+               s3tc: !!IO.s3tc,
+               pvrtc: !!IO.pvrtc,
+               etc2: !!IO.etc2,
+               astc: !!IO.astc,
+               bc7: !!IO.bptc
+             }
+           };
+         EO(OO, uO).then((OO => {
+ ... (5 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/380.js` (Changed code · before: `L35-L38` → after: `L264-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355) · [After (L264-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/380.js#L264-L282) · [Before (L35-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/380.js#L35-L38)

```diff
-         const Fw = Dw.DDSTools.GetDDSInfo(ww),
-           uw = (Fw.isRGB || Fw.isLuminance || Fw.mipmapCount > 1) && Pw.generateMipMaps && Math.max(Fw.width, Fw.height) >> Fw.mipmapCount - 1 === 1;
-         Uw(Fw.width, Fw.height, uw, Fw.isFourCC, (() => {
-           Dw.DDSTools.UploadDDSLevels(Pw.jW(), Pw, ww, Fw, uw, 1)
+         const TO = DO.Dp().getCaps(),
+           HO = {
+             supportedCompressionFormats: {
+               etc1: !!TO.etc1,
+               s3tc: !!TO.s3tc,
+               pvrtc: !!TO.pvrtc,
+               etc2: !!TO.etc2,
+               astc: !!TO.astc,
+               bc7: !!TO.bptc
+             }
+           };
+         EO(OO, HO).then((OO => {
+           const TO = OO.fileInfo.images[0].levels[0],
+             SO = OO.fileInfo.images[0].levels.length > 1 && DO.generateMipMaps;
+           MO(TO.width, TO.height, SO, -1 !== OO.format, (() => {
+             xO(DO, OO)
+ ... (3 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/381.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/381.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543)

#### 1. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/381.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/381.js#L4)

```diff
-   55968: (ww, Pw, Uw) => {
+   56108: (OO, DO, MO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/381.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/381.js#L6)

```diff
-       _ENVTextureLoader: () => wP
+       _HDRTextureLoader: () => QO
```

#### 3. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L8-L574` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/381.js#L8) · [Before (L8-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/381.js#L8-L574)

```diff
-     var Fw = Uw(43028),
-       Dw = Uw(43082),
-       uw = Uw(43094),
-       jw = Uw(43077),
-       pw = Uw(42905),
-       ow = Uw(43104),
-       Lw = (Uw(43197), Uw(43112)),
-       Kw = Uw(43224),
-       tw = Uw(42913),
-       ew = Uw(42926),
-       Qw = Uw(43117),
-       hw = Uw(43140),
-       Ew = Uw(43099),
-       Zw = Uw(42981),
-       gw = Uw(55970);
-     let Ww = (() => {
- ... (551 more removed lines; see GitHub link above)
+     var TO = MO(43183);
```

#### 4. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L576-L813` → after: `L10-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L10-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/381.js#L10-L41) · [Before (L576-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/381.js#L576-L813)

```diff
-       get renderList() {
-         return this._renderList
-       }
-       set renderList(ww) {
-         this._renderList !== ww && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), ww && (this._unObserveRenderList = (0, qw.l)(ww, this._renderListHasChanged)), this._renderList = ww)
-       }
-       get disableImageProcessing() {
-         return this._disableImageProcessing
-       }
-       set disableImageProcessing(ww) {
-         ww !== this._disableImageProcessing && (this._disableImageProcessing = ww, this._scene.markAllMaterialsAsDirty(64))
-       }
-       get disableDepthPrePass() {
-         return this._disableDepthPrePass
-       }
-       set disableDepthPrePass(ww) {
- ... (222 more removed lines; see GitHub link above)
+       static ConvertPanoramaToCubemap(OO, DO, MO, TO) {
+         let SO, HO = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           IO = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
+         if (!OO) throw "ConvertPanoramaToCubemap: input cannot be null";
+         if (OO.length != DO * MO * 3) {
+           if (OO.length != DO * MO * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
+           SO = 4
+         } else SO = 3;
+         return {
+           front: this.CreateCubemapTexture(TO, this.FACE_FRONT, OO, DO, MO, HO, IO, SO),
+           back: this.CreateCubemapTexture(TO, this.FACE_BACK, OO, DO, MO, HO, IO, SO),
+           left: this.CreateCubemapTexture(TO, this.FACE_LEFT, OO, DO, MO, HO, IO, SO),
+           right: this.CreateCubemapTexture(TO, this.FACE_RIGHT, OO, DO, MO, HO, IO, SO),
+           up: this.CreateCubemapTexture(TO, this.FACE_UP, OO, DO, MO, HO, IO, SO),
+           down: this.CreateCubemapTexture(TO, this.FACE_DOWN, OO, DO, MO, HO, IO, SO),
+           size: TO,
+ ... (16 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L815-L840` → after: `L43-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L43-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/381.js#L43-L50) · [Before (L815-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/381.js#L815-L840)

```diff
-             const Fw = uw[jw];
-             if (Fw && !Fw.isBlocked) {
-               if (this.customIsReadyFunction) {
-                 if (!this.customIsReadyFunction(Fw, this.refreshRate, !1)) {
-                   this.resetRefreshCounter();
-                   continue
-                 }
-               } else if (!Fw.isReady(0 === this.refreshRate)) {
-                 this.resetRefreshCounter();
-                 continue
-               }
-               let uw, jw;
-               if (Lw) {
-                 const ww = Fw._internalAbstractMeshDataInfo._currentLOD.get(Lw);
-                 ww && ww[1] === Pw ? uw = ww[0] : (uw = Uw.customLODSelector ? Uw.customLODSelector(Fw, Lw) : Fw.getLOD(Lw), ww ? (ww[0] = uw, ww[1] = Pw) : Fw._internalAbstractMeshDataInfo._currentLOD.set(Lw, [uw, Pw]))
-               } else uw = Fw;
- ... (10 more removed lines; see GitHub link above)
+             let HO = DO[0],
+               kO = DO[2];
+             for (let DO = 0; DO < OO; DO++)
+               for (let LO = 0; LO < QO; LO++) {
+                 const QO = kO.subtract(HO).scale(xO).add(HO);
+                 QO.normalize();
+                 const LO = this.CalcProjectionSpherical(QO, MO, TO, SO, uO, IO);
+                 aO[XO * OO * 3 + 3 * DO + 0] += LO.r * gO, aO[XO * OO * 3 + 3 * DO + 1] += LO.g * gO, aO[XO * OO * 3 + 3 * DO + 2] += LO.b * gO, HO = HO.add(zO), kO = kO.add(EO)
```

#### 6. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L842-L848` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/381.js#L52) · [Before (L842-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/381.js#L842-L848)

```diff
-             }
-           }
-         }
-         if (this.enableBoundingBoxRendering && Kw && Pw)
-           for (let tw = 0; tw < Kw.renderList.length; tw++) {
-             const ww = Kw.renderList.data[tw];
-             this._activeBoundingBoxes.push(ww)
+             xO += PO * LO
```

#### 7. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L862-L1147` → after: `L56-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L56-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/381.js#L56-L72) · [Before (L862-L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/381.js#L862-L1147)

```diff
-       get renderingManager() {
-         return this._renderingManager
-       }
-       setRenderingOrder(ww) {
-         let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-           Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-           Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-         this._renderingManager.setRenderingOrder(ww, Pw, Uw, Fw)
-       }
-       setRenderingAutoClearDepthStencil(ww, Pw) {
-         let Uw = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
-           Fw = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
-         this._renderingManager.setRenderingAutoClearDepthStencil(ww, Pw, Uw, Fw), this._renderingManager._useSceneAutoClearSetup = !1
-       }
-       clone() {
-         const ww = new fw(this.name, this._scene, this.options);
- ... (270 more removed lines; see GitHub link above)
+       static CalcProjectionSpherical(OO, DO, MO, TO, SO, HO) {
+         let IO = Math.atan2(OO.z, OO.x);
+         const uO = Math.acos(OO.y);
+         for (; IO < -Math.PI;) IO += 2 * Math.PI;
+         for (; IO > Math.PI;) IO -= 2 * Math.PI;
+         let kO = IO / Math.PI;
+         const aO = uO / Math.PI;
+         kO = .5 * kO + .5;
+         let QO = Math.round(kO * MO);
+         QO < 0 ? QO = 0 : QO >= MO && (QO = MO - 1);
+         let LO = Math.round(aO * TO);
+         LO < 0 ? LO = 0 : LO >= TO && (LO = TO - 1);
+         const gO = HO ? TO - LO - 1 : LO;
+         return {
+           r: DO[gO * MO * SO + QO * SO + 0],
+           g: DO[gO * MO * SO + QO * SO + 1],
+ ... (1 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L1299-L1358` → after: `L76-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L76-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/381.js#L76-L80) · [Before (L1299-L1358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/381.js#L1299-L1358)

```diff
-     zw.REFRESHRATE_RENDER_ONCE = fw.REFRESHRATE_RENDER_ONCE, zw.REFRESHRATE_RENDER_ONEVERYFRAME = fw.REFRESHRATE_RENDER_ONEVERYFRAME, zw.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = fw.REFRESHRATE_RENDER_ONEVERYTWOFRAMES;
-     Object.getOwnPropertyDescriptor(zw.prototype, "noPrePassRenderer") || Object.defineProperty(zw.prototype, "noPrePassRenderer", (0, Bw.f)("RenderTargetTexture", "noPrePassRenderer"));
-     var Yw = Uw(42917);
-     class Sw extends gw.f {
-       _gatherImports(ww, Pw) {
-         ww ? (this._webGPUReady = !0, Pw.push(Promise.all([Uw.e(421).then((() => Uw(67082)))]))) : Pw.push(Promise.all([Uw.e(422).then((() => Uw(67089)))])), super._gatherImports(ww, Pw)
-       }
-       constructor(ww) {
-         let Pw = arguments.length > 2 ? arguments[2] : void 0;
-         const Uw = {
-           name: ww,
-           engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || Yw.d.LastCreatedEngine,
-           useShaderStore: !0,
-           useAsPostProcess: !0,
-           fragmentShader: Sw.FragmentUrl,
-           ...Pw
- ... (44 more removed lines; see GitHub link above)
+ 
+     function HO(OO, DO, MO, TO, SO, HO) {
+       SO > 0 ? (SO = function(OO, DO) {
+         return DO > 1023 ? OO * Math.pow(2, 1023) * Math.pow(2, DO - 1023) : DO < -1074 ? OO * Math.pow(2, -1074) * Math.pow(2, DO + 1074) : OO * Math.pow(2, DO)
+       }(1, SO - 136), OO[HO + 0] = DO * SO, OO[HO + 1] = MO * SO, OO[HO + 2] = TO * SO) : (OO[HO + 0] = 0, OO[HO + 1] = 0, OO[HO + 2] = 0)
```

#### 9. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L1422-L1426` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/381.js#L83) · [Before (L1422-L1426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/381.js#L1422-L1426)

```diff
-     function Cw(ww) {
-       const Pw = new DataView(ww.buffer, ww.byteOffset, ww.byteLength);
-       let Uw = 0;
-       for (let jw = 0; jw < vw.length; jw++)
-         if (Pw.getUint8(Uw++) !== vw[jw]) return aw.b.Error("Not a babylon environment map"), null;
+     function IO(OO, DO) {
```

#### 10. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L1428-L1430` → after: `L85-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L85-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/381.js#L85-L86) · [Before (L1428-L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/381.js#L1428-L1430)

```diff
-       for (; Fw = Pw.getUint8(Uw++);) Dw += String.fromCharCode(Fw);
-       let uw = JSON.parse(Dw);
-       return uw = yw(uw), uw.binaryDataPosition = Uw, uw.specular && (uw.specular.lodGenerationScale = uw.specular.lodGenerationScale || .8), uw
+       for (let SO = DO; SO < OO.length - DO && (MO = String.fromCharCode(OO[SO]), "\n" != MO); SO++) TO += MO;
+       return TO
```

#### 11. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L1434-L1438` → after: `L90-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L90-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/381.js#L90-L108) · [Before (L1434-L1438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/381.js#L1434-L1438)

```diff
-       if (ww.version > 2) throw new Error(`Unsupported babylon environment map version "${ww.version}". Latest supported version is "2".`);
-       return 2 === ww.version ? ww : ww = {
-         ...ww,
-         version: 2,
-         imageType: Gw
+       let DO = IO(OO, 0);
+       if ("#" != DO[0] || "?" != DO[1]) throw "Bad HDR Format.";
+       let MO = !1,
+         TO = !1,
+         SO = 0;
+       do {
+         SO += DO.length + 1, DO = IO(OO, SO), "FORMAT=32-bit_rle_rgbe" == DO ? TO = !0 : 0 == DO.length && (MO = !0)
+       } while (!MO);
+       if (!TO) throw "HDR Bad header format, unsupported FORMAT";
+       SO += DO.length + 1, DO = IO(OO, SO);
+       const HO = /^-Y (.*) \+X (.*)$/g.exec(DO);
+       if (!HO || HO.length < 3) throw "HDR Bad header format, no size";
+       const uO = parseInt(HO[2]),
+         kO = parseInt(HO[1]);
+       if (uO < 8 || uO > 32767) throw "HDR Bad header format, unsupported size";
+       return SO += DO.length + 1, {
+ ... (3 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L1443-L1451` → after: `L113-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L113-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/381.js#L113-L134) · [Before (L1443-L1451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/381.js#L1443-L1451)

```diff
-       const Uw = (Pw = yw(Pw)).specular;
-       let Fw = Math.log2(Pw.width);
-       if (Fw = Math.round(Fw) + 1, Uw.mipmaps.length !== 6 * Fw) throw new Error(`Unsupported specular mipmaps number "${Uw.mipmaps.length}"`);
-       const Dw = new Array(Fw);
-       for (let uw = 0; uw < Fw; uw++) {
-         Dw[uw] = new Array(6);
-         for (let Fw = 0; Fw < 6; Fw++) {
-           const jw = Uw.mipmaps[6 * uw + Fw];
-           Dw[uw][Fw] = new Uint8Array(ww.buffer, ww.byteOffset + Pw.binaryDataPosition + jw.position, jw.length)
+       return function(OO, DO) {
+         let MO = DO.height;
+         const TO = DO.width;
+         let SO, IO, uO, kO, QO, LO, gO, zO, EO = DO.dataPosition;
+         const PO = new ArrayBuffer(4 * TO),
+           xO = new Uint8Array(PO),
+           XO = new ArrayBuffer(DO.width * DO.height * 4 * 3),
+           pO = new Float32Array(XO);
+         for (; MO > 0;) {
+           if (SO = OO[EO++], IO = OO[EO++], uO = OO[EO++], kO = OO[EO++], 2 != SO || 2 != IO || 128 & uO || DO.width < 8 || DO.width > 32767) return aO(OO, DO);
+           if ((uO << 8 | kO) != TO) throw "HDR Bad header format, wrong scan line width";
+           for (LO = 0, zO = 0; zO < 4; zO++)
+             for (gO = (zO + 1) * TO; LO < gO;)
+               if (SO = OO[EO++], IO = OO[EO++], SO > 128) {
+                 if (QO = SO - 128, 0 == QO || QO > gO - LO) throw "HDR Bad Format, bad scanline data (run)";
+                 for (; QO-- > 0;) xO[LO++] = IO
+ ... (6 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L1453-L1454` → after: `L136-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L136-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/381.js#L136-L137) · [Before (L1453-L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/381.js#L1453-L1454)

```diff
-       }
-       return Dw
+         return pO
+       }(OO, DO)
```

#### 14. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L1458-L1466` → after: `L141-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L141-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/381.js#L141-L148) · [Before (L1458-L1466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/381.js#L1458-L1466)

```diff
-       Pw = yw(Pw);
-       const Uw = new Array(6),
-         Fw = Pw.irradiance?.irradianceTexture;
-       if (Fw) {
-         if (6 !== Fw.faces.length) throw new Error(`Incorrect irradiance texture faces number "${Fw.faces.length}"`);
-         for (let Dw = 0; Dw < 6; Dw++) {
-           const uw = Fw.faces[Dw];
-           Uw[Dw] = new Uint8Array(ww.buffer, ww.byteOffset + Pw.binaryDataPosition + uw.position, uw.length)
-         }
+       let MO = DO.height;
+       const TO = DO.width;
+       let SO, IO, uO, kO, aO, QO = DO.dataPosition;
+       const LO = new ArrayBuffer(DO.width * DO.height * 4 * 3),
+         gO = new Float32Array(LO);
+       for (; MO > 0;) {
+         for (aO = 0; aO < DO.width; aO++) SO = OO[QO++], IO = OO[QO++], uO = OO[QO++], kO = OO[QO++], HO(gO, SO, IO, uO, kO, (DO.height - MO) * TO * 3 + 3 * aO);
+         MO--
```

#### 15. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L1470-L1625` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/381.js#L152) · [Before (L1470-L1625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/381.js#L1470-L1625)

```diff
- 
-     function Tw(ww, Pw, Uw) {
-       const Fw = (Uw = yw(Uw)).specular;
-       if (!Fw) return Promise.resolve([]);
-       ww._lodGenerationScale = Fw.lodGenerationScale;
-       const uw = [],
-         jw = Rw(Pw, Uw);
-       uw.push(Vw(ww, jw, Uw.imageType));
-       const pw = Uw.irradiance?.irradianceTexture;
-       if (pw) {
-         const Fw = Ow(Pw, Uw);
-         let jw = null;
-         Uw.irradiance?.irradianceTexture?.dominantDirection && (jw = Dw.o.FromArray(Uw.irradiance.irradianceTexture.dominantDirection)), uw.push(rw(ww, Fw, pw.size, Uw.imageType, jw))
-       }
-       return Promise.all(uw)
-     }
- ... (140 more removed lines; see GitHub link above)
+     SO.FACE_LEFT = [new TO.p(-1, -1, -1), new TO.p(1, -1, -1), new TO.p(-1, 1, -1), new TO.p(1, 1, -1)], SO.FACE_RIGHT = [new TO.p(1, -1, 1), new TO.p(-1, -1, 1), new TO.p(1, 1, 1), new TO.p(-1, 1, 1)], SO.FACE_FRONT = [new TO.p(1, -1, -1), new TO.p(1, -1, 1), new TO.p(1, 1, -1), … [truncated]
```

#### 16. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L1630-L1913` → after: `L157-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L157-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/381.js#L157-L169) · [Before (L1630-L1913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/381.js#L1630-L1913)

```diff
-       loadCubeData(ww, Pw, Uw, Fw, Dw) {
-         if (Array.isArray(ww)) return;
-         const uw = Cw(ww);
-         if (uw) {
-           Pw.width = uw.width, Pw.height = uw.width;
-           try {
-             bw || (bw = !0, ow.d.prototype._sphericalPolynomialTargetSize = 0, ow.d.prototype.forceSphericalPolynomialsRecompute = function() {
-               this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
-             }, Object.defineProperty(ow.d.prototype, "sphericalPolynomial", {
-               get: function() {
-                 if (this._texture) {
-                   if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
-                   if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = Nw.d.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolyno … [truncated]
-                     this._texture._sphericalPolynomial = ww, this._texture._sphericalPolynomialComputed = !0
-                   }))), null
-                 }
- ... (268 more removed lines; see GitHub link above)
+       loadCubeData() {
+         throw ".hdr not supported in Cube."
+       }
+       loadData(OO, DO, MO) {
+         const TO = new Uint8Array(OO.buffer, OO.byteOffset, OO.byteLength),
+           SO = uO(TO),
+           HO = kO(TO, SO),
+           IO = SO.width * SO.height,
+           aO = new Float32Array(4 * IO);
+         for (let uO = 0; uO < IO; uO += 1) aO[4 * uO] = HO[3 * uO], aO[4 * uO + 1] = HO[3 * uO + 1], aO[4 * uO + 2] = HO[3 * uO + 2], aO[4 * uO + 3] = 1;
+         MO(SO.width, SO.height, DO.generateMipMaps, !1, (() => {
+           const OO = DO.Dp();
+           DO.type = 1, DO.format = 5, DO._gammaSpace = !1, OO._uploadDataToTextureDirectly(DO, aO)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/382.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/382.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1)

#### 1. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/382.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/382.js#L4)

```diff
-   55951: (ww, Pw, Uw) => {
+   56110: (OO, DO, MO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/382.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/382.js#L6)

```diff
-       _IESTextureLoader: () => pw
+       _KTXTextureLoader: () => PO
```

#### 3. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L8` → after: `L8-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L8-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/382.js#L8-L116) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/382.js#L8)

```diff
-     var Fw = Uw(43094);
+     var TO = MO(43048);
+     class SO {
+       constructor(OO, DO) {
+         if (this.data = OO, this.isInvalid = !1, !SO.IsValid(OO)) return this.isInvalid = !0, void TO.e.Error("texture missing KTX identifier");
+         const MO = Uint32Array.BYTES_PER_ELEMENT,
+           HO = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * MO),
+           IO = 67305985 === HO.getUint32(0, !0);
+         return this.glType = HO.getUint32(1 * MO, IO), this.glTypeSize = HO.getUint32(2 * MO, IO), this.glFormat = HO.getUint32(3 * MO, IO), this.glInternalFormat = HO.getUint32(4 * MO, IO), this.glBaseInternalFormat = HO.getUint32(5 * MO, IO), this.pixelWidth = HO.getUint32(6 *  … [truncated]
+       }
+       uploadLevels(OO, DO) {
+         switch (this.loadType) {
+           case SO.COMPRESSED_2D:
+             this._upload2DCompressedLevels(OO, DO);
+           case SO.TEX_2D:
+           case SO.COMPRESSED_3D:
+           case SO.TEX_3D:
+ ... (93 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L11` → after: `L119-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L119-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/382.js#L119-L302) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/382.js#L11)

```diff
-       return ww.split(" ").filter((ww => "" !== ww)).map((ww => parseFloat(ww)))
+       let DO;
+       "undefined" === typeof OO && "undefined" !== typeof KTX2DECODER && (OO = KTX2DECODER), onmessage = MO => {
+         if (MO.data) switch (MO.data.action) {
+           case "init": {
+             const TO = MO.data.urls;
+             TO && (TO.jsDecoderModule && "undefined" === typeof OO && (importScripts(TO.jsDecoderModule), OO = KTX2DECODER), LO(TO)), MO.data.wasmBinaries && LO(void 0, {
+               ...MO.data.wasmBinaries,
+               jsDecoderModule: OO
+             }), DO = new OO.KTX2Decoder, postMessage({
+               action: "init"
+             });
+             break
+           }
+           case "setDefaultDecoderOptions":
+             OO.KTX2Decoder.DefaultDecoderOptions = MO.data.options;
+             break;
+ ... (168 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L14-L45` → after: `L305-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L305-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/382.js#L305-L421) · [Before (L14-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/382.js#L14-L45)

```diff
-     function uw(ww, Pw, Uw) {
-       for (; Uw.length !== Pw;) {
-         const Pw = Dw(ww.lines[ww.index++]);
-         Uw.push(...Pw)
-       }
-     }
- 
-     function jw(ww, Pw, Uw) {
-       let Dw = 0,
-         uw = 0,
-         jw = 0,
-         pw = 0,
-         ow = 0,
-         Lw = 0;
-       for (let Fw = 0; Fw < ww.numberOfHorizontalAngles - 1; Fw++)
-         if (Uw < ww.horizontalAngles[Fw + 1] || Fw === ww.numberOfHorizontalAngles - 2) {
- ... (16 more removed lines; see GitHub link above)
+     function EO(OO) {
+       switch (OO) {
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
+ ... (101 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L50-L99` → after: `L426-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L426-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/382.js#L426-L450) · [Before (L50-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/382.js#L50-L99)

```diff
-       loadCubeData() {
-         throw ".ies not supported in Cube."
-       }
-       loadData(ww, Pw, Uw) {
-         const Fw = function(ww) {
-           const Pw = {
-               lines: new TextDecoder("utf-8").decode(ww).split("\n"),
-               index: 0
-             },
-             Uw = {
-               version: Pw.lines[0],
-               candelaValues: [],
-               horizontalAngles: [],
-               verticalAngles: [],
-               numberOfHorizontalAngles: 0,
-               numberOfVerticalAngles: 0
- ... (34 more removed lines; see GitHub link above)
+       loadCubeData(OO, DO, MO, TO) {
+         if (Array.isArray(OO)) return;
+         DO._invertVScale = !DO.invertY;
+         const HO = DO.Dp(),
+           IO = new SO(OO, 6),
+           uO = EO(IO.glInternalFormat);
+         null !== uO ? (DO.format = uO, DO._useSRGBBuffer = HO._getUseSRGBBuffer(!0, !DO.generateMipMaps), DO._gammaSpace = !0) : DO.format = IO.glInternalFormat;
+         const kO = IO.numberOfMipmapLevels > 1 && DO.generateMipMaps;
+         HO._unpackFlipY(!0), IO.uploadLevels(DO, DO.generateMipMaps), DO.width = IO.pixelWidth, DO.height = IO.pixelHeight, HO._setCubeMapTextureParams(DO, kO, IO.numberOfMipmapLevels - 1), DO.isReady = !0, DO.onLoadedObservable.notifyObservers(DO), DO.onLoadedObservable.clear(), … [truncated]
+       }
+       loadData(OO, DO, MO, HO) {
+         if (SO.IsValid(OO)) {
+           DO._invertVScale = !DO.invertY;
+           const TO = new SO(OO, 1),
+             HO = EO(TO.glInternalFormat);
+           null !== HO ? (DO.format = HO, DO._useSRGBBuffer = DO.Dp()._getUseSRGBBuffer(!0, !DO.generateMipMaps), DO._gammaSpace = !0) : DO.format = TO.glInternalFormat, MO(TO.pixelWidth, TO.pixelHeight, DO.generateMipMaps, !0, (() => {
+ ... (9 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/383.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/383.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8)

#### 1. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/383.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/383.js#L4)

```diff
-   55962: (ww, Pw, Uw) => {
+   56116: (OO, DO, MO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/383.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/383.js#L6)

```diff
-       _BasisTextureLoader: () => Ww
+       _TGATextureLoader: () => uO
```

#### 3. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L8-L11` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/383.js#L8) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/383.js#L8-L11)

```diff
-     var Fw, Dw = Uw(43206),
-       uw = Uw(42929),
-       jw = Uw(45610),
-       pw = Uw(42905);
+     var TO = MO(43048);
```

#### 4. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L13-L23` → after: `L10-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L10-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/383.js#L10-L25) · [Before (L13-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/383.js#L13-L23)

```diff
-     function ow() {
-       const ww = 0,
-         Pw = 1,
-         Uw = 2,
-         Fw = 3,
-         Dw = 6,
-         uw = 8,
-         jw = 9,
-         pw = 10,
-         ow = 14;
-       let Lw = null;
+     function SO(OO) {
+       let DO = 0;
+       return {
+         id_length: OO[DO++],
+         colormap_type: OO[DO++],
+         image_type: OO[DO++],
+         colormap_index: OO[DO++] | OO[DO++] << 8,
+         colormap_length: OO[DO++] | OO[DO++] << 8,
+         colormap_size: OO[DO++],
+         origin: [OO[DO++] | OO[DO++] << 8, OO[DO++] | OO[DO++] << 8],
+         width: OO[DO++] | OO[DO++] << 8,
+         height: OO[DO++] | OO[DO++] << 8,
+         pixel_size: OO[DO++],
+         flags: OO[17]
+       }
+     }
```

#### 5. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L25-L47` → after: `L27-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L27-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/383.js#L27-L154) · [Before (L25-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/383.js#L25-L47)

```diff
-       function Kw(ww, Pw, Uw, Fw, Dw) {
-         const uw = ww.getImageTranscodedSizeInBytes(Pw, Uw, Fw);
-         let jw = new Uint8Array(uw);
-         if (!ww.transcodeImage(jw, Pw, Uw, Fw, 1, 0)) return null;
-         if (Dw) {
-           jw = function(ww, Pw, Uw, Fw) {
-             const Dw = new Uint16Array(4),
-               uw = new Uint16Array(Uw * Fw),
-               jw = Uw / 4,
-               pw = Fw / 4;
-             for (let ow = 0; ow < pw; ow++)
-               for (let Fw = 0; Fw < jw; Fw++) {
-                 const pw = Pw + 8 * (ow * jw + Fw);
-                 Dw[0] = ww[pw] | ww[pw + 1] << 8, Dw[1] = ww[pw + 2] | ww[pw + 3] << 8, Dw[2] = (2 * (31 & Dw[0]) + 1 * (31 & Dw[1])) / 3 | (2 * (2016 & Dw[0]) + 1 * (2016 & Dw[1])) / 3 & 2016 | (2 * (63488 & Dw[0]) + 1 * (63488 & Dw[1])) / 3 & 63488, Dw[3] = (2 * (31 & Dw[1]) +  … [truncated]
-                 for (let Pw = 0; Pw < 4; Pw++) {
-                   const jw = ww[pw + 4 + Pw];
- ... (7 more removed lines; see GitHub link above)
+     function HO(OO, DO) {
+       if (DO.length < 19) return void TO.e.Error("Unable to load TGA file - Not enough data to contain header");
+       let MO = 18;
+       const HO = SO(DO);
+       if (HO.id_length + MO > DO.length) return void TO.e.Error("Unable to load TGA file - Not enough data");
+       MO += HO.id_length;
+       let uO, kO = !1,
+         aO = !1,
+         QO = !1;
+       switch (HO.image_type) {
+         case 9:
+           kO = !0;
+         case 1:
+           aO = !0;
+           break;
+         case 10:
+ ... (112 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L243-L261` → after: `L162-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/383.js#L162-L163) · [Before (L243-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/383.js#L243-L261)

```diff
-       loadCubeData(ww, Pw, Uw, Fw, uw) {
-         if (Array.isArray(ww)) return;
-         const jw = Pw.jW().getCaps(),
-           pw = {
-             supportedCompressionFormats: {
-               etc1: !!jw.etc1,
-               s3tc: !!jw.s3tc,
-               pvrtc: !!jw.pvrtc,
-               etc2: !!jw.etc2,
-               astc: !!jw.astc,
-               bc7: !!jw.bptc
-             }
-           };
-         hw(ww, pw).then((ww => {
-           const Uw = ww.fileInfo.images[0].levels.length > 1 && Pw.generateMipMaps;
-           Zw(Pw, ww), Pw.jW()._setCubeMapTextureParams(Pw, Uw), Pw.isReady = !0, Pw.onLoadedObservable.notifyObservers(Pw), Pw.onLoadedObservable.clear(), Fw && Fw()
- ... (3 more removed lines; see GitHub link above)
+       loadCubeData() {
+         throw ".env not supported in Cube."
```

#### 7. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L264-L282` → after: `L166-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L166-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/383.js#L166-L169) · [Before (L264-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/383.js#L264-L282)

```diff
-         const Fw = Pw.jW().getCaps(),
-           uw = {
-             supportedCompressionFormats: {
-               etc1: !!Fw.etc1,
-               s3tc: !!Fw.s3tc,
-               pvrtc: !!Fw.pvrtc,
-               etc2: !!Fw.etc2,
-               astc: !!Fw.astc,
-               bc7: !!Fw.bptc
-             }
-           };
-         hw(ww, uw).then((ww => {
-           const Fw = ww.fileInfo.images[0].levels[0],
-             Dw = ww.fileInfo.images[0].levels.length > 1 && Pw.generateMipMaps;
-           Uw(Fw.width, Fw.height, Dw, -1 !== ww.format, (() => {
-             Zw(Pw, ww)
- ... (3 more removed lines; see GitHub link above)
+         const TO = new Uint8Array(OO.buffer, OO.byteOffset, OO.byteLength),
+           IO = SO(TO);
+         MO(IO.width, IO.height, DO.generateMipMaps, !1, (() => {
+           HO(DO, TO)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/384.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/384.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd)

#### 1. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/384.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/384.js#L4)

```diff
-   55981: (ww, Pw, Uw) => {
+   56124: (OO, DO, MO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/384.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/384.js#L6)

```diff
-       _HDRTextureLoader: () => Kw
+       ReadExrDataAsync: () => LD,
+       _ExrTextureLoader: () => QD
```

#### 3. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L8-L35` → after: `L9-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L9-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/384.js#L9-L418) · [Before (L8-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/384.js#L8-L35)

```diff
-     var Fw = Uw(43082);
-     class Dw {
-       static ConvertPanoramaToCubemap(ww, Pw, Uw, Fw) {
-         let Dw, uw = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           jw = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
-         if (!ww) throw "ConvertPanoramaToCubemap: input cannot be null";
-         if (ww.length != Pw * Uw * 3) {
-           if (ww.length != Pw * Uw * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
-           Dw = 4
-         } else Dw = 3;
-         return {
-           front: this.CreateCubemapTexture(Fw, this.FACE_FRONT, ww, Pw, Uw, uw, jw, Dw),
-           back: this.CreateCubemapTexture(Fw, this.FACE_BACK, ww, Pw, Uw, uw, jw, Dw),
-           left: this.CreateCubemapTexture(Fw, this.FACE_LEFT, ww, Pw, Uw, uw, jw, Dw),
-           right: this.CreateCubemapTexture(Fw, this.FACE_RIGHT, ww, Pw, Uw, uw, jw, Dw),
-           up: this.CreateCubemapTexture(Fw, this.FACE_UP, ww, Pw, Uw, uw, jw, Dw),
- ... (12 more removed lines; see GitHub link above)
+     var TO = MO(43048),
+       SO = MO(43201),
+       HO = MO(43295);
+     const IO = 4,
+       uO = 4,
+       kO = 1,
+       aO = 2,
+       QO = 8,
+       LO = 65536,
+       gO = LO >> 3,
+       zO = 14,
+       EO = 65537,
+       PO = 1 << zO,
+       xO = PO - 1,
+       XO = 59,
+       pO = 63,
+ ... (394 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L37-L50` → after: `L420-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L420-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/384.js#L420-L511) · [Before (L37-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/384.js#L37-L50)

```diff
-           Qw = Pw[1].subtract(Pw[0]).scale(tw / ww),
-           hw = Pw[3].subtract(Pw[2]).scale(tw / ww),
-           Ew = 1 / ww;
-         let Zw = 0;
-         for (let gw = 0; gw < ww; gw++)
-           for (let uw = 0; uw < Kw; uw++) {
-             let uw = Pw[0],
-               ow = Pw[2];
-             for (let Pw = 0; Pw < ww; Pw++)
-               for (let tw = 0; tw < Kw; tw++) {
-                 const Kw = ow.subtract(uw).scale(Zw).add(uw);
-                 Kw.normalize();
-                 const tw = this.CalcProjectionSpherical(Kw, Uw, Fw, Dw, pw, jw);
-                 Lw[gw * ww * 3 + 3 * Pw + 0] += tw.r * ew, Lw[gw * ww * 3 + 3 * Pw + 1] += tw.g * ew, Lw[gw * ww * 3 + 3 * Pw + 2] += tw.b * ew, uw = uw.add(Qw), ow = ow.add(hw)
+           gO = HO * aO,
+           zO = TO * LO,
+           EO = TO * aO;
+         let PO, xO, XO, pO;
+         for (; QO <= IO; QO += gO) {
+           let SO = QO;
+           const HO = QO + TO * (MO - aO);
+           for (; SO <= HO; SO += EO) {
+             const MO = SO + zO,
+               TO = SO + kO,
+               HO = TO + zO;
+             if (uO) {
+               let IO = bO(OO[SO + DO], OO[TO + DO]);
+               PO = IO.a, XO = IO.b, IO = bO(OO[MO + DO], OO[HO + DO]), xO = IO.a, pO = IO.b, IO = bO(PO, xO), OO[SO + DO] = IO.a, OO[MO + DO] = IO.b, IO = bO(XO, pO), OO[TO + DO] = IO.a, OO[HO + DO] = IO.b
+             } else {
+               let IO = GO(OO[SO + DO], OO[TO + DO]);
+ ... (76 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L52-L152` → after: `L513-L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L513-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/384.js#L513-L720) · [Before (L52-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/384.js#L52-L152)

```diff
-             Zw += Ew * tw
-           }
-         return Lw
-       }
-       static CalcProjectionSpherical(ww, Pw, Uw, Fw, Dw, uw) {
-         let jw = Math.atan2(ww.z, ww.x);
-         const pw = Math.acos(ww.y);
-         for (; jw < -Math.PI;) jw += 2 * Math.PI;
-         for (; jw > Math.PI;) jw -= 2 * Math.PI;
-         let ow = jw / Math.PI;
-         const Lw = pw / Math.PI;
-         ow = .5 * ow + .5;
-         let Kw = Math.round(ow * Uw);
-         Kw < 0 ? Kw = 0 : Kw >= Uw && (Kw = Uw - 1);
-         let tw = Math.round(Lw * Fw);
-         tw < 0 ? tw = 0 : tw >= Fw && (tw = Fw - 1);
- ... (85 more removed lines; see GitHub link above)
+               break;
+             case 2:
+               uO[0] = HO, uO[1] = uO[0] + OO.width, uO[2] = uO[1] + OO.width, HO = uO[2] + OO.width;
+               for (let TO = 0; TO < OO.width; ++TO) {
+                 DO += MO[uO[0]++] << 24 | MO[uO[1]++] << 16 | MO[uO[2]++] << 8, SO[IO] = DO, IO++
+               }
+           }
+         }
+       return new DataView(SO.buffer)
+     }
+ 
+     function SD(OO) {
+       const DO = OO.viewer,
+         MO = {
+           value: OO.offset.value
+         },
+ ... (192 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L157-L158` → after: `L725-L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L725-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/384.js#L725-L726) · [Before (L157-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/384.js#L157-L158)

```diff
-       loadCubeData() {
-         throw ".hdr not supported in Cube."
+       loadCubeData(OO, DO, MO, TO, SO) {
+         throw ".exr not supported in Cube."
```

#### 7. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L161-L169` → after: `L729-L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L729-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/384.js#L729-L743) · [Before (L161-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/384.js#L161-L169)

```diff
-         const Fw = new Uint8Array(ww.buffer, ww.byteOffset, ww.byteLength),
-           Dw = pw(Fw),
-           uw = ow(Fw, Dw),
-           jw = Dw.width * Dw.height,
-           Lw = new Float32Array(4 * jw);
-         for (let pw = 0; pw < jw; pw += 1) Lw[4 * pw] = uw[3 * pw], Lw[4 * pw + 1] = uw[3 * pw + 1], Lw[4 * pw + 2] = uw[3 * pw + 2], Lw[4 * pw + 3] = 1;
-         Uw(Dw.width, Dw.height, Pw.generateMipMaps, !1, (() => {
-           const ww = Pw.jW();
-           Pw.type = 1, Pw.format = 5, Pw._gammaSpace = !1, ww._uploadDataToTextureDirectly(Pw, Lw)
+         const SO = new DataView(OO.buffer),
+           HO = {
+             value: 0
+           },
+           IO = dO(SO, HO);
+         kD(IO, SO, HO, uD.DefaultOutputType).then((OO => {
+           aD(OO, IO, SO, HO);
+           const TO = IO.dataWindow.xMax - IO.dataWindow.xMin + 1,
+             uO = IO.dataWindow.yMax - IO.dataWindow.yMin + 1;
+           MO(TO, uO, DO.generateMipMaps, !1, (() => {
+             const MO = DO.Dp();
+             DO.format = IO.format, DO.type = OO.textureType, DO.invertY = !1, DO._gammaSpace = !IO.linearSpace, OO.byteArray && MO._uploadDataToTextureDirectly(DO, OO.byteArray, 0, 0, void 0, !0)
+           }))
+         })).catch((OO => {
+           TO.e.Error("Failed to load EXR texture: ", OO)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/385.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/385.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4)

#### 1. `bundles/bloxd.io/chunks/js/385.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/385.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/385.js#L4-L6)

```diff
-   55989: (ww, Pw, Uw) => {
-     Uw.r(Pw), Uw.d(Pw, {
-       _KTXTextureLoader: () => Ew
+   56215: (OO, DO, MO) => {
+     MO.d(DO, {
+       b: () => IO
```

#### 2. `bundles/bloxd.io/chunks/js/385.js` (Changed code · before: `L8-L47` → after: `L8-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4) · [After (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/385.js#L8-L14) · [Before (L8-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/385.js#L8-L47)

```diff
-     var Fw = Uw(42929);
-     class Dw {
-       constructor(ww, Pw) {
-         if (this.data = ww, this.isInvalid = !1, !Dw.IsValid(ww)) return this.isInvalid = !0, void Fw.b.Error("texture missing KTX identifier");
-         const Uw = Uint32Array.BYTES_PER_ELEMENT,
-           uw = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * Uw),
-           jw = 67305985 === uw.getUint32(0, !0);
-         return this.glType = uw.getUint32(1 * Uw, jw), this.glTypeSize = uw.getUint32(2 * Uw, jw), this.glFormat = uw.getUint32(3 * Uw, jw), this.glInternalFormat = uw.getUint32(4 * Uw, jw), this.glBaseInternalFormat = uw.getUint32(5 * Uw, jw), this.pixelWidth = uw.getUint32(6 *  … [truncated]
-       }
-       uploadLevels(ww, Pw) {
-         switch (this.loadType) {
-           case Dw.COMPRESSED_2D:
-             this._upload2DCompressedLevels(ww, Pw);
-           case Dw.TEX_2D:
-           case Dw.COMPRESSED_3D:
-           case Dw.TEX_3D:
- ... (24 more removed lines; see GitHub link above)
+     var TO = MO(43051);
+     const SO = "bakedVertexAnimation",
+       HO = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
+     TO.e.IncludesShadersStore[SO] || (TO.e.IncludesShadersStore[SO] = HO);
+     const IO = {
+       name: SO,
+       shader: HO
```

#### 3. `bundles/bloxd.io/chunks/js/385.js` (Changed code · before: `L49-L78` → after: `L16-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4) · [After (L16-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/385.js#L16-L27) · [Before (L49-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/385.js#L49-L78)

```diff
-     Dw.HEADER_LEN = 64, Dw.COMPRESSED_2D = 0, Dw.COMPRESSED_3D = 1, Dw.TEX_2D = 2, Dw.TEX_3D = 3;
-     class uw {
-       constructor(ww) {
-         this._pendingActions = new Array, this._workerInfos = ww.map((ww => ({
-           workerPromise: Promise.resolve(ww),
-           idle: !0
-         })))
-       }
-       dispose() {
-         for (const ww of this._workerInfos) ww.workerPromise.then((ww => {
-           ww.terminate()
-         }));
-         this._workerInfos.length = 0, this._pendingActions.length = 0
-       }
-       push(ww) {
-         this._executeOnIdleWorker(ww) || this._pendingActions.push(ww)
- ... (14 more removed lines; see GitHub link above)
+   },
+   56166: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => IO
+     });
+     var TO = MO(43051);
+     const SO = "bakedVertexAnimationDeclaration",
+       HO = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
+     TO.e.IncludesShadersStore[SO] || (TO.e.IncludesShadersStore[SO] = HO);
+     const IO = {
+       name: SO,
+       shader: HO
```

#### 4. `bundles/bloxd.io/chunks/js/385.js` (Changed code · before: `L80-L106` → after: `L29-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4) · [After (L29-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/385.js#L29-L40) · [Before (L80-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/385.js#L80-L106)

```diff
-     class jw extends uw {
-       constructor(ww, Pw) {
-         let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : jw.DefaultOptions;
-         super([]), this._maxWorkers = ww, this._createWorkerAsync = Pw, this._options = Uw
-       }
-       push(ww) {
-         if (!this._executeOnIdleWorker(ww))
-           if (this._workerInfos.length < this._maxWorkers) {
-             const Pw = {
-               workerPromise: this._createWorkerAsync(),
-               idle: !1
-             };
-             this._workerInfos.push(Pw), this._execute(Pw, ww)
-           } else this._pendingActions.push(ww)
-       }
-       _execute(ww, Pw) {
- ... (11 more removed lines; see GitHub link above)
+   },
+   56157: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => IO
+     });
+     var TO = MO(43051);
+     const SO = "bonesDeclaration",
+       HO = "#if NUM_BONE_INFLUENCERS>0\nattribute vec4 matricesIndices;attribute vec4 matricesWeights;\n#if NUM_BONE_INFLUENCERS>4\nattribute vec4 matricesIndicesExtra;attribute vec4 matricesWeightsExtra;\n#endif\n#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#ifdef BONETEXTURE\nunifor … [truncated]
+     TO.e.IncludesShadersStore[SO] || (TO.e.IncludesShadersStore[SO] = HO);
+     const IO = {
+       name: SO,
+       shader: HO
```

#### 5. `bundles/bloxd.io/chunks/js/385.js` (Changed code · before: `L108-L115` → after: `L42-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4) · [After (L42-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/385.js#L42-L53) · [Before (L108-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/385.js#L108-L115)

```diff
-     jw.DefaultOptions = {
-       idleTimeElapsedBeforeRelease: 1e3
-     };
-     var pw, ow, Lw, Kw = Uw(43206);
- 
-     function tw(ww, Pw) {
-       const Uw = Pw?.jsDecoderModule || KTX2DECODER;
-       ww && (ww.wasmBaseUrl && (Uw.Transcoder.WasmBaseUrl = ww.wasmBaseUrl), ww.wasmUASTCToASTC && (Uw.LiteTranscoder_UASTC_ASTC.WasmModuleURL = ww.wasmUASTCToASTC), ww.wasmUASTCToBC7 && (Uw.LiteTranscoder_UASTC_BC7.WasmModuleURL = ww.wasmUASTCToBC7), ww.wasmUASTCToRGBA_UNORM &&  … [truncated]
+   },
+   56206: (OO, DO, MO) => {
+     MO.d(DO, {
+       b: () => IO
+     });
+     var TO = MO(43051);
+     const SO = "bonesVertex",
+       HO = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nmat4 influence;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,matricesIndices[0])*matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluence+=readMatrixFromRawSampler(boneSampler … [truncated]
+     TO.e.IncludesShadersStore[SO] || (TO.e.IncludesShadersStore[SO] = HO);
+     const IO = {
+       name: SO,
+       shader: HO
```

#### 6. `bundles/bloxd.io/chunks/js/385.js` (Changed code · before: `L117-L302` → after: `L55-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4) · [After (L55-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/385.js#L55-L66) · [Before (L117-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/385.js#L117-L302)

```diff
- 
-     function ew(ww) {
-       let Pw;
-       "undefined" === typeof ww && "undefined" !== typeof KTX2DECODER && (ww = KTX2DECODER), onmessage = Uw => {
-         if (Uw.data) switch (Uw.data.action) {
-           case "init": {
-             const Fw = Uw.data.urls;
-             Fw && (Fw.jsDecoderModule && "undefined" === typeof ww && (importScripts(Fw.jsDecoderModule), ww = KTX2DECODER), tw(Fw)), Uw.data.wasmBinaries && tw(void 0, {
-               ...Uw.data.wasmBinaries,
-               jsDecoderModule: ww
-             }), Pw = new ww.KTX2Decoder, postMessage({
-               action: "init"
-             });
-             break
-           }
-           case "setDefaultDecoderOptions":
- ... (170 more removed lines; see GitHub link above)
+   },
+   56223: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => IO
+     });
+     var TO = MO(43051);
+     const SO = "clipPlaneVertex",
+       HO = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
+     TO.e.IncludesShadersStore[SO] || (TO.e.IncludesShadersStore[SO] = HO);
+     const IO = {
+       name: SO,
+       shader: HO
```

#### 7. `bundles/bloxd.io/chunks/js/385.js` (Changed code · before: `L304-L350` → after: `L68-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4) · [After (L68-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/385.js#L68-L171) · [Before (L304-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/385.js#L304-L350)

```diff
- 
-     function hw(ww) {
-       switch (ww) {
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
- ... (31 more removed lines; see GitHub link above)
+   },
+   56184: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => IO
+     });
+     var TO = MO(43051);
+     const SO = "clipPlaneVertexDeclaration",
+       HO = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
+     TO.e.IncludesShadersStore[SO] || (TO.e.IncludesShadersStore[SO] = HO);
+     const IO = {
+       name: SO,
+       shader: HO
+     }
+   },
+   56146: (OO, DO, MO) => {
+     MO.d(DO, {
+ ... (88 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/385.js` (Changed code · before: `L352-L420` → after: `L173-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4) · [After (L173-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/385.js#L173-L385) · [Before (L352-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/385.js#L352-L420)

```diff
-     Qw.URLConfig = {
-       jsDecoderModule: "https://cdn.babylonjs.com/babylon.ktx2Decoder.js",
-       wasmUASTCToASTC: null,
-       wasmUASTCToBC7: null,
-       wasmUASTCToRGBA_UNORM: null,
-       wasmUASTCToRGBA_SRGB: null,
-       wasmUASTCToR8_UNORM: null,
-       wasmUASTCToRG8_UNORM: null,
-       jsMSCTranscoder: null,
-       wasmMSCTranscoder: null,
-       wasmZSTDDecoder: null
-     }, Qw.DefaultNumWorkers = Qw.GetDefaultNumWorkers(), Qw.DefaultDecoderOptions = new class {
-       constructor() {
-         this._isDirty = !0, this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = !0, this._ktx2DecoderOptions = {}
-       }
-       get isDirty() {
- ... (53 more removed lines; see GitHub link above)
+   },
+   56245: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => IO
+     });
+     var TO = MO(43051);
+     const SO = "logDepthVertex",
+       HO = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
+     TO.e.IncludesShadersStore[SO] || (TO.e.IncludesShadersStore[SO] = HO);
+     const IO = {
+       name: SO,
+       shader: HO
+     }
+   },
+   56177: (OO, DO, MO) => {
+     MO.d(DO, {
+ ... (197 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/385.js` (Changed code · before: `L422-L451` → after: `L387-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4R387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4) · [After (L387-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/385.js#L387-L395) · [Before (L422-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/385.js#L422-L451)

```diff
-     class Ew {
-       constructor() {
-         this.supportCascades = !1
-       }
-       loadCubeData(ww, Pw, Uw, Fw) {
-         if (Array.isArray(ww)) return;
-         Pw._invertVScale = !Pw.invertY;
-         const uw = Pw.jW(),
-           jw = new Dw(ww, 6),
-           pw = hw(jw.glInternalFormat);
-         null !== pw ? (Pw.format = pw, Pw._useSRGBBuffer = uw._getUseSRGBBuffer(!0, !Pw.generateMipMaps), Pw._gammaSpace = !0) : Pw.format = jw.glInternalFormat;
-         const ow = jw.numberOfMipmapLevels > 1 && Pw.generateMipMaps;
-         uw._unpackFlipY(!0), jw.uploadLevels(Pw, Pw.generateMipMaps), Pw.width = jw.pixelWidth, Pw.height = jw.pixelHeight, uw._setCubeMapTextureParams(Pw, ow, jw.numberOfMipmapLevels - 1), Pw.isReady = !0, Pw.onLoadedObservable.notifyObservers(Pw), Pw.onLoadedObservable.clear(), … [truncated]
-       }
-       loadData(ww, Pw, Uw, uw) {
-         if (Dw.IsValid(ww)) {
- ... (14 more removed lines; see GitHub link above)
+     var UD = MO(56245);
+     const sD = "defaultVertexShader",
+       AD = "#define CUSTOM_VERTEX_EXTENSION\n#include<__decl__defaultVertex>\n#define CUSTOM_VERTEX_BEGIN\nattribute vec3 position;\n#ifdef NORMAL\nattribute vec3 normal;\n#endif\n#ifdef TANGENT\nattribute vec4 tangent;\n#endif\n#ifdef UV1\nattribute vec2 uv;\n#endif\n#include<uv … [truncated]
+     TO.e.ShadersStore[sD] || (TO.e.ShadersStore[sD] = AD);
+     const RD = [IO, aO, QO.d, LO.d, gO.b, PO, xO.d, XO.e, pO.e, wO.b, KO, UO.e, RO, yO, iO.e, YO.c, NO, qO, cO, mO, FO.b, vO, GO, nO.c, OD.b, DD.b, SD, uD, QD, zD, ED.c, PD.d, pD, wD.d, KD, UD.d];
+     for (const eD of RD) TO.e.IncludesShadersStore[eD.name] || (TO.e.IncludesShadersStore[eD.name] = eD.shader);
+     const jD = {
+       name: sD,
+       shader: AD
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/386.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/386.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cff)

#### 1. `bundles/bloxd.io/chunks/js/386.js` (Changed code · before: `L4-L6` → after: `L4-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cffR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cff) · [After (L4-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/386.js#L4-L33) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/386.js#L4-L6)

```diff
-   55991: (ww, Pw, Uw) => {
-     Uw.r(Pw), Uw.d(Pw, {
-       _TGATextureLoader: () => pw
+   56146: (OO, DO, MO) => {
+     MO.d(DO, {
+       b: () => IO
+     });
+     var TO = MO(43051);
+     MO(56130), MO(56137);
+     const SO = "defaultUboDeclaration",
+       HO = "layout(std140,column_major) uniform;uniform Material\n{vec4 diffuseLeftColor;vec4 diffuseRightColor;vec4 opacityParts;vec4 reflectionLeftColor;vec4 reflectionRightColor;vec4 refractionLeftColor;vec4 refractionRightColor;vec4 emissiveLeftColor;vec4 emissiveRightColor;v … [truncated]
+     TO.e.IncludesShadersStore[SO] || (TO.e.IncludesShadersStore[SO] = HO);
+     const IO = {
+       name: SO,
+       shader: HO
+     }
+   },
+   56177: (OO, DO, MO) => {
+     MO.d(DO, {
+ ... (14 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/386.js` (Changed code · before: `L8-L24` → after: `L35-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cffR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cff) · [After (L35-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/386.js#L35-L41) · [Before (L8-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/386.js#L8-L24)

```diff
-     var Fw = Uw(42929);
- 
-     function Dw(ww) {
-       let Pw = 0;
-       return {
-         id_length: ww[Pw++],
-         colormap_type: ww[Pw++],
-         image_type: ww[Pw++],
-         colormap_index: ww[Pw++] | ww[Pw++] << 8,
-         colormap_length: ww[Pw++] | ww[Pw++] << 8,
-         colormap_size: ww[Pw++],
-         origin: [ww[Pw++] | ww[Pw++] << 8, ww[Pw++] | ww[Pw++] << 8],
-         width: ww[Pw++] | ww[Pw++] << 8,
-         height: ww[Pw++] | ww[Pw++] << 8,
-         pixel_size: ww[Pw++],
-         flags: ww[17]
- ... (1 more removed lines; see GitHub link above)
+     var TO = MO(43051);
+     const SO = "meshUboDeclaration",
+       HO = "#ifdef WEBGL2\nuniform mat4 world;uniform float visibility;\n#else\nlayout(std140,column_major) uniform;uniform Mesh\n{mat4 world;float visibility;};\n#endif\n#define WORLD_UBO\n";
+     TO.e.IncludesShadersStore[SO] || (TO.e.IncludesShadersStore[SO] = HO);
+     const IO = {
+       name: SO,
+       shader: HO
```

#### 3. `bundles/bloxd.io/chunks/js/386.js` (Changed code · before: `L26-L85` → after: `L43-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cffR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cff) · [After (L43-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/386.js#L43-L54) · [Before (L26-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/386.js#L26-L85)

```diff
- 
-     function uw(ww, Pw) {
-       if (Pw.length < 19) return void Fw.b.Error("Unable to load TGA file - Not enough data to contain header");
-       let Uw = 18;
-       const uw = Dw(Pw);
-       if (uw.id_length + Uw > Pw.length) return void Fw.b.Error("Unable to load TGA file - Not enough data");
-       Uw += uw.id_length;
-       let pw, ow = !1,
-         Lw = !1,
-         Kw = !1;
-       switch (uw.image_type) {
-         case 9:
-           ow = !0;
-         case 1:
-           Lw = !0;
-           break;
- ... (44 more removed lines; see GitHub link above)
+   },
+   56130: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => IO
+     });
+     var TO = MO(43051);
+     const SO = "sceneUboDeclaration",
+       HO = "layout(std140,column_major) uniform;uniform Scene {mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nmat4 view;mat4 projection;vec4 vEyePosition;mat4 inverseProjection;};\n";
+     TO.e.IncludesShadersStore[SO] || (TO.e.IncludesShadersStore[SO] = HO);
+     const IO = {
+       name: SO,
+       shader: HO
```

#### 4. `bundles/bloxd.io/chunks/js/386.js` (Changed code · before: `L88-L156` → after: `L73-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cffR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cff) · [After (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/386.js#L73-L74) · [Before (L88-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/386.js#L88-L156)

```diff
-       GetTGAHeader: Dw,
-       UploadContent: uw,
-       _getImageData8bits: function(ww, Pw, Uw, Fw, Dw, uw, jw, pw, ow) {
-         const Lw = Uw,
-           Kw = Pw,
-           tw = ww.width,
-           ew = ww.height;
-         let Qw, hw, Ew, Zw = 0;
-         const gw = new Uint8Array(tw * ew * 4);
-         for (Ew = Fw; Ew !== uw; Ew += Dw)
-           for (hw = jw; hw !== ow; hw += pw, Zw++) Qw = Lw[Zw], gw[4 * (hw + tw * Ew) + 3] = 255, gw[4 * (hw + tw * Ew) + 2] = Kw[3 * Qw + 0], gw[4 * (hw + tw * Ew) + 1] = Kw[3 * Qw + 1], gw[4 * (hw + tw * Ew) + 0] = Kw[3 * Qw + 2];
-         return gw
-       },
-       _getImageData16bits: function(ww, Pw, Uw, Fw, Dw, uw, jw, pw, ow) {
-         const Lw = Uw,
-           Kw = ww.width,
- ... (53 more removed lines; see GitHub link above)
+       name: uO,
+       shader: kO
```

#### 5. `bundles/bloxd.io/chunks/js/386.js` (Changed code · before: `L158-L171` → after: `L76-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cffR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cff) · [After (L76-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/386.js#L76-L231) · [Before (L158-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/386.js#L158-L171)

```diff
-     class pw {
-       constructor() {
-         this.supportCascades = !1
-       }
-       loadCubeData() {
-         throw ".env not supported in Cube."
-       }
-       loadData(ww, Pw, Uw) {
-         const Fw = new Uint8Array(ww.buffer, ww.byteOffset, ww.byteLength),
-           jw = Dw(Fw);
-         Uw(jw.width, jw.height, Pw.generateMipMaps, !1, (() => {
-           uw(Pw, Fw)
-         }))
-       }
+     var QO = MO(56130),
+       LO = MO(56137),
+       gO = MO(56146),
+       zO = MO(56255),
+       EO = MO(56258);
+     const PO = "oitDeclaration",
+       xO = "#ifdef ORDER_INDEPENDENT_TRANSPARENCY\n#extension GL_EXT_draw_buffers : require\nlayout(location=0) out vec2 depth; \nlayout(location=1) out vec4 frontColor;layout(location=2) out vec4 backColor;\n#define MAX_DEPTH 99999.0\nhighp vec4 gl_FragColor;uniform sampler2D oi … [truncated]
+     TO.e.IncludesShadersStore[PO] || (TO.e.IncludesShadersStore[PO] = xO);
+     const XO = {
+       name: PO,
+       shader: xO
+     };
+     var pO = MO(56177),
+       wO = MO(56154);
+     const CO = "lightFragmentDeclaration",
+       ZO = "#ifdef LIGHT{X}\nuniform vec4 vLightData{X};uniform vec4 vLightDiffuse{X};\n#ifdef SPECULARTERM\nuniform vec4 vLightSpecular{X};\n#else\nvec4 vLightSpecular{X}=vec4(0.);\n#endif\n#ifdef SHADOW{X}\n#ifdef SHADOWCSM{X}\nuniform mat4 lightMatrix{X}[SHADOWCSMNUM_CASCADES{ … [truncated]
+ ... (140 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/387.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/387.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-466ec9dd30affa852e3572b52fd199a96ddff9a63822409c8f7e176bc8c100be)

#### 1. `bundles/bloxd.io/chunks/js/387.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-466ec9dd30affa852e3572b52fd199a96ddff9a63822409c8f7e176bc8c100beR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-466ec9dd30affa852e3572b52fd199a96ddff9a63822409c8f7e176bc8c100be) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/387.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/387.js#L4-L7)

```diff
-   56e3: (ww, Pw, Uw) => {
-     Uw.r(Pw), Uw.d(Pw, {
-       ReadExrDataAsync: () => eP,
-       _ExrTextureLoader: () => tP
+   56292: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => IO
```

#### 2. `bundles/bloxd.io/chunks/js/387.js` (Changed code · before: `L9-L771` → after: `L8-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-466ec9dd30affa852e3572b52fd199a96ddff9a63822409c8f7e176bc8c100beR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-466ec9dd30affa852e3572b52fd199a96ddff9a63822409c8f7e176bc8c100be) · [After (L8-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/387.js#L8-L145) · [Before (L9-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/387.js#L9-L771)

```diff
-     var Fw = Uw(42929),
-       Dw = Uw(43094),
-       uw = Uw(43175);
-     const jw = 4,
-       pw = 4,
-       ow = 1,
-       Lw = 2,
-       Kw = 8,
-       tw = 65536,
-       ew = tw >> 3,
-       Qw = 14,
-       hw = 65537,
-       Ew = 1 << Qw,
-       Zw = Ew - 1,
-       gw = 59,
-       Ww = 63,
- ... (747 more removed lines; see GitHub link above)
+     var TO = MO(43051);
+     const SO = "clipPlaneFragment",
+       HO = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
+     TO.e.IncludesShadersStore[SO] || (TO.e.IncludesShadersStore[SO] = HO);
+     const IO = {
+       name: SO,
+       shader: HO
+     }
+   },
+   56277: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => IO
+     });
+     var TO = MO(43051);
+     const SO = "clipPlaneFragmentDeclaration",
+       HO = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
+ ... (122 more added lines; see GitHub link above)
```
