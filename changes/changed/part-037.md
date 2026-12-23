# Changed — Bundle Modifications Report (Part 037 / 099)

- **Updated at**: `2026-12-24T01:04 JST`
- **Part**: `37 / 99` (**282** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 036](part-036.md) · [Part 038 →](part-038.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/357.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/357.js` (85 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca)

#### 59. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L1376-L1412` → after: `L880-L1037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L880-L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L880-L1037) · [Before (L1376-L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L1376-L1412)

```diff
-         const Mk = dk.entries.filter((kk => kk.kind !== Xk().ScriptElementKind.warning));
-         return {
-           from: jk,
-           options: Mk.map((Gk => {
-             var ck, xk, Hk, dk;
-             const Mk = null !== (ck = null === (xk = Gk.replacementSpan) || void 0 === xk ? void 0 : xk.start) && void 0 !== ck ? ck : jk,
-               nk = Gk.replacementSpan ? Gk.replacementSpan.start + Gk.replacementSpan.length : hk.pos,
-               ek = null !== (Hk = Gk.insertText) && void 0 !== Hk ? Hk : Gk.name;
-             let Uk;
-             const gk = () => (Uk || kk.getSourceFile(mk) !== Zk || (Uk = kk.languageService.getCompletionEntryDetails(mk, hk.pos, Gk.name, {}, Gk.source, {}, Gk.data)), Uk),
-               lk = {
-                 label: Gk.name,
-                 info: () => {
-                   var kk;
-                   const mk = Xk().displayPartsToString(null === (kk = gk()) || void 0 === kk ? void 0 : kk.documentation);
-                   return mk ? document.createTextNode(mk) : null
- ... (21 more removed lines; see GitHub link above)
+       })),
+       zV = iV.l.baseTheme({
+         ".cm-tooltip.cm-tooltip-autocomplete": {
+           "& > ul": {
+             fontFamily: "monospace",
+             whiteSpace: "nowrap",
+             overflow: "hidden auto",
+             maxWidth_fallback: "700px",
+             maxWidth: "min(700px, 95vw)",
+             minWidth: "250px",
+             maxHeight: "10em",
+             height: "100%",
+             listStyle: "none",
+             margin: 0,
+             padding: 0,
+             "& > li, & > completion-section": {
+ ... (142 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L1416-L1428` → after: `L1045-L1047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR1045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L1045-L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L1045-L1047) · [Before (L1416-L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L1416-L1428)

```diff
-     const YG = {
-       position: 80,
-       render(kk) {
-         const mk = wG.get(kk);
-         if (!mk) return null;
-         const Gk = document.createElement("span");
-         return Gk.className = "cm-completionDetail", Gk.textContent = mk.knownType.get(mk.typeKey) || "\xa0", mk.whenVisible(Gk, (() => {
-           const kk = mk.details();
-           if (kk) {
-             const Qk = Xk().displayPartsToString(kk.displayParts);
-             mk.knownType.set(mk.typeKey, Qk), Gk.textContent = Qk || "\xa0"
-           }
-         })), Gk
+     class hV {
+       constructor(VV, GV, FV) {
+         this.field = VV, this.from = GV, this.to = FV
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L1430` → after: `L1049-L1054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR1049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L1049-L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L1049-L1054) · [Before (L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L1430)

```diff
-     };
+       map(VV) {
+         let GV = VV.mapPos(this.from, -1, kV.q.TrackDel),
+           FV = VV.mapPos(this.to, 1, kV.q.TrackDel);
+         return null == GV || null == FV ? null : new hV(this.field, GV, FV)
+       }
+     }
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L1432-L1436` → after: `L1056-L1069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR1056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L1056-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L1056-L1069) · [Before (L1432-L1436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L1432-L1436)

```diff
-       constructor() {
-         this.callbacks = new WeakMap, this.observer = "undefined" === typeof IntersectionObserver ? void 0 : new IntersectionObserver((kk => {
-           for (const Qk of kk) {
-             var mk, Gk;
-             if (Qk.isIntersecting) null === (mk = this.observer) || void 0 === mk || mk.unobserve(Qk.target), null === (Gk = this.callbacks.get(Qk.target)) || void 0 === Gk || Gk()
+       constructor(VV, GV) {
+         this.lines = VV, this.fieldPositions = GV
+       }
+       instantiate(VV, GV) {
+         let FV = [],
+           kV = [GV],
+           iV = VV.doc.lineAt(GV),
+           fV = /^\s*/.exec(iV.text)[0];
+         for (let yV of this.lines) {
+           if (FV.length) {
+             let FV = fV,
+               iV = /^\t*/.exec(yV)[0].length;
+             for (let GV = 0; GV < iV; GV++) FV += VV.facet(lV.W);
+             kV.push(GV + FV.length - iV), yV = FV + yV.slice(iV)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L1438-L1439` → after: `L1071-L1076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR1071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L1071-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L1071-L1076) · [Before (L1438-L1439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L1438-L1439)

```diff
-         })), this.whenVisible = (kk, mk) => {
-           this.observer ? (this.callbacks.set(kk, mk), this.observer.observe(kk)) : mk()
+           FV.push(yV), GV += yV.length + 1
+         }
+         let KV = this.fieldPositions.map((VV => new hV(VV.field, kV[VV.line] + VV.from, kV[VV.line] + VV.to)));
+         return {
+           text: FV,
+           ranges: KV
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L1442-L1444` → after: `L1079-L1110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR1079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L1079-L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L1079-L1110) · [Before (L1442-L1444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L1442-L1444)

```diff
-       disconnect() {
-         var kk;
-         null === (kk = this.observer) || void 0 === kk || kk.disconnect()
+       static parse(VV) {
+         let GV, FV = [],
+           kV = [],
+           iV = [];
+         for (let lV of VV.split(/\r\n?|\n/)) {
+           for (; GV = /[#$]\{(?:(\d+)(?::([^{}]*))?|((?:\\[{}]|[^{}])*))\}/.exec(lV);) {
+             let VV = GV[1] ? +GV[1] : null,
+               fV = GV[2] || GV[3] || "",
+               KV = -1,
+               yV = fV.replace(/\\[{}]/g, (VV => VV[1]));
+             for (let GV = 0; GV < FV.length; GV++)(null != VV ? FV[GV].seq == VV : yV && FV[GV].name == yV) && (KV = GV);
+             if (KV < 0) {
+               let GV = 0;
+               for (; GV < FV.length && (null == VV || null != FV[GV].seq && FV[GV].seq < VV);) GV++;
+               FV.splice(GV, 0, {
+                 seq: VV,
+ ... (16 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L1447-L1472` → after: `L1113-L1121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR1113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L1113-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L1113-L1121) · [Before (L1447-L1472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L1447-L1472)

```diff
-     var KG = Gk(1322);
-     const bG = new Set(["(", "{", "[", "<"]),
-       tG = new Set([")", "}", "]", ">"]),
-       BG = {
-         text: "var(--codeTooltipText, white)",
-         parameterName: "var(--codeTooltipParameterName, orange)",
-         parameter: "var(--codeTooltipParameter, cyan)",
-         suffix: "var(--codeTooltipSuffix, pink)",
-         docs: "var(--codeTooltipDocs, gray)"
-       };
- 
-     function NG(kk) {
-       let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
- 
-       function Gk(kk, mk) {
-         let Gk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
- ... (10 more removed lines; see GitHub link above)
+     let VG = iV.d.widget({
+         widget: new class extends iV.w {
+           toDOM() {
+             let VV = document.createElement("span");
+             return VV.className = "cm-snippetFieldPosition", VV
+           }
+           ignoreEvent() {
+             return !1
+           }
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L1474` → after: `L1123-L1129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR1123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L1123-L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L1123-L1129) · [Before (L1474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L1474)

```diff
-         return Qk
+       }),
+       GG = iV.d.mark({
+         class: "cm-snippetField"
+       });
+     class FG {
+       constructor(VV, GV) {
+         this.ranges = VV, this.active = GV, this.deco = iV.d.set(VV.map((VV => (VV.from == VV.to ? VG : GG).range(VV.from, VV.to))), !0)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L1476-L1481` → after: `L1131-L1136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR1131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L1131-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L1131-L1136) · [Before (L1476-L1481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L1476-L1481)

```diff
-       const Qk = [];
-       if (Qk.push(...Gk(kk.prefixDisplayParts, BG.text)), kk.parameters.length > 0) {
-         Qk.push("\n");
-         for (let hk = 0; hk < kk.parameters.length; hk++) {
-           const ck = kk.parameters[hk];
-           Qk.push("\t"), Qk.push(...Gk(ck.displayParts, BG.parameter, null !== mk && hk !== mk)), Qk.push("\n")
+       map(VV) {
+         let GV = [];
+         for (let FV of this.ranges) {
+           let kV = FV.map(VV);
+           if (!kV) return null;
+           GV.push(kV)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L1486-L1492` → after: `L1144-L1158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR1144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L1144-L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L1144-L1158) · [Before (L1486-L1492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L1486-L1492)

```diff
-     var WG = function(kk) {
-       return kk[kk.VariableDefinedElsewhere = 2304] = "VariableDefinedElsewhere", kk[kk.DuplicateIdentifier = 2300] = "DuplicateIdentifier", kk
-     }(WG || {});
-     const VG = new Set([WG.DuplicateIdentifier]),
-       zG = new Set([WG.VariableDefinedElsewhere]),
-       AG = new Set([]),
-       yG = "/index.js";
+     const kG = kV.C.define({
+         map: (VV, GV) => VV && VV.map(GV)
+       }),
+       iG = kV.C.define(),
+       lG = kV.F.define({
+         create: () => null,
+         update(VV, GV) {
+           for (let FV of GV.effects) {
+             if (FV.is(kG)) return FV.value;
+             if (FV.is(iG) && VV) return new FG(VV.ranges, FV.value)
+           }
+           return VV && GV.docChanged && (VV = VV.map(GV.changes)), VV && GV.selection && !VV.selectionInsideField(GV.selection) && (VV = null), VV
+         },
+         provide: VV => iV.l.ZF.from(VV, (VV => VV ? VV.deco : iV.d.none))
+       });
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L1494-L1495` → after: `L1160-L1161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR1160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L1160-L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L1160-L1161) · [Before (L1494-L1495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L1494-L1495)

```diff
-     function FG(kk) {
-       return "/" + kk
+     function fG(VV, GV) {
+       return kV.k.create(VV.filter((VV => VV.field == GV)).map((VV => kV.k.range(VV.from, VV.to))))
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L1499-L1510` → after: `L1165-L1186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR1165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L1165-L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L1165-L1186) · [Before (L1499-L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L1499-L1510)

```diff
-       return !!kk && ((0, Ck.k)(kk) || (0, Ck.i)(kk))
-     }
- 
-     function rG(kk, mk, Gk) {
-       return () => {
-         let Qk = [...mk.languageService.getSemanticDiagnostics(Gk), ...mk.languageService.getSyntacticDiagnostics(Gk)];
-         return Qk = Qk.filter((kk => !(0, Lk.F)(kk.start) && !(0, Lk.F)(kk.length) && !VG.has(kk.code))), kk || (Qk = Qk.filter((kk => !zG.has(kk.code)))), Qk.map((kk => ({
-           from: kk.start,
-           to: kk.start + kk.length,
-           message: "string" === typeof kk.messageText ? kk.messageText : kk.messageText.messageText,
-           severity: AG.has(kk.code) ? "warning" : "error"
-         })))
+       let GV = QV.parse(VV);
+       return (VV, FV, iV, lV) => {
+         let {
+           text: fV,
+           ranges: KV
+         } = GV.instantiate(VV.state, iV), {
+           main: yV
+         } = VV.state.selection, IV = {
+           changes: {
+             from: iV,
+             to: lV == yV.from ? yV.to : lV,
+             insert: kV.J.of(fV)
+           },
+           scrollIntoView: !0,
+           annotations: FV ? [LV.of(FV), kV.N.userEvent.of("input.complete")] : void 0
+         };
+ ... (6 more added lines; see GitHub link above)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L1516-L1530` → after: `L1192-L1203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR1192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L1192-L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L1192-L1203) · [Before (L1516-L1530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L1516-L1530)

```diff
-         const Gk = document.createElement("div");
-         Gk.className = "CodeEditorTooltip";
-         let Qk = !1;
-         return queueMicrotask((() => {
-           Qk || (Hk.render((0, KG.jsx)(Mk.d, {
-             text: kk
-           }), Gk), mk.requestMeasure())
-         })), {
-           dom: Gk,
-           destroy() {
-             Qk = !0, queueMicrotask((() => {
-               Hk.unmountComponentAtNode(Gk)
-             }))
-           }
-         }
+         let {
+           state: FV,
+           dispatch: kV
+         } = GV, iV = FV.field(lG, !1);
+         if (!iV || VV < 0 && 0 == iV.active) return !1;
+         let lV = iV.active + VV,
+           fV = VV > 0 && !iV.ranges.some((GV => GV.field == lV + VV));
+         return kV(FV.update({
+           selection: fG(iV.ranges, lV),
+           effects: kG.of(fV ? null : new FG(iV.ranges, lV)),
+           scrollIntoView: !0
+         })), !0
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L1534-L1595` → after: `L1227-L1256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR1227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L1227-L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L1227-L1256) · [Before (L1534-L1595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L1534-L1595)

```diff
-     function kQ(kk, mk, Gk) {
-       return Qk => {
-         var hk;
-         if (!mk) return [];
-         const ck = null === (hk = Qk.selection.RM[0]) || void 0 === hk ? void 0 : hk.head;
-         if (void 0 === ck) return [];
-         const xk = kk.languageService.getSignatureHelpItems(Gk, ck, {});
-         if (!xk || !xk.items.length) return [];
-         const Hk = xk.applicableSpan.start - xk.items[0].prefixDisplayParts.map((kk => kk.text)).join("").length,
-           Jk = xk.applicableSpan.start,
-           dk = Qk.doc.lineAt(ck),
-           Zk = dk.from,
-           jk = Math.min(dk.to, ck);
-         let Mk, nk;
-         return Hk < Zk ? (Mk = Zk, nk = jk) : (Mk = Hk, nk = Jk), [{
-           pos: Mk,
- ... (46 more removed lines; see GitHub link above)
+     function MG(VV, GV) {
+       return {
+         ...GV,
+         apply: KG(VV)
+       }
+     }
+     const LG = iV.l.domEventHandlers({
+       mousedown(VV, GV) {
+         let FV, kV = GV.state.field(lG, !1);
+         if (!kV || null == (FV = GV.posAtCoords({
+             x: VV.clientX,
+             y: VV.clientY
+           }))) return !1;
+         let iV = kV.ranges.find((VV => VV.from <= FV && VV.to >= FV));
+         return !(!iV || iV.field == kV.active) && (GV.dispatch({
+           selection: fG(kV.ranges, iV.field),
+ ... (14 more added lines; see GitHub link above)
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L1597-L1610` → after: `L1258-L1267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR1258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L1258-L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L1258-L1267) · [Before (L1597-L1610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L1597-L1610)

```diff
-         const Jk = [];
-         for (const kk of ck.displayParts) Jk.push({
-           str: kk.text,
-           style: {
-             color: BG.text
-           }
-         });
-         if (ck.documentation) {
-           Jk.push("\n\n");
-           for (const kk of ck.documentation) Jk.push({
-             str: kk.text,
-             style: {
-               color: BG.docs
-             }
+       }),
+       eG = new class extends kV.B {};
+     eG.startSide = 1, eG.endSide = -1;
+     const gG = kV.F.define({
+       create: () => kV.z.empty,
+       update(VV, GV) {
+         if (VV = VV.map(GV.changes), GV.selection) {
+           let FV = GV.state.doc.lineAt(GV.selection.main.head);
+           VV = VV.update({
+             filter: VV => VV >= FV.from && VV <= FV.to
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L1613-L1618` → after: `L1270-L1273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR1270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L1270-L1273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L1270-L1273) · [Before (L1613-L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L1613-L1618)

```diff
-         return [{
-           pos: xk,
-           end: Hk,
-           above: !0,
-           create: sG(Jk)
-         }]
+         for (let FV of GV.effects) FV.is(RG) && (VV = VV.update({
+           add: [eG.range(FV.value, FV.value + 1)]
+         }));
+         return VV
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L1621-L1646` → after: `L1280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR1280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L1280) · [Before (L1621-L1646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L1621-L1646)

```diff
-     const GQ = {
-       indentSize: 4,
-       tabSize: 4,
-       newLineCharacter: "\n",
-       convertTabsToSpaces: !0,
-       insertSpaceAfterCommaDelimiter: !0,
-       insertSpaceAfterSemicolonInForStatements: !0,
-       insertSpaceBeforeAndAfterBinaryOperators: !0,
-       insertSpaceAfterKeywordsInControlFlowStatements: !0,
-       insertSpaceAfterFunctionKeywordForAnonymousFunctions: !0,
-       insertSpaceBeforeFunctionParenthesis: !1,
-       insertSpaceAfterOpeningAndBeforeClosingNonemptyParenthesis: !1,
-       insertSpaceAfterOpeningAndBeforeClosingNonemptyBrackets: !1,
-       insertSpaceAfterOpeningAndBeforeClosingNonemptyBraces: !0,
-       insertSpaceAfterOpeningAndBeforeClosingTemplateStringBraces: !1,
-       insertSpaceAfterOpeningAndBeforeClosingJsxExpressionBraces: !1,
- ... (10 more removed lines; see GitHub link above)
+     const wG = "()[]{}<>\xab\xbb\xbb\xab\uff3b\uff3d\uff5b\uff5d";
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L1649-L1778` → after: `L1283-L1302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR1283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L1283-L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L1283-L1302) · [Before (L1649-L1778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L1649-L1778)

```diff
-       let {
-         isLobbyCode: mk,
-         code: Gk,
-         onChange: Hk,
-         canEditCode: Mk,
-         setTemporaryMessage: ek,
-         onEscape: Lk,
-         showTooltips: zk,
-         lightMode: Ak,
-         collabState: Fk,
-         onRemoteDocChange: fk,
-         files: rk,
-         activePath: sk,
-         pluginName: mm,
-         pluginFile: Gm,
-         pluginSource: Qm,
- ... (114 more removed lines; see GitHub link above)
+       for (let GV = 0; GV < 16; GV += 2)
+         if (wG.charCodeAt(GV) == VV) return wG.charAt(GV + 1);
+       return (0, kV.gb)(VV < 128 ? VV : VV + 1)
+     }
+ 
+     function OG(VV, GV) {
+       return VV.languageDataAt("closeBrackets", GV)[0] || jG
+     }
+     const tG = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
+       qG = iV.l.inputHandler.of(((VV, GV, FV, iV) => {
+         if ((tG ? VV.composing : VV.compositionStarted) || VV.state.readOnly) return !1;
+         let lV = VV.state.selection.main;
+         if (iV.length > 2 || 2 == iV.length && 1 == (0, kV.T)((0, kV.R)(iV, 0)) || GV != lV.from || FV != lV.to) return !1;
+         let fV = function(VV, GV) {
+           let FV = OG(VV, VV.selection.main.head),
+             iV = FV.brackets || jG.brackets;
+ ... (4 more added lines; see GitHub link above)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L1780-L1808` → after: `L1304-L1390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR1304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L1304-L1390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L1304-L1390) · [Before (L1780-L1808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L1780-L1808)

```diff
-         }), !0
-       })), () => {
-         gm.current = null, Cm.current = null, cm(null)
-       })), [cm, mm]);
-       const Em = mk ? mm ? null : null !== sk && void 0 !== sk ? sk : qk.h : sm.c,
-         Ym = xm(gm, Em);
-       dm(gm, ek), (0, Pk.h)("FormatCode", (() => {
-         if (!jm || !gm.current || mm) return;
-         const {
-           zj: kk,
-           fsMap: Gk
-         } = jm, Qk = kk.getSourceFile(wm).getFullText();
-         let hk = 0;
-         if (mk && rk)
-           for (const [mk, Hk] of Object.entries(rk)) mk !== (null !== sk && void 0 !== sk ? sk : qk.h) && (hk += Hk.length);
-         const ck = function(kk, mk, Gk, Qk, hk) {
- ... (13 more removed lines; see GitHub link above)
+           return null
+         }(VV.state, iV);
+         return !!fV && (VV.dispatch(fV), !0)
+       })),
+       AG = [{
+         key: "Backspace",
+         run: VV => {
+           let {
+             state: GV,
+             dispatch: FV
+           } = VV;
+           if (GV.readOnly) return !1;
+           let iV = OG(GV, GV.selection.main.head).brackets || jG.brackets,
+             lV = null,
+             fV = GV.changeByRange((VV => {
+               if (VV.empty) {
+ ... (71 more added lines; see GitHub link above)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L1810-L1811` → after: `L1392-L1393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR1392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L1392-L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L1392-L1393) · [Before (L1810-L1811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L1810-L1811)

```diff
-             from: 0,
-             to: Qk.length,
+             from: GV.head,
+             to: GV.head + FV.length,
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L1814-L1875` → after: `L1396-L1440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR1396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L1396-L1440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L1396-L1440) · [Before (L1814-L1875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L1814-L1875)

```diff
-           selection: {
-             anchor: xk.length
-           }
-         }), aG(kk, wm, xk), Hk(xk))
-       }));
-       const Om = (0, xk.useMemo)((() => {
-         if (!jm) return [];
-         const {
-           zj: kk,
-           fsMap: Gk
-         } = jm;
-         ! function(kk, mk, Gk, Qk) {
-           if (kk.getSourceFile(Gk)) return;
-           const hk = Qk || "\n";
-           mk.set(Gk, hk), kk.createFile(Gk, hk)
-         }(kk, Gk, wm, (mm ? im.current : Lm.current) || "\n");
- ... (46 more removed lines; see GitHub link above)
+           range: kV.k.cursor(GV.head + FV.length)
+         } : iV = {
+           range: GV
+         }));
+       return iV ? null : VV.update(lV, {
+         scrollIntoView: !0,
+         userEvent: "input.type"
+       })
+     }
+ 
+     function BG(VV, GV, FV, iV) {
+       let fV = iV.stringPrefixes || jG.stringPrefixes,
+         KV = null,
+         yV = VV.changeByRange((iV => {
+           if (!iV.empty) return {
+             changes: [{
+ ... (29 more added lines; see GitHub link above)
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L1878-L2053` → after: `L1443-L1462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR1443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L1443-L1462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L1443-L1462) · [Before (L1878-L2053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L1878-L2053)

```diff
-           })];
-         var Jk;
-         mk && !mm && um && Hk.push((Jk = {
-           source: wk.d,
-           now: Date.now,
-           translate: pm,
-           plainWords: qm
-         }, [Sm.init((() => Dm(Jk))), am(Jk), Km(Jk)])), Hm && !mm && Hk.push(hG(mk ? null !== sk && void 0 !== sk ? sk : qk.h : sm.c, Jm)), Zm && !mm && Hk.push(uG(mk ? null !== sk && void 0 !== sk ? sk : qk.h : sm.c, {
-           errors: Im,
-           logs: Tm
-         }, Zm));
-         const dk = lm.current;
-         if (dk && !mm) {
-           Hk.push(... function(kk, mk, Gk, Qk, hk) {
-             let ck = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
-             const xk = (0, Ck.t)(Gk),
- ... (160 more removed lines; see GitHub link above)
+           } else {
+             if (FV && VV.sliceDoc(IV - 2 * GV.length, IV) == GV + GV && (yV = DG(VV, IV - 2 * GV.length, fV)) > -1 && mG(VV, yV)) return {
+               changes: {
+                 insert: GV + GV + GV + GV,
+                 from: IV
+               },
+               effects: RG.of(IV + GV.length),
+               range: kV.k.cursor(IV + GV.length)
+             };
+             if (VV.charCategorizer(IV)(dV) != kV.h.Word && DG(VV, IV, fV) > -1 && ! function(VV, GV, FV, kV) {
+                 let iV = (0, lV.ib)(VV).resolveInner(GV, -1),
+                   fV = kV.reduce(((VV, GV) => Math.max(VV, GV.length)), 0);
+                 for (let lV = 0; lV < 5; lV++) {
+                   let lV = VV.sliceDoc(iV.from, Math.min(iV.to, iV.from + FV.length + fV)),
+                     KV = lV.indexOf(FV);
+                   if (!KV || KV > -1 && kV.indexOf(lV.slice(0, KV)) > -1) {
+ ... (4 more added lines; see GitHub link above)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L2055-L2062` → after: `L1464-L1468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR1464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L1464-L1468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L1464-L1468) · [Before (L2055-L2062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L2055-L2062)

```diff
-                   })),
-                   hk = setInterval((() => {
-                     kk.dom.isConnected ? kk.dispatch({
-                       effects: Vk.of(Date.now())
-                     }) : clearInterval(hk)
-                   }), Bk);
-                 return () => {
-                   Dk.l.unsubscribe(Qk), clearInterval(hk)
+                     return !0
+                   }
+                   let yV = iV.to == GV && iV.parent;
+                   if (!yV) break;
+                   iV = yV
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L2064` → after: `L1470-L1477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR1470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L1470-L1477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L1470-L1477) · [Before (L2064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L2064)

```diff
-               }
+                 return !1
+               }(VV, IV, GV, fV)) return {
+               changes: {
+                 insert: GV + GV,
+                 from: IV
+               },
+               effects: RG.of(IV + GV.length),
+               range: kV.k.cursor(IV + GV.length)
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L2066-L2073` → after: `L1479-L1588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR1479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L1479-L1588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L1479-L1588) · [Before (L2066-L2073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L2066-L2073)

```diff
-           }(dk.docKey, dk.existingCursors);
-           Hk.push(...kk.extensions), Rm.current = kk.connect
-         } else Rm.current = null;
-         return Hk
-       }), [mk, jm, zk, nm, em, wm, sk, mm, Gm, Mk, Hm, Jm, Im, Tm, um, Zm]);
-       if (!jm || !Fk && !mm) return (0, KG.jsx)("div", {
-         className: "CodeEditorContent",
-         children: (0, KG.jsx)(lk.b, {})
+           }
+           return {
+             range: KV = iV
+           }
+         }));
+       return KV ? null : VV.update(yV, {
+         scrollIntoView: !0,
+         userEvent: "input.type"
+       })
+     }
+ 
+     function mG(VV, GV) {
+       let FV = (0, lV.ib)(VV).resolveInner(GV + 1);
+       return FV.parent && FV.from == GV
+     }
+ 
+ ... (94 more added lines; see GitHub link above)
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L2075-L2086` → after: `L1590-L1865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR1590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L1590-L1865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L1590-L1865) · [Before (L2075-L2086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L2075-L2086)

```diff
-       const bm = mm ? `plugin-${mm}-${null!==Gm&&void 0!==Gm?Gm:"index.ts"}` : Fk ? `collab-${Fk.clientID}` : `local-${mk}`;
-       return (0, KG.jsx)(ck.t, {
-         value: mm ? null !== Qm && void 0 !== Qm ? Qm : "" : Gk,
-         onChange: Hk,
-         extensions: Om,
-         className: "CodeEditorContent",
-         theme: Ak ? rm : "dark",
-         editable: Mk && !mm,
-         basicSetup: hQ,
-         onCreateEditor: kk => {
-           var mk;
-           gm.current = kk, Cm.current = null !== (mk = null === Fk || void 0 === Fk ? void 0 : Fk.clientID) && void 0 !== mk ? mk : null, Ym(kk), om.current && om.current(), Rm.current && (om.current = Rm.current(kk))
+ 
+     function IV() {
+       let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+       return [yV, fV.of(Object.assign({
+         generatedID: Math.floor(1e9 * Math.random()).toString(36)
+       }, VV))]
+     }
+ 
+     function dV(VV, GV) {
+       let {
+         version: FV,
+         unconfirmed: IV
+       } = VV.field(yV), {
+         clientID: dV
+       } = VV.facet(fV);
+       FV += GV.length;
+ ... (260 more added lines; see GitHub link above)
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L2088` → after: `L1867-L17227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR1867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L1867-L17227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/357.js#L1867-L17227) · [Before (L2088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/357.js#L2088)

```diff
-       }, bm)
+       }
+       setLookAhead(VV) {
+         return !(VV <= this.lookAhead) && (this.emitLookAhead(), this.lookAhead = VV, !0)
+       }
+       close() {
+         this.curContext && this.curContext.tracker.strict && this.emitContext(), this.lookAhead > 0 && this.emitLookAhead()
+       }
+     }
+     class lV {
+       constructor(VV, GV) {
+         this.tracker = VV, this.context = GV, this.hash = VV.strict ? VV.hash(GV) : 0
+       }
+     }
+     class fV {
+       constructor(VV) {
+         this.start = VV, this.state = VV.state, this.stack = VV.stack, this.base = this.stack.length
+ ... (15345 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/358.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/358.js` (209 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872)

#### 1. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L4)

```diff
-   54582: (kk, mk, Gk) => {
+   54460: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L7-L9` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L8-L11) · [Before (L7-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L7-L9)

```diff
-       f: () => Lm,
-       j: () => pm,
-       l: () => Jk,
+       ChangeSet: () => CV,
+       h: () => BG,
+       k: () => vV,
+       n: () => UG,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L11-L12` → after: `L13-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L13-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L13-L28) · [Before (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L11-L12)

```diff
-       s: () => dk,
-       w: () => nm
+       q: () => mV,
+       u: () => iG,
+       z: () => vG,
+       y: () => SG,
+       B: () => EG,
+       C: () => OG,
+       F: () => hV,
+       J: () => RV,
+       N: () => tG,
+       R: () => cV,
+       T: () => aV,
+       U: () => JG,
+       Y: () => VF,
+       $: () => TV,
+       db: () => GF,
+       gb: () => pV
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L14-L39` → after: `L30-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L30-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L30-L40) · [Before (L14-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L14-L39)

```diff
-     var Qk = Gk(54586),
-       hk = Gk(54588),
-       ck = Gk(54607);
-     class xk {
-       constructor(kk, mk, Gk, Qk) {
-         this.state = kk, this.pos = mk, this.explicit = Gk, this.view = Qk, this.abortListeners = [], this.abortOnDocChange = !1
-       }
-       tokenBefore(kk) {
-         let mk = (0, ck.jb)(this.state).resolveInner(this.pos, -1);
-         for (; mk && kk.indexOf(mk.name) < 0;) mk = mk.parent;
-         return mk ? {
-           from: mk.from,
-           to: this.pos,
-           text: this.state.sliceDoc(mk.from, this.pos),
-           type: mk.type
-         } : null
- ... (10 more removed lines; see GitHub link above)
+     let kV = [],
+       iV = [];
+ 
+     function lV(VV) {
+       if (VV < 768) return !1;
+       for (let GV = 0, FV = kV.length;;) {
+         let lV = GV + FV >> 1;
+         if (VV < kV[lV]) FV = lV;
+         else {
+           if (!(VV >= iV[lV])) return !0;
+           GV = lV + 1
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L41-L46` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L42) · [Before (L41-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L41-L46)

```diff
-       }
-       get aborted() {
-         return null == this.abortListeners
-       }
-       addEventListener(kk, mk, Gk) {
-         "abort" == kk && this.abortListeners && (this.abortListeners.push(mk), Gk && Gk.onDocChange && (this.abortOnDocChange = !0))
+         if (GV == FV) return !1
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L51-L54` → after: `L47-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L47-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L47-L52) · [Before (L51-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L51-L54)

```diff
-       let mk = Object.keys(kk).join(""),
-         Gk = /\w/.test(mk);
-       return Gk && (mk = mk.replace(/\w/g, "")), `[${Gk?"\\w":""}${mk.replace(/[^\w\s]/g,"\\$&")}]`
-     }
+       return VV >= 127462 && VV <= 127487
+     }(() => {
+       let VV = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7, … [truncated]
+       for (let GV = 0, FV = 0; GV < VV.length; GV++)(GV % 2 ? iV : kV).push(FV += VV[GV])
+     })();
+     const KV = 8205;
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L56-L80` → after: `L54-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L54-L55) · [Before (L56-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L56-L80)

```diff
-     function Jk(kk) {
-       let mk = kk.map((kk => "string" == typeof kk ? {
-           label: kk
-         } : kk)),
-         [Gk, Qk] = mk.every((kk => /^\w+$/.test(kk.label))) ? [/\w*$/, /\w+$/] : function(kk) {
-           let mk = Object.create(null),
-             Gk = Object.create(null);
-           for (let {
-               label: hk
-             }
-             of kk) {
-             mk[hk[0]] = !0;
-             for (let kk = 1; kk < hk.length; kk++) Gk[hk[kk]] = !0
-           }
-           let Qk = Hk(mk) + Hk(Gk) + "*$";
-           return [new RegExp("^" + Qk), new RegExp(Qk)]
- ... (9 more removed lines; see GitHub link above)
+     function yV(VV, GV) {
+       return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? IV : dV)(VV, GV, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L83-L87` → after: `L58-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L58-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L58-L73) · [Before (L83-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L83-L87)

```diff
-     function dk(kk, mk) {
-       return Gk => {
-         for (let mk = (0, ck.jb)(Gk.state).resolveInner(Gk.pos, -1); mk; mk = mk.parent) {
-           if (kk.indexOf(mk.name) > -1) return null;
-           if (mk.type.isTop) break
+     function IV(VV, GV, FV) {
+       if (GV == VV.length) return GV;
+       GV && MV(VV.charCodeAt(GV)) && LV(VV.charCodeAt(GV - 1)) && GV--;
+       let kV = XV(VV, GV);
+       for (GV += jV(kV); GV < VV.length;) {
+         let iV = XV(VV, GV);
+         if (kV == KV || iV == KV || FV && lV(iV)) GV += jV(iV), kV = iV;
+         else {
+           if (!fV(iV)) break;
+           {
+             let FV = 0,
+               kV = GV - 2;
+             for (; kV >= 0 && fV(XV(VV, kV));) FV++, kV -= 2;
+             if (FV % 2 == 0) break;
+             GV += 2
+           }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L92-L94` → after: `L78-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L78-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L78-L83) · [Before (L92-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L92-L94)

```diff
-     class Zk {
-       constructor(kk, mk, Gk, Qk) {
-         this.completion = kk, this.source = mk, this.match = Gk, this.score = Qk
+ 
+     function dV(VV, GV, FV) {
+       for (; GV > 0;) {
+         let kV = IV(VV, GV - 2, FV);
+         if (kV < GV) return kV;
+         GV--
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L98-L99` → after: `L88-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L88-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L88-L92) · [Before (L98-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L98-L99)

```diff
-     function jk(kk) {
-       return kk.selection.main.from
+     function XV(VV, GV) {
+       let FV = VV.charCodeAt(GV);
+       if (!LV(FV) || GV + 1 == VV.length) return FV;
+       let kV = VV.charCodeAt(GV + 1);
+       return MV(kV) ? kV - 56320 + (FV - 55296 << 10) + 65536 : FV
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L102-L107` → after: `L95-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L95-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L95-L96) · [Before (L102-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L102-L107)

```diff
-     function Mk(kk, mk) {
-       var Gk;
-       let {
-         source: Qk
-       } = kk, hk = mk && "^" != Qk[0], ck = "$" != Qk[Qk.length - 1];
-       return hk || ck ? new RegExp(`${hk?"^":""}(?:${Qk})${ck?"$":""}`, null !== (Gk = kk.flags) && void 0 !== Gk ? Gk : kk.ignoreCase ? "i" : "") : kk
+     function MV(VV) {
+       return VV >= 56320 && VV < 57344
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L111-L132` → after: `L99-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L99-L100) · [Before (L111-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L111-L132)

```diff
-     function ek(kk, mk, Gk, hk) {
-       let {
-         main: ck
-       } = kk.selection, xk = Gk - ck.from, Hk = hk - ck.from;
-       return {
-         ...kk.changeByRange((Jk => {
-           if (Jk != ck && Gk != hk && kk.sliceDoc(Jk.from + xk, Jk.from + Hk) != kk.sliceDoc(Gk, hk)) return {
-             range: Jk
-           };
-           let dk = kk.toText(mk);
-           return {
-             changes: {
-               from: Jk.from + xk,
-               to: hk == ck.from ? Jk.to : Jk.from + Hk,
-               insert: dk
-             },
- ... (6 more removed lines; see GitHub link above)
+     function LV(VV) {
+       return VV >= 55296 && VV < 56320
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L137-L139` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L104) · [Before (L137-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L137-L139)

```diff
-       if (!Array.isArray(kk)) return kk;
-       let mk = Xk.get(kk);
-       return mk || Xk.set(kk, mk = Jk(kk)), mk
+       return VV < 65536 ? 1 : 2
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L144-L154` → after: `L107-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L107-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L107-L109) · [Before (L144-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L144-L154)

```diff
-       constructor(kk) {
-         this.pattern = kk, this.chars = [], this.folded = [], this.any = [], this.precise = [], this.byWord = [], this.score = 0, this.matched = [];
-         for (let mk = 0; mk < kk.length;) {
-           let Gk = (0, Qk.O)(kk, mk),
-             hk = (0, Qk.S)(Gk);
-           this.chars.push(Gk);
-           let ck = kk.slice(mk, mk + hk),
-             xk = ck.toUpperCase();
-           this.folded.push((0, Qk.O)(xk == ck ? ck.toLowerCase() : xk, 0)), mk += hk
-         }
-         this.astral = kk.length != this.chars.length
+       lineAt(VV) {
+         if (VV < 0 || VV > this.length) throw new RangeError(`Invalid position ${VV} in document of length ${this.length}`);
+         return this.lineInner(VV, !1, 1, 0)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L156-L157` → after: `L111-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L111-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L111-L113) · [Before (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L156-L157)

```diff
-       ret(kk, mk) {
-         return this.score = kk, this.matched = mk, this
+       line(VV) {
+         if (VV < 1 || VV > this.lines) throw new RangeError(`Invalid line number ${VV} in ${this.lines}-line document`);
+         return this.lineInner(VV, !0, 1, 0)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L159-L205` → after: `L115-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L115-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L115-L118) · [Before (L159-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L159-L205)

```diff
-       match(kk) {
-         if (0 == this.pattern.length) return this.ret(-100, []);
-         if (kk.length < this.pattern.length) return null;
-         let {
-           chars: mk,
-           folded: Gk,
-           any: hk,
-           precise: ck,
-           byWord: xk
-         } = this;
-         if (1 == mk.length) {
-           let hk = (0, Qk.O)(kk, 0),
-             ck = (0, Qk.S)(hk),
-             xk = ck == kk.length ? 0 : -100;
-           if (hk == mk[0]);
-           else {
- ... (31 more removed lines; see GitHub link above)
+       replace(VV, GV, FV) {
+         [VV, GV] = AV(this, VV, GV);
+         let kV = [];
+         return this.decompose(0, VV, kV, 2), FV.length && FV.decompose(0, FV.length, kV, 3), this.decompose(GV, this.length, kV, 1), gV.from(kV, this.length - (GV - VV) + FV.length)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L207-L214` → after: `L120-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L120-L121) · [Before (L207-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L207-L214)

```diff
-       result(kk, mk, Gk) {
-         let hk = [],
-           ck = 0;
-         for (let xk of mk) {
-           let kk = xk + (this.astral ? (0, Qk.S)((0, Qk.O)(Gk, xk)) : 1);
-           ck && hk[ck - 1] == xk ? hk[ck - 1] = kk : (hk[ck++] = xk, hk[ck++] = kk)
-         }
-         return this.ret(kk - Gk.length, hk)
+       append(VV) {
+         return this.replace(this.length, this.length, VV)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L216-L219` → after: `L123-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L123-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L123-L127) · [Before (L216-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L216-L219)

```diff
-     }
-     class qk {
-       constructor(kk) {
-         this.pattern = kk, this.matched = [], this.score = 0, this.folded = kk.toLowerCase()
+       slice(VV) {
+         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
+         [VV, GV] = AV(this, VV, GV);
+         let FV = [];
+         return this.decompose(VV, GV, FV, 0), gV.from(FV, GV - VV)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L221-L225` → after: `L129-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L129-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L129-L139) · [Before (L221-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L221-L225)

```diff
-       match(kk) {
-         if (kk.length < this.pattern.length) return null;
-         let mk = kk.slice(0, this.pattern.length),
-           Gk = mk == this.pattern ? 0 : mk.toLowerCase() == this.folded ? -200 : null;
-         return null == Gk ? null : (this.matched = [0, mk.length], this.score = Gk + (kk.length == this.pattern.length ? 0 : -100), this)
+       eq(VV) {
+         if (VV == this) return !0;
+         if (VV.length != this.length || VV.lines != this.lines) return !1;
+         let GV = this.scanIdentical(VV, 1),
+           FV = this.length - this.scanIdentical(VV, -1),
+           kV = new oV(this),
+           iV = new oV(VV);
+         for (let lV = GV, fV = GV;;) {
+           if (kV.next(lV), iV.next(lV), lV = 0, kV.lineBreak != iV.lineBreak || kV.done != iV.done || kV.value != iV.value) return !1;
+           if (fV += kV.value.length, kV.done || fV >= FV) return !0
+         }
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L227-L276` → after: `L141-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L141-L142) · [Before (L227-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L227-L276)

```diff
-     }
-     const Ck = Qk.o.define({
-       combine: kk => (0, Qk.U)(kk, {
-         activateOnTyping: !0,
-         activateOnCompletion: () => !1,
-         activateOnTypingDelay: 100,
-         selectOnOpen: !0,
-         override: null,
-         closeOnBlur: !0,
-         maxRenderedOptions: 100,
-         defaultKeymap: !0,
-         tooltipClass: () => "",
-         optionClass: () => "",
-         aboveCursor: !1,
-         icons: !0,
-         addToOptions: [],
- ... (34 more removed lines; see GitHub link above)
+       iter() {
+         return new oV(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L278-L280` → after: `L144-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L144-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L144-L146) · [Before (L278-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L278-L280)

```diff
-       return {
-         style: `${Mk}: ${Hk/((mk.bottom-mk.top)/xk.offsetHeight)}px; max-width: ${Jk/((mk.right-mk.left)/xk.offsetWidth)}px`,
-         class: "cm-completionInfo-" + (jk ? dk ? "left-narrow" : "right-narrow" : Zk ? "left" : "right")
+       iterRange(VV) {
+         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
+         return new OV(this, VV, GV)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L282-L294` → after: `L148-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L148-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L148-L154) · [Before (L282-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L282-L294)

```diff
-     }
-     const Lk = Qk.C.define();
- 
-     function ik(kk, mk, Gk) {
-       if (kk <= Gk) return {
-         from: 0,
-         to: kk
-       };
-       if (mk < 0 && (mk = 0), mk <= kk >> 1) {
-         let kk = Math.floor(mk / Gk);
-         return {
-           from: kk * Gk,
-           to: (kk + 1) * Gk
+       iterLines(VV, GV) {
+         let FV;
+         if (null == VV) FV = this.iter();
+         else {
+           null == GV && (GV = this.lines + 1);
+           let kV = this.line(VV).from;
+           FV = this.iterRange(kV, Math.max(kV, GV == this.lines + 1 ? this.length : GV <= 1 ? 0 : this.line(GV - 1).to))
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L297-L300` → after: `L158-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L158-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L158-L168) · [Before (L297-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L297-L300)

```diff
-       let Qk = Math.floor((kk - mk) / Gk);
-       return {
-         from: kk - (Qk + 1) * Gk,
-         to: kk - Qk * Gk
+       toString() {
+         return this.sliceString(0)
+       }
+       toJSON() {
+         let VV = [];
+         return this.flatten(VV), VV
+       }
+       constructor() {}
+       static of (VV) {
+         if (0 == VV.length) throw new RangeError("A document must have at least one line");
+         return 1 != VV.length || VV[0] ? VV.length <= 32 ? new eV(VV) : gV.from(eV.split(VV, [])) : RV.empty
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L303-L365` → after: `L171-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L171-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L171-L178) · [Before (L303-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L303-L365)

```diff
-     class Ik {
-       constructor(kk, mk, Gk) {
-         this.view = kk, this.stateField = mk, this.applyCompletion = Gk, this.info = null, this.infoDestroy = null, this.placeInfoReq = {
-           read: () => this.measureInfo(),
-           write: kk => this.placeInfo(kk),
-           key: this
-         }, this.space = null, this.currentClass = "";
-         let Qk = kk.state.field(mk),
-           {
-             options: hk,
-             selected: ck
-           } = Qk.open,
-           xk = kk.state.facet(Ck);
-         this.optionContent = function(kk) {
-           let mk = kk.addToOptions.slice();
-           return kk.icons && mk.push({
- ... (47 more removed lines; see GitHub link above)
+     class eV extends RV {
+       constructor(VV) {
+         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(VV) {
+           let GV = -1;
+           for (let FV of VV) GV += FV.length + 1;
+           return GV
+         }(VV);
+         super(), this.text = VV, this.length = GV
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L367-L368` → after: `L180-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L180-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L180-L181) · [Before (L367-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L367-L368)

```diff
-       mount() {
-         this.updateSel()
+       get lines() {
+         return this.text.length
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L370-L373` → after: `L183-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L183-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L183-L184) · [Before (L370-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L370-L373)

```diff
-       showOptions(kk, mk) {
-         this.list && this.list.remove(), this.list = this.dom.appendChild(this.createListBox(kk, mk, this.range)), this.list.addEventListener("scroll", (() => {
-           this.info && this.view.requestMeasure(this.placeInfoReq)
-         }))
+       get children() {
+         return null
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L375-L385` → after: `L186-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L186-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L186-L191) · [Before (L375-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L375-L385)

```diff
-       update(kk) {
-         var mk;
-         let Gk = kk.state.field(this.stateField),
-           Qk = kk.startState.field(this.stateField);
-         if (this.updateTooltipClass(kk.state), Gk != Qk) {
-           let {
-             options: hk,
-             selected: ck,
-             disabled: xk
-           } = Gk.open;
-           Qk.open && Qk.open.options == hk || (this.range = ik(hk.length, ck, kk.state.facet(Ck).maxRenderedOptions), this.showOptions(hk, Gk.id)), this.updateSel(), xk != (null === (mk = Qk.open) || void 0 === mk ? void 0 : mk.disabled) && this.dom.classList.toggle("cm-tooltip-a … [truncated]
+       lineInner(VV, GV, FV, kV) {
+         for (let iV = 0;; iV++) {
+           let lV = this.text[iV],
+             fV = kV + lV.length;
+           if ((GV ? FV : fV) >= VV) return new qV(kV, fV, FV, lV);
+           kV = fV + 1, FV++
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L388-L393` → after: `L194-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L194-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L194-L221) · [Before (L388-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L388-L393)

```diff
-       updateTooltipClass(kk) {
-         let mk = this.tooltipClass(kk);
-         if (mk != this.currentClass) {
-           for (let kk of this.currentClass.split(" ")) kk && this.dom.classList.remove(kk);
-           for (let kk of mk.split(" ")) kk && this.dom.classList.add(kk);
-           this.currentClass = mk
+       decompose(VV, GV, FV, kV) {
+         let iV = VV <= 0 && GV >= this.length ? this : new eV(wV(this.text, VV, GV), Math.min(GV, this.length) - Math.max(0, VV));
+         if (1 & kV) {
+           let VV = FV.pop(),
+             GV = YV(iV.text, VV.text.slice(), 0, iV.length);
+           if (GV.length <= 32) FV.push(new eV(GV, VV.length + iV.length));
+           else {
+             let VV = GV.length >> 1;
+             FV.push(new eV(GV.slice(0, VV)), new eV(GV.slice(VV)))
+           }
+         } else FV.push(iV)
+       }
+       replace(VV, GV, FV) {
+         if (!(FV instanceof eV)) return super.replace(VV, GV, FV);
+         [VV, GV] = AV(this, VV, GV);
+         let kV = YV(this.text, YV(FV.text, wV(this.text, 0, VV)), GV),
+ ... (12 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L396-L397` → after: `L225-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L225-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L225-L226) · [Before (L396-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L396-L397)

```diff
-       positioned(kk) {
-         this.space = kk, this.info && this.view.requestMeasure(this.placeInfoReq)
+       flatten(VV) {
+         for (let GV of this.text) VV.push(GV)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L399-L417` → after: `L228-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L228-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L228-L229) · [Before (L399-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L399-L417)

```diff
-       updateSel() {
-         let kk = this.view.state.field(this.stateField),
-           mk = kk.open;
-         (mk.selected > -1 && mk.selected < this.range.from || mk.selected >= this.range.to) && (this.range = ik(mk.options.length, mk.selected, this.view.state.facet(Ck).maxRenderedOptions), this.showOptions(mk.options, kk.id));
-         let Gk = this.updateSelectedOption(mk.selected);
-         if (Gk) {
-           this.destroyInfo();
-           let {
-             completion: Qk
-           } = mk.options[mk.selected], {
-             info: ck
-           } = Qk;
-           if (!ck) return;
-           let xk = "string" === typeof ck ? document.createTextNode(ck) : ck(Qk);
-           if (!xk) return;
-           "then" in xk ? xk.then((mk => {
- ... (3 more removed lines; see GitHub link above)
+       scanIdentical() {
+         return 0
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L419-L430` → after: `L231-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L231-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L231-L235) · [Before (L419-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L419-L430)

```diff
-       addInfoPane(kk, mk) {
-         this.destroyInfo();
-         let Gk = this.info = document.createElement("div");
-         if (Gk.className = "cm-tooltip cm-completionInfo", Gk.id = "cm-completionInfo-" + Math.floor(65535 * Math.random()).toString(16), null != kk.nodeType) Gk.appendChild(kk), this.infoDestroy = null;
-         else {
-           let {
-             dom: mk,
-             destroy: Qk
-           } = kk;
-           Gk.appendChild(mk), this.infoDestroy = Qk || null
-         }
-         this.dom.appendChild(Gk), this.view.requestMeasure(this.placeInfoReq)
+       static split(VV, GV) {
+         let FV = [],
+           kV = -1;
+         for (let iV of VV) FV.push(iV), kV += iV.length + 1, 32 == FV.length && (GV.push(new eV(FV, kV)), FV = [], kV = -1);
+         return kV > -1 && GV.push(new eV(FV, kV)), GV
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L432-L440` → after: `L237-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L237-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L237-L241) · [Before (L432-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L432-L440)

```diff
-       updateSelectedOption(kk) {
-         let mk = null;
-         for (let Gk = this.list.firstChild, Qk = this.range.from; Gk; Gk = Gk.nextSibling, Qk++) "LI" == Gk.nodeName && Gk.id ? Qk == kk ? Gk.hasAttribute("aria-selected") || (Gk.setAttribute("aria-selected", "true"), mk = Gk) : Gk.hasAttribute("aria-selected") && (Gk.removeAttri … [truncated]
-         return mk && function(kk, mk) {
-           let Gk = kk.getBoundingClientRect(),
-             Qk = mk.getBoundingClientRect(),
-             hk = Gk.height / kk.offsetHeight;
-           Qk.top < Gk.top ? kk.scrollTop -= (Gk.top - Qk.top) / hk : Qk.bottom > Gk.bottom && (kk.scrollTop += (Qk.bottom - Gk.bottom) / hk)
-         }(this.list, mk), mk
+     }
+     class gV extends RV {
+       constructor(VV, GV) {
+         super(), this.children = VV, this.length = GV, this.lines = 0;
+         for (let FV of VV) this.lines += FV.lines
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L442-L456` → after: `L243-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L243-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L243-L249) · [Before (L442-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L442-L456)

```diff
-       measureInfo() {
-         let kk = this.dom.querySelector("[aria-selected]");
-         if (!kk || !this.info) return null;
-         let mk = this.dom.getBoundingClientRect(),
-           Gk = this.info.getBoundingClientRect(),
-           Qk = kk.getBoundingClientRect(),
-           hk = this.space;
-         if (!hk) {
-           let kk = this.dom.ownerDocument.documentElement;
-           hk = {
-             left: 0,
-             top: 0,
-             right: kk.clientWidth,
-             bottom: kk.clientHeight
-           }
+       lineInner(VV, GV, FV, kV) {
+         for (let iV = 0;; iV++) {
+           let lV = this.children[iV],
+             fV = kV + lV.length,
+             KV = FV + lV.lines - 1;
+           if ((GV ? KV : fV) >= VV) return lV.lineInner(VV, GV, FV, kV);
+           kV = fV + 1, FV = KV + 1
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L460-L461` → after: `L252-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L252-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L252-L261) · [Before (L460-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L460-L461)

```diff
-       placeInfo(kk) {
-         this.info && (kk ? (kk.style && (this.info.style.cssText = kk.style), this.info.className = "cm-tooltip cm-completionInfo " + (kk.class || "")) : this.info.style.cssText = "top: -1e6px")
+       decompose(VV, GV, FV, kV) {
+         for (let iV = 0, lV = 0; lV <= GV && iV < this.children.length; iV++) {
+           let fV = this.children[iV],
+             KV = lV + fV.length;
+           if (VV <= KV && GV >= lV) {
+             let iV = kV & ((lV <= VV ? 1 : 0) | (KV >= GV ? 2 : 0));
+             lV >= VV && KV <= GV && !iV ? FV.push(fV) : fV.decompose(VV - lV, GV - lV, FV, iV)
+           }
+           lV = KV + 1
+         }
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L463-L481` → after: `L263-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L263-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L263-L273) · [Before (L463-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L463-L481)

```diff
-       createListBox(kk, mk, Gk) {
-         const Qk = document.createElement("ul");
-         Qk.id = mk, Qk.setAttribute("role", "listbox"), Qk.setAttribute("aria-expanded", "true"), Qk.setAttribute("aria-label", this.view.state.phrase("Completions")), Qk.addEventListener("mousedown", (kk => {
-           kk.target == Qk && kk.preventDefault()
-         }));
-         let hk = null;
-         for (let ck = Gk.from; ck < Gk.to; ck++) {
-           let {
-             completion: xk,
-             match: Hk
-           } = kk[ck], {
-             section: Jk
-           } = xk;
-           if (Jk) {
-             let kk = "string" == typeof Jk ? Jk : Jk.name;
-             if (kk != hk && (ck > Gk.from || 0 == Gk.from))
- ... (3 more removed lines; see GitHub link above)
+       replace(VV, GV, FV) {
+         if ([VV, GV] = AV(this, VV, GV), FV.lines < this.lines)
+           for (let kV = 0, iV = 0; kV < this.children.length; kV++) {
+             let lV = this.children[kV],
+               fV = iV + lV.length;
+             if (VV >= iV && GV <= fV) {
+               let KV = lV.replace(VV - iV, GV - iV, FV),
+                 yV = this.lines - lV.lines + KV.lines;
+               if (KV.lines < yV >> 4 && KV.lines > yV >> 6) {
+                 let iV = this.children.slice();
+                 return iV[kV] = KV, new gV(iV, this.length - (GV - VV) + FV.length)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L484-L491` → after: `L279-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L279-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L279-L289) · [Before (L484-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L484-L491)

```diff
-           const dk = Qk.appendChild(document.createElement("li"));
-           dk.id = mk + "-" + ck, dk.setAttribute("role", "option");
-           let Zk = this.optionClass(xk);
-           Zk && (dk.className = Zk);
-           for (let kk of this.optionContent) {
-             let mk = kk(xk, this.view.state, this.view, Hk);
-             mk && dk.appendChild(mk)
-           }
+         return super.replace(VV, GV, FV)
+       }
+       sliceString(VV) {
+         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
+           FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
+         [VV, GV] = AV(this, VV, GV);
+         let kV = "";
+         for (let iV = 0, lV = 0; iV < this.children.length && lV <= GV; iV++) {
+           let fV = this.children[iV],
+             KV = lV + fV.length;
+           lV > VV && iV && (kV += FV), VV < KV && GV > lV && (kV += fV.sliceString(VV - lV, GV - lV, FV)), lV = KV + 1
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L493` → after: `L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L291) · [Before (L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L493)

```diff
-         return Gk.from && Qk.classList.add("cm-completionListIncompleteTop"), Gk.to < kk.length && Qk.classList.add("cm-completionListIncompleteBottom"), Qk
+         return kV
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L495-L496` → after: `L293-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L293-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L293-L306) · [Before (L495-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L495-L496)

```diff
-       destroyInfo() {
-         this.info && (this.infoDestroy && this.infoDestroy(), this.info.remove(), this.info = null)
+       flatten(VV) {
+         for (let GV of this.children) GV.flatten(VV)
+       }
+       scanIdentical(VV, GV) {
+         if (!(VV instanceof gV)) return 0;
+         let FV = 0,
+           [kV, iV, lV, fV] = GV > 0 ? [0, 0, this.children.length, VV.children.length] : [this.children.length - 1, VV.children.length - 1, -1, -1];
+         for (;; kV += GV, iV += GV) {
+           if (kV == lV || iV == fV) return FV;
+           let KV = this.children[kV],
+             yV = VV.children[iV];
+           if (KV != yV) return FV + KV.scanIdentical(yV, GV);
+           FV += KV.length + 1
+         }
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L498-L499` → after: `L308-L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L308-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L308-L336) · [Before (L498-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L498-L499)

```diff
-       destroy() {
-         this.destroyInfo()
+       static from(VV) {
+         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VV.reduce(((VV, GV) => VV + GV.length + 1), -1),
+           FV = 0;
+         for (let MV of VV) FV += MV.lines;
+         if (FV < 32) {
+           let FV = [];
+           for (let GV of VV) GV.flatten(FV);
+           return new eV(FV, GV)
+         }
+         let kV = Math.max(32, FV >> 5),
+           iV = kV << 1,
+           lV = kV >> 1,
+           fV = [],
+           KV = 0,
+           yV = -1,
+           IV = [];
+ ... (13 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L504` → after: `L341-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L341-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L341-L348) · [Before (L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L504)

```diff
-       return Gk => new Ik(Gk, kk, mk)
+       let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
+         kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
+       for (let iV = 0, lV = 0, fV = !0; lV < VV.length && iV <= kV; lV++) {
+         let KV = VV[lV],
+           yV = iV + KV.length;
+         yV >= FV && (yV > kV && (KV = KV.slice(0, kV - iV)), iV < FV && (KV = KV.slice(FV - iV)), fV ? (GV[GV.length - 1] += KV, fV = !1) : GV.push(KV)), iV = yV + 1
+       }
+       return GV
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L507-L508` → after: `L351-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L351-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L351-L352) · [Before (L507-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L507-L508)

```diff
-     function vk(kk) {
-       return 100 * (kk.boost || 0) + (kk.apply ? 10 : 0) + (kk.info ? 5 : 0) + (kk.type ? 1 : 0)
+     function wV(VV, GV, FV) {
+       return YV(VV, [""], GV, FV)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L511-L574` → after: `L356-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L356-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L356-L379) · [Before (L511-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L511-L574)

```diff
-       constructor(kk, mk, Gk, Qk, hk, ck) {
-         this.options = kk, this.attrs = mk, this.tooltip = Gk, this.timestamp = Qk, this.selected = hk, this.disabled = ck
-       }
-       setSelected(kk, mk) {
-         return kk == this.selected || kk >= this.options.length ? this : new Sk(this.options, wk(mk, kk), this.tooltip, this.timestamp, kk, this.disabled)
-       }
-       static build(kk, mk, Gk, Qk, hk, ck) {
-         if (Qk && !ck && kk.some((kk => kk.isPending))) return Qk.setDisabled();
-         let xk = function(kk, mk) {
-           let Gk = [],
-             Qk = null,
-             hk = null,
-             ck = kk => {
-               Gk.push(kk);
-               let {
-                 section: mk
- ... (48 more removed lines; see GitHub link above)
+       constructor(VV) {
+         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         this.dir = GV, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [VV], this.offsets = [GV > 0 ? 1 : (VV instanceof eV ? VV.text.length : VV.children.length) << 1]
+       }
+       nextInner(VV, GV) {
+         for (this.done = this.lineBreak = !1;;) {
+           let FV = this.nodes.length - 1,
+             kV = this.nodes[FV],
+             iV = this.offsets[FV],
+             lV = iV >> 1,
+             fV = kV instanceof eV ? kV.text.length : kV.children.length;
+           if (lV == (GV > 0 ? fV : 0)) {
+             if (0 == FV) return this.done = !0, this.value = "", this;
+             GV > 0 && this.offsets[FV - 1]++, this.nodes.pop(), this.offsets.pop()
+           } else if ((1 & iV) == (GV > 0 ? 0 : 1)) {
+             if (this.offsets[FV] += GV, 0 == VV) return this.lineBreak = !0, this.value = "\n", this;
+ ... (8 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L600-L601` → after: `L383-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L383-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L383-L385) · [Before (L600-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L600-L601)

```diff
-       setDisabled() {
-         return new Sk(this.options, this.attrs, this.tooltip, this.timestamp, this.selected, !0)
+       next() {
+         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+         return VV < 0 && (this.nextInner(-VV, -this.dir), VV = this.value.length), this.nextInner(VV, this.dir)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L606-L609` → after: `L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L390) · [Before (L606-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L606-L609)

```diff
-         this.active = kk, this.id = mk, this.open = Gk
-       }
-       static start() {
-         return new uk(Ek, "cm-ac-" + Math.floor(2e6 * Math.random()).toString(36), null)
+         this.value = "", this.done = !1, this.cursor = new oV(VV, GV > FV ? -1 : 1), this.pos = GV > FV ? VV.length : 0, this.from = Math.min(GV, FV), this.to = Math.max(GV, FV)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L611` → after: `L392-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L392-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L392-L396) · [Before (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L611)

```diff
-       update(kk) {
+       nextInner(VV, GV) {
+         if (GV < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
+         VV += Math.max(0, GV < 0 ? this.pos - this.to : this.from - this.pos);
+         let FV = GV < 0 ? this.pos - this.from : this.to - this.pos;
+         VV > FV && (VV = FV), FV -= VV;
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L613-L630` → after: `L398-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L398-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L398-L400) · [Before (L613-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L613-L630)

```diff
-           state: mk
-         } = kk, Gk = mk.facet(Ck), Qk = (Gk.override || mk.languageDataAt("autocomplete", jk(mk)).map(Uk)).map((mk => (this.active.find((kk => kk.source == mk)) || new Ok(mk, this.active.some((kk => 0 != kk.state)) ? 1 : 0)).update(kk, Gk)));
-         Qk.length == this.active.length && Qk.every(((kk, mk) => kk == this.active[mk])) && (Qk = this.active);
-         let hk = this.open,
-           ck = kk.effects.some((kk => kk.is(bk)));
-         hk && kk.docChanged && (hk = hk.map(kk.changes)), kk.selection || Qk.some((mk => mk.hasResult() && kk.changes.touchesRange(mk.from, mk.to))) || ! function(kk, mk) {
-           if (kk == mk) return !0;
-           for (let Gk = 0, Qk = 0;;) {
-             for (; Gk < kk.length && !kk[Gk].hasResult();) Gk++;
-             for (; Qk < mk.length && !mk[Qk].hasResult();) Qk++;
-             let hk = Gk == kk.length,
-               ck = Qk == mk.length;
-             if (hk || ck) return hk == ck;
-             if (kk[Gk++].result != mk[Qk++].result) return !1
-           }
-         }(Qk, this.active) || ck ? hk = Sk.build(Qk, mk, this.id, hk, Gk, ck) : hk && hk.disabled && !Qk.some((kk => kk.isPending)) && (hk = null), !hk && Qk.every((kk => !kk.isPending)) && Qk.some((kk => kk.hasResult())) && (Qk = Qk.map((kk => kk.hasResult() ? new Ok(kk.source,  … [truncated]
- ... (2 more removed lines; see GitHub link above)
+           value: kV
+         } = this.cursor.next(VV);
+         return this.pos += (kV.length + VV) * GV, this.value = kV.length <= FV ? kV : GV < 0 ? kV.slice(kV.length - FV) : kV.slice(0, FV), this.done = !this.value, this
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L632-L636` → after: `L402-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L402-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L402-L404) · [Before (L632-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L632-L636)

```diff
-       get tooltip() {
-         return this.open ? this.open.tooltip : null
-       }
-       get attrs() {
-         return this.open ? this.open.attrs : this.active.length ? Dk : ak
+       next() {
+         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+         return VV < 0 ? VV = Math.max(VV, this.from - this.pos) : VV > 0 && (VV = Math.min(VV, this.to - this.pos)), this.nextInner(VV, this.cursor.dir)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L638-L657` → after: `L406-L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L406-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L406-L407) · [Before (L638-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L638-L657)

```diff
-     }
-     const Dk = {
-         "aria-autocomplete": "list"
-       },
-       ak = {};
- 
-     function wk(kk, mk) {
-       let Gk = {
-         "aria-autocomplete": "list",
-         "aria-haspopup": "listbox",
-         "aria-controls": kk
-       };
-       return mk > -1 && (Gk["aria-activedescendant"] = kk + "-" + mk), Gk
-     }
-     const Ek = [];
- 
- ... (4 more removed lines; see GitHub link above)
+       get lineBreak() {
+         return this.cursor.lineBreak && "" != this.value
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L663-L685` → after: `L411-L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L411-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L411-L412) · [Before (L663-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L663-L685)

```diff
-       constructor(kk, mk) {
-         let Gk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         this.source = kk, this.state = mk, this.explicit = Gk
-       }
-       hasResult() {
-         return !1
-       }
-       get isPending() {
-         return 1 == this.state
-       }
-       update(kk, mk) {
-         let Gk = Yk(kk, mk),
-           Qk = this;
-         (8 & Gk || 16 & Gk && this.touches(kk)) && (Qk = new Ok(Qk.source, 0)), 4 & Gk && 0 == Qk.state && (Qk = new Ok(this.source, 1)), Qk = Qk.updateFor(kk, Gk);
-         for (let hk of kk.effects)
-           if (hk.is(gk)) Qk = new Ok(Qk.source, 1, hk.value);
- ... (7 more removed lines; see GitHub link above)
+       constructor(VV) {
+         this.inner = VV, this.afterBreak = !0, this.value = "", this.done = !1
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L687-L688` → after: `L414-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L414-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L414-L421) · [Before (L687-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L687-L688)

```diff
-       map(kk) {
-         return this
+       next() {
+         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           {
+             done: GV,
+             lineBreak: FV,
+             value: kV
+           } = this.inner.next(VV);
+         return GV && this.afterBreak ? (this.value = "", this.afterBreak = !1) : GV ? (this.done = !0, this.value = "") : FV ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = kV, this.afterBreak = !1), this
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L690-L691` → after: `L423-L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L423-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L423-L424) · [Before (L690-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L690-L691)

```diff
-       touches(kk) {
-         return kk.changes.touchesRange(jk(kk.state))
+       get lineBreak() {
+         return !1
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L694-L719` → after: `L427-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L427-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L427-L434) · [Before (L694-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L694-L719)

```diff
-     class Kk extends Ok {
-       constructor(kk, mk, Gk, Qk, hk, ck) {
-         super(kk, 3, mk), this.limit = Gk, this.result = Qk, this.from = hk, this.to = ck
-       }
-       hasResult() {
-         return !0
-       }
-       updateFor(kk, mk) {
-         var Gk;
-         if (!(3 & mk)) return this.map(kk.changes);
-         let Qk = this.result;
-         Qk.map && !kk.changes.empty && (Qk = Qk.map(Qk, kk.changes));
-         let hk = kk.changes.mapPos(this.from),
-           ck = kk.changes.mapPos(this.to, 1),
-           Hk = jk(kk.state);
-         if (Hk > ck || !Qk || 2 & mk && (jk(kk.startState) == this.from || Hk < this.limit)) return new Ok(this.source, 4 & mk ? 1 : 0);
- ... (10 more removed lines; see GitHub link above)
+     "undefined" != typeof Symbol && (RV.prototype[Symbol.iterator] = function() {
+       return this.iter()
+     }, oV.prototype[Symbol.iterator] = OV.prototype[Symbol.iterator] = tV.prototype[Symbol.iterator] = function() {
+       return this
+     });
+     class qV {
+       constructor(VV, GV, FV, kV) {
+         this.from = VV, this.to = GV, this.number = FV, this.text = kV
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L721-L722` → after: `L436-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L436-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L436-L437) · [Before (L721-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L721-L722)

```diff
-       touches(kk) {
-         return kk.changes.touchesRange(this.from, this.to)
+       get length() {
+         return this.to - this.from
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L725-L732` → after: `L440-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L440-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L440-L443) · [Before (L725-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L725-L732)

```diff
-     const bk = Qk.C.define({
-         map: (kk, mk) => kk.map((kk => kk.map(mk)))
-       }),
-       tk = Qk.G.define({
-         create: () => uk.start(),
-         update: (kk, mk) => kk.update(mk),
-         provide: kk => [hk.Z.from(kk, (kk => kk.tooltip)), hk.d.contentAttributes.from(kk, (kk => kk.attrs))]
-       });
+ 
+     function AV(VV, GV, FV) {
+       return [GV = Math.max(0, Math.min(VV.length, GV)), Math.max(GV, Math.min(VV.length, FV))]
+     }
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L735-L740` → after: `L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L446) · [Before (L735-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L735-L740)

```diff
-       const Gk = mk.completion.apply || mk.completion.label;
-       let Qk = kk.state.field(tk).active.find((kk => kk.source == mk.source));
-       return Qk instanceof Kk && ("string" == typeof Gk ? kk.dispatch({
-         ...ek(kk.state, Gk, Qk.from, Qk.to),
-         annotations: nk.of(mk.completion)
-       }) : Gk(kk, mk.completion, Qk.from, Qk.to), !0)
+       return yV(VV, GV, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L744-L14266` → after: `L449-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L449-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L449-L456) · [Before (L744-L14266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L744-L14266)

```diff
-     function Wk(kk) {
-       let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "option";
-       return Gk => {
-         let Qk = Gk.state.field(tk, !1);
-         if (!Qk || !Qk.open || Qk.open.disabled || Date.now() - Qk.open.timestamp < Gk.state.facet(Ck).interactionDelay) return !1;
-         let ck, xk = 1;
-         "page" == mk && (ck = (0, hk.v)(Gk, Qk.open.tooltip)) && (xk = Math.max(2, Math.floor(ck.dom.offsetHeight / ck.dom.querySelector("li").offsetHeight) - 1));
-         let {
-           length: Hk
-         } = Qk.open.options, Jk = Qk.open.selected > -1 ? Qk.open.selected + xk * (kk ? 1 : -1) : kk ? 0 : Hk - 1;
-         return Jk < 0 ? Jk = "page" == mk ? 0 : Hk - 1 : Jk >= Hk && (Jk = "page" == mk ? Hk - 1 : 0), Gk.dispatch({
-           effects: Lk.of(Jk)
-         }), !0
-       }
-     }
-     const Vk = kk => !!kk.state.field(tk, !1) && (kk.dispatch({
- ... (13507 more removed lines; see GitHub link above)
+     function cV(VV, GV) {
+       let FV = VV.charCodeAt(GV);
+       if (!((kV = FV) >= 55296 && kV < 56320) || GV + 1 == VV.length) return FV;
+       var kV;
+       let iV = VV.charCodeAt(GV + 1);
+       return function(VV) {
+         return VV >= 56320 && VV < 57344
+       }(iV) ? iV - 56320 + (FV - 55296 << 10) + 65536 : FV
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L14269-L14283` → after: `L459-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L459-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L459-L460) · [Before (L14269-L14283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L14269-L14283)

```diff
-     function gk(kk, mk, Gk, Qk) {
-       switch (kk) {
-         case -2:
-           return Gk < mk;
-         case -1:
-           return Qk >= mk && Gk < mk;
-         case 0:
-           return Gk < mk && Qk > mk;
-         case 1:
-           return Gk <= mk && Qk > mk;
-         case 2:
-           return Qk > mk;
-         case 4:
-           return !0
-       }
+     function pV(VV) {
+       return VV <= 65535 ? String.fromCharCode(VV) : (VV -= 65536, String.fromCharCode(55296 + (VV >> 10), 56320 + (1023 & VV)))
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L14286-L14299` → after: `L463-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L463-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L463-L464) · [Before (L14286-L14299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L14286-L14299)

```diff
-     function lk(kk, mk, Gk, Qk) {
-       for (var hk; kk.from == kk.to || (Gk < 1 ? kk.from >= mk : kk.from > mk) || (Gk > -1 ? kk.to <= mk : kk.to < mk);) {
-         let mk = !Qk && kk instanceof qk && kk.index < 0 ? null : kk.parent;
-         if (!mk) return kk;
-         kk = mk
-       }
-       let ck = Qk ? 0 : nk.IgnoreOverlays;
-       if (Qk)
-         for (let xk = kk, Hk = xk.parent; Hk; xk = Hk, Hk = xk.parent) xk instanceof qk && xk.index < 0 && (null === (hk = Hk.enter(mk, Gk, ck)) || void 0 === hk ? void 0 : hk.from) != xk.from && (kk = Hk);
-       for (;;) {
-         let Qk = kk.enter(mk, Gk, ck);
-         if (!Qk) return kk;
-         kk = Qk
-       }
+     function aV(VV) {
+       return VV < 65536 ? 1 : 2
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L14302-L14316` → after: `L471-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L471-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L471-L472) · [Before (L14302-L14316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L14302-L14316)

```diff
-       cursor() {
-         return new Tk(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)
-       }
-       getChild(kk) {
-         let mk = Ck(this, kk, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null);
-         return mk.length ? mk[0] : null
-       }
-       getChildren(kk) {
-         return Ck(this, kk, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
-       }
-       resolve(kk) {
-         return lk(this, kk, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !1)
-       }
-       resolveInner(kk) {
-         return lk(this, kk, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !0)
+       constructor(VV) {
+         this.sections = VV
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L14318-L14319` → after: `L474-L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L474-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L474-L477) · [Before (L14318-L14319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L14318-L14319)

```diff
-       matchContext(kk) {
-         return Rk(this.parent, kk)
+       get length() {
+         let VV = 0;
+         for (let GV = 0; GV < this.sections.length; GV += 2) VV += this.sections[GV];
+         return VV
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L14321-L14327` → after: `L479-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L479-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L479-L483) · [Before (L14321-L14327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L14321-L14327)

```diff
-       enterUnfinishedNodesBefore(kk) {
-         let mk = this.childBefore(kk),
-           Gk = this;
-         for (; mk;) {
-           let kk = mk.lastChild;
-           if (!kk || kk.to != mk.to) break;
-           kk.type.isError && kk.from == kk.to ? (Gk = mk, mk = kk.prevSibling) : mk = kk
+       get newLength() {
+         let VV = 0;
+         for (let GV = 0; GV < this.sections.length; GV += 2) {
+           let FV = this.sections[GV + 1];
+           VV += FV < 0 ? this.sections[GV] : FV
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L14331-L14349` → after: `L487-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L487-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L487-L488) · [Before (L14331-L14349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L14331-L14349)

```diff
-       get node() {
-         return this
-       }
-       get next() {
-         return this.parent
-       }
-     }
-     class qk extends pk {
-       constructor(kk, mk, Gk, Qk) {
-         super(), this._tree = kk, this.from = mk, this.index = Gk, this._parent = Qk
-       }
-       get type() {
-         return this._tree.type
-       }
-       get name() {
-         return this._tree.type.name
- ... (3 more removed lines; see GitHub link above)
+       get empty() {
+         return 0 == this.sections.length || 2 == this.sections.length && this.sections[1] < 0
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L14351-L14373` → after: `L490-L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L490-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L490-L494) · [Before (L14351-L14373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L14351-L14373)

```diff
-       nextChild(kk, mk, Gk, Qk) {
-         let hk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
-         for (let ck = this;;) {
-           for (let {
-               children: xk,
-               positions: Jk
-             } = ck._tree, dk = mk > 0 ? xk.length : -1; kk != dk; kk += mk) {
-             let dk, Zk = xk[kk],
-               jk = Jk[kk] + ck.from;
-             if (hk & nk.EnterBracketed && Zk instanceof ek && (dk = Hk.get(Zk)) && !dk.overlay && dk.bracketed && Gk >= jk && Gk <= jk + Zk.length || gk(Qk, Gk, jk, jk + Zk.length))
-               if (Zk instanceof Uk) {
-                 if (hk & nk.ExcludeBuffers) continue;
-                 let xk = Zk.findChild(0, Zk.buffer.length, mk, Gk - jk, Qk);
-                 if (xk > -1) return new Lk(new Pk(ck, Zk, kk, jk), null, xk)
-               } else if (hk & nk.IncludeAnonymous || !Zk.type.isAnonymous || vk(Zk)) {
-               let xk;
- ... (7 more removed lines; see GitHub link above)
+       iterGaps(VV) {
+         for (let GV = 0, FV = 0, kV = 0; GV < this.sections.length;) {
+           let iV = this.sections[GV++],
+             lV = this.sections[GV++];
+           lV < 0 ? (VV(FV, kV, iV), kV += iV) : kV += lV, FV += iV
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L14376-L14377` → after: `L497-L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L497-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L497-L498) · [Before (L14376-L14377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L14376-L14377)

```diff
-       get firstChild() {
-         return this.nextChild(0, 1, 0, 4)
+       iterChangedRanges(VV) {
+         EV(this, VV, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L14379-L14383` → after: `L500-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L500-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L500-L507) · [Before (L14379-L14383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L14379-L14383)

```diff
-       get lastChild() {
-         return this.nextChild(this._tree.children.length - 1, -1, 0, 4)
-       }
-       childAfter(kk) {
-         return this.nextChild(0, 1, kk, 2)
+       get invertedDesc() {
+         let VV = [];
+         for (let GV = 0; GV < this.sections.length;) {
+           let FV = this.sections[GV++],
+             kV = this.sections[GV++];
+           kV < 0 ? VV.push(FV, kV) : VV.push(kV, FV)
+         }
+         return new DV(VV)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L14385-L14386` → after: `L509-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L509-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L509-L510) · [Before (L14385-L14386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L14385-L14386)

```diff
-       childBefore(kk) {
-         return this.nextChild(this._tree.children.length - 1, -1, kk, -2)
+       composeDesc(VV) {
+         return this.empty ? VV : VV.empty ? this : rV(this, VV)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L14388-L14389` → after: `L512-L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L512-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L512-L514) · [Before (L14388-L14389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L14388-L14389)

```diff
-       prop(kk) {
-         return this._tree.prop(kk)
+       mapDesc(VV) {
+         let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         return VV.empty ? this : uV(this, VV, GV)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L14391-L14401` → after: `L516-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L516-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L516-L533) · [Before (L14391-L14401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L14391-L14401)

```diff
-       enter(kk, mk) {
-         let Gk, Qk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         if (!(Qk & nk.IgnoreOverlays) && (Gk = Hk.get(this._tree)) && Gk.overlay) {
-           let hk = kk - this.from,
-             ck = Qk & nk.EnterBracketed && Gk.bracketed;
-           for (let {
-               from: kk,
-               to: Qk
-             }
-             of Gk.overlay)
-             if ((mk > 0 || ck ? kk <= hk : kk < hk) && (mk < 0 || ck ? Qk >= hk : Qk > hk)) return new qk(Gk.tree, Gk.overlay[0].from + this.from, -1, this)
+       mapPos(VV) {
+         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
+           FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mV.Simple,
+           kV = 0,
+           iV = 0;
+         for (let lV = 0; lV < this.sections.length;) {
+           let fV = this.sections[lV++],
+             KV = this.sections[lV++],
+             yV = kV + fV;
+           if (KV < 0) {
+             if (yV > VV) return iV + (VV - kV);
+             iV += fV
+           } else {
+             if (FV != mV.Simple && yV >= VV && (FV == mV.TrackDel && kV < VV && yV > VV || FV == mV.TrackBefore && kV < VV || FV == mV.TrackAfter && yV > VV)) return null;
+             if (yV > VV || yV == VV && GV < 0 && !fV) return VV == kV || GV < 0 ? iV : iV + KV;
+             iV += KV
+ ... (2 more added lines; see GitHub link above)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L14403-L14407` → after: `L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L535) · [Before (L14403-L14407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L14403-L14407)

```diff
-         return this.nextChild(0, 1, kk, mk, Qk)
-       }
-       nextSignificantParent() {
-         let kk = this;
-         for (; kk.type.isAnonymous && kk._parent;) kk = kk._parent;
+         if (VV > kV) throw new RangeError(`Position ${VV} is out of range for changeset of length ${kV}`);
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L14410-L14423` → after: `L538-L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L538-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L538-L545) · [Before (L14410-L14423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L14410-L14423)

```diff
-       get parent() {
-         return this._parent ? this._parent.nextSignificantParent() : null
-       }
-       get nextSibling() {
-         return this._parent && this.index >= 0 ? this._parent.nextChild(this.index + 1, 1, 0, 4) : null
-       }
-       get prevSibling() {
-         return this._parent && this.index >= 0 ? this._parent.nextChild(this.index - 1, -1, 0, 4) : null
-       }
-       get tree() {
-         return this._tree
-       }
-       toTree() {
-         return this._tree
+       touchesRange(VV) {
+         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VV;
+         for (let FV = 0, kV = 0; FV < this.sections.length && kV <= GV;) {
+           let iV = kV + this.sections[FV++];
+           if (this.sections[FV++] >= 0 && kV <= GV && iV >= VV) return !(kV < VV && iV > GV) || "cover";
+           kV = iV
+         }
+         return !1
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L14426` → after: `L548-L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L548-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L548-L554) · [Before (L14426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L14426)

```diff
-         return this._tree.toString()
+         let VV = "";
+         for (let GV = 0; GV < this.sections.length;) {
+           let FV = this.sections[GV++],
+             kV = this.sections[GV++];
+           VV += (VV ? " " : "") + FV + (kV >= 0 ? ":" + kV : "")
+         }
+         return VV
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L14428-L14439` → after: `L556-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L556-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L556-L557) · [Before (L14428-L14439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L14428-L14439)

```diff
-     }
- 
-     function Ck(kk, mk, Gk, Qk) {
-       let hk = kk.cursor(),
-         ck = [];
-       if (!hk.firstChild()) return ck;
-       if (null != Gk)
-         for (let xk = !1; !xk;)
-           if (xk = hk.type.is(Gk), !hk.nextSibling()) return ck;
-       for (;;) {
-         if (null != Qk && hk.type.is(Qk)) return ck;
-         if (hk.type.is(mk) && ck.push(hk.node), !hk.nextSibling()) return null == Qk ? ck : []
+       toJSON() {
+         return this.sections
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L14441-L14450` → after: `L559-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L559-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L559-L561) · [Before (L14441-L14450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L14441-L14450)

```diff
-     }
- 
-     function Rk(kk, mk) {
-       let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mk.length - 1;
-       for (let Qk = kk; Gk >= 0; Qk = Qk.parent) {
-         if (!Qk) return !1;
-         if (!Qk.type.isAnonymous) {
-           if (mk[Gk] && mk[Gk] != Qk.name) return !1;
-           Gk--
-         }
+       static fromJSON(VV) {
+         if (!Array.isArray(VV) || VV.length % 2 || VV.some((VV => "number" != typeof VV))) throw new RangeError("Invalid JSON representation of ChangeDesc");
+         return new DV(VV)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L14452-L14456` → after: `L563-L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L563-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L563-L564) · [Before (L14452-L14456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L14452-L14456)

```diff
-       return !0
-     }
-     class Pk {
-       constructor(kk, mk, Gk, Qk) {
-         this.parent = kk, this.buffer = mk, this.index = Gk, this.start = Qk
+       static create(VV) {
+         return new DV(VV)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L14460-L14488` → after: `L568-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L568-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L568-L569) · [Before (L14460-L14488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L14460-L14488)

```diff
-       get name() {
-         return this.type.name
-       }
-       get from() {
-         return this.context.start + this.context.buffer.buffer[this.index + 1]
-       }
-       get to() {
-         return this.context.start + this.context.buffer.buffer[this.index + 2]
-       }
-       constructor(kk, mk, Gk) {
-         super(), this.context = kk, this._parent = mk, this.index = Gk, this.type = kk.buffer.set.types[kk.buffer.buffer[Gk]]
-       }
-       child(kk, mk, Gk) {
-         let {
-           buffer: Qk
-         } = this.context, hk = Qk.findChild(this.index + 4, Qk.buffer[this.index + 3], kk, mk - this.context.start, Gk);
- ... (13 more removed lines; see GitHub link above)
+       constructor(VV, GV) {
+         super(VV), this.inserted = GV
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L14490-L14491` → after: `L571-L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L571-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L571-L573) · [Before (L14490-L14491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L14490-L14491)

```diff
-       prop(kk) {
-         return this.type.prop(kk)
+       apply(VV) {
+         if (this.length != VV.length) throw new RangeError("Applying change set to a document with the wrong length");
+         return EV(this, ((GV, FV, kV, iV, lV) => VV = VV.replace(kV, kV + (FV - GV), lV)), !1), VV
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L14493-L14498` → after: `L575-L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L575-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L575-L576) · [Before (L14493-L14498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L14493-L14498)

```diff
-       enter(kk, mk) {
-         if ((arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0) & nk.ExcludeBuffers) return null;
-         let {
-           buffer: Gk
-         } = this.context, Qk = Gk.findChild(this.index + 4, Gk.buffer[this.index + 3], mk > 0 ? 1 : -1, kk - this.context.start, mk);
-         return Qk < 0 ? null : new Lk(this.context, this, Qk)
+       mapDesc(VV) {
+         return uV(this, VV, arguments.length > 1 && void 0 !== arguments[1] && arguments[1], !0)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L14500-L14501` → after: `L578-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L578-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L578-L592) · [Before (L14500-L14501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L14500-L14501)

```diff
-       get parent() {
-         return this._parent || this.context.parent.nextSignificantParent()
+       invert(VV) {
+         let GV = this.sections.slice(),
+           FV = [];
+         for (let kV = 0, iV = 0; kV < GV.length; kV += 2) {
+           let lV = GV[kV],
+             fV = GV[kV + 1];
+           if (fV >= 0) {
+             GV[kV] = fV, GV[kV + 1] = lV;
+             let KV = kV >> 1;
+             for (; FV.length < KV;) FV.push(RV.empty);
+             FV.push(lV ? VV.slice(iV, iV + lV) : RV.empty)
+           }
+           iV += lV
+         }
+         return new CV(GV, FV)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L14503-L14504` → after: `L594-L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L594-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L594-L595) · [Before (L14503-L14504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L14503-L14504)

```diff
-       externalSibling(kk) {
-         return this._parent ? null : this.context.parent.nextChild(this.context.index + kk, kk, 0, 4)
+       compose(VV) {
+         return this.empty ? VV : VV.empty ? this : rV(this, VV, !0)
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L14506-L14510` → after: `L597-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L597-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L597-L599) · [Before (L14506-L14510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L14506-L14510)

```diff
-       get nextSibling() {
-         let {
-           buffer: kk
-         } = this.context, mk = kk.buffer[this.index + 3];
-         return mk < (this._parent ? kk.buffer[this._parent.index + 3] : kk.buffer.length) ? new Lk(this.context, this._parent, mk) : this.externalSibling(1)
+       map(VV) {
+         let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         return VV.empty ? this : uV(this, VV, GV, !0)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L14512-L14516` → after: `L601-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L601-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L601-L602) · [Before (L14512-L14516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L14512-L14516)

```diff
-       get prevSibling() {
-         let {
-           buffer: kk
-         } = this.context, mk = this._parent ? this._parent.index + 4 : 0;
-         return this.index == mk ? this.externalSibling(-1) : new Lk(this.context, this._parent, kk.findChild(mk, this.index, -1, 0, 4))
+       iterChanges(VV) {
+         EV(this, VV, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L14518-L14519` → after: `L604-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L604-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L604-L605) · [Before (L14518-L14519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L14518-L14519)

```diff
-       get tree() {
-         return null
+       get desc() {
+         return DV.create(this.sections)
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L14521` → after: `L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L607) · [Before (L14521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L14521)

```diff
-       toTree() {
+       filter(VV) {
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L14524-L14570` → after: `L610-L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L610-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L610-L626) · [Before (L14524-L14570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L14524-L14570)

```diff
-           {
-             buffer: Gk
-           } = this.context,
-           Qk = this.index + 4,
-           hk = Gk.buffer[this.index + 3];
-         if (hk > Qk) {
-           let ck = Gk.buffer[this.index + 1];
-           kk.push(Gk.slice(Qk, hk, ck)), mk.push(0)
-         }
-         return new ek(this.type, kk, mk, this.to - this.from)
-       }
-       toString() {
-         return this.context.buffer.childString(this.index)
-       }
-     }
- 
- ... (31 more removed lines; see GitHub link above)
+           kV = [],
+           iV = new ZV(this);
+         VV: for (let lV = 0, fV = 0;;) {
+           let KV = lV == VV.length ? 1e9 : VV[lV++];
+           for (; fV < KV || fV == KV && 0 == iV.len;) {
+             if (iV.done) break VV;
+             let VV = Math.min(iV.len, KV - fV);
+             UV(kV, VV, -1);
+             let lV = -1 == iV.ins ? -1 : 0 == iV.off ? iV.ins : 0;
+             UV(GV, VV, lV), lV > 0 && JV(FV, GV, iV.text), iV.forward(VV), fV += VV
+           }
+           let yV = VV[lV++];
+           for (; fV < yV;) {
+             if (iV.done) break VV;
+             let VV = Math.min(iV.len, yV - fV);
+             UV(GV, VV, -1), UV(kV, VV, -1 == iV.ins ? -1 : 0 == iV.off ? iV.ins : 0), iV.forward(VV), fV += VV
+ ... (1 more added lines; see GitHub link above)
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L14572-L14629` → after: `L628-L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L628-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L628-L630) · [Before (L14572-L14629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L14572-L14629)

```diff
-       }
-       yieldNode(kk) {
-         return !!kk && (this._tree = kk, this.type = kk.type, this.from = kk.from, this.to = kk.to, !0)
-       }
-       yieldBuf(kk, mk) {
-         this.index = kk;
-         let {
-           start: Gk,
-           buffer: Qk
-         } = this.buffer;
-         return this.type = mk || Qk.set.types[Qk.buffer[kk]], this.from = Gk + Qk.buffer[kk + 1], this.to = Gk + Qk.buffer[kk + 2], !0
-       }
-       yield(kk) {
-         return !!kk && (kk instanceof qk ? (this.buffer = null, this.yieldNode(kk)) : (this.buffer = kk.context, this.yieldBuf(kk.index, kk.type)))
-       }
-       toString() {
- ... (42 more removed lines; see GitHub link above)
+         return {
+           changes: new CV(GV, FV),
+           filtered: DV.create(kV)
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L14639-L14673` → after: `L633-L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L633-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L633-L638) · [Before (L14639-L14673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L14639-L14673)

```diff
-       atLastNode(kk) {
-         let mk, Gk, {
-           buffer: Qk
-         } = this;
-         if (Qk) {
-           if (kk > 0) {
-             if (this.index < Qk.buffer.buffer.length) return !1
-           } else
-             for (let kk = 0; kk < this.index; kk++)
-               if (Qk.buffer.buffer[kk + 3] < this.index) return !1;
-           ({
-             index: mk,
-             parent: Gk
-           } = Qk)
-         } else({
-           index: mk,
- ... (19 more removed lines; see GitHub link above)
+       toJSON() {
+         let VV = [];
+         for (let GV = 0; GV < this.sections.length; GV += 2) {
+           let FV = this.sections[GV],
+             kV = this.sections[GV + 1];
+           kV < 0 ? VV.push(FV) : 0 == kV ? VV.push([FV]) : VV.push([FV].concat(this.inserted[GV >> 1].toJSON()))
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L14676-L14705` → after: `L642-L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L642-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L642-L672) · [Before (L14676-L14705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L14676-L14705)

```diff
-       next() {
-         let kk = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-         return this.move(1, kk)
-       }
-       prev() {
-         let kk = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-         return this.move(-1, kk)
-       }
-       moveTo(kk) {
-         let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         for (;
-           (this.from == this.to || (mk < 1 ? this.from >= kk : this.from > kk) || (mk > -1 ? this.to <= kk : this.to < kk)) && this.parent(););
-         for (; this.enterChild(1, kk, mk););
-         return this
-       }
-       get node() {
- ... (14 more removed lines; see GitHub link above)
+       static of (VV, GV, FV) {
+         let kV = [],
+           iV = [],
+           lV = 0,
+           fV = null;
+ 
+         function KV() {
+           if (!(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && !kV.length) return;
+           lV < GV && UV(kV, GV - lV, -1);
+           let VV = new CV(kV, iV);
+           fV = fV ? fV.compose(VV.map(fV)) : VV, kV = [], iV = [], lV = 0
+         }
+         return function VV(yV) {
+           if (Array.isArray(yV))
+             for (let GV of yV) VV(GV);
+           else if (yV instanceof CV) {
+ ... (15 more added lines; see GitHub link above)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L14707-L14708` → after: `L674-L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L674-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L674-L675) · [Before (L14707-L14708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L14707-L14708)

```diff
-       get tree() {
-         return this.buffer ? null : this._tree._tree
+       static empty(VV) {
+         return new CV(VV ? [VV, -1] : [], [])
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L14710-L14716` → after: `L677-L689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L677-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L677-L689) · [Before (L14710-L14716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L14710-L14716)

```diff
-       iterate(kk, mk) {
-         for (let Gk = 0;;) {
-           let Qk = !1;
-           if (this.type.isAnonymous || !1 !== kk(this)) {
-             if (this.firstChild()) {
-               Gk++;
-               continue
+       static fromJSON(VV) {
+         if (!Array.isArray(VV)) throw new RangeError("Invalid JSON representation of ChangeSet");
+         let GV = [],
+           FV = [];
+         for (let kV = 0; kV < VV.length; kV++) {
+           let iV = VV[kV];
+           if ("number" == typeof iV) GV.push(iV, -1);
+           else {
+             if (!Array.isArray(iV) || "number" != typeof iV[0] || iV.some(((VV, GV) => GV && "string" != typeof VV))) throw new RangeError("Invalid JSON representation of ChangeSet");
+             if (1 == iV.length) GV.push(iV[0], 0);
+             else {
+               for (; FV.length < kV;) FV.push(RV.empty);
+               FV[kV] = RV.of(iV.slice(1)), GV.push(iV[0], FV[kV].length)
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L14727-L14742` → after: `L695-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L695-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L695-L696) · [Before (L14727-L14742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L14727-L14742)

```diff
-       matchContext(kk) {
-         if (!this.buffer) return Rk(this.node.parent, kk);
-         let {
-           buffer: mk
-         } = this.buffer, {
-           types: Gk
-         } = mk.set;
-         for (let Qk = kk.length - 1, hk = this.stack.length - 1; Qk >= 0; hk--) {
-           if (hk < 0) return Rk(this._tree, kk, Qk);
-           let ck = Gk[mk.buffer[this.stack[hk]]];
-           if (!ck.isAnonymous) {
-             if (kk[Qk] && kk[Qk] != ck.name) return !1;
-             Qk--
-           }
-         }
-         return !0
+       static createSet(VV, GV) {
+         return new CV(VV, GV)
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L14746-L14747` → after: `L700-L730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L700-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L700-L730) · [Before (L14746-L14747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L14746-L14747)

```diff
-     function vk(kk) {
-       return kk.children.some((kk => kk instanceof Uk || !kk.type.isAnonymous || vk(kk)))
+     function UV(VV, GV, FV) {
+       let kV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       if (0 == GV && FV <= 0) return;
+       let iV = VV.length - 2;
+       iV >= 0 && FV <= 0 && FV == VV[iV + 1] ? VV[iV] += GV : iV >= 0 && 0 == GV && 0 == VV[iV] ? VV[iV + 1] += FV : kV ? (VV[iV] += GV, VV[iV + 1] += FV) : VV.push(GV, FV)
+     }
+ 
+     function JV(VV, GV, FV) {
+       if (0 == FV.length) return;
+       let kV = GV.length - 2 >> 1;
+       if (kV < VV.length) VV[VV.length - 1] = VV[VV.length - 1].append(FV);
+       else {
+         for (; VV.length < kV;) VV.push(RV.empty);
+         VV.push(FV)
+       }
+     }
+ ... (15 more added lines; see GitHub link above)
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L14751-L14759` → after: `L733-L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L733-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L733-L770) · [Before (L14751-L14759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L14751-L14759)

```diff
-     function uk(kk, mk) {
-       if (!kk.isAnonymous || mk instanceof Uk || mk.type != kk) return 1;
-       let Gk = Sk.get(mk);
-       if (null == Gk) {
-         Gk = 1;
-         for (let Qk of mk.children) {
-           if (Qk.type != kk || !(Qk instanceof ek)) {
-             Gk = 1;
-             break
+     function uV(VV, GV, FV) {
+       let kV = [],
+         iV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
+         lV = new ZV(VV),
+         fV = new ZV(GV),
+         KV = 0;
+       for (let yV = -1;;) {
+         if (++KV > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
+         if (lV.done && fV.len || fV.done && lV.len) throw new Error("Mismatched change set lengths");
+         if (-1 == lV.ins && -1 == fV.ins) {
+           let VV = Math.min(lV.len, fV.len);
+           UV(kV, VV, -1), lV.forward(VV), fV.forward(VV)
+         } else if (fV.ins >= 0 && (lV.ins < 0 || yV == lV.i || 0 == lV.off && (fV.len < lV.len || fV.len == lV.len && !FV))) {
+           let VV = fV.len;
+           for (UV(kV, fV.ins, -1); VV;) {
+             if (++KV > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
+ ... (22 more added lines; see GitHub link above)
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L14768-L14793` → after: `L776-L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L776-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L776-L795) · [Before (L14768-L14793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L14768-L14793)

```diff
-     function Dk(kk, mk, Gk, Qk, hk, ck, xk, Hk, Jk) {
-       let dk = 0;
-       for (let nk = Qk; nk < hk; nk++) dk += uk(kk, mk[nk]);
-       let Zk = Math.ceil(1.5 * dk / 8),
-         jk = [],
-         Mk = [];
-       return function mk(Gk, Qk, hk, xk, Hk) {
-         for (let dk = hk; dk < xk;) {
-           let hk = dk,
-             nk = Qk[dk],
-             ek = uk(kk, Gk[dk]);
-           for (dk++; dk < xk; dk++) {
-             let mk = uk(kk, Gk[dk]);
-             if (ek + mk >= Zk) break;
-             ek += mk
-           }
- ... (10 more removed lines; see GitHub link above)
+     function rV(VV, GV) {
+       let FV = [],
+         kV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
+         iV = new ZV(VV),
+         lV = new ZV(GV),
+         fV = 0;
+       for (let KV = !1;;) {
+         if (++fV > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
+         if (iV.done && lV.done) return kV ? CV.createSet(FV, kV) : DV.create(FV);
+         if (0 == iV.ins) UV(FV, iV.len, 0, KV), iV.next();
+         else if (0 != lV.len || lV.done) {
+           if (iV.done || lV.done) throw new Error("Mismatched change set lengths");
+           {
+             let VV = Math.min(iV.len2, lV.len),
+               GV = FV.length;
+             if (-1 == iV.ins) {
+ ... (4 more added lines; see GitHub link above)
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L14795-L14797` → after: `L797-L798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L797-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L797-L798) · [Before (L14795-L14797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L14795-L14797)

```diff
-           Mk.push(nk + Hk - ck)
-         }
-       }(mk, Gk, Qk, hk, 0), (Hk || Jk)(jk, Mk, xk)
+         } else UV(FV, 0, lV.ins, KV), kV && JV(kV, FV, lV.text), lV.next()
+       }
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L14800-L14801` → after: `L801-L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L801-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L801-L808) · [Before (L14800-L14801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L14800-L14801)

```diff
-       constructor() {
-         this.map = new WeakMap
+       constructor(VV) {
+         this.set = VV, this.i = 0, this.next()
+       }
+       next() {
+         let {
+           sections: VV
+         } = this.set;
+         this.i < VV.length ? (this.len = VV[this.i++], this.ins = VV[this.i++]) : (this.len = 0, this.ins = -2), this.off = 0
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L14803-L14805` → after: `L810-L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L810-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L810-L811) · [Before (L14803-L14805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L14803-L14805)

```diff
-       setBuffer(kk, mk, Gk) {
-         let Qk = this.map.get(kk);
-         Qk || this.map.set(kk, Qk = new Map), Qk.set(mk, Gk)
+       get done() {
+         return -2 == this.ins
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L14807-L14809` → after: `L813-L814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L813-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L813-L814) · [Before (L14807-L14809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L14807-L14809)

```diff
-       getBuffer(kk, mk) {
-         let Gk = this.map.get(kk);
-         return Gk && Gk.get(mk)
+       get len2() {
+         return this.ins < 0 ? this.len : this.ins
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L14811-L14812` → after: `L816-L820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L816-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L816-L820) · [Before (L14811-L14812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L14811-L14812)

```diff
-       set(kk, mk) {
-         kk instanceof Lk ? this.setBuffer(kk.context.buffer, kk.index, mk) : kk instanceof qk && this.map.set(kk.tree, mk)
+       get text() {
+         let {
+           inserted: VV
+         } = this.set, GV = this.i - 2 >> 1;
+         return GV >= VV.length ? RV.empty : VV[GV]
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L14814-L14815` → after: `L822-L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L822-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L822-L826) · [Before (L14814-L14815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L14814-L14815)

```diff
-       get(kk) {
-         return kk instanceof Lk ? this.getBuffer(kk.context.buffer, kk.index) : kk instanceof qk ? this.map.get(kk.tree) : void 0
+       textBit(VV) {
+         let {
+           inserted: GV
+         } = this.set, FV = this.i - 2 >> 1;
+         return FV >= GV.length && !VV ? RV.empty : GV[FV].slice(this.off, null == VV ? void 0 : this.off + VV)
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L14817-L14818` → after: `L828-L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L828-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L828-L829) · [Before (L14817-L14818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L14817-L14818)

```diff
-       cursorSet(kk, mk) {
-         kk.buffer ? this.setBuffer(kk.buffer.buffer, kk.index, mk) : this.map.set(kk.tree, mk)
+       forward(VV) {
+         VV == this.len ? this.next() : (this.len -= VV, this.off += VV)
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L14820-L14821` → after: `L831-L832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L831-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L831-L832) · [Before (L14820-L14821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L14820-L14821)

```diff
-       cursorGet(kk) {
-         return kk.buffer ? this.getBuffer(kk.buffer.buffer, kk.index) : this.map.get(kk.tree)
+       forward2(VV) {
+         -1 == this.ins ? this.forward(VV) : VV == this.ins ? this.next() : (this.ins -= VV, this.off += VV)
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L14825-L14828` → after: `L836-L837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L836-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L836-L837) · [Before (L14825-L14828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L14825-L14828)

```diff
-       constructor(kk, mk, Gk, Qk) {
-         let hk = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           ck = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-         this.from = kk, this.to = mk, this.tree = Gk, this.offset = Qk, this.open = (hk ? 1 : 0) | (ck ? 2 : 0)
+       constructor(VV, GV, FV) {
+         this.from = VV, this.to = GV, this.flags = FV
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L14830-L14831` → after: `L839-L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L839-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L839-L840) · [Before (L14830-L14831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L14830-L14831)

```diff
-       get openStart() {
-         return (1 & this.open) > 0
+       get anchor() {
+         return 32 & this.flags ? this.to : this.from
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L14833-L14834` → after: `L842-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L842-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L842-L843) · [Before (L14833-L14834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L14833-L14834)

```diff
-       get openEnd() {
-         return (2 & this.open) > 0
+       get head() {
+         return 32 & this.flags ? this.from : this.to
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L14836-L14841` → after: `L845-L846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L845-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L845-L846) · [Before (L14836-L14841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L14836-L14841)

```diff
-       static addTree(kk) {
-         let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
-           Gk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-           Qk = [new wk(0, kk.length, kk, 0, !1, Gk)];
-         for (let hk of mk) hk.to > kk.length && Qk.push(hk);
-         return Qk
+       get empty() {
+         return this.from == this.to
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L14843-L14866` → after: `L848-L849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L848-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L848-L849) · [Before (L14843-L14866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L14843-L14866)

```diff
-       static applyChanges(kk, mk) {
-         let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 128;
-         if (!mk.length) return kk;
-         let Qk = [],
-           hk = 1,
-           ck = kk.length ? kk[0] : null;
-         for (let xk = 0, Hk = 0, Jk = 0;; xk++) {
-           let dk = xk < mk.length ? mk[xk] : null,
-             Zk = dk ? dk.fromA : 1e9;
-           if (Zk - Hk >= Gk)
-             for (; ck && ck.from < Zk;) {
-               let mk = ck;
-               if (Hk >= mk.from || Zk <= mk.to || Jk) {
-                 let kk = Math.max(mk.from, Hk) - Jk,
-                   Gk = Math.min(mk.to, Zk) - Jk;
-                 mk = kk >= Gk ? null : new wk(kk, Gk, mk.tree, mk.offset + Jk, xk > 0, !!dk)
- ... (8 more removed lines; see GitHub link above)
+       get assoc() {
+         return 8 & this.flags ? -1 : 16 & this.flags ? 1 : 0
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L14868-L14871` → after: `L851-L853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L851-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L851-L853) · [Before (L14868-L14871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L14868-L14871)

```diff
-     }
-     class Ek {
-       startParse(kk, mk, Gk) {
-         return "string" == typeof kk && (kk = new Yk(kk)), Gk = Gk ? Gk.length ? Gk.map((kk => new ck(kk.from, kk.to))) : [new ck(0, 0)] : [new ck(0, kk.length)], this.createParse(kk, mk || [], Gk)
+       get bidiLevel() {
+         let VV = 7 & this.flags;
+         return 7 == VV ? null : VV
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L14873-L14878` → after: `L855-L857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L855-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L855-L857) · [Before (L14873-L14878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L14873-L14878)

```diff
-       parse(kk, mk, Gk) {
-         let Qk = this.startParse(kk, mk, Gk);
-         for (;;) {
-           let kk = Qk.advance();
-           if (kk) return kk
-         }
+       get goalColumn() {
+         let VV = this.flags >> 6;
+         return 16777215 == VV ? void 0 : VV
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L14880-L14883` → after: `L859-L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L859-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L859-L861) · [Before (L14880-L14883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L14880-L14883)

```diff
-     }
-     class Yk {
-       constructor(kk) {
-         this.string = kk
+       map(VV) {
+         let GV, FV, kV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
+         return this.empty ? GV = FV = VV.mapPos(this.from, kV) : (GV = VV.mapPos(this.from, 1), FV = VV.mapPos(this.to, -1)), GV == this.from && FV == this.to ? this : new WV(GV, FV, this.flags)
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L14885-L14886` → after: `L863-L868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L863-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L863-L868) · [Before (L14885-L14886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L14885-L14886)

```diff
-       get length() {
-         return this.string.length
+       extend(VV) {
+         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VV,
+           FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         if (VV <= this.anchor && GV >= this.anchor) return vV.range(VV, GV, void 0, void 0, FV);
+         let kV = Math.abs(VV - this.anchor) > Math.abs(GV - this.anchor) ? VV : GV;
+         return vV.range(this.anchor, kV, void 0, void 0, FV)
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L14888-L14889` → after: `L870-L872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L870-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L870-L872) · [Before (L14888-L14889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L14888-L14889)

```diff
-       chunk(kk) {
-         return this.string.slice(kk)
+       eq(VV) {
+         let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         return this.anchor == VV.anchor && this.head == VV.head && this.goalColumn == VV.goalColumn && (!GV || !this.empty || this.assoc == VV.assoc)
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L14891-L14892` → after: `L874-L882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L874-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L874-L882) · [Before (L14891-L14892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L14891-L14892)

```diff
-       get lineChunks() {
-         return !1
+       toJSON() {
+         return {
+           anchor: this.anchor,
+           head: this.head
+         }
+       }
+       static fromJSON(VV) {
+         if (!VV || "number" != typeof VV.anchor || "number" != typeof VV.head) throw new RangeError("Invalid JSON representation for SelectionRange");
+         return vV.range(VV.anchor, VV.head)
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L14894-L14895` → after: `L884-L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L884-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L884-L885) · [Before (L14894-L14895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L14894-L14895)

```diff
-       read(kk, mk) {
-         return this.string.slice(kk, mk)
+       static create(VV, GV, FV) {
+         return new WV(VV, GV, FV)
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L14912-L14913` → after: `L889-L890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L889-L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L889-L890) · [Before (L14912-L14913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L14912-L14913)

```diff
-       constructor(kk, mk, Gk, Qk) {
-         this.name = kk, this.set = mk, this.base = Gk, this.modified = Qk, this.id = hk++
+       constructor(VV, GV) {
+         this.ranges = VV, this.mainIndex = GV
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L14915-L14920` → after: `L892-L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L892-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L892-L894) · [Before (L14915-L14920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L14915-L14920)

```diff
-       toString() {
-         let {
-           name: kk
-         } = this;
-         for (let mk of this.modified) mk.name && (kk = `${mk.name}(${kk})`);
-         return kk
+       map(VV) {
+         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
+         return VV.empty ? this : vV.create(this.ranges.map((FV => FV.map(VV, GV))), this.mainIndex)
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L14922-L14928` → after: `L896-L901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L896-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L896-L901) · [Before (L14922-L14928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L14922-L14928)

```diff
-       static define(kk, mk) {
-         let Gk = "string" == typeof kk ? kk : "?";
-         if (kk instanceof ck && (mk = kk), null === mk || void 0 === mk ? void 0 : mk.base) throw new Error("Can not derive from a modified tag");
-         let Qk = new ck(Gk, [], null, []);
-         if (Qk.set.push(Qk), mk)
-           for (let hk of mk.set) Qk.set.push(hk);
-         return Qk
+       eq(VV) {
+         let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         if (this.ranges.length != VV.ranges.length || this.mainIndex != VV.mainIndex) return !1;
+         for (let FV = 0; FV < this.ranges.length; FV++)
+           if (!this.ranges[FV].eq(VV.ranges[FV], GV)) return !1;
+         return !0
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L14930-L14932` → after: `L903-L904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L903-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L903-L904) · [Before (L14930-L14932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L14930-L14932)

```diff
-       static defineModifier(kk) {
-         let mk = new Hk(kk);
-         return kk => kk.modified.indexOf(mk) > -1 ? kk : Hk.get(kk.base || kk, kk.modified.concat(mk).sort(((kk, mk) => kk.id - mk.id)))
+       get main() {
+         return this.ranges[this.mainIndex]
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L14934-L14938` → after: `L906-L907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L906-L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L906-L907) · [Before (L14934-L14938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L14934-L14938)

```diff
-     }
-     let xk = 0;
-     class Hk {
-       constructor(kk) {
-         this.name = kk, this.instances = [], this.id = xk++
+       asSingle() {
+         return 1 == this.ranges.length ? this : new vV([this.main], 0)
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L14940-L14961` → after: `L909-L911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L909-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L909-L911) · [Before (L14940-L14961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L14940-L14961)

```diff
-       static get(kk, mk) {
-         if (!mk.length) return kk;
-         let Gk = mk[0].instances.find((Gk => {
-           return Gk.base == kk && (Qk = mk, hk = Gk.modified, Qk.length == hk.length && Qk.every(((kk, mk) => kk == hk[mk])));
-           var Qk, hk
-         }));
-         if (Gk) return Gk;
-         let Qk = [],
-           hk = new ck(kk.name, Qk, kk, mk);
-         for (let ck of mk) ck.instances.push(hk);
-         let xk = function(kk) {
-           let mk = [
-             []
-           ];
-           for (let Gk = 0; Gk < kk.length; Gk++)
-             for (let Qk = 0, hk = mk.length; Qk < hk; Qk++) mk.push(mk[Qk].concat(kk[Gk]));
- ... (6 more removed lines; see GitHub link above)
+       addRange(VV) {
+         let GV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         return vV.create([VV].concat(this.ranges), GV ? 0 : this.mainIndex + 1)
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L14963-L14996` → after: `L913-L916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L913-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L913-L916) · [Before (L14963-L14996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L14963-L14996)

```diff
-     }
- 
-     function Jk(kk) {
-       let mk = Object.create(null);
-       for (let Gk in kk) {
-         let Qk = kk[Gk];
-         Array.isArray(Qk) || (Qk = [Qk]);
-         for (let kk of Gk.split(" "))
-           if (kk) {
-             let Gk = [],
-               hk = 2,
-               ck = kk;
-             for (let mk = 0;;) {
-               if ("..." == ck && mk > 0 && mk + 3 == kk.length) {
-                 hk = 1;
-                 break
- ... (18 more removed lines; see GitHub link above)
+       replaceRange(VV) {
+         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.mainIndex,
+           FV = this.ranges.slice();
+         return FV[GV] = VV, vV.create(FV, this.mainIndex)
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L14998-L15006` → after: `L918-L921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L918-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L918-L921) · [Before (L14998-L15006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L14998-L15006)

```diff
-       return dk.add(mk)
-     }
-     const dk = new Qk.h({
-       combine(kk, mk) {
-         let Gk, Qk, hk;
-         for (; kk || mk;) {
-           if (!kk || mk && kk.depth >= mk.depth ? (hk = mk, mk = mk.next) : (hk = kk, kk = kk.next), Gk && Gk.mode == hk.mode && !hk.context && !Gk.context) continue;
-           let ck = new Zk(hk.tags, hk.mode, hk.context);
-           Gk ? Gk.next = ck : Qk = ck, Gk = ck
+       toJSON() {
+         return {
+           ranges: this.ranges.map((VV => VV.toJSON())),
+           main: this.mainIndex
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L15010-L15013` → after: `L924-L926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L924-L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L924-L926) · [Before (L15010-L15013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L15010-L15013)

```diff
-     });
-     class Zk {
-       constructor(kk, mk, Gk, Qk) {
-         this.tags = kk, this.mode = mk, this.context = Gk, this.next = Qk
+       static fromJSON(VV) {
+         if (!VV || !Array.isArray(VV.ranges) || "number" != typeof VV.main || VV.main >= VV.ranges.length) throw new RangeError("Invalid JSON representation for EditorSelection");
+         return new vV(VV.ranges.map((VV => WV.fromJSON(VV))), VV.main)
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L15015-L15016` → after: `L928-L940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L928-L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L928-L940) · [Before (L15015-L15016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L15015-L15016)

```diff
-       get opaque() {
-         return 0 == this.mode
+       static single(VV) {
+         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VV;
+         return new vV([vV.range(VV, GV)], 0)
+       }
+       static create(VV) {
+         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         if (0 == VV.length) throw new RangeError("A selection needs at least one range");
+         for (let FV = 0, kV = 0; kV < VV.length; kV++) {
+           let iV = VV[kV];
+           if (iV.empty ? iV.from <= FV : iV.from < FV) return vV.normalized(VV.slice(), GV);
+           FV = iV.to
+         }
+         return new vV(VV, GV)
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L15018-L15019` → after: `L942-L946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L942-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L942-L946) · [Before (L15018-L15019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L15018-L15019)

```diff
-       get inherit() {
-         return 1 == this.mode
+       static cursor(VV) {
+         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           FV = arguments.length > 2 ? arguments[2] : void 0,
+           kV = arguments.length > 3 ? arguments[3] : void 0;
+         return WV.create(VV, VV, (0 == GV ? 0 : GV < 0 ? 8 : 16) | (null == FV ? 7 : Math.min(6, FV)) | (null !== kV && void 0 !== kV ? kV : 16777215) << 6)
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L15021-L15022` → after: `L948-L950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L948-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L948-L950) · [Before (L15021-L15022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L15021-L15022)

```diff
-       sort(kk) {
-         return !kk || kk.depth < this.depth ? (this.next = kk, this) : (kk.next = this.sort(kk.next), kk)
+       static range(VV, GV, FV, kV, iV) {
+         let lV = (null !== FV && void 0 !== FV ? FV : 16777215) << 6 | (null == kV ? 7 : Math.min(6, kV));
+         return iV || VV == GV || (iV = GV < VV ? 1 : -1), GV < VV ? WV.create(GV, VV, 48 | lV) : WV.create(VV, GV, (iV ? iV < 0 ? 8 : 16 : 0) | lV)
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L15024-L15025` → after: `L952-L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L952-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L952-L965) · [Before (L15024-L15025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L15024-L15025)

```diff
-       get depth() {
-         return this.context ? this.context.length : 0
+       static normalized(VV) {
+         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           FV = VV[GV];
+         VV.sort(((VV, GV) => VV.from - GV.from)), GV = VV.indexOf(FV);
+         for (let kV = 1; kV < VV.length; kV++) {
+           let FV = VV[kV],
+             iV = VV[kV - 1];
+           if (FV.empty ? FV.from <= iV.to : FV.from < iV.to) {
+             let lV = iV.from,
+               fV = Math.max(FV.to, iV.to);
+             kV <= GV && GV--, VV.splice(--kV, 2, FV.anchor > FV.head ? vV.range(fV, lV) : vV.range(lV, fV))
+           }
+         }
+         return new vV(VV, GV)
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L15030-L15052` → after: `L970-L997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L970-L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L970-L997) · [Before (L15030-L15052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L15030-L15052)

```diff
-       let Gk = Object.create(null);
-       for (let ck of kk)
-         if (Array.isArray(ck.tag))
-           for (let kk of ck.tag) Gk[kk.id] = ck.class;
-         else Gk[ck.tag.id] = ck.class;
-       let {
-         scope: Qk,
-         all: hk = null
-       } = mk || {};
-       return {
-         style: kk => {
-           let mk = hk;
-           for (let Qk of kk)
-             for (let kk of Qk.set) {
-               let Qk = Gk[kk.id];
-               if (Qk) {
- ... (7 more removed lines; see GitHub link above)
+       for (let FV of VV.ranges)
+         if (FV.to > GV) throw new RangeError("Selection points outside of document")
+     }
+     let PV = 0;
+     class HV {
+       constructor(VV, GV, FV, kV, iV) {
+         this.combine = VV, this.compareInput = GV, this.compare = FV, this.isStatic = kV, this.id = PV++, this.default = VV([]), this.extensions = "function" == typeof iV ? iV(this) : iV
+       }
+       get reader() {
+         return this
+       }
+       static define() {
+         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+         return new HV(VV.combine || (VV => VV), VV.compareInput || ((VV, GV) => VV === GV), VV.compare || (VV.combine ? (VV, GV) => VV === GV : nV), !!VV.static, VV.enables)
+       }
+       of(VV) {
+ ... (12 more added lines; see GitHub link above)
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L15056-L15060` → after: `L1001-L1002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1001-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L1001-L1002) · [Before (L15056-L15060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L15056-L15060)

```diff
-     function Mk(kk, mk, Gk) {
-       let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-         hk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : kk.length,
-         ck = new nk(Qk, Array.isArray(mk) ? mk : [mk], Gk);
-       ck.highlightRange(kk.cursor(), Qk, hk, "", ck.highlighters), ck.flush(hk)
+     function nV(VV, GV) {
+       return VV == GV || VV.length == GV.length && VV.every(((VV, FV) => VV === GV[FV]))
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L15064-L15071` → after: `L1005-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1005-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L1005-L1006) · [Before (L15064-L15071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L15064-L15071)

```diff
-       constructor(kk, mk, Gk) {
-         this.at = kk, this.highlighters = mk, this.span = Gk, this.class = ""
-       }
-       startSpan(kk, mk) {
-         mk != this.class && (this.flush(kk), kk > this.at && (this.at = kk), this.class = mk)
-       }
-       flush(kk) {
-         kk > this.at && this.class && this.span(this.at, kk, this.class)
+       constructor(VV, GV, FV, kV) {
+         this.dependencies = VV, this.facet = GV, this.type = FV, this.value = kV, this.id = PV++
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L15073-L15091` → after: `L1008-L1024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1008-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L1008-L1024) · [Before (L15073-L15091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L15073-L15091)

```diff
-       highlightRange(kk, mk, Gk, hk, ck) {
-         let {
-           type: xk,
-           from: Hk,
-           to: Jk
-         } = kk;
-         if (Hk >= Gk || Jk <= mk) return;
-         xk.isTop && (ck = this.highlighters.filter((kk => !kk.scope || kk.scope(xk))));
-         let jk = hk,
-           Mk = function(kk) {
-             let mk = kk.type.prop(dk);
-             for (; mk && mk.context && !kk.matchContext(mk.context);) mk = mk.next;
-             return mk || null
-           }(kk) || Zk.empty,
-           nk = function(kk, mk) {
-             let Gk = null;
- ... (3 more removed lines; see GitHub link above)
+       dynamicSlot(VV) {
+         var GV;
+         let FV = this.value,
+           kV = this.facet.compareInput,
+           iV = this.id,
+           lV = VV[iV] >> 1,
+           fV = 2 == this.type,
+           KV = !1,
+           yV = !1,
+           IV = [];
+         for (let dV of this.dependencies) "doc" == dV ? KV = !0 : "selection" == dV ? yV = !0 : 0 == (1 & (null !== (GV = VV[dV.id]) && void 0 !== GV ? GV : 1)) && IV.push(VV[dV.id]);
+         return {
+           create: VV => (VV.values[lV] = FV(VV), 1),
+           update(VV, GV) {
+             if (KV && GV.docChanged || yV && (GV.docChanged || GV.selection) || NV(VV, IV)) {
+               let GV = FV(VV);
+ ... (1 more added lines; see GitHub link above)
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L15093-L15109` → after: `L1026-L1034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1026-L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L1026-L1034) · [Before (L15093-L15109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L15093-L15109)

```diff
-             return Gk
-           }(ck, Mk.tags);
-         if (nk && (jk && (jk += " "), jk += nk, 1 == Mk.mode && (hk += (hk ? " " : "") + nk)), this.startSpan(Math.max(mk, Hk), jk), Mk.opaque) return;
-         let ek = kk.tree && kk.tree.prop(Qk.h.mounted);
-         if (ek && ek.overlay) {
-           let Qk = kk.node.enter(ek.overlay[0].from + Hk, 1),
-             xk = this.highlighters.filter((kk => !kk.scope || kk.scope(ek.tree.type))),
-             dk = kk.firstChild();
-           for (let Zk = 0, Mk = Hk;; Zk++) {
-             let nk = Zk < ek.overlay.length ? ek.overlay[Zk] : null,
-               Xk = nk ? nk.from + Hk : Jk,
-               Uk = Math.max(mk, Mk),
-               gk = Math.min(Gk, Xk);
-             if (Uk < gk && dk)
-               for (; kk.from < gk && (this.highlightRange(kk, Uk, gk, hk, ck), this.startSpan(Math.min(gk, kk.to), jk), !(kk.to >= Xk) && kk.nextSibling()););
-             if (!nk || Xk > Gk) break;
- ... (1 more removed lines; see GitHub link above)
+             return 0
+           },
+           reconfigure: (VV, GV) => {
+             let KV, yV = GV.config.address[iV];
+             if (null != yV) {
+               let iV = dG(GV, yV);
+               if (this.dependencies.every((FV => FV instanceof HV ? GV.facet(FV) === VV.facet(FV) : !(FV instanceof hV) || GV.field(FV, !1) == VV.field(FV, !1))) || (fV ? sV(KV = FV(VV), iV, kV) : kV(KV = FV(VV), iV))) return VV.values[lV] = iV, 0
+             } else KV = FV(VV);
+             return VV.values[lV] = KV, 1
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L15340-L15349` → after: `L1040-L1044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1040-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L1040-L1044) · [Before (L15340-L15349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L15340-L15349)

```diff
-     function Zk(kk, mk) {
-       return Gk => {
-         let {
-           state: Qk,
-           dispatch: hk
-         } = Gk;
-         if (Qk.readOnly) return !1;
-         let ck = kk(mk, Qk);
-         return !!ck && (hk(Qk.update(ck)), !0)
-       }
+     function sV(VV, GV, FV) {
+       if (VV.length != GV.length) return !1;
+       for (let kV = 0; kV < VV.length; kV++)
+         if (!FV(VV[kV], GV[kV])) return !1;
+       return !0
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L15369-L15370` → after: `L1048-L1050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1048-L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L1048-L1050) · [Before (L15369-L15370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L15369-L15370)

```diff
-       let Gk = kk.languageDataAt("commentTokens", mk, 1);
-       return Gk.length ? Gk[0] : {}
+       let FV = !1;
+       for (let kV of GV) 1 & IG(VV, kV) && (FV = !0);
+       return FV
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L15374-L15422` → after: `L1053-L1059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1053-L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L1053-L1059) · [Before (L15374-L15422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L15374-L15422)

```diff
-     function Uk(kk, mk) {
-       let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mk.selection.RM,
-         Qk = Gk.map((kk => ek(mk, kk.from).block));
-       if (!Qk.every((kk => kk))) return null;
-       let hk = Gk.map(((kk, Gk) => function(kk, mk, Gk, Qk) {
-         let hk, ck, {
-             open: xk,
-             close: Hk
-           } = mk,
-           Jk = kk.sliceDoc(Gk - Xk, Gk),
-           dk = kk.sliceDoc(Qk, Qk + Xk),
-           Zk = /\s*$/.exec(Jk)[0].length,
-           jk = /^\s*/.exec(dk)[0].length,
-           Mk = Jk.length - Zk;
-         if (Jk.slice(Mk - xk.length, Mk) == xk && dk.slice(jk, jk + Hk.length) == Hk) return {
-           open: {
- ... (33 more removed lines; see GitHub link above)
+     function zV(VV, GV, FV) {
+       let kV = FV.map((GV => VV[GV.id])),
+         iV = FV.map((VV => VV.type)),
+         lV = kV.filter((VV => !(1 & VV))),
+         fV = VV[GV.id] >> 1;
+ 
+       function KV(VV) {
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L15424-L15439` → after: `L1061-L1065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1061-L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L1061-L1065) · [Before (L15424-L15439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L15424-L15439)

```diff
-         for (let mk, Gk = 0; Gk < hk.length; Gk++)
-           if (mk = hk[Gk]) {
-             let hk = Qk[Gk],
-               {
-                 open: ck,
-                 close: xk
-               } = mk;
-             kk.push({
-               from: ck.pos - hk.open.length,
-               to: ck.pos + ck.margin
-             }, {
-               from: xk.pos - xk.margin,
-               to: xk.pos + hk.close.length
-             })
-           } return {
-           changes: kk
+         for (let GV = 0; GV < kV.length; GV++) {
+           let lV = dG(VV, kV[GV]);
+           if (2 == iV[GV])
+             for (let VV of lV) FV.push(VV);
+           else FV.push(lV)
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L15442-L15473` → after: `L1069-L1085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1069-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L1069-L1085) · [Before (L15442-L15473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L15442-L15473)

```diff
-       return null
-     }
- 
-     function gk(kk, mk) {
-       let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mk.selection.RM,
-         Qk = [],
-         hk = -1;
-       kk: for (let {
-           from: ck,
-           to: xk
-         }
-         of Gk) {
-         let kk, Gk = Qk.length,
-           Hk = 1e9;
-         for (let Jk = ck; Jk <= xk;) {
-           let Gk = mk.doc.lineAt(Jk);
- ... (16 more removed lines; see GitHub link above)
+       return {
+         create(VV) {
+           for (let GV of kV) IG(VV, GV);
+           return VV.values[fV] = KV(VV), 1
+         },
+         update(VV, FV) {
+           if (!NV(VV, lV)) return 0;
+           let kV = KV(VV);
+           return GV.compare(kV, VV.values[fV]) ? 0 : (VV.values[fV] = kV, 1)
+         },
+         reconfigure(VV, iV) {
+           let lV = NV(VV, kV),
+             yV = iV.config.facets[GV.id],
+             IV = iV.facet(GV);
+           if (yV && !lV && nV(FV, yV)) return VV.values[fV] = IV, 0;
+           let dV = KV(VV);
+ ... (1 more added lines; see GitHub link above)
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L15479-L15496` → after: `L1088-L1094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1088-L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L1088-L1094) · [Before (L15479-L15496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L15479-L15496)

```diff
-       if (2 != kk && Qk.some((kk => kk.comment < 0 && (!kk.empty || kk.single)))) {
-         let kk = [];
-         for (let {
-             line: mk,
-             token: hk,
-             indent: ck,
-             empty: xk,
-             single: Hk
-           }
-           of Qk) !Hk && xk || kk.push({
-           from: mk.from + ck,
-           insert: hk + " "
-         });
-         let Gk = mk.changes(kk);
-         return {
-           changes: Gk,
- ... (2 more removed lines; see GitHub link above)
+     }
+     const bV = HV.define({
+       static: !0
+     });
+     class hV {
+       constructor(VV, GV, FV, kV, iV) {
+         this.id = VV, this.createF = GV, this.updateF = FV, this.compareF = kV, this.spec = iV, this.provides = void 0
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L15498-L15503` → after: `L1096-L1116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1096-L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L1096-L1116) · [Before (L15498-L15503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L15498-L15503)

```diff
-       if (1 != kk && Qk.some((kk => kk.comment >= 0))) {
-         let kk = [];
-         for (let {
-             line: mk,
-             comment: Gk,
-             token: hk
+       static define(VV) {
+         let GV = new hV(PV++, VV.create, VV.update, VV.compare || ((VV, GV) => VV === GV), VV);
+         return VV.provide && (GV.provides = VV.provide(GV)), GV
+       }
+       create(VV) {
+         let GV = VV.facet(bV).find((VV => VV.field == this));
+         return ((null === GV || void 0 === GV ? void 0 : GV.create) || this.createF)(VV)
+       }
+       slot(VV) {
+         let GV = VV[this.id] >> 1;
+         return {
+           create: VV => (VV.values[GV] = this.create(VV), 1),
+           update: (VV, FV) => {
+             let kV = VV.values[GV],
+               iV = this.updateF(kV, FV);
+             return this.compareF(kV, iV) ? 0 : (VV.values[GV] = iV, 1)
+ ... (5 more added lines; see GitHub link above)
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L15517` → after: `L1120-L1128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1120-L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L1120-L1128) · [Before (L15517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L15517)

```diff
-       return null
+       init(VV) {
+         return [this, bV.of({
+           field: this,
+           create: VV
+         })]
+       }
+       get extension() {
+         return this
+       }
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L15519-L15556` → after: `L1130-L1133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1130-L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L1130-L1133) · [Before (L15519-L15556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L15519-L15556)

```diff
-     const lk = xk.b.define(),
-       pk = xk.b.define(),
-       qk = xk.o.define(),
-       Ck = xk.o.define({
-         combine: kk => (0, xk.U)(kk, {
-           minDepth: 100,
-           newGroupDelay: 500,
-           joinToEvent: (kk, mk) => mk
-         }, {
-           minDepth: Math.max,
-           newGroupDelay: Math.min,
-           joinToEvent: (kk, mk) => (Gk, Qk) => kk(Gk, Qk) || mk(Gk, Qk)
-         })
-       }),
-       Rk = xk.G.define({
-         create: () => bk.empty,
- ... (22 more removed lines; see GitHub link above)
+     const QV = 4,
+       VG = 3,
+       GG = 2,
+       FG = 1;
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L15558-L15568` → after: `L1135-L1147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1135-L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L1135-L1147) · [Before (L15558-L15568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L15558-L15568)

```diff
-     function Pk(kk, mk) {
-       return function(Gk) {
-         let {
-           state: Qk,
-           dispatch: hk
-         } = Gk;
-         if (!mk && Qk.readOnly) return !1;
-         let ck = Qk.field(Rk, !1);
-         if (!ck) return !1;
-         let xk = ck.pop(kk, Qk, mk);
-         return !!xk && (hk(xk), !0)
+     function kG(VV) {
+       return GV => new lG(GV, VV)
+     }
+     const iG = {
+       highest: kG(0),
+       high: kG(FG),
+       default: kG(GG),
+       low: kG(VG),
+       lowest: kG(QV)
+     };
+     class lG {
+       constructor(VV, GV) {
+         this.inner = VV, this.prec = GV
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L15576-L15577` → after: `L1151-L1152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1151-L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L1151-L1152) · [Before (L15576-L15577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L15576-L15577)

```diff
-       constructor(kk, mk, Gk, Qk, hk) {
-         this.changes = kk, this.effects = mk, this.mapped = Gk, this.startSelection = Qk, this.selectionsAfter = hk
+       of(VV) {
+         return new KG(this, VV)
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L15579-L15580` → after: `L1154-L1158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1154-L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L1154-L1158) · [Before (L15579-L15580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L15579-L15580)

```diff
-       setSelAfter(kk) {
-         return new vk(this.changes, this.effects, this.mapped, this.startSelection, kk)
+       reconfigure(VV) {
+         return fG.reconfigure.of({
+           compartment: this,
+           extension: VV
+         })
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L15582-L15589` → after: `L1160-L1161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1160-L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L1160-L1161) · [Before (L15582-L15589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L15582-L15589)

```diff
-       toJSON() {
-         var kk, mk, Gk;
-         return {
-           changes: null === (kk = this.changes) || void 0 === kk ? void 0 : kk.toJSON(),
-           mapped: null === (mk = this.mapped) || void 0 === mk ? void 0 : mk.toJSON(),
-           startSelection: null === (Gk = this.startSelection) || void 0 === Gk ? void 0 : Gk.toJSON(),
-           selectionsAfter: this.selectionsAfter.map((kk => kk.toJSON()))
-         }
+       get(VV) {
+         return VV.config.compartments.get(this)
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L15591-L15592` → after: `L1163-L1166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1163-L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L1163-L1166) · [Before (L15591-L15592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L15591-L15592)

```diff
-       static fromJSON(kk) {
-         return new vk(kk.changes && xk.ChangeSet.fromJSON(kk.changes), [], kk.mapped && xk.c.fromJSON(kk.mapped), kk.startSelection && xk.k.fromJSON(kk.startSelection), kk.selectionsAfter.map(xk.k.fromJSON))
+     }
+     class KG {
+       constructor(VV, GV) {
+         this.compartment = VV, this.inner = GV
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L15594-L15598` → after: `L1168-L1233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1168-L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L1168-L1233) · [Before (L15594-L15598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L15594-L15598)

```diff
-       static fromTransaction(kk, mk) {
-         let Gk = Dk;
-         for (let Qk of kk.startState.facet(qk)) {
-           let mk = Qk(kk);
-           mk.length && (Gk = Gk.concat(mk))
+     }
+     class yG {
+       constructor(VV, GV, FV, kV, iV, lV) {
+         for (this.base = VV, this.compartments = GV, this.dynamicSlots = FV, this.address = kV, this.staticValues = iV, this.facets = lV, this.statusTemplate = []; this.statusTemplate.length < FV.length;) this.statusTemplate.push(0)
+       }
+       staticFacet(VV) {
+         let GV = this.address[VV.id];
+         return null == GV ? VV.default : this.staticValues[GV >> 1]
+       }
+       static resolve(VV, GV, FV) {
+         let kV = [],
+           iV = Object.create(null),
+           lV = new Map;
+         for (let XV of function(VV, GV, FV) {
+             let kV = [
+                 [],
+ ... (50 more added lines; see GitHub link above)
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L15600` → after: `L1235-L1236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1235-L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L1235-L1236) · [Before (L15600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L15600)

```diff
-         return !Gk.length && kk.changes.empty ? null : new vk(kk.changes.invert(kk.startState.doc), Gk, void 0, mk || kk.startState.selection, Dk)
+         let dV = yV.map((VV => VV(fV)));
+         return new yG(VV, lV, dV, fV, KV, iV)
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L15614` → after: `L1241-L1248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1241-L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L1241-L1248) · [Before (L15614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L15614)

```diff
-       return kk.length ? mk.length ? kk.concat(mk) : kk : mk
+       if (1 & GV) return 2;
+       let FV = GV >> 1,
+         kV = VV.status[FV];
+       if (4 == kV) throw new Error("Cyclic dependency between fields and/or facets");
+       if (2 & kV) return kV;
+       VV.status[FV] = 4;
+       let iV = VV.computeSlot(VV, VV.config.dynamicSlots[FV]);
+       return VV.status[FV] = 2 | iV
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L15620-L15625` → after: `L1252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L1252) · [Before (L15620-L15625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L15620-L15625)

```diff
-       if (kk.length) {
-         let Gk = kk[kk.length - 1],
-           Qk = Gk.selectionsAfter.slice(Math.max(0, Gk.selectionsAfter.length - ak));
-         return Qk.length && Qk[Qk.length - 1].eq(mk) ? kk : (Qk.push(mk), Sk(kk, kk.length - 1, 1e9, Gk.setSelAfter(Qk)))
-       }
-       return [vk.selection([mk])]
+       return 1 & GV ? VV.config.staticValues[GV >> 1] : VV.values[GV >> 1]
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L15627-L15631` → after: `L1254-L1275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1254-L1275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L1254-L1275) · [Before (L15627-L15631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L15627-L15631)

```diff
- 
-     function Ek(kk) {
-       let mk = kk[kk.length - 1],
-         Gk = kk.slice();
-       return Gk[kk.length - 1] = mk.setSelAfter(mk.selectionsAfter.slice(0, mk.selectionsAfter.length - 1)), Gk
+     const XG = HV.define(),
+       MG = HV.define({
+         combine: VV => VV.some((VV => VV)),
+         static: !0
+       }),
+       LG = HV.define({
+         combine: VV => VV.length ? VV[0] : void 0,
+         static: !0
+       }),
+       jG = HV.define(),
+       RG = HV.define(),
+       eG = HV.define(),
+       gG = HV.define({
+         combine: VV => !!VV.length && VV[0]
+       });
+     class YG {
+ ... (6 more added lines; see GitHub link above)
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L15633-L15644` → after: `L1277-L1279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1277-L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L1277-L1279) · [Before (L15633-L15644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L15633-L15644)

```diff
- 
-     function Yk(kk, mk) {
-       if (!kk.length) return kk;
-       let Gk = kk.length,
-         Qk = Dk;
-       for (; Gk;) {
-         let hk = Ok(kk[Gk - 1], mk, Qk);
-         if (hk.changes && !hk.changes.empty || hk.effects.length) {
-           let mk = kk.slice(0, Gk);
-           return mk[Gk - 1] = hk, mk
-         }
-         mk = hk.mapped, Gk--, Qk = hk.selectionsAfter
+     class wG {
+       of(VV) {
+         return new YG(this, VV)
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L15648-L15655` → after: `L1282-L1288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1282-L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L1282-L1288) · [Before (L15648-L15655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L15648-L15655)

```diff
- 
-     function Ok(kk, mk, Gk) {
-       let Qk = uk(kk.selectionsAfter.length ? kk.selectionsAfter.map((kk => kk.map(mk))) : Dk, Gk);
-       if (!kk.changes) return vk.selection(Qk);
-       let hk = kk.changes.map(mk),
-         ck = mk.mapDesc(kk.changes, !0),
-         Hk = kk.mapped ? kk.mapped.composeDesc(ck) : ck;
-       return new vk(hk, xk.C.mapEffects(kk.effects, mk), Hk, kk.startSelection.map(ck), Qk)
+     class oG {
+       constructor(VV) {
+         this.map = VV
+       }
+       of(VV) {
+         return new OG(this, VV)
+       }
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L15660-L15665` → after: `L1292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L1292) · [Before (L15660-L15665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L15660-L15665)

```diff
-         let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-           Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : void 0;
-         this.done = kk, this.undone = mk, this.prevTime = Gk, this.prevUserEvent = Qk
-       }
-       isolate() {
-         return this.prevTime ? new bk(this.done, this.undone) : this
+         this.type = VV, this.value = GV
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L15667-L15680` → after: `L1294-L1296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1294-L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L1294-L1296) · [Before (L15667-L15680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L15667-L15680)

```diff
-       addChanges(kk, mk, Gk, Qk, hk) {
-         let ck = this.done,
-           Hk = ck[ck.length - 1];
-         return ck = Hk && Hk.changes && !Hk.changes.empty && kk.changes && (!Gk || Kk.test(Gk)) && (!Hk.selectionsAfter.length && mk - this.prevTime < Qk.newGroupDelay && Qk.joinToEvent(hk, function(kk, mk) {
-           let Gk = [],
-             Qk = !1;
-           return kk.iterChangedRanges(((kk, mk) => Gk.push(kk, mk))), mk.iterChangedRanges(((kk, mk, hk, ck) => {
-             for (let xk = 0; xk < Gk.length;) {
-               let kk = Gk[xk++],
-                 mk = Gk[xk++];
-               ck >= kk && hk <= mk && (Qk = !0)
-             }
-           })), Qk
-         }(Hk.changes, kk.changes)) || "input.type.compose" == Gk) ? Sk(ck, ck.length - 1, Qk.minDepth, new vk(kk.changes.compose(Hk.changes), uk(xk.C.mapEffects(kk.effects, Hk.changes), Hk.effects), Hk.mapped, Hk.startSelection, Dk)) : Sk(ck, ck.length, Qk.minDepth, kk), new bk(c … [truncated]
+       map(VV) {
+         let GV = this.type.map(this.value, VV);
+         return void 0 === GV ? void 0 : GV == this.value ? this : new OG(this.type, GV)
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L15682-L15685` → after: `L1298-L1299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1298-L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L1298-L1299) · [Before (L15682-L15685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L15682-L15685)

```diff
-       addSelection(kk, mk, Gk, Qk) {
-         let hk = this.done.length ? this.done[this.done.length - 1].selectionsAfter : Dk;
-         return hk.length > 0 && mk - this.prevTime < Qk && Gk == this.prevUserEvent && Gk && /^select($|\.)/.test(Gk) && (ck = hk[hk.length - 1], xk = kk, ck.RM.length == xk.RM.length && 0 === ck.RM.filter(((kk, mk) => kk.empty != xk.RM[mk].empty)).length) ? this : new bk(wk(this … [truncated]
-         var ck, xk
+       is(VV) {
+         return this.type == VV
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L15687-L15688` → after: `L1301-L1302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1301-L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L1301-L1302) · [Before (L15687-L15688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L15687-L15688)

```diff
-       addMapping(kk) {
-         return new bk(Yk(this.done, kk), Yk(this.undone, kk), this.prevTime, this.prevUserEvent)
+       static define() {
+         return new oG((arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).map || (VV => VV))
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L15690-L15719` → after: `L1304-L1309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1304-L1309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L1304-L1309) · [Before (L15690-L15719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L15690-L15719)

```diff
-       pop(kk, mk, Gk) {
-         let Qk = 0 == kk ? this.done : this.undone;
-         if (0 == Qk.length) return null;
-         let hk = Qk[Qk.length - 1],
-           ck = hk.selectionsAfter[0] || (hk.startSelection ? hk.startSelection.map(hk.changes.invertedDesc, 1) : mk.selection);
-         if (Gk && hk.selectionsAfter.length) return mk.update({
-           selection: hk.selectionsAfter[hk.selectionsAfter.length - 1],
-           annotations: lk.of({
-             side: kk,
-             rest: Ek(Qk),
-             selection: ck
-           }),
-           userEvent: 0 == kk ? "select.undo" : "select.redo",
-           scrollIntoView: !0
-         });
-         if (hk.changes) {
- ... (14 more removed lines; see GitHub link above)
+       static mapEffects(VV, GV) {
+         if (!VV.length) return VV;
+         let FV = [];
+         for (let kV of VV) {
+           let VV = kV.map(GV);
+           VV && FV.push(VV)
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L15721` → after: `L1311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L1311) · [Before (L15721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L15721)

```diff
-         return null
+         return FV
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L15724-L15800` → after: `L1314-L1343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1314-L1343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L1314-L1343) · [Before (L15724-L15800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L15724-L15800)

```diff
-     bk.empty = new bk(Dk, Dk);
-     const tk = [{
-       key: "Mod-z",
-       run: Lk,
-       preventDefault: !0
-     }, {
-       key: "Mod-y",
-       mac: "Mod-Shift-z",
-       run: ik,
-       preventDefault: !0
-     }, {
-       linux: "Ctrl-Shift-z",
-       run: ik,
-       preventDefault: !0
-     }, {
-       key: "Mod-u",
- ... (61 more removed lines; see GitHub link above)
+     OG.reconfigure = OG.define(), OG.appendConfig = OG.define();
+     class tG {
+       constructor(VV, GV, FV, kV, iV, lV) {
+         this.startState = VV, this.changes = GV, this.selection = FV, this.effects = kV, this.annotations = iV, this.scrollIntoView = lV, this._doc = null, this._state = null, FV && SV(FV, GV.newLength), iV.some((VV => VV.type == tG.time)) || (this.annotations = iV.concat(tG.time … [truncated]
+       }
+       static create(VV, GV, FV, kV, iV, lV) {
+         return new tG(VV, GV, FV, kV, iV, lV)
+       }
+       get newDoc() {
+         return this._doc || (this._doc = this.changes.apply(this.startState.doc))
+       }
+       get newSelection() {
+         return this.selection || this.startState.selection.map(this.changes)
+       }
+       get state() {
+         return this._state || this.startState.applyTransaction(this), this._state
+ ... (14 more added lines; see GitHub link above)
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L15806-L15830` → after: `L1348-L1355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1348-L1355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L1348-L1355) · [Before (L15806-L15830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L15806-L15830)

```diff
-       return Wk(kk, (Gk => {
-         if (!Gk.empty) return Vk(Gk, mk);
-         let Qk = kk.moveVertically(Gk, mk);
-         return Qk.head != Gk.head ? Qk : kk.moveToLineBoundary(Gk, mk)
-       }))
-     }
-     const mm = kk => km(kk, !1),
-       Gm = kk => km(kk, !0);
- 
-     function Qm(kk) {
-       let mk, Gk = kk.scrollDOM.clientHeight < kk.scrollDOM.scrollHeight - 2,
-         Qk = 0,
-         hk = 0;
-       if (Gk) {
-         for (let mk of kk.state.facet(Hk.d.scrollMargins)) {
-           let Gk = mk(kk);
- ... (9 more removed lines; see GitHub link above)
+       let FV = [];
+       for (let kV = 0, iV = 0;;) {
+         let lV, fV;
+         if (kV < VV.length && (iV == GV.length || GV[iV] >= VV[kV])) lV = VV[kV++], fV = VV[kV++];
+         else {
+           if (!(iV < GV.length)) return FV;
+           lV = GV[iV++], fV = GV[iV++]
+         }!FV.length || FV[FV.length - 1] < lV ? FV.push(lV, fV) : FV[FV.length - 1] < fV && (FV[FV.length - 1] = fV)
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L15834-L15849` → after: `L1359-L1367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1359-L1367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L1359-L1367) · [Before (L15834-L15849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L15834-L15849)

```diff
-     function hm(kk, mk) {
-       let Gk, Qk = Qm(kk),
-         {
-           state: hk
-         } = kk,
-         ck = Bk(hk.selection, (Gk => Gk.empty ? kk.moveVertically(Gk, mk, Qk.height) : Vk(Gk, mk)));
-       if (ck.eq(hk.selection)) return !1;
-       if (Qk.selfScroll) {
-         let mk = kk.coordsAtPos(hk.selection.main.head),
-           xk = kk.scrollDOM.getBoundingClientRect(),
-           Jk = xk.top + Qk.marginTop,
-           dk = xk.bottom - Qk.marginBottom;
-         mk && mk.top > Jk && mk.bottom < dk && (Gk = Hk.d.scrollIntoView(ck.main.head, {
-           y: "start",
-           yMargin: mk.top - Jk
-         }))
+     function AG(VV, GV, FV) {
+       var kV;
+       let iV, lV, fV;
+       return FV ? (iV = GV.changes, lV = CV.empty(GV.changes.length), fV = VV.changes.compose(GV.changes)) : (iV = GV.changes.map(VV.changes), lV = VV.changes.mapDesc(GV.changes, !0), fV = VV.changes.compose(iV)), {
+         changes: fV,
+         selection: GV.selection ? GV.selection.map(lV) : null === (kV = VV.selection) || void 0 === kV ? void 0 : kV.map(iV),
+         effects: OG.mapEffects(VV.effects, iV).concat(OG.mapEffects(GV.effects, lV)),
+         annotations: VV.annotations.length ? VV.annotations.concat(GV.annotations) : GV.annotations,
+         scrollIntoView: VV.scrollIntoView || GV.scrollIntoView
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L15859-L15863` → after: `L1372-L1379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1372-L1379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L1372-L1379) · [Before (L15859-L15863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L15859-L15863)

```diff
-       let Qk = kk.lineBlockAt(mk.head),
-         hk = kk.moveToLineBoundary(mk, Gk);
-       if (hk.head == mk.head && hk.head != (Gk ? Qk.to : Qk.from) && (hk = kk.moveToLineBoundary(mk, Gk, !1)), !Gk && hk.head == Qk.from && Qk.length) {
-         let Gk = /^\s*/.exec(kk.state.sliceDoc(Qk.from, Math.min(Qk.from + 100, Qk.to)))[0].length;
-         Gk && mk.head != Qk.from + Gk && (hk = xk.k.cursor(Qk.from + Gk))
+       let kV = GV.selection,
+         iV = aG(GV.annotations);
+       return GV.userEvent && (iV = iV.concat(tG.userEvent.of(GV.userEvent))), {
+         changes: GV.changes instanceof CV ? GV.changes : CV.of(GV.changes || [], FV, VV.facet(LG)),
+         selection: kV && (kV instanceof vV ? kV : vV.single(kV.anchor, kV.head)),
+         effects: aG(GV.effects),
+         annotations: iV,
+         scrollIntoView: !!GV.scrollIntoView
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L15869-L15872` → after: `L1384-L1402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1384-L1402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L1384-L1402) · [Before (L15869-L15872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L15869-L15872)

```diff
-       let Qk = !1,
-         hk = Bk(kk.selection, (mk => {
-           let hk = (0, Jk.ab)(kk, mk.head, -1) || (0, Jk.ab)(kk, mk.head, 1) || mk.head > 0 && (0, Jk.ab)(kk, mk.head - 1, 1) || mk.head < kk.doc.length && (0, Jk.ab)(kk, mk.head + 1, -1);
-           if (!hk || !hk.end) return mk;
+       let kV = TG(VV, GV.length ? GV[0] : {}, VV.doc.length);
+       GV.length && !1 === GV[0].filter && (FV = !1);
+       for (let lV = 1; lV < GV.length; lV++) {
+         !1 === GV[lV].filter && (FV = !1);
+         let iV = !!GV[lV].sequential;
+         kV = AG(kV, TG(VV, GV[lV], iV ? kV.changes.newLength : VV.doc.length), iV)
+       }
+       let iV = tG.create(VV, kV.changes, kV.selection, kV.effects, kV.annotations, kV.scrollIntoView);
+       return function(VV) {
+         let GV = VV.startState,
+           FV = GV.facet(eG),
+           kV = VV;
+         for (let iV = FV.length - 1; iV >= 0; iV--) {
+           let lV = FV[iV](VV);
+           lV && Object.keys(lV).length && (kV = AG(kV, TG(GV, lV, VV.changes.newLength), !0))
+         }
+ ... (3 more added lines; see GitHub link above)
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L15874-L15899` → after: `L1404-L1427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1404-L1427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L1404-L1427) · [Before (L15874-L15899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L15874-L15899)

```diff
-           let ck = hk.start.from == mk.head ? hk.end.to : hk.end.from;
-           return Gk ? xk.k.range(mk.anchor, ck) : xk.k.cursor(ck)
-         }));
-       return !!Qk && (mk(Nk(kk, hk)), !0)
-     }
- 
-     function dm(kk, mk) {
-       let Gk = Bk(kk.state.selection, (kk => {
-         let Gk = mk(kk);
-         return xk.k.range(kk.anchor, Gk.head, Gk.goalColumn, Gk.bidiLevel || void 0, Gk.assoc)
-       }));
-       return !Gk.eq(kk.state.selection) && (kk.dispatch(Nk(kk.state, Gk)), !0)
-     }
- 
-     function Zm(kk, mk) {
-       return dm(kk, (Gk => kk.moveByChar(Gk, mk)))
- ... (10 more removed lines; see GitHub link above)
+         for (let iV of GV.facet(jG)) {
+           let GV = iV(VV);
+           if (!1 === GV) {
+             FV = !1;
+             break
+           }
+           Array.isArray(GV) && (FV = !0 === FV ? GV : qG(FV, GV))
+         }
+         if (!0 !== FV) {
+           let kV, iV;
+           if (!1 === FV) iV = VV.changes.invertedDesc, kV = CV.empty(GV.doc.length);
+           else {
+             let GV = VV.changes.filter(FV);
+             kV = GV.changes, iV = GV.filtered.mapDesc(GV.changes).invertedDesc
+           }
+           VV = tG.create(GV, kV, VV.selection && VV.selection.map(iV), OG.mapEffects(VV.effects, iV), VV.annotations, VV.scrollIntoView)
+ ... (8 more added lines; see GitHub link above)
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L15901-L15902` → after: `L1429-L1430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1429-L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L1429-L1430) · [Before (L15901-L15902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L15901-L15902)

```diff
-     const Xm = kk => em(kk, !1),
-       Um = kk => em(kk, !0);
+     tG.time = YG.define(), tG.userEvent = YG.define(), tG.addToHistory = YG.define(), tG.remote = YG.define();
+     const pG = [];
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L15904-L15905` → after: `L1432-L1433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1432-L1433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L1432-L1433) · [Before (L15904-L15905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L15904-L15905)

```diff
-     function gm(kk, mk) {
-       return dm(kk, (Gk => kk.moveVertically(Gk, mk, Qm(kk).height)))
+     function aG(VV) {
+       return null == VV ? pG : Array.isArray(VV) ? VV : [VV]
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L15907-L15946` → after: `L1435-L1442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1435-L1442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L1435-L1442) · [Before (L15907-L15946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L15907-L15946)

```diff
-     const lm = kk => gm(kk, !1),
-       pm = kk => gm(kk, !0),
-       qm = kk => {
-         let {
-           state: mk,
-           dispatch: Gk
-         } = kk;
-         return Gk(Nk(mk, {
-           anchor: 0
-         })), !0
-       },
-       Cm = kk => {
-         let {
-           state: mk,
-           dispatch: Gk
-         } = kk;
- ... (24 more removed lines; see GitHub link above)
+     var BG = function(VV) {
+       return VV[VV.Word = 0] = "Word", VV[VV.Space = 1] = "Space", VV[VV.Other = 2] = "Other", VV
+     }(BG || (BG = {}));
+     const mG = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;
+     let DG;
+     try {
+       DG = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
+     } catch (FF) {}
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L15948-L15959` → after: `L1444-L1451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1444-L1451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L1444-L1451) · [Before (L15948-L15959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L15948-L15959)

```diff
-     function Pm(kk, mk) {
-       let {
-         state: Gk
-       } = kk, Qk = Gk.selection, hk = Gk.selection.RM.slice();
-       for (let ck of Gk.selection.RM) {
-         let Qk = Gk.doc.lineAt(ck.head);
-         if (mk ? Qk.to < kk.state.doc.length : Qk.from > 0)
-           for (let Gk = ck;;) {
-             let ck = kk.moveVertically(Gk, mk);
-             if (ck.head < Qk.from || ck.head > Qk.to) {
-               hk.some((kk => kk.head == ck.head)) || hk.push(ck);
-               break
+     function CG(VV) {
+       return GV => {
+         if (!/\S/.test(GV)) return BG.Space;
+         if (function(VV) {
+             if (DG) return DG.test(VV);
+             for (let GV = 0; GV < VV.length; GV++) {
+               let FV = VV[GV];
+               if (/\w/.test(FV) || FV > "\x80" && (FV.toUpperCase() != FV.toLowerCase() || mG.test(FV))) return !0
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L15961-L15963` → after: `L1453-L1457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1453-L1457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L1453-L1457) · [Before (L15961-L15963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L15961-L15963)

```diff
-             if (ck.head == Gk.head) break;
-             Gk = ck
-           }
+             return !1
+           }(GV)) return BG.Word;
+         for (let FV = 0; FV < VV.length; FV++)
+           if (GV.indexOf(VV[FV]) > -1) return BG.Word;
+         return BG.Other
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L15967-L15977` → after: `L1460-L1480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1460-L1480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L1460-L1480) · [Before (L15967-L15977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L15967-L15977)

```diff
- 
-     function Lm(kk, mk) {
-       if (kk.state.readOnly) return !1;
-       let Gk = "delete.selection",
-         {
-           state: Qk
-         } = kk,
-         hk = Qk.changeByRange((Qk => {
-           let {
-             from: hk,
-             to: ck
+     class UG {
+       constructor(VV, GV, FV, kV, iV, lV) {
+         this.config = VV, this.doc = GV, this.selection = FV, this.values = kV, this.status = VV.statusTemplate.slice(), this.computeSlot = iV, lV && (lV._state = this);
+         for (let fV = 0; fV < this.config.dynamicSlots.length; fV++) IG(this, fV << 1);
+         this.computeSlot = null
+       }
+       field(VV) {
+         let GV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           FV = this.config.address[VV.id];
+         if (null != FV) return IG(this, FV), dG(this, FV);
+         if (GV) throw new RangeError("Field is not present in this state")
+       }
+       update() {
+         for (var VV = arguments.length, GV = new Array(VV), FV = 0; FV < VV; FV++) GV[FV] = arguments[FV];
+         return cG(this, GV, !0)
+       }
+ ... (5 more added lines; see GitHub link above)
```

#### 171. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L15979-L15990` → after: `L1482-L1544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1482-L1544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L1482-L1544) · [Before (L15979-L15990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L15979-L15990)

```diff
-           if (hk == ck) {
-             let xk = mk(Qk);
-             xk < hk ? (Gk = "delete.backward", xk = im(kk, xk, !1)) : xk > hk && (Gk = "delete.forward", xk = im(kk, xk, !0)), hk = Math.min(hk, xk), ck = Math.max(ck, xk)
-           } else hk = im(kk, hk, !1), ck = im(kk, ck, !0);
-           return hk == ck ? {
-             range: Qk
-           } : {
-             changes: {
-               from: hk,
-               to: ck
-             },
-             range: xk.k.cursor(hk, hk < Qk.head ? -1 : 1)
+         for (let fV of VV.effects) fV.is(fG.reconfigure) ? (FV && (iV = new Map, FV.compartments.forEach(((VV, GV) => iV.set(GV, VV))), FV = null), iV.set(fV.value.compartment, fV.value.extension)) : fV.is(OG.reconfigure) ? (FV = null, kV = fV.value) : fV.is(OG.appendConfig) && ( … [truncated]
+         if (FV) GV = VV.startState.values.slice();
+         else {
+           FV = yG.resolve(kV, iV, this), GV = new UG(FV, this.doc, this.selection, FV.dynamicSlots.map((() => null)), ((VV, GV) => GV.reconfigure(VV, this)), null).values
+         }
+         let lV = VV.startState.facet(MG) ? VV.newSelection : VV.newSelection.asSingle();
+         new UG(FV, VV.newDoc, lV, GV, ((GV, FV) => FV.update(GV, VV)), VV)
+       }
+       replaceSelection(VV) {
+         return "string" == typeof VV && (VV = this.toText(VV)), this.changeByRange((GV => ({
+           changes: {
+             from: GV.from,
+             to: GV.to,
+             insert: VV
+           },
+           range: vV.cursor(GV.from + VV.length)
+ ... (47 more added lines; see GitHub link above)
```

#### 172. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L16020-L16032` → after: `L1547-L1585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1547-L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L1547-L1585) · [Before (L16020-L16032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L16020-L16032)

```diff
-       })),
-       Tm = kk => Im(kk, !1, !0),
-       Sm = kk => Im(kk, !0, !1),
-       um = (kk, mk) => Lm(kk, (Gk => {
-         let Qk = Gk.head,
-           {
-             state: hk
-           } = kk,
-           ck = hk.doc.lineAt(Qk),
-           Hk = hk.charCategorizer(Qk);
-         for (let kk = null;;) {
-           if (Qk == (mk ? ck.to : ck.from)) {
-             Qk == Gk.head && ck.number != (mk ? hk.doc.lines : 1) && (Qk += mk ? 1 : -1);
+       }
+       static fromJSON(VV) {
+         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+           FV = arguments.length > 2 ? arguments[2] : void 0;
+         if (!VV || "string" != typeof VV.doc) throw new RangeError("Invalid JSON representation for EditorState");
+         let kV = [];
+         if (FV)
+           for (let iV in FV)
+             if (Object.prototype.hasOwnProperty.call(VV, iV)) {
+               let GV = FV[iV],
+                 lV = VV[iV];
+               kV.push(GV.init((VV => GV.spec.fromJSON(lV, VV))))
+             } return UG.create({
+           doc: VV.doc,
+           selection: vV.fromJSON(VV.selection),
+           extensions: GV.extensions ? kV.concat([GV.extensions]) : kV
+ ... (23 more added lines; see GitHub link above)
```

#### 173. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L16034-L16040` → after: `L1587-L1597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1587-L1597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L1587-L1597) · [Before (L16034-L16040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L16034-L16040)

```diff
-           }
-           let Jk = (0, xk.X)(ck.text, Qk - ck.from, mk) + ck.from,
-             dk = ck.text.slice(Math.min(Qk, Jk) - ck.from, Math.max(Qk, Jk) - ck.from),
-             Zk = Hk(dk);
-           if (null != kk && Zk != kk) break;
-           " " == dk && Qk == Gk.head || (kk = Zk), Qk = Jk
-         }
+           } return FV.length && (VV = VV.replace(/\$(\$|\d*)/g, ((VV, GV) => {
+           if ("$" == GV) return "$";
+           let kV = +(GV || 1);
+           return !kV || kV > FV.length ? VV : FV[kV - 1]
+         }))), VV
+       }
+       languageDataAt(VV, GV) {
+         let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
+           kV = [];
+         for (let iV of this.facet(XG))
+           for (let lV of iV(this, GV, FV)) Object.prototype.hasOwnProperty.call(lV, VV) && kV.push(lV[VV]);
```

#### 174. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L16061-L16089` → after: `L1600-L1618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1600-L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L1600-L1618) · [Before (L16061-L16089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L16061-L16089)

```diff
-       return mk
-     }
- 
-     function wm(kk, mk, Gk) {
-       if (kk.readOnly) return !1;
-       let Qk = [],
-         hk = [];
-       for (let ck of am(kk)) {
-         if (Gk ? ck.to == kk.doc.length : 0 == ck.from) continue;
-         let mk = kk.doc.lineAt(Gk ? ck.to + 1 : ck.from - 1),
-           Hk = mk.length + 1;
-         if (Gk) {
-           Qk.push({
-             from: ck.to,
-             to: mk.to
-           }, {
- ... (13 more removed lines; see GitHub link above)
+       charCategorizer(VV) {
+         let GV = this.languageDataAt("wordChars", VV);
+         return CG(GV.length ? GV[0] : "")
+       }
+       wordAt(VV) {
+         let {
+           text: GV,
+           from: FV,
+           length: kV
+         } = this.doc.lineAt(VV), iV = this.charCategorizer(VV), lV = VV - FV, fV = VV - FV;
+         for (; lV > 0;) {
+           let VV = TV(GV, lV, !1);
+           if (iV(GV.slice(VV, lV)) != BG.Word) break;
+           lV = VV
+         }
+         for (; fV < kV;) {
+ ... (3 more added lines; see GitHub link above)
```

#### 175. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L16120-L16162` → after: `L1624-L1635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1624-L1635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L1624-L1635) · [Before (L16120-L16162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L16120-L16162)

```diff
-     function Om(kk) {
-       return mk => {
-         let {
-           state: Gk,
-           dispatch: Qk
-         } = mk;
-         if (Gk.readOnly) return !1;
-         let hk = Gk.changeByRange((mk => {
-           let {
-             from: Qk,
-             to: hk
-           } = mk, ck = Gk.doc.lineAt(Qk), Hk = !kk && Qk == hk && function(kk, mk) {
-             if (/\(\)|\[\]|\{\}/.test(kk.sliceDoc(mk - 1, mk + 1))) return {
-               from: mk,
-               to: mk
-             };
- ... (27 more removed lines; see GitHub link above)
+     function JG(VV, GV) {
+       let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
+         kV = {};
+       for (let iV of VV)
+         for (let VV of Object.keys(iV)) {
+           let GV = iV[VV],
+             lV = kV[VV];
+           if (void 0 === lV) kV[VV] = GV;
+           else if (lV === GV || void 0 === GV);
+           else {
+             if (!Object.hasOwnProperty.call(FV, VV)) throw new Error("Config merge conflict for field " + VV);
+             kV[VV] = FV[VV](lV, GV)
```

#### 176. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L16164-L16168` → after: `L1637-L1656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1637-L1656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L1637-L1656) · [Before (L16164-L16168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L16164-L16168)

```diff
-         }));
-         return Qk(Gk.update(hk, {
-           scrollIntoView: !0,
-           userEvent: "input"
-         })), !0
+         }
+       for (let iV in GV) void 0 === kV[iV] && (kV[iV] = GV[iV]);
+       return kV
+     }
+     UG.allowMultipleSelections = MG, UG.tabSize = HV.define({
+       combine: VV => VV.length ? VV[0] : 4
+     }), UG.lineSeparator = LG, UG.readOnly = gG, UG.phrases = HV.define({
+       compare(VV, GV) {
+         let FV = Object.keys(VV),
+           kV = Object.keys(GV);
+         return FV.length == kV.length && FV.every((FV => VV[FV] == GV[FV]))
+       }
+     }), UG.languageData = XG, UG.changeFilter = jG, UG.transactionFilter = RG, UG.transactionExtender = eG, fG.reconfigure = OG.define();
+     class EG {
+       eq(VV) {
+         return this == VV
+ ... (4 more added lines; see GitHub link above)
```

#### 177. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L16173-L16178` → after: `L1661-L1713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1661-L1713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L1661-L1713) · [Before (L16173-L16178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L16173-L16178)

```diff
-       let Gk = -1;
-       return kk.changeByRange((Qk => {
-         let hk = [];
-         for (let xk = Qk.from; xk <= Qk.to;) {
-           let ck = kk.doc.lineAt(xk);
-           ck.number > Gk && (Qk.empty || Qk.to > ck.from) && (mk(ck, hk, Qk), Gk = ck.number), xk = ck.to + 1
+       return VV == GV || VV.constructor == GV.constructor && VV.eq(GV)
+     }
+     EG.prototype.startSide = EG.prototype.endSide = 0, EG.prototype.point = !1, EG.prototype.mapMode = mV.TrackDel;
+     class rG {
+       constructor(VV, GV, FV) {
+         this.from = VV, this.to = GV, this.value = FV
+       }
+       static create(VV, GV, FV) {
+         return new rG(VV, GV, FV)
+       }
+     }
+ 
+     function ZG(VV, GV) {
+       return VV.from - GV.from || VV.value.startSide - GV.value.startSide
+     }
+     class WG {
+ ... (37 more added lines; see GitHub link above)
```

#### 178. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L16182-L16183` → after: `L1716-L1717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1716-L1717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L1716-L1717) · [Before (L16182-L16183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L16182-L16183)

```diff
-           changes: hk,
-           range: xk.k.range(ck.mapPos(Qk.anchor, 1), ck.mapPos(Qk.head, 1))
+           mapped: FV.length ? new WG(kV, iV, FV, fV) : null,
+           pos: lV
```

#### 179. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L16185` → after: `L1719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L1719) · [Before (L16185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L16185)

```diff
-       }))
+       }
```

#### 180. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L16187-L16201` → after: `L1721-L1741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1721-L1741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L1721-L1741) · [Before (L16187-L16201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L16187-L16201)

```diff
-     const bm = kk => {
-         let {
-           state: mk,
-           dispatch: Gk
-         } = kk;
-         return !mk.readOnly && (Gk(mk.update(Km(mk, ((kk, Gk) => {
-           Gk.push({
-             from: kk.from,
-             insert: mk.facet(Jk.Z)
-           })
-         })), {
-           userEvent: "input.indent"
-         })), !0)
-       },
-       tm = kk => {
+     class vG {
+       constructor(VV, GV, FV, kV) {
+         this.chunkPos = VV, this.chunk = GV, this.nextLayer = FV, this.maxPoint = kV
+       }
+       static create(VV, GV, FV, kV) {
+         return new vG(VV, GV, FV, kV)
+       }
+       get length() {
+         let VV = this.chunk.length - 1;
+         return VV < 0 ? 0 : Math.max(this.chunkEnd(VV), this.nextLayer.length)
+       }
+       get size() {
+         if (this.isEmpty) return 0;
+         let VV = this.nextLayer.size;
+         for (let GV of this.chunk) VV += GV.value.length;
+         return VV
+ ... (5 more added lines; see GitHub link above)
```

#### 181. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L16203-L16592` → after: `L1743-L1763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1743-L1763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L1743-L1763) · [Before (L16203-L16592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L16203-L16592)

```diff
-           state: mk,
-           dispatch: Gk
-         } = kk;
-         return !mk.readOnly && (Gk(mk.update(Km(mk, ((kk, Gk) => {
-           let Qk = /^\s*/.exec(kk.text)[0];
-           if (!Qk) return;
-           let hk = (0, xk.W)(Qk, mk.tabSize),
-             ck = 0,
-             Hk = (0, Jk.Y)(mk, Math.max(0, hk - (0, Jk.R)(mk)));
-           for (; ck < Qk.length && ck < Hk.length && Qk.charCodeAt(ck) == Hk.charCodeAt(ck);) ck++;
-           Gk.push({
-             from: kk.from + ck,
-             to: kk.from + Qk.length,
-             insert: Hk.slice(ck)
-           })
-         })), {
- ... (374 more removed lines; see GitHub link above)
+           add: GV = [],
+           sort: FV = !1,
+           filterFrom: kV = 0,
+           filterTo: iV = this.length
+         } = VV, lV = VV.filter;
+         if (0 == GV.length && !lV) return this;
+         if (FV && (GV = GV.slice().sort(ZG)), this.isEmpty) return GV.length ? vG.of(GV) : this;
+         let fV = new HG(this, null, -1).goto(0),
+           KV = 0,
+           yV = [],
+           IV = new SG;
+         for (; fV.value || KV < GV.length;)
+           if (KV < GV.length && (fV.from - GV[KV].from || fV.startSide - GV[KV].value.startSide) >= 0) {
+             let VV = GV[KV++];
+             IV.addInner(VV.from, VV.to, VV.value) || yV.push(VV)
+           } else 1 == fV.rangeIndex && fV.chunkIndex < this.chunk.length && (KV == GV.length || this.chunkEnd(fV.chunkIndex) < GV[KV].from) && (!lV || kV > this.chunkEnd(fV.chunkIndex) || iV < this.chunkPos[fV.chunkIndex]) && IV.addChunk(this.chunkPos[fV.chunkIndex], this.chunk[f … [truncated]
+ ... (5 more added lines; see GitHub link above)
```

#### 182. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L16594-L16646` → after: `L1765-L1782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1765-L1782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L1765-L1782) · [Before (L16594-L16646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L16594-L16646)

```diff
-       }, {
-         key: "Ctrl-Alt-h",
-         run: Dm
-       }, {
-         key: "Ctrl-o",
-         run: kk => {
-           let {
-             state: mk,
-             dispatch: Gk
-           } = kk;
-           if (mk.readOnly) return !1;
-           let Qk = mk.changeByRange((kk => ({
-             changes: {
-               from: kk.from,
-               to: kk.to,
-               insert: xk.K.of(["", ""])
- ... (37 more removed lines; see GitHub link above)
+       }
+       map(VV) {
+         if (VV.empty || this.isEmpty) return this;
+         let GV = [],
+           FV = [],
+           kV = -1;
+         for (let lV = 0; lV < this.chunk.length; lV++) {
+           let iV = this.chunkPos[lV],
+             fV = this.chunk[lV],
+             KV = VV.touchesRange(iV, iV + fV.length);
+           if (!1 === KV) kV = Math.max(kV, fV.maxPoint), GV.push(fV), FV.push(VV.mapPos(iV));
+           else if (!0 === KV) {
+             let {
+               mapped: lV,
+               pos: KV
+             } = fV.map(iV, VV);
+ ... (2 more added lines; see GitHub link above)
```

#### 183. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L16648-L16768` → after: `L1784-L1792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1784-L1792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L1784-L1792) · [Before (L16648-L16768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L16648-L16768)

```diff
-       }, {
-         key: "Ctrl-v",
-         run: xm
-       }].map((kk => ({
-         mac: kk.key,
-         run: kk.run,
-         shift: kk.shift
-       }))))),
-       Nm = {
-         key: "Tab",
-         run: bm,
-         shift: tm
-       };
-     var Wm = Gk(54626),
-       Vm = Gk(54582),
-       zm = Gk(54629),
- ... (105 more removed lines; see GitHub link above)
+         let iV = this.nextLayer.map(VV);
+         return 0 == GV.length ? iV : new vG(FV, GV, iV || vG.empty, kV)
+       }
+       between(VV, GV, FV) {
+         if (!this.isEmpty) {
+           for (let kV = 0; kV < this.chunk.length; kV++) {
+             let iV = this.chunkPos[kV],
+               lV = this.chunk[kV];
+             if (GV >= iV && VV <= iV + lV.length && !1 === lV.between(iV, VV - iV, GV - iV, FV)) return
```

#### 184. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L16830-L16835` → after: `L1797-L1799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1797-L1799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L1797-L1799) · [Before (L16830-L16835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L16830-L16835)

```diff
-     }, {
-       dark: !1
-     });
-     class UG {
-       constructor(kk, mk) {
-         this.timeLeftMS = void 0, this.timeoutMS = void 0, this.isCancelled = !1, this.isTimeExhausted = !1, this.callbacks = [], this.timeLeftMS = mk, this.timeoutMS = mk, this.callbacks.push(kk)
+       iter() {
+         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+         return nG.from([this]).goto(VV)
```

#### 185. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L16837-L16847` → after: `L1801-L1831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1801-L1831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L1801-L1831) · [Before (L16837-L16847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L16837-L16847)

```diff
-       kM() {
-         if (!this.isCancelled && !this.isTimeExhausted && (this.timeLeftMS--, this.timeLeftMS <= 0)) {
-           this.isTimeExhausted = !0;
-           var kk = this.callbacks.slice();
-           this.callbacks.length = 0, kk.forEach((kk => {
-             try {
-               kk()
-             } catch (mk) {
-               console.error("TimeoutLatch callback error:", mk)
-             }
-           }))
+       get isEmpty() {
+         return this.nextLayer == this
+       }
+       static iter(VV) {
+         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return nG.from(VV).goto(GV)
+       }
+       static compare(VV, GV, FV, kV) {
+         let iV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
+           lV = VV.filter((VV => VV.maxPoint > 0 || !VV.isEmpty && VV.maxPoint >= iV)),
+           fV = GV.filter((VV => VV.maxPoint > 0 || !VV.isEmpty && VV.maxPoint >= iV)),
+           KV = PG(lV, fV, FV),
+           yV = new sG(lV, KV, iV),
+           IV = new sG(fV, KV, iV);
+         FV.iterGaps(((VV, GV, FV) => NG(yV, VV, IV, GV, FV, kV))), FV.empty && 0 == FV.length && NG(yV, 0, IV, 0, 0, kV)
+       }
+ ... (15 more added lines; see GitHub link above)
```

#### 186. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L16850-L16851` → after: `L1834-L1847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1834-L1847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L1834-L1847) · [Before (L16850-L16851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L16850-L16851)

```diff
-       cancel() {
-         this.isCancelled = !0, this.callbacks.length = 0
+       static spans(VV, GV, FV, kV) {
+         let iV = new sG(VV, null, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1).goto(GV),
+           lV = GV,
+           fV = iV.openStart;
+         for (;;) {
+           let VV = Math.min(iV.to, FV);
+           if (iV.point) {
+             let FV = iV.activeForPoint(iV.to),
+               KV = iV.pointFrom < GV ? FV.length + 1 : iV.point.startSide < 0 ? FV.length : Math.min(FV.length, fV);
+             kV.point(lV, VV, iV.point, FV, KV, iV.pointRank), fV = Math.min(iV.openEnd(VV), FV.length)
+           } else VV > lV && (kV.span(lV, VV, iV.active, fV), fV = iV.openEnd(VV));
+           if (iV.to > FV) return fV + (iV.point && iV.to > FV ? 1 : 0);
+           lV = iV.to, iV.next()
+         }
```

#### 187. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L16853-L16854` → after: `L1849-L1861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1849-L1861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L1849-L1861) · [Before (L16853-L16854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L16853-L16854)

```diff
-       reset() {
-         this.timeLeftMS = this.timeoutMS, this.isCancelled = !1, this.isTimeExhausted = !1
+       static of (VV) {
+         let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           FV = new SG;
+         for (let kV of VV instanceof rG ? [VV] : GV ? function(VV) {
+             if (VV.length > 1)
+               for (let GV = VV[0], FV = 1; FV < VV.length; FV++) {
+                 let kV = VV[FV];
+                 if (ZG(GV, kV) > 0) return VV.slice().sort(ZG);
+                 GV = kV
+               }
+             return VV
+           }(VV) : VV) FV.add(kV.from, kV.to, kV.value);
+         return FV.finish()
```

#### 188. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L16856-L16857` → after: `L1863-L1868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1863-L1868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L1863-L1868) · [Before (L16856-L16857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L16856-L16857)

```diff
-       get isDone() {
-         return this.isCancelled || this.isTimeExhausted
+       static join(VV) {
+         if (!VV.length) return vG.empty;
+         let GV = VV[VV.length - 1];
+         for (let FV = VV.length - 2; FV >= 0; FV--)
+           for (let kV = VV[FV]; kV != vG.empty; kV = kV.nextLayer) GV = new vG(kV.chunkPos, kV.chunk, GV, Math.max(kV.maxPoint, GV.maxPoint));
+         return GV
```

#### 189. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L16862` → after: `L1877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L1877) · [Before (L16862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L16862)

```diff
-         this.interval = null, this.latches = new Set
+         this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.maxPoint = -1, this.setMaxPoint = -1, this.nextLayer = null
```

#### 190. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L16864-L16865` → after: `L1879-L1880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1879-L1880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L1879-L1880) · [Before (L16864-L16865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L16864-L16865)

```diff
-       add(kk) {
-         this.latches.add(kk), this.start()
+       add(VV, GV, FV) {
+         this.addInner(VV, GV, FV) || (this.nextLayer || (this.nextLayer = new SG)).add(VV, GV, FV)
```

#### 191. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L16867-L16868` → after: `L1882-L1885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1882-L1885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L1882-L1885) · [Before (L16867-L16868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L16867-L16868)

```diff
-       remove(kk) {
-         this.latches.delete(kk), 0 === this.latches.size && this.stop()
+       addInner(VV, GV, FV) {
+         let kV = VV - this.lastTo || FV.startSide - this.last.endSide;
+         if (kV <= 0 && (VV - this.lastFrom || FV.startSide - this.last.startSide) < 0) throw new Error("Ranges must be added sorted by `from` position and `startSide`");
+         return !(kV < 0) && (250 == this.from.length && this.finishChunk(!0), this.chunkStart < 0 && (this.chunkStart = VV), this.from.push(VV - this.chunkStart), this.to.push(GV - this.chunkStart), this.last = FV, this.lastFrom = VV, this.lastTo = GV, this.value.push(FV), FV.poi … [truncated]
```

#### 192. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L16870-L16875` → after: `L1887-L1894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1887-L1894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L1887-L1894) · [Before (L16870-L16875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L16870-L16875)

```diff
-       start() {
-         null === this.interval && (this.interval = setInterval((() => {
-           this.latches.forEach((kk => {
-             kk.kM(), kk.isDone && this.remove(kk)
-           }))
-         }), 1))
+       addChunk(VV, GV) {
+         if ((VV - this.lastTo || GV.value[0].startSide - this.last.endSide) < 0) return !1;
+         this.from.length && this.finishChunk(!0), this.setMaxPoint = Math.max(this.setMaxPoint, GV.maxPoint), this.chunks.push(GV), this.chunkPos.push(VV);
+         let FV = GV.value.length - 1;
+         return this.last = GV.value[FV], this.lastFrom = GV.from[FV] + VV, this.lastTo = GV.to[FV] + VV, !0
+       }
+       finish() {
+         return this.finishInner(vG.empty)
```

#### 193. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L16877-L16878` → after: `L1896-L1899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1896-L1899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L1896-L1899) · [Before (L16877-L16878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L16877-L16878)

```diff
-       stop() {
-         null !== this.interval && (clearInterval(this.interval), this.interval = null)
+       finishInner(VV) {
+         if (this.from.length && this.finishChunk(!1), 0 == this.chunks.length) return VV;
+         let GV = vG.create(this.chunkPos, this.chunks, this.nextLayer ? this.nextLayer.finishInner(VV) : VV, this.setMaxPoint);
+         return this.from = null, GV
```

#### 194. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L16885-L16971` → after: `L1903-L1911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1903-L1911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L1903-L1911) · [Before (L16885-L16971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L16885-L16971)

```diff
-     function CG(kk) {
-       var {
-         value: mk,
-         selection: Gk,
-         onChange: Qk,
-         onStatistics: hk,
-         onCreateEditor: Jk,
-         onUpdate: dk,
-         extensions: Zk = qG,
-         autoFocus: jk,
-         theme: Mk = "light",
-         height: nk = null,
-         minHeight: ek = null,
-         maxHeight: Xk = null,
-         width: Uk = null,
-         minWidth: gk = null,
- ... (71 more removed lines; see GitHub link above)
+     function PG(VV, GV, FV) {
+       let kV = new Map;
+       for (let lV of VV)
+         for (let VV = 0; VV < lV.chunk.length; VV++) lV.chunk[VV].maxPoint <= 0 && kV.set(lV.chunk[VV], lV.chunkPos[VV]);
+       let iV = new Set;
+       for (let lV of GV)
+         for (let VV = 0; VV < lV.chunk.length; VV++) {
+           let GV = kV.get(lV.chunk[VV]);
+           null == GV || (FV ? FV.mapPos(GV) : GV) != lV.chunkPos[VV] || (null === FV || void 0 === FV ? void 0 : FV.touchesRange(GV, GV + lV.chunk[VV].length)) || iV.add(lV.chunk[VV])
```

#### 195. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L16973-L16997` → after: `L1913-L1934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1913-L1934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L1913-L1934) · [Before (L16973-L16997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L16973-L16997)

```diff
-         return !1 === Gk && dk.push(Hk.d.editable.of(!1)), Qk && dk.push(xk.l.readOnly.of(!0)), [...dk]
-       }({
-         theme: Mk,
-         editable: qk,
-         readOnly: Ck,
-         placeholder: pk,
-         indentWithTab: Rk,
-         basicSetup: Pk
-       }), Kk = [Yk, Ek, ...Ok];
-       return dk && "function" === typeof dk && Kk.push(Hk.d.updateListener.of(dk)), Kk = Kk.concat(Zk), (0, ck.useLayoutEffect)((() => {
-         if (Ik && !uk) {
-           var kk = {
-               doc: mk,
-               selection: Gk,
-               extensions: Kk
-             },
- ... (9 more removed lines; see GitHub link above)
+       return iV
+     }
+     class HG {
+       constructor(VV, GV, FV) {
+         let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+         this.layer = VV, this.skip = GV, this.minPoint = FV, this.rank = kV
+       }
+       get startSide() {
+         return this.value ? this.value.startSide : 0
+       }
+       get endSide() {
+         return this.value ? this.value.endSide : 0
+       }
+       goto(VV) {
+         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
+         return this.chunkIndex = this.rangeIndex = 0, this.gotoInner(VV, GV, !1), this
+ ... (6 more added lines; see GitHub link above)
```

#### 196. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L16999-L17000` → after: `L1936-L1938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1936-L1938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L1936-L1938) · [Before (L16999-L17000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L16999-L17000)

```diff
-         return () => {
-           vk && (Dk(void 0), Sk(void 0))
+         if (this.chunkIndex < this.layer.chunk.length) {
+           let kV = this.layer.chunk[this.chunkIndex].findIndex(VV - this.layer.chunkPos[this.chunkIndex], GV, !0);
+           (!FV || this.rangeIndex < kV) && this.setRangeIndex(kV)
```

#### 197. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L17002-L17026` → after: `L1940-L1954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1940-L1954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L1940-L1954) · [Before (L17002-L17026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L17002-L17026)

```diff
-       }), [Ik, uk]), (0, ck.useEffect)((() => {
-         kk.container && Tk(kk.container)
-       }), [kk.container]), (0, ck.useEffect)((() => () => {
-         vk && (vk.destroy(), Sk(void 0)), ak.current && (ak.current.cancel(), ak.current = null)
-       }), [vk]), (0, ck.useEffect)((() => {
-         jk && vk && vk.focus()
-       }), [jk, vk]), (0, ck.useEffect)((() => {
-         vk && vk.dispatch({
-           effects: xk.C.reconfigure.of(Kk)
-         })
-       }), [Mk, Zk, nk, ek, Xk, Uk, gk, lk, pk, qk, Ck, Rk, Pk, Qk, dk]), (0, ck.useEffect)((() => {
-         if (void 0 !== mk) {
-           var kk = vk ? vk.state.doc.toString() : "";
-           if (vk && mk !== kk) {
-             var Gk = () => {
-               vk && mk !== vk.state.doc.toString() && vk.dispatch({
- ... (9 more removed lines; see GitHub link above)
+         this.next()
+       }
+       forward(VV, GV) {
+         (this.to - VV || this.endSide - GV) < 0 && this.gotoInner(VV, GV, !0)
+       }
+       next() {
+         for (;;) {
+           if (this.chunkIndex == this.layer.chunk.length) {
+             this.from = this.to = 1e9, this.value = null;
+             break
+           } {
+             let VV = this.layer.chunkPos[this.chunkIndex],
+               GV = this.layer.chunk[this.chunkIndex],
+               FV = VV + GV.from[this.rangeIndex];
+             if (this.from = FV, this.to = VV + GV.to[this.rangeIndex], this.value = GV.value[this.rangeIndex], this.setRangeIndex(this.rangeIndex + 1), this.minPoint < 0 || this.value.point && this.to - this.from >= this.minPoint) break
```

#### 198. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L17029-L17035` → after: `L1957-L1969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1957-L1969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L1957-L1969) · [Before (L17029-L17035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L17029-L17035)

```diff
-       }), [mk, vk]), {
-         state: uk,
-         setState: Dk,
-         view: vk,
-         setView: Sk,
-         container: Ik,
-         setContainer: Tk
+       }
+       setRangeIndex(VV) {
+         if (VV == this.layer.chunk[this.chunkIndex].value.length) {
+           if (this.chunkIndex++, this.skip)
+             for (; this.chunkIndex < this.layer.chunk.length && this.skip.has(this.layer.chunk[this.chunkIndex]);) this.chunkIndex++;
+           this.rangeIndex = 0
+         } else this.rangeIndex = VV
+       }
+       nextChunk() {
+         this.chunkIndex++, this.rangeIndex = 0, this.next()
+       }
+       compare(VV) {
+         return this.from - VV.from || this.startSide - VV.startSide || this.rank - VV.rank || this.to - VV.to || this.endSide - VV.endSide
```

#### 199. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L17038-L17123` → after: `L1972-L2003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1972-L2003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L1972-L2003) · [Before (L17038-L17123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L17038-L17123)

```diff
-     var oG = Gk(1322),
-       RG = ["className", "value", "selection", "extensions", "onChange", "onStatistics", "onCreateEditor", "onUpdate", "autoFocus", "theme", "height", "minHeight", "maxHeight", "width", "minWidth", "maxWidth", "basicSetup", "placeholder", "indentWithTab", "editable", "readOnly",  … [truncated]
-       PG = (0, ck.forwardRef)(((kk, mk) => {
-         var {
-           className: Gk,
-           value: xk = "",
-           selection: Hk,
-           extensions: Jk = [],
-           onChange: dk,
-           onStatistics: Zk,
-           onCreateEditor: jk,
-           onUpdate: Mk,
-           autoFocus: nk,
-           theme: ek = "light",
-           height: Xk,
-           minHeight: Uk,
- ... (70 more removed lines; see GitHub link above)
+     class nG {
+       constructor(VV) {
+         this.heap = VV
+       }
+       static from(VV) {
+         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
+           kV = [];
+         for (let iV = 0; iV < VV.length; iV++)
+           for (let lV = VV[iV]; !lV.isEmpty; lV = lV.nextLayer) lV.maxPoint >= FV && kV.push(new HG(lV, GV, FV, iV));
+         return 1 == kV.length ? kV[0] : new nG(kV)
+       }
+       get startSide() {
+         return this.value ? this.value.startSide : 0
+       }
+       goto(VV) {
+ ... (16 more added lines; see GitHub link above)
```

#### 200. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L17130-L17135` → after: `L2008-L2013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R2008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L2008-L2013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L2008-L2013) · [Before (L17130-L17135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L17130-L17135)

```diff
-       if ("string" == typeof mk) kk.appendChild(document.createTextNode(mk));
-       else if (null == mk);
-       else if (null != mk.nodeType) kk.appendChild(mk);
-       else {
-         if (!Array.isArray(mk)) throw new RangeError("Unsupported child node: " + mk);
-         for (var Gk = 0; Gk < mk.length; Gk++) hk(kk, mk[Gk])
+       for (let FV = VV[GV];;) {
+         let kV = 1 + (GV << 1);
+         if (kV >= VV.length) break;
+         let iV = VV[kV];
+         if (kV + 1 < VV.length && iV.compare(VV[kV + 1]) >= 0 && (iV = VV[kV + 1], kV++), FV.compare(iV) < 0) break;
+         VV[kV] = FV, VV[GV] = iV, GV = kV
```

#### 201. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L17150-L17174` → after: `L2017-L2018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R2017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L2017-L2018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L2017-L2018) · [Before (L17150-L17174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L17150-L17174)

```diff
-       constructor(kk, mk) {
-         this.rules = [];
-         let {
-           finish: Gk
-         } = mk || {};
- 
-         function Qk(kk) {
-           return /^@/.test(kk) ? [kk] : kk.split(/,\s*/)
-         }
- 
-         function hk(kk, mk, ck, xk) {
-           let Hk = [],
-             Jk = /^@(\w+)\b/.exec(kk[0]),
-             dk = Jk && "keyframes" == Jk[1];
-           if (Jk && null == mk) return ck.push(kk[0] + ";");
-           for (let Gk in mk) {
- ... (9 more removed lines; see GitHub link above)
+       constructor(VV, GV, FV) {
+         this.minPoint = FV, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = nG.from(VV, GV, FV)
```

#### 202. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L17176-L17177` → after: `L2020-L2022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R2020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L2020-L2022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L2020-L2022) · [Before (L17176-L17177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L17176-L17177)

```diff
-       getRules() {
-         return this.rules.join("\n")
+       goto(VV) {
+         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
+         return this.cursor.goto(VV, GV), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = VV, this.endSide = GV, this.openStart = -1, this.next(), this
```

#### 203. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L17179-L17181` → after: `L2024-L2026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R2024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L2024-L2026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L2024-L2026) · [Before (L17179-L17181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L17179-L17181)

```diff
-       static newName() {
-         let kk = ck[Qk] || 1;
-         return ck[Qk] = kk + 1, "\u037c" + kk.toString(36)
+       forward(VV, GV) {
+         for (; this.minActive > -1 && (this.activeTo[this.minActive] - VV || this.active[this.minActive].endSide - GV) < 0;) this.removeActive(this.minActive);
+         this.cursor.forward(VV, GV)
```

#### 204. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L17183-L17186` → after: `L2028-L2029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R2028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L2028-L2029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L2028-L2029) · [Before (L17183-L17186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L17183-L17186)

```diff
-       static mount(kk, mk, Gk) {
-         let Qk = kk[hk],
-           ck = Gk && Gk.nonce;
-         Qk ? ck && Qk.setNonce(ck) : Qk = new Jk(kk, ck), Qk.mount(Array.isArray(mk) ? mk : [mk], kk)
+       removeActive(VV) {
+         bG(this.active, VV), bG(this.activeTo, VV), bG(this.activeRank, VV), this.minActive = QG(this.active, this.activeTo)
```

#### 205. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L17188-L17199` → after: `L2031-L2039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R2031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L2031-L2039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L2031-L2039) · [Before (L17188-L17199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L17188-L17199)

```diff
-     }
-     let Hk = new Map;
-     class Jk {
-       constructor(kk, mk) {
-         let Gk = kk.ownerDocument || kk,
-           Qk = Gk.defaultView;
-         if (!kk.head && kk.adoptedStyleSheets && Qk.CSSStyleSheet) {
-           let mk = Hk.get(Gk);
-           if (mk) return kk[hk] = mk;
-           this.sheet = new Qk.CSSStyleSheet, Hk.set(Gk, this)
-         } else this.styleTag = Gk.createElement("style"), mk && this.styleTag.setAttribute("nonce", mk);
-         this.modules = [], kk[hk] = this
+       addActive(VV) {
+         let GV = 0,
+           {
+             value: FV,
+             to: kV,
+             rank: iV
+           } = this.cursor;
+         for (; GV < this.activeRank.length && (iV - this.activeRank[GV] || kV - this.activeTo[GV]) > 0;) GV++;
+         hG(this.active, GV, FV), hG(this.activeTo, GV, kV), hG(this.activeRank, GV, iV), VV && hG(VV, GV, this.cursor.from), this.minActive = QG(this.active, this.activeTo)
```

#### 206. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L17201-L17210` → after: `L2041-L2053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R2041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L2041-L2053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L2041-L2053) · [Before (L17201-L17210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L17201-L17210)

```diff
-       mount(kk, mk) {
-         let Gk = this.sheet,
-           Qk = 0,
-           hk = 0;
-         for (let ck = 0; ck < kk.length; ck++) {
-           let mk = kk[ck],
-             xk = this.modules.indexOf(mk);
-           if (xk < hk && xk > -1 && (this.modules.splice(xk, 1), hk--, xk = -1), -1 == xk) {
-             if (this.modules.splice(hk++, 0, mk), Gk)
-               for (let kk = 0; kk < mk.rules.length; kk++) Gk.insertRule(mk.rules[kk], Qk++)
+       next() {
+         let VV = this.to,
+           GV = this.point;
+         this.point = null;
+         let FV = this.openStart < 0 ? [] : null;
+         for (;;) {
+           let kV = this.minActive;
+           if (kV > -1 && (this.activeTo[kV] - this.cursor.from || this.active[kV].endSide - this.cursor.startSide) < 0) {
+             if (this.activeTo[kV] > VV) {
+               this.to = this.activeTo[kV], this.endSide = this.active[kV].endSide;
+               break
+             }
+             this.removeActive(kV), FV && bG(FV, kV)
```

#### 207. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L17212-L17213` → after: `L2055-L2071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R2055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L2055-L2071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L2055-L2071) · [Before (L17212-L17213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L17212-L17213)

```diff
-             for (; hk < xk;) Qk += this.modules[hk++].rules.length;
-             Qk += mk.rules.length, hk++
+             if (!this.cursor.value) {
+               this.to = this.endSide = 1e9;
+               break
+             }
+             if (this.cursor.from > VV) {
+               this.to = this.cursor.from, this.endSide = this.cursor.startSide;
+               break
+             } {
+               let VV = this.cursor.value;
+               if (VV.point) {
+                 if (!(GV && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
+                   this.point = VV, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = VV.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
+                   break
+                 }
+                 this.cursor.next()
+               } else this.addActive(FV), this.cursor.next()
+ ... (1 more added lines; see GitHub link above)
```

#### 208. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L17216-L17222` → after: `L2074-L2076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R2074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L2074-L2076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L2074-L2076) · [Before (L17216-L17222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L17216-L17222)

```diff
-         if (Gk) mk.adoptedStyleSheets.indexOf(this.sheet) < 0 && (mk.adoptedStyleSheets = [this.sheet, ...mk.adoptedStyleSheets]);
-         else {
-           let kk = "";
-           for (let mk = 0; mk < this.modules.length; mk++) kk += this.modules[mk].getRules() + "\n";
-           this.styleTag.textContent = kk;
-           let Gk = mk.head || mk;
-           this.styleTag.parentNode != Gk && Gk.insertBefore(this.styleTag, Gk.firstChild)
+         if (FV) {
+           this.openStart = 0;
+           for (let GV = FV.length - 1; GV >= 0 && FV[GV] < VV; GV--) this.openStart++
```

#### 209. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L17225-L17226` → after: `L2079-L2143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R2079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L2079-L2143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/358.js#L2079-L2143) · [Before (L17225-L17226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/358.js#L17225-L17226)

```diff
-       setNonce(kk) {
-         this.styleTag && this.styleTag.getAttribute("nonce") != kk && this.styleTag.setAttribute("nonce", kk)
+       activeForPoint(VV) {
+         if (!this.active.length) return this.active;
+         let GV = [];
+         for (let FV = this.active.length - 1; FV >= 0 && !(this.activeRank[FV] < this.pointRank); FV--)(this.activeTo[FV] > VV || this.activeTo[FV] == VV && this.active[FV].endSide >= this.point.endSide) && GV.push(this.active[FV]);
+         return GV.reverse()
+       }
+       openEnd(VV) {
+         let GV = 0;
+         for (let FV = this.activeTo.length - 1; FV >= 0 && this.activeTo[FV] > VV; FV--) GV++;
+         return GV
+       }
+     }
+ 
+     function NG(VV, GV, FV, kV, iV, lV) {
+       VV.goto(GV), FV.goto(kV);
+       let fV = kV + iV,
+ ... (49 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/359.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/359.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122)

#### 1. `bundles/preprod.bloxd.io/chunks/js/359.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/359.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/359.js#L4)

```diff
-   54586: (kk, mk, Gk) => {
+   54524: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/359.js` (Changed code · before: `L6-L28` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/359.js#L6) · [Before (L6-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/359.js#L6-L28)

```diff
-       b: () => pm,
-       c: () => Dk,
-       ChangeSet: () => ak,
-       g: () => um,
-       k: () => Bk,
-       l: () => Em,
-       o: () => Vk,
-       p: () => uk,
-       q: () => cm,
-       w: () => Nm,
-       u: () => Wm,
-       y: () => Om,
-       C: () => om,
-       G: () => sk,
-       K: () => Xk,
-       L: () => Rm,
- ... (7 more removed lines; see GitHub link above)
+       c: () => kV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/359.js` (Changed code · before: `L30-L1090` → after: `L8-L6414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122) · [After (L8-L6414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/359.js#L8-L6414) · [Before (L30-L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/359.js#L30-L1090)

```diff
-     let Qk = [],
-       hk = [];
- 
-     function ck(kk) {
-       if (kk < 768) return !1;
-       for (let mk = 0, Gk = Qk.length;;) {
-         let ck = mk + Gk >> 1;
-         if (kk < Qk[ck]) Gk = ck;
-         else {
-           if (!(kk >= hk[ck])) return !0;
-           mk = ck + 1
-         }
-         if (mk == Gk) return !1
-       }
-     }
- 
- ... (1045 more removed lines; see GitHub link above)
+     const kV = String.raw`interface Map<K, V> {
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
+      * @returns Returns the element associated with the specified key. If no element is associated with the specified key, undefined is returned.
+      */
+     get(key: K): V | undefined;
+     /**
+ ... (6391 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/359.js` (Changed code · before: `L1092-L2146` → after: `L6416-L7448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122R6416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122) · [After (L6416-L7448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/359.js#L6416-L7448) · [Before (L1092-L2146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/359.js#L1092-L2146)

```diff
-     class sk {
-       constructor(kk, mk, Gk, Qk, hk) {
-         this.id = kk, this.createF = mk, this.updateF = Gk, this.compareF = Qk, this.spec = hk, this.provides = void 0
-       }
-       static define(kk) {
-         let mk = new sk(Wk++, kk.create, kk.update, kk.compare || ((kk, mk) => kk === mk), kk);
-         return kk.provide && (mk.provides = kk.provide(mk)), mk
-       }
-       create(kk) {
-         let mk = kk.facet(rk).find((kk => kk.field == this));
-         return ((null === mk || void 0 === mk ? void 0 : mk.create) || this.createF)(kk)
-       }
-       slot(kk) {
-         let mk = kk[this.id] >> 1;
-         return {
-           create: kk => (kk.values[mk] = this.create(kk), 1),
- ... (1039 more removed lines; see GitHub link above)
+     const kV = String.raw`import type {
+ 	GameApi,
+ 	Console,
+ 	EntityId,
+ 	Pos,
+ 	LifeformId,
+ 	PlayerId,
+ 	PlayerDbId,
+ 	LifeformBodyPart,
+ 	PlayerAttemptDamageOtherPlayerOpts,
+ 	HittingSoundOverride,
+ 	DamageCause,
+ 	ItemName,
+ 	EnchantmentAttributes,
+ 	EnchantmentPerk,
+ 	EnchantmentTier,
+ ... (1017 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/360.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/360.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/360.js` (Changed code · before: `L4` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb) · [After (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/360.js#L4-L13) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/360.js#L4)

```diff
-   54641: (kk, mk, Gk) => {
+   54531: (VV, GV, FV) => {
+     function kV() {
+       return kV = Object.assign ? Object.assign.bind() : function(VV) {
+         for (var GV = 1; GV < arguments.length; GV++) {
+           var FV = arguments[GV];
+           for (var kV in FV)({}).hasOwnProperty.call(FV, kV) && (VV[kV] = FV[kV])
+         }
+         return VV
+       }, kV.apply(null, arguments)
+     }
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/360.js` (Changed code · before: `L6` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdbR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/360.js#L15-L16) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/360.js#L6)

```diff
-       d: () => Qk
+       d: () => MV,
+       g: () => KV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/360.js` (Changed code · before: `L8-L7448` → after: `L18-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdbR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb) · [After (L18-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/360.js#L18-L230) · [Before (L8-L7448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/360.js#L8-L7448)

```diff
-     const Qk = String.raw`interface Map<K, V> {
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
- ... (7425 more removed lines; see GitHub link above)
+     var iV = !1;
+     try {
+       iV = "undefined" !== typeof localStorage
+     } catch (jV) {}
+     var lV = "undefined" !== typeof process,
+       fV = iV && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || lV && {
+         NODE_ENV: "production",
+         PUBLIC_URL: "",
+         WDS_SOCKET_HOST: void 0,
+         WDS_SOCKET_PATH: void 0,
+         WDS_SOCKET_PORT: void 0,
+         FAST_REFRESH: !0,
+         REACT_APP_DEV_URLS: "false"
+       }.DEBUG ? console.log : function(VV) {
+         return ""
+       };
+ ... (197 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/361.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/361.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/361.js` (Changed code · before: `L4-L31` → after: `L4-L112530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6) · [After (L4-L112530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/361.js#L4-L112530) · [Before (L4-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/361.js#L4-L31)

```diff
-   54650: (kk, mk, Gk) => {
-     function Qk() {
-       return Qk = Object.assign ? Object.assign.bind() : function(kk) {
-         for (var mk = 1; mk < arguments.length; mk++) {
-           var Gk = arguments[mk];
-           for (var Qk in Gk)({}).hasOwnProperty.call(Gk, Qk) && (kk[Qk] = Gk[Qk])
-         }
-         return kk
-       }, Qk.apply(null, arguments)
-     }
-     Gk.d(mk, {
-       e: () => Mk,
-       f: () => Hk
-     });
-     var hk = !1;
-     try {
- ... (12 more removed lines; see GitHub link above)
+   54545: (VV, GV, FV) => {
+     var kV = "/index.js",
+       iV = {};
+     (VV => {
+       var GV = Object.defineProperty,
+         iV = (Object.getOwnPropertyDescriptor, Object.getOwnPropertyNames, Object.prototype.hasOwnProperty, (VV, FV) => {
+           for (var kV in FV) GV(VV, kV, {
+             get: FV[kV],
+             enumerable: !0
+           })
+         }),
+         lV = {};
+       iV(lV, {
+         ANONYMOUS: () => x9,
+         AccessFlags: () => Il,
+         AssertionLevel: () => wF,
+ ... (112511 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/361.js` (Changed code · before: `L35-L48` → after: `L122260-L122654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6R122260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6) · [After (L122260-L122654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/361.js#L122260-L122654) · [Before (L35-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/361.js#L35-L48)

```diff
-     function Hk(kk, mk, Gk, hk, ck) {
-       void 0 === hk && (hk = {});
-       var xk = Qk({}, Zk(Gk), hk),
-         Hk = function(kk, mk, Gk, hk, ck) {
-           var xk = [].concat(mk),
-             Hk = nk(kk, Gk, hk),
-             Jk = Hk.compilerHost,
-             dk = Hk.updateFile,
-             Zk = Hk.deleteFile,
-             jk = new Map,
-             Mk = 0,
-             ek = Qk({}, Jk, {
-               getProjectVersion: function() {
-                 return Mk.toString()
+       function otV(VV) {
+         return void 0 !== VV.kind
+       }
+ 
+       function OtV(VV) {
+         VV.print(!1, !1, !1)
+       }
+ 
+       function ttV(VV) {
+         let GV, FV, kV;
+         const iV = {
+           get(VV, GV, iV, lV) {
+             if (FV && kV === fV(VV, iV, lV)) return FV.get(GV)
+           },
+           set(FV, kV, iV, fV, yV, IV, dV) {
+             if (lV(FV, iV, fV).set(kV, KV(yV, IV, dV, void 0, !1)), dV)
+ ... (379 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/361.js` (Changed code · before: `L50-L51` → after: `L122656-L122668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6R122656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6) · [After (L122656-L122668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/361.js#L122656-L122668) · [Before (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/361.js#L50-L51)

```diff
-               getCompilationSettings: function() {
-                 return Gk
+               openExternalProject: VV => (this.projectService.openExternalProject(VV.arguments, !0), this.requiredResponse(!0)),
+               openExternalProjects: VV => (this.projectService.openExternalProjects(VV.arguments.projects), this.requiredResponse(!0)),
+               closeExternalProject: VV => (this.projectService.closeExternalProject(VV.arguments.projectFileName, !0), this.requiredResponse(!0)),
+               synchronizeProjectList: VV => {
+                 const GV = this.projectService.synchronizeProjectList(VV.arguments.knownProjects, VV.arguments.includeProjectReferenceRedirectInfo);
+                 if (!GV.some((VV => VV.projectErrors && 0 !== VV.projectErrors.length))) return this.requiredResponse(GV);
+                 const FV = mV(GV, (VV => VV.projectErrors && 0 !== VV.projectErrors.length ? {
+                   info: VV.info,
+                   changes: VV.changes,
+                   files: VV.files,
+                   projectErrors: this.convertToDiagnosticsWithLinePosition(VV.projectErrors, void 0)
+                 } : VV));
+                 return this.requiredResponse(FV)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/361.js` (Changed code · before: `L53-L54` → after: `L122670-L123056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6R122670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6) · [After (L122670-L123056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/361.js#L122670-L123056) · [Before (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/361.js#L53-L54)

```diff
-               getCustomTransformers: function() {
-                 return ck
+               updateOpen: VV => (this.changeSeq++, this.projectService.applyChangesInOpenFiles(VV.arguments.openFiles && DV(VV.arguments.openFiles, (VV => ({
+                 fileName: VV.file,
+                 content: VV.fileContent,
+                 scriptKind: VV.scriptKindName,
+                 projectRootPath: VV.projectRootPath
+               }))), VV.arguments.changedFiles && DV(VV.arguments.changedFiles, (VV => ({
+                 fileName: VV.fileName,
+                 changes: vV(jG(VV.textChanges), (GV => {
+                   const FV = gk.checkDefined(this.projectService.getScriptInfo(VV.fileName)),
+                     kV = FV.lineOffsetToPosition(GV.start.line, GV.start.offset),
+                     iV = FV.lineOffsetToPosition(GV.end.line, GV.end.offset);
+                   return kV >= 0 ? {
+                     span: {
+                       start: kV,
+                       length: iV - kV
+                     },
+ ... (371 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/361.js` (Changed code · before: `L56-L57` → after: `L123058-L123061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6R123058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6) · [After (L123058-L123061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/361.js#L123058-L123061) · [Before (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/361.js#L56-L57)

```diff
-               getScriptFileNames: function() {
-                 return xk.slice()
+               yV = (GV, FV) => {
+                 if (this.semanticCheck(GV, FV), this.changeSeq === iV) return this.getPreferences(GV).disableSuggestions ? KV() : void VV.immediate("suggestionCheck", (() => {
+                   this.suggestionCheck(GV, FV), KV()
+                 }))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/361.js` (Changed code · before: `L59-L61` → after: `L123063-L123371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6R123063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6) · [After (L123063-L123371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/361.js#L123063-L123371) · [Before (L59-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/361.js#L59-L61)

```diff
-               getScriptSnapshot: function(mk) {
-                 var Gk = kk.readFile(mk);
-                 if (Gk && "string" === typeof Gk) return hk.ScriptSnapshot.fromString(Gk)
+               IV = () => {
+                 if (this.changeSeq !== iV) return;
+                 let FV, lV = GV[fV];
+                 if (iF(lV) ? lV = this.toPendingErrorCheck(lV) : "ranges" in lV && (FV = lV.ranges, lV = this.toPendingErrorCheck(lV.file)), !lV) return KV();
+                 const {
+                   fileName: IV,
+                   project: dV
+                 } = lV;
+                 return ytV(dV), dV.containsFile(IV, kV) && (this.syntacticCheck(IV, dV), this.changeSeq === iV) ? 0 !== dV.projectService.serverMode ? KV() : FV ? VV.immediate("regionSemanticCheck", (() => {
+                   const GV = this.projectService.getScriptInfoForNormalizedPath(IV);
+                   GV && this.regionSemanticCheck(IV, dV, FV.map((VV => this.getRange({
+                     file: IV,
+                     ...VV
+                   }, GV)))), this.changeSeq === iV && VV.immediate("semanticCheck", (() => yV(IV, dV)))
+                 })) : void VV.immediate("semanticCheck", (() => yV(IV, dV))) : void 0
+               };
+ ... (293 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/361.js` (Changed code · before: `L63-L64` → after: `L123373-L123775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6R123373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6) · [After (L123373-L123775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/361.js#L123373-L123775) · [Before (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/361.js#L63-L64)

```diff
-               getScriptVersion: function(kk) {
-                 return jk.get(kk) || "0"
+               end: {
+                 line: lV.line + 1,
+                 offset: lV.character + 1
+               }
+             }
+           }
+           toFileSpanWithContext(VV, GV, FV, kV) {
+             const iV = this.toFileSpan(VV, GV, kV),
+               lV = FV && this.toFileSpan(VV, FV, kV);
+             return lV ? {
+               ...iV,
+               contextStart: lV.start,
+               contextEnd: lV.end
+             } : iV
+           }
+           getTypeDefinition(VV) {
+ ... (387 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/361.js` (Changed code · before: `L66-L71` → after: `L123777-L124121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6R123777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6) · [After (L123777-L124121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/361.js#L123777-L124121) · [Before (L66-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/361.js#L66-L71)

```diff
-               writeFile: kk.writeFile
-             }),
-             Xk = {
-               languageServiceHost: ek,
-               updateFile: function(kk) {
-                 Mk++, jk.set(kk.fileName, Mk.toString()), xk.includes(kk.fileName) || xk.push(kk.fileName), dk(kk)
+               fV = rtV(FV, this.getDefaultProject(VV), lV, lV, ZtV, (VV => (this.logger.info(`Finding references to file ${kV} in project ${VV.getProjectName()}`), VV.getLanguageService().getFileReferences(kV))));
+             let KV;
+             if (FF(fV)) KV = fV;
+             else {
+               KV = [];
+               const VV = JtV(this.host.useCaseSensitiveFileNames);
+               fV.forEach((GV => {
+                 for (const FV of GV) VV.has(FV) || (KV.push(FV), VV.add(FV))
+               }))
+             }
+             if (!GV) return KV;
+             return {
+               refs: KV.map((VV => FqV(this.projectService, VV, iV))),
+               symbolName: `"${VV.file}"`
+             }
+           }
+ ... (329 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/361.js` (Changed code · before: `L73-L114` → after: `L124123-L124817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6R124123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6) · [After (L124123-L124817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/361.js#L124123-L124817) · [Before (L73-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/361.js#L73-L114)

```diff
-               deleteFile: function(kk) {
-                 Mk++, jk.set(kk.fileName, Mk.toString());
-                 var mk = xk.indexOf(kk.fileName); - 1 !== mk && xk.splice(mk, 1), Zk(kk)
-               }
-             };
-           return Xk
-         }(kk, mk, xk, Gk, ck),
-         Jk = Hk.languageServiceHost,
-         dk = Hk.updateFile,
-         jk = Hk.deleteFile,
-         Mk = Gk.createLanguageService(Jk),
-         ek = Mk.getCompilerOptionsDiagnostics();
-       if (ek.length) {
-         var Xk = nk(kk, hk, Gk);
-         throw new Error(Gk.formatDiagnostics(ek, Xk.compilerHost))
-       }
- ... (26 more removed lines; see GitHub link above)
+               jf: VV.insertString
+             })))
+           }
+           reload(VV) {
+             const GV = OoV(VV.file),
+               FV = void 0 === VV.tmpfile ? void 0 : OoV(VV.tmpfile),
+               kV = this.projectService.getScriptInfoForNormalizedPath(GV);
+             kV && (this.changeSeq++, kV.reloadFromFile(FV))
+           }
+           saveToTmp(VV, GV) {
+             const FV = this.projectService.getScriptInfo(VV);
+             FV && FV.saveTo(GV)
+           }
+           closeClientFile(VV) {
+             if (!VV) return;
+             const GV = fK(VV);
+ ... (679 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/361.js` (Changed code · before: `L119-L121` → after: `L124821-L124826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6R124821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6) · [After (L124821-L124826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/361.js#L124821-L124826) · [Before (L119-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/361.js#L119-L121)

```diff
-     function Jk(kk) {
-       throw new Error("Method '" + kk + "' is not implemented.")
-     }
+       function htV(VV, GV) {
+         return {
+           start: GV.positionToLineOffset(VV.start),
+           end: GV.positionToLineOffset(Qy(VV))
+         }
+       }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/361.js` (Changed code · before: `L123-L148` → after: `L124828-L124836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6R124828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6) · [After (L124828-L124836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/361.js#L124828-L124836) · [Before (L123-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/361.js#L123-L148)

```diff
-     function dk(kk, mk) {
-       return function() {
-         for (var Gk = arguments.length, Qk = new Array(Gk), hk = 0; hk < Gk; hk++) Qk[hk] = arguments[hk];
-         var ck = mk.apply(void 0, Qk),
-           Hk = "string" === typeof ck ? ck.slice(0, 80) + "..." : ck;
-         return xk.apply(void 0, ["> " + kk].concat(Qk)), xk("< " + Hk), ck
-       }
-     }
-     var Zk = function(kk) {
-         return Qk({}, kk.getDefaultCompilerOptions(), {
-           jsx: kk.JsxEmit.React,
-           strict: !0,
-           esModuleInterop: !0,
-           module: kk.ModuleKind.ESNext,
-           suppressOutputPathCheck: !0,
-           skipLibCheck: !0,
- ... (10 more removed lines; see GitHub link above)
+       function QtV(VV, GV, FV) {
+         const kV = htV(VV, FV),
+           iV = GV && htV(GV, FV);
+         return iV ? {
+           ...kV,
+           contextStart: iV.start,
+           contextEnd: iV.end
+         } : kV
+       }
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/361.js` (Changed code · before: `L150-L168` → after: `L124838-L124977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6R124838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6) · [After (L124838-L124977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/361.js#L124838-L124977) · [Before (L150-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/361.js#L150-L168)

```diff
-     function Mk(kk) {
-       return {
-         args: [],
-         createDirectory: function() {
-           return Jk("createDirectory")
-         },
-         directoryExists: dk("directoryExists", (function(mk) {
-           return Array.from(kk.keys()).some((function(kk) {
-             return kk.startsWith(mk)
-           }))
-         })),
-         exit: function() {
-           return Jk("exit")
-         },
-         fileExists: dk("fileExists", (function(mk) {
-           return kk.has(mk) || kk.has(jk(mk))
- ... (3 more removed lines; see GitHub link above)
+       function VqV(VV, GV) {
+         return otV(VV) ? {
+           line: (FV = VV.getLineAndCharacterOfPosition(GV)).line + 1,
+           offset: FV.character + 1
+         } : VV.positionToLineOffset(GV);
+         var FV
+       }
+ 
+       function GqV(VV, GV, FV, kV) {
+         const iV = function(VV, GV, FV) {
+             for (const {
+                 fileName: kV,
+                 textChanges: iV
+               }
+               of FV)
+               if (kV === GV)
+ ... (124 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/361.js` (Changed code · before: `L170-L171` → after: `L124979-L124985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6R124979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6) · [After (L124979-L124985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/361.js#L124979-L124985) · [Before (L170-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/361.js#L170-L171)

```diff
-         getDirectories: function() {
-           return []
+         fqV = class {
+           constructor(VV, GV, FV) {
+             this.pos = VV, this.deleteLen = GV, this.insertedText = FV
+           }
+           getTextChangeRange() {
+             return wI(RI(this.pos, this.deleteLen), this.insertedText ? this.insertedText.length : 0)
+           }
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/361.js` (Changed code · before: `L173-L174` → after: `L124987-L125069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6R124987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6) · [After (L124987-L125069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/361.js#L124987-L125069) · [Before (L173-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/361.js#L173-L174)

```diff
-         getExecutingFilePath: function() {
-           return Jk("getExecutingFilePath")
+         KqV = class VV {
+           constructor() {
+             this.changes = [], this.versions = new Array(VV.maxVersions), this.minVersion = 0, this.currentVersion = 0
+           }
+           versionToIndex(GV) {
+             if (!(GV < this.minVersion || GV > this.currentVersion)) return GV % VV.maxVersions
+           }
+           currentVersionToIndex() {
+             return this.currentVersion % VV.maxVersions
+           }
+           edit(GV, FV, kV) {
+             this.changes.push(new fqV(GV, FV, kV)), (this.changes.length > VV.changeNumberThreshold || FV > VV.changeLengthThreshold || kV && kV.length > VV.changeLengthThreshold) && this.getSnapshot()
+           }
+           getSnapshot() {
+             return this._getSnapshot()
+           }
+ ... (67 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/361.js` (Changed code · before: `L176-L184` → after: `L125071-L125197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6R125071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6) · [After (L125071-L125197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/361.js#L125071-L125197) · [Before (L176-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/361.js#L176-L184)

```diff
-         readDirectory: dk("readDirectory", (function(mk) {
-           return "/" === mk ? Array.from(kk.keys()) : []
-         })),
-         readFile: dk("readFile", (function(mk) {
-           var Gk;
-           return null != (Gk = kk.get(mk)) ? Gk : kk.get(jk(mk))
-         })),
-         resolvePath: function(kk) {
-           return kk
+         dqV = class VV {
+           constructor() {
+             this.checkEdits = !1
+           }
+           absolutePositionOfStartOfLine(VV) {
+             return this.lineNumberToInfo(VV).absolutePosition
+           }
+           positionToLineOffset(VV) {
+             const {
+               oneBasedLine: GV,
+               zeroBasedColumn: FV
+             } = this.root.charOffsetToLineInfo(1, VV);
+             return {
+               line: GV,
+               offset: FV + 1
+             }
+ ... (111 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/361.js` (Changed code · before: `L186-L189` → after: `L125199-L125334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6R125199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6) · [After (L125199-L125334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/361.js#L125199-L125334) · [Before (L186-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/361.js#L186-L189)

```diff
-         newLine: "\n",
-         useCaseSensitiveFileNames: !0,
-         write: function() {
-           return Jk("write")
+         XqV = class VV {
+           constructor() {
+             let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
+             this.children = VV, this.totalChars = 0, this.totalLines = 0, VV.length && this.updateCounts()
+           }
+           isLeaf() {
+             return !1
+           }
+           updateCounts() {
+             this.totalChars = 0, this.totalLines = 0;
+             for (const VV of this.children) this.totalChars += VV.charCount(), this.totalLines += VV.lineCount()
+           }
+           execWalk(VV, GV, FV, kV, iV) {
+             return FV.pre && FV.pre(VV, GV, this.children[kV], this, iV), FV.goSubtree ? (this.children[kV].walk(VV, GV, FV), FV.post && FV.post(VV, GV, this.children[kV], this, iV)) : FV.goSubtree = !0, FV.done
+           }
+           skipChild(VV, GV, FV, kV, iV) {
+ ... (120 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/361.js` (Changed code · before: `L191-L192` → after: `L125336-L125351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6R125336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6) · [After (L125336-L125351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/361.js#L125336-L125351) · [Before (L191-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/361.js#L191-L192)

```diff
-         writeFile: function(mk, Gk) {
-           kk.set(mk, Gk)
+         MqV = class {
+           constructor(VV) {
+             this.text = VV
+           }
+           isLeaf() {
+             return !0
+           }
+           walk(VV, GV, FV) {
+             FV.leaf(VV, GV, this)
+           }
+           charCount() {
+             return this.text.length
+           }
+           lineCount() {
+             return 1
+           }
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/361.js` (Changed code · before: `L194-L213` → after: `L125353-L125391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6R125353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6) · [After (L125353-L125391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/361.js#L125353-L125391) · [Before (L194-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/361.js#L194-L213)

```diff
-         deleteFile: function(mk) {
-           kk.delete(mk)
-         }
-       }
-     }
- 
-     function nk(kk, mk, Gk) {
-       var hk = new Map;
-       return {
-         compilerHost: Qk({}, kk, {
-           getCanonicalFileName: function(kk) {
-             return kk
-           },
-           getDefaultLibFileName: function() {
-             return "/" + Gk.getDefaultLibFileName(mk)
-           },
- ... (4 more removed lines; see GitHub link above)
+         LqV = class VV {
+           constructor(VV, GV, FV, kV, iV, lV) {
+             this.telemetryEnabled = VV, this.logger = GV, this.host = FV, this.globalTypingsCacheLocation = kV, this.event = iV, this.maxActiveRequestCount = lV, this.activeRequestCount = 0, this.requestQueue = VF(), this.requestMap = new Map, this.requestedRegistry = !1, this.pa … [truncated]
+           }
+           isKnownTypesPackageName(VV) {
+             var GV;
+             return L1.validatePackageName(VV) === L1.NameValidationResult.Ok && (this.requestedRegistry || (this.requestedRegistry = !0, this.installer.send({
+               kind: "typesRegistry"
+             })), !!(null == (GV = this.typesRegistryCache) ? void 0 : GV.has(VV)))
+           }
+           installPackage(VV) {
+             this.packageInstallId++;
+             const GV = {
+                 kind: "installPackage",
+                 ...VV,
+                 id: this.packageInstallId
+ ... (23 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/361.js` (Changed code · before: `L215-L218` → after: `L125393-L125575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6R125393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6) · [After (L125393-L125575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/361.js#L125393-L125575) · [Before (L215-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/361.js#L215-L218)

```diff
-             return hk.get(Qk) || (Hk = Gk.createSourceFile(Qk, kk.readFile(Qk), null != (xk = null != ck ? ck : mk.target) ? xk : Zk(Gk).target, !1), hk.set(Hk.fileName, Hk), Hk)
-           },
-           useCaseSensitiveFileNames: function() {
-             return kk.useCaseSensitiveFileNames
+             switch (this.logger.hasLevel(3) && this.logger.info(`TIAdapter:: Received response:${B1(VV)}`), VV.kind) {
+               case w1:
+                 this.typesRegistryCache = new Map(Object.entries(VV.typesRegistry));
+                 break;
+               case Y1: {
+                 const kV = null == (GV = this.packageInstalledPromise) ? void 0 : GV.get(VV.id);
+                 gk.assertIsDefined(kV, "Should find the promise for package install"), null == (FV = this.packageInstalledPromise) || FV.delete(VV.id), VV.success ? kV.resolve({
+                   successMessage: VV.message
+                 }) : kV.reject(VV.message), this.projectService.updateTypingsForProject(VV), this.event(VV, "setTypings");
+                 break
+               }
+               case t1: {
+                 const GV = {
+                     message: VV.message
+                   },
+                   FV = "typesInstallerInitializationFailed";
+ ... (167 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/361.js` (Changed code · before: `L230` → after: `L125586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6R125586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6) · [After (L125586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/361.js#L125586) · [Before (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/361.js#L230)

```diff
-     }
+     })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/362.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/362.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2)

#### 1. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L4-L122084` → after: `L4-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L4-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/362.js#L4-L31) · [Before (L4-L122084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/362.js#L4-L122084)

```diff
-   54669: (kk, mk, Gk) => {
-     var Qk = "/index.js",
-       hk = {};
-     (kk => {
-       var mk = Object.defineProperty,
-         hk = (Object.getOwnPropertyDescriptor, Object.getOwnPropertyNames, Object.prototype.hasOwnProperty, (kk, Gk) => {
-           for (var Qk in Gk) mk(kk, Qk, {
-             get: Gk[Qk],
-             enumerable: !0
-           })
-         }),
-         ck = {};
-       hk(ck, {
-         ANONYMOUS: () => A6,
-         AccessFlags: () => Jc,
-         AssertionLevel: () => CG,
- ... (122065 more removed lines; see GitHub link above)
+   54812: (VV, GV, FV) => {
+     FV.d(GV, {
+       collectImportedWorldCodePluginNames: () => IV
+     });
+     var kV = FV(4299),
+       iV = FV(42531),
+       lV = FV(54545),
+       fV = FV.n(lV);
+ 
+     function KV(VV) {
+       return fV().isImportDeclaration(VV) && fV().isStringLiteral(VV.moduleSpecifier) && function(VV) {
+         const GV = VV.importClause;
+         if (!GV) return !0;
+         if (GV.isTypeOnly) return !1;
+         const FV = GV.namedBindings;
+         return !(FV && !fV().isNamespaceImport(FV)) || !!GV.name || FV.elements.some((VV => !VV.isTypeOnly))
+ ... (12 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L124559-L125458` → after: `L34-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L34-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/362.js#L34-L57) · [Before (L124559-L125458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/362.js#L124559-L125458)

```diff
-             const xk = [],
-               Hk = [],
-               Jk = [],
-               dk = [],
-               Zk = Cqk(Gk),
-               jk = this.projectService.ensureDefaultProjectForFile(Zk);
-             for (const nk of ck)
-               if (this.getCanonicalFileName(nk) === this.getCanonicalFileName(Gk)) xk.push(nk);
-               else {
-                 this.projectService.getScriptInfo(nk).isScriptOpen() ? Hk.push(nk) : AY(nk) ? dk.push(nk) : Jk.push(nk)
-               } const Mk = [...xk, ...Hk, ...Jk, ...dk].map((kk => ({
-               fileName: kk,
-               project: jk
-             })));
-             this.updateErrorCheck(kk, Mk, mk, !1)
-           }
- ... (884 more removed lines; see GitHub link above)
+             lV.pop()
+           } const fV = lV.join("/");
+       for (const KV of [fV, `${fV}.ts`, `${fV}.js`])
+         if (KV in FV && !(0, kV.p)(KV)) return KV
+     }
+ 
+     function IV(VV) {
+       const GV = new Set,
+         FV = (0, iV.d)(VV);
+       if (!FV) return [];
+       const kV = [FV],
+         lV = new Set;
+       for (; kV.length > 0;) {
+         const FV = kV.pop();
+         if (!FV || lV.has(FV)) continue;
+         lV.add(FV);
+ ... (8 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L125460-L125584` → after: `L59-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L59-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/362.js#L59-L61) · [Before (L125460-L125584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/362.js#L125460-L125584)

```diff
-           }
-           scheduleRequest(mk) {
-             this.logger.hasLevel(3) && this.logger.info(`TIAdapter:: Scheduling request for: ${mk.projectName}`), this.activeRequestCount++, this.host.setTimeout((() => {
-               this.logger.hasLevel(3) && this.logger.info(`TIAdapter:: Sending request:${v3(mk)}`), this.installer.send(mk)
-             }), kk.requestDelayMillis, `${mk.projectName}::${mk.kind}`)
-           }
-         };
-       nRk.requestDelayMillis = 100;
-       var eRk = nRk,
-         XRk = {};
-       hk(XRk, {
-         ActionInvalidate: () => g3,
-         ActionPackageInstalled: () => l3,
-         ActionSet: () => U3,
-         ActionWatchTypingLocations: () => R3,
-         Arguments: () => e3,
- ... (109 more removed lines; see GitHub link above)
+             fV().forEachChild(IV, dV)
+           };
+         dV(IV)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L125586-L125587` → after: `L63-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L63-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/362.js#L63-L79) · [Before (L125586-L125587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/362.js#L125586-L125587)

```diff
-     })
-   }
+       return [...GV].sort()
+     }
+   },
+   54588: VV => {
+     function GV(VV) {
+       var GV = new Error("Cannot find module '" + VV + "'");
+       throw GV.code = "MODULE_NOT_FOUND", GV
+     }
+     GV.keys = () => [], GV.resolve = GV, GV.id = 54588, VV.exports = GV
+   },
+   54578: () => {},
+   54554: () => {},
+   54596: () => {},
+   54569: () => {},
+   54561: () => {},
+   54551: () => {},
+ ... (1 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/363.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/363.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede)

#### 1. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/363.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/363.js#L4-L6)

```diff
-   54954: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       collectImportedWorldCodePluginNames: () => dk
+   54603: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       default: () => AV
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L8-L11` → after: `L8-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L8-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/363.js#L8-L19) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/363.js#L8-L11)

```diff
-     var Qk = Gk(4243),
-       hk = Gk(42535),
-       ck = Gk(54669),
-       xk = Gk.n(ck);
+     var kV = FV(76),
+       iV = FV(7779),
+       lV = FV(2351),
+       fV = FV(1414),
+       KV = FV.n(fV),
+       yV = FV(1979),
+       IV = FV(1565),
+       dV = FV(7763),
+       XV = FV(7809),
+       MV = FV(7769),
+       LV = FV(7775),
+       jV = FV(1444);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L14-L37` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/363.js#L22) · [Before (L14-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/363.js#L14-L37)

```diff
-       return xk().isImportDeclaration(kk) && xk().isStringLiteral(kk.moduleSpecifier) && function(kk) {
-         const mk = kk.importClause;
-         if (!mk) return !0;
-         if (mk.isTypeOnly) return !1;
-         const Gk = mk.namedBindings;
-         return !(Gk && !xk().isNamespaceImport(Gk)) || !!mk.name || Gk.elements.some((kk => !kk.isTypeOnly))
-       }(kk) || xk().isExportDeclaration(kk) && kk.moduleSpecifier && xk().isStringLiteral(kk.moduleSpecifier) && function(kk) {
-         return !kk.isTypeOnly && (!kk.exportClause || !xk().isNamedExports(kk.exportClause) || 0 === kk.exportClause.elements.length || kk.exportClause.elements.some((kk => !kk.isTypeOnly)))
-       }(kk) ? kk.moduleSpecifier.text : xk().isImportEqualsDeclaration(kk) && !kk.isTypeOnly && xk().isExternalModuleReference(kk.moduleReference) && kk.moduleReference.expression && xk().isStringLiteral(kk.moduleReference.expression) ? kk.moduleReference.expression.text : xk().i … [truncated]
-     }
- 
-     function Jk(kk, mk, Gk) {
-       if (!mk.startsWith("./") && !mk.startsWith("../")) return;
-       const hk = ((kk.includes("/") ? kk.slice(0, kk.lastIndexOf("/") + 1) : "") + mk).split("/"),
-         ck = [];
-       for (const Qk of hk)
- ... (8 more removed lines; see GitHub link above)
+       return VV.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L41-L57` → after: `L26-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L26-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/363.js#L26-L129) · [Before (L41-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/363.js#L41-L57)

```diff
-       const mk = new Set,
-         Gk = (0, hk.c)(kk);
-       if (!Gk) return [];
-       const Qk = [Gk],
-         ck = new Set;
-       for (; Qk.length > 0;) {
-         const Gk = Qk.pop();
-         if (!Gk || ck.has(Gk)) continue;
-         ck.add(Gk);
-         const dk = xk().createSourceFile(Gk, kk[Gk], xk().ScriptTarget.Latest, !1),
-           Zk = dk => {
-             const jk = Hk(dk),
-               Mk = jk ? (0, hk.n)(jk) : null;
-             if (Mk) mk.add(Mk);
-             else if (jk) {
-               const mk = Jk(Gk, jk, kk);
- ... (1 more removed lines; see GitHub link above)
+       const GV = [];
+       for (const lV of VV.split("\n")) {
+         const VV = lV.match(/^([ \t]*)([*-]|\d+\.)[ \t]+(.+)$/);
+         VV && GV.push({
+           indent: VV[1].replace(/\t/g, "  ").length,
+           marker: VV[2],
+           content: VV[3]
+         })
+       }
+       let FV = "";
+       const kV = [],
+         iV = "-" !== GV[0].marker ? "ol" : "ul";
+       for (const {
+           indent: lV,
+           content: fV
+         }
+ ... (88 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L59` → after: `L131-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L131-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/363.js#L131-L189) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/363.js#L59)

```diff
-             xk().forEachChild(dk, Zk)
+             return FV.sort(((VV, GV) => GV.matchCount - VV.matchCount)), FV
+           }(UV)), [UV]),
+           QV = bV ? null !== (GV = null !== (FV = null === (fV = hV.find((VV => VV.doc.id === BV))) || void 0 === fV ? void 0 : fV.doc) && void 0 !== FV ? FV : null === (MV = hV[0]) || void 0 === MV ? void 0 : MV.doc) && void 0 !== GV ? GV : null : null !== (LV = iV.b.find((VV => … [truncated]
+           {
+             t: VG
+           } = (0, IV.D)(),
+           GG = VG("codeEditor:copySnippet"),
+           FG = (0, kV.useMemo)((() => QV ? function(VV, GV, FV, kV) {
+             let iV = GV;
+             iV = iV.replace(/\r\n/g, "\n");
+             const lV = [];
+             iV = iV.replace(/```(\w*)\n([\s\S]*?)```/g, ((VV, GV, kV) => {
+               const iV = lV.length;
+               let fV = RV(kV);
+               try {
+                 fV = dV.c.highlight(kV.trimEnd(), {
+ ... (43 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L61-L79` → after: `L191-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L191-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/363.js#L191-L427) · [Before (L61-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/363.js#L61-L79)

```diff
-         Zk(dk)
-       }
-       return [...mk].sort()
-     }
-   },
-   54705: kk => {
-     function mk(kk) {
-       var mk = new Error("Cannot find module '" + kk + "'");
-       throw mk.code = "MODULE_NOT_FOUND", mk
-     }
-     mk.keys = () => [], mk.resolve = mk, mk.id = 54705, kk.exports = mk
-   },
-   54697: () => {},
-   54681: () => {},
-   54713: () => {},
-   54694: () => {},
- ... (3 more removed lines; see GitHub link above)
+           return VV.addEventListener("click", GV, !0), () => {
+             VV.removeEventListener("click", GV, !0)
+           }
+         }), []);
+         const [kG, iG] = (0, kV.useState)(0);
+         (0, kV.useEffect)((() => {
+           if (!bV || !CV.current) return void iG(0);
+           const VV = CV.current.querySelectorAll(".DocsHighlight").length;
+           iG(VV)
+         }), [bV, FG]), (0, kV.useEffect)((() => {
+           if (null === rV || !CV.current) return;
+           ZV(null);
+           const VV = CV.current.querySelectorAll(".DocsHighlight");
+           if (0 === VV.length) return;
+           const GV = Math.min(rV, VV.length - 1);
+           uV(GV), VV.forEach((VV => {
+ ... (221 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/364.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/364.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582)

#### 1. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/364.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/364.js#L4)

```diff
-   54727: (kk, mk, Gk) => {
+   54799: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/364.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/364.js#L6)

```diff
-       default: () => Lk
+       handleLobbyPromoMessage: () => eV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L8-L19` → after: `L8-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L8-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/364.js#L8-L22) · [Before (L8-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/364.js#L8-L19)

```diff
-     var Qk = Gk(68),
-       hk = Gk(7710),
-       ck = Gk(2214),
-       xk = Gk(1291),
-       Hk = Gk.n(xk),
-       Jk = Gk(1913),
-       dk = Gk(1424),
-       Zk = Gk(7690),
-       jk = Gk(7747),
-       Mk = Gk(7702),
-       nk = Gk(7708),
-       ek = Gk(1322);
+     var kV = FV(1828),
+       iV = FV(42499),
+       lV = FV(2727),
+       fV = FV(2645),
+       KV = FV(1795),
+       yV = FV(1841),
+       IV = FV(3340),
+       dV = FV(838);
+     let XV = null;
+ 
+     function MV() {
+       var VV;
+       null === (VV = XV) || void 0 === VV || VV(), XV = null
+     }
+     const LV = 6e5;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L22` → after: `L25-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L25-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/364.js#L25-L60) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/364.js#L22)

```diff
-       return kk.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
+       if (null === (0, iV.q)(VV)) return;
+       const GV = function() {
+         MV();
+         let VV = !1,
+           GV = null;
+         const {
+           websocketUrl: FV,
+           lobbyName: kV
+         } = fV.gameBridge.latest("connectedGame"), iV = fV.gameBridge.subscribe("connectedGame", (VV => {
+           VV.websocketUrl === FV && VV.lobbyName === kV || lV()
+         }));
+ 
+         function lV() {
+           var FV;
+           VV = !0, null === (FV = GV) || void 0 === FV || FV(), iV()
+         }
+ ... (20 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L24-L49` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/364.js#L62) · [Before (L24-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/364.js#L24-L49)

```diff
- 
-     function Uk(kk) {
-       const mk = [];
-       for (const ck of kk.split("\n")) {
-         const kk = ck.match(/^([ \t]*)([*-]|\d+\.)[ \t]+(.+)$/);
-         kk && mk.push({
-           indent: kk[1].replace(/\t/g, "  ").length,
-           marker: kk[2],
-           content: kk[3]
-         })
-       }
-       let Gk = "";
-       const Qk = [],
-         hk = "-" !== mk[0].marker ? "ol" : "ul";
-       for (const {
-           indent: ck,
- ... (10 more removed lines; see GitHub link above)
+     let RV = !1;
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L52-L53` → after: `L65-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L65-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/364.js#L65-L82) · [Before (L52-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/364.js#L52-L53)

```diff
-       const Gk = Xk(kk).replace(/"/g, "&quot;");
-       return `<button type="button" class="DocsCopyButton ${mk}" title="${Gk}" aria-label="${Gk}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" vi … [truncated]
+       VV === iV.h ? jV(GV) : VV === iV.l ? function(VV) {
+         const GV = (0, iV.q)(VV);
+         null !== GV && (RV = !0, FV.e(263).then((() => FV(65983))).then((VV => {
+           let {
+             openLobbyPromoPopup: FV
+           } = VV;
+           FV(GV.pack)
+         })).catch((VV => {
+           console.error("Lobby promo popup failed to load", VV)
+         })))
+       }(GV) : VV === iV.e && (MV(), RV && FV.e(263).then((() => FV(65983))).then((VV => {
+         let {
+           closeLobbyPromoPopup: GV
+         } = VV;
+         GV()
+       })).catch((VV => {
+ ... (2 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/365.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/365.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/365.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/365.js#L4)

```diff
-   54927: (kk, mk, Gk) => {
+   54802: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/365.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/365.js#L6)

```diff
-       handleLobbyPromoMessage: () => Zk
+       openSeasonPassRewardsCreditedPopup: () => fV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L8-L12` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/365.js#L8-L10) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/365.js#L8-L12)

```diff
-     var Qk = Gk(1698),
-       hk = Gk(42502),
-       ck = Gk(2579),
-       xk = Gk(1655);
-     const Hk = 6e5;
+     var kV = FV(1863),
+       iV = FV(1870),
+       lV = FV(1444);
```
