# Changed — Bundle Modifications Report (Part 079 / 150)

- **Updated at**: `2026-12-05T01:40 JST`
- **Part**: `79 / 150` (**297** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 078](part-078.md) · [Part 080 →](part-080.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/651.js` (d74n7s.47e0d8cb → tjvbl.ddc90569 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/651.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7a)

#### 5. `bundles/preprod.bloxd.io/chunks/js/651.js` (Changed code · before: `L56-L57` → after: `L123058-L123061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7aR123058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7a) · [After (L123058-L123061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/651.js#L123058-L123061) · [Before (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/651.js#L56-L57)

```diff
-               getScriptFileNames: function() {
-                 return Ys.slice()
+               bF = (cF, IF) => {
+                 if (this.semanticCheck(cF, IF), this.changeSeq === sF) return this.getPreferences(cF).disableSuggestions ? iF() : void FF.immediate("suggestionCheck", (() => {
+                   this.suggestionCheck(cF, IF), iF()
+                 }))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/651.js` (Changed code · before: `L59-L61` → after: `L123063-L123371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7aR123063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7a) · [After (L123063-L123371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/651.js#L123063-L123371) · [Before (L59-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/651.js#L59-L61)

```diff
-               getScriptSnapshot: function(ds) {
-                 var xs = ss.readFile(ds);
-                 if (xs && "string" === typeof xs) return Bs.ScriptSnapshot.fromString(xs)
+               oF = () => {
+                 if (this.changeSeq !== sF) return;
+                 let IF, AF = cF[uF];
+                 if (sI(AF) ? AF = this.toPendingErrorCheck(AF) : "xB" in AF && (IF = AF.xB, AF = this.toPendingErrorCheck(AF.file)), !AF) return iF();
+                 const {
+                   fileName: oF,
+                   project: rF
+                 } = AF;
+                 return opF(rF), rF.containsFile(oF, KF) && (this.syntacticCheck(oF, rF), this.changeSeq === sF) ? 0 !== rF.projectService.serverMode ? iF() : IF ? FF.immediate("regionSemanticCheck", (() => {
+                   const cF = this.projectService.getScriptInfoForNormalizedPath(oF);
+                   cF && this.regionSemanticCheck(oF, rF, IF.map((FF => this.getRange({
+                     file: oF,
+                     ...FF
+                   }, cF)))), this.changeSeq === sF && FF.immediate("semanticCheck", (() => bF(oF, rF)))
+                 })) : void FF.immediate("semanticCheck", (() => bF(oF, rF))) : void 0
+               };
+ ... (293 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/651.js` (Changed code · before: `L63-L64` → after: `L123373-L123775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7aR123373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7a) · [After (L123373-L123775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/651.js#L123373-L123775) · [Before (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/651.js#L63-L64)

```diff
-               getScriptVersion: function(ss) {
-                 return Ns.get(ss) || "0"
+               end: {
+                 line: AF.line + 1,
+                 offset: AF.character + 1
+               }
+             }
+           }
+           toFileSpanWithContext(FF, cF, IF, KF) {
+             const sF = this.toFileSpan(FF, cF, KF),
+               AF = IF && this.toFileSpan(FF, IF, KF);
+             return AF ? {
+               ...sF,
+               contextStart: AF.start,
+               contextEnd: AF.end
+             } : sF
+           }
+           getTypeDefinition(FF) {
+ ... (387 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/651.js` (Changed code · before: `L66-L71` → after: `L123777-L124121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7aR123777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7a) · [After (L123777-L124121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/651.js#L123777-L124121) · [Before (L66-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/651.js#L66-L71)

```diff
-               writeFile: ss.writeFile
-             }),
-             Vs = {
-               languageServiceHost: Ls,
-               updateFile: function(ss) {
-                 Ks++, Ns.set(ss.fileName, Ks.toString()), Ys.includes(ss.fileName) || Ys.push(ss.fileName), Es(ss)
+               uF = HpF(IF, this.getDefaultProject(FF), AF, AF, OpF, (FF => (this.logger.info(`Finding references to file ${KF} in project ${FF.getProjectName()}`), FF.getLanguageService().getFileReferences(KF))));
+             let iF;
+             if (II(uF)) iF = uF;
+             else {
+               iF = [];
+               const FF = XpF(this.host.useCaseSensitiveFileNames);
+               uF.forEach((cF => {
+                 for (const IF of cF) FF.has(IF) || (iF.push(IF), FF.add(IF))
+               }))
+             }
+             if (!cF) return iF;
+             return {
+               refs: iF.map((FF => KfF(this.projectService, FF, sF))),
+               symbolName: `"${FF.file}"`
+             }
+           }
+ ... (329 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/651.js` (Changed code · before: `L73-L114` → after: `L124123-L124817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7aR124123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7a) · [After (L124123-L124817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/651.js#L124123-L124817) · [Before (L73-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/651.js#L73-L114)

```diff
-               deleteFile: function(ss) {
-                 Ks++, Ns.set(ss.fileName, Ks.toString());
-                 var ds = Ys.indexOf(ss.fileName); - 1 !== ds && Ys.splice(ds, 1), qs(ss)
-               }
-             };
-           return Vs
-         }(ss, ds, Ys, xs, Gs),
-         rs = Xs.languageServiceHost,
-         Es = Xs.updateFile,
-         Ns = Xs.deleteFile,
-         Ks = xs.createLanguageService(rs),
-         Ls = Ks.getCompilerOptionsDiagnostics();
-       if (Ls.length) {
-         var Vs = ws(ss, Bs, xs);
-         throw new Error(xs.formatDiagnostics(Ls, Vs.compilerHost))
-       }
- ... (26 more removed lines; see GitHub link above)
+               ji: FF.insertString
+             })))
+           }
+           reload(FF) {
+             const cF = ptF(FF.file),
+               IF = void 0 === FF.tmpfile ? void 0 : ptF(FF.tmpfile),
+               KF = this.projectService.getScriptInfoForNormalizedPath(cF);
+             KF && (this.changeSeq++, KF.reloadFromFile(IF))
+           }
+           saveToTmp(FF, cF) {
+             const IF = this.projectService.getScriptInfo(FF);
+             IF && IF.saveTo(cF)
+           }
+           closeClientFile(FF) {
+             if (!FF) return;
+             const cF = Ki(FF);
+ ... (679 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/651.js` (Changed code · before: `L119-L121` → after: `L124821-L124826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7aR124821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7a) · [After (L124821-L124826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/651.js#L124821-L124826) · [Before (L119-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/651.js#L119-L121)

```diff
-     function rs(ss) {
-       throw new Error("Method '" + ss + "' is not implemented.")
-     }
+       function vpF(FF, cF) {
+         return {
+           start: cF.positionToLineOffset(FF.start),
+           end: cF.positionToLineOffset(Wb(FF))
+         }
+       }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/651.js` (Changed code · before: `L123-L148` → after: `L124828-L124836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7aR124828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7a) · [After (L124828-L124836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/651.js#L124828-L124836) · [Before (L123-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/651.js#L123-L148)

```diff
-     function Es(ss, ds) {
-       return function() {
-         for (var xs = arguments.length, fs = new Array(xs), Bs = 0; Bs < xs; Bs++) fs[Bs] = arguments[Bs];
-         var Gs = ds.apply(void 0, fs),
-           Xs = "string" === typeof Gs ? Gs.slice(0, 80) + "..." : Gs;
-         return Ys.apply(void 0, ["> " + ss].concat(fs)), Ys("< " + Xs), Gs
-       }
-     }
-     var qs = function(ss) {
-         return fs({}, ss.getDefaultCompilerOptions(), {
-           jsx: ss.JsxEmit.React,
-           strict: !0,
-           esModuleInterop: !0,
-           module: ss.ModuleKind.ESNext,
-           suppressOutputPathCheck: !0,
-           skipLibCheck: !0,
- ... (10 more removed lines; see GitHub link above)
+       function FfF(FF, cF, IF) {
+         const KF = vpF(FF, IF),
+           sF = cF && vpF(cF, IF);
+         return sF ? {
+           ...KF,
+           contextStart: sF.start,
+           contextEnd: sF.end
+         } : KF
+       }
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/651.js` (Changed code · before: `L150-L168` → after: `L124838-L124977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7aR124838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7a) · [After (L124838-L124977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/651.js#L124838-L124977) · [Before (L150-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/651.js#L150-L168)

```diff
-     function Ks(ss) {
-       return {
-         args: [],
-         createDirectory: function() {
-           return rs("createDirectory")
-         },
-         directoryExists: Es("directoryExists", (function(ds) {
-           return Array.from(ss.keys()).some((function(ss) {
-             return ss.startsWith(ds)
-           }))
-         })),
-         exit: function() {
-           return rs("exit")
-         },
-         fileExists: Es("fileExists", (function(ds) {
-           return ss.has(ds) || ss.has(Ns(ds))
- ... (3 more removed lines; see GitHub link above)
+       function cfF(FF, cF) {
+         return RpF(FF) ? {
+           line: (IF = FF.getLineAndCharacterOfPosition(cF)).line + 1,
+           offset: IF.character + 1
+         } : FF.positionToLineOffset(cF);
+         var IF
+       }
+ 
+       function IfF(FF, cF, IF, KF) {
+         const sF = function(FF, cF, IF) {
+             for (const {
+                 fileName: KF,
+                 textChanges: sF
+               }
+               of IF)
+               if (KF === cF)
+ ... (124 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/651.js` (Changed code · before: `L170-L171` → after: `L124979-L124985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7aR124979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7a) · [After (L124979-L124985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/651.js#L124979-L124985) · [Before (L170-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/651.js#L170-L171)

```diff
-         getDirectories: function() {
-           return []
+         ifF = class {
+           constructor(FF, cF, IF) {
+             this.pos = FF, this.deleteLen = cF, this.insertedText = IF
+           }
+           getTextChangeRange() {
+             return So(Yo(this.pos, this.deleteLen), this.insertedText ? this.insertedText.length : 0)
+           }
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/651.js` (Changed code · before: `L173-L174` → after: `L124987-L125069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7aR124987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7a) · [After (L124987-L125069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/651.js#L124987-L125069) · [Before (L173-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/651.js#L173-L174)

```diff
-         getExecutingFilePath: function() {
-           return rs("getExecutingFilePath")
+         bfF = class FF {
+           constructor() {
+             this.changes = [], this.versions = new Array(FF.maxVersions), this.minVersion = 0, this.currentVersion = 0
+           }
+           versionToIndex(cF) {
+             if (!(cF < this.minVersion || cF > this.currentVersion)) return cF % FF.maxVersions
+           }
+           currentVersionToIndex() {
+             return this.currentVersion % FF.maxVersions
+           }
+           edit(cF, IF, KF) {
+             this.changes.push(new ifF(cF, IF, KF)), (this.changes.length > FF.changeNumberThreshold || IF > FF.changeLengthThreshold || KF && KF.length > FF.changeLengthThreshold) && this.getSnapshot()
+           }
+           getSnapshot() {
+             return this._getSnapshot()
+           }
+ ... (67 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/651.js` (Changed code · before: `L176-L184` → after: `L125071-L125197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7aR125071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7a) · [After (L125071-L125197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/651.js#L125071-L125197) · [Before (L176-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/651.js#L176-L184)

```diff
-         readDirectory: Es("readDirectory", (function(ds) {
-           return "/" === ds ? Array.from(ss.keys()) : []
-         })),
-         readFile: Es("readFile", (function(ds) {
-           var xs;
-           return null != (xs = ss.get(ds)) ? xs : ss.get(Ns(ds))
-         })),
-         resolvePath: function(ss) {
-           return ss
+         GfF = class FF {
+           constructor() {
+             this.checkEdits = !1
+           }
+           absolutePositionOfStartOfLine(FF) {
+             return this.lineNumberToInfo(FF).absolutePosition
+           }
+           positionToLineOffset(FF) {
+             const {
+               oneBasedLine: cF,
+               zeroBasedColumn: IF
+             } = this.root.charOffsetToLineInfo(1, FF);
+             return {
+               line: cF,
+               offset: IF + 1
+             }
+ ... (111 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/651.js` (Changed code · before: `L186-L189` → after: `L125199-L125334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7aR125199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7a) · [After (L125199-L125334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/651.js#L125199-L125334) · [Before (L186-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/651.js#L186-L189)

```diff
-         newLine: "\n",
-         useCaseSensitiveFileNames: !0,
-         write: function() {
-           return rs("write")
+         kfF = class FF {
+           constructor() {
+             let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
+             this.children = FF, this.totalChars = 0, this.totalLines = 0, FF.length && this.updateCounts()
+           }
+           isLeaf() {
+             return !1
+           }
+           updateCounts() {
+             this.totalChars = 0, this.totalLines = 0;
+             for (const FF of this.children) this.totalChars += FF.charCount(), this.totalLines += FF.lineCount()
+           }
+           execWalk(FF, cF, IF, KF, sF) {
+             return IF.pre && IF.pre(FF, cF, this.children[KF], this, sF), IF.goSubtree ? (this.children[KF].walk(FF, cF, IF), IF.post && IF.post(FF, cF, this.children[KF], this, sF)) : IF.goSubtree = !0, IF.done
+           }
+           skipChild(FF, cF, IF, KF, sF) {
+ ... (120 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/651.js` (Changed code · before: `L191-L192` → after: `L125336-L125351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7aR125336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7a) · [After (L125336-L125351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/651.js#L125336-L125351) · [Before (L191-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/651.js#L191-L192)

```diff
-         writeFile: function(ds, xs) {
-           ss.set(ds, xs)
+         QfF = class {
+           constructor(FF) {
+             this.text = FF
+           }
+           isLeaf() {
+             return !0
+           }
+           walk(FF, cF, IF) {
+             IF.leaf(FF, cF, this)
+           }
+           charCount() {
+             return this.text.length
+           }
+           lineCount() {
+             return 1
+           }
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/651.js` (Changed code · before: `L194-L213` → after: `L125353-L125391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7aR125353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7a) · [After (L125353-L125391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/651.js#L125353-L125391) · [Before (L194-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/651.js#L194-L213)

```diff
-         deleteFile: function(ds) {
-           ss.delete(ds)
-         }
-       }
-     }
- 
-     function ws(ss, ds, xs) {
-       var Bs = new Map;
-       return {
-         compilerHost: fs({}, ss, {
-           getCanonicalFileName: function(ss) {
-             return ss
-           },
-           getDefaultLibFileName: function() {
-             return "/" + xs.getDefaultLibFileName(ds)
-           },
- ... (4 more removed lines; see GitHub link above)
+         YfF = class FF {
+           constructor(FF, cF, IF, KF, sF, AF) {
+             this.telemetryEnabled = FF, this.logger = cF, this.host = IF, this.globalTypingsCacheLocation = KF, this.event = sF, this.maxActiveRequestCount = AF, this.activeRequestCount = 0, this.requestQueue = FI(), this.requestMap = new Map, this.requestedRegistry = !1, this.pa … [truncated]
+           }
+           isKnownTypesPackageName(FF) {
+             var cF;
+             return Q3.validatePackageName(FF) === Q3.NameValidationResult.Ok && (this.requestedRegistry || (this.requestedRegistry = !0, this.installer.send({
+               kind: "typesRegistry"
+             })), !!(null == (cF = this.typesRegistryCache) ? void 0 : cF.has(FF)))
+           }
+           installPackage(FF) {
+             this.packageInstallId++;
+             const cF = {
+                 kind: "installPackage",
+                 ...FF,
+                 id: this.packageInstallId
+ ... (23 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/651.js` (Changed code · before: `L215-L218` → after: `L125393-L125575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7aR125393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7a) · [After (L125393-L125575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/651.js#L125393-L125575) · [Before (L215-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/651.js#L215-L218)

```diff
-             return Bs.get(fs) || (Xs = xs.createSourceFile(fs, ss.readFile(fs), null != (Ys = null != Gs ? Gs : ds.target) ? Ys : qs(xs).target, !1), Bs.set(Xs.fileName, Xs), Xs)
-           },
-           useCaseSensitiveFileNames: function() {
-             return ss.useCaseSensitiveFileNames
+             switch (this.logger.hasLevel(3) && this.logger.info(`TIAdapter:: Received response:${x3(FF)}`), FF.kind) {
+               case V3:
+                 this.typesRegistryCache = new Map(Object.entries(FF.typesRegistry));
+                 break;
+               case S3: {
+                 const KF = null == (cF = this.packageInstalledPromise) ? void 0 : cF.get(FF.id);
+                 JK.assertIsDefined(KF, "Should find the promise for package install"), null == (IF = this.packageInstalledPromise) || IF.delete(FF.id), FF.success ? KF.resolve({
+                   successMessage: FF.message
+                 }) : KF.reject(FF.message), this.projectService.updateTypingsForProject(FF), this.event(FF, "setTypings");
+                 break
+               }
+               case p3: {
+                 const cF = {
+                     message: FF.message
+                   },
+                   IF = "typesInstallerInitializationFailed";
+ ... (167 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/651.js` (Changed code · before: `L230` → after: `L125586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7aR125586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7a) · [After (L125586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/651.js#L125586) · [Before (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/651.js#L230)

```diff
-     }
+     })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/652.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/preprod.bloxd.io/chunks/js/652.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b48d1dd08293b46de02c20b452381f566562cf32b85e894c9cfcba75e81deb3b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/652.js` (Changed code · before: `L4-L122085` → after: `L4-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b48d1dd08293b46de02c20b452381f566562cf32b85e894c9cfcba75e81deb3bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b48d1dd08293b46de02c20b452381f566562cf32b85e894c9cfcba75e81deb3b) · [After (L4-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/652.js#L4-L31) · [Before (L4-L122085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/652.js#L4-L122085)

```diff
-   56160: (ss, ds, xs) => {
-     var fs = "/index.js",
-       Bs = {};
-     (ss => {
-       var ds = Object.defineProperty,
-         Bs = (Object.getOwnPropertyDescriptor, Object.getOwnPropertyNames, Object.prototype.hasOwnProperty, (ss, xs) => {
-           for (var fs in xs) ds(ss, fs, {
-             get: xs[fs],
-             enumerable: !0
-           })
-         }),
-         Gs = {};
-       Bs(Gs, {
-         ANONYMOUS: () => n5,
-         AccessFlags: () => qJ,
-         AssertionLevel: () => ud,
- ... (122066 more removed lines; see GitHub link above)
+   56334: (FF, cF, IF) => {
+     IF.d(cF, {
+       collectImportedWorldCodePluginNames: () => oF
+     });
+     var KF = IF(3753),
+       sF = IF(39854),
+       AF = IF(56054),
+       uF = IF.n(AF);
+ 
+     function iF(FF) {
+       return uF().isImportDeclaration(FF) && uF().isStringLiteral(FF.moduleSpecifier) && function(FF) {
+         const cF = FF.importClause;
+         if (!cF) return !0;
+         if (cF.isTypeOnly) return !1;
+         const IF = cF.namedBindings;
+         return !(IF && !uF().isNamespaceImport(IF)) || !!cF.name || IF.elements.some((FF => !FF.isTypeOnly))
+ ... (12 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/652.js` (Changed code · before: `L124560-L125459` → after: `L34-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b48d1dd08293b46de02c20b452381f566562cf32b85e894c9cfcba75e81deb3bR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b48d1dd08293b46de02c20b452381f566562cf32b85e894c9cfcba75e81deb3b) · [After (L34-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/652.js#L34-L57) · [Before (L124560-L125459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/652.js#L124560-L125459)

```diff
-             const Ys = [],
-               Xs = [],
-               rs = [],
-               Es = [],
-               qs = gOs(xs),
-               Ns = this.projectService.ensureDefaultProjectForFile(qs);
-             for (const ws of Gs)
-               if (this.getCanonicalFileName(ws) === this.getCanonicalFileName(xs)) Ys.push(ws);
-               else {
-                 this.projectService.getScriptInfo(ws).isScriptOpen() ? Xs.push(ws) : IC(ws) ? Es.push(ws) : rs.push(ws)
-               } const Ks = [...Ys, ...Xs, ...rs, ...Es].map((ss => ({
-               fileName: ss,
-               project: Ns
-             })));
-             this.updateErrorCheck(ss, Ks, ds, !1)
-           }
- ... (884 more removed lines; see GitHub link above)
+             AF.pop()
+           } const uF = AF.join("/");
+       for (const iF of [uF, `${uF}.ts`, `${uF}.js`])
+         if (iF in IF && !(0, KF.k)(iF)) return iF
+     }
+ 
+     function oF(FF) {
+       const cF = new Set,
+         IF = (0, sF.c)(FF);
+       if (!IF) return [];
+       const KF = [IF],
+         AF = new Set;
+       for (; KF.length > 0;) {
+         const IF = KF.pop();
+         if (!IF || AF.has(IF)) continue;
+         AF.add(IF);
+ ... (8 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/652.js` (Changed code · before: `L125461-L125585` → after: `L59-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b48d1dd08293b46de02c20b452381f566562cf32b85e894c9cfcba75e81deb3bR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b48d1dd08293b46de02c20b452381f566562cf32b85e894c9cfcba75e81deb3b) · [After (L59-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/652.js#L59-L61) · [Before (L125461-L125585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/652.js#L125461-L125585)

```diff
-           }
-           scheduleRequest(ds) {
-             this.logger.hasLevel(3) && this.logger.info(`TIAdapter:: Scheduling request for: ${ds.projectName}`), this.activeRequestCount++, this.host.setTimeout((() => {
-               this.logger.hasLevel(3) && this.logger.info(`TIAdapter:: Sending request:${c2(ds)}`), this.installer.send(ds)
-             }), ss.requestDelayMillis, `${ds.projectName}::${ds.kind}`)
-           }
-         };
-       Lgs.requestDelayMillis = 100;
-       var Vgs = Lgs,
-         Fgs = {};
-       Bs(Fgs, {
-         ActionInvalidate: () => V2,
-         ActionPackageInstalled: () => F2,
-         ActionSet: () => L2,
-         ActionWatchTypingLocations: () => g2,
-         Arguments: () => K2,
- ... (109 more removed lines; see GitHub link above)
+             uF().forEachChild(oF, rF)
+           };
+         rF(oF)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/652.js` (Changed code · before: `L125587-L125588` → after: `L63-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b48d1dd08293b46de02c20b452381f566562cf32b85e894c9cfcba75e81deb3bR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b48d1dd08293b46de02c20b452381f566562cf32b85e894c9cfcba75e81deb3b) · [After (L63-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/652.js#L63-L79) · [Before (L125587-L125588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/652.js#L125587-L125588)

```diff
-     })
-   }
+       return [...cF].sort()
+     }
+   },
+   56092: FF => {
+     function cF(FF) {
+       var cF = new Error("Cannot find module '" + FF + "'");
+       throw cF.code = "MODULE_NOT_FOUND", cF
+     }
+     cF.keys = () => [], cF.resolve = cF, cF.id = 56092, FF.exports = cF
+   },
+   56086: () => {},
+   56067: () => {},
+   56099: () => {},
+   56084: () => {},
+   56076: () => {},
+   56062: () => {},
+ ... (1 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/653.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/preprod.bloxd.io/chunks/js/653.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74)

#### 1. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/653.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/653.js#L4-L6)

```diff
-   56414: (ss, ds, xs) => {
-     xs.d(ds, {
-       collectImportedWorldCodePluginNames: () => Es
+   56118: (FF, cF, IF) => {
+     IF.r(cF), IF.d(cF, {
+       default: () => pF
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L8-L11` → after: `L8-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/653.js#L8-L18) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/653.js#L8-L11)

```diff
-     var fs = xs(3842),
-       Bs = xs(40014),
-       Gs = xs(56160),
-       Ys = xs.n(Gs);
+     var KF = IF(83),
+       sF = IF(6453),
+       AF = IF(1955),
+       uF = IF(1294),
+       iF = IF.n(uF),
+       bF = IF(1714),
+       oF = IF(1393),
+       rF = IF(6428),
+       GF = IF(6444),
+       kF = IF(6447),
+       QF = IF(1490);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L14-L22` → after: `L21-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L21-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/653.js#L21-L27) · [Before (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/653.js#L14-L22)

```diff
-       return Ys().isImportDeclaration(ss) && Ys().isStringLiteral(ss.moduleSpecifier) && function(ss) {
-         const ds = ss.importClause;
-         if (!ds) return !0;
-         if (ds.isTypeOnly) return !1;
-         const xs = ds.namedBindings;
-         return !(xs && !Ys().isNamespaceImport(xs)) || !!ds.name || xs.elements.some((ss => !ss.isTypeOnly))
-       }(ss) || Ys().isExportDeclaration(ss) && ss.moduleSpecifier && Ys().isStringLiteral(ss.moduleSpecifier) && function(ss) {
-         return !ss.isTypeOnly && (!ss.exportClause || !Ys().isNamedExports(ss.exportClause) || 0 === ss.exportClause.elements.length || ss.exportClause.elements.some((ss => !ss.isTypeOnly)))
-       }(ss) ? ss.moduleSpecifier.text : Ys().isImportEqualsDeclaration(ss) && !ss.isTypeOnly && Ys().isExternalModuleReference(ss.moduleReference) && ss.moduleReference.expression && Ys().isStringLiteral(ss.moduleReference.expression) ? ss.moduleReference.expression.text : Ys().i … [truncated]
+       return FF.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
+     }
+     rF.c.registerLanguage("javascript", GF.b), rF.c.registerLanguage("typescript", kF.e);
+ 
+     function zF(FF, cF) {
+       const IF = YF(FF).replace(/"/g, "&quot;");
+       return `<button type="button" class="DocsCopyButton ${cF}" title="${IF}" aria-label="${IF}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" vi … [truncated]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L25-L32` → after: `L30-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L30-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/653.js#L30-L212) · [Before (L25-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/653.js#L25-L32)

```diff
-     function rs(ss, ds, xs) {
-       if (!ds.startsWith("./") && !ds.startsWith("../")) return;
-       const Bs = ((ss.includes("/") ? ss.slice(0, ss.lastIndexOf("/") + 1) : "") + ds).split("/"),
-         Gs = [];
-       for (const fs of Bs)
-         if ("" !== fs && "." !== fs)
-           if (".." !== fs) Gs.push(fs);
-           else {
+     function BF(FF, cF) {
+       const IF = [],
+         KF = FF.toLowerCase(),
+         sF = cF.toLowerCase();
+       let AF = 0;
+       for (; AF < FF.length;) {
+         const uF = KF.indexOf(sF, AF);
+         if (-1 === uF) {
+           IF.push(FF.slice(AF));
+           break
+         }
+         uF > AF && IF.push(FF.slice(AF, uF)), IF.push((0, QF.jsx)("mark", {
+           className: "DocsHighlight",
+           children: FF.slice(uF, uF + cF.length)
+         }, uF)), AF = uF + cF.length
+       }
+ ... (167 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L34-L79` → after: `L214-L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L214-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/653.js#L214-L424) · [Before (L34-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/653.js#L34-L79)

```diff
-             Gs.pop()
-           } const Ys = Gs.join("/");
-       for (const Xs of [Ys, `${Ys}.ts`, `${Ys}.js`])
-         if (Xs in xs && !(0, fs.j)(Xs)) return Xs
-     }
- 
-     function Es(ss) {
-       const ds = new Set,
-         xs = (0, Bs.c)(ss);
-       if (!xs) return [];
-       const fs = [xs],
-         Gs = new Set;
-       for (; fs.length > 0;) {
-         const xs = fs.pop();
-         if (!xs || Gs.has(xs)) continue;
-         Gs.add(xs);
- ... (30 more removed lines; see GitHub link above)
+             const IF = (TF + FF + cF.length) % cF.length;
+             dF(IF), yF(IF)
+           }), [TF]),
+           sc = (0, KF.useCallback)((FF => {
+             var cF;
+             const IF = null === (cF = RF[FF]) || void 0 === cF ? void 0 : cF.tabStep;
+             IF && IF === nF && (0, tF.d)(IF), FF !== LF ? (HF(!0), CF(FF), dF(0), aF.current && (aF.current.scrollTop = 0), wF && yF(0)) : HF(!lF)
+           }), [wF, LF, lF, nF]),
+           Ac = (0, KF.useCallback)((FF => {
+             var cF;
+             const IF = Array.from((null === (cF = aF.current) || void 0 === cF ? void 0 : cF.querySelectorAll(".DocsH2, .DocsH3")) || []).find((cF => {
+               var IF;
+               return null === (IF = cF.textContent) || void 0 === IF ? void 0 : IF.includes(FF)
+             }));
+             IF && IF.scrollIntoView({
+               block: "start",
+ ... (195 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/654.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/preprod.bloxd.io/chunks/js/654.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaff)

#### 1. `bundles/preprod.bloxd.io/chunks/js/654.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaffR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaff) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/654.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/654.js#L4)

```diff
-   56227: (ss, ds, xs) => {
+   56321: (FF, cF, IF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/654.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaffR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaff) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/654.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/654.js#L6)

```diff
-       default: () => es
+       openSeasonPassRewardsCreditedPopup: () => uF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/654.js` (Changed code · before: `L8-L18` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaffR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaff) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/654.js#L8-L10) · [Before (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/654.js#L8-L18)

```diff
-     var fs = xs(66),
-       Bs = xs(6547),
-       Gs = xs(2030),
-       Ys = xs(1311),
-       Xs = xs.n(Ys),
-       rs = xs(1774),
-       Es = xs(1418),
-       qs = xs(6514),
-       Ns = xs(6530),
-       Ks = xs(6539),
-       ws = xs(1518);
+     var KF = IF(1590),
+       sF = IF(1598),
+       AF = IF(1490);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/654.js` (Changed code · before: `L21` → after: `L13-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaffR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaff) · [After (L13-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/654.js#L13-L36) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/654.js#L21)

```diff
-       return ss.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
+       KF.NotificationProvider.showCustomPopup({
+         body: cF => (0, AF.jsx)(sF.f, {
+           className: "SeasonPassRewardsCreditedPopup",
+           title: "seasonPass:rewardsCreditedTitle",
+           subtitle: "seasonPass:rewardsCreditedText",
+           confirm: {
+             text: "general:ok",
+             onClick: cF
+           },
+           children: (0, AF.jsx)("ul", {
+             className: "SeasonPassRewardsCreditedList",
+             children: FF.map((FF => {
+               let {
+                 name: cF,
+                 amount: IF
+               } = FF;
+ ... (8 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/655.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/preprod.bloxd.io/chunks/js/655.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/655.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/655.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/655.js#L4-L6)

```diff
-   56404: (ss, ds, xs) => {
-     xs.r(ds), xs.d(ds, {
-       openSeasonPassRewardsCreditedPopup: () => Ys
+   56343: (FF, cF, IF) => {
+     IF.d(cF, {
+       ensureLocalBloxdTypes: () => JF
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/655.js` (Changed code · before: `L8-L10` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8) · [After (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/655.js#L8-L17) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/655.js#L8-L10)

```diff
-     var fs = xs(1636),
-       Bs = xs(1644),
-       Gs = xs(1518);
+     var KF = IF(6470),
+       sF = IF(56027),
+       AF = IF(56022),
+       uF = IF(39845),
+       iF = IF(39854),
+       bF = IF(39866);
+     const oF = JSON.stringify({
+       name: "@bloxd",
+       types: "index.d.ts"
+     }, null, "\t") + "\n";
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/655.js` (Changed code · before: `L13-L36` → after: `L20-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8) · [After (L20-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/655.js#L20-L107) · [Before (L13-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/655.js#L13-L36)

```diff
-       fs.NotificationProvider.showCustomPopup({
-         body: ds => (0, Gs.jsx)(Bs.h, {
-           className: "SeasonPassRewardsCreditedPopup",
-           title: "seasonPass:rewardsCreditedTitle",
-           subtitle: "seasonPass:rewardsCreditedText",
-           confirm: {
-             text: "general:ok",
-             onClick: ds
-           },
-           children: (0, Gs.jsx)("ul", {
-             className: "SeasonPassRewardsCreditedList",
-             children: ss.map((ss => {
-               let {
-                 name: ds,
-                 amount: xs
-               } = ss;
- ... (8 more removed lines; see GitHub link above)
+       return FF.replace(/^\//, "")
+     }
+ 
+     function GF(FF) {
+       return rF((0, iF.u)(FF.name, "")).replace(/\/$/, "")
+     }
+ 
+     function kF(FF) {
+       return FF.typesVfsPath.slice(FF.typesVfsPath.lastIndexOf("/") + 1)
+     }
+ 
+     function QF(FF) {
+       return JSON.stringify({
+         name: FF.specifier,
+         types: kF(FF)
+       }, null, "\t") + "\n"
+ ... (72 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/656.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/preprod.bloxd.io/chunks/js/656.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-cfe50f2385690767b958d02b87e4b277f107d25215711123d720d1f296ce9b1a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/656.js` (Changed code · before: `L4` → after: `L4-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-cfe50f2385690767b958d02b87e4b277f107d25215711123d720d1f296ce9b1aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-cfe50f2385690767b958d02b87e4b277f107d25215711123d720d1f296ce9b1a) · [After (L4-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/656.js#L4-L66) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/656.js#L4)

```diff
-   56423: (ss, ds, xs) => {
+   56460: (FF, cF, IF) => {
+     IF.r(cF), IF.d(cF, {
+       installImageBitmapTextureLoader: () => oF
+     });
+     var KF = IF(43343),
+       sF = IF(56463),
+       AF = IF(5021);
+ 
+     function uF(FF, cF) {
+       if ("string" === typeof FF) {
+         const IF = (0, AF.k)(FF);
+         return IF ? new Blob([(0, AF.d)(IF.base64)], {
+           type: IF.mimeType || cF
+         }) : null
+       }
+       return FF instanceof Blob ? FF : new Blob([FF], {
+ ... (47 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/656.js` (Changed code · before: `L6` → after: `L68-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-cfe50f2385690767b958d02b87e4b277f107d25215711123d720d1f296ce9b1aR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-cfe50f2385690767b958d02b87e4b277f107d25215711123d720d1f296ce9b1a) · [After (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/656.js#L68-L69) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/656.js#L6)

```diff
-       ensureLocalBloxdTypes: () => is
+       e: () => KF.h,
+       g: () => KF.o
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/656.js` (Changed code · before: `L8-L108` → after: `L71-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-cfe50f2385690767b958d02b87e4b277f107d25215711123d720d1f296ce9b1aR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-cfe50f2385690767b958d02b87e4b277f107d25215711123d720d1f296ce9b1a) · [After (L71-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/656.js#L71-L72) · [Before (L8-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/656.js#L8-L108)

```diff
-     var fs = xs(6570),
-       Bs = xs(56131),
-       Gs = xs(56124),
-       Ys = xs(40003),
-       Xs = xs(40014),
-       rs = xs(40025);
-     const Es = JSON.stringify({
-       name: "@bloxd",
-       types: "index.d.ts"
-     }, null, "\t") + "\n";
- 
-     function qs(ss) {
-       return ss.replace(/^\//, "")
-     }
- 
-     function Ns(ss) {
- ... (85 more removed lines; see GitHub link above)
+     var KF = IF(43507);
+     (0, KF.w)()
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/657.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/preprod.bloxd.io/chunks/js/657.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ce)

#### 1. `bundles/preprod.bloxd.io/chunks/js/657.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ceR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ce) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/657.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/657.js#L4-L6)

```diff
-   56540: (ss, ds, xs) => {
-     xs.r(ds), xs.d(ds, {
-       installImageBitmapTextureLoader: () => Es
+   56545: (FF, cF, IF) => {
+     IF.d(cF, {
+       b: () => AF
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/657.js` (Changed code · before: `L8-L10` → after: `L8-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ceR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ce) · [After (L8-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/657.js#L8-L111) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/657.js#L8-L10)

```diff
-     var fs = xs(43603),
-       Bs = xs(56547),
-       Gs = xs(5090);
+     var KF = IF(56535),
+       sF = IF(56551);
+ 
+     function AF(FF) {
+       (0, sF.d)(FF), (0, KF.p)(FF);
+       const cF = FF._surfaces;
+       for (const IF of cF) IF._renderingContexts.length = 0, IF._ro?.disconnect(), IF._context.unconfigure();
+       cF.length = 0;
+       try {
+         FF._disposeManagedResources?.(), FF._disposeStorageBuffers?.()
+       } finally {
+         FF._device.destroy()
+       }
+     }
+   },
+   56535: (FF, cF, IF) => {
+ ... (88 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/657.js` (Changed code · before: `L13-L17` → after: `L114-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ceR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ce) · [After (L114-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/657.js#L114-L138) · [Before (L13-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/657.js#L13-L17)

```diff
-       if ("string" === typeof ss) {
-         const xs = (0, Gs.k)(ss);
-         return xs ? new Blob([(0, Gs.d)(xs.base64)], {
-           type: xs.mimeType || ds
-         }) : null
+       return -1 === FF._renderingContexts.indexOf(cF) && (FF._renderingContexts.push(cF), !0)
+     }
+     var zF = null;
+     var BF = ["float32-filterable", "texture-compression-astc", "texture-compression-bc", "texture-compression-etc2", "texture-compression-unaligned", "timestamp-query", "primitive-index"];
+     async function JF(FF, cF) {
+       const AF = await navigator.gpu.requestAdapter({
+         powerPreference: "high-performance",
+         ...zF ? zF() : {}
+       });
+       AF || (0, KF.b)(47);
+       const uF = zF?.deviceFeatures?.(AF, cF) ?? function(FF) {
+           return BF.filter((cF => FF.features.has(cF)))
+         }(AF),
+         iF = await AF.requestDevice({
+           requiredFeatures: uF,
+           requiredLimits: cF?.requiredLimits
+ ... (9 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/657.js` (Changed code · before: `L19-L21` → after: `L140-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ceR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ce) · [After (L140-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/657.js#L140-L182) · [Before (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/657.js#L19-L21)

```diff
-       return ss instanceof Blob ? ss : new Blob([ss], {
-         type: ds
-       })
+       let QF, YF, JF, SF;
+       if (kF) {
+         const [{
+           wrapRenderableForFO: FF,
+           lightFoVersion: cF,
+           applyLightFoOffset: KF
+         }, {
+           makePackMeshWorld: sF
+         }] = await Promise.all([IF.e(710).then((() => IF(67140))), IF.e(711).then((() => IF(67145)))]);
+         QF = FF, YF = sF, JF = cF, SF = KF
+       }
+       const VF = {
+           _device: iF
+         },
+         tF = [VF];
+       return Object.assign(VF, {
+ ... (27 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/657.js` (Changed code · before: `L23-L26` → after: `L184-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ceR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ce) · [After (L184-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/657.js#L184-L200) · [Before (L23-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/657.js#L23-L26)

```diff
-     const Xs = function(ss, ds, xs, fs) {
-       let Gs, Xs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
-         rs = arguments.length > 5 ? arguments[5] : void 0,
-         Es = arguments.length > 6 ? arguments[6] : void 0;
+ 
+     function tF(FF, cF) {
+       let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : FF.surfaces;
+       if (IF !== FF.surfaces)
+         for (let sF = IF.length; sF--;) IF[sF].engine !== FF && (0, KF.b)(49);
+       RF(FF, cF, IF)
+     }
+ 
+     function RF(FF, cF) {
+       let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : FF._surfaces,
+         KF = 0;
+       for (let AF = IF.length; AF--;) KF += IF[AF]._renderingContexts.length;
+       if (!KF) return FF.drawCallCount = 0, FF._flushGpuRetirements?.(FF);
+       const sF = FF._device.createCommandEncoder({
+         label: "frame"
+       });
+ ... (1 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/657.js` (Changed code · before: `L28-L63` → after: `L202-L1306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ceR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ce) · [After (L202-L1306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/657.js#L202-L1306) · [Before (L28-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/657.js#L28-L63)

```diff
-         Gs = Ys(ss, Xs)
-       } catch {
-         Gs = null
-       }
-       return Gs ? (createImageBitmap(Gs, {
-         premultiplyAlpha: "none",
-         colorSpaceConversion: "none",
-         ...rs
-       }).then((ss => {
-         ds(ss)
-       }), (() => {
-         (0, Bs.g)(ss, ds, xs, fs, Xs, rs, Es)
-       })), null) : (0, Bs.g)(ss, ds, xs, fs, Xs, rs, Es)
-     };
-     let rs = "idle";
- 
- ... (20 more removed lines; see GitHub link above)
+         FF._gpuTimerBegin?.(sF), KF = 0;
+         for (let FF = 0; FF < IF.length; FF++) {
+           const cF = IF[FF];
+           cF._capturePreFrame?.(cF), oF(cF);
+           const sF = cF._renderingContexts;
+           for (let FF = 0; FF < sF.length; FF++) {
+             const cF = sF[FF];
+             cF._update(), KF += cF._drawCallsPre + cF._record()
+           }
+         }
+         const cF = FF._currentEncoder;
+         for (let FF = 0; FF < IF.length; FF++) {
+           const KF = IF[FF];
+           KF._captureService?.(KF, cF)
+         }
+         FF._gpuTimerEnd?.(cF), FF._cbs[0] = cF.finish(), FF._device.queue.submit(FF._cbs), FF._flushGpuRetirements?.(FF), FF.drawCallCount = KF, FF._gpuTimerResolve?.()
+ ... (1089 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/657.js` (Changed code · before: `L66` → after: `L1309-L1312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ceR1309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ce) · [After (L1309-L1312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/657.js#L1309-L1312) · [Before (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/657.js#L66)

```diff
-   56547: (ss, ds, xs) => {
+   56509: (FF, cF, IF) => {
+     function KF(FF, cF) {
+       return Math.floor(Math.log2(Math.max(FF, cF))) + 1
+     }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/657.js` (Changed code · before: `L68-L69` → after: `L1314-L1320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ceR1314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ce) · [After (L1314-L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/657.js#L1314-L1320) · [Before (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/657.js#L68-L69)

```diff
-       e: () => fs.h,
-       g: () => fs.n
+       c: () => KF
+     })
+   },
+   56477: (FF, cF, IF) => {
+     IF.d(cF, {
+       d: () => oF,
+       g: () => rF
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/657.js` (Changed code · before: `L71-L72` → after: `L1322-L1379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ceR1322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ce) · [After (L1322-L1379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/657.js#L1322-L1379) · [Before (L71-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/657.js#L71-L72)

```diff
-     var fs = xs(43763);
-     (0, fs.s)()
+     var KF = IF(56485),
+       sF = IF(56489),
+       AF = IF(56494),
+       uF = IF(56498),
+       iF = IF(56507),
+       bF = IF(56509);
+ 
+     function oF(FF, cF, IF, iF) {
+       let oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
+       (cF < 1 || IF < 1 || iF < 1) && (0, KF.b)(722, cF, IF, iF);
+       const rF = FF._device,
+         GF = oF.mipMaps ?? !0,
+         kF = oF.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
+         QF = rF.createTexture({
+           size: {
+             width: cF,
+ ... (42 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/658.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/preprod.bloxd.io/chunks/js/658.js` (33 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25)

#### 1. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/658.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/658.js#L4)

```diff
-   56629: (ss, ds, xs) => {
+   56596: (FF, cF, IF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/658.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/658.js#L6)

```diff
-       d: () => Gs
+       c: () => oF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L8-L19` → after: `L8-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L8-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/658.js#L8-L15) · [Before (L8-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/658.js#L8-L19)

```diff
-     var fs = xs(56613),
-       Bs = xs(56637);
- 
-     function Gs(ss) {
-       (0, Bs.c)(ss), (0, fs.q)(ss);
-       const ds = ss._surfaces;
-       for (const xs of ds) xs._renderingContexts.length = 0, xs._ro?.disconnect(), xs._context.unconfigure();
-       ds.length = 0;
-       try {
-         ss._disposeManagedResources?.(), ss._disposeStorageBuffers?.()
-       } finally {
-         ss._device.destroy()
+     var KF = IF(40071),
+       sF = IF(40104),
+       AF = IF(43446),
+       uF = IF(40076),
+       iF = IF(40184);
+     class bF {
+       constructor(FF, cF, IF, KF) {
+         this.name = FF, this.worldAxisForNormal = cF, this.worldAxisForFileX = IF, this.worldAxisForFileY = KF
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L22-L76` → after: `L18-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/658.js#L18-L20) · [Before (L22-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/658.js#L22-L76)

```diff
-   },
-   56613: (ss, ds, xs) => {
-     xs.d(ds, {
-       c: () => Ks,
-       f: () => is,
-       j: () => ws,
-       l: () => Ls,
-       m: () => us,
-       p: () => Os,
-       q: () => ps
-     });
-     var fs = xs(56575);
-     var Bs = "Babylon Lite v1.32.0",
-       Gs = xs(56620);
- 
-     function Ys(ss) {
- ... (39 more removed lines; see GitHub link above)
+     class oF {
+       static _NearestPow2Floor(FF) {
+         return FF <= 1 ? 1 : 1 << Math.floor(Math.log2(FF))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L78-L104` → after: `L22-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L22-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/658.js#L22-L61) · [Before (L78-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/658.js#L78-L104)

```diff
-     }
- 
-     function Es(ss) {
-       const ds = ss._context.getCurrentTexture(),
-         xs = ss.scRT;
-       xs._colorTexture = ds, xs._colorView = ds.createView({
-         format: ss.format
-       }), xs._width = ds.width, xs._height = ds.height
-     }
- 
-     function qs(ss) {
-       const ds = ss.canvas;
-       if (!Ys(ds)) return;
-       const xs = ss._w ?? ds.clientWidth,
-         fs = ss._h ?? ds.clientHeight;
-       if (!(xs > 0 && fs > 0)) return;
- ... (11 more removed lines; see GitHub link above)
+       static ConvertCubeMapTextureToSphericalPolynomial(FF) {
+         if (!FF.isCube) return null;
+         FF.vN()?.gY().flushFramebuffer();
+         const cF = FF.getSize().width,
+           IF = FF._sphericalPolynomialTargetSize,
+           KF = IF > 0 ? this._NearestPow2Floor(IF) : 0,
+           sF = !FF.noMipmap && !0 === FF._texture?.generateMipMaps,
+           AF = KF > 0 && KF < cF && sF,
+           uF = AF ? Math.max(0, Math.round(Math.log2(cF / KF))) : 0,
+           iF = AF ? Math.max(1, Math.floor(cF / Math.pow(2, uF))) : cF,
+           bF = FF.readPixels(0, uF, void 0, !1),
+           oF = FF.readPixels(1, uF, void 0, !1);
+         let rF, GF;
+         FF.isRenderTarget ? (rF = FF.readPixels(3, uF, void 0, !1), GF = FF.readPixels(2, uF, void 0, !1)) : (rF = FF.readPixels(2, uF, void 0, !1), GF = FF.readPixels(3, uF, void 0, !1));
+         const kF = FF.readPixels(4, uF, void 0, !1),
+           QF = FF.readPixels(5, uF, void 0, !1),
+ ... (24 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L106-L138` → after: `L63-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/658.js#L63-L64) · [Before (L106-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/658.js#L106-L138)

```diff
-     }
-     var Ks = 0;
- 
-     function ws(ss, ds) {
-       return -1 !== ss._renderingContexts.indexOf(ds)
-     }
- 
-     function Ls(ss, ds) {
-       return -1 === ss._renderingContexts.indexOf(ds) && (ss._renderingContexts.push(ds), !0)
-     }
-     var Vs = null;
-     var Fs = ["float32-filterable", "texture-compression-astc", "texture-compression-bc", "texture-compression-etc2", "texture-compression-unaligned", "timestamp-query", "primitive-index"];
-     async function is(ss, ds) {
-       const Gs = await navigator.gpu.requestAdapter({
-         powerPreference: "high-performance",
-         ...Vs ? Vs() : {}
- ... (17 more removed lines; see GitHub link above)
+       static _AreaElement(FF, cF) {
+         return Math.atan2(FF * cF, Math.sqrt(FF * FF + cF * cF + 1))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L140-L149` → after: `L66-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L66-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/658.js#L66-L90) · [Before (L140-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/658.js#L140-L149)

```diff
-       let ws, Ls, is, Os;
-       if (Ks) {
-         const [{
-           wrapRenderableForFO: ss,
-           lightFoVersion: ds,
-           applyLightFoOffset: fs
-         }, {
-           makePackMeshWorld: Bs
-         }] = await Promise.all([xs.e(711).then((() => xs(67273))), xs.e(712).then((() => xs(67278)))]);
-         ws = ss, Ls = Bs, is = ds, Os = fs
+       static _DownsampleFace(FF, cF, IF, KF) {
+         const sF = FF instanceof Float32Array ? FF : Float32Array.from(FF),
+           AF = IF * IF * KF,
+           uF = new Float32Array(AF),
+           iF = cF / IF,
+           bF = 1 / (iF * iF);
+         for (let rF = 0; rF < IF; rF++) {
+           const FF = Math.floor(rF * iF),
+             AF = Math.floor((rF + 1) * iF);
+           for (let oF = 0; oF < IF; oF++) {
+             const GF = Math.floor(oF * iF),
+               kF = Math.floor((oF + 1) * iF),
+               QF = (rF * IF + oF) * KF;
+             for (let IF = 0; IF < KF; IF++) {
+               let iF = 0;
+               for (let uF = FF; uF < AF; uF++)
+ ... (9 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L151-L209` → after: `L92-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L92-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/658.js#L92-L103) · [Before (L151-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/658.js#L151-L209)

```diff
-       const ps = {
-           _device: Xs
-         },
-         us = [ps];
-       return Object.assign(ps, {
-         engine: ps,
-         surfaces: us,
-         _surfaces: us,
-         _device: Xs,
-         _options: ds,
-         drawCallCount: 0,
-         gpuFrameTimeMs: 0,
-         useHighPrecisionMatrix: Ns,
-         useFloatingOrigin: Ks,
-         _animFrameId: 0,
-         _renderFn: null,
- ... (43 more removed lines; see GitHub link above)
+       static ConvertCubeMapToSphericalPolynomial(FF) {
+         let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         const IF = cF > 0 ? this._NearestPow2Floor(cF) : 0;
+         if (IF > 0 && FF.size > IF) {
+           const cF = 5 === FF.format ? 4 : 3,
+             KF = ["right", "left", "up", "down", "front", "back"],
+             sF = {};
+           for (const AF of KF) sF[AF] = this._DownsampleFace(FF[AF], FF.size, IF, cF);
+           FF = {
+             ...FF,
+             ...sF,
+             size: IF
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L212-L215` → after: `L106-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L106-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/658.js#L106-L139) · [Before (L212-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/658.js#L212-L215)

```diff
-         const ds = ss._currentEncoder;
-         for (let ss = 0; ss < xs.length; ss++) {
-           const fs = xs[ss];
-           fs._captureService?.(fs, ds)
+         const KF = new AF.c;
+         let bF = 0;
+         const oF = 2 / FF.size,
+           rF = oF,
+           GF = .5 * oF,
+           kF = GF - 1;
+         for (let AF = 0; AF < 6; AF++) {
+           const cF = this._FileFaces[AF],
+             IF = FF[cF.name];
+           let QF = kF;
+           const YF = 5 === FF.format ? 4 : 3;
+           for (let AF = 0; AF < FF.size; AF++) {
+             let zF = kF;
+             for (let rF = 0; rF < FF.size; rF++) {
+               const kF = cF.worldAxisForFileX.scale(zF).add(cF.worldAxisForFileY.scale(QF)).add(cF.worldAxisForNormal);
+               kF.normalize();
+ ... (18 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L217-L219` → after: `L141-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/658.js#L141-L142) · [Before (L217-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/658.js#L217-L219)

```diff
-         ss._gpuTimerEnd?.(ds), ss._cbs[0] = ds.finish(), ss._device.queue.submit(ss._cbs), ss._flushGpuRetirements?.(ss), ss.drawCallCount = fs, ss._gpuTimerResolve?.()
-       } finally {
-         ss._currentEncoder = void 0
+         const QF = 6 * (4 * Math.PI) / 6 / bF;
+         return KF.scaleInPlace(QF), KF.convertIncidentRadianceToIrradiance(), KF.convertIrradianceToLambertianRadiance(), AF.f.FromHarmonics(KF)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L223` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/658.js#L147) · [Before (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/658.js#L223)

```diff
-   56581: (ss, ds, xs) => {
+   56590: (FF, cF, IF) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L225-L227` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/658.js#L149) · [Before (L225-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/658.js#L225-L227)

```diff
-       c: () => Bs,
-       d: () => Gs,
-       e: () => fs
+       DDSTools: () => YF
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L229-L237` → after: `L151-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L151-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/658.js#L151-L156) · [Before (L229-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/658.js#L229-L237)

```diff
-     var fs = globalThis.GPUTextureUsage,
-       Bs = globalThis.GPUBufferUsage,
-       Gs = globalThis.GPUShaderStage;
-     globalThis.GPUColorWrite
-   },
-   56637: (ss, ds, xs) => {
-     function fs(ss) {
-       Bs(ss.splice(0))
-     }
+     var KF = IF(40104),
+       sF = IF(41720),
+       AF = IF(56596),
+       uF = IF(43529);
+     const iF = 131072,
+       bF = 131072;
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L240-L243` → after: `L159-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L159-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/658.js#L159-L202) · [Before (L240-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/658.js#L240-L243)

```diff
-       for (const xs of ss) try {
-         xs()
-       } catch (ds) {
-         console.error("GPU resource retirement failed.", ds)
+       return FF.charCodeAt(0) + (FF.charCodeAt(1) << 8) + (FF.charCodeAt(2) << 16) + (FF.charCodeAt(3) << 24)
+     }
+     const rF = oF("DXT1"),
+       GF = oF("DXT3"),
+       kF = oF("DXT5"),
+       QF = oF("DX10");
+     class YF {
+       static GetDDSInfo(FF) {
+         const cF = new Int32Array(FF.buffer, FF.byteOffset, 31),
+           IF = new Int32Array(FF.buffer, FF.byteOffset, 35);
+         let KF = 1;
+         cF[2] & iF && (KF = Math.max(1, cF[7]));
+         const sF = cF[21],
+           AF = sF === QF ? IF[32] : 0;
+         let uF = 0;
+         switch (sF) {
+ ... (28 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L245-L295` → after: `L204-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L204-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/658.js#L204-L213) · [Before (L245-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/658.js#L245-L295)

```diff
-     }
- 
-     function Gs(ss, ds) {
-       ss._flushGpuRetirements ??= Ys, (ss._retirements ??= []).push(ds)
-     }
- 
-     function Ys(ss) {
-       const ds = ss._retirements;
-       if (!ds) return;
-       ss._retirements = null;
-       const xs = ss._retiring ??= new Set;
-       xs.add(ds), queueMicrotask((() => {
-         ss._device.queue.onSubmittedWorkDone().then((() => {
-           xs.delete(ds), fs(ds)
-         })).catch((() => {}))
-       }))
- ... (35 more removed lines; see GitHub link above)
+       static _GetHalfFloatAsFloatRGBAArrayBuffer(FF, cF, IF, KF, sF, AF) {
+         const iF = new Float32Array(KF),
+           bF = new Uint16Array(sF, IF);
+         let oF = 0;
+         for (let rF = 0; rF < cF; rF++)
+           for (let cF = 0; cF < FF; cF++) {
+             const IF = 4 * (cF + rF * FF);
+             iF[oF] = (0, uF.d)(bF[IF]), iF[oF + 1] = (0, uF.d)(bF[IF + 1]), iF[oF + 2] = (0, uF.d)(bF[IF + 2]), YF.StoreLODInAlphaChannel ? iF[oF + 3] = AF : iF[oF + 3] = (0, uF.d)(bF[IF + 3]), oF += 4
+           }
+         return iF
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L297-L338` → after: `L215-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L215-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/658.js#L215-L227) · [Before (L297-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/658.js#L297-L338)

```diff
-     }
- 
-     function Ys(ss, ds) {
-       if (ss._eager) return void ss._syncEager?.(ds);
-       Xs(ss);
-       const xs = ss._descriptor,
-         {
-           width: Gs,
-           height: Ys
-         } = (ss._resolveSize ?? Bs)(xs);
-       ss._width = Gs, ss._height = Ys;
-       const rs = ds._device;
-       xs.format && (ss._colorTexture = rs.createTexture({
-         label: xs.lbl,
-         size: {
-           width: Gs,
- ... (26 more removed lines; see GitHub link above)
+       static _GetHalfFloatRGBAArrayBuffer(FF, cF, IF, KF, sF, AF) {
+         if (YF.StoreLODInAlphaChannel) {
+           const iF = new Uint16Array(KF),
+             bF = new Uint16Array(sF, IF);
+           let oF = 0;
+           for (let IF = 0; IF < cF; IF++)
+             for (let cF = 0; cF < FF; cF++) {
+               const KF = 4 * (cF + IF * FF);
+               iF[oF] = bF[KF], iF[oF + 1] = bF[KF + 1], iF[oF + 2] = bF[KF + 2], iF[oF + 3] = (0, uF.j)(AF), oF += 4
+             }
+           return iF
+         }
+         return new Uint16Array(sF, IF, KF)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L340-L427` → after: `L229-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L229-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/658.js#L229-L241) · [Before (L340-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/658.js#L340-L427)

```diff
-     }
-   },
-   56648: (ss, ds, xs) => {
-     xs.d(ds, {
-       c: () => fs,
-       e: () => Bs,
-       f: () => Gs
-     });
-     var fs = Float32Array,
-       Bs = Float64Array,
-       Gs = Uint32Array
-   },
-   56655: (ss, ds, xs) => {
-     xs.d(ds, {
-       b: () => fs
-     });
- ... (72 more removed lines; see GitHub link above)
+       static _GetFloatRGBAArrayBuffer(FF, cF, IF, KF, sF, AF) {
+         if (YF.StoreLODInAlphaChannel) {
+           const uF = new Float32Array(KF),
+             iF = new Float32Array(sF, IF);
+           let bF = 0;
+           for (let IF = 0; IF < cF; IF++)
+             for (let cF = 0; cF < FF; cF++) {
+               const KF = 4 * (cF + IF * FF);
+               uF[bF] = iF[KF], uF[bF + 1] = iF[KF + 1], uF[bF + 2] = iF[KF + 2], uF[bF + 3] = AF, bF += 4
+             }
+           return uF
+         }
+         return new Float32Array(sF, IF, KF)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L429-L446` → after: `L243-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L243-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/658.js#L243-L249) · [Before (L429-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/658.js#L429-L446)

```diff
-       let Es = Xs.get(rs);
-       return Es || Xs.set(rs, Es = Bs.createSampler(ds)), Es
-     }
-   },
-   56645: (ss, ds, xs) => {
-     xs.d(ds, {
-       b: () => zs,
-       e: () => os
-     });
-     var fs = xs(56620),
-       Bs = xs(56613);
- 
-     function Gs(ss, ds) {
-       ds._passes.length = 0, ss._currentProcessedTask = ds;
-       try {
-         ds.record()
- ... (2 more removed lines; see GitHub link above)
+       static _GetFloatAsHalfFloatRGBAArrayBuffer(FF, cF, IF, KF, sF, AF) {
+         const iF = new Uint16Array(KF),
+           bF = new Float32Array(sF, IF);
+         let oF = 0;
+         for (let rF = 0; rF < cF; rF++)
+           for (let cF = 0; cF < FF; cF++) iF[oF] = (0, uF.j)(bF[oF]), iF[oF + 1] = (0, uF.j)(bF[oF + 1]), iF[oF + 2] = (0, uF.j)(bF[oF + 2]), YF.StoreLODInAlphaChannel ? iF[oF + 3] = (0, uF.j)(AF) : iF[oF + 3] = (0, uF.j)(bF[oF + 3]), oF += 4;
+         return iF
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L448-L501` → after: `L251-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L251-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/658.js#L251-L258) · [Before (L448-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/658.js#L448-L501)

```diff
-     }
-     var Ys = xs(56648);
- 
-     function Xs(ss) {
-       const ds = ss.worldMatrixVersion;
-       if (ss._viewVer === ds) return ss._viewCache;
-       const xs = ss._viewCache,
-         fs = ss.worldMatrix,
-         Bs = ss._useFloatingOrigin,
-         Gs = Bs ? 0 : fs[12],
-         Ys = Bs ? 0 : fs[13],
-         Xs = Bs ? 0 : fs[14];
-       return xs[0] = fs[0], xs[1] = fs[4], xs[2] = fs[8], xs[3] = 0, xs[4] = fs[1], xs[5] = fs[5], xs[6] = fs[9], xs[7] = 0, xs[8] = fs[2], xs[9] = fs[6], xs[10] = fs[10], xs[11] = 0, xs[12] = -(fs[0] * Gs + fs[1] * Ys + fs[2] * Xs), xs[13] = -(fs[4] * Gs + fs[5] * Ys + fs[6] * X … [truncated]
-     }
-     var rs = null;
- 
- ... (38 more removed lines; see GitHub link above)
+       static _GetFloatAsUIntRGBAArrayBuffer(FF, cF, IF, sF, AF, uF) {
+         const iF = new Uint8Array(sF),
+           bF = new Float32Array(AF, IF);
+         let oF = 0;
+         for (let rF = 0; rF < cF; rF++)
+           for (let cF = 0; cF < FF; cF++) {
+             const IF = 4 * (cF + rF * FF);
+             iF[oF] = 255 * (0, KF.Clamp)(bF[IF]), iF[oF + 1] = 255 * (0, KF.Clamp)(bF[IF + 1]), iF[oF + 2] = 255 * (0, KF.Clamp)(bF[IF + 2]), YF.StoreLODInAlphaChannel ? iF[oF + 3] = uF : iF[oF + 3] = 255 * (0, KF.Clamp)(bF[IF + 3]), oF += 4
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L503-L616` → after: `L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/658.js#L260) · [Before (L503-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/658.js#L503-L616)

```diff
-         }, {
-           binding: 1,
-           visibility: Ns.d.FRAGMENT,
-           buffer: {
-             type: "uniform"
-           }
-         }]
-       }), xs.set(ds, fs)), fs
-     }
- 
-     function Fs(ss, ds, xs) {
-       const fs = ss._device,
-         Bs = Ks(ss, ds.byteLength, xs);
-       try {
-         fs.queue.writeBuffer(Bs, 0, ds.buffer, ds.byteOffset, ds.byteLength)
-       } catch (Gs) {
- ... (98 more removed lines; see GitHub link above)
+         return iF
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L618-L719` → after: `L262-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L262-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/658.js#L262-L269) · [Before (L618-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/658.js#L618-L719)

```diff
-     }
- 
-     function Ws(ss, ds, xs) {
-       ss.clr ??= !0;
-       const Bs = ss.rt._descriptor,
-         Gs = ss.depth?._descriptor,
-         rs = {
-           _colorFormat: Bs.format,
-           _depthStencilFormat: Gs?.dFormat ?? Bs.dFormat,
-           _depthCompare: Bs.depthCompare ?? Gs?.depthCompare,
-           _sampleCount: Bs.samples
-         },
-         qs = {
-           loadOp: "clear",
-           storeOp: "store"
-         },
- ... (86 more removed lines; see GitHub link above)
+       static _GetHalfFloatAsUIntRGBAArrayBuffer(FF, cF, IF, sF, AF, iF) {
+         const bF = new Uint8Array(sF),
+           oF = new Uint16Array(AF, IF);
+         let rF = 0;
+         for (let GF = 0; GF < cF; GF++)
+           for (let cF = 0; cF < FF; cF++) {
+             const IF = 4 * (cF + GF * FF);
+             bF[rF] = 255 * (0, KF.Clamp)((0, uF.d)(oF[IF])), bF[rF + 1] = 255 * (0, KF.Clamp)((0, uF.d)(oF[IF + 1])), bF[rF + 2] = 255 * (0, KF.Clamp)((0, uF.d)(oF[IF + 2])), YF.StoreLODInAlphaChannel ? bF[rF + 3] = iF : bF[rF + 3] = 255 * (0, KF.Clamp)((0, uF.d)(oF[IF + 3])), rF … [truncated]
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L721-L806` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/658.js#L271) · [Before (L721-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/658.js#L721-L806)

```diff
-         };
-       return Ns
-     }
- 
-     function cs(ss, ds) {
-       return ds._sortDistance - ss._sortDistance || ss.renderable.order - ds.renderable.order
-     }
- 
-     function Hs(ss, ds) {
-       return ss.renderable.order - ds.renderable.order
-     }
- 
-     function vs(ss) {
-       let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss._renderables,
-         xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-         Bs = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
- ... (70 more removed lines; see GitHub link above)
+         return bF
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L808-L826` → after: `L273-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L273-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/658.js#L273-L280) · [Before (L808-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/658.js#L808-L826)

```diff
-       let qs = Xs.length;
-       return ds.executeBundles(rs), ds.setBindGroup(0, Es), qs += Zs(ds, ss._directBindings, xs), qs += Zs(ds, ss._transparentBindings, xs), qs
-     }
- 
-     function Ts(ss, ds) {
-       let xs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-       const fs = es(ds, ss.Dw)._buffer;
-       if (fs === ss._lightsUBO) return;
-       const Bs = ds._device.createBindGroup({
-         layout: Vs(ds),
-         entries: [{
-           binding: 0,
-           resource: {
-             buffer: ss._sceneUBO
-           }
-         }, {
- ... (3 more removed lines; see GitHub link above)
+       static _GetRGBAArrayBuffer(FF, cF, IF, KF, sF, AF, uF, iF, bF) {
+         const oF = new Uint8Array(KF),
+           rF = new Uint8Array(sF, IF);
+         let GF = 0;
+         for (let kF = 0; kF < cF; kF++)
+           for (let cF = 0; cF < FF; cF++) {
+             const IF = 4 * (cF + kF * FF);
+             oF[GF] = rF[IF + AF], oF[GF + 1] = rF[IF + uF], oF[GF + 2] = rF[IF + iF], oF[GF + 3] = rF[IF + bF], GF += 4
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L828-L842` → after: `L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/658.js#L282) · [Before (L828-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/658.js#L828-L842)

```diff
-         }]
-       });
-       ss._lightsUBO = fs, ss._sceneBG = Bs, xs && (ss._ob = [])
-     }
- 
-     function ys(ss, ds) {
-       for (const xs of ss) xs.update?.(ds)
-     }
- 
-     function Zs(ss, ds, xs) {
-       let fs = null,
-         Bs = 0;
-       for (const Gs of ds) {
-         const ds = Gs.renderable.mesh;
-         ds && !1 === ds.visible || (Gs.pipeline !== fs && (ss.setPipeline(Gs.pipeline), fs = Gs.pipeline), Bs += Gs.draw(ss, xs))
+         return oF
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L844-L881` → after: `L284-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L284-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/658.js#L284-L285) · [Before (L844-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/658.js#L844-L881)

```diff
-       return Bs
-     }
- 
-     function Cs(ss) {
-       const ds = ss._materialSwapQueue;
-       if (!ds[0] || ss._runtimeBuilds?.w) return;
-       let fs, Bs, Gs;
-       const Ys = ss._renderables;
-       for (const xs of ds) {
-         const ds = xs.material;
-         if (!ds) continue;
-         const Xs = xs._runtimeThinBuild;
-         if (Xs) {
-           Bs = Xs(ss, xs, Bs);
-           continue
-         }
- ... (22 more removed lines; see GitHub link above)
+       static _ExtractLongWordOrder(FF) {
+         return 0 === FF || 255 === FF || -16777216 === FF ? 0 : 1 + YF._ExtractLongWordOrder(FF >> 8)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L883-L948` → after: `L287-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L287-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/658.js#L287-L294) · [Before (L883-L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/658.js#L883-L948)

```diff
-       if (fs && (Ys.sort(((ss, ds) => ss.order - ds.order)), ss._renderableVersion++, ss._materialEpoch++), ds.length = 0, !Gs) return Bs;
-       const Xs = Gs;
-       return xs.e(716).then((() => xs(67296))).then((ds => {
-         let {
-           C: xs
-         } = ds;
-         return xs(ss, Xs, Bs)
-       }), (ds => {
-         const xs = ss._runtimeBuilds;
-         xs ? xs._x(ds) : console.error(ds)
-       }))
-     }
-     var As = null;
- 
-     function zs(ss, ds) {
-       const xs = ss.engine,
- ... (50 more removed lines; see GitHub link above)
+       static _GetRGBArrayBuffer(FF, cF, IF, KF, sF, AF, uF, iF) {
+         const bF = new Uint8Array(KF),
+           oF = new Uint8Array(sF, IF);
+         let rF = 0;
+         for (let GF = 0; GF < cF; GF++)
+           for (let cF = 0; cF < FF; cF++) {
+             const IF = 3 * (cF + GF * FF);
+             bF[rF] = oF[IF + AF], bF[rF + 1] = oF[IF + uF], bF[rF + 2] = oF[IF + iF], rF += 3
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L950-L998` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/658.js#L296) · [Before (L950-L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/658.js#L950-L998)

```diff
-         },
-         Ys = function() {
-           const ss = {
-             _tasks: [],
-             _currentProcessedTask: null,
-             build() {
-               for (let ds = 0; ds < ss._tasks.length; ds++) Gs(ss, ss._tasks[ds]);
-               for (const ds of ss._tasks)
-                 for (const ss of ds._passes) ss._initialize()
-             },
-             execute() {
-               let ds = 0;
-               for (const xs of ss._tasks)
-                 if (!1 !== xs.executionEnabled)
-                   if (xs.execute) ds += xs.execute();
-                   else
- ... (33 more removed lines; see GitHub link above)
+         return bF
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L1000-L1006` → after: `L298-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L298-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/658.js#L298-L307) · [Before (L1000-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/658.js#L1000-L1006)

```diff
-       return Bs._disposables.push((() => Ys.dispose())), Bs
-     }
-     async function as(ss) {
-       const ds = ss;
-       for (ds._built || (ds._materialSwapQueue.length = 0); ds._deferredBuilders.length;) {
-         const ss = ds._deferredBuilders.splice(0);
-         await Promise.all(ss.map((ss => ss())))
+       static _GetLuminanceArrayBuffer(FF, cF, IF, KF, sF) {
+         const AF = new Uint8Array(KF),
+           uF = new Uint8Array(sF, IF);
+         let iF = 0;
+         for (let bF = 0; bF < cF; bF++)
+           for (let cF = 0; cF < FF; cF++) {
+             const IF = cF + bF * FF;
+             AF[iF] = uF[IF], iF++
+           }
+         return AF
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L1008-L1169` → after: `L309-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L309-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/658.js#L309-L354) · [Before (L1008-L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/658.js#L1008-L1169)

```diff
-       await Cs(ds), As?.get(ds)?.() || (ds._runtimeBuilds?._e(), ds._renderableVersion++, ds._built = !0), await (ds._rebuildHook?.(ds))
-     }
-     var ls = null;
-     async function os(ss) {
-       const ds = ss,
-         fs = ds.surface;
-       (0, Bs.j)(fs, ds) || (await as(ss), ds._renderables.sort(ms), await Promise.all(ds._frameGraph._tasks.map((ss => ss._preload?.()))), ls && await ls(ds), ds._frameGraph.build(), fs._renderingContexts[0] && (await xs.e(714).then((() => xs(67289)))).configureSwapchainOverlaySc … [truncated]
-     }
-     var ms = (ss, ds) => ss.order - ds.order
-   },
-   56611: (ss, ds, xs) => {
-     xs.d(ds, {
-       e: () => Es,
-       f: () => qs
-     });
-     var fs = xs(56575),
- ... (146 more removed lines; see GitHub link above)
+       static UploadDDSLevels(FF, cF, IF, KF, uF, bF) {
+         let oF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
+           zF = arguments.length > 7 ? arguments[7] : void 0,
+           BF = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
+           JF = null;
+         KF.sphericalPolynomial && (JF = []);
+         const SF = !!FF.getCaps().s3tc;
+         cF.generateMipMaps = uF;
+         const VF = new Int32Array(IF.buffer, IF.byteOffset, 31);
+         let tF, RF, pF, fF, MF, eF, DF, LF = 0,
+           CF = 0,
+           xF = 1;
+         if (542327876 !== VF[0]) return void sF.e.Error("Invalid magic number in DDS header");
+         if (!KF.isFourCC && !KF.isRGB && !KF.isLuminance) return void sF.e.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
+         if (KF.isCompressed && !SF) return void sF.e.Error("Compressed textures are not supported on this platform.");
+         let aF = VF[22];
+ ... (30 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L1171-L1223` → after: `L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/658.js#L356) · [Before (L1171-L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/658.js#L1171-L1223)

```diff
-             const [Xs, rs] = await Promise.all([Os.popErrorScope(), Os.popErrorScope()]);
-             if (xs) throw xs;
-             const Es = rs ?? Xs;
-             if (Es) throw new Error(`createTexture2DFromExternalImage: GPU upload failed: ${Es.message}`, {
-               cause: Es
-             });
-             const qs = is.texture;
-             return qs && Gs || (0, fs.b)(677), {
-               texture: qs,
-               view: qs.createView(),
-               sampler: Gs,
-               width: Ns,
-               height: Ks
-             }
-           }, bs = await (ss._dlr?.x(Vs, Ns, Ks, ps, us, es, Rs, Ls, Ss)) ?? await Ss(Vs);
-         return (0, Gs.e)(bs), bs
- ... (37 more removed lines; see GitHub link above)
+             if (FF) break
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L1225-L1262` → after: `L358-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L358-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/658.js#L358-L409) · [Before (L1225-L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/658.js#L1225-L1262)

```diff
-         }, {
-           binding: 1,
-           visibility: fs.d.FRAGMENT,
-           sampler: {}
-         }]
-       })
-     }
- 
-     function ws(ss, ds, xs) {
-       const fs = ss._device,
-         Bs = fs.createCommandEncoder();
-       Ls(ss, ds, Bs, xs), fs.queue.submit([Bs.finish()])
-     }
- 
-     function Ls(ss, ds, xs, fs) {
-       if (ds.mipLevelCount <= 1) return;
- ... (22 more removed lines; see GitHub link above)
+           default:
+             return void sF.e.Error(["Unsupported FourCC code:", (PF = tF, String.fromCharCode(255 & PF, PF >> 8 & 255, PF >> 16 & 255, PF >> 24 & 255))])
+         }
+         var PF;
+         const TF = YF._ExtractLongWordOrder(VF[23]),
+           dF = YF._ExtractLongWordOrder(VF[24]),
+           XF = YF._ExtractLongWordOrder(VF[25]),
+           yF = YF._ExtractLongWordOrder(VF[26]);
+         qF && (CF = FF._getRGBABufferInternalSizedFormat(KF.textureType)), eF = 1, VF[2] & iF && !1 !== uF && (eF = Math.max(1, VF[7]));
+         const lF = zF || 0,
+           HF = FF.getCaps();
+         for (let sF = lF; sF < bF; sF++) {
+           for (RF = VF[4], pF = VF[3], DF = 0; DF < eF; ++DF) {
+             if (-1 === oF || oF === DF) {
+               const AF = -1 === oF ? DF : 0;
+               if (!KF.isCompressed && KF.isFourCC) {
+ ... (36 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L1264-L1305` → after: `L411-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L411-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/658.js#L411-L426) · [Before (L1264-L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/658.js#L1264-L1305)

```diff
-           }), Xs.set(ds, fs)), fs
-         }(ss, ds.format),
-         Ys = null != fs ? {
-           dimension: "2d",
-           baseArrayLayer: fs,
-           arrayLayerCount: 1
-         } : {};
-       for (let Xs = 1; Xs < ds.mipLevelCount; Xs++) {
-         const ss = ds.createView({
-             baseMipLevel: Xs - 1,
-             mipLevelCount: 1,
-             ...Ys
-           }),
-           fs = ds.createView({
-             baseMipLevel: Xs,
-             mipLevelCount: 1,
- ... (26 more removed lines; see GitHub link above)
+             fF += aF ? RF * pF * (aF / 8) : LF, RF *= .5, pF *= .5, RF = Math.max(1, RF), pF = Math.max(1, pF)
+           }
+           if (void 0 !== zF) break
+         }
+         JF && JF.length > 0 ? KF.sphericalPolynomial = AF.c.ConvertCubeMapToSphericalPolynomial({
+           size: VF[4],
+           right: JF[0],
+           left: JF[1],
+           up: JF[2],
+           down: JF[3],
+           front: JF[4],
+           back: JF[5],
+           format: 5,
+           type: 1,
+           gammaSpace: !1
+         }) : KF.sphericalPolynomial = void 0
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L1308-L1379` → after: `L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/658.js#L429) · [Before (L1308-L1379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/658.js#L1308-L1379)

```diff
-   },
-   56596: (ss, ds, xs) => {
-     function fs(ss, ds) {
-       return Math.floor(Math.log2(Math.max(ss, ds))) + 1
-     }
-     xs.d(ds, {
-       d: () => fs
-     })
-   },
-   56566: (ss, ds, xs) => {
-     xs.d(ds, {
-       c: () => Es,
-       d: () => qs
-     });
-     var fs = xs(56575),
-       Bs = xs(56581),
- ... (56 more removed lines; see GitHub link above)
+     YF.StoreLODInAlphaChannel = !1
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/659.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/preprod.bloxd.io/chunks/js/659.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842)

#### 1. `bundles/preprod.bloxd.io/chunks/js/659.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/659.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/659.js#L2)

```diff
- export const ids = [659];
+ export const ids = [658, 659];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/659.js` (Changed code · before: `L4` → after: `L4-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842) · [After (L4-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/659.js#L4-L43) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/659.js#L4)

```diff
-   56681: (ss, ds, xs) => {
+   56608: (FF, cF, IF) => {
+     IF.r(cF), IF.d(cF, {
+       _DDSTextureLoader: () => AF
+     });
+     var KF = IF(43446),
+       sF = IF(56590);
+     class AF {
+       constructor() {
+         this.supportCascades = !0
+       }
+       loadCubeData(FF, cF, IF, AF) {
+         const uF = cF.gY();
+         let iF, bF = !1,
+           oF = 1e3;
+         if (Array.isArray(FF))
+           for (let KF = 0; KF < FF.length; KF++) {
+ ... (24 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/659.js` (Changed code · before: `L6` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/659.js#L45) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/659.js#L6)

```diff
-       e: () => Es
+       c: () => oF
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/659.js` (Changed code · before: `L8-L12` → after: `L47-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842) · [After (L47-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/659.js#L47-L51) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/659.js#L8-L12)

```diff
-     var fs = xs(40273),
-       Bs = xs(40301),
-       Gs = xs(43709),
-       Ys = xs(40277),
-       Xs = xs(40390);
+     var KF = IF(40071),
+       sF = IF(40104),
+       AF = IF(43446),
+       uF = IF(40076),
+       iF = IF(40184);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/659.js` (Changed code · before: `L24` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/659.js#L63) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/659.js#L24)

```diff
-         ss.x_()?.IK().flushFramebuffer();
+         FF.vN()?.gY().flushFramebuffer();
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/659.js` (Changed code · before: `L67` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842) · [After (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/659.js#L106) · [Before (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/659.js#L67)

```diff
-         const Bs = ss instanceof Float32Array ? ss : Float32Array.from(ss),
+         const sF = FF instanceof Float32Array ? FF : Float32Array.from(FF),
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/659.js` (Changed code · before: `L106` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/659.js#L145) · [Before (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/659.js#L106)

```diff
-         const fs = new Gs.b;
+         const KF = new AF.c;
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/659.js` (Changed code · before: `L126` → after: `L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842) · [After (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/659.js#L165) · [Before (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/659.js#L126)

```diff
-               isNaN(is) && (is = 0), isNaN(Os) && (Os = 0), isNaN(ps) && (ps = 0), 0 === ss.type && (is /= 255, Os /= 255, ps /= 255), ss.gammaSpace && (is = Math.pow((0, Bs.Clamp)(is), Ys.e), Os = Math.pow((0, Bs.Clamp)(Os), Ys.e), ps = Math.pow((0, Bs.Clamp)(ps), Ys.e));
+               isNaN(JF) && (JF = 0), isNaN(SF) && (SF = 0), isNaN(VF) && (VF = 0), 0 === FF.type && (JF /= 255, SF /= 255, VF /= 255), FF.gammaSpace && (JF = Math.pow((0, sF.Clamp)(JF), uF.j), SF = Math.pow((0, sF.Clamp)(SF), uF.j), VF = Math.pow((0, sF.Clamp)(VF), uF.j));
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/659.js` (Changed code · before: `L135` → after: `L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842) · [After (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/659.js#L174) · [Before (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/659.js#L135)

```diff
-               const gs = new Xs.c(is, Os, ps);
+               const RF = new iF.d(JF, SF, VF);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/659.js` (Changed code · before: `L142` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842) · [After (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/659.js#L181) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/659.js#L142)

```diff
-         return fs.scaleInPlace(ws), fs.convertIncidentRadianceToIrradiance(), fs.convertIrradianceToLambertianRadiance(), Gs.d.FromHarmonics(fs)
+         return KF.scaleInPlace(QF), KF.convertIncidentRadianceToIrradiance(), KF.convertIrradianceToLambertianRadiance(), AF.f.FromHarmonics(KF)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/659.js` (Changed code · before: `L147` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842) · [After (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/659.js#L186) · [Before (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/659.js#L147)

```diff
-   56674: (ss, ds, xs) => {
+   56590: (FF, cF, IF) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/659.js` (Changed code · before: `L151-L154` → after: `L190-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842) · [After (L190-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/659.js#L190-L193) · [Before (L151-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/659.js#L151-L154)

```diff
-     var fs = xs(40301),
-       Bs = xs(42004),
-       Gs = xs(56681),
-       Ys = xs(43787);
+     var KF = IF(40104),
+       sF = IF(41720),
+       AF = IF(56596),
+       uF = IF(43529);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/659.js` (Changed code · before: `L181` → after: `L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842) · [After (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/659.js#L220) · [Before (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/659.js#L181)

```diff
-           case ws:
+           case QF:
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/659.js` (Changed code · before: `L211` → after: `L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842) · [After (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/659.js#L250) · [Before (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/659.js#L211)

```diff
-             Xs[Es] = (0, Ys.e)(rs[xs]), Xs[Es + 1] = (0, Ys.e)(rs[xs + 1]), Xs[Es + 2] = (0, Ys.e)(rs[xs + 2]), Ls.StoreLODInAlphaChannel ? Xs[Es + 3] = Gs : Xs[Es + 3] = (0, Ys.e)(rs[xs + 3]), Es += 4
+             iF[oF] = (0, uF.d)(bF[IF]), iF[oF + 1] = (0, uF.d)(bF[IF + 1]), iF[oF + 2] = (0, uF.d)(bF[IF + 2]), YF.StoreLODInAlphaChannel ? iF[oF + 3] = AF : iF[oF + 3] = (0, uF.d)(bF[IF + 3]), oF += 4
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/659.js` (Changed code · before: `L223` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842) · [After (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/659.js#L262) · [Before (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/659.js#L223)

```diff
-               Xs[Es] = rs[fs], Xs[Es + 1] = rs[fs + 1], Xs[Es + 2] = rs[fs + 2], Xs[Es + 3] = (0, Ys.k)(Gs), Es += 4
+               iF[oF] = bF[KF], iF[oF + 1] = bF[KF + 1], iF[oF + 2] = bF[KF + 2], iF[oF + 3] = (0, uF.j)(AF), oF += 4
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/659.js` (Changed code · before: `L248` → after: `L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842) · [After (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/659.js#L287) · [Before (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/659.js#L248)

```diff
-           for (let ds = 0; ds < ss; ds++) Xs[Es] = (0, Ys.k)(rs[Es]), Xs[Es + 1] = (0, Ys.k)(rs[Es + 1]), Xs[Es + 2] = (0, Ys.k)(rs[Es + 2]), Ls.StoreLODInAlphaChannel ? Xs[Es + 3] = (0, Ys.k)(Gs) : Xs[Es + 3] = (0, Ys.k)(rs[Es + 3]), Es += 4;
+           for (let cF = 0; cF < FF; cF++) iF[oF] = (0, uF.j)(bF[oF]), iF[oF + 1] = (0, uF.j)(bF[oF + 1]), iF[oF + 2] = (0, uF.j)(bF[oF + 2]), YF.StoreLODInAlphaChannel ? iF[oF + 3] = (0, uF.j)(AF) : iF[oF + 3] = (0, uF.j)(bF[oF + 3]), oF += 4;
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/659.js` (Changed code · before: `L258` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842) · [After (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/659.js#L297) · [Before (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/659.js#L258)

```diff
-             Xs[Es] = 255 * (0, fs.Clamp)(rs[xs]), Xs[Es + 1] = 255 * (0, fs.Clamp)(rs[xs + 1]), Xs[Es + 2] = 255 * (0, fs.Clamp)(rs[xs + 2]), Ls.StoreLODInAlphaChannel ? Xs[Es + 3] = Ys : Xs[Es + 3] = 255 * (0, fs.Clamp)(rs[xs + 3]), Es += 4
+             iF[oF] = 255 * (0, KF.Clamp)(bF[IF]), iF[oF + 1] = 255 * (0, KF.Clamp)(bF[IF + 1]), iF[oF + 2] = 255 * (0, KF.Clamp)(bF[IF + 2]), YF.StoreLODInAlphaChannel ? iF[oF + 3] = uF : iF[oF + 3] = 255 * (0, KF.Clamp)(bF[IF + 3]), oF += 4
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/659.js` (Changed code · before: `L269` → after: `L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842) · [After (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/659.js#L308) · [Before (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/659.js#L269)

```diff
-             rs[qs] = 255 * (0, fs.Clamp)((0, Ys.e)(Es[xs])), rs[qs + 1] = 255 * (0, fs.Clamp)((0, Ys.e)(Es[xs + 1])), rs[qs + 2] = 255 * (0, fs.Clamp)((0, Ys.e)(Es[xs + 2])), Ls.StoreLODInAlphaChannel ? rs[qs + 3] = Xs : rs[qs + 3] = 255 * (0, fs.Clamp)((0, Ys.e)(Es[xs + 3])), qs … [truncated]
+             bF[rF] = 255 * (0, KF.Clamp)((0, uF.d)(oF[IF])), bF[rF + 1] = 255 * (0, KF.Clamp)((0, uF.d)(oF[IF + 1])), bF[rF + 2] = 255 * (0, KF.Clamp)((0, uF.d)(oF[IF + 2])), YF.StoreLODInAlphaChannel ? bF[rF + 3] = iF : bF[rF + 3] = 255 * (0, KF.Clamp)((0, uF.d)(oF[IF + 3])), rF … [truncated]
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/659.js` (Changed code · before: `L321-L323` → after: `L360-L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842) · [After (L360-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/659.js#L360-L362) · [Before (L321-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/659.js#L321-L323)

```diff
-         if (542327876 !== ps[0]) return void Bs.d.Error("Invalid magic number in DDS header");
-         if (!fs.isFourCC && !fs.isRGB && !fs.isLuminance) return void Bs.d.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
-         if (fs.isCompressed && !Os) return void Bs.d.Error("Compressed textures are not supported on this platform.");
+         if (542327876 !== VF[0]) return void sF.e.Error("Invalid magic number in DDS header");
+         if (!KF.isFourCC && !KF.isRGB && !KF.isLuminance) return void sF.e.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
+         if (KF.isCompressed && !SF) return void sF.e.Error("Compressed textures are not supported on this platform.");
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/659.js` (Changed code · before: `L328` → after: `L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842) · [After (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/659.js#L367) · [Before (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/659.js#L328)

```diff
-           case qs:
+           case rF:
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/659.js` (Changed code · before: `L331` → after: `L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842R370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842) · [After (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/659.js#L370) · [Before (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/659.js#L331)

```diff
-           case Ns:
+           case GF:
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/659.js` (Changed code · before: `L334` → after: `L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842R373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842) · [After (L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/659.js#L373) · [Before (L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/659.js#L334)

```diff
-           case Ks:
+           case kF:
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/659.js` (Changed code · before: `L343` → after: `L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842R382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842) · [After (L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/659.js#L382) · [Before (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/659.js#L343)

```diff
-           case ws: {
+           case QF: {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/659.js` (Changed code · before: `L359` → after: `L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842) · [After (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/659.js#L398) · [Before (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/659.js#L359)

```diff
-             return void Bs.d.Error(["Unsupported FourCC code:", (ys = us, String.fromCharCode(255 & ys, ys >> 8 & 255, ys >> 16 & 255, ys >> 24 & 255))])
+             return void sF.e.Error(["Unsupported FourCC code:", (PF = tF, String.fromCharCode(255 & PF, PF >> 8 & 255, PF >> 16 & 255, PF >> 24 & 255))])
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/659.js` (Changed code · before: `L367` → after: `L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842) · [After (L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/659.js#L406) · [Before (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/659.js#L367)

```diff
-         const as = Vs || 0,
+         const lF = zF || 0,
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/659.js` (Changed code · before: `L369` → after: `L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842R408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842) · [After (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/659.js#L408) · [Before (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/659.js#L369)

```diff
-         for (let Bs = as; Bs < rs; Bs++) {
+         for (let sF = lF; sF < bF; sF++) {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/659.js` (Changed code · before: `L372` → after: `L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842R411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842) · [After (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/659.js#L411) · [Before (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/659.js#L372)

```diff
-               const Gs = -1 === Es ? Ws : 0;
+               const AF = -1 === oF ? DF : 0;
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/659.js` (Changed code · before: `L415` → after: `L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842R454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842) · [After (L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/659.js#L454) · [Before (L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/659.js#L415)

```diff
-         is && is.length > 0 ? fs.sphericalPolynomial = Gs.e.ConvertCubeMapToSphericalPolynomial({
+         JF && JF.length > 0 ? KF.sphericalPolynomial = AF.c.ConvertCubeMapToSphericalPolynomial({
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/660.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/preprod.bloxd.io/chunks/js/660.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80)

#### 1. `bundles/preprod.bloxd.io/chunks/js/660.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/660.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/660.js#L2)

```diff
- export const ids = [659, 660];
+ export const ids = [660];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/660.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/660.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/660.js#L4)

```diff
-   56690: (ss, ds, xs) => {
+   56619: (FF, cF, IF) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/660.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/660.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/660.js#L6)

```diff
-       _DDSTextureLoader: () => Gs
+       _ENVTextureLoader: () => eF
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/660.js` (Changed code · before: `L8-L9` → after: `L8-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80) · [After (L8-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/660.js#L8-L222) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/660.js#L8-L9)

```diff
-     var fs = xs(43709),
-       Bs = xs(56674);
+     var KF = IF(43402),
+       sF = IF(40071),
+       AF = IF(40104),
+       uF = IF(43446),
+       iF = IF(43296),
+       bF = IF(43454),
+       oF = (IF(43549), IF(56626)),
+       rF = IF(41720),
+       GF = (IF(56635), IF(56655), IF(43527));
+     const kF = "image/png",
+       QF = [134, 22, 135, 150, 246, 214, 150, 54];
+ 
+     function YF(FF) {
+       const cF = new DataView(FF.buffer, FF.byteOffset, FF.byteLength);
+       let IF = 0;
+       for (let uF = 0; uF < QF.length; uF++)
+ ... (199 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/660.js` (Changed code · before: `L12` → after: `L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80R225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80) · [After (L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/660.js#L225) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/660.js#L12)

```diff
-         this.supportCascades = !0
+         this.supportCascades = !1
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/660.js` (Changed code · before: `L14-L24` → after: `L227-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80) · [After (L227-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/660.js#L227-L239) · [Before (L14-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/660.js#L14-L24)

```diff
-       loadCubeData(ss, ds, xs, Gs) {
-         const Ys = ds.IK();
-         let Xs, rs = !1,
-           Es = 1e3;
-         if (Array.isArray(ss))
-           for (let fs = 0; fs < ss.length; fs++) {
-             const xs = ss[fs];
-             Xs = Bs.DDSTools.GetDDSInfo(xs), ds.width = Xs.width, ds.height = Xs.height, rs = (Xs.isRGB || Xs.isLuminance || Xs.mipmapCount > 1) && ds.generateMipMaps, Ys._unpackFlipY(Xs.isCompressed), Bs.DDSTools.UploadDDSLevels(Ys, ds, xs, Xs, rs, 6, -1, fs), Xs.isFourCC || 1 ! … [truncated]
-           } else {
-             const Gs = ss;
-             Xs = Bs.DDSTools.GetDDSInfo(Gs), ds.width = Xs.width, ds.height = Xs.height, xs && (Xs.sphericalPolynomial = new fs.d), rs = (Xs.isRGB || Xs.isLuminance || Xs.mipmapCount > 1) && ds.generateMipMaps, Ys._unpackFlipY(Xs.isCompressed), Bs.DDSTools.UploadDDSLevels(Ys, ds, … [truncated]
+       loadCubeData(FF, cF, IF, KF, sF) {
+         if (Array.isArray(FF)) return;
+         const AF = YF(FF);
+         if (AF) {
+           cF.width = AF.width, cF.height = AF.width;
+           try {
+             (0, MF.b)(), fF(cF, AF), SF(cF, FF, AF).then((() => {
+               cF.isReady = !0, cF.onLoadedObservable.notifyObservers(cF), cF.onLoadedObservable.clear(), KF && KF()
+             }), (FF => {
+               sF?.("Can not upload environment levels", FF)
+             }))
+           } catch (uF) {
+             sF?.("Can not upload environment file", uF)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/660.js` (Changed code · before: `L26-L32` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80) · [After (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/660.js#L241) · [Before (L26-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/660.js#L26-L32)

```diff
-         Ys._setCubeMapTextureParams(ds, rs, Es), ds.isReady = !0, ds.onLoadedObservable.notifyObservers(ds), ds.onLoadedObservable.clear(), Gs && Gs({
-           isDDS: !0,
-           width: ds.width,
-           info: Xs,
-           data: ss,
-           texture: ds
-         })
+         } else sF && sF("Can not parse the environment file", null)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/660.js` (Changed code · before: `L34-L39` → after: `L243-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80) · [After (L243-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/660.js#L243-L244) · [Before (L34-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/660.js#L34-L39)

```diff
-       loadData(ss, ds, xs) {
-         const fs = Bs.DDSTools.GetDDSInfo(ss),
-           Gs = (fs.isRGB || fs.isLuminance || fs.mipmapCount > 1) && ds.generateMipMaps && Math.max(fs.width, fs.height) >> fs.mipmapCount - 1 === 1;
-         xs(fs.width, fs.height, Gs, fs.isFourCC, (() => {
-           Bs.DDSTools.UploadDDSLevels(ds.IK(), ds, ss, fs, Gs, 1)
-         }))
+       loadData() {
+         throw ".env not supported in 2d."
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/660.js` (Changed code · before: `L43` → after: `L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80) · [After (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/660.js#L248) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/660.js#L43)

```diff
-   56681: (ss, ds, xs) => {
+   56663: (FF, cF, IF) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/660.js` (Changed code · before: `L45` → after: `L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80) · [After (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/660.js#L250) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/660.js#L45)

```diff
-       e: () => Es
+       b: () => uF
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/660.js` (Changed code · before: `L47-L51` → after: `L252-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80) · [After (L252-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/660.js#L252-L285) · [Before (L47-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/660.js#L47-L51)

```diff
-     var fs = xs(40273),
-       Bs = xs(40301),
-       Gs = xs(43709),
-       Ys = xs(40277),
-       Xs = xs(40390);
+     var KF = IF(56596),
+       sF = IF(43454);
+     let AF = !1;
+ 
+     function uF() {
+       AF || (AF = !0, sF.e.prototype._sphericalPolynomialTargetSize = 0, sF.e.prototype.forceSphericalPolynomialsRecompute = function() {
+         this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
+       }, Object.defineProperty(sF.e.prototype, "sphericalPolynomial", {
+         get: function() {
+           if (this._texture) {
+             if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
+             if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = KF.c.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialCo … [truncated]
+               this._texture._sphericalPolynomial = FF, this._texture._sphericalPolynomialComputed = !0
+             }))), null
+           }
+           return null
+ ... (18 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/660.js` (Changed code · before: `L63` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80) · [After (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/660.js#L297) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/660.js#L63)

```diff
-         ss.x_()?.IK().flushFramebuffer();
+         FF.vN()?.gY().flushFramebuffer();
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/660.js` (Changed code · before: `L106` → after: `L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80) · [After (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/660.js#L340) · [Before (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/660.js#L106)

```diff
-         const Bs = ss instanceof Float32Array ? ss : Float32Array.from(ss),
+         const sF = FF instanceof Float32Array ? FF : Float32Array.from(FF),
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/660.js` (Changed code · before: `L145` → after: `L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80) · [After (L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/660.js#L379) · [Before (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/660.js#L145)

```diff
-         const fs = new Gs.b;
+         const KF = new AF.c;
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/660.js` (Changed code · before: `L165` → after: `L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80) · [After (L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/660.js#L399) · [Before (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/660.js#L165)

```diff
-               isNaN(is) && (is = 0), isNaN(Os) && (Os = 0), isNaN(ps) && (ps = 0), 0 === ss.type && (is /= 255, Os /= 255, ps /= 255), ss.gammaSpace && (is = Math.pow((0, Bs.Clamp)(is), Ys.e), Os = Math.pow((0, Bs.Clamp)(Os), Ys.e), ps = Math.pow((0, Bs.Clamp)(ps), Ys.e));
+               isNaN(JF) && (JF = 0), isNaN(SF) && (SF = 0), isNaN(VF) && (VF = 0), 0 === FF.type && (JF /= 255, SF /= 255, VF /= 255), FF.gammaSpace && (JF = Math.pow((0, sF.Clamp)(JF), uF.j), SF = Math.pow((0, sF.Clamp)(SF), uF.j), VF = Math.pow((0, sF.Clamp)(VF), uF.j));
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/660.js` (Changed code · before: `L174` → after: `L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80R408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80) · [After (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/660.js#L408) · [Before (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/660.js#L174)

```diff
-               const gs = new Xs.c(is, Os, ps);
+               const RF = new iF.d(JF, SF, VF);
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/660.js` (Changed code · before: `L181` → after: `L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80R415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80) · [After (L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/660.js#L415) · [Before (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/660.js#L181)

```diff
-         return fs.scaleInPlace(ws), fs.convertIncidentRadianceToIrradiance(), fs.convertIrradianceToLambertianRadiance(), Gs.d.FromHarmonics(fs)
+         return KF.scaleInPlace(QF), KF.convertIncidentRadianceToIrradiance(), KF.convertIrradianceToLambertianRadiance(), AF.f.FromHarmonics(KF)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/660.js` (Changed code · before: `L186` → after: `L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80R420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80) · [After (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/660.js#L420) · [Before (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/660.js#L186)

```diff
-   56674: (ss, ds, xs) => {
+   56635: (FF, cF, IF) => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/660.js` (Changed code · before: `L188` → after: `L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80R422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80) · [After (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/660.js#L422) · [Before (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/660.js#L188)

```diff
-       DDSTools: () => Ls
+       b: () => AF
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/660.js` (Changed code · before: `L190-L203` → after: `L424-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80R424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80) · [After (L424-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/660.js#L424-L425) · [Before (L190-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/660.js#L190-L203)

```diff
-     var fs = xs(40301),
-       Bs = xs(42004),
-       Gs = xs(56681),
-       Ys = xs(43787);
-     const Xs = 131072,
-       rs = 131072;
- 
-     function Es(ss) {
-       return ss.charCodeAt(0) + (ss.charCodeAt(1) << 8) + (ss.charCodeAt(2) << 16) + (ss.charCodeAt(3) << 24)
-     }
-     const qs = Es("DXT1"),
-       Ns = Es("DXT3"),
-       Ks = Es("DXT5"),
-       ws = Es("DX10");
+     var KF = IF(56626),
+       sF = IF(56637);
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/660.js` (Changed code · before: `L205-L364` → after: `L427-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80R427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80) · [After (L427-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/660.js#L427-L432) · [Before (L205-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/660.js#L205-L364)

```diff
-       static GetDDSInfo(ss) {
-         const ds = new Int32Array(ss.buffer, ss.byteOffset, 31),
-           xs = new Int32Array(ss.buffer, ss.byteOffset, 35);
-         let fs = 1;
-         ds[2] & Xs && (fs = Math.max(1, ds[7]));
-         const Bs = ds[21],
-           Gs = Bs === ws ? xs[32] : 0;
-         let Ys = 0;
-         switch (Bs) {
-           case 113:
-             Ys = 2;
-             break;
-           case 116:
-             Ys = 1;
-             break;
-           case ws:
- ... (144 more removed lines; see GitHub link above)
+       static ExpandRGBDTexture(FF) {
+         const cF = FF._texture;
+         if (!cF || !FF.isRGBD) return;
+         const sF = cF.gY(),
+           AF = sF.getCaps(),
+           uF = cF.isReady;
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/660.js` (Changed code · before: `L366-L465` → after: `L434-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80) · [After (L434-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/660.js#L434-L461) · [Before (L366-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/660.js#L366-L465)

```diff
-         if (fs.isFourCC) switch (us = ps[21], us) {
-           case qs:
-             vs = 8, Hs = 33777;
-             break;
-           case Ns:
-             vs = 16, Hs = 33778;
-             break;
-           case Ks:
-             vs = 16, Hs = 33779;
-             break;
-           case 113:
-             Ts = !0, Us = 64;
-             break;
-           case 116:
-             Ts = !0, Us = 128;
-             break;
- ... (84 more removed lines; see GitHub link above)
+         AF.textureHalfFloatRender && AF.textureHalfFloatLinearFiltering ? (iF = !0, cF.type = 2) : AF.textureFloatRender && AF.textureFloatLinearFiltering && (iF = !0, cF.type = 1), iF && (cF.isReady = !1, cF._isRGBD = !1, cF.invertY = !1);
+         const bF = async () => {
+           const AF = sF.isWebGPU,
+             uF = AF ? 1 : 0;
+           cF.isReady = !1, AF ? await IF.e(694).then((() => IF(67180))) : await IF.e(676).then((() => IF(67186)));
+           const iF = new KF.c("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, sF, !1, void 0, cF.type, void 0, null, !1, void 0, uF);
+           iF.externalTextureSamplerBinding = !0;
+           const bF = sF.createRenderTargetTexture(cF.width, {
+             generateDepthBuffer: !1,
+             generateMipMaps: !1,
+             generateStencilBuffer: !1,
+             samplingMode: cF.samplingMode,
+             type: cF.type,
+             format: 5
+           });
+           iF.onEffectCreatedObservable.addOnce((IF => {
+ ... (12 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/661.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/preprod.bloxd.io/chunks/js/661.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7ad)

#### 1. `bundles/preprod.bloxd.io/chunks/js/661.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7adR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7ad) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/661.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/661.js#L4)

```diff
-   56695: (ss, ds, xs) => {
+   56601: (FF, cF, IF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/661.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7adR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7ad) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/661.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/661.js#L6)

```diff
-       _ENVTextureLoader: () => bs
+       _IESTextureLoader: () => iF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/661.js` (Changed code · before: `L8-L18` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7adR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7ad) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/661.js#L8) · [Before (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/661.js#L8-L18)

```diff
-     var fs = xs(43652),
-       Bs = xs(40273),
-       Gs = xs(40301),
-       Ys = xs(43709),
-       Xs = xs(43560),
-       rs = xs(43715),
-       Es = (xs(43818), xs(56704)),
-       qs = xs(42004),
-       Ns = (xs(56710), xs(56724), xs(43784));
-     const Ks = "image/png",
-       ws = [134, 22, 135, 150, 246, 214, 150, 54];
+     var KF = IF(40104);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/661.js` (Changed code · before: `L21-L28` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7adR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7ad) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/661.js#L11) · [Before (L21-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/661.js#L21-L28)

```diff
-       const ds = new DataView(ss.buffer, ss.byteOffset, ss.byteLength);
-       let xs = 0;
-       for (let Ys = 0; Ys < ws.length; Ys++)
-         if (ds.getUint8(xs++) !== ws[Ys]) return qs.d.Error("Not a babylon environment map"), null;
-       let fs, Bs = "";
-       for (; fs = ds.getUint8(xs++);) Bs += String.fromCharCode(fs);
-       let Gs = JSON.parse(Bs);
-       return Gs = Vs(Gs), Gs.binaryDataPosition = xs, Gs.specular && (Gs.specular.lodGenerationScale = Gs.specular.lodGenerationScale || .8), Gs
+       return FF.split(" ").filter((FF => "" !== FF)).map((FF => parseFloat(FF)))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/661.js` (Changed code · before: `L31-L36` → after: `L14-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7adR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7ad) · [After (L14-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/661.js#L14-L17) · [Before (L31-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/661.js#L31-L36)

```diff
-     function Vs(ss) {
-       if (ss.version > 2) throw new Error(`Unsupported babylon environment map version "${ss.version}". Latest supported version is "2".`);
-       return 2 === ss.version ? ss : ss = {
-         ...ss,
-         version: 2,
-         imageType: Ks
+     function AF(FF, cF, IF) {
+       for (; IF.length !== cF;) {
+         const cF = sF(FF.lines[FF.index++]);
+         IF.push(...cF)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/661.js` (Changed code · before: `L40-L52` → after: `L21-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7adR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7ad) · [After (L21-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/661.js#L21-L44) · [Before (L40-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/661.js#L40-L52)

```diff
-     function Fs(ss, ds) {
-       const xs = (ds = Vs(ds)).specular;
-       let fs = Math.log2(ds.width);
-       if (fs = Math.round(fs) + 1, xs.mipmaps.length !== 6 * fs) throw new Error(`Unsupported specular mipmaps number "${xs.mipmaps.length}"`);
-       const Bs = new Array(fs);
-       for (let Gs = 0; Gs < fs; Gs++) {
-         Bs[Gs] = new Array(6);
-         for (let fs = 0; fs < 6; fs++) {
-           const Ys = xs.mipmaps[6 * Gs + fs];
-           Bs[Gs][fs] = new Uint8Array(ss.buffer, ss.byteOffset + ds.binaryDataPosition + Ys.position, Ys.length)
-         }
-       }
-       return Bs
+     function uF(FF, cF, IF) {
+       let sF = 0,
+         AF = 0,
+         uF = 0,
+         iF = 0,
+         bF = 0,
+         oF = 0;
+       for (let KF = 0; KF < FF.numberOfHorizontalAngles - 1; KF++)
+         if (IF < FF.horizontalAngles[KF + 1] || KF === FF.numberOfHorizontalAngles - 2) {
+           AF = KF, uF = FF.horizontalAngles[KF], iF = FF.horizontalAngles[KF + 1];
+           break
+         } for (let KF = 0; KF < FF.numberOfVerticalAngles - 1; KF++)
+         if (cF < FF.verticalAngles[KF + 1] || KF === FF.numberOfVerticalAngles - 2) {
+           sF = KF, bF = FF.verticalAngles[KF], oF = FF.verticalAngles[KF + 1];
+           break
+         } const rF = iF - uF,
+ ... (8 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/661.js` (Changed code · before: `L227-L239` → after: `L50-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7adR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7ad) · [After (L50-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/661.js#L50-L88) · [Before (L227-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/661.js#L227-L239)

```diff
-       loadCubeData(ss, ds, xs, fs, Bs) {
-         if (Array.isArray(ss)) return;
-         const Gs = Ls(ss);
-         if (Gs) {
-           ds.width = Gs.width, ds.height = Gs.width;
-           try {
-             (0, Ss.d)(), Rs(ds, Gs), Os(ds, ss, Gs).then((() => {
-               ds.isReady = !0, ds.onLoadedObservable.notifyObservers(ds), ds.onLoadedObservable.clear(), fs && fs()
-             }), (ss => {
-               Bs?.("Can not upload environment levels", ss)
-             }))
-           } catch (Ys) {
-             Bs?.("Can not upload environment file", Ys)
+       loadCubeData() {
+         throw ".ies not supported in Cube."
+       }
+       loadData(FF, cF, IF) {
+         const KF = function(FF) {
+           const cF = {
+               lines: new TextDecoder("utf-8").decode(FF).split("\n"),
+               index: 0
+             },
+             IF = {
+               version: cF.lines[0],
+               candelaValues: [],
+               horizontalAngles: [],
+               verticalAngles: [],
+               numberOfHorizontalAngles: 0,
+               numberOfVerticalAngles: 0
+ ... (23 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/661.js` (Changed code · before: `L241-L265` → after: `L90-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7adR90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7ad) · [After (L90-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/661.js#L90-L93) · [Before (L241-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/661.js#L241-L265)

```diff
-         } else Bs && Bs("Can not parse the environment file", null)
-       }
-       loadData() {
-         throw ".env not supported in 2d."
-       }
-     }
-   },
-   56726: (ss, ds, xs) => {
-     xs.d(ds, {
-       d: () => Ys
-     });
-     var fs = xs(56681),
-       Bs = xs(43715);
-     let Gs = !1;
- 
-     function Ys() {
- ... (9 more removed lines; see GitHub link above)
+           return {
+             width: 180,
+             height: 1,
+             data: rF
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/661.js` (Changed code · before: `L267-L333` → after: `L95-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7adR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7ad) · [After (L95-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/661.js#L95-L98) · [Before (L267-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/661.js#L267-L333)

```diff
-           return null
-         },
-         set: function(ss) {
-           this._texture && (this._texture._sphericalPolynomial = ss)
-         },
-         enumerable: !0,
-         configurable: !0
-       }))
-     }
-   },
-   56681: (ss, ds, xs) => {
-     xs.d(ds, {
-       e: () => Es
-     });
-     var fs = xs(40273),
-       Bs = xs(40301),
- ... (51 more removed lines; see GitHub link above)
+         }(new Uint8Array(FF.buffer, FF.byteOffset, FF.byteLength));
+         IF(KF.width, KF.height, !!cF.useMipMaps, !1, (() => {
+           const FF = cF.gY();
+           cF.type = 1, cF.format = 6, cF._gammaSpace = !1, FF._uploadDataToTextureDirectly(cF, KF.data)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/662.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/preprod.bloxd.io/chunks/js/662.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-595fcbf566fba53824e13aec89f20cab380ae437b75a490cef5824113e217ba3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/662.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-595fcbf566fba53824e13aec89f20cab380ae437b75a490cef5824113e217ba3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-595fcbf566fba53824e13aec89f20cab380ae437b75a490cef5824113e217ba3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/662.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/662.js#L4)

```diff
-   56686: (ss, ds, xs) => {
+   56612: (FF, cF, IF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/662.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-595fcbf566fba53824e13aec89f20cab380ae437b75a490cef5824113e217ba3R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-595fcbf566fba53824e13aec89f20cab380ae437b75a490cef5824113e217ba3) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/662.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/662.js#L6)

```diff
-       _IESTextureLoader: () => Xs
+       _BasisTextureLoader: () => SF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/662.js` (Changed code · before: `L8` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-595fcbf566fba53824e13aec89f20cab380ae437b75a490cef5824113e217ba3R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-595fcbf566fba53824e13aec89f20cab380ae437b75a490cef5824113e217ba3) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/662.js#L8-L11) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/662.js#L8)

```diff
-     var fs = xs(40301);
+     var KF, sF = IF(43558),
+       AF = IF(41720),
+       uF = IF(43929),
+       iF = IF(43296);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/662.js` (Changed code · before: `L10-L12` → after: `L13-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-595fcbf566fba53824e13aec89f20cab380ae437b75a490cef5824113e217ba3R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-595fcbf566fba53824e13aec89f20cab380ae437b75a490cef5824113e217ba3) · [After (L13-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/662.js#L13-L23) · [Before (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/662.js#L10-L12)

```diff
-     function Bs(ss) {
-       return ss.split(" ").filter((ss => "" !== ss)).map((ss => parseFloat(ss)))
-     }
+     function bF() {
+       const FF = 0,
+         cF = 1,
+         IF = 2,
+         KF = 3,
+         sF = 6,
+         AF = 8,
+         uF = 9,
+         iF = 10,
+         bF = 14;
+       let oF = null;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/662.js` (Changed code · before: `L14-L45` → after: `L25-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-595fcbf566fba53824e13aec89f20cab380ae437b75a490cef5824113e217ba3R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-595fcbf566fba53824e13aec89f20cab380ae437b75a490cef5824113e217ba3) · [After (L25-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/662.js#L25-L238) · [Before (L14-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/662.js#L14-L45)

```diff
-     function Gs(ss, ds, xs) {
-       for (; xs.length !== ds;) {
-         const ds = Bs(ss.lines[ss.index++]);
-         xs.push(...ds)
-       }
-     }
- 
-     function Ys(ss, ds, xs) {
-       let Bs = 0,
-         Gs = 0,
-         Ys = 0,
-         Xs = 0,
-         rs = 0,
-         Es = 0;
-       for (let fs = 0; fs < ss.numberOfHorizontalAngles - 1; fs++)
-         if (xs < ss.horizontalAngles[fs + 1] || fs === ss.numberOfHorizontalAngles - 2) {
- ... (16 more removed lines; see GitHub link above)
+       function rF(FF, cF, IF, KF, sF) {
+         const AF = FF.getImageTranscodedSizeInBytes(cF, IF, KF);
+         let uF = new Uint8Array(AF);
+         if (!FF.transcodeImage(uF, cF, IF, KF, 1, 0)) return null;
+         if (sF) {
+           uF = function(FF, cF, IF, KF) {
+             const sF = new Uint16Array(4),
+               AF = new Uint16Array(IF * KF),
+               uF = IF / 4,
+               iF = KF / 4;
+             for (let bF = 0; bF < iF; bF++)
+               for (let KF = 0; KF < uF; KF++) {
+                 const iF = cF + 8 * (bF * uF + KF);
+                 sF[0] = FF[iF] | FF[iF + 1] << 8, sF[1] = FF[iF + 2] | FF[iF + 3] << 8, sF[2] = (2 * (31 & sF[0]) + 1 * (31 & sF[1])) / 3 | (2 * (2016 & sF[0]) + 1 * (2016 & sF[1])) / 3 & 2016 | (2 * (63488 & sF[0]) + 1 * (63488 & sF[1])) / 3 & 63488, sF[3] = (2 * (31 & sF[1]) +  … [truncated]
+                 for (let cF = 0; cF < 4; cF++) {
+                   const uF = FF[iF + 4 + cF];
+ ... (198 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/662.js` (Changed code · before: `L50-L51` → after: `L243-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-595fcbf566fba53824e13aec89f20cab380ae437b75a490cef5824113e217ba3R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-595fcbf566fba53824e13aec89f20cab380ae437b75a490cef5824113e217ba3) · [After (L243-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/662.js#L243-L261) · [Before (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/662.js#L50-L51)

```diff
-       loadCubeData() {
-         throw ".ies not supported in Cube."
+       loadCubeData(FF, cF, IF, KF, AF) {
+         if (Array.isArray(FF)) return;
+         const uF = cF.gY().getCaps(),
+           iF = {
+             supportedCompressionFormats: {
+               etc1: !!uF.etc1,
+               s3tc: !!uF.s3tc,
+               pvrtc: !!uF.pvrtc,
+               etc2: !!uF.etc2,
+               astc: !!uF.astc,
+               bc7: !!uF.bptc
+             }
+           };
+         YF(FF, iF).then((FF => {
+           const IF = FF.fileInfo.images[0].levels.length > 1 && cF.generateMipMaps;
+           BF(cF, FF), cF.gY()._setCubeMapTextureParams(cF, IF), cF.isReady = !0, cF.onLoadedObservable.notifyObservers(cF), cF.onLoadedObservable.clear(), KF && KF()
+ ... (3 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/662.js` (Changed code · before: `L54-L98` → after: `L264-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-595fcbf566fba53824e13aec89f20cab380ae437b75a490cef5824113e217ba3R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-595fcbf566fba53824e13aec89f20cab380ae437b75a490cef5824113e217ba3) · [After (L264-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/662.js#L264-L282) · [Before (L54-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/662.js#L54-L98)

```diff
-         const fs = function(ss) {
-           const ds = {
-               lines: new TextDecoder("utf-8").decode(ss).split("\n"),
-               index: 0
-             },
-             xs = {
-               version: ds.lines[0],
-               candelaValues: [],
-               horizontalAngles: [],
-               verticalAngles: [],
-               numberOfHorizontalAngles: 0,
-               numberOfVerticalAngles: 0
-             };
-           for (ds.index = 1; ds.lines.length > 0 && !ds.lines[ds.index].includes("TILT=");) ds.index++;
-           ds.lines[ds.index].includes("INCLUDE"), ds.index++;
-           const fs = Bs(ds.lines[ds.index++]);
- ... (29 more removed lines; see GitHub link above)
+         const KF = cF.gY().getCaps(),
+           AF = {
+             supportedCompressionFormats: {
+               etc1: !!KF.etc1,
+               s3tc: !!KF.s3tc,
+               pvrtc: !!KF.pvrtc,
+               etc2: !!KF.etc2,
+               astc: !!KF.astc,
+               bc7: !!KF.bptc
+             }
+           };
+         YF(FF, AF).then((FF => {
+           const KF = FF.fileInfo.images[0].levels[0],
+             sF = FF.fileInfo.images[0].levels.length > 1 && cF.generateMipMaps;
+           IF(KF.width, KF.height, sF, -1 !== FF.format, (() => {
+             BF(cF, FF)
+ ... (3 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/663.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/preprod.bloxd.io/chunks/js/663.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/663.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711a) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/663.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/663.js#L4-L6)

```diff
-   56692: (ss, ds, xs) => {
-     xs.r(ds), xs.d(ds, {
-       _BasisTextureLoader: () => Os
+   56646: (FF, cF, IF) => {
+     IF.d(cF, {
+       e: () => JF
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/663.js` (Changed code · before: `L8-L43` → after: `L8-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711a) · [After (L8-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/663.js#L8-L204) · [Before (L8-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/663.js#L8-L43)

```diff
-     var fs, Bs = xs(43823),
-       Gs = xs(42004),
-       Ys = xs(44225),
-       Xs = xs(43560);
- 
-     function rs() {
-       const ss = 0,
-         ds = 1,
-         xs = 2,
-         fs = 3,
-         Bs = 6,
-         Gs = 8,
-         Ys = 9,
-         Xs = 10,
-         rs = 14;
-       let Es = null;
- ... (20 more removed lines; see GitHub link above)
+     var KF = IF(40097),
+       sF = IF(40071),
+       AF = IF(43929),
+       uF = IF(43600),
+       iF = IF(43402),
+       bF = IF(41720),
+       oF = IF(43585),
+       rF = IF(43608),
+       GF = IF(40083),
+       kF = IF(43358),
+       QF = IF(43571),
+       YF = IF(43652);
+     class zF {
+       get renderList() {
+         return this._renderList
+       }
+ ... (181 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/663.js` (Changed code · before: `L45-L46` → after: `L206-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711aR206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711a) · [After (L206-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/663.js#L206-L227) · [Before (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/663.js#L45-L46)

```diff
-             return Gs
-           }(Ys, 0, ss.getImageWidth(ds, xs) + 3 & -4, ss.getImageHeight(ds, xs) + 3 & -4)
+             } else if (!cF.isReady(!0)) {
+               IF = !1;
+               continue
+             }
+             let KF = cF._edgesRenderer,
+               sF = cF.hasThinInstances;
+             if (cF.Gw) {
+               const FF = cF.ZoF;
+               FF.edgesShareWithInstances && FF._edgesRenderer?.isEnabled && (KF = FF._edgesRenderer, sF = !0)
+             } else cF.noF && cF.edgesShareWithInstances && (sF = !0);
+             !this.customRenderFunction && this.renderOpaqueMeshes && KF?.isEnabled && (KF.isReady(sF) || (IF = !1))
+           }
+           if (this.renderParticles && FF.particlesEnabled) {
+             const cF = this.particleSystemList || FF.uC;
+             for (const FF of cF) FF.isReady() || (IF = !1)
+           }
+ ... (6 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/663.js` (Changed code · before: `L48` → after: `L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711aR229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711a) · [After (L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/663.js#L229) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/663.js#L48)

```diff
-         return Ys
+         return this._engine.currentRenderPassId = cF, IF
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/663.js` (Changed code · before: `L50-L58` → after: `L231-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711aR231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711a) · [After (L231-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/663.js#L231-L252) · [Before (L50-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/663.js#L50-L58)

```diff
-       onmessage = Ns => {
-         if ("init" === Ns.data.action) {
-           if (Ns.data.url) try {
-             importScripts(Ns.data.url)
-           } catch (Ks) {
-             postMessage({
-               action: "error",
-               error: Ks
-             })
+       _prepareRenderingManager() {
+         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         const IF = this._scene;
+         let KF, sF, AF = null;
+         const uF = this.renderList ? this.renderList : IF.frameGraph ? IF.meshes : IF.getActiveMeshes().data,
+           iF = this.renderList || IF.frameGraph ? uF.length : IF.getActiveMeshes().length;
+         if (this.getCustomRenderList && (AF = this.getCustomRenderList(FF, uF, iF)), AF) KF = AF.length, sF = this.forceLayerMaskCheck;
+         else {
+           if (this._defaultRenderListPrepared && !cF && !this._engine.isWebGPU) return uF;
+           this._defaultRenderListPrepared = !0, AF = uF, KF = iF, sF = !this.renderList || this.forceLayerMaskCheck
+         }
+         const bF = IF.activeCamera,
+           oF = this.cameraForLOD ?? bF,
+           rF = IF.getBoundingBoxRenderer?.();
+         if (IF._activeMeshesFrozen && this._isFrozen) {
+ ... (6 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/663.js` (Changed code · before: `L60-L85` → after: `L254-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711aR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711a) · [After (L254-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/663.js#L254-L265) · [Before (L60-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/663.js#L60-L85)

```diff
-           Es || (Es = BASIS({
-             wasmBinary: Ns.data.wasmBinary
-           })), null !== Es && Es.then((ss => {
-             BASIS = ss, ss.initializeBasis(), postMessage({
-               action: "init"
-             })
-           }))
-         } else if ("transcode" === Ns.data.action) {
-           const Es = Ns.data.config,
-             Ks = Ns.data.imageData,
-             ws = new BASIS.BasisFile(Ks),
-             Ls = function(ss) {
-               const ds = ss.getHasAlpha(),
-                 xs = ss.getNumImages(),
-                 fs = [];
-               for (let Bs = 0; Bs < xs; Bs++) {
- ... (10 more removed lines; see GitHub link above)
+           return AF
+         }
+         if (this._renderingManager.reset(), this._activeMeshes.reset(), this._activeBoundingBoxes.reset(), rF && rF.reset(), this.renderMeshes) {
+           const FF = IF.getRenderId(),
+             cF = IF.getFrameId();
+           for (let uF = 0; uF < KF; uF++) {
+             const KF = AF[uF];
+             if (KF && !KF.isBlocked) {
+               if (this.customIsReadyFunction) {
+                 if (!this.customIsReadyFunction(KF, this.refreshRate, !1)) {
+                   this.resetRefreshCounter();
+                   continue
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/663.js` (Changed code · before: `L87` → after: `L267-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711aR267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711a) · [After (L267-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/663.js#L267-L269) · [Before (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/663.js#L87)

```diff
-                 fs.push(ds)
+               } else if (!KF.isReady(0 === this.refreshRate)) {
+                 this.resetRefreshCounter();
+                 continue
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/663.js` (Changed code · before: `L89-L114` → after: `L271-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711aR271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711a) · [After (L271-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/663.js#L271-L283) · [Before (L89-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/663.js#L89-L114)

```diff
-               return {
-                 hasAlpha: ds,
-                 images: fs
-               }
-             }(ws);
-           let Vs = Ns.data.ignoreSupportedFormats ? null : function(Es, qs) {
-               let Ns = null;
-               Es.supportedCompressionFormats && (Ns = Es.supportedCompressionFormats.astc ? Xs : Es.supportedCompressionFormats.bc7 ? Bs : Es.supportedCompressionFormats.s3tc ? qs.hasAlpha ? fs : xs : Es.supportedCompressionFormats.pvrtc ? qs.hasAlpha ? Ys : Gs : Es.supportedComp … [truncated]
-               return Ns
-             }(Ns.data.config, Ls),
-             Fs = !1;
-           null === Vs && (Fs = !0, Vs = Ls.hasAlpha ? fs : xs);
-           let is = !0;
-           ws.startTranscoding() || (is = !1);
-           const Os = [];
-           for (let ss = 0; ss < Ls.images.length && is; ss++) {
- ... (10 more removed lines; see GitHub link above)
+               let AF, uF;
+               if (oF) {
+                 const FF = KF._internalAbstractMeshDataInfo._currentLOD.get(oF);
+                 FF && FF[1] === cF ? AF = FF[0] : (AF = IF.customLODSelector ? IF.customLODSelector(KF, oF) : KF.getLOD(oF), FF ? (FF[0] = AF, FF[1] = cF) : KF._internalAbstractMeshDataInfo._currentLOD.set(oF, [AF, cF]))
+               } else AF = KF;
+               if (!AF) continue;
+               if (AF !== KF && 0 !== AF.billboardMode && AF.computeWorldMatrix(), AF._preActivateForIntermediateRendering(FF), uF = !(!sF || !bF) && 0 === (KF.layerMask & bF.layerMask), KF.isEnabled() && KF.isVisible && KF.dL && !uF) {
+                 if (this._activeMeshes.push(KF), AF._internalAbstractMeshDataInfo._wasActiveLastFrame = !0, AF !== KF && AF._activate(FF, !0), this.enableBoundingBoxRendering && rF && rF._preActiveMesh(KF), KF._activate(FF, !0) && KF.dL.length) {
+                   KF.Gw ? KF._internalAbstractMeshDataInfo._actAsRegularMesh && (AF = KF) : AF._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !1, AF._internalAbstractMeshDataInfo._isActiveIntermediate = !0, IF._prepareSkeleton(AF);
+                   for (let FF = 0; FF < AF.dL.length; FF++) {
+                     const cF = AF.dL[FF];
+                     this.enableBoundingBoxRendering && rF && rF._evaluateSubMesh(KF, cF), this._renderingManager.dispatch(cF, AF)
+                   }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/663.js` (Changed code · before: `L116` → after: `L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711aR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711a) · [After (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/663.js#L285) · [Before (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/663.js#L116)

```diff
-                 xs.transcodedPixels = Bs, Os.push(xs.transcodedPixels.buffer)
+                 KF._postActivate()
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/663.js` (Changed code · before: `L133-L135` → after: `L376-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711aR376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711a) · [After (L376-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/663.js#L376-L756) · [Before (L133-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/663.js#L133-L135)

```diff
-     }! function(ss) {
-       ss[ss.cTFETC1 = 0] = "cTFETC1", ss[ss.cTFETC2 = 1] = "cTFETC2", ss[ss.cTFBC1 = 2] = "cTFBC1", ss[ss.cTFBC3 = 3] = "cTFBC3", ss[ss.cTFBC4 = 4] = "cTFBC4", ss[ss.cTFBC5 = 5] = "cTFBC5", ss[ss.cTFBC7 = 6] = "cTFBC7", ss[ss.cTFPVRTC1_4_RGB = 8] = "cTFPVRTC1_4_RGB", ss[ss.cTFPVR … [truncated]
-     }(fs || (fs = {}));
+       get renderSprites() {
+         return this._objectRenderer.renderSprites
+       }
+       set renderSprites(FF) {
+         this._objectRenderer.renderSprites = FF
+       }
+       get enableBoundingBoxRendering() {
+         return this._objectRenderer.enableBoundingBoxRendering
+       }
+       set enableBoundingBoxRendering(FF) {
+         this._objectRenderer.enableBoundingBoxRendering = FF
+       }
+       get enableOutlineRendering() {
+         return this._objectRenderer.enableOutlineRendering
+       }
+       set enableOutlineRendering(FF) {
+ ... (365 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/663.js` (Changed code · before: `L137-L138` → after: `L758-L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711aR758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711a) · [After (L758-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/663.js#L758-L759) · [Before (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/663.js#L137-L138)

```diff
-       JSModuleURL: `${Bs.f._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
-       WasmModuleURL: `${Bs.f._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
+       positions: [1, 1, -1, 1, -1, -1, 1, -1],
+       indices: [0, 1, 2, 0, 2, 3]
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/663.js` (Changed code · before: `L140-L158` → after: `L761-L1199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711aR761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711a) · [After (L761-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/663.js#L761-L1199) · [Before (L140-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/663.js#L140-L158)

```diff
-     let qs = null,
-       Ns = null,
-       Ks = 0;
-     const ws = async () => (qs || (qs = new Promise(((ss, ds) => {
-       Ns ? ss(Ns) : Bs.f.LoadFileAsync(Bs.f.GetBabylonScriptURL(Es.WasmModuleURL)).then((xs => {
-         if ("function" !== typeof URL) return ds("Basis transcoder requires an environment with a URL constructor");
-         const fs = URL.createObjectURL(new Blob([`(${rs})()`], {
-           type: "application/javascript"
-         }));
-         Ns = new Worker(fs), async function(ss, ds, xs) {
-           return await new Promise(((fs, Gs) => {
-             const Ys = ds => {
-               "init" === ds.data.action ? (ss.removeEventListener("message", Ys), fs(ss)) : "error" === ds.data.action && Gs(ds.data.error || "error initializing worker")
-             };
-             ss.addEventListener("message", Ys), ss.postMessage({
-               action: "init",
- ... (3 more removed lines; see GitHub link above)
+     class oF {
+       constructor(FF) {
+         let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bF;
+         this._fullscreenViewport = new sF.c(0, 0, 1, 1);
+         const IF = cF.positions ?? bF.positions,
+           AF = cF.indices ?? bF.indices;
+         this.engine = FF, this._vertexBuffers = {
+           [KF.o.PositionKind]: new KF.o(FF, IF, KF.o.PositionKind, !1, !1, 2)
+         }, this._indexBuffer = FF.createIndexBuffer(AF), this._indexBufferLength = AF.length, this._onContextRestoredObserver = FF.EY.add((() => {
+           this._indexBuffer = FF.createIndexBuffer(AF);
+           for (const FF in this._vertexBuffers) {
+             this._vertexBuffers[FF]._rebuild()
+           }
+         }))
+       }
+       setViewport() {
+ ... (423 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/663.js` (Changed code · before: `L183-L195` → after: `L1203-L1313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711aR1203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711a) · [After (L1203-L1313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/663.js#L1203-L1313) · [Before (L183-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/663.js#L183-L195)

```diff
-     }, Vs = (ss, ds) => {
-       let xs = ds._gl?.TEXTURE_2D;
-       ss.isCube && (xs = ds._gl?.TEXTURE_CUBE_MAP), ds._bindTextureDirectly(xs, ss, !0)
-     }, Fs = (ss, ds) => {
-       const xs = ss.IK();
-       for (let Bs = 0; Bs < ds.fileInfo.images.length; Bs++) {
-         const rs = ds.fileInfo.images[Bs].levels[0];
-         if (ss._invertVScale = ss.invertY, -1 === ds.format || ds.format === fs.cTFRGB565)
-           if (ss.type = 10, ss.format = 4, !xs._features.basisNeedsPOT || Math.log2(rs.width) % 1 === 0 && Math.log2(rs.height) % 1 === 0) ss._invertVScale = !ss.invertY, ss.width = rs.width + 3 & -4, ss.height = rs.height + 3 & -4, ss.samplingMode = 2, Vs(ss, xs), xs._uploadData … [truncated]
-           else {
-             const ds = new Xs.b(xs, 2);
-             ss._invertVScale = ss.invertY, ds.type = 10, ds.format = 4, ds.width = rs.width + 3 & -4, ds.height = rs.height + 3 & -4, Vs(ds, xs), xs._uploadDataToTextureDirectly(ds, new Uint16Array(rs.transcodedPixels.buffer), Bs, 0, 4, !0), xs._rescaleTexture(ds, ss, xs.scenes[0 … [truncated]
-               xs._releaseTexture(ds), Vs(ss, xs)
+     }
+     async function YF(FF, cF, AF) {
+       let iF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+         bF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
+         oF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         rF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
+       await async function(FF) {
+         if (FF.isReady()) return;
+         if (FF.loadingError) throw new Error(FF.errorObject?.message || `Texture ${FF.name} errored while loading.`);
+         const cF = FF.onLoadObservable;
+         if (cF) return await new Promise((FF => cF.addOnce((() => FF()))));
+         const IF = FF._texture?.onLoadedObservable;
+         if (IF) return await new Promise((FF => IF.addOnce((() => FF()))));
+         throw new Error(`Cannot determine readiness of texture ${FF.name}.`)
+       }(FF);
+       const kF = FF.getInternalTexture(),
+ ... (95 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/663.js` (Changed code · before: `L198-L206` → after: `L1335-L1344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711aR1335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711a) · [After (L1335-L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/663.js#L1335-L1344) · [Before (L198-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/663.js#L198-L206)

```diff
-         else {
-           ss.width = rs.width, ss.height = rs.height, ss.generateMipMaps = ds.fileInfo.images[Bs].levels.length > 1;
-           const fs = is.GetInternalFormatFromBasisFormat(ds.format, xs);
-           ss.format = fs, Vs(ss, xs);
-           const Xs = ds.fileInfo.images[Bs].levels;
-           for (let ds = 0; ds < Xs.length; ds++) {
-             const Gs = Xs[ds];
-             xs._uploadCompressedDataToTextureDirectly(ss, fs, Gs.width, Gs.height, Gs.transcodedPixels, Bs, ds)
-           }!xs._features.basisNeedsPOT || Math.log2(ss.width) % 1 === 0 && Math.log2(ss.height) % 1 === 0 || (Gs.d.Warn("Loaded .basis texture width and height are not a power of two. Texture wrapping will be set to Texture.CLAMP_ADDRESSMODE as other modes are not supported with  … [truncated]
+         }(FF, BF, JF, iF, bF, rF)
+       }
+       let SF = await FF.readPixels(iF, bF);
+       if (!SF) throw new Error(`Failed to read pixels from texture ${FF.name}.`);
+       if (SF instanceof Float32Array) {
+         const FF = new Uint8Array(SF.length);
+         let cF = SF.length;
+         for (; cF--;) {
+           const IF = SF[cF];
+           FF[cF] = Math.round(255 * (0, GF.Clamp)(IF))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/663.js` (Changed code · before: `L209-L216` → after: `L1348-L2001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711aR1348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711a) · [After (L1348-L2001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/663.js#L1348-L2001) · [Before (L209-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/663.js#L209-L216)

```diff
-     }, is = {
-       JSModuleURL: Es.JSModuleURL,
-       WasmModuleURL: Es.WasmModuleURL,
-       GetInternalFormatFromBasisFormat: (ss, ds) => {
-         let xs;
-         switch (ss) {
-           case fs.cTFETC1:
-             xs = 36196;
+       const VF = BF * JF,
+         tF = 4 * VF;
+       if (SF.length !== tF) {
+         const FF = 0 === VF ? 0 : SF.length / VF;
+         if (1 === FF || 2 === FF || 3 === FF) {
+           const cF = new Uint8Array(tF);
+           for (let IF = 0, KF = 0, sF = 0; IF < VF; IF++, sF += 4) {
+             const IF = SF[KF++];
+             if (1 === FF) {
+               cF[sF] = IF, cF[sF + 1] = IF, cF[sF + 2] = IF, cF[sF + 3] = 255;
+               continue
+             }
+             const AF = SF[KF++];
+             2 !== FF ? (cF[sF] = IF, cF[sF + 1] = AF, cF[sF + 2] = SF[KF++], cF[sF + 3] = 255) : (cF[sF] = IF, cF[sF + 1] = AF, cF[sF + 2] = 0, cF[sF + 3] = 255)
+           }
+           return cF
+ ... (638 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/663.js` (Changed code · before: `L218-L219` → after: `L2003-L2004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711aR2003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711a) · [After (L2003-L2004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/663.js#L2003-L2004) · [Before (L218-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/663.js#L218-L219)

```diff
-           case fs.cTFBC1:
-             xs = 33776;
+           case 1:
+             this.updateEffect("#define NEGATIVEX");
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/663.js` (Changed code · before: `L221-L222` → after: `L2006-L2007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711aR2006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711a) · [After (L2006-L2007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/663.js#L2006-L2007) · [Before (L221-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/663.js#L221-L222)

```diff
-           case fs.cTFBC4:
-             xs = 33779;
+           case 2:
+             this.updateEffect("#define POSITIVEY");
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/663.js` (Changed code · before: `L224-L225` → after: `L2009-L2010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711aR2009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711a) · [After (L2009-L2010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/663.js#L2009-L2010) · [Before (L224-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/663.js#L224-L225)

```diff
-           case fs.cTFASTC_4x4:
-             xs = 37808;
+           case 3:
+             this.updateEffect("#define NEGATIVEY");
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/663.js` (Changed code · before: `L227-L228` → after: `L2012-L2013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711aR2012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711a) · [After (L2012-L2013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/663.js#L2012-L2013) · [Before (L227-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/663.js#L227-L228)

```diff
-           case fs.cTFETC2:
-             xs = 37496;
+           case 4:
+             this.updateEffect("#define POSITIVEZ");
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/663.js` (Changed code · before: `L230-L231` → after: `L2015-L2016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711aR2015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711a) · [After (L2015-L2016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/663.js#L2015-L2016) · [Before (L230-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/663.js#L230-L231)

```diff
-           case fs.cTFBC7:
-             xs = 36492
+           case 5:
+             this.updateEffect("#define NEGATIVEZ")
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/664.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/preprod.bloxd.io/chunks/js/664.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373)

#### 1. `bundles/preprod.bloxd.io/chunks/js/664.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/664.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/664.js#L4-L6)

```diff
-   56714: (ss, ds, xs) => {
-     xs.d(ds, {
-       c: () => is
+   56667: (FF, cF, IF) => {
+     IF.r(cF), IF.d(cF, {
+       _HDRTextureLoader: () => rF
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/664.js` (Changed code · before: `L8-L19` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/664.js#L8) · [Before (L8-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/664.js#L8-L19)

```diff
-     var fs = xs(40298),
-       Bs = xs(40273),
-       Gs = xs(44225),
-       Ys = xs(43875),
-       Xs = xs(43652),
-       rs = xs(42004),
-       Es = xs(43853),
-       qs = xs(43886),
-       Ns = xs(40280),
-       Ks = xs(43621),
-       ws = xs(43834),
-       Ls = xs(43916);
+     var KF = IF(40071);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/664.js` (Changed code · before: `L21-L258` → after: `L10-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373) · [After (L10-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/664.js#L10-L41) · [Before (L21-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/664.js#L21-L258)

```diff
-       get renderList() {
-         return this._renderList
-       }
-       set renderList(ss) {
-         this._renderList !== ss && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), ss && (this._unObserveRenderList = (0, Ns.i)(ss, this._renderListHasChanged)), this._renderList = ss)
-       }
-       get disableImageProcessing() {
-         return this._disableImageProcessing
-       }
-       set disableImageProcessing(ss) {
-         ss !== this._disableImageProcessing && (this._disableImageProcessing = ss, this._scene.markAllMaterialsAsDirty(64))
-       }
-       get disableDepthPrePass() {
-         return this._disableDepthPrePass
-       }
-       set disableDepthPrePass(ss) {
- ... (222 more removed lines; see GitHub link above)
+       static ConvertPanoramaToCubemap(FF, cF, IF, KF) {
+         let sF, AF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           uF = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
+         if (!FF) throw "ConvertPanoramaToCubemap: input cannot be null";
+         if (FF.length != cF * IF * 3) {
+           if (FF.length != cF * IF * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
+           sF = 4
+         } else sF = 3;
+         return {
+           front: this.CreateCubemapTexture(KF, this.FACE_FRONT, FF, cF, IF, AF, uF, sF),
+           back: this.CreateCubemapTexture(KF, this.FACE_BACK, FF, cF, IF, AF, uF, sF),
+           left: this.CreateCubemapTexture(KF, this.FACE_LEFT, FF, cF, IF, AF, uF, sF),
+           right: this.CreateCubemapTexture(KF, this.FACE_RIGHT, FF, cF, IF, AF, uF, sF),
+           up: this.CreateCubemapTexture(KF, this.FACE_UP, FF, cF, IF, AF, uF, sF),
+           down: this.CreateCubemapTexture(KF, this.FACE_DOWN, FF, cF, IF, AF, uF, sF),
+           size: KF,
+ ... (16 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/664.js` (Changed code · before: `L260-L285` → after: `L43-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373) · [After (L43-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/664.js#L43-L50) · [Before (L260-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/664.js#L260-L285)

```diff
-             const fs = Gs[Ys];
-             if (fs && !fs.isBlocked) {
-               if (this.customIsReadyFunction) {
-                 if (!this.customIsReadyFunction(fs, this.refreshRate, !1)) {
-                   this.resetRefreshCounter();
-                   continue
-                 }
-               } else if (!fs.isReady(0 === this.refreshRate)) {
-                 this.resetRefreshCounter();
-                 continue
-               }
-               let Gs, Ys;
-               if (Es) {
-                 const ss = fs._internalAbstractMeshDataInfo._currentLOD.get(Es);
-                 ss && ss[1] === ds ? Gs = ss[0] : (Gs = xs.customLODSelector ? xs.customLODSelector(fs, Es) : fs.getLOD(Es), ss ? (ss[0] = Gs, ss[1] = ds) : fs._internalAbstractMeshDataInfo._currentLOD.set(Es, [Gs, ds]))
-               } else Gs = fs;
- ... (10 more removed lines; see GitHub link above)
+             let AF = cF[0],
+               bF = cF[2];
+             for (let cF = 0; cF < FF; cF++)
+               for (let GF = 0; GF < rF; GF++) {
+                 const rF = bF.subtract(AF).scale(BF).add(AF);
+                 rF.normalize();
+                 const GF = this.CalcProjectionSpherical(rF, IF, KF, sF, iF, uF);
+                 oF[JF * FF * 3 + 3 * cF + 0] += GF.r * kF, oF[JF * FF * 3 + 3 * cF + 1] += GF.g * kF, oF[JF * FF * 3 + 3 * cF + 2] += GF.b * kF, AF = AF.add(QF), bF = bF.add(YF)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/664.js` (Changed code · before: `L287-L569` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373) · [After (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/664.js#L52) · [Before (L287-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/664.js#L287-L569)

```diff
-             }
-           }
-         }
-         if (this.enableBoundingBoxRendering && qs && ds)
-           for (let Ns = 0; Ns < qs.renderList.length; Ns++) {
-             const ss = qs.renderList.data[Ns];
-             this._activeBoundingBoxes.push(ss)
-           }
-         if (this._scene.particlesEnabled && this.renderParticles) {
-           this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
-           const ss = this.particleSystemList || xs.pU;
-           for (let ds = 0; ds < ss.length; ds++) {
-             const xs = ss[ds],
-               fs = xs.emitter;
-             xs.isStarted() && fs && (!fs.position || fs.isEnabled()) && this._renderingManager.dispatchParticles(xs)
-           }
- ... (267 more removed lines; see GitHub link above)
+             BF += zF * GF
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/664.js` (Changed code · before: `L719-L984` → after: `L56-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373) · [After (L56-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/664.js#L56-L68) · [Before (L719-L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/664.js#L719-L984)

```diff
-       disposeFramebufferObjects() {
-         this._renderTarget?.dispose(!0)
-       }
-       releaseInternalTexture() {
-         this._renderTarget?.releaseTextures(), this._texture = null
-       }
-       dispose() {
-         this.onResizeObservable.clear(), this.onClearObservable.clear(), this.onAfterUnbindObservable.clear(), this.onBeforeBindObservable.clear(), this._postProcessManager && (this._postProcessManager.dispose(), this._postProcessManager = null), this._prePassRenderTarget && this … [truncated]
-         const ss = this.x_();
-         if (!ss) return;
-         let ds = ss.customRenderTargets.indexOf(this);
-         ds >= 0 && ss.customRenderTargets.splice(ds, 1);
-         for (const xs of ss.cameras) ds = xs.customRenderTargets.indexOf(this), ds >= 0 && xs.customRenderTargets.splice(ds, 1);
-         this._renderTarget?.dispose(), this._renderTarget = null, this._texture = null, super.dispose()
-       }
-       _rebuild() {
- ... (250 more removed lines; see GitHub link above)
+       static CalcProjectionSpherical(FF, cF, IF, KF, sF, AF) {
+         let uF = Math.atan2(FF.z, FF.x);
+         const iF = Math.acos(FF.y);
+         for (; uF < -Math.PI;) uF += 2 * Math.PI;
+         for (; uF > Math.PI;) uF -= 2 * Math.PI;
+         let bF = uF / Math.PI;
+         const oF = iF / Math.PI;
+         bF = .5 * bF + .5;
+         let rF = Math.round(bF * IF);
+         rF < 0 ? rF = 0 : rF >= IF && (rF = IF - 1);
+         let GF = Math.round(oF * KF);
+         GF < 0 ? GF = 0 : GF >= KF && (GF = KF - 1);
+         const kF = AF ? KF - GF - 1 : GF;
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/664.js` (Changed code · before: `L986-L1008` → after: `L70-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373) · [After (L70-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/664.js#L70-L72) · [Before (L986-L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/664.js#L986-L1008)

```diff
-           canvas: ss,
-           dumpEngine: {
-             engine: fs,
-             renderer: Gs,
-             wrapper: Es
-           }
-         }
-       }()), await Ns
-     }
-     let ws = (() => {
-       var ss;
-       let ds, xs = [];
-       return ss = class {
-         static async EncodeImageAsync(ss, ds, xs, fs, Bs, Ys) {
-           const Xs = await Ks(),
-             rs = Xs.dumpEngine;
- ... (7 more removed lines; see GitHub link above)
+           r: cF[kF * IF * sF + rF * sF + 0],
+           g: cF[kF * IF * sF + rF * sF + 1],
+           b: cF[kF * IF * sF + rF * sF + 2]
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/664.js` (Changed code · before: `L1059-L1063` → after: `L77-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373) · [After (L77-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/664.js#L77-L80) · [Before (L1059-L1063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/664.js#L1059-L1063)

```diff
-     function is(ss, ds, xs, fs) {
-       let Bs = arguments.length > 5 ? arguments[5] : void 0;
-       void 0 !== Bs || fs || (Bs = ""), Fs(ss, ds, xs, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", Bs, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.len … [truncated]
-         fs && fs(ss)
-       }))
+     function AF(FF, cF, IF, KF, sF, AF) {
+       sF > 0 ? (sF = function(FF, cF) {
+         return cF > 1023 ? FF * Math.pow(2, 1023) * Math.pow(2, cF - 1023) : cF < -1074 ? FF * Math.pow(2, -1074) * Math.pow(2, cF + 1074) : FF * Math.pow(2, cF)
+       }(1, sF - 136), FF[AF + 0] = cF * sF, FF[AF + 1] = IF * sF, FF[AF + 2] = KF * sF) : (FF[AF + 0] = 0, FF[AF + 1] = 0, FF[AF + 2] = 0)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/664.js` (Changed code · before: `L1066-L1069` → after: `L83-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373) · [After (L83-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/664.js#L83-L86) · [Before (L1066-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/664.js#L1066-L1069)

```diff
-     function Os() {
-       Ns && (Ns?.then((ss => {
-         ss.canvas instanceof HTMLCanvasElement && ss.canvas.remove(), ss.dumpEngine && (ss.dumpEngine.engine.dispose(), ss.dumpEngine.renderer.dispose(), ss.dumpEngine.wrapper.dispose())
-       })), Ns = null)
+     function uF(FF, cF) {
+       let IF, KF = "";
+       for (let sF = cF; sF < FF.length - cF && (IF = String.fromCharCode(FF[sF]), "\n" != IF); sF++) KF += IF;
+       return KF
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/664.js` (Changed code · before: `L1079-L1100` → after: `L89-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373) · [After (L89-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/664.js#L89-L108) · [Before (L1079-L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/664.js#L1079-L1100)

```diff
-     function gs() {
-       if (us) return;
-       us = !0;
-       Gs.f.DumpData = is, Gs.f.DumpDataAsync = Fs, Gs.f.DumpFramebuffer = Vs
-     }
-   },
-   56712: (ss, ds, xs) => {
-     xs.d(ds, {
-       d: () => ws,
-       e: () => Ls,
-       g: () => Vs
-     });
-     var fs = xs(44225),
-       Bs = xs(56714),
-       Gs = xs(43720),
-       Ys = xs(56704),
- ... (6 more removed lines; see GitHub link above)
+     function iF(FF) {
+       let cF = uF(FF, 0);
+       if ("#" != cF[0] || "?" != cF[1]) throw "Bad HDR Format.";
+       let IF = !1,
+         KF = !1,
+         sF = 0;
+       do {
+         sF += cF.length + 1, cF = uF(FF, sF), "FORMAT=32-bit_rle_rgbe" == cF ? KF = !0 : 0 == cF.length && (IF = !0)
+       } while (!IF);
+       if (!KF) throw "HDR Bad header format, unsupported FORMAT";
+       sF += cF.length + 1, cF = uF(FF, sF);
+       const AF = /^-Y (.*) \+X (.*)$/g.exec(cF);
+       if (!AF || AF.length < 3) throw "HDR Bad header format, no size";
+       const iF = parseInt(AF[2]),
+         bF = parseInt(AF[1]);
+       if (iF < 8 || iF > 32767) throw "HDR Bad header format, unsupported size";
+ ... (4 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/664.js` (Changed code · before: `L1204-L1363` → after: `L111-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373) · [After (L111-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/664.js#L111-L134) · [Before (L1204-L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/664.js#L1204-L1363)

```diff
-     async function Ls(ss, ds, Gs) {
-       let Xs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-         rs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
-         Es = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         qs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
-       await async function(ss) {
-         if (ss.isReady()) return;
-         if (ss.loadingError) throw new Error(ss.errorObject?.message || `Texture ${ss.name} errored while loading.`);
-         const ds = ss.onLoadObservable;
-         if (ds) return await new Promise((ss => ds.addOnce((() => ss()))));
-         const xs = ss._texture?.onLoadedObservable;
-         if (xs) return await new Promise((ss => xs.addOnce((() => ss()))));
-         throw new Error(`Cannot determine readiness of texture ${ss.name}.`)
-       }(ss);
-       const Ks = ss.getInternalTexture(),
-         ws = ss.is3D || !!Ks?.is3D,
- ... (144 more removed lines; see GitHub link above)
+ 
+     function bF(FF, cF) {
+       return function(FF, cF) {
+         let IF = cF.height;
+         const KF = cF.width;
+         let sF, uF, iF, bF, rF, GF, kF, QF, YF = cF.dataPosition;
+         const zF = new ArrayBuffer(4 * KF),
+           BF = new Uint8Array(zF),
+           JF = new ArrayBuffer(cF.width * cF.height * 4 * 3),
+           SF = new Float32Array(JF);
+         for (; IF > 0;) {
+           if (sF = FF[YF++], uF = FF[YF++], iF = FF[YF++], bF = FF[YF++], 2 != sF || 2 != uF || 128 & iF || cF.width < 8 || cF.width > 32767) return oF(FF, cF);
+           if ((iF << 8 | bF) != KF) throw "HDR Bad header format, wrong scan line width";
+           for (GF = 0, QF = 0; QF < 4; QF++)
+             for (kF = (QF + 1) * KF; GF < kF;)
+               if (sF = FF[YF++], uF = FF[YF++], sF > 128) {
+ ... (8 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/664.js` (Changed code · before: `L1365-L1392` → after: `L136-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373) · [After (L136-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/664.js#L136-L137) · [Before (L1365-L1392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/664.js#L1365-L1392)

```diff
-       }
-       return Os
-     }
-     const Vs = {
-       CreateResizedCopy: function(ss, ds, xs) {
-         let Gs = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
-         const Ys = ss.x_(),
-           Xs = Ys.IK(),
-           rs = new Bs.c("resized" + ss.name, {
-             width: ds,
-             height: xs
-           }, Ys, !ss.noMipmap, !0, ss._texture.type, !1, ss.samplingMode, !1);
-         rs.wrapU = ss.wrapU, rs.wrapV = ss.wrapV, rs.uOffset = ss.uOffset, rs.vOffset = ss.vOffset, rs.uScale = ss.uScale, rs.vScale = ss.vScale, rs.uAng = ss.uAng, rs.vAng = ss.vAng, rs.wAng = ss.wAng, rs.coordinatesIndex = ss.coordinatesIndex, rs.level = ss.level, rs.anisotropi … [truncated]
-         const Es = new qs("pass", 1, null, Gs ? fs.i.BILINEAR_SAMPLINGMODE : fs.i.NEAREST_SAMPLINGMODE, Xs, !1, 0);
-         return Es.externalTextureSamplerBinding = !0, Es.onEffectCreatedObservable.addOnce((ds => {
-           ds.executeWhenCompiled((() => {
- ... (12 more removed lines; see GitHub link above)
+         return SF
+       }(FF, cF)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/664.js` (Changed code · before: `L1942-L1976` → after: `L140-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373) · [After (L140-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/664.js#L140-L148) · [Before (L1942-L1976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/664.js#L1942-L1976)

```diff
-     function Fs() {
-       Vs || (Vs = !0, Ns.e.prototype.setTextureFromPostProcess = function(ss, ds, xs) {
-         let fs = null;
-         ds && (ds._forcedOutputTexture ? fs = ds._forcedOutputTexture : ds._textures.data[ds._currentRenderTextureInd] && (fs = ds._textures.data[ds._currentRenderTextureInd])), this._bindTexture(ss, fs?.texture ?? null, xs)
-       }, Ns.e.prototype.setTextureFromPostProcessOutput = function(ss, ds, xs) {
-         this._bindTexture(ss, ds?._outputTexture?.texture ?? null, xs)
-       }, Xs.e.prototype.setTextureFromPostProcess = function(ss, ds) {
-         this._engine.setTextureFromPostProcess(this._samplers[ss], ds, ss)
-       }, Xs.e.prototype.setTextureFromPostProcessOutput = function(ss, ds) {
-         this._engine.setTextureFromPostProcessOutput(this._samplers[ss], ds, ss)
-       }, (0, qs.e)("BABYLON.PostProcess", Ls))
-     }
-   },
-   56718: (ss, ds, xs) => {
-     xs.d(ds, {
-       c: () => Ys,
- ... (19 more removed lines; see GitHub link above)
+     function oF(FF, cF) {
+       let IF = cF.height;
+       const KF = cF.width;
+       let sF, uF, iF, bF, oF, rF = cF.dataPosition;
+       const GF = new ArrayBuffer(cF.width * cF.height * 4 * 3),
+         kF = new Float32Array(GF);
+       for (; IF > 0;) {
+         for (oF = 0; oF < cF.width; oF++) sF = FF[rF++], uF = FF[rF++], iF = FF[rF++], bF = FF[rF++], AF(kF, sF, uF, iF, bF, (cF.height - IF) * KF * 3 + 3 * oF);
+         IF--
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/664.js` (Changed code · before: `L1979-L2017` → after: `L152-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373) · [After (L152-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/664.js#L152-L170) · [Before (L1979-L2017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/664.js#L1979-L2017)

```diff
-     Gs.FragmentUrl = "pass";
-     class Ys extends fs.d {
-       _gatherImports(ss, ds) {
-         ss ? (this._webGPUReady = !0, ds.push(Promise.all([xs.e(726).then((() => xs(67375)))]))) : ds.push(Promise.all([xs.e(727).then((() => xs(67379)))])), super._gatherImports(ss, ds)
-       }
-       constructor(ss) {
-         super({
-           ...arguments.length > 2 ? arguments[2] : void 0,
-           name: ss,
-           engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || Bs.c.LastCreatedEngine,
-           useShaderStore: !0,
-           useAsPostProcess: !0,
-           fragmentShader: Ys.FragmentUrl,
-           defines: "#define POSITIVEX"
-         }), this._face = 0
-       }
- ... (23 more removed lines; see GitHub link above)
+     sF.FACE_LEFT = [new KF.o(-1, -1, -1), new KF.o(1, -1, -1), new KF.o(-1, 1, -1), new KF.o(1, 1, -1)], sF.FACE_RIGHT = [new KF.o(1, -1, 1), new KF.o(-1, -1, 1), new KF.o(1, 1, 1), new KF.o(-1, 1, 1)], sF.FACE_FRONT = [new KF.o(1, -1, -1), new KF.o(1, -1, 1), new KF.o(1, 1, -1), … [truncated]
+     class rF {
+       constructor() {
+         this.supportCascades = !1
+       }
+       loadCubeData() {
+         throw ".hdr not supported in Cube."
+       }
+       loadData(FF, cF, IF) {
+         const KF = new Uint8Array(FF.buffer, FF.byteOffset, FF.byteLength),
+           sF = iF(KF),
+           AF = bF(KF, sF),
+           uF = sF.width * sF.height,
+           oF = new Float32Array(4 * uF);
+         for (let iF = 0; iF < uF; iF += 1) oF[4 * iF] = AF[3 * iF], oF[4 * iF + 1] = AF[3 * iF + 1], oF[4 * iF + 2] = AF[3 * iF + 2], oF[4 * iF + 3] = 1;
+         IF(sF.width, sF.height, cF.generateMipMaps, !1, (() => {
+ ... (3 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/665.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/preprod.bloxd.io/chunks/js/665.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577)

#### 1. `bundles/preprod.bloxd.io/chunks/js/665.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/665.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/665.js#L4)

```diff
-   56729: (ss, ds, xs) => {
+   56670: (FF, cF, IF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/665.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/665.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/665.js#L6)

```diff
-       _HDRTextureLoader: () => qs
+       _KTXTextureLoader: () => YF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/665.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/665.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/665.js#L8)

```diff
-     var fs = xs(40273);
+     var KF = IF(41720);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/665.js` (Changed code · before: `L10-L52` → after: `L10-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577) · [After (L10-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/665.js#L10-L36) · [Before (L10-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/665.js#L10-L52)

```diff
-       static ConvertPanoramaToCubemap(ss, ds, xs, fs) {
-         let Bs, Gs = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           Ys = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
-         if (!ss) throw "ConvertPanoramaToCubemap: input cannot be null";
-         if (ss.length != ds * xs * 3) {
-           if (ss.length != ds * xs * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
-           Bs = 4
-         } else Bs = 3;
-         return {
-           front: this.CreateCubemapTexture(fs, this.FACE_FRONT, ss, ds, xs, Gs, Ys, Bs),
-           back: this.CreateCubemapTexture(fs, this.FACE_BACK, ss, ds, xs, Gs, Ys, Bs),
-           left: this.CreateCubemapTexture(fs, this.FACE_LEFT, ss, ds, xs, Gs, Ys, Bs),
-           right: this.CreateCubemapTexture(fs, this.FACE_RIGHT, ss, ds, xs, Gs, Ys, Bs),
-           up: this.CreateCubemapTexture(fs, this.FACE_UP, ss, ds, xs, Gs, Ys, Bs),
-           down: this.CreateCubemapTexture(fs, this.FACE_DOWN, ss, ds, xs, Gs, Ys, Bs),
-           size: fs,
- ... (27 more removed lines; see GitHub link above)
+       constructor(FF, cF) {
+         if (this.data = FF, this.isInvalid = !1, !sF.IsValid(FF)) return this.isInvalid = !0, void KF.e.Error("texture missing KTX identifier");
+         const IF = Uint32Array.BYTES_PER_ELEMENT,
+           AF = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * IF),
+           uF = 67305985 === AF.getUint32(0, !0);
+         return this.glType = AF.getUint32(1 * IF, uF), this.glTypeSize = AF.getUint32(2 * IF, uF), this.glFormat = AF.getUint32(3 * IF, uF), this.glInternalFormat = AF.getUint32(4 * IF, uF), this.glBaseInternalFormat = AF.getUint32(5 * IF, uF), this.pixelWidth = AF.getUint32(6 *  … [truncated]
+       }
+       uploadLevels(FF, cF) {
+         switch (this.loadType) {
+           case sF.COMPRESSED_2D:
+             this._upload2DCompressedLevels(FF, cF);
+           case sF.TEX_2D:
+           case sF.COMPRESSED_3D:
+           case sF.TEX_3D:
+         }
+       }
+ ... (11 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/665.js` (Changed code · before: `L54-L81` → after: `L38-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577) · [After (L38-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/665.js#L38-L51) · [Before (L54-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/665.js#L54-L81)

```diff
-         return Es
-       }
-       static CalcProjectionSpherical(ss, ds, xs, fs, Bs, Gs) {
-         let Ys = Math.atan2(ss.z, ss.x);
-         const Xs = Math.acos(ss.y);
-         for (; Ys < -Math.PI;) Ys += 2 * Math.PI;
-         for (; Ys > Math.PI;) Ys -= 2 * Math.PI;
-         let rs = Ys / Math.PI;
-         const Es = Xs / Math.PI;
-         rs = .5 * rs + .5;
-         let qs = Math.round(rs * xs);
-         qs < 0 ? qs = 0 : qs >= xs && (qs = xs - 1);
-         let Ns = Math.round(Es * fs);
-         Ns < 0 ? Ns = 0 : Ns >= fs && (Ns = fs - 1);
-         const Ks = Gs ? fs - Ns - 1 : Ns;
-         return {
- ... (12 more removed lines; see GitHub link above)
+           KF = Math.max(1, .5 * KF), AF = Math.max(1, .5 * AF)
+         }
+       }
+       static IsValid(FF) {
+         if (FF.byteLength >= 12) {
+           const cF = new Uint8Array(FF.buffer, FF.byteOffset, 12);
+           if (171 === cF[0] && 75 === cF[1] && 84 === cF[2] && 88 === cF[3] && 32 === cF[4] && 49 === cF[5] && 49 === cF[6] && 187 === cF[7] && 13 === cF[8] && 10 === cF[9] && 26 === cF[10] && 10 === cF[11]) return !0
+         }
+         return !1
+       }
+     }
+     sF.HEADER_LEN = 64, sF.COMPRESSED_2D = 0, sF.COMPRESSED_3D = 1, sF.TEX_2D = 2, sF.TEX_3D = 3;
+     var AF, uF, iF, bF = IF(56678),
+       oF = IF(43558);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/665.js` (Changed code · before: `L84-L86` → after: `L54-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577) · [After (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/665.js#L54-L55) · [Before (L84-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/665.js#L84-L86)

```diff
-       let xs, fs = "";
-       for (let Bs = ds; Bs < ss.length - ds && (xs = String.fromCharCode(ss[Bs]), "\n" != xs); Bs++) fs += xs;
-       return fs
+       const IF = cF?.jsDecoderModule || KTX2DECODER;
+       FF && (FF.wasmBaseUrl && (IF.Transcoder.WasmBaseUrl = FF.wasmBaseUrl), FF.wasmUASTCToASTC && (IF.LiteTranscoder_UASTC_ASTC.WasmModuleURL = FF.wasmUASTCToASTC), FF.wasmUASTCToBC7 && (IF.LiteTranscoder_UASTC_BC7.WasmModuleURL = FF.wasmUASTCToBC7), FF.wasmUASTCToRGBA_UNORM &&  … [truncated]
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/665.js` (Changed code · before: `L90-L108` → after: `L59-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577) · [After (L59-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/665.js#L59-L241) · [Before (L90-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/665.js#L90-L108)

```diff
-       let ds = Ys(ss, 0);
-       if ("#" != ds[0] || "?" != ds[1]) throw "Bad HDR Format.";
-       let xs = !1,
-         fs = !1,
-         Bs = 0;
-       do {
-         Bs += ds.length + 1, ds = Ys(ss, Bs), "FORMAT=32-bit_rle_rgbe" == ds ? fs = !0 : 0 == ds.length && (xs = !0)
-       } while (!xs);
-       if (!fs) throw "HDR Bad header format, unsupported FORMAT";
-       Bs += ds.length + 1, ds = Ys(ss, Bs);
-       const Gs = /^-Y (.*) \+X (.*)$/g.exec(ds);
-       if (!Gs || Gs.length < 3) throw "HDR Bad header format, no size";
-       const Xs = parseInt(Gs[2]),
-         rs = parseInt(Gs[1]);
-       if (Xs < 8 || Xs > 32767) throw "HDR Bad header format, unsupported size";
-       return Bs += ds.length + 1, {
- ... (3 more removed lines; see GitHub link above)
+       let cF;
+       "undefined" === typeof FF && "undefined" !== typeof KTX2DECODER && (FF = KTX2DECODER), onmessage = IF => {
+         if (IF.data) switch (IF.data.action) {
+           case "init": {
+             const KF = IF.data.urls;
+             KF && (KF.jsDecoderModule && "undefined" === typeof FF && (importScripts(KF.jsDecoderModule), FF = KTX2DECODER), rF(KF)), IF.data.wasmBinaries && rF(void 0, {
+               ...IF.data.wasmBinaries,
+               jsDecoderModule: FF
+             }), cF = new FF.KTX2Decoder, postMessage({
+               action: "init"
+             });
+             break
+           }
+           case "setDefaultDecoderOptions":
+             FF.KTX2Decoder.DefaultDecoderOptions = IF.data.options;
+             break;
+ ... (167 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/665.js` (Changed code · before: `L112-L152` → after: `L245-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577) · [After (L245-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/665.js#L245-L361) · [Before (L112-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/665.js#L112-L152)

```diff
-     function rs(ss, ds) {
-       return function(ss, ds) {
-         let xs = ds.height;
-         const fs = ds.width;
-         let Bs, Ys, Xs, rs, qs, Ns, Ks, ws, Ls = ds.dataPosition;
-         const Vs = new ArrayBuffer(4 * fs),
-           Fs = new Uint8Array(Vs),
-           is = new ArrayBuffer(ds.width * ds.height * 4 * 3),
-           Os = new Float32Array(is);
-         for (; xs > 0;) {
-           if (Bs = ss[Ls++], Ys = ss[Ls++], Xs = ss[Ls++], rs = ss[Ls++], 2 != Bs || 2 != Ys || 128 & Xs || ds.width < 8 || ds.width > 32767) return Es(ss, ds);
-           if ((Xs << 8 | rs) != fs) throw "HDR Bad header format, wrong scan line width";
-           for (Ns = 0, ws = 0; ws < 4; ws++)
-             for (Ks = (ws + 1) * fs; Ns < Ks;)
-               if (Bs = ss[Ls++], Ys = ss[Ls++], Bs > 128) {
-                 if (qs = Bs - 128, 0 == qs || qs > Ks - Ns) throw "HDR Bad Format, bad scanline data (run)";
- ... (25 more removed lines; see GitHub link above)
+     function QF(FF) {
+       switch (FF) {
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

#### 9. `bundles/preprod.bloxd.io/chunks/js/665.js` (Changed code · before: `L157-L169` → after: `L366-L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577) · [After (L366-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/665.js#L366-L424) · [Before (L157-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/665.js#L157-L169)

```diff
-       loadCubeData() {
-         throw ".hdr not supported in Cube."
-       }
-       loadData(ss, ds, xs) {
-         const fs = new Uint8Array(ss.buffer, ss.byteOffset, ss.byteLength),
-           Bs = Xs(fs),
-           Gs = rs(fs, Bs),
-           Ys = Bs.width * Bs.height,
-           Es = new Float32Array(4 * Ys);
-         for (let Xs = 0; Xs < Ys; Xs += 1) Es[4 * Xs] = Gs[3 * Xs], Es[4 * Xs + 1] = Gs[3 * Xs + 1], Es[4 * Xs + 2] = Gs[3 * Xs + 2], Es[4 * Xs + 3] = 1;
-         xs(Bs.width, Bs.height, ds.generateMipMaps, !1, (() => {
-           const ss = ds.IK();
-           ds.type = 1, ds.format = 5, ds._gammaSpace = !1, ss._uploadDataToTextureDirectly(ds, Es)
+       loadCubeData(FF, cF, IF, KF) {
+         if (Array.isArray(FF)) return;
+         cF._invertVScale = !cF.invertY;
+         const AF = cF.gY(),
+           uF = new sF(FF, 6),
+           iF = QF(uF.glInternalFormat);
+         null !== iF ? (cF.format = iF, cF._useSRGBBuffer = AF._getUseSRGBBuffer(!0, !cF.generateMipMaps), cF._gammaSpace = !0) : cF.format = uF.glInternalFormat;
+         const bF = uF.numberOfMipmapLevels > 1 && cF.generateMipMaps;
+         AF._unpackFlipY(!0), uF.uploadLevels(cF, cF.generateMipMaps), cF.width = uF.pixelWidth, cF.height = uF.pixelHeight, AF._setCubeMapTextureParams(cF, bF, uF.numberOfMipmapLevels - 1), cF.isReady = !0, cF.onLoadedObservable.notifyObservers(cF), cF.onLoadedObservable.clear(), … [truncated]
+       }
+       loadData(FF, cF, IF, AF) {
+         if (sF.IsValid(FF)) {
+           cF._invertVScale = !cF.invertY;
+           const KF = new sF(FF, 1),
+             AF = QF(KF.glInternalFormat);
+           null !== AF ? (cF.format = AF, cF._useSRGBBuffer = cF.gY()._getUseSRGBBuffer(!0, !cF.generateMipMaps), cF._gammaSpace = !0) : cF.format = KF.glInternalFormat, IF(KF.pixelWidth, KF.pixelHeight, cF.generateMipMaps, !0, (() => {
+ ... (43 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/666.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/preprod.bloxd.io/chunks/js/666.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030)

#### 1. `bundles/preprod.bloxd.io/chunks/js/666.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/666.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/666.js#L4)

```diff
-   56738: (ss, ds, xs) => {
+   56682: (FF, cF, IF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/666.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/666.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/666.js#L6)

```diff
-       _KTXTextureLoader: () => Ls
+       _TGATextureLoader: () => iF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/666.js` (Changed code · before: `L8-L56` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/666.js#L8) · [Before (L8-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/666.js#L8-L56)

```diff
-     var fs = xs(42004);
-     class Bs {
-       constructor(ss, ds) {
-         if (this.data = ss, this.isInvalid = !1, !Bs.IsValid(ss)) return this.isInvalid = !0, void fs.d.Error("texture missing KTX identifier");
-         const xs = Uint32Array.BYTES_PER_ELEMENT,
-           Gs = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * xs),
-           Ys = 67305985 === Gs.getUint32(0, !0);
-         return this.glType = Gs.getUint32(1 * xs, Ys), this.glTypeSize = Gs.getUint32(2 * xs, Ys), this.glFormat = Gs.getUint32(3 * xs, Ys), this.glInternalFormat = Gs.getUint32(4 * xs, Ys), this.glBaseInternalFormat = Gs.getUint32(5 * xs, Ys), this.pixelWidth = Gs.getUint32(6 *  … [truncated]
-       }
-       uploadLevels(ss, ds) {
-         switch (this.loadType) {
-           case Bs.COMPRESSED_2D:
-             this._upload2DCompressedLevels(ss, ds);
-           case Bs.TEX_2D:
-           case Bs.COMPRESSED_3D:
-           case Bs.TEX_3D:
- ... (33 more removed lines; see GitHub link above)
+     var KF = IF(41720);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/666.js` (Changed code · before: `L59-L241` → after: `L11-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030) · [After (L11-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/666.js#L11-L23) · [Before (L59-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/666.js#L59-L241)

```diff
-       let ds;
-       "undefined" === typeof ss && "undefined" !== typeof KTX2DECODER && (ss = KTX2DECODER), onmessage = xs => {
-         if (xs.data) switch (xs.data.action) {
-           case "init": {
-             const fs = xs.data.urls;
-             fs && (fs.jsDecoderModule && "undefined" === typeof ss && (importScripts(fs.jsDecoderModule), ss = KTX2DECODER), qs(fs)), xs.data.wasmBinaries && qs(void 0, {
-               ...xs.data.wasmBinaries,
-               jsDecoderModule: ss
-             }), ds = new ss.KTX2Decoder, postMessage({
-               action: "init"
-             });
-             break
-           }
-           case "setDefaultDecoderOptions":
-             ss.KTX2Decoder.DefaultDecoderOptions = xs.data.options;
-             break;
- ... (167 more removed lines; see GitHub link above)
+       let cF = 0;
+       return {
+         id_length: FF[cF++],
+         colormap_type: FF[cF++],
+         image_type: FF[cF++],
+         colormap_index: FF[cF++] | FF[cF++] << 8,
+         colormap_length: FF[cF++] | FF[cF++] << 8,
+         colormap_size: FF[cF++],
+         origin: [FF[cF++] | FF[cF++] << 8, FF[cF++] | FF[cF++] << 8],
+         width: FF[cF++] | FF[cF++] << 8,
+         height: FF[cF++] | FF[cF++] << 8,
+         pixel_size: FF[cF++],
+         flags: FF[17]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/666.js` (Changed code · before: `L245-L288` → after: `L27-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030) · [After (L27-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/666.js#L27-L49) · [Before (L245-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/666.js#L245-L288)

```diff
-     function ws(ss) {
-       switch (ss) {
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
- ... (28 more removed lines; see GitHub link above)
+     function AF(FF, cF) {
+       if (cF.length < 19) return void KF.e.Error("Unable to load TGA file - Not enough data to contain header");
+       let IF = 18;
+       const AF = sF(cF);
+       if (AF.id_length + IF > cF.length) return void KF.e.Error("Unable to load TGA file - Not enough data");
+       IF += AF.id_length;
+       let iF, bF = !1,
+         oF = !1,
+         rF = !1;
+       switch (AF.image_type) {
+         case 9:
+           bF = !0;
+         case 1:
+           oF = !0;
+           break;
+         case 10:
+ ... (7 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/666.js` (Changed code · before: `L290` → after: `L51-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030) · [After (L51-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/666.js#L51-L85) · [Before (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/666.js#L290)

```diff
-       return null
+       const GF = AF.pixel_size >> 3,
+         kF = AF.width * AF.height * GF;
+       let QF, YF, zF, BF, JF, SF, VF;
+       if (oF && (QF = cF.subarray(IF, IF += AF.colormap_length * (AF.colormap_size >> 3))), bF) {
+         let FF, KF, sF;
+         iF = new Uint8Array(kF);
+         let AF = 0;
+         const uF = new Uint8Array(GF);
+         for (; IF < kF && AF < kF;)
+           if (FF = cF[IF++], KF = 1 + (127 & FF), 128 & FF) {
+             for (sF = 0; sF < GF; ++sF) uF[sF] = cF[IF++];
+             for (sF = 0; sF < KF; ++sF) iF.set(uF, AF + sF * GF);
+             AF += GF * KF
+           } else {
+             for (KF *= GF, sF = 0; sF < KF; ++sF) iF[AF + sF] = cF[IF++];
+             AF += KF
+ ... (19 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/666.js` (Changed code · before: `L292-L357` → after: `L87-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030) · [After (L87-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/666.js#L87-L113) · [Before (L292-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/666.js#L292-L357)

```diff
-     Ks.URLConfig = {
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
-     }, Ks.DefaultNumWorkers = Ks.GetDefaultNumWorkers(), Ks.DefaultDecoderOptions = new class {
-       constructor() {
-         this._isDirty = !0, this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = !0, this._ktx2DecoderOptions = {}
-       }
-       get isDirty() {
- ... (50 more removed lines; see GitHub link above)
+     const uF = {
+       GetTGAHeader: sF,
+       UploadContent: AF,
+       _getImageData8bits: function(FF, cF, IF, KF, sF, AF, uF, iF, bF) {
+         const oF = IF,
+           rF = cF,
+           GF = FF.width,
+           kF = FF.height;
+         let QF, YF, zF, BF = 0;
+         const JF = new Uint8Array(GF * kF * 4);
+         for (zF = KF; zF !== AF; zF += sF)
+           for (YF = uF; YF !== bF; YF += iF, BF++) QF = oF[BF], JF[4 * (YF + GF * zF) + 3] = 255, JF[4 * (YF + GF * zF) + 2] = rF[3 * QF + 0], JF[4 * (YF + GF * zF) + 1] = rF[3 * QF + 1], JF[4 * (YF + GF * zF) + 0] = rF[3 * QF + 2];
+         return JF
+       },
+       _getImageData16bits: function(FF, cF, IF, KF, sF, AF, uF, iF, bF) {
+         const oF = IF,
+ ... (11 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/666.js` (Changed code · before: `L359` → after: `L115-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030) · [After (L115-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/666.js#L115-L155) · [Before (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/666.js#L359)

```diff
-         }), this._ktx2DecoderOptions = ss, ss
+         return BF
+       },
+       _getImageData24bits: function(FF, cF, IF, KF, sF, AF, uF, iF, bF) {
+         const oF = IF,
+           rF = FF.width,
+           GF = FF.height;
+         let kF, QF, YF = 0;
+         const zF = new Uint8Array(rF * GF * 4);
+         for (QF = KF; QF !== AF; QF += sF)
+           for (kF = uF; kF !== bF; kF += iF, YF += 3) zF[4 * (kF + rF * QF) + 3] = 255, zF[4 * (kF + rF * QF) + 2] = oF[YF + 0], zF[4 * (kF + rF * QF) + 1] = oF[YF + 1], zF[4 * (kF + rF * QF) + 0] = oF[YF + 2];
+         return zF
+       },
+       _getImageData32bits: function(FF, cF, IF, KF, sF, AF, uF, iF, bF) {
+         const oF = IF,
+           rF = FF.width,
+           GF = FF.height;
+ ... (25 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/666.js` (Changed code · before: `L366-L374` → after: `L162-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030) · [After (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/666.js#L162-L163) · [Before (L366-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/666.js#L366-L374)

```diff
-       loadCubeData(ss, ds, xs, fs) {
-         if (Array.isArray(ss)) return;
-         ds._invertVScale = !ds.invertY;
-         const Gs = ds.IK(),
-           Ys = new Bs(ss, 6),
-           Xs = ws(Ys.glInternalFormat);
-         null !== Xs ? (ds.format = Xs, ds._useSRGBBuffer = Gs._getUseSRGBBuffer(!0, !ds.generateMipMaps), ds._gammaSpace = !0) : ds.format = Ys.glInternalFormat;
-         const rs = Ys.numberOfMipmapLevels > 1 && ds.generateMipMaps;
-         Gs._unpackFlipY(!0), Ys.uploadLevels(ds, ds.generateMipMaps), ds.width = Ys.pixelWidth, ds.height = Ys.pixelHeight, Gs._setCubeMapTextureParams(ds, rs, Ys.numberOfMipmapLevels - 1), ds.isReady = !0, ds.onLoadedObservable.notifyObservers(ds), ds.onLoadedObservable.clear(), … [truncated]
+       loadCubeData() {
+         throw ".env not supported in Cube."
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/666.js` (Changed code · before: `L376-L424` → after: `L165-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030) · [After (L165-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/666.js#L165-L169) · [Before (L376-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/666.js#L376-L424)

```diff
-       loadData(ss, ds, xs, Gs) {
-         if (Bs.IsValid(ss)) {
-           ds._invertVScale = !ds.invertY;
-           const fs = new Bs(ss, 1),
-             Gs = ws(fs.glInternalFormat);
-           null !== Gs ? (ds.format = Gs, ds._useSRGBBuffer = ds.IK()._getUseSRGBBuffer(!0, !ds.generateMipMaps), ds._gammaSpace = !0) : ds.format = fs.glInternalFormat, xs(fs.pixelWidth, fs.pixelHeight, ds.generateMipMaps, !0, (() => {
-             fs.uploadLevels(ds, ds.generateMipMaps)
-           }), fs.isInvalid)
-         } else if (Ks.IsValid(ss)) {
-           new Ks(ds.IK())._uploadAsync(ss, ds, Gs).then((() => {
-             xs(ds.width, ds.height, ds.generateMipMaps, !0, (() => {}), !1)
-           }), (ss => {
-             fs.d.Warn(`Failed to load KTX2 texture data: ${ss.message}`), xs(0, 0, !1, !1, (() => {}), !0)
-           }))
-         } else fs.d.Error("texture missing KTX identifier"), xs(0, 0, !1, !1, (() => {}), !0)
-       }
- ... (33 more removed lines; see GitHub link above)
+       loadData(FF, cF, IF) {
+         const KF = new Uint8Array(FF.buffer, FF.byteOffset, FF.byteLength),
+           uF = sF(KF);
+         IF(uF.width, uF.height, cF.generateMipMaps, !1, (() => {
+           AF(cF, KF)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/667.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/preprod.bloxd.io/chunks/js/667.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee)

#### 1. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/667.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/667.js#L4)

```diff
-   56751: (ss, ds, xs) => {
+   56689: (FF, cF, IF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/667.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/667.js#L6)

```diff
-       _TGATextureLoader: () => Xs
+       ReadExrDataAsync: () => Gc,
+       _ExrTextureLoader: () => rc
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L8-L10` → after: `L9-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L9-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/667.js#L9-L29) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/667.js#L8-L10)

```diff
-     var fs = xs(42004);
- 
-     function Bs(ss) {
+     var KF = IF(41720),
+       sF = IF(40104),
+       AF = IF(43529);
+     const uF = 4,
+       iF = 4,
+       bF = 1,
+       oF = 2,
+       rF = 8,
+       GF = 65536,
+       kF = GF >> 3,
+       QF = 14,
+       YF = 65537,
+       zF = 1 << QF,
+       BF = zF - 1,
+       JF = 59,
+       SF = 63,
+ ... (5 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L13-L29` → after: `L211-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L211-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/667.js#L211-L386) · [Before (L13-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/667.js#L13-L29)

```diff
-         id_length: ss[ds++],
-         colormap_type: ss[ds++],
-         image_type: ss[ds++],
-         colormap_index: ss[ds++] | ss[ds++] << 8,
-         colormap_length: ss[ds++] | ss[ds++] << 8,
-         colormap_size: ss[ds++],
-         origin: [ss[ds++] | ss[ds++] << 8, ss[ds++] | ss[ds++] << 8],
-         width: ss[ds++] | ss[ds++] << 8,
-         height: ss[ds++] | ss[ds++] << 8,
-         pixel_size: ss[ds++],
-         flags: ss[17]
-       }
-     }
- 
-     function Gs(ss, ds) {
-       if (ds.length < 19) return void fs.d.Error("Unable to load TGA file - Not enough data to contain header");
- ... (1 more removed lines; see GitHub link above)
+         version: IF,
+         spec: AF,
+         ...uF
+       }
+     }
+     const lF = 32768,
+       HF = 65535;
+ 
+     function OF(FF, cF, IF, KF, sF) {
+       for (; IF < FF;) cF = cF << 8 | LF(KF, sF), IF += 8;
+       return {
+         l: cF >> (IF -= FF) & (1 << FF) - 1,
+         c: cF,
+         lc: IF
+       }
+     }
+ ... (160 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L31-L55` → after: `L388-L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L388-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/667.js#L388-L529) · [Before (L31-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/667.js#L31-L55)

```diff
-       if (Gs.id_length + xs > ds.length) return void fs.d.Error("Unable to load TGA file - Not enough data");
-       xs += Gs.id_length;
-       let Xs, rs = !1,
-         Es = !1,
-         qs = !1;
-       switch (Gs.image_type) {
-         case 9:
-           rs = !0;
-         case 1:
-           Es = !0;
-           break;
-         case 10:
-           rs = !0;
-         case 2:
-           break;
-         case 11:
- ... (9 more removed lines; see GitHub link above)
+       return cF > 32767 ? cF - 65536 : cF
+     }
+ 
+     function gF(FF, cF) {
+       const IF = EF(FF),
+         KF = EF(cF),
+         sF = IF + (1 & KF) + (KF >> 1);
+       return {
+         a: sF,
+         b: sF - KF
+       }
+     }
+ 
+     function WF(FF, cF) {
+       const IF = wF(FF),
+         KF = wF(cF),
+ ... (126 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L57-L69` → after: `L531-L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L531-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/667.js#L531-L616) · [Before (L57-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/667.js#L57-L69)

```diff
-         let Gs = 0;
-         const Ys = new Uint8Array(Ns);
-         for (; xs < Ks && Gs < Ks;)
-           if (ss = ds[xs++], fs = 1 + (127 & ss), 128 & ss) {
-             for (Bs = 0; Bs < Ns; ++Bs) Ys[Bs] = ds[xs++];
-             for (Bs = 0; Bs < fs; ++Bs) Xs.set(Ys, Gs + Bs * Ns);
-             Gs += Ns * fs
-           } else {
-             for (fs *= Ns, Bs = 0; Bs < fs; ++Bs) Xs[Gs + Bs] = ds[xs++];
-             Gs += fs
-           }
-       } else Xs = ds.subarray(xs, xs + (Es ? Gs.width * Gs.height : Ks));
-       switch ((48 & Gs.flags) >> 4) {
+       let AF = 0;
+       const uF = new Array(FF.channels);
+       for (let oF = 0; oF < FF.channels; oF++) uF[oF] = {}, uF[oF].start = AF, uF[oF].end = uF[oF].start, uF[oF].nx = FF.width, uF[oF].ny = FF.lines, uF[oF].size = FF.type, AF += uF[oF].nx * uF[oF].ny * uF[oF].size;
+       const iF = DF(cF, IF),
+         bF = DF(cF, IF);
+       if (bF >= kF) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
+       if (iF <= bF)
+         for (let oF = 0; oF < bF - iF + 1; oF++) sF[oF + iF] = eF(cF, IF);
+       const rF = new Uint16Array(GF),
+         QF = function(FF, cF) {
+           let IF = 0;
+           for (let sF = 0; sF < GF; ++sF)(0 == sF || FF[sF >> 3] & 1 << (7 & sF)) && (cF[IF++] = sF);
+           const KF = IF - 1;
+           for (; IF < GF;) cF[IF++] = 0;
+           return KF
+         }(sF, rF),
+ ... (70 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L71-L157` → after: `L618-L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L618-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/667.js#L618-L720) · [Before (L71-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/667.js#L71-L157)

```diff
-         case 2:
-           Ls = 0, Fs = 1, ps = Gs.width, Vs = 0, is = 1, Os = Gs.height;
-           break;
-         case 0:
-           Ls = 0, Fs = 1, ps = Gs.width, Vs = Gs.height - 1, is = -1, Os = -1;
-           break;
-         case 3:
-           Ls = Gs.width - 1, Fs = -1, ps = -1, Vs = 0, is = 1, Os = Gs.height;
-           break;
-         case 1:
-           Ls = Gs.width - 1, Fs = -1, ps = -1, Vs = Gs.height - 1, is = -1, Os = -1
-       }
-       const us = "_getImageData" + (qs ? "Grey" : "") + Gs.pixel_size + "bits",
-         gs = Ys[us](Gs, ws, Xs, Vs, is, Os, Ls, Fs, ps);
-       ss.IK()._uploadDataToTextureDirectly(ss, gs)
-     }
- ... (71 more removed lines; see GitHub link above)
+           throw new Error(tF[FF.compression] + " is unsupported")
+       }
+       sF.scanlineBlockSize = sF.lines;
+       const AF = {};
+       for (const iF of FF.channels) switch (iF.name) {
+         case "R":
+         case "G":
+         case "B":
+         case "A":
+         case "Y":
+           AF[iF.name] = !0, sF.type = iF.pixelType
+       }
+       let uF = !1;
+       if (AF.R && AF.G && AF.B && AF.A) sF.outputChannels = 4, sF.decodeChannels = {
+         R: 0,
+         G: 1,
+ ... (87 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L162-L163` → after: `L725-L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L725-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/667.js#L725-L726) · [Before (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/667.js#L162-L163)

```diff
-       loadCubeData() {
-         throw ".env not supported in Cube."
+       loadCubeData(FF, cF, IF, KF, sF) {
+         throw ".exr not supported in Cube."
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L166-L169` → after: `L729-L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L729-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/667.js#L729-L743) · [Before (L166-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/667.js#L166-L169)

```diff
-         const fs = new Uint8Array(ss.buffer, ss.byteOffset, ss.byteLength),
-           Ys = Bs(fs);
-         xs(Ys.width, Ys.height, ds.generateMipMaps, !1, (() => {
-           Gs(ds, fs)
+         const sF = new DataView(FF.buffer),
+           AF = {
+             value: 0
+           },
+           uF = yF(sF, AF);
+         bc(uF, sF, AF, ic.DefaultOutputType).then((FF => {
+           oc(FF, uF, sF, AF);
+           const KF = uF.dataWindow.xMax - uF.dataWindow.xMin + 1,
+             iF = uF.dataWindow.yMax - uF.dataWindow.yMin + 1;
+           IF(KF, iF, cF.generateMipMaps, !1, (() => {
+             const IF = cF.gY();
+             cF.format = uF.format, cF.type = FF.textureType, cF.invertY = !1, cF._gammaSpace = !uF.linearSpace, FF.byteArray && IF._uploadDataToTextureDirectly(cF, FF.byteArray, 0, 0, void 0, !0)
+           }))
+         })).catch((FF => {
+           KF.e.Error("Failed to load EXR texture: ", FF)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/668.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/preprod.bloxd.io/chunks/js/668.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/668.js` (Changed code · before: `L4` → after: `L4-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6a) · [After (L4-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/668.js#L4-L44) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/668.js#L4)

```diff
-   56757: (ss, ds, xs) => {
+   56875: (FF, cF, IF) => {
+     IF.d(cF, {
+       d: () => uF
+     });
+     var KF = IF(43316);
+     const sF = "bumpVertex",
+       AF = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL)\nvec3 tbnNormal=normalize(normalUpdated);vec3 tbnTangent=normalize(tangentUpdated.xyz);vec3 tbnBitangent=cross(tbnNormal,tbnTangent)*tang … [truncated]
+     KF.e.IncludesShadersStore[sF] || (KF.e.IncludesShadersStore[sF] = AF);
+     const uF = {
+       name: sF,
+       shader: AF
+     }
+   },
+   56771: (FF, cF, IF) => {
+     IF.d(cF, {
+       c: () => uF
+ ... (25 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/668.js` (Changed code · before: `L6-L7` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6aR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6a) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/668.js#L46) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/668.js#L6-L7)

```diff
-       ReadExrDataAsync: () => Nj,
-       _ExrTextureLoader: () => qj
+       defaultVertexShader: () => wF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/668.js` (Changed code · before: `L9-L771` → after: `L48-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6aR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6a) · [After (L48-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/668.js#L48-L104) · [Before (L9-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/668.js#L9-L771)

```diff
-     var fs = xs(42004),
-       Bs = xs(40301),
-       Gs = xs(43787);
-     const Ys = 4,
-       Xs = 4,
-       rs = 1,
-       Es = 2,
-       qs = 8,
-       Ns = 65536,
-       Ks = Ns >> 3,
-       ws = 14,
-       Ls = 65537,
-       Vs = 1 << ws,
-       Fs = Vs - 1,
-       is = 59,
-       Os = 63,
- ... (747 more removed lines; see GitHub link above)
+     var KF = IF(43316),
+       sF = IF(56699);
+     const AF = "defaultVertexDeclaration",
+       uF = "uniform mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nuniform mat4 view;\n#ifdef DIFFUSE\nuniform mat4 diffuseMatrix;uniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform mat4 ambientMatrix;uniform vec2 vAmbientInfos;\n#endif\n#ifdef O … [truncated]
+     KF.e.IncludesShadersStore[AF] || (KF.e.IncludesShadersStore[AF] = uF);
+     const iF = {
+       name: AF,
+       shader: uF
+     };
+     var bF = IF(56707),
+       oF = IF(56716),
+       rF = IF(56724),
+       GF = IF(56730),
+       kF = IF(56738),
+       QF = IF(56746),
+       YF = IF(56751),
+ ... (41 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/669.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/preprod.bloxd.io/chunks/js/669.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93)

#### 1. `bundles/preprod.bloxd.io/chunks/js/669.js` (Changed code · before: `L4-L101` → after: `L4-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93) · [After (L4-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/669.js#L4-L401) · [Before (L4-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/669.js#L4-L101)

```diff
-   56910: (ss, ds, xs) => {
-     xs.d(ds, {
-       e: () => Ys
-     });
-     var fs = xs(43583);
-     const Bs = "bumpVertex",
-       Gs = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL)\nvec3 tbnNormal=normalize(normalUpdated);vec3 tbnTangent=normalize(tangentUpdated.xyz);vec3 tbnBitangent=cross(tbnNormal,tbnTangent)*tang … [truncated]
-     fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
-     const Ys = {
-       name: Bs,
-       shader: Gs
-     }
-   },
-   56834: (ss, ds, xs) => {
-     xs.d(ds, {
-       c: () => Ys
- ... (82 more removed lines; see GitHub link above)
+   56846: (FF, cF, IF) => {
+     IF.d(cF, {
+       c: () => uF
+     });
+     var KF = IF(43316);
+     const sF = "bakedVertexAnimation",
+       AF = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
+     KF.e.IncludesShadersStore[sF] || (KF.e.IncludesShadersStore[sF] = AF);
+     const uF = {
+       name: sF,
+       shader: AF
+     }
+   },
+   56751: (FF, cF, IF) => {
+     IF.d(cF, {
+       d: () => uF
+ ... (382 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/670.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/preprod.bloxd.io/chunks/js/670.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/670.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/670.js#L4)

```diff
-   56886: (ss, ds, xs) => {
+   56909: (FF, cF, IF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L6-L19` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/670.js#L6) · [Before (L6-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/670.js#L6-L19)

```diff
-       b: () => Ys
-     });
-     var fs = xs(43583);
-     const Bs = "bakedVertexAnimation",
-       Gs = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
-     fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
-     const Ys = {
-       name: Bs,
-       shader: Gs
-     }
-   },
-   56806: (ss, ds, xs) => {
-     xs.d(ds, {
-       b: () => Ys
+       c: () => uF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L21-L24` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/670.js#L8-L11) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/670.js#L21-L24)

```diff
-     var fs = xs(43583);
-     const Bs = "bakedVertexAnimationDeclaration",
-       Gs = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
-     fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
+     var KF = IF(43316);
+     const sF = "decalFragmentDeclaration",
+       AF = "#ifdef DECAL\nuniform vec4 vDecalInfos;\n#endif\n";
+     KF.e.IncludesShadersStore[sF] || (KF.e.IncludesShadersStore[sF] = AF);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L30` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/670.js#L17) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/670.js#L30)

```diff
-   56804: (ss, ds, xs) => {
+   57042: (FF, cF, IF) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L34-L50` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/670.js#L21-L24) · [Before (L34-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/670.js#L34-L50)

```diff
-     var fs = xs(43583);
-     const Bs = "bonesDeclaration",
-       Gs = "#if NUM_BONE_INFLUENCERS>0\nattribute vec4 matricesIndices;attribute vec4 matricesWeights;\n#if NUM_BONE_INFLUENCERS>4\nattribute vec4 matricesIndicesExtra;attribute vec4 matricesWeightsExtra;\n#endif\n#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#ifdef BONETEXTURE\nunifor … [truncated]
-     fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
-     const Ys = {
-       name: Bs,
-       shader: Gs
-     }
-   },
-   56883: (ss, ds, xs) => {
-     xs.d(ds, {
-       b: () => Ys
-     });
-     var fs = xs(43583);
-     const Bs = "bonesVertex",
-       Gs = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nmat4 influence;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,matricesIndices[0])*matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluence+=readMatrixFromRawSampler(boneSampler … [truncated]
- ... (1 more removed lines; see GitHub link above)
+     var KF = IF(43316);
+     const sF = "depthPrePass",
+       AF = "#ifdef DEPTHPREPASS\ngl_FragColor=vec4(0.,0.,0.,1.0);return;\n#endif\n";
+     KF.e.IncludesShadersStore[sF] || (KF.e.IncludesShadersStore[sF] = AF);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L56-L69` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/670.js#L30) · [Before (L56-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/670.js#L56-L69)

```diff
-   56918: (ss, ds, xs) => {
-     xs.d(ds, {
-       b: () => Ys
-     });
-     var fs = xs(43583);
-     const Bs = "clipPlaneVertex",
-       Gs = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
-     fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
-     const Ys = {
-       name: Bs,
-       shader: Gs
-     }
-   },
-   56836: (ss, ds, xs) => {
+   56936: (FF, cF, IF) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L73-L76` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/670.js#L34-L37) · [Before (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/670.js#L73-L76)

```diff
-     var fs = xs(43583);
-     const Bs = "clipPlaneVertexDeclaration",
-       Gs = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
-     fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
+     var KF = IF(43316);
+     const sF = "lightFragmentDeclaration",
+       AF = "#ifdef LIGHT{X}\nuniform vec4 vLightData{X};uniform vec4 vLightDiffuse{X};\n#ifdef SPECULARTERM\nuniform vec4 vLightSpecular{X};\n#else\nvec4 vLightSpecular{X}=vec4(0.);\n#endif\n#ifdef SHADOW{X}\n#ifdef SHADOWCSM{X}\nuniform mat4 lightMatrix{X}[SHADOWCSMNUM_CASCADES{ … [truncated]
+     KF.e.IncludesShadersStore[sF] || (KF.e.IncludesShadersStore[sF] = AF);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L82` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/670.js#L43) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/670.js#L82)

```diff
-   56770: (ss, ds, xs) => {
+   56945: (FF, cF, IF) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L86-L102` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/670.js#L47-L50) · [Before (L86-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/670.js#L86-L102)

```diff
-     var fs = xs(43583);
-     const Bs = "decalVertexDeclaration",
-       Gs = "#ifdef DECAL\nuniform vec4 vDecalInfos;uniform mat4 decalMatrix;\n#endif\n";
-     fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
-     const Ys = {
-       name: Bs,
-       shader: Gs
-     }
-   },
-   56920: (ss, ds, xs) => {
-     xs.d(ds, {
-       d: () => Ys
-     });
-     var fs = xs(43583);
-     const Bs = "fogVertex",
-       Gs = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
- ... (1 more removed lines; see GitHub link above)
+     var KF = IF(43316);
+     const sF = "lightUboDeclaration",
+       AF = "#ifdef LIGHT{X}\nuniform Light{X}\n{vec4 vLightData;vec4 vLightDiffuse;vec4 vLightSpecular;\n#ifdef SPOTLIGHT{X}\nvec4 vLightDirection;vec4 vLightFalloff;\n#elif defined(POINTLIGHT{X})\nvec4 vLightFalloff;\n#elif defined(HEMILIGHT{X})\nvec3 vLightGround;\n#elif define … [truncated]
+     KF.e.IncludesShadersStore[sF] || (KF.e.IncludesShadersStore[sF] = AF);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L108-L147` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/670.js#L56) · [Before (L108-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/670.js#L108-L147)

```diff
-   56842: (ss, ds, xs) => {
-     xs.d(ds, {
-       d: () => Ys
-     });
-     var fs = xs(43583);
-     const Bs = "fogVertexDeclaration",
-       Gs = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
-     fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
-     const Ys = {
-       name: Bs,
-       shader: Gs
-     }
-   },
-   56798: (ss, ds, xs) => {
-     xs.d(ds, {
-       d: () => Ys
- ... (24 more removed lines; see GitHub link above)
+   56954: (FF, cF, IF) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L151-L154` → after: `L60-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/670.js#L60-L63) · [Before (L151-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/670.js#L151-L154)

```diff
-     var fs = xs(43583);
-     const Bs = "instancesVertex",
-       Gs = "#ifdef INSTANCES\nmat4 finalWorld=mat4(world0,world1,world2,world3);\n#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)\nmat4 finalPreviousWorld=mat4(previousWorld0,previousWorld1,\npreviousWorld2,previo … [truncated]
-     fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
+     var KF = IF(43316);
+     const sF = "ltcHelperFunctions",
+       AF = "vec2 LTCUv( const in vec3 N,const in vec3 V,const in float roughness ) {const float LUTSIZE=64.0;const float LUTSCALE=( LUTSIZE-1.0 )/LUTSIZE;const float LUTBIAS=0.5/LUTSIZE;float dotNV=saturate( dot( N,V ) );vec2 uv=vec2( roughness,sqrt( 1.0-dotNV ) );uv=uv*LUTSCALE+ … [truncated]
+     KF.e.IncludesShadersStore[sF] || (KF.e.IncludesShadersStore[sF] = AF);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L160-L173` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/670.js#L69) · [Before (L160-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/670.js#L160-L173)

```diff
-   56845: (ss, ds, xs) => {
-     xs.d(ds, {
-       e: () => Ys
-     });
-     var fs = xs(43583);
-     const Bs = "lightVxFragmentDeclaration",
-       Gs = "#ifdef LIGHT{X}\nuniform vec4 vLightData{X};uniform vec4 vLightDiffuse{X};\n#ifdef SPECULARTERM\nuniform vec4 vLightSpecular{X};\n#else\nvec4 vLightSpecular{X}=vec4(0.);\n#endif\n#ifdef SHADOW{X}\n#ifdef SHADOWCSM{X}\nuniform mat4 lightMatrix{X}[SHADOWCSMNUM_CASCADES{ … [truncated]
-     fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
-     const Ys = {
-       name: Bs,
-       shader: Gs
-     }
-   },
-   56847: (ss, ds, xs) => {
+   56763: (FF, cF, IF) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L177-L216` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/670.js#L73) · [Before (L177-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/670.js#L177-L216)

```diff
-     var fs = xs(43583);
-     const Bs = "lightVxUboDeclaration",
-       Gs = "#ifdef LIGHT{X}\nuniform Light{X}\n{vec4 vLightData;vec4 vLightDiffuse;vec4 vLightSpecular;\n#ifdef SPOTLIGHT{X}\nvec4 vLightDirection;vec4 vLightFalloff;\n#elif defined(POINTLIGHT{X})\nvec4 vLightFalloff;\n#elif defined(HEMILIGHT{X})\nvec3 vLightGround;\n#elif define … [truncated]
-     fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
-     const Ys = {
-       name: Bs,
-       shader: Gs
-     }
-   },
-   56856: (ss, ds, xs) => {
-     xs.d(ds, {
-       b: () => Ys
-     });
-     var fs = xs(43583);
-     const Bs = "logDepthDeclaration",
-       Gs = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
- ... (24 more removed lines; see GitHub link above)
+     var KF = IF(43316);
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L219` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/670.js#L76) · [Before (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/670.js#L219)

```diff
-     fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
+     KF.e.IncludesShadersStore[sF] || (KF.e.IncludesShadersStore[sF] = AF);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L225` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/670.js#L82) · [Before (L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/670.js#L225)

```diff
-   56784: (ss, ds, xs) => {
+   56716: (FF, cF, IF) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L227` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/670.js#L84) · [Before (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/670.js#L227)

```diff
-       e: () => Ys
+       c: () => uF
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L229` → after: `L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/670.js#L86) · [Before (L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/670.js#L229)

```diff
-     var fs = xs(43583);
+     var KF = IF(43316);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L232` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/670.js#L89) · [Before (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/670.js#L232)

```diff
-     fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
+     KF.e.IncludesShadersStore[sF] || (KF.e.IncludesShadersStore[sF] = AF);
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L238` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/670.js#L95) · [Before (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/670.js#L238)

```diff
-   56871: (ss, ds, xs) => {
+   56927: (FF, cF, IF) => {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L242-L258` → after: `L99-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L99-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/670.js#L99-L102) · [Before (L242-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/670.js#L242-L258)

```diff
-     var fs = xs(43583);
-     const Bs = "morphTargetsVertex",
-       Gs = "#ifdef MORPHTARGETS\n#ifdef MORPHTARGETS_TEXTURE\n#if {X}==0\nfor (int i=0; i<NUM_MORPH_INFLUENCERS; i++) {if (float(i)>=morphTargetCount) break;vertexID=float(gl_VertexID)*morphTargetTextureInfo.x;\n#ifdef MORPHTARGETS_POSITION\npositionUpdated+=(readVector3FromRawSa … [truncated]
-     fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
-     const Ys = {
-       name: Bs,
-       shader: Gs
-     }
-   },
-   56852: (ss, ds, xs) => {
-     xs.d(ds, {
-       c: () => Ys
-     });
-     var fs = xs(43583);
-     const Bs = "morphTargetsVertexDeclaration",
-       Gs = "#ifdef MORPHTARGETS\n#ifndef MORPHTARGETS_TEXTURE\n#ifdef MORPHTARGETS_POSITION\nattribute vec3 position{X};\n#endif\n#ifdef MORPHTARGETS_NORMAL\nattribute vec3 normal{X};\n#endif\n#ifdef MORPHTARGETS_TANGENT\nattribute vec3 tangent{X};\n#endif\n#ifdef MORPHTARGETS_UV … [truncated]
- ... (1 more removed lines; see GitHub link above)
+     var KF = IF(43316);
+     const sF = "oitDeclaration",
+       AF = "#ifdef ORDER_INDEPENDENT_TRANSPARENCY\n#extension GL_EXT_draw_buffers : require\nlayout(location=0) out vec2 depth; \nlayout(location=1) out vec4 frontColor;layout(location=2) out vec4 backColor;\n#define MAX_DEPTH 99999.0\nhighp vec4 gl_FragColor;uniform sampler2D oi … [truncated]
+     KF.e.IncludesShadersStore[sF] || (KF.e.IncludesShadersStore[sF] = AF);
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L264` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/670.js#L108) · [Before (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/670.js#L264)

```diff
-   56864: (ss, ds, xs) => {
+   57067: (FF, cF, IF) => {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L268-L271` → after: `L112-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L112-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/670.js#L112-L115) · [Before (L268-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/670.js#L268-L271)

```diff
-     var fs = xs(43583);
-     const Bs = "morphTargetsVertexGlobal",
-       Gs = "#ifdef MORPHTARGETS\n#ifdef MORPHTARGETS_TEXTURE\nfloat vertexID;\n#endif\n#endif\n";
-     fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
+     var KF = IF(43316);
+     const sF = "oitFragment",
+       AF = "#ifdef ORDER_INDEPENDENT_TRANSPARENCY\nfloat fragDepth=gl_FragCoord.z; \n#ifdef ORDER_INDEPENDENT_TRANSPARENCY_16BITS\nuint halfFloat=packHalf2x16(vec2(fragDepth));vec2 full=unpackHalf2x16(halfFloat);fragDepth=full.x;\n#endif\nivec2 fragCoord=ivec2(gl_FragCoord.xy);ve … [truncated]
+     KF.e.IncludesShadersStore[sF] || (KF.e.IncludesShadersStore[sF] = AF);
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L277-L303` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/670.js#L121) · [Before (L277-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/670.js#L277-L303)

```diff
-   56849: (ss, ds, xs) => {
-     xs.d(ds, {
-       e: () => Ys
-     });
-     var fs = xs(43583);
-     const Bs = "morphTargetsVertexGlobalDeclaration",
-       Gs = "#ifdef MORPHTARGETS\nuniform float morphTargetInfluences[NUM_MORPH_INFLUENCERS];\n#ifdef MORPHTARGETS_TEXTURE \nuniform float morphTargetTextureIndices[NUM_MORPH_INFLUENCERS];uniform vec3 morphTargetTextureInfo;uniform highp sampler2DArray morphTargets;vec3 readVector … [truncated]
-     fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
-     const Ys = {
-       name: Bs,
-       shader: Gs
-     }
-   },
-   56889: (ss, ds, xs) => {
-     xs.d(ds, {
-       c: () => Ys
- ... (11 more removed lines; see GitHub link above)
+   56982: (FF, cF, IF) => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L307-L310` → after: `L125-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L125-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/670.js#L125-L128) · [Before (L307-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/670.js#L307-L310)

```diff
-     var fs = xs(43583);
-     const Bs = "prePassVertexDeclaration",
-       Gs = "#ifdef PREPASS\n#ifdef PREPASS_LOCAL_POSITION\nvarying vec3 vPosition;\n#endif\n#ifdef PREPASS_DEPTH\nvarying vec3 vViewPos;\n#endif\n#ifdef PREPASS_NORMALIZED_VIEW_DEPTH\nvarying float vNormViewDepth;\n#endif\n#if defined(PREPASS_VELOCITY) || defined(PREPASS_VELOCITY … [truncated]
-     fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
+     var KF = IF(43316);
+     const sF = "reflectionFunction",
+       AF = "vec3 computeFixedEquirectangularCoords(vec4 worldPos,vec3 worldNormal,vec3 direction)\n{float lon=atan(direction.z,direction.x);float lat=acos(direction.y);vec2 sphereCoords=vec2(lon,lat)*RECIPROCAL_PI2*2.0;float s=sphereCoords.x*0.5+0.5;float t=sphereCoords.y;return  … [truncated]
+     KF.e.IncludesShadersStore[sF] || (KF.e.IncludesShadersStore[sF] = AF);
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L316` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/670.js#L134) · [Before (L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/670.js#L316)

```diff
-   56826: (ss, ds, xs) => {
+   56974: (FF, cF, IF) => {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L320-L323` → after: `L138-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L138-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/670.js#L138-L141) · [Before (L320-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/670.js#L320-L323)

```diff
-     var fs = xs(43583);
-     const Bs = "samplerVertexDeclaration",
-       Gs = "#if defined(_DEFINENAME_) && _DEFINENAME_DIRECTUV==0\nvarying vec2 v_VARYINGNAME_UV;\n#endif\n";
-     fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
+     var KF = IF(43316);
+     const sF = "samplerFragmentDeclaration",
+       AF = "#ifdef _DEFINENAME_\n#if _DEFINENAME_DIRECTUV==1\n#define v_VARYINGNAME_UV vMainUV1\n#elif _DEFINENAME_DIRECTUV==2\n#define v_VARYINGNAME_UV vMainUV2\n#elif _DEFINENAME_DIRECTUV==3\n#define v_VARYINGNAME_UV vMainUV3\n#elif _DEFINENAME_DIRECTUV==4\n#define v_VARYINGNAM … [truncated]
+     KF.e.IncludesShadersStore[sF] || (KF.e.IncludesShadersStore[sF] = AF);
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L329` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/670.js#L147) · [Before (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/670.js#L329)

```diff
-   56905: (ss, ds, xs) => {
+   56707: (FF, cF, IF) => {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L333-L346` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/670.js#L151) · [Before (L333-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/670.js#L333-L346)

```diff
-     var fs = xs(43583);
-     const Bs = "samplerVertexImplementation",
-       Gs = "#if defined(_DEFINENAME_) && _DEFINENAME_DIRECTUV==0\nif (v_INFONAME_==0.)\n{v_VARYINGNAME_UV=vec2(_MATRIXNAME_Matrix*vec4(uvUpdated,1.0,0.0));}\n#ifdef UV2\nelse if (v_INFONAME_==1.)\n{v_VARYINGNAME_UV=vec2(_MATRIXNAME_Matrix*vec4(uv2Updated,1.0,0.0));}\n#endif\n#ifd … [truncated]
-     fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
-     const Ys = {
-       name: Bs,
-       shader: Gs
-     }
-   },
-   56779: (ss, ds, xs) => {
-     xs.d(ds, {
-       e: () => Ys
-     });
-     var fs = xs(43583);
+     var KF = IF(43316);
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L349` → after: `L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/670.js#L154) · [Before (L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/670.js#L349)

```diff
-     fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
+     KF.e.IncludesShadersStore[sF] || (KF.e.IncludesShadersStore[sF] = AF);
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L355-L368` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/670.js#L160) · [Before (L355-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/670.js#L355-L368)

```diff
-   56924: (ss, ds, xs) => {
-     xs.d(ds, {
-       c: () => Ys
-     });
-     var fs = xs(43583);
-     const Bs = "shadowsVertex",
-       Gs = "#ifdef SHADOWS\n#if defined(SHADOWCSM{X})\nvPositionFromCamera{X}=view*worldPos;for (int i=0; i<SHADOWCSMNUM_CASCADES{X}; i++) {vPositionFromLight{X}[i]=lightMatrix{X}[i]*worldPos;\n#ifdef USE_REVERSE_DEPTHBUFFER\nvDepthMetric{X}[i]=(-vPositionFromLight{X}[i].z+light{ … [truncated]
-     fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
-     const Ys = {
-       name: Bs,
-       shader: Gs
-     }
-   },
-   56795: (ss, ds, xs) => {
+   56970: (FF, cF, IF) => {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L372-L375` → after: `L164-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L164-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/670.js#L164-L167) · [Before (L372-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/670.js#L372-L375)

```diff
-     var fs = xs(43583);
-     const Bs = "uvAttributeDeclaration",
-       Gs = "#ifdef UV{X}\nattribute vec2 uv{X};\n#endif\n";
-     fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
+     var KF = IF(43316);
+     const sF = "shadowsFragmentFunctions",
+       AF = "#ifdef SHADOWS\n#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)\n#define TEXTUREFUNC(s,c,l) texture2DLodEXT(s,c,l)\n#else\n#define TEXTUREFUNC(s,c,b) texture2D(s,c,b)\n#endif\n#ifndef SHADOWFLOAT\nfloat unpack(vec4 color)\n{const vec4 bit_shift=vec4(1.0/(255 … [truncated]
+     KF.e.IncludesShadersStore[sF] || (KF.e.IncludesShadersStore[sF] = AF);
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L381` → after: `L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/670.js#L173) · [Before (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/670.js#L381)

```diff
-   56897: (ss, ds, xs) => {
+   56999: (FF, cF, IF) => {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L383-L396` → after: `L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/670.js#L175) · [Before (L383-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/670.js#L383-L396)

```diff
-       e: () => Ys
-     });
-     var fs = xs(43583);
-     const Bs = "uvVariableDeclaration",
-       Gs = "#if !defined(UV{X}) && defined(MAINUV{X})\nvec2 uv{X}=vec2(0.,0.);\n#endif\n#ifdef MAINUV{X}\nvMainUV{X}=uv{X};\n#endif\n";
-     fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
-     const Ys = {
-       name: Bs,
-       shader: Gs
-     }
-   },
-   56926: (ss, ds, xs) => {
-     xs.d(ds, {
-       c: () => Ys
+       b: () => uF
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L398-L401` → after: `L177-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L177-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/670.js#L177-L180) · [Before (L398-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/670.js#L398-L401)

```diff
-     var fs = xs(43583);
-     const Bs = "vertexColorMixing",
-       Gs = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvColor=vec4(1.0);\n#ifdef VERTEXCOLOR\n#ifdef VERTEXALPHA\nvColor*=colorUpdated;\n#else\nvColor.rgb*=colorUpdated.rgb;\n#endif\n#endif\n#ifdef INSTANCESCOLOR\nvColor*=instanceColor;\n#endif\n#e … [truncated]
-     fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
+     var KF = IF(43316);
+     const sF = "textureRepetitionFunctions",
+       AF = "#if TEXTURE_REPETITION_MODE>0\nvec4 _texRepHash4(vec2 p) {return fract(sin(vec4(\n1.0+dot(p,vec2(37.0,17.0)),\n2.0+dot(p,vec2(11.0,47.0)),\n3.0+dot(p,vec2(41.0,29.0)),\n4.0+dot(p,vec2(23.0,31.0))\n))*103.0);}\n#endif\n#if TEXTURE_REPETITION_MODE==1\nvec4 _texRepSample … [truncated]
+     KF.e.IncludesShadersStore[sF] || (KF.e.IncludesShadersStore[sF] = AF);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/671.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/preprod.bloxd.io/chunks/js/671.js` (37 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59)

#### 1. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/671.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/671.js#L4)

```diff
-   56946: (ss, ds, xs) => {
+   57036: (FF, cF, IF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/671.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/671.js#L6)

```diff
-       d: () => Ys
+       c: () => uF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/671.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/671.js#L8-L11)

```diff
-     var fs = xs(43583);
-     const Bs = "decalFragmentDeclaration",
-       Gs = "#ifdef DECAL\nuniform vec4 vDecalInfos;\n#endif\n";
-     fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
+     var KF = IF(43316);
+     const sF = "bumpFragment",
+       AF = "vec2 uvOffset=vec2(0.0,0.0);\n#if defined(BUMP) || defined(PARALLAX) || defined(DETAIL)\n#ifdef NORMALXYSCALE\nfloat normalScale=1.0;\n#elif defined(BUMP)\nfloat normalScale=vBumpInfos.y;\n#else\nfloat normalScale=1.0;\n#endif\n#if defined(TANGENT) && defined(NORMAL)\ … [truncated]
+     KF.e.IncludesShadersStore[sF] || (KF.e.IncludesShadersStore[sF] = AF);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/671.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/671.js#L17)

```diff
-   57064: (ss, ds, xs) => {
+   57011: (FF, cF, IF) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/671.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/671.js#L19)

```diff
-       b: () => Ys
+       e: () => uF
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L21-L24` → after: `L21-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L21-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/671.js#L21-L25) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/671.js#L21-L24)

```diff
-     var fs = xs(43583);
-     const Bs = "depthPrePass",
-       Gs = "#ifdef DEPTHPREPASS\ngl_FragColor=vec4(0.,0.,0.,1.0);return;\n#endif\n";
-     fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
+     var KF = IF(43316);
+     IF(56974);
+     const sF = "bumpFragmentFunctions",
+       AF = "#if defined(BUMP)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,BUMP,_VARYINGNAME_,Bump,_SAMPLERNAME_,bump)\n#endif\n#if defined(DETAIL)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,DETAIL,_VARYINGNAME_,Detail,_SAMPLERNAME_,detail)\n#endif\n#if defined(BUMP … [truncated]
+     KF.e.IncludesShadersStore[sF] || (KF.e.IncludesShadersStore[sF] = AF);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L30` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/671.js#L31) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/671.js#L30)

```diff
-   56970: (ss, ds, xs) => {
+   57003: (FF, cF, IF) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L32` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/671.js#L33) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/671.js#L32)

```diff
-       b: () => Ys
+       c: () => uF
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L34-L37` → after: `L35-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L35-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/671.js#L35-L38) · [Before (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/671.js#L34-L37)

```diff
-     var fs = xs(43583);
-     const Bs = "lightFragmentDeclaration",
-       Gs = "#ifdef LIGHT{X}\nuniform vec4 vLightData{X};uniform vec4 vLightDiffuse{X};\n#ifdef SPECULARTERM\nuniform vec4 vLightSpecular{X};\n#else\nvec4 vLightSpecular{X}=vec4(0.);\n#endif\n#ifdef SHADOW{X}\n#ifdef SHADOWCSM{X}\nuniform mat4 lightMatrix{X}[SHADOWCSMNUM_CASCADES{ … [truncated]
-     fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
+     var KF = IF(43316);
+     const sF = "bumpFragmentMainFunctions",
+       AF = "#ifndef TEXRD_DEFINED\n#define TEXRD(s,uv) texture2D(s,uv)\n#define TEXRD_DEFINED\n#endif\n#if defined(BUMP) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC) || defined(DETAIL)\n#if defined(TANGENT) && defined(NORMAL) \nvarying mat3 vTBN;\n#endif\n#ifdef OBJECTSPACE … [truncated]
+     KF.e.IncludesShadersStore[sF] || (KF.e.IncludesShadersStore[sF] = AF);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L43` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/671.js#L44) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/671.js#L43)

```diff
-   56975: (ss, ds, xs) => {
+   57028: (FF, cF, IF) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L47-L50` → after: `L48-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/671.js#L48-L51) · [Before (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/671.js#L47-L50)

```diff
-     var fs = xs(43583);
-     const Bs = "lightUboDeclaration",
-       Gs = "#ifdef LIGHT{X}\nuniform Light{X}\n{vec4 vLightData;vec4 vLightDiffuse;vec4 vLightSpecular;\n#ifdef SPOTLIGHT{X}\nvec4 vLightDirection;vec4 vLightFalloff;\n#elif defined(POINTLIGHT{X})\nvec4 vLightFalloff;\n#elif defined(HEMILIGHT{X})\nvec3 vLightGround;\n#elif define … [truncated]
-     fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
+     var KF = IF(43316);
+     const sF = "clipPlaneFragment",
+       AF = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
+     KF.e.IncludesShadersStore[sF] || (KF.e.IncludesShadersStore[sF] = AF);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L56` → after: `L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/671.js#L57) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/671.js#L56)

```diff
-   56982: (ss, ds, xs) => {
+   57014: (FF, cF, IF) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L60-L63` → after: `L61-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L61-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/671.js#L61-L64) · [Before (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/671.js#L60-L63)

```diff
-     var fs = xs(43583);
-     const Bs = "ltcHelperFunctions",
-       Gs = "vec2 LTCUv( const in vec3 N,const in vec3 V,const in float roughness ) {const float LUTSIZE=64.0;const float LUTSCALE=( LUTSIZE-1.0 )/LUTSIZE;const float LUTBIAS=0.5/LUTSIZE;float dotNV=saturate( dot( N,V ) );vec2 uv=vec2( roughness,sqrt( 1.0-dotNV ) );uv=uv*LUTSCALE+ … [truncated]
-     fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
+     var KF = IF(43316);
+     const sF = "clipPlaneFragmentDeclaration",
+       AF = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
+     KF.e.IncludesShadersStore[sF] || (KF.e.IncludesShadersStore[sF] = AF);
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L69` → after: `L70-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L70-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/671.js#L70-L83) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/671.js#L69)

```diff
-   56822: (ss, ds, xs) => {
+   56738: (FF, cF, IF) => {
+     IF.d(cF, {
+       c: () => uF
+     });
+     var KF = IF(43316);
+     const sF = "helperFunctions",
+       AF = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     KF.e.IncludesShadersStore[sF] || (KF.e.IncludesShadersStore[sF] = AF);
+     const uF = {
+       name: sF,
+       shader: AF
+     }
+   },
+   56914: (FF, cF, IF) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L73-L76` → after: `L87-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L87-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/671.js#L87-L90) · [Before (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/671.js#L73-L76)

```diff
-     var fs = xs(43583);
-     const Bs = "mainUVVaryingDeclaration",
-       Gs = "#ifdef MAINUV{X}\nvarying vec2 vMainUV{X};\n#endif\n";
-     fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
+     var KF = IF(43316);
+     const sF = "objectIdFunctions",
+       AF = "highp vec4 encodeObjectId(highp float objectId) {\n#ifdef PREPASS_OBJECT_ID_R8\nreturn vec4(objectId/255.0,0.0,0.0,1.0);\n#else\nhighp float id=floor(objectId);highp vec3 encodedId=vec3(\nfloor(mod(id,16777216.0)/65536.0),\nfloor(mod(id,65536.0)/256.0),\nmod(id,256.0) … [truncated]
+     KF.e.IncludesShadersStore[sF] || (KF.e.IncludesShadersStore[sF] = AF);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L82` → after: `L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/671.js#L96) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/671.js#L82)

```diff
-   56784: (ss, ds, xs) => {
+   67527: (FF, cF, IF) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L84` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/671.js#L98) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/671.js#L84)

```diff
-       e: () => Ys
+       b: () => uF
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L86-L89` → after: `L100-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L100-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/671.js#L100-L103) · [Before (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/671.js#L86-L89)

```diff
-     var fs = xs(43583);
-     const Bs = "meshUboDeclaration",
-       Gs = "#ifdef WEBGL2\nuniform mat4 world;uniform float visibility;\n#else\nlayout(std140,column_major) uniform;uniform Mesh\n{mat4 world;float visibility;};\n#endif\n#define WORLD_UBO\n";
-     fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
+     var KF = IF(43316);
+     const sF = "openpbrDielectricReflectance",
+       AF = "struct ReflectanceParams\n{float F0;float F90;vec3 coloredF0;vec3 coloredF90;};\n#define pbr_inline\nReflectanceParams dielectricReflectance(\nin float insideIOR,in float outsideIOR,in vec3 specularColor,in float specularWeight\n)\n{ReflectanceParams outParams;float d … [truncated]
+     KF.e.IncludesShadersStore[sF] || (KF.e.IncludesShadersStore[sF] = AF);
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L95` → after: `L109-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L109-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/671.js#L109-L135) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/671.js#L95)

```diff
-   56963: (ss, ds, xs) => {
+   67535: (FF, cF, IF) => {
+     IF.d(cF, {
+       d: () => uF
+     });
+     var KF = IF(43316);
+     const sF = "openpbrGeometryInfo",
+       AF = "struct geometryInfoOutParams\n{float NdotV;float NdotVUnclamped;vec3 environmentBrdf;float horizonOcclusion;};struct geometryInfoAnisoOutParams\n{float NdotV;float NdotVUnclamped;vec3 environmentBrdf;float horizonOcclusion;float anisotropy;vec3 anisotropicTangent;vec3 … [truncated]
+     KF.e.IncludesShadersStore[sF] || (KF.e.IncludesShadersStore[sF] = AF);
+     const uF = {
+       name: sF,
+       shader: AF
+     }
+   },
+   67538: (FF, cF, IF) => {
+     IF.d(cF, {
+       c: () => uF
+ ... (11 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L99-L102` → after: `L139-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L139-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/671.js#L139-L142) · [Before (L99-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/671.js#L99-L102)

```diff
-     var fs = xs(43583);
-     const Bs = "oitDeclaration",
-       Gs = "#ifdef ORDER_INDEPENDENT_TRANSPARENCY\n#extension GL_EXT_draw_buffers : require\nlayout(location=0) out vec2 depth; \nlayout(location=1) out vec4 frontColor;layout(location=2) out vec4 backColor;\n#define MAX_DEPTH 99999.0\nhighp vec4 gl_FragColor;uniform sampler2D oi … [truncated]
-     fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
+     var KF = IF(43316);
+     const sF = "openpbrSubsurfaceLayerData",
+       AF = "float subsurface_weight=vSubsurfaceWeight;vec3 subsurface_color=vSubsurfaceColor.rgb;float subsurface_radius=vSubsurfaceRadius;vec3 subsurface_radius_scale=vSubsurfaceRadiusScale;float subsurface_scatter_anisotropy=clamp(vSubsurfaceScatterAnisotropy,-0.9999,0.9999);\n … [truncated]
+     KF.e.IncludesShadersStore[sF] || (KF.e.IncludesShadersStore[sF] = AF);
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L108` → after: `L148-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L148-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/671.js#L148-L161) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/671.js#L108)

```diff
-   57088: (ss, ds, xs) => {
+   67544: (FF, cF, IF) => {
+     IF.d(cF, {
+       d: () => uF
+     });
+     var KF = IF(43316);
+     const sF = "openpbrTransmissionLayerData",
+       AF = "float transmission_weight=vTransmissionWeight;vec3 transmission_color=vTransmissionColor.rgb;float transmission_depth=vTransmissionDepth;vec3 transmission_scatter=vTransmissionScatter.rgb;float transmission_scatter_anisotropy=clamp(vTransmissionScatterAnisotropy,-0.99 … [truncated]
+     KF.e.IncludesShadersStore[sF] || (KF.e.IncludesShadersStore[sF] = AF);
+     const uF = {
+       name: sF,
+       shader: AF
+     }
+   },
+   67311: (FF, cF, IF) => {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L112-L115` → after: `L165-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L165-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/671.js#L165-L168) · [Before (L112-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/671.js#L112-L115)

```diff
-     var fs = xs(43583);
-     const Bs = "oitFragment",
-       Gs = "#ifdef ORDER_INDEPENDENT_TRANSPARENCY\nfloat fragDepth=gl_FragCoord.z; \n#ifdef ORDER_INDEPENDENT_TRANSPARENCY_16BITS\nuint halfFloat=packHalf2x16(vec2(fragDepth));vec2 full=unpackHalf2x16(halfFloat);fragDepth=full.x;\n#endif\nivec2 fragCoord=ivec2(gl_FragCoord.xy);ve … [truncated]
-     fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
+     var KF = IF(43316);
+     const sF = "pbrBRDFFunctions",
+       AF = "#define FRESNEL_MAXIMUM_ON_ROUGH 0.25\n#define BRDF_DIFFUSE_MODEL_EON 0\n#define BRDF_DIFFUSE_MODEL_BURLEY 1\n#define BRDF_DIFFUSE_MODEL_LAMBERT 2\n#define BRDF_DIFFUSE_MODEL_LEGACY 3\n#define DIELECTRIC_SPECULAR_MODEL_GLTF 0\n#define DIELECTRIC_SPECULAR_MODEL_OPENPBR … [truncated]
+     KF.e.IncludesShadersStore[sF] || (KF.e.IncludesShadersStore[sF] = AF);
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L121` → after: `L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/671.js#L174) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/671.js#L121)

```diff
-   57004: (ss, ds, xs) => {
+   67335: (FF, cF, IF) => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L125` → after: `L178-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L178-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/671.js#L178-L204) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/671.js#L125)

```diff
-     var fs = xs(43583);
+     var KF = IF(43316);
+     const sF = "pbrFragmentReflectionDeclaration",
+       AF = "#ifdef REFLECTION\n#ifdef REFLECTIONMAP_3D\n#define sampleReflection(s,c) textureCube(s,c)\nuniform samplerCube reflectionSampler;\n#ifdef LODBASEDMICROSFURACE\n#define sampleReflectionLod(s,c,l) textureCubeLodEXT(s,c,l)\n#else\nuniform samplerCube reflectionSamplerLo … [truncated]
+     KF.e.IncludesShadersStore[sF] || (KF.e.IncludesShadersStore[sF] = AF);
+     const uF = {
+       name: sF,
+       shader: AF
+     }
+   },
+   67383: (FF, cF, IF) => {
+     IF.d(cF, {
+       c: () => uF
+     });
+     var KF = IF(43316);
+     const sF = "pbrIBLFunctions",
+       AF = "#if defined(REFLECTION) || defined(SS_REFRACTION)\nfloat getLodFromAlphaG(float cubeMapDimensionPixels,float microsurfaceAverageSlope) {float microsurfaceAverageSlopeTexels=cubeMapDimensionPixels*microsurfaceAverageSlope;float lod=log2(microsurfaceAverageSlopeTexels); … [truncated]
+ ... (11 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L128` → after: `L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/671.js#L207) · [Before (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/671.js#L128)

```diff
-     fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
+     KF.e.IncludesShadersStore[sF] || (KF.e.IncludesShadersStore[sF] = AF);
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L134` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/671.js#L213) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/671.js#L134)

```diff
-   56995: (ss, ds, xs) => {
+   56974: (FF, cF, IF) => {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L136` → after: `L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/671.js#L215) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/671.js#L136)

```diff
-       b: () => Ys
+       e: () => uF
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L138` → after: `L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/671.js#L217) · [Before (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/671.js#L138)

```diff
-     var fs = xs(43583);
+     var KF = IF(43316);
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L141` → after: `L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/671.js#L220) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/671.js#L141)

```diff
-     fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
+     KF.e.IncludesShadersStore[sF] || (KF.e.IncludesShadersStore[sF] = AF);
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L147` → after: `L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/671.js#L226) · [Before (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/671.js#L147)

```diff
-   56779: (ss, ds, xs) => {
+   67520: (FF, cF, IF) => {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L149` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/671.js#L228) · [Before (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/671.js#L149)

```diff
-       e: () => Ys
+       b: () => uF
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L151-L154` → after: `L230-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L230-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/671.js#L230-L233) · [Before (L151-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/671.js#L151-L154)

```diff
-     var fs = xs(43583);
-     const Bs = "sceneUboDeclaration",
-       Gs = "layout(std140,column_major) uniform;uniform Scene {mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nmat4 view;mat4 projection;vec4 vEyePosition;mat4 inverseProjection;};\n";
-     fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
+     var KF = IF(43316);
+     const sF = "sceneFragmentDeclaration",
+       AF = "uniform mat4 viewProjection;\n#ifdef MULTIVIEW\nuniform mat4 viewProjectionR;\n#endif\nuniform mat4 view;uniform mat4 projection;uniform vec4 vEyePosition;uniform mat4 inverseProjection;\n";
+     KF.e.IncludesShadersStore[sF] || (KF.e.IncludesShadersStore[sF] = AF);
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L160` → after: `L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/671.js#L239) · [Before (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/671.js#L160)

```diff
-   56992: (ss, ds, xs) => {
+   56707: (FF, cF, IF) => {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L162` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/671.js#L241) · [Before (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/671.js#L162)

```diff
-       e: () => Ys
+       d: () => uF
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L164-L167` → after: `L243-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L243-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/671.js#L243-L246) · [Before (L164-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/671.js#L164-L167)

```diff
-     var fs = xs(43583);
-     const Bs = "shadowsFragmentFunctions",
-       Gs = "#ifdef SHADOWS\n#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)\n#define TEXTUREFUNC(s,c,l) texture2DLodEXT(s,c,l)\n#else\n#define TEXTUREFUNC(s,c,b) texture2D(s,c,b)\n#endif\n#ifndef SHADOWFLOAT\nfloat unpack(vec4 color)\n{const vec4 bit_shift=vec4(1.0/(255 … [truncated]
-     fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
+     var KF = IF(43316);
+     const sF = "sceneUboDeclaration",
+       AF = "layout(std140,column_major) uniform;uniform Scene {mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nmat4 view;mat4 projection;vec4 vEyePosition;mat4 inverseProjection;};\n";
+     KF.e.IncludesShadersStore[sF] || (KF.e.IncludesShadersStore[sF] = AF);
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L173-L175` → after: `L252-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L252-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/671.js#L252-L254) · [Before (L173-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/671.js#L173-L175)

```diff
-   57019: (ss, ds, xs) => {
-     xs.d(ds, {
-       c: () => Ys
+   67627: (FF, cF, IF) => {
+     IF.r(cF), IF.d(cF, {
+       geometryPixelShader: () => xF
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L177-L180` → after: `L256-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L256-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/671.js#L256-L287) · [Before (L177-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/671.js#L177-L180)

```diff
-     var fs = xs(43583);
-     const Bs = "textureRepetitionFunctions",
-       Gs = "#if TEXTURE_REPETITION_MODE>0\nvec4 _texRepHash4(vec2 p) {return fract(sin(vec4(\n1.0+dot(p,vec2(37.0,17.0)),\n2.0+dot(p,vec2(11.0,47.0)),\n3.0+dot(p,vec2(41.0,29.0)),\n4.0+dot(p,vec2(23.0,31.0))\n))*103.0);}\n#endif\n#if TEXTURE_REPETITION_MODE==1\nvec4 _texRepSample … [truncated]
-     fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
+     var KF = IF(43316),
+       sF = IF(56914),
+       AF = IF(57014);
+     const uF = "mrtFragmentDeclaration",
+       iF = "#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)\n#ifdef MESH_BLEND_TAG\n#if {X}>0\n#if MESH_BLEND_TAG_INDEX==0\nlayout(location=0) out highp uvec4 meshBlendTagOutput;\n#else\nlayout(location=0) out highp vec4 glFragData0;\n#endif\n#endif\n#if {X}>1\n#if MESH … [truncated]
+     KF.e.IncludesShadersStore[uF] || (KF.e.IncludesShadersStore[uF] = iF);
+     const bF = {
+       name: uF,
+       shader: iF
+     };
+     var oF = IF(57003),
+       rF = IF(56974),
+       GF = IF(57011),
+       kF = IF(56738),
+       QF = IF(67335),
+       YF = IF(67520),
+ ... (16 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/672.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/preprod.bloxd.io/chunks/js/672.js` (41 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989)

#### 1. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/672.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/672.js#L4)

```diff
-   57054: (ss, ds, xs) => {
+   56846: (FF, cF, IF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/672.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/672.js#L8-L11)

```diff
-     var fs = xs(43583);
-     const Bs = "bumpFragment",
-       Gs = "vec2 uvOffset=vec2(0.0,0.0);\n#if defined(BUMP) || defined(PARALLAX) || defined(DETAIL)\n#ifdef NORMALXYSCALE\nfloat normalScale=1.0;\n#elif defined(BUMP)\nfloat normalScale=vBumpInfos.y;\n#else\nfloat normalScale=1.0;\n#endif\n#if defined(TANGENT) && defined(NORMAL)\ … [truncated]
-     fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
+     var KF = IF(43316);
+     const sF = "bakedVertexAnimation",
+       AF = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
+     KF.e.IncludesShadersStore[sF] || (KF.e.IncludesShadersStore[sF] = AF);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L17-L44` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/672.js#L17) · [Before (L17-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/672.js#L17-L44)

```diff
-   57030: (ss, ds, xs) => {
-     xs.d(ds, {
-       c: () => Ys
-     });
-     var fs = xs(43583);
-     xs(56995);
-     const Bs = "bumpFragmentFunctions",
-       Gs = "#if defined(BUMP)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,BUMP,_VARYINGNAME_,Bump,_SAMPLERNAME_,bump)\n#endif\n#if defined(DETAIL)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,DETAIL,_VARYINGNAME_,Detail,_SAMPLERNAME_,detail)\n#endif\n#if defined(BUMP … [truncated]
-     fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
-     const Ys = {
-       name: Bs,
-       shader: Gs
-     }
-   },
-   57023: (ss, ds, xs) => {
-     xs.d(ds, {
- ... (12 more removed lines; see GitHub link above)
+   56751: (FF, cF, IF) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L48-L51` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/672.js#L21-L24) · [Before (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/672.js#L48-L51)

```diff
-     var fs = xs(43583);
-     const Bs = "clipPlaneFragment",
-       Gs = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
-     fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
+     var KF = IF(43316);
+     const sF = "bakedVertexAnimationDeclaration",
+       AF = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
+     KF.e.IncludesShadersStore[sF] || (KF.e.IncludesShadersStore[sF] = AF);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L57` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/672.js#L30) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/672.js#L57)

```diff
-   57037: (ss, ds, xs) => {
+   56746: (FF, cF, IF) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L61-L77` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/672.js#L34-L37) · [Before (L61-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/672.js#L61-L77)

```diff
-     var fs = xs(43583);
-     const Bs = "clipPlaneFragmentDeclaration",
-       Gs = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
-     fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
-     const Ys = {
-       name: Bs,
-       shader: Gs
-     }
-   },
-   56798: (ss, ds, xs) => {
-     xs.d(ds, {
-       d: () => Ys
-     });
-     var fs = xs(43583);
-     const Bs = "helperFunctions",
-       Gs = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
- ... (1 more removed lines; see GitHub link above)
+     var KF = IF(43316);
+     const sF = "bonesDeclaration",
+       AF = "#if NUM_BONE_INFLUENCERS>0\nattribute vec4 matricesIndices;attribute vec4 matricesWeights;\n#if NUM_BONE_INFLUENCERS>4\nattribute vec4 matricesIndicesExtra;attribute vec4 matricesWeightsExtra;\n#endif\n#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#ifdef BONETEXTURE\nunifor … [truncated]
+     KF.e.IncludesShadersStore[sF] || (KF.e.IncludesShadersStore[sF] = AF);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L83` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/672.js#L43) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/672.js#L83)

```diff
-   56953: (ss, ds, xs) => {
+   56840: (FF, cF, IF) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L87-L90` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/672.js#L47-L50) · [Before (L87-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/672.js#L87-L90)

```diff
-     var fs = xs(43583);
-     const Bs = "objectIdFunctions",
-       Gs = "highp vec4 encodeObjectId(highp float objectId) {\n#ifdef PREPASS_OBJECT_ID_R8\nreturn vec4(objectId/255.0,0.0,0.0,1.0);\n#else\nhighp float id=floor(objectId);highp vec3 encodedId=vec3(\nfloor(mod(id,16777216.0)/65536.0),\nfloor(mod(id,65536.0)/256.0),\nmod(id,256.0) … [truncated]
-     fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
+     var KF = IF(43316);
+     const sF = "bonesVertex",
+       AF = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nmat4 influence;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,matricesIndices[0])*matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluence+=readMatrixFromRawSampler(boneSampler … [truncated]
+     KF.e.IncludesShadersStore[sF] || (KF.e.IncludesShadersStore[sF] = AF);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L96` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/672.js#L56) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/672.js#L96)

```diff
-   67637: (ss, ds, xs) => {
+   56875: (FF, cF, IF) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L98` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/672.js#L58) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/672.js#L98)

```diff
-       c: () => Ys
+       d: () => uF
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L100-L103` → after: `L60-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/672.js#L60-L63) · [Before (L100-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/672.js#L100-L103)

```diff
-     var fs = xs(43583);
-     const Bs = "openpbrDielectricReflectance",
-       Gs = "struct ReflectanceParams\n{float F0;float F90;vec3 coloredF0;vec3 coloredF90;};\n#define pbr_inline\nReflectanceParams dielectricReflectance(\nin float insideIOR,in float outsideIOR,in vec3 specularColor,in float specularWeight\n)\n{ReflectanceParams outParams;float d … [truncated]
-     fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
+     var KF = IF(43316);
+     const sF = "bumpVertex",
+       AF = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL)\nvec3 tbnNormal=normalize(normalUpdated);vec3 tbnTangent=normalize(tangentUpdated.xyz);vec3 tbnBitangent=cross(tbnNormal,tbnTangent)*tang … [truncated]
+     KF.e.IncludesShadersStore[sF] || (KF.e.IncludesShadersStore[sF] = AF);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L109` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/672.js#L69) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/672.js#L109)

```diff
-   67644: (ss, ds, xs) => {
+   56880: (FF, cF, IF) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L111` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/672.js#L71) · [Before (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/672.js#L111)

```diff
-       c: () => Ys
+       e: () => uF
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L113-L116` → after: `L73-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/672.js#L73-L76) · [Before (L113-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/672.js#L113-L116)

```diff
-     var fs = xs(43583);
-     const Bs = "openpbrGeometryInfo",
-       Gs = "struct geometryInfoOutParams\n{float NdotV;float NdotVUnclamped;vec3 environmentBrdf;float horizonOcclusion;};struct geometryInfoAnisoOutParams\n{float NdotV;float NdotVUnclamped;vec3 environmentBrdf;float horizonOcclusion;float anisotropy;vec3 anisotropicTangent;vec3 … [truncated]
-     fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
+     var KF = IF(43316);
+     const sF = "clipPlaneVertex",
+       AF = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
+     KF.e.IncludesShadersStore[sF] || (KF.e.IncludesShadersStore[sF] = AF);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L122` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/672.js#L82) · [Before (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/672.js#L122)

```diff
-   67648: (ss, ds, xs) => {
+   56780: (FF, cF, IF) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L126-L129` → after: `L86-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/672.js#L86-L89) · [Before (L126-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/672.js#L126-L129)

```diff
-     var fs = xs(43583);
-     const Bs = "openpbrIblFunctions",
-       Gs = "#ifdef REFLECTION\nvec3 sampleIrradiance(\nin vec3 surfaceNormal\n#if defined(NORMAL) && defined(USESPHERICALINVERTEX)\n,in vec3 vEnvironmentIrradianceSH\n#endif\n#if (defined(USESPHERICALFROMREFLECTIONMAP) && (!defined(NORMAL) || !defined(USESPHERICALINVERTEX))) || ( … [truncated]
-     fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
+     var KF = IF(43316);
+     const sF = "clipPlaneVertexDeclaration",
+       AF = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
+     KF.e.IncludesShadersStore[sF] || (KF.e.IncludesShadersStore[sF] = AF);
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L135` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/672.js#L95) · [Before (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/672.js#L135)

```diff
-   67657: (ss, ds, xs) => {
+   67318: (FF, cF, IF) => {
```
