# Changed — Bundle Modifications Report (Part 061 / 134)

- **Updated at**: `2026-12-02T20:23 JST`
- **Part**: `61 / 134` (**286** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 060](part-060.md) · [Part 062 →](part-062.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/634.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/634.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9f230b03f82712f2ba9e81e7f4cff8ca79f80e29d903eb7a136a1fe403090c05)

#### 6. `bundles/preprod.bloxd.io/chunks/js/634.js` (Changed code · before: `L170-L189` → after: `L206-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9f230b03f82712f2ba9e81e7f4cff8ca79f80e29d903eb7a136a1fe403090c05R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9f230b03f82712f2ba9e81e7f4cff8ca79f80e29d903eb7a136a1fe403090c05) · [After (L206-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/634.js#L206-L218) · [Before (L170-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/634.js#L170-L189)

```diff
-           }(kF.id, kF.content, NF, uF ? LF : void 0) : ""), [kF, NF, uF, LF]);
-         (0, HF.useEffect)((() => {
-           const FF = TF.current;
-           if (!FF) return;
-           const jF = FF => {
-             var jF, pF, HF, oF, vF;
-             const WF = null === (jF = (pF = FF.target).closest) || void 0 === jF ? void 0 : jF.call(pF, ".DocsCopyButton");
-             if (!WF) return;
-             FF.preventDefault(), FF.stopPropagation();
-             const tF = null !== (HF = null === (oF = WF.parentElement) || void 0 === oF || null === (vF = oF.querySelector("code")) || void 0 === vF ? void 0 : vF.textContent) && void 0 !== HF ? HF : "";
-             navigator.clipboard.writeText(tF.trimEnd()).then((() => {
-               WF.classList.add("Copied"), setTimeout((() => {
-                 WF.classList.remove("Copied")
-               }), 1500)
-             })).catch((FF => {
-               console.warn("Could not copy documentation code", FF)
- ... (4 more removed lines; see GitHub link above)
+           },
+           getDefaultLibFileName: function() {
+             return "/" + PV.getDefaultLibFileName(XV)
+           },
+           getNewLine: function() {
+             return VV.newLine
+           },
+           getSourceFile: function(tV, fV) {
+             var IV, SV;
+             return pV.get(tV) || (SV = PV.createSourceFile(tV, VV.readFile(tV), null != (IV = null != fV ? fV : XV.target) ? IV : ZV(PV).target, !1), pV.set(SV.fileName, SV), SV)
+           },
+           useCaseSensitiveFileNames: function() {
+             return VV.useCaseSensitiveFileNames
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/634.js` (Changed code · before: `L191-L423` → after: `L220-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9f230b03f82712f2ba9e81e7f4cff8ca79f80e29d903eb7a136a1fe403090c05R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9f230b03f82712f2ba9e81e7f4cff8ca79f80e29d903eb7a136a1fe403090c05) · [After (L220-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/634.js#L220-L230) · [Before (L191-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/634.js#L191-L423)

```diff
-         }), []);
-         const [jj, pj] = (0, HF.useState)(0);
-         (0, HF.useEffect)((() => {
-           if (!uF || !TF.current) return void pj(0);
-           const FF = TF.current.querySelectorAll(".DocsHighlight").length;
-           pj(FF)
-         }), [uF, Fj]), (0, HF.useEffect)((() => {
-           if (null === VF || !TF.current) return;
-           EF(null);
-           const FF = TF.current.querySelectorAll(".DocsHighlight");
-           if (0 === FF.length) return;
-           const jF = Math.min(VF, FF.length - 1);
-           aF(jF), FF.forEach((FF => {
-             FF.classList.remove("DocsHighlightActive")
-           })), FF[jF].classList.add("DocsHighlightActive"), FF[jF].scrollIntoView({
-             block: "center",
- ... (217 more removed lines; see GitHub link above)
+         }),
+         updateFile: function(XV) {
+           var PV = pV.has(XV.fileName);
+           return VV.writeFile(XV.fileName, XV.text), pV.set(XV.fileName, XV), PV
+         },
+         deleteFile: function(XV) {
+           var PV = pV.has(XV.fileName);
+           return pV.delete(XV.fileName), VV.deleteFile(XV.fileName), PV
+         }
+       }
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/635.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/635.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d2fa32617022f1b68275666970d419997d671b0b51b87ae45ca5b6e4dc35c43a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/635.js` (Changed code · before: `L4-L10` → after: `L4-L114431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d2fa32617022f1b68275666970d419997d671b0b51b87ae45ca5b6e4dc35c43aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d2fa32617022f1b68275666970d419997d671b0b51b87ae45ca5b6e4dc35c43a) · [After (L4-L114431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/635.js#L4-L114431) · [Before (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/635.js#L4-L10)

```diff
-   54883: (FF, jF, pF) => {
-     pF.r(jF), pF.d(jF, {
-       openSeasonPassRewardsCreditedPopup: () => WF
-     });
-     var HF = pF(1571),
-       oF = pF(1579),
-       vF = pF(1429);
+   55213: (VV, XV, PV) => {
+     var tV = "/index.js",
+       pV = {};
+     (VV => {
+       var XV = Object.defineProperty,
+         pV = (Object.getOwnPropertyDescriptor, Object.getOwnPropertyNames, Object.prototype.hasOwnProperty, (VV, PV) => {
+           for (var tV in PV) XV(VV, tV, {
+             get: PV[tV],
+             enumerable: !0
+           })
+         }),
+         fV = {};
+       pV(fV, {
+         ANONYMOUS: () => M8,
+         AccessFlags: () => gf,
+         AssertionLevel: () => sP,
+ ... (114412 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/635.js` (Changed code · before: `L12-L20` → after: `L114433-L118478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d2fa32617022f1b68275666970d419997d671b0b51b87ae45ca5b6e4dc35c43aR114433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d2fa32617022f1b68275666970d419997d671b0b51b87ae45ca5b6e4dc35c43a) · [After (L114433-L118478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/635.js#L114433-L118478) · [Before (L12-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/635.js#L12-L20)

```diff
-     function WF(FF) {
-       HF.NotificationProvider.showCustomPopup({
-         body: jF => (0, vF.jsx)(oF.f, {
-           className: "SeasonPassRewardsCreditedPopup",
-           title: "seasonPass:rewardsCreditedTitle",
-           subtitle: "seasonPass:rewardsCreditedText",
-           confirm: {
-             text: "general:ok",
-             onClick: jF
+       function NeV(VV) {
+         return 285 !== VV.contextNode.kind && 289 !== VV.contextNode.kind
+       }
+ 
+       function ReV(VV) {
+         return 295 === VV.contextNode.kind || 294 === VV.contextNode.kind
+       }
+ 
+       function MeV(VV) {
+         return 292 === VV.nextTokenParent.kind || 296 === VV.nextTokenParent.kind && 292 === VV.nextTokenParent.parent.kind
+       }
+ 
+       function AeV(VV) {
+         return 292 === VV.contextNode.kind
+       }
+ 
+ ... (4030 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/635.js` (Changed code · before: `L22-L25` → after: `L118480-L121106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d2fa32617022f1b68275666970d419997d671b0b51b87ae45ca5b6e4dc35c43aR118480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d2fa32617022f1b68275666970d419997d671b0b51b87ae45ca5b6e4dc35c43a) · [After (L118480-L121106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/635.js#L118480-L121106) · [Before (L22-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/635.js#L22-L25)

```diff
-           children: (0, vF.jsx)("ul", {
-             className: "SeasonPassRewardsCreditedList",
-             children: FF.map((FF => {
-               let {
+           contains: XV => VV.has(XV),
+           remove(XV) {
+             VV.delete(XV)
+           }
+         }
+       }
+ 
+       function FYV(VV) {
+         return /dev\/null\/inferredProject\d+\*/.test(VV)
+       }
+ 
+       function KYV(VV) {
+         return `/dev/null/inferredProject${VV}*`
+       }
+ 
+       function rYV(VV) {
+ ... (2611 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/635.js` (Changed code · before: `L27` → after: `L121108-L121134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d2fa32617022f1b68275666970d419997d671b0b51b87ae45ca5b6e4dc35c43aR121108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d2fa32617022f1b68275666970d419997d671b0b51b87ae45ca5b6e4dc35c43a) · [After (L121108-L121134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/635.js#L121108-L121134) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/635.js#L27)

```diff
-                 amount: pF
+                 size: this.host.getFileSize(VV)
+               }))).sort(((VV, XV) => XV.size - VV.size)).slice(0, 5);
+               return this.logger.info(`Non TS file size exceeded limit (${fV}). Largest files: ${XV.map((VV=>`${VV.name}:${VV.size}`)).join(", ")}`), VV
+             }
+           }
+           this.projectToSizeMap.set(VV, fV)
+         }
+         createExternalProject(VV, XV, PV, tV, pV) {
+           const fV = BUV(PV),
+             IV = QUV(PV, RI(mI(VV))),
+             SV = new cUV(VV, this, fV, this.getFilenameForExceededTotalSizeLimitForNonTsFiles(VV, fV, XV, NUV), void 0 === PV.compileOnSave || PV.compileOnSave, void 0, null == IV ? void 0 : IV.watchOptions);
+           return SV.setProjectErrors(null == IV ? void 0 : IV.errors), SV.excludedFiles = pV, this.addFilesToNonInferredProject(SV, XV, NUV, tV), this.externalProjects.push(SV), SV
+         }
+         sendProjectTelemetry(VV) {
+           if (this.seenProjects.has(VV.projectName)) return void LCV(VV);
+           if (this.seenProjects.set(VV.projectName, !0), !this.eventHandler || !this.host.createSHA256Hash) return void LCV(VV);
+ ... (11 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/635.js` (Changed code · before: `L29-L31` → after: `L121136-L121627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d2fa32617022f1b68275666970d419997d671b0b51b87ae45ca5b6e4dc35c43aR121136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d2fa32617022f1b68275666970d419997d671b0b51b87ae45ca5b6e4dc35c43a) · [After (L121136-L121627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/635.js#L121136-L121627) · [Before (L29-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/635.js#L29-L31)

```diff
-               return (0, vF.jsx)("li", {
-                 children: `+${pF.toLocaleString()} ${jF}`
-               }, jF)
+               return {
+                 enable: XV,
+                 include: void 0 !== PV && 0 !== PV.length,
+                 exclude: void 0 !== tV && 0 !== tV.length
+               }
+             }(VV.getTypeAcquisition()),
+             extends: XV && XV.configHasExtendsProperty,
+             files: XV && XV.configHasFilesProperty,
+             include: XV && XV.configHasIncludeProperty,
+             exclude: XV && XV.configHasExcludeProperty,
+             compileOnSave: VV.compileOnSaveEnabled,
+             configFileName: function() {
+               if (!kUV(VV)) return "other";
+               return zYV(VV.getConfigFilePath()) || "other"
+             }(),
+             projectType: VV instanceof cUV ? "external" : "configured",
+ ... (476 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/635.js` (Changed code · before: `L34-L35` → after: `L121955-L125577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d2fa32617022f1b68275666970d419997d671b0b51b87ae45ca5b6e4dc35c43aR121955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d2fa32617022f1b68275666970d419997d671b0b51b87ae45ca5b6e4dc35c43a) · [After (L121955-L125577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/635.js#L121955-L125577) · [Before (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/635.js#L34-L35)

```diff
-         }),
-         unlockPointerKey: "seasonPassRewardsCredited"
+         }
+         closeClientFile(VV, XV) {
+           const PV = this.getScriptInfoForNormalizedPath(CYV(VV)),
+             tV = !!PV && this.closeOpenFile(PV, XV);
+           return XV || this.printProjects(), tV
+         }
+         collectChanges(VV, XV, PV, tV) {
+           for (const pV of XV) {
+             const XV = YV(VV, (VV => VV.projectName === pV.getProjectName()));
+             tV.push(pV.getChangesSinceVersion(XV && XV.version, PV))
+           }
+         }
+         synchronizeProjectList(VV, XV) {
+           const PV = [];
+           return this.collectChanges(VV, this.externalProjects, XV, PV), this.collectChanges(VV, hV(this.configuredProjects.values(), (VV => VV.deferredClose ? void 0 : VV)), XV, PV), this.collectChanges(VV, this.inferredProjects, XV, PV), PV
+         }
+ ... (3607 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/635.js` (Changed code · before: `L37` → after: `L125579-L125586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d2fa32617022f1b68275666970d419997d671b0b51b87ae45ca5b6e4dc35c43aR125579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d2fa32617022f1b68275666970d419997d671b0b51b87ae45ca5b6e4dc35c43a) · [After (L125579-L125586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/635.js#L125579-L125586) · [Before (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/635.js#L37)

```diff
-     }
+     })({
+       get exports() {
+         return pV
+       },
+       set exports(XV) {
+         pV = XV, VV.exports && (VV.exports = XV)
+       }
+     })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/636.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/636.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-13df5fabbc3aac0d7b35b398c0264a18d32d83e8788bba9dc1ea46715682fa78)

#### 1. `bundles/preprod.bloxd.io/chunks/js/636.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-13df5fabbc3aac0d7b35b398c0264a18d32d83e8788bba9dc1ea46715682fa78R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-13df5fabbc3aac0d7b35b398c0264a18d32d83e8788bba9dc1ea46715682fa78) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/636.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/636.js#L4-L6)

```diff
-   54890: (FF, jF, pF) => {
-     pF.r(jF), pF.d(jF, {
-       openRankBenefitPopup: () => YF
+   55290: (VV, XV, PV) => {
+     PV.d(XV, {
+       collectImportedWorldCodePluginNames: () => jV
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/636.js` (Changed code · before: `L8-L27` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-13df5fabbc3aac0d7b35b398c0264a18d32d83e8788bba9dc1ea46715682fa78R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-13df5fabbc3aac0d7b35b398c0264a18d32d83e8788bba9dc1ea46715682fa78) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/636.js#L8-L11) · [Before (L8-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/636.js#L8-L27)

```diff
-     var HF = pF(1233),
-       oF = pF.n(HF),
-       vF = pF(51),
-       WF = pF(619),
-       tF = pF(1781),
-       KF = pF(3414),
-       zF = pF(3143),
-       CF = pF(1314),
-       qF = pF(1571),
-       gF = pF(1579),
-       iF = pF(3492),
-       lF = pF(1665),
-       sF = pF(1247),
-       ZF = pF(36102),
-       yF = pF(36063),
-       JF = pF(2301),
- ... (4 more removed lines; see GitHub link above)
+     var tV = PV(3723),
+       pV = PV(39723),
+       fV = PV(55213),
+       IV = PV.n(fV);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/636.js` (Changed code · before: `L30-L101` → after: `L14-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-13df5fabbc3aac0d7b35b398c0264a18d32d83e8788bba9dc1ea46715682fa78R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-13df5fabbc3aac0d7b35b398c0264a18d32d83e8788bba9dc1ea46715682fa78) · [After (L14-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/636.js#L14-L37) · [Before (L30-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/636.js#L30-L101)

```diff
-       var jF, pF;
-       let {
-         popup: HF,
-         closePopup: qF
-       } = FF;
-       const {
-         t: hF
-       } = (0, CF.C)(), {
-         userContext: OF
-       } = (0, sF.c)(), YF = (0, yF.g)(), XF = OF.getPlayerRanks().includes(WF.h.rank), QF = (0, vF.useRef)(XF), [mF, IF] = (0, vF.useState)(zF.subscriptionsSold), MF = YF && (0, zF.subscriptionsSold)() && mF, TF = null !== (jF = HF.noteKey) && void 0 !== jF ? jF : YF ? function(F … [truncated]
-         return "homes" !== FF.benefit ? null : "rankBenefit:homeLockedTitle" === FF.titleKey ? "rankBenefit:homeLockedHint" : FF.lapsed ? "rankBenefit:homesOverHint" : "rankBenefit:homesHint"
-       }(HF) : null, LF = YF && (0, tF.f)(WF.h.id, Date.now()), xF = YF ? MF || !LF ? "cancel" : "content" : "confirm";
-       return (0, vF.useEffect)((() => {
-         XF && !QF.current && qF(), QF.current = XF
-       }), [XF, qF]), (0, DF.jsxs)(gF.f, {
-         className: "RankBenefitPopup",
- ... (56 more removed lines; see GitHub link above)
+       return IV().isImportDeclaration(VV) && IV().isStringLiteral(VV.moduleSpecifier) && function(VV) {
+         const XV = VV.importClause;
+         if (!XV) return !0;
+         if (XV.isTypeOnly) return !1;
+         const PV = XV.namedBindings;
+         return !(PV && !IV().isNamespaceImport(PV)) || !!XV.name || PV.elements.some((VV => !VV.isTypeOnly))
+       }(VV) || IV().isExportDeclaration(VV) && VV.moduleSpecifier && IV().isStringLiteral(VV.moduleSpecifier) && function(VV) {
+         return !VV.isTypeOnly && (!VV.exportClause || !IV().isNamedExports(VV.exportClause) || 0 === VV.exportClause.elements.length || VV.exportClause.elements.some((VV => !VV.isTypeOnly)))
+       }(VV) ? VV.moduleSpecifier.text : IV().isImportEqualsDeclaration(VV) && !VV.isTypeOnly && IV().isExternalModuleReference(VV.moduleReference) && VV.moduleReference.expression && IV().isStringLiteral(VV.moduleReference.expression) ? VV.moduleReference.expression.text : IV().i … [truncated]
+     }
+ 
+     function gV(VV, XV, PV) {
+       if (!XV.startsWith("./") && !XV.startsWith("../")) return;
+       const pV = ((VV.includes("/") ? VV.slice(0, VV.lastIndexOf("/") + 1) : "") + XV).split("/"),
+         fV = [];
+       for (const tV of pV)
+ ... (8 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/636.js` (Changed code · before: `L105-L115` → after: `L41-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-13df5fabbc3aac0d7b35b398c0264a18d32d83e8788bba9dc1ea46715682fa78R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-13df5fabbc3aac0d7b35b398c0264a18d32d83e8788bba9dc1ea46715682fa78) · [After (L41-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/636.js#L41-L63) · [Before (L105-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/636.js#L105-L115)

```diff
-       if (hF || FF.onlyWhereSold && !(0, yF.c)()) return;
-       hF = !0;
-       qF.NotificationProvider.showCustomPopup({
-         body: jF => (0, DF.jsx)(OF, {
-           popup: FF,
-           closePopup: jF
-         }),
-         unlockPointerKey: "rankBenefitPopup"
-       }).getResult().finally((() => {
-         hF = !1
-       }))
+       const XV = new Set,
+         PV = (0, pV.b)(VV);
+       if (!PV) return [];
+       const tV = [PV],
+         fV = new Set;
+       for (; tV.length > 0;) {
+         const PV = tV.pop();
+         if (!PV || fV.has(PV)) continue;
+         fV.add(PV);
+         const jV = IV().createSourceFile(PV, VV[PV], IV().ScriptTarget.Latest, !1),
+           ZV = jV => {
+             const cV = SV(jV),
+               bV = cV ? (0, pV.o)(cV) : null;
+             if (bV) XV.add(bV);
+             else if (cV) {
+               const XV = gV(PV, cV, VV);
+ ... (7 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/636.js` (Changed code · before: `L117` → after: `L65-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-13df5fabbc3aac0d7b35b398c0264a18d32d83e8788bba9dc1ea46715682fa78R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-13df5fabbc3aac0d7b35b398c0264a18d32d83e8788bba9dc1ea46715682fa78) · [After (L65-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/636.js#L65-L79) · [Before (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/636.js#L117)

```diff
-   }
+   },
+   55244: VV => {
+     function XV(VV) {
+       var XV = new Error("Cannot find module '" + VV + "'");
+       throw XV.code = "MODULE_NOT_FOUND", XV
+     }
+     XV.keys = () => [], XV.resolve = XV, XV.id = 55244, VV.exports = XV
+   },
+   55236: () => {},
+   55225: () => {},
+   55249: () => {},
+   55230: () => {},
+   55227: () => {},
+   55221: () => {},
+   55242: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/637.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/637.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-3d53e1f929e373ed68084b133de5561501bb0cc250eebda03f17b27e8a62fdc8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/637.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-3d53e1f929e373ed68084b133de5561501bb0cc250eebda03f17b27e8a62fdc8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-3d53e1f929e373ed68084b133de5561501bb0cc250eebda03f17b27e8a62fdc8) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/637.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/637.js#L4-L6)

```diff
-   54915: (FF, jF, pF) => {
-     pF.d(jF, {
-       ensureLocalBloxdTypes: () => yF
+   55263: (VV, XV, PV) => {
+     PV.r(XV), PV.d(XV, {
+       default: () => CV
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/637.js` (Changed code · before: `L8-L17` → after: `L8-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-3d53e1f929e373ed68084b133de5561501bb0cc250eebda03f17b27e8a62fdc8R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-3d53e1f929e373ed68084b133de5561501bb0cc250eebda03f17b27e8a62fdc8) · [After (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/637.js#L8-L18) · [Before (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/637.js#L8-L17)

```diff
-     var HF = pF(6037),
-       oF = pF(54792),
-       vF = pF(54787),
-       WF = pF(39148),
-       tF = pF(39161),
-       KF = pF(39177);
-     const zF = JSON.stringify({
-       name: "@bloxd",
-       types: "index.d.ts"
-     }, null, "\t") + "\n";
+     var tV = PV(70),
+       pV = PV(6158),
+       fV = PV(1982),
+       IV = PV(1250),
+       SV = PV.n(IV),
+       gV = PV(1736),
+       jV = PV(1338),
+       ZV = PV(6137),
+       cV = PV(6148),
+       bV = PV(6151),
+       kV = PV(1452);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/637.js` (Changed code · before: `L20` → after: `L21-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-3d53e1f929e373ed68084b133de5561501bb0cc250eebda03f17b27e8a62fdc8R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-3d53e1f929e373ed68084b133de5561501bb0cc250eebda03f17b27e8a62fdc8) · [After (L21-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/637.js#L21-L27) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/637.js#L20)

```diff
-       return FF.replace(/^\//, "")
+       return VV.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
+     }
+     ZV.c.registerLanguage("javascript", cV.e), ZV.c.registerLanguage("typescript", bV.c);
+ 
+     function TV(VV, XV) {
+       const PV = LV(VV).replace(/"/g, "&quot;");
+       return `<button type="button" class="DocsCopyButton ${XV}" title="${PV}" aria-label="${PV}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" vi … [truncated]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/637.js` (Changed code · before: `L23-L42` → after: `L30-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-3d53e1f929e373ed68084b133de5561501bb0cc250eebda03f17b27e8a62fdc8R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-3d53e1f929e373ed68084b133de5561501bb0cc250eebda03f17b27e8a62fdc8) · [After (L30-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/637.js#L30-L44) · [Before (L23-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/637.js#L23-L42)

```diff
-     function qF(FF) {
-       return CF((0, tF.u)(FF.name, "")).replace(/\/$/, "")
-     }
- 
-     function gF(FF) {
-       return FF.typesVfsPath.slice(FF.typesVfsPath.lastIndexOf("/") + 1)
-     }
- 
-     function iF(FF) {
-       return JSON.stringify({
-         name: FF.specifier,
-         types: gF(FF)
-       }, null, "\t") + "\n"
-     }
-     async function lF(FF) {
-       let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
- ... (4 more removed lines; see GitHub link above)
+     function wV(VV, XV) {
+       const PV = [],
+         tV = VV.toLowerCase(),
+         pV = XV.toLowerCase();
+       let fV = 0;
+       for (; fV < VV.length;) {
+         const IV = tV.indexOf(pV, fV);
+         if (-1 === IV) {
+           PV.push(VV.slice(fV));
+           break
+         }
+         IV > fV && PV.push(VV.slice(fV, IV)), PV.push((0, kV.jsx)("mark", {
+           className: "DocsHighlight",
+           children: VV.slice(IV, IV + XV.length)
+         }, IV)), fV = IV + XV.length
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/637.js` (Changed code · before: `L46-L90` → after: `L48-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-3d53e1f929e373ed68084b133de5561501bb0cc250eebda03f17b27e8a62fdc8R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-3d53e1f929e373ed68084b133de5561501bb0cc250eebda03f17b27e8a62fdc8) · [After (L48-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/637.js#L48-L57) · [Before (L46-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/637.js#L46-L90)

```diff
-     async function sF(FF, jF, pF) {
-       const HF = qF(jF),
-         oF = await (0, KF.g)(FF, HF);
-       if (!oF) return;
-       const vF = new Set([gF(jF), "package.json"]);
-       if (pF)
-         for (const KF of Object.keys(jF.files)) vF.add(KF);
-       const WF = await lF(oF),
-         tF = new Set;
-       for (const qF of WF) {
-         if (vF.has(qF)) continue;
-         await (0, KF.z)(FF, `${HF}/${qF}`);
-         const jF = qF.split("/");
-         for (let FF = 1; FF < jF.length; FF++) tF.add(jF.slice(0, FF).join("/"))
-       }
-       const zF = [...tF].sort(((FF, jF) => jF.split("/").length - FF.split("/").length));
- ... (29 more removed lines; see GitHub link above)
+     var nV = PV(1596),
+       eV = PV(1646),
+       sV = PV(39783),
+       YV = PV(39791);
+     const UV = {
+         clientOptions: {
+           tabStep: "docsClientOptionsTab",
+           tabText: "codeEditor:tutorialClientOptionsTab",
+           pageStep: "docsClientOptions",
+           pageText: "codeEditor:tutorialClientOptions"
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/637.js` (Changed code · before: `L92-L108` → after: `L59-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-3d53e1f929e373ed68084b133de5561501bb0cc250eebda03f17b27e8a62fdc8R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-3d53e1f929e373ed68084b133de5561501bb0cc250eebda03f17b27e8a62fdc8) · [After (L59-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/637.js#L59-L423) · [Before (L92-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/637.js#L92-L108)

```diff
-         include: ["./**/*.ts", "./**/*.js", "./**/*.d.ts"],
-         files: ["node_modules/@bloxd/globals.d.ts", "node_modules/@bloxd/lib.d.ts", ...pF]
-       }, null, "\t") + "\n"
-     }
-     async function yF(FF) {
-       let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
-       const pF = new Set(jF.map((FF => FF.name))),
-         gF = Object.values(WF.e).flatMap((jF => {
-           const HF = CF(jF.typesVfsPath),
-             oF = `${qF(jF)}/package.json`;
-           return [...pF.has(jF.name) ? Object.entries(jF.files).map((pF => {
-             let [HF, oF] = pF;
-             return (0, KF.L)(FF, CF((0, tF.u)(jF.name, HF)), oF)
-           })) : [], (0, KF.L)(FF, HF, jF.types), (0, KF.L)(FF, oF, iF(jF))]
-         }));
-       await Promise.all([(0, KF.L)(FF, "node_modules/@bloxd/index.d.ts", HF.default), (0, KF.L)(FF, "node_modules/@bloxd/globals.d.ts", vF.e), (0, KF.L)(FF, "node_modules/@bloxd/lib.d.ts", oF.b), (0, KF.L)(FF, "node_modules/@bloxd/package.json", zF), (0, KF.L)(FF, "tsconfig.json" … [truncated]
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
+       CV = (0, tV.memo)((function(VV) {
+         var XV, PV, IV, cV, bV, CV, lV;
+         let {
+ ... (349 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/638.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/638.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e0a035155568ddf8ce715629e414882810737fae69a3ff520a8bf48322c780c0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/638.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e0a035155568ddf8ce715629e414882810737fae69a3ff520a8bf48322c780c0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e0a035155568ddf8ce715629e414882810737fae69a3ff520a8bf48322c780c0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/638.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/638.js#L4)

```diff
-   55028: (FF, jF, pF) => {
+   55283: (VV, XV, PV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/638.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e0a035155568ddf8ce715629e414882810737fae69a3ff520a8bf48322c780c0R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e0a035155568ddf8ce715629e414882810737fae69a3ff520a8bf48322c780c0) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/638.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/638.js#L6)

```diff
-       installImageBitmapTextureLoader: () => zF
+       openSeasonPassRewardsCreditedPopup: () => IV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/638.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e0a035155568ddf8ce715629e414882810737fae69a3ff520a8bf48322c780c0R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e0a035155568ddf8ce715629e414882810737fae69a3ff520a8bf48322c780c0) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/638.js#L8-L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/638.js#L8-L10)

```diff
-     var HF = pF(42691),
-       oF = pF(55030),
-       vF = pF(4744);
+     var tV = PV(1634),
+       pV = PV(1639),
+       fV = PV(1452);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/638.js` (Changed code · before: `L12-L20` → after: `L12-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e0a035155568ddf8ce715629e414882810737fae69a3ff520a8bf48322c780c0R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e0a035155568ddf8ce715629e414882810737fae69a3ff520a8bf48322c780c0) · [After (L12-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/638.js#L12-L35) · [Before (L12-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/638.js#L12-L20)

```diff
-     function WF(FF, jF) {
-       if ("string" === typeof FF) {
-         const pF = (0, vF.j)(FF);
-         return pF ? new Blob([(0, vF.c)(pF.base64)], {
-           type: pF.mimeType || jF
-         }) : null
-       }
-       return FF instanceof Blob ? FF : new Blob([FF], {
-         type: jF
+     function IV(VV) {
+       tV.NotificationProvider.showCustomPopup({
+         body: XV => (0, fV.jsx)(pV.i, {
+           className: "SeasonPassRewardsCreditedPopup",
+           title: "seasonPass:rewardsCreditedTitle",
+           subtitle: "seasonPass:rewardsCreditedText",
+           confirm: {
+             text: "general:ok",
+             onClick: XV
+           },
+           children: (0, fV.jsx)("ul", {
+             className: "SeasonPassRewardsCreditedList",
+             children: VV.map((VV => {
+               let {
+                 name: XV,
+                 amount: PV
+ ... (8 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/639.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/639.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/639.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/639.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/639.js#L4)

```diff
-   55125: (FF, jF, pF) => {
+   55297: (VV, XV, PV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/639.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/639.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/639.js#L6)

```diff
-       b: () => vF
+       ensureLocalBloxdTypes: () => nV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/639.js` (Changed code · before: `L8-L9` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9) · [After (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/639.js#L8-L17) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/639.js#L8-L9)

```diff
-     var HF = pF(55116),
-       oF = pF(55133);
+     var tV = PV(6187),
+       pV = PV(55186),
+       fV = PV(55180),
+       IV = PV(39714),
+       SV = PV(39723),
+       gV = PV(39739);
+     const jV = JSON.stringify({
+       name: "@bloxd",
+       types: "index.d.ts"
+     }, null, "\t") + "\n";
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/639.js` (Changed code · before: `L12-L430` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/639.js#L20) · [Before (L12-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/639.js#L12-L430)

```diff
-       (0, oF.c)(FF), (0, HF.o)(FF);
-       const jF = FF._surfaces;
-       for (const pF of jF) pF._renderingContexts.length = 0, pF._ro?.disconnect(), pF._context.unconfigure();
-       jF.length = 0;
-       try {
-         FF._disposeManagedResources?.(), FF._disposeStorageBuffers?.()
-       } finally {
-         FF._device.destroy()
-       }
-     }
-   },
-   55116: (FF, jF, pF) => {
-     pF.d(jF, {
-       b: () => gF,
-       c: () => yF,
-       e: () => iF,
- ... (403 more removed lines; see GitHub link above)
+       return VV.replace(/^\//, "")
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/639.js` (Changed code · before: `L452-L460` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/639.js#L24) · [Before (L452-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/639.js#L452-L460)

```diff
-       const jF = FF.worldMatrixVersion;
-       if (FF._viewVer === jF) return FF._viewCache;
-       const pF = FF._viewCache,
-         HF = FF.worldMatrix,
-         oF = FF._useFloatingOrigin,
-         vF = oF ? 0 : HF[12],
-         WF = oF ? 0 : HF[13],
-         tF = oF ? 0 : HF[14];
-       return pF[0] = HF[0], pF[1] = HF[4], pF[2] = HF[8], pF[3] = 0, pF[4] = HF[1], pF[5] = HF[5], pF[6] = HF[9], pF[7] = 0, pF[8] = HF[2], pF[9] = HF[6], pF[10] = HF[10], pF[11] = 0, pF[12] = -(HF[0] * vF + HF[1] * WF + HF[2] * tF), pF[13] = -(HF[4] * vF + HF[5] * WF + HF[6] * t … [truncated]
+       return ZV((0, SV.q)(VV.name, "")).replace(/\/$/, "")
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/639.js` (Changed code · before: `L465-L486` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/639.js#L28) · [Before (L465-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/639.js#L465-L486)

```diff
-       return FF._projFov === FF.fov && FF._projNear === FF.nearPlane && FF._projFar === FF.farPlane || (FF._projFov = FF.fov, FF._projNear = FF.nearPlane, FF._projFar = FF.farPlane, FF._projRev = (FF._projRev ?? 0) + 1), FF.worldMatrixVersion + (FF._projRev ?? 0)
-     }
- 
-     function CF(FF, jF) {
-       const pF = zF(FF);
-       if (FF._projVer === pF && FF._projAspect === jF) return FF._projCache;
-       const HF = FF._projCache;
-       return null !== KF && FF.ortho ? KF(FF, jF, HF) : function(FF, jF, pF, HF, oF) {
-         const vF = 1 / Math.tan(.5 * jF),
-           WF = oF - HF;
-         FF[0] = vF / pF, FF[5] = vF, FF[10] = -HF / WF, FF[11] = 1, FF[14] = oF * HF / WF
-       }(HF, FF.fov, jF, FF.nearPlane, FF.farPlane), FF._projVer = pF, FF._projAspect = jF, HF
-     }
-     var qF = pF(55066);
- 
-     function gF(FF, jF, pF) {
- ... (6 more removed lines; see GitHub link above)
+       return VV.typesVfsPath.slice(VV.typesVfsPath.lastIndexOf("/") + 1)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/639.js` (Changed code · before: `L492-L510` → after: `L32-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9) · [After (L32-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/639.js#L32-L35) · [Before (L492-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/639.js#L492-L510)

```diff
-       const jF = FF._device,
-         pF = lF ??= new WeakMap;
-       let HF = pF.get(jF);
-       return HF || (HF = jF.createBindGroupLayout({
-         label: "CZ",
-         entries: [{
-           binding: 0,
-           visibility: qF.f.VERTEX | qF.f.FRAGMENT,
-           buffer: {
-             type: "uniform"
-           }
-         }, {
-           binding: 1,
-           visibility: qF.f.FRAGMENT,
-           buffer: {
-             type: "uniform"
- ... (3 more removed lines; see GitHub link above)
+       return JSON.stringify({
+         name: VV.specifier,
+         types: bV(VV)
+       }, null, "\t") + "\n"
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/639.js` (Changed code · before: `L512-L519` → after: `L37-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9) · [After (L37-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/639.js#L37-L42) · [Before (L512-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/639.js#L512-L519)

```diff
- 
-     function ZF(FF, jF, pF) {
-       const HF = FF._device,
-         oF = gF(FF, jF.byteLength, pF);
-       try {
-         HF.queue.writeBuffer(oF, 0, jF.buffer, jF.byteOffset, jF.byteLength)
-       } catch (vF) {
-         throw oF.destroy(), vF
+     async function LV(VV) {
+       let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
+       const PV = [];
+       for await (const [tV, pV] of VV.entries()) {
+         const VV = XV ? `${XV}/${tV}` : tV;
+         "directory" !== pV.kind ? PV.push(VV) : PV.push(...await LV(pV, VV))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/639.js` (Changed code · before: `L523-L535` → after: `L46-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9) · [After (L46-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/639.js#L46-L54) · [Before (L523-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/639.js#L523-L535)

```diff
-     var yF = pF(55150),
-       JF = new WF.h(1),
-       RF = new WF.b(JF.buffer);
- 
-     function DF(FF) {
-       let jF = 0;
-       for (const pF of FF) jF += pF._lightVersion ?? 0;
-       return jF
-     }
- 
-     function hF(FF, jF) {
-       FF.fill(0);
-       let pF = 0;
+     async function TV(VV, XV, PV) {
+       const tV = cV(XV),
+         pV = await (0, gV.h)(VV, tV);
+       if (!pV) return;
+       const fV = new Set([bV(XV), "package.json"]);
+       if (PV)
+         for (const gV of Object.keys(XV.files)) fV.add(gV);
+       const IV = await LV(pV),
+         SV = new Set;
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/639.js` (Changed code · before: `L537-L616` → after: `L56-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9) · [After (L56-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/639.js#L56-L59) · [Before (L537-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/639.js#L537-L616)

```diff
-         if (pF >= yF.c) break;
-         HF._writeLightUbo && (HF._writeLightUbo(FF, 4 + 16 * pF), pF++)
-       }
-       JF[0] = pF, FF[0] = RF[0]
-     }
- 
-     function bF(FF, jF) {
-       let pF = jF._lightGpuState;
-       const HF = 16 + 16 * yF.c * 4;
-       if (pF && pF._byteSize === HF) return pF;
-       const oF = !pF;
-       pF?._buffer.destroy();
-       const vF = new WF.b(HF / 4);
-       return hF(vF, jF.lights), FF._applyLightFoOffset?.(vF, jF), pF = {
-         _buffer: ZF(FF, vF),
-         _scratch: vF,
- ... (64 more removed lines; see GitHub link above)
+         if (fV.has(cV)) continue;
+         await (0, gV.B)(VV, `${tV}/${cV}`);
+         const XV = cV.split("/");
+         for (let VV = 1; VV < XV.length; VV++) SV.add(XV.slice(0, VV).join("/"))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/639.js` (Changed code · before: `L618-L758` → after: `L61-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9) · [After (L61-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/639.js#L61-L63) · [Before (L618-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/639.js#L618-L758)

```diff
-     }
- 
-     function QF(FF, jF, pF) {
-       FF.clr ??= !0;
-       const oF = FF.rt._descriptor,
-         vF = FF.depth?._descriptor,
-         KF = {
-           _colorFormat: oF.format,
-           _depthStencilFormat: vF?.dFormat ?? oF.dFormat,
-           _depthCompare: oF.depthCompare ?? vF?.depthCompare,
-           _sampleCount: oF.samples
-         },
-         CF = {
-           loadOp: "clear",
-           storeOp: "store"
-         },
- ... (125 more removed lines; see GitHub link above)
+       const jV = [...SV].sort(((VV, XV) => XV.split("/").length - VV.split("/").length));
+       for (const cV of jV) try {
+         await (0, gV.B)(VV, `${tV}/${cV}`)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/639.js` (Changed code · before: `L760-L806` → after: `L65-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9) · [After (L65-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/639.js#L65-L66) · [Before (L760-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/639.js#L760-L806)

```diff
-         throw zF._batchState?._release(void 0, vF ?? [KF]), iF
-       }
-       return pF && (! function(FF, jF) {
-         const pF = FF._config,
-           HF = FF._colorAttachment;
-         HF.view = jF._colorView, FF._renderPassDescriptor.colorAttachments = jF._colorView ? [HF] : [];
-         const oF = pF.depth ?? jF,
-           vF = oF._depthView;
-         let WF;
-         if (vF) {
-           const FF = oF._descriptor,
-             jF = (pF.depth ? oF._eager : !1 === pF.depthClear) ? "load" : "clear";
-           WF = {
-             view: vF,
-             depthClearValue: FF.depthClearValue ?? 0,
-             depthLoadOp: jF,
- ... (31 more removed lines; see GitHub link above)
+         if (ZV instanceof DOMException && "InvalidModificationError" === ZV.name) continue;
+         throw ZV
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/639.js` (Changed code · before: `L1121-L1203` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9) · [After (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/639.js#L72) · [Before (L1121-L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/639.js#L1121-L1203)

```diff
-         texture: null
-       };
-       try {
-         qF === zF && gF === CF || (ZF = await createImageBitmap(jF, {
-           resizeWidth: qF,
-           resizeHeight: gF,
-           resizeQuality: "high",
-           premultiplyAlpha: lF ? "premultiply" : "none",
-           colorSpaceConversion: "none"
-         }), sF = ZF);
-         const JF = FF._device,
-           RF = KF.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
-           DF = iF ? (0, tF.e)(qF, gF) : 1,
-           hF = DF > 1 ? (await Promise.resolve().then((() => pF(55088)))).generateMipmaps : null,
-           bF = {
-             addressModeU: KF.addressModeU ?? "repeat",
- ... (67 more removed lines; see GitHub link above)
+         "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/639.js` (Changed code · before: `L1205-L1363` → after: `L74-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9) · [After (L74-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/639.js#L74-L94) · [Before (L1205-L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/639.js#L1205-L1363)

```diff
-     var WF = "@group(0)@binding(0)var t:texture_2d<f32>;@group(0)@binding(1)var s:sampler;struct V{@builtin(position)p:vec4f,@location(0)u:vec2f};@vertex fn vs(@builtin(vertex_index)i:u32)->V{let p=array<vec2f,3>(vec2f(-1,-1),vec2f(3,-1),vec2f(-1,3))[i];return V(vec4f(p,0,1),p*ve … [truncated]
-       tF = null,
-       KF = null,
-       zF = null,
-       CF = null,
-       qF = null;
- 
-     function gF(FF) {
-       const jF = FF._device;
-       jF !== qF && (tF?.clear(), tF = null, KF = null, zF = null, CF = null, qF = null, qF = jF), KF ??= jF.createShaderModule({
-         code: WF
-       }), zF ??= function(FF) {
-         return (0, oF.b)(FF, vF)
-       }(FF), CF ??= jF.createBindGroupLayout({
-         entries: [{
-           binding: 0,
- ... (143 more removed lines; see GitHub link above)
+       for (const tV of Object.values(IV.f)) XV[tV.specifier] = [`.${tV.typesVfsPath}`];
+       const PV = [];
+       for (const tV of VV)
+         for (const VV of Object.keys(tV.files)) PV.push(ZV((0, SV.q)(tV.name, VV)));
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

#### 15. `bundles/preprod.bloxd.io/chunks/js/639.js` (Changed code · before: `L1365-L1378` → after: `L96-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9) · [After (L96-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/639.js#L96-L107) · [Before (L1365-L1378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/639.js#L1365-L1378)

```diff
- 
-     function CF(FF, jF, pF, oF) {
-       let vF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
-       (pF < 0 || pF >= jF.layers || (0 | pF) !== pF) && (0, HF.b)(723, jF.layers, pF);
-       const WF = vF.invertY ?? !0,
-         KF = vF.premultiplyAlpha ?? !1;
-       FF._device.queue.copyExternalImageToTexture({
-         source: oF,
-         flipY: WF
-       }, {
-         texture: jF.texture,
-         origin: [0, 0, pF],
-         premultipliedAlpha: KF
-       }, [jF.width, jF.height, 1]), jF.texture.mipLevelCount > 1 && (0, tF.generateMipmaps)(FF, jF.texture, pF)
+     async function nV(VV) {
+       let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
+       const PV = new Set(XV.map((VV => VV.name))),
+         bV = Object.values(IV.f).flatMap((XV => {
+           const tV = ZV(XV.typesVfsPath),
+             pV = `${cV(XV)}/package.json`;
+           return [...PV.has(XV.name) ? Object.entries(XV.files).map((PV => {
+             let [tV, pV] = PV;
+             return (0, gV.J)(VV, ZV((0, SV.q)(XV.name, tV)), pV)
+           })) : [], (0, gV.J)(VV, tV, XV.types), (0, gV.J)(VV, pV, kV(XV))]
+         }));
+       await Promise.all([(0, gV.J)(VV, "node_modules/@bloxd/index.d.ts", tV.default), (0, gV.J)(VV, "node_modules/@bloxd/globals.d.ts", fV.e), (0, gV.J)(VV, "node_modules/@bloxd/lib.d.ts", pV.b), (0, gV.J)(VV, "node_modules/@bloxd/package.json", jV), (0, gV.J)(VV, "tsconfig.json" … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/640.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/640.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-80917ba3a8f7b7cf8909d37d2b9710304c0683713138b21373087e3315b59e2e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/640.js` (Changed code · before: `L4` → after: `L4-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-80917ba3a8f7b7cf8909d37d2b9710304c0683713138b21373087e3315b59e2eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-80917ba3a8f7b7cf8909d37d2b9710304c0683713138b21373087e3315b59e2e) · [After (L4-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/640.js#L4-L66) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/640.js#L4)

```diff
-   55172: (FF, jF, pF) => {
+   55417: (VV, XV, PV) => {
+     PV.r(XV), PV.d(XV, {
+       installImageBitmapTextureLoader: () => jV
+     });
+     var tV = PV(43212),
+       pV = PV(55422),
+       fV = PV(5034);
+ 
+     function IV(VV, XV) {
+       if ("string" === typeof VV) {
+         const PV = (0, fV.n)(VV);
+         return PV ? new Blob([(0, fV.e)(PV.base64)], {
+           type: PV.mimeType || XV
+         }) : null
+       }
+       return VV instanceof Blob ? VV : new Blob([VV], {
+ ... (47 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/640.js` (Changed code · before: `L6` → after: `L68-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-80917ba3a8f7b7cf8909d37d2b9710304c0683713138b21373087e3315b59e2eR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-80917ba3a8f7b7cf8909d37d2b9710304c0683713138b21373087e3315b59e2e) · [After (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/640.js#L68-L69) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/640.js#L6)

```diff
-       c: () => zF
+       c: () => tV.h,
+       f: () => tV.o
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/640.js` (Changed code · before: `L8-L429` → after: `L71-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-80917ba3a8f7b7cf8909d37d2b9710304c0683713138b21373087e3315b59e2eR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-80917ba3a8f7b7cf8909d37d2b9710304c0683713138b21373087e3315b59e2e) · [After (L71-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/640.js#L71-L72) · [Before (L8-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/640.js#L8-L429)

```diff
-     var HF = pF(39410),
-       oF = pF(39433),
-       vF = pF(42805),
-       WF = pF(39416),
-       tF = pF(39509);
-     class KF {
-       constructor(FF, jF, pF, HF) {
-         this.name = FF, this.worldAxisForNormal = jF, this.worldAxisForFileX = pF, this.worldAxisForFileY = HF
-       }
-     }
-     class zF {
-       static _NearestPow2Floor(FF) {
-         return FF <= 1 ? 1 : 1 << Math.floor(Math.log2(FF))
-       }
-       static ConvertCubeMapTextureToSphericalPolynomial(FF) {
-         if (!FF.isCube) return null;
- ... (406 more removed lines; see GitHub link above)
+     var tV = PV(43377);
+     (0, tV.s)()
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/641.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/641.js` (35 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ce)

#### 1. `bundles/preprod.bloxd.io/chunks/js/641.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ceR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ce) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/641.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/641.js#L2)

```diff
- export const ids = [640, 641];
+ export const ids = [641];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/641.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ceR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ce) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/641.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/641.js#L4-L6)

```diff
-   55189: (FF, jF, pF) => {
-     pF.r(jF), pF.d(jF, {
-       _DDSTextureLoader: () => vF
+   55489: (VV, XV, PV) => {
+     PV.d(XV, {
+       d: () => fV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/641.js` (Changed code · before: `L8-L39` → after: `L8-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ceR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ce) · [After (L8-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/641.js#L8-L19) · [Before (L8-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/641.js#L8-L39)

```diff
-     var HF = pF(42805),
-       oF = pF(55166);
-     class vF {
-       constructor() {
-         this.supportCascades = !0
-       }
-       loadCubeData(FF, jF, pF, vF) {
-         const WF = jF.Gl();
-         let tF, KF = !1,
-           zF = 1e3;
-         if (Array.isArray(FF))
-           for (let HF = 0; HF < FF.length; HF++) {
-             const pF = FF[HF];
-             tF = oF.DDSTools.GetDDSInfo(pF), jF.width = tF.width, jF.height = tF.height, KF = (tF.isRGB || tF.isLuminance || tF.mipmapCount > 1) && jF.generateMipMaps, WF._unpackFlipY(tF.isCompressed), oF.DDSTools.UploadDDSLevels(WF, jF, pF, tF, KF, 6, -1, HF), tF.isFourCC || 1 ! … [truncated]
-           } else {
-             const vF = FF;
- ... (16 more removed lines; see GitHub link above)
+     var tV = PV(55480),
+       pV = PV(55492);
+ 
+     function fV(VV) {
+       (0, pV.c)(VV), (0, tV.w)(VV);
+       const XV = VV._surfaces;
+       for (const PV of XV) PV._renderingContexts.length = 0, PV._ro?.disconnect(), PV._context.unconfigure();
+       XV.length = 0;
+       try {
+         VV._disposeManagedResources?.(), VV._disposeStorageBuffers?.()
+       } finally {
+         VV._device.destroy()
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/641.js` (Changed code · before: `L43` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ceR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ce) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/641.js#L23) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/641.js#L43)

```diff
-   55172: (FF, jF, pF) => {
+   55480: (VV, XV, PV) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/641.js` (Changed code · before: `L45` → after: `L25-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ceR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ce) · [After (L25-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/641.js#L25-L31) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/641.js#L45)

```diff
-       c: () => zF
+       d: () => bV,
+       e: () => nV,
+       i: () => kV,
+       m: () => LV,
+       q: () => YV,
+       t: () => eV,
+       w: () => sV
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/641.js` (Changed code · before: `L47-L54` → after: `L33-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ceR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ce) · [After (L33-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/641.js#L33-L76) · [Before (L47-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/641.js#L47-L54)

```diff
-     var HF = pF(39410),
-       oF = pF(39433),
-       vF = pF(42805),
-       WF = pF(39416),
-       tF = pF(39509);
-     class KF {
-       constructor(FF, jF, pF, HF) {
-         this.name = FF, this.worldAxisForNormal = jF, this.worldAxisForFileX = pF, this.worldAxisForFileY = HF
+     var tV = PV(55437);
+     var pV = "Babylon Lite v1.32.0",
+       fV = PV(55485);
+ 
+     function IV(VV) {
+       return "clientWidth" in VV
+     }
+     var SV = 1;
+ 
+     function gV(VV, XV, PV) {
+       const gV = XV.getContext("webgpu");
+       gV || (0, tV.c)(54), IV(XV) && XV.setAttribute("data-engine", pV);
+       const jV = PV?.format ?? navigator.gpu.getPreferredCanvasFormat(),
+         ZV = PV?.srgb ? (cV = jV).endsWith("-srgb") ? cV : `${cV}-srgb` : jV;
+       var cV;
+       const bV = PV?.alphaMode ?? "opaque";
+ ... (28 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/641.js` (Changed code · before: `L57-L59` → after: `L79-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ceR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ce) · [After (L79-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/641.js#L79-L104) · [Before (L57-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/641.js#L57-L59)

```diff
-     class zF {
-       static _NearestPow2Floor(FF) {
-         return FF <= 1 ? 1 : 1 << Math.floor(Math.log2(FF))
+ 
+     function jV(VV) {
+       const XV = VV._context.getCurrentTexture(),
+         PV = VV.scRT;
+       PV._colorTexture = XV, PV._colorView = XV.createView({
+         format: VV.format
+       }), PV._width = XV.width, PV._height = XV.height
+     }
+ 
+     function ZV(VV) {
+       const XV = VV.canvas;
+       if (!IV(XV)) return;
+       const PV = VV._w ?? XV.clientWidth,
+         tV = VV._h ?? XV.clientHeight;
+       if (!(PV > 0 && tV > 0)) return;
+       const pV = Math.min(globalThis.devicePixelRatio || 1, VV.maxDevicePixelRatio);
+ ... (10 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/641.js` (Changed code · before: `L61-L100` → after: `L106-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ceR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ce) · [After (L106-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/641.js#L106-L138) · [Before (L61-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/641.js#L61-L100)

```diff
-       static ConvertCubeMapTextureToSphericalPolynomial(FF) {
-         if (!FF.isCube) return null;
-         FF.TE()?.Gl().flushFramebuffer();
-         const jF = FF.getSize().width,
-           pF = FF._sphericalPolynomialTargetSize,
-           HF = pF > 0 ? this._NearestPow2Floor(pF) : 0,
-           oF = !FF.noMipmap && !0 === FF._texture?.generateMipMaps,
-           vF = HF > 0 && HF < jF && oF,
-           WF = vF ? Math.max(0, Math.round(Math.log2(jF / HF))) : 0,
-           tF = vF ? Math.max(1, Math.floor(jF / Math.pow(2, WF))) : jF,
-           KF = FF.readPixels(0, WF, void 0, !1),
-           zF = FF.readPixels(1, WF, void 0, !1);
-         let CF, qF;
-         FF.isRenderTarget ? (CF = FF.readPixels(3, WF, void 0, !1), qF = FF.readPixels(2, WF, void 0, !1)) : (CF = FF.readPixels(2, WF, void 0, !1), qF = FF.readPixels(3, WF, void 0, !1));
-         const gF = FF.readPixels(4, WF, void 0, !1),
-           iF = FF.readPixels(5, WF, void 0, !1),
- ... (24 more removed lines; see GitHub link above)
+     }
+     var bV = 0;
+ 
+     function kV(VV, XV) {
+       return -1 !== VV._renderingContexts.indexOf(XV)
+     }
+ 
+     function LV(VV, XV) {
+       return -1 === VV._renderingContexts.indexOf(XV) && (VV._renderingContexts.push(XV), !0)
+     }
+     var TV = null;
+     var wV = ["float32-filterable", "texture-compression-astc", "texture-compression-bc", "texture-compression-etc2", "texture-compression-unaligned", "timestamp-query", "primitive-index"];
+     async function nV(VV, XV) {
+       const fV = await navigator.gpu.requestAdapter({
+         powerPreference: "high-performance",
+         ...TV ? TV() : {}
+ ... (17 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/641.js` (Changed code · before: `L102-L103` → after: `L140-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ceR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ce) · [After (L140-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/641.js#L140-L149) · [Before (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/641.js#L102-L103)

```diff
-       static _AreaElement(FF, jF) {
-         return Math.atan2(FF * jF, Math.sqrt(FF * FF + jF * jF + 1))
+       let kV, LV, nV, eV;
+       if (bV) {
+         const [{
+           wrapRenderableForFO: VV,
+           lightFoVersion: XV,
+           applyLightFoOffset: tV
+         }, {
+           makePackMeshWorld: pV
+         }] = await Promise.all([PV.e(693).then((() => PV(65962))), PV.e(694).then((() => PV(65970)))]);
+         kV = VV, LV = pV, nV = XV, eV = tV
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/641.js` (Changed code · before: `L105-L142` → after: `L151-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ceR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ce) · [After (L151-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/641.js#L151-L209) · [Before (L105-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/641.js#L105-L142)

```diff
-       static _DownsampleFace(FF, jF, pF, HF) {
-         const oF = FF instanceof Float32Array ? FF : Float32Array.from(FF),
-           vF = pF * pF * HF,
-           WF = new Float32Array(vF),
-           tF = jF / pF,
-           KF = 1 / (tF * tF);
-         for (let CF = 0; CF < pF; CF++) {
-           const FF = Math.floor(CF * tF),
-             vF = Math.floor((CF + 1) * tF);
-           for (let zF = 0; zF < pF; zF++) {
-             const qF = Math.floor(zF * tF),
-               gF = Math.floor((zF + 1) * tF),
-               iF = (CF * pF + zF) * HF;
-             for (let pF = 0; pF < HF; pF++) {
-               let tF = 0;
-               for (let WF = FF; WF < vF; WF++)
- ... (22 more removed lines; see GitHub link above)
+       const sV = {
+           _device: SV
+         },
+         YV = [sV];
+       return Object.assign(sV, {
+         engine: sV,
+         surfaces: YV,
+         _surfaces: YV,
+         _device: SV,
+         _options: XV,
+         drawCallCount: 0,
+         gpuFrameTimeMs: 0,
+         useHighPrecisionMatrix: cV,
+         useFloatingOrigin: bV,
+         _animFrameId: 0,
+         _renderFn: null,
+ ... (43 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/641.js` (Changed code · before: `L145-L178` → after: `L212-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ceR212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ce) · [After (L212-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/641.js#L212-L215) · [Before (L145-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/641.js#L145-L178)

```diff
-         const HF = new vF.c;
-         let KF = 0;
-         const zF = 2 / FF.size,
-           CF = zF,
-           qF = .5 * zF,
-           gF = qF - 1;
-         for (let vF = 0; vF < 6; vF++) {
-           const jF = this._FileFaces[vF],
-             pF = FF[jF.name];
-           let iF = gF;
-           const lF = 5 === FF.format ? 4 : 3;
-           for (let vF = 0; vF < FF.size; vF++) {
-             let sF = gF;
-             for (let CF = 0; CF < FF.size; CF++) {
-               const gF = jF.worldAxisForFileX.scale(sF).add(jF.worldAxisForFileY.scale(iF)).add(jF.worldAxisForNormal);
-               gF.normalize();
- ... (18 more removed lines; see GitHub link above)
+         const XV = VV._currentEncoder;
+         for (let VV = 0; VV < PV.length; VV++) {
+           const tV = PV[VV];
+           tV._captureService?.(tV, XV)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/641.js` (Changed code · before: `L180-L181` → after: `L217-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ceR217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ce) · [After (L217-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/641.js#L217-L219) · [Before (L180-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/641.js#L180-L181)

```diff
-         const iF = 6 * (4 * Math.PI) / 6 / KF;
-         return HF.scaleInPlace(iF), HF.convertIncidentRadianceToIrradiance(), HF.convertIrradianceToLambertianRadiance(), vF.f.FromHarmonics(HF)
+         VV._gpuTimerEnd?.(XV), VV._cbs[0] = XV.finish(), VV._device.queue.submit(VV._cbs), VV._flushGpuRetirements?.(VV), VV.drawCallCount = tV, VV._gpuTimerResolve?.()
+       } finally {
+         VV._currentEncoder = void 0
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/641.js` (Changed code · before: `L186` → after: `L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ceR223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ce) · [After (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/641.js#L223) · [Before (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/641.js#L186)

```diff
-   55166: (FF, jF, pF) => {
+   55439: (VV, XV, PV) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/641.js` (Changed code · before: `L188` → after: `L225-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ceR225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ce) · [After (L225-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/641.js#L225-L227) · [Before (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/641.js#L188)

```diff
-       DDSTools: () => lF
+       c: () => pV,
+       e: () => fV,
+       i: () => tV
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/641.js` (Changed code · before: `L190-L195` → after: `L229-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ceR229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ce) · [After (L229-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/641.js#L229-L237) · [Before (L190-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/641.js#L190-L195)

```diff
-     var HF = pF(39433),
-       oF = pF(41093),
-       vF = pF(55172),
-       WF = pF(42882);
-     const tF = 131072,
-       KF = 131072;
+     var tV = globalThis.GPUTextureUsage,
+       pV = globalThis.GPUBufferUsage,
+       fV = globalThis.GPUShaderStage;
+     globalThis.GPUColorWrite
+   },
+   55492: (VV, XV, PV) => {
+     function tV(VV) {
+       pV(VV.splice(0))
+     }
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/641.js` (Changed code · before: `L198-L241` → after: `L240-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ceR240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ce) · [After (L240-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/641.js#L240-L243) · [Before (L198-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/641.js#L198-L241)

```diff
-       return FF.charCodeAt(0) + (FF.charCodeAt(1) << 8) + (FF.charCodeAt(2) << 16) + (FF.charCodeAt(3) << 24)
-     }
-     const CF = zF("DXT1"),
-       qF = zF("DXT3"),
-       gF = zF("DXT5"),
-       iF = zF("DX10");
-     class lF {
-       static GetDDSInfo(FF) {
-         const jF = new Int32Array(FF.buffer, FF.byteOffset, 31),
-           pF = new Int32Array(FF.buffer, FF.byteOffset, 35);
-         let HF = 1;
-         jF[2] & tF && (HF = Math.max(1, jF[7]));
-         const oF = jF[21],
-           vF = oF === iF ? pF[32] : 0;
-         let WF = 0;
-         switch (oF) {
- ... (28 more removed lines; see GitHub link above)
+       for (const PV of VV) try {
+         PV()
+       } catch (XV) {
+         console.error("GPU resource retirement failed.", XV)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/641.js` (Changed code · before: `L243-L252` → after: `L245-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ceR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ce) · [After (L245-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/641.js#L245-L295) · [Before (L243-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/641.js#L243-L252)

```diff
-       static _GetHalfFloatAsFloatRGBAArrayBuffer(FF, jF, pF, HF, oF, vF) {
-         const tF = new Float32Array(HF),
-           KF = new Uint16Array(oF, pF);
-         let zF = 0;
-         for (let CF = 0; CF < jF; CF++)
-           for (let jF = 0; jF < FF; jF++) {
-             const pF = 4 * (jF + CF * FF);
-             tF[zF] = (0, WF.c)(KF[pF]), tF[zF + 1] = (0, WF.c)(KF[pF + 1]), tF[zF + 2] = (0, WF.c)(KF[pF + 2]), lF.StoreLODInAlphaChannel ? tF[zF + 3] = vF : tF[zF + 3] = (0, WF.c)(KF[pF + 3]), zF += 4
-           }
-         return tF
+     }
+ 
+     function fV(VV, XV) {
+       VV._flushGpuRetirements ??= IV, (VV._retirements ??= []).push(XV)
+     }
+ 
+     function IV(VV) {
+       const XV = VV._retirements;
+       if (!XV) return;
+       VV._retirements = null;
+       const PV = VV._retiring ??= new Set;
+       PV.add(XV), queueMicrotask((() => {
+         VV._device.queue.onSubmittedWorkDone().then((() => {
+           PV.delete(XV), tV(XV)
+         })).catch((() => {}))
+       }))
+ ... (35 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/641.js` (Changed code · before: `L254-L266` → after: `L297-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ceR297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ce) · [After (L297-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/641.js#L297-L338) · [Before (L254-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/641.js#L254-L266)

```diff
-       static _GetHalfFloatRGBAArrayBuffer(FF, jF, pF, HF, oF, vF) {
-         if (lF.StoreLODInAlphaChannel) {
-           const tF = new Uint16Array(HF),
-             KF = new Uint16Array(oF, pF);
-           let zF = 0;
-           for (let pF = 0; pF < jF; pF++)
-             for (let jF = 0; jF < FF; jF++) {
-               const HF = 4 * (jF + pF * FF);
-               tF[zF] = KF[HF], tF[zF + 1] = KF[HF + 1], tF[zF + 2] = KF[HF + 2], tF[zF + 3] = (0, WF.k)(vF), zF += 4
-             }
-           return tF
-         }
-         return new Uint16Array(oF, pF, HF)
+     }
+ 
+     function IV(VV, XV) {
+       if (VV._eager) return void VV._syncEager?.(XV);
+       SV(VV);
+       const PV = VV._descriptor,
+         {
+           width: fV,
+           height: IV
+         } = (VV._resolveSize ?? pV)(PV);
+       VV._width = fV, VV._height = IV;
+       const gV = XV._device;
+       PV.format && (VV._colorTexture = gV.createTexture({
+         label: PV.lbl,
+         size: {
+           width: fV,
+ ... (26 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/641.js` (Changed code · before: `L268-L280` → after: `L340-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ceR340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ce) · [After (L340-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/641.js#L340-L427) · [Before (L268-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/641.js#L268-L280)

```diff
-       static _GetFloatRGBAArrayBuffer(FF, jF, pF, HF, oF, vF) {
-         if (lF.StoreLODInAlphaChannel) {
-           const WF = new Float32Array(HF),
-             tF = new Float32Array(oF, pF);
-           let KF = 0;
-           for (let pF = 0; pF < jF; pF++)
-             for (let jF = 0; jF < FF; jF++) {
-               const HF = 4 * (jF + pF * FF);
-               WF[KF] = tF[HF], WF[KF + 1] = tF[HF + 1], WF[KF + 2] = tF[HF + 2], WF[KF + 3] = vF, KF += 4
-             }
-           return WF
-         }
-         return new Float32Array(oF, pF, HF)
+     }
+   },
+   55499: (VV, XV, PV) => {
+     PV.d(XV, {
+       b: () => tV,
+       d: () => pV,
+       e: () => fV
+     });
+     var tV = Float32Array,
+       pV = Float64Array,
+       fV = Uint32Array
+   },
+   55501: (VV, XV, PV) => {
+     PV.d(XV, {
+       b: () => tV
+     });
+ ... (72 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/641.js` (Changed code · before: `L282-L288` → after: `L429-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ceR429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ce) · [After (L429-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/641.js#L429-L446) · [Before (L282-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/641.js#L282-L288)

```diff
-       static _GetFloatAsHalfFloatRGBAArrayBuffer(FF, jF, pF, HF, oF, vF) {
-         const tF = new Uint16Array(HF),
-           KF = new Float32Array(oF, pF);
-         let zF = 0;
-         for (let CF = 0; CF < jF; CF++)
-           for (let jF = 0; jF < FF; jF++) tF[zF] = (0, WF.k)(KF[zF]), tF[zF + 1] = (0, WF.k)(KF[zF + 1]), tF[zF + 2] = (0, WF.k)(KF[zF + 2]), lF.StoreLODInAlphaChannel ? tF[zF + 3] = (0, WF.k)(vF) : tF[zF + 3] = (0, WF.k)(KF[zF + 3]), zF += 4;
-         return tF
+       let jV = SV.get(gV);
+       return jV || SV.set(gV, jV = pV.createSampler(XV)), jV
+     }
+   },
+   55495: (VV, XV, PV) => {
+     PV.d(XV, {
+       d: () => DV,
+       f: () => oV
+     });
+     var tV = PV(55485),
+       pV = PV(55480);
+ 
+     function fV(VV, XV) {
+       XV._passes.length = 0, VV._currentProcessedTask = XV;
+       try {
+         XV.record()
+ ... (2 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/641.js` (Changed code · before: `L290-L297` → after: `L448-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ceR448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ce) · [After (L448-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/641.js#L448-L501) · [Before (L290-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/641.js#L290-L297)

```diff
-       static _GetFloatAsUIntRGBAArrayBuffer(FF, jF, pF, oF, vF, WF) {
-         const tF = new Uint8Array(oF),
-           KF = new Float32Array(vF, pF);
-         let zF = 0;
-         for (let CF = 0; CF < jF; CF++)
-           for (let jF = 0; jF < FF; jF++) {
-             const pF = 4 * (jF + CF * FF);
-             tF[zF] = 255 * (0, HF.Clamp)(KF[pF]), tF[zF + 1] = 255 * (0, HF.Clamp)(KF[pF + 1]), tF[zF + 2] = 255 * (0, HF.Clamp)(KF[pF + 2]), lF.StoreLODInAlphaChannel ? tF[zF + 3] = WF : tF[zF + 3] = 255 * (0, HF.Clamp)(KF[pF + 3]), zF += 4
+     }
+     var IV = PV(55499);
+ 
+     function SV(VV) {
+       const XV = VV.worldMatrixVersion;
+       if (VV._viewVer === XV) return VV._viewCache;
+       const PV = VV._viewCache,
+         tV = VV.worldMatrix,
+         pV = VV._useFloatingOrigin,
+         fV = pV ? 0 : tV[12],
+         IV = pV ? 0 : tV[13],
+         SV = pV ? 0 : tV[14];
+       return PV[0] = tV[0], PV[1] = tV[4], PV[2] = tV[8], PV[3] = 0, PV[4] = tV[1], PV[5] = tV[5], PV[6] = tV[9], PV[7] = 0, PV[8] = tV[2], PV[9] = tV[6], PV[10] = tV[10], PV[11] = 0, PV[12] = -(tV[0] * fV + tV[1] * IV + tV[2] * SV), PV[13] = -(tV[4] * fV + tV[5] * IV + tV[6] * S … [truncated]
+     }
+     var gV = null;
+ 
+ ... (38 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/641.js` (Changed code · before: `L299-L308` → after: `L503-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ceR503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ce) · [After (L503-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/641.js#L503-L507) · [Before (L299-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/641.js#L299-L308)

```diff
-         return tF
-       }
-       static _GetHalfFloatAsUIntRGBAArrayBuffer(FF, jF, pF, oF, vF, tF) {
-         const KF = new Uint8Array(oF),
-           zF = new Uint16Array(vF, pF);
-         let CF = 0;
-         for (let qF = 0; qF < jF; qF++)
-           for (let jF = 0; jF < FF; jF++) {
-             const pF = 4 * (jF + qF * FF);
-             KF[CF] = 255 * (0, HF.Clamp)((0, WF.c)(zF[pF])), KF[CF + 1] = 255 * (0, HF.Clamp)((0, WF.c)(zF[pF + 1])), KF[CF + 2] = 255 * (0, HF.Clamp)((0, WF.c)(zF[pF + 2])), lF.StoreLODInAlphaChannel ? KF[CF + 3] = tF : KF[CF + 3] = 255 * (0, HF.Clamp)((0, WF.c)(zF[pF + 3])), CF … [truncated]
+         }, {
+           binding: 1,
+           visibility: cV.e.FRAGMENT,
+           buffer: {
+             type: "uniform"
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/641.js` (Changed code · before: `L310` → after: `L509-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ceR509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ce) · [After (L509-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/641.js#L509-L519) · [Before (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/641.js#L310)

```diff
-         return KF
+         }]
+       }), PV.set(XV, tV)), tV
+     }
+ 
+     function wV(VV, XV, PV) {
+       const tV = VV._device,
+         pV = bV(VV, XV.byteLength, PV);
+       try {
+         tV.queue.writeBuffer(pV, 0, XV.buffer, XV.byteOffset, XV.byteLength)
+       } catch (fV) {
+         throw pV.destroy(), fV
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/641.js` (Changed code · before: `L312-L319` → after: `L521-L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ceR521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ce) · [After (L521-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/641.js#L521-L719) · [Before (L312-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/641.js#L312-L319)

```diff
-       static _GetRGBAArrayBuffer(FF, jF, pF, HF, oF, vF, WF, tF, KF) {
-         const zF = new Uint8Array(HF),
-           CF = new Uint8Array(oF, pF);
-         let qF = 0;
-         for (let gF = 0; gF < jF; gF++)
-           for (let jF = 0; jF < FF; jF++) {
-             const pF = 4 * (jF + gF * FF);
-             zF[qF] = CF[pF + vF], zF[qF + 1] = CF[pF + WF], zF[qF + 2] = CF[pF + tF], zF[qF + 3] = CF[pF + KF], qF += 4
+       return pV
+     }
+     var nV = PV(55501),
+       eV = new IV.e(1),
+       sV = new IV.b(eV.buffer);
+ 
+     function YV(VV) {
+       let XV = 0;
+       for (const PV of VV) XV += PV._lightVersion ?? 0;
+       return XV
+     }
+ 
+     function UV(VV, XV) {
+       VV.fill(0);
+       let PV = 0;
+       for (const tV of XV) {
+ ... (183 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/641.js` (Changed code · before: `L321` → after: `L721-L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ceR721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ce) · [After (L721-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/641.js#L721-L760) · [Before (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/641.js#L321)

```diff
-         return zF
+         };
+       return cV
+     }
+ 
+     function KV(VV, XV) {
+       return XV._sortDistance - VV._sortDistance || VV.renderable.order - XV.renderable.order
+     }
+ 
+     function rV(VV, XV) {
+       return VV.renderable.order - XV.renderable.order
+     }
+ 
+     function WV(VV) {
+       let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VV._renderables,
+         PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+         pV = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
+ ... (24 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/641.js` (Changed code · before: `L323-L324` → after: `L762-L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ceR762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ce) · [After (L762-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/641.js#L762-L806) · [Before (L323-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/641.js#L323-L324)

```diff
-       static _ExtractLongWordOrder(FF) {
-         return 0 === FF || 255 === FF || -16777216 === FF ? 0 : 1 + lF._ExtractLongWordOrder(FF >> 8)
+       return PV && (! function(VV, XV) {
+         const PV = VV._config,
+           tV = VV._colorAttachment;
+         tV.view = XV._colorView, VV._renderPassDescriptor.colorAttachments = XV._colorView ? [tV] : [];
+         const pV = PV.depth ?? XV,
+           fV = pV._depthView;
+         let IV;
+         if (fV) {
+           const VV = pV._descriptor,
+             XV = (PV.depth ? pV._eager : !1 === PV.depthClear) ? "load" : "clear";
+           IV = {
+             view: fV,
+             depthClearValue: VV.depthClearValue ?? 0,
+             depthLoadOp: XV,
+             depthStoreOp: "store"
+           }, VV.dFormat?.includes("stencil") && (IV.stencilClearValue = 0, IV.stencilLoadOp = XV, IV.stencilStoreOp = "store")
+ ... (29 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/641.js` (Changed code · before: `L326-L333` → after: `L808-L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ceR808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ce) · [After (L808-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/641.js#L808-L826) · [Before (L326-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/641.js#L326-L333)

```diff
-       static _GetRGBArrayBuffer(FF, jF, pF, HF, oF, vF, WF, tF) {
-         const KF = new Uint8Array(HF),
-           zF = new Uint8Array(oF, pF);
-         let CF = 0;
-         for (let qF = 0; qF < jF; qF++)
-           for (let jF = 0; jF < FF; jF++) {
-             const pF = 3 * (jF + qF * FF);
-             KF[CF] = zF[pF + vF], KF[CF + 1] = zF[pF + WF], KF[CF + 2] = zF[pF + tF], CF += 3
+       let ZV = SV.length;
+       return XV.executeBundles(gV), XV.setBindGroup(0, jV), ZV += zV(XV, VV._directBindings, PV), ZV += zV(XV, VV._transparentBindings, PV), ZV
+     }
+ 
+     function aV(VV, XV) {
+       let PV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+       const tV = CV(XV, VV.RT)._buffer;
+       if (tV === VV._lightsUBO) return;
+       const pV = XV._device.createBindGroup({
+         layout: TV(XV),
+         entries: [{
+           binding: 0,
+           resource: {
+             buffer: VV._sceneUBO
+           }
+         }, {
+ ... (3 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/641.js` (Changed code · before: `L335` → after: `L828-L842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ceR828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ce) · [After (L828-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/641.js#L828-L842) · [Before (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/641.js#L335)

```diff
-         return KF
+         }]
+       });
+       VV._lightsUBO = tV, VV._sceneBG = pV, PV && (VV._ob = [])
+     }
+ 
+     function iV(VV, XV) {
+       for (const PV of VV) PV.update?.(XV)
+     }
+ 
+     function zV(VV, XV, PV) {
+       let tV = null,
+         pV = 0;
+       for (const fV of XV) {
+         const XV = fV.renderable.mesh;
+         XV && !1 === XV.visible || (fV.pipeline !== tV && (VV.setPipeline(fV.pipeline), tV = fV.pipeline), pV += fV.draw(VV, PV))
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/641.js` (Changed code · before: `L337-L344` → after: `L844-L948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ceR844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ce) · [After (L844-L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/641.js#L844-L948) · [Before (L337-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/641.js#L337-L344)

```diff
-       static _GetLuminanceArrayBuffer(FF, jF, pF, HF, oF) {
-         const vF = new Uint8Array(HF),
-           WF = new Uint8Array(oF, pF);
-         let tF = 0;
-         for (let KF = 0; KF < jF; KF++)
-           for (let jF = 0; jF < FF; jF++) {
-             const pF = jF + KF * FF;
-             vF[tF] = WF[pF], tF++
+       return pV
+     }
+ 
+     function uV(VV) {
+       const XV = VV._materialSwapQueue;
+       if (!XV[0] || VV._runtimeBuilds?.w) return;
+       let tV, pV, fV;
+       const IV = VV._renderables;
+       for (const PV of XV) {
+         const XV = PV.material;
+         if (!XV) continue;
+         const SV = PV._runtimeThinBuild;
+         if (SV) {
+           pV = SV(VV, PV, pV);
+           continue
+         }
+ ... (89 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/641.js` (Changed code · before: `L346` → after: `L950-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ceR950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ce) · [After (L950-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/641.js#L950-L1006) · [Before (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/641.js#L346)

```diff
-         return vF
+         },
+         IV = function() {
+           const VV = {
+             _tasks: [],
+             _currentProcessedTask: null,
+             build() {
+               for (let XV = 0; XV < VV._tasks.length; XV++) fV(VV, VV._tasks[XV]);
+               for (const XV of VV._tasks)
+                 for (const VV of XV._passes) VV._initialize()
+             },
+             execute() {
+               let XV = 0;
+               for (const PV of VV._tasks)
+                 if (!1 !== PV.executionEnabled)
+                   if (PV.execute) XV += PV.execute();
+                   else
+ ... (41 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/641.js` (Changed code · before: `L348-L393` → after: `L1008-L1169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ceR1008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ce) · [After (L1008-L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/641.js#L1008-L1169) · [Before (L348-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/641.js#L348-L393)

```diff
-       static UploadDDSLevels(FF, jF, pF, HF, WF, KF) {
-         let zF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
-           sF = arguments.length > 7 ? arguments[7] : void 0,
-           ZF = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
-           yF = null;
-         HF.sphericalPolynomial && (yF = []);
-         const JF = !!FF.getCaps().s3tc;
-         jF.generateMipMaps = WF;
-         const RF = new Int32Array(pF.buffer, pF.byteOffset, 31);
-         let DF, hF, bF, OF, YF, XF, QF, mF = 0,
-           IF = 0,
-           MF = 1;
-         if (542327876 !== RF[0]) return void oF.e.Error("Invalid magic number in DDS header");
-         if (!HF.isFourCC && !HF.isRGB && !HF.isLuminance) return void oF.e.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
-         if (HF.isCompressed && !JF) return void oF.e.Error("Compressed textures are not supported on this platform.");
-         let TF = RF[22];
- ... (30 more removed lines; see GitHub link above)
+       await uV(XV), vV?.get(XV)?.() || (XV._runtimeBuilds?._e(), XV._renderableVersion++, XV._built = !0), await (XV._rebuildHook?.(XV))
+     }
+     var QV = null;
+     async function oV(VV) {
+       const XV = VV,
+         tV = XV.surface;
+       (0, pV.i)(tV, XV) || (await BV(VV), XV._renderables.sort(hV), await Promise.all(XV._frameGraph._tasks.map((VV => VV._preload?.()))), QV && await QV(XV), XV._frameGraph.build(), tV._renderingContexts[0] && (await PV.e(696).then((() => PV(65982)))).configureSwapchainOverlaySc … [truncated]
+     }
+     var hV = (VV, XV) => VV.order - XV.order
+   },
+   55477: (VV, XV, PV) => {
+     PV.d(XV, {
+       d: () => jV,
+       f: () => ZV
+     });
+     var tV = PV(55437),
+ ... (146 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/641.js` (Changed code · before: `L395-L448` → after: `L1171-L1183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ceR1171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ce) · [After (L1171-L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/641.js#L1171-L1183) · [Before (L395-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/641.js#L395-L448)

```diff
-             if (FF) break
-           }
-           default:
-             return void oF.e.Error(["Unsupported FourCC code:", (xF = DF, String.fromCharCode(255 & xF, xF >> 8 & 255, xF >> 16 & 255, xF >> 24 & 255))])
-         }
-         var xF;
-         const fF = lF._ExtractLongWordOrder(RF[23]),
-           aF = lF._ExtractLongWordOrder(RF[24]),
-           VF = lF._ExtractLongWordOrder(RF[25]),
-           EF = lF._ExtractLongWordOrder(RF[26]);
-         LF && (IF = FF._getRGBABufferInternalSizedFormat(HF.textureType)), XF = 1, RF[2] & tF && !1 !== WF && (XF = Math.max(1, RF[7]));
-         const dF = sF || 0,
-           nF = FF.getCaps();
-         for (let oF = dF; oF < KF; oF++) {
-           for (hF = RF[4], bF = RF[3], QF = 0; QF < XF; ++QF) {
-             if (-1 === zF || zF === QF) {
- ... (38 more removed lines; see GitHub link above)
+             const [SV, gV] = await Promise.all([eV.popErrorScope(), eV.popErrorScope()]);
+             if (PV) throw PV;
+             const jV = gV ?? SV;
+             if (jV) throw new Error(`createTexture2DFromExternalImage: GPU upload failed: ${jV.message}`, {
+               cause: jV
+             });
+             const ZV = nV.texture;
+             return ZV && fV || (0, tV.c)(677), {
+               texture: ZV,
+               view: ZV.createView(),
+               sampler: fV,
+               width: cV,
+               height: bV
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/641.js` (Changed code · before: `L450` → after: `L1185-L1223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ceR1185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ce) · [After (L1185-L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/641.js#L1185-L1223) · [Before (L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/641.js#L450)

```diff
-             OF += TF ? hF * bF * (TF / 8) : mF, hF *= .5, bF *= .5, hF = Math.max(1, hF), bF = Math.max(1, bF)
+           }, OV = await (VV._dlr?.x(TV, cV, bV, sV, YV, CV, lV, LV, EV)) ?? await EV(TV);
+         return (0, fV.b)(OV), OV
+       } catch (eV) {
+         throw nV.texture?.destroy(), eV
+       } finally {
+         wV?.close()
+       }
+     }
+   },
+   55454: (VV, XV, PV) => {
+     PV.r(XV), PV.d(XV, {
+       generateMipmaps: () => kV,
+       recordMipmaps: () => LV
+     });
+     var tV = PV(55439),
+       pV = PV(55447),
+ ... (23 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/641.js` (Changed code · before: `L452-L465` → after: `L1225-L1305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ceR1225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ce) · [After (L1225-L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/641.js#L1225-L1305) · [Before (L452-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/641.js#L452-L465)

```diff
-           if (void 0 !== sF) break
-         }
-         yF && yF.length > 0 ? HF.sphericalPolynomial = vF.c.ConvertCubeMapToSphericalPolynomial({
-           size: RF[4],
-           right: yF[0],
-           left: yF[1],
-           up: yF[2],
-           down: yF[3],
-           front: yF[4],
-           back: yF[5],
-           format: 5,
-           type: 1,
-           gammaSpace: !1
-         }) : HF.sphericalPolynomial = void 0
+         }, {
+           binding: 1,
+           visibility: tV.e.FRAGMENT,
+           sampler: {}
+         }]
+       })
+     }
+ 
+     function kV(VV, XV, PV) {
+       const tV = VV._device,
+         pV = tV.createCommandEncoder();
+       LV(VV, XV, pV, PV), tV.queue.submit([pV.finish()])
+     }
+ 
+     function LV(VV, XV, PV, tV) {
+       if (XV.mipLevelCount <= 1) return;
+ ... (65 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/641.js` (Changed code · before: `L468` → after: `L1308-L1379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ceR1308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ce) · [After (L1308-L1379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/641.js#L1308-L1379) · [Before (L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/641.js#L468)

```diff
-     lF.StoreLODInAlphaChannel = !1
+   },
+   55458: (VV, XV, PV) => {
+     function tV(VV, XV) {
+       return Math.floor(Math.log2(Math.max(VV, XV))) + 1
+     }
+     PV.d(XV, {
+       e: () => tV
+     })
+   },
+   55434: (VV, XV, PV) => {
+     PV.d(XV, {
+       e: () => jV,
+       f: () => ZV
+     });
+     var tV = PV(55437),
+       pV = PV(55439),
+ ... (56 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/642.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/642.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b8d517a9cca2bd0c50cd6b6cf50c94cb5d431a65571aba6a34cc8f90d109604d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/642.js` (Changed code · before: `L4-L277` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b8d517a9cca2bd0c50cd6b6cf50c94cb5d431a65571aba6a34cc8f90d109604dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b8d517a9cca2bd0c50cd6b6cf50c94cb5d431a65571aba6a34cc8f90d109604d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/642.js#L4) · [Before (L4-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/642.js#L4-L277)

```diff
-   55200: (FF, jF, pF) => {
-     pF.r(jF), pF.d(jF, {
-       _ENVTextureLoader: () => XF
-     });
-     var HF = pF(42745),
-       oF = pF(39410),
-       vF = pF(39433),
-       WF = pF(42805),
-       tF = pF(42641),
-       KF = pF(42807),
-       zF = (pF(42907), pF(55202)),
-       CF = pF(41093),
-       qF = (pF(55212), pF(55228), pF(42878));
-     const gF = "image/png",
-       iF = [134, 22, 135, 150, 246, 214, 150, 54];
- 
- ... (258 more removed lines; see GitHub link above)
+   55521: (VV, XV, PV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/642.js` (Changed code · before: `L281-L285` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b8d517a9cca2bd0c50cd6b6cf50c94cb5d431a65571aba6a34cc8f90d109604dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b8d517a9cca2bd0c50cd6b6cf50c94cb5d431a65571aba6a34cc8f90d109604d) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/642.js#L8-L12) · [Before (L281-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/642.js#L281-L285)

```diff
-     var HF = pF(39410),
-       oF = pF(39433),
-       vF = pF(42805),
-       WF = pF(39416),
-       tF = pF(39509);
+     var tV = PV(39969),
+       pV = PV(40003),
+       fV = PV(43320),
+       IV = PV(39975),
+       SV = PV(40089);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/642.js` (Changed code · before: `L297` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b8d517a9cca2bd0c50cd6b6cf50c94cb5d431a65571aba6a34cc8f90d109604dR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b8d517a9cca2bd0c50cd6b6cf50c94cb5d431a65571aba6a34cc8f90d109604d) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/642.js#L24) · [Before (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/642.js#L297)

```diff
-         FF.TE()?.Gl().flushFramebuffer();
+         VV.xJ()?.QL().flushFramebuffer();
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/642.js` (Changed code · before: `L340` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b8d517a9cca2bd0c50cd6b6cf50c94cb5d431a65571aba6a34cc8f90d109604dR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b8d517a9cca2bd0c50cd6b6cf50c94cb5d431a65571aba6a34cc8f90d109604d) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/642.js#L67) · [Before (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/642.js#L340)

```diff
-         const oF = FF instanceof Float32Array ? FF : Float32Array.from(FF),
+         const pV = VV instanceof Float32Array ? VV : Float32Array.from(VV),
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/642.js` (Changed code · before: `L399` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b8d517a9cca2bd0c50cd6b6cf50c94cb5d431a65571aba6a34cc8f90d109604dR126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b8d517a9cca2bd0c50cd6b6cf50c94cb5d431a65571aba6a34cc8f90d109604d) · [After (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/642.js#L126) · [Before (L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/642.js#L399)

```diff
-               isNaN(yF) && (yF = 0), isNaN(JF) && (JF = 0), isNaN(RF) && (RF = 0), 0 === FF.type && (yF /= 255, JF /= 255, RF /= 255), FF.gammaSpace && (yF = Math.pow((0, oF.Clamp)(yF), WF.g), JF = Math.pow((0, oF.Clamp)(JF), WF.g), RF = Math.pow((0, oF.Clamp)(RF), WF.g));
+               isNaN(nV) && (nV = 0), isNaN(eV) && (eV = 0), isNaN(sV) && (sV = 0), 0 === VV.type && (nV /= 255, eV /= 255, sV /= 255), VV.gammaSpace && (nV = Math.pow((0, pV.Clamp)(nV), IV.l), eV = Math.pow((0, pV.Clamp)(eV), IV.l), sV = Math.pow((0, pV.Clamp)(sV), IV.l));
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/642.js` (Changed code · before: `L408` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b8d517a9cca2bd0c50cd6b6cf50c94cb5d431a65571aba6a34cc8f90d109604dR135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b8d517a9cca2bd0c50cd6b6cf50c94cb5d431a65571aba6a34cc8f90d109604d) · [After (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/642.js#L135) · [Before (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/642.js#L408)

```diff
-               const hF = new tF.e(yF, JF, RF);
+               const UV = new SV.d(nV, eV, sV);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/642.js` (Changed code · before: `L418` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b8d517a9cca2bd0c50cd6b6cf50c94cb5d431a65571aba6a34cc8f90d109604dR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b8d517a9cca2bd0c50cd6b6cf50c94cb5d431a65571aba6a34cc8f90d109604d) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/642.js#L145) · [Before (L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/642.js#L418)

```diff
-     zF._FileFaces = [new KF("right", new HF.q(1, 0, 0), new HF.q(0, 0, -1), new HF.q(0, -1, 0)), new KF("left", new HF.q(-1, 0, 0), new HF.q(0, 0, 1), new HF.q(0, -1, 0)), new KF("up", new HF.q(0, 1, 0), new HF.q(1, 0, 0), new HF.q(0, 0, 1)), new KF("down", new HF.q(0, -1, 0), ne … [truncated]
+     jV._FileFaces = [new gV("right", new tV.o(1, 0, 0), new tV.o(0, 0, -1), new tV.o(0, -1, 0)), new gV("left", new tV.o(-1, 0, 0), new tV.o(0, 0, 1), new tV.o(0, -1, 0)), new gV("up", new tV.o(0, 1, 0), new tV.o(1, 0, 0), new tV.o(0, 0, 1)), new gV("down", new tV.o(0, -1, 0), ne … [truncated]
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/642.js` (Changed code · before: `L420` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b8d517a9cca2bd0c50cd6b6cf50c94cb5d431a65571aba6a34cc8f90d109604dR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b8d517a9cca2bd0c50cd6b6cf50c94cb5d431a65571aba6a34cc8f90d109604d) · [After (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/642.js#L147) · [Before (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/642.js#L420)

```diff
-   55212: (FF, jF, pF) => {
+   55517: (VV, XV, PV) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/642.js` (Changed code · before: `L422` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b8d517a9cca2bd0c50cd6b6cf50c94cb5d431a65571aba6a34cc8f90d109604dR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b8d517a9cca2bd0c50cd6b6cf50c94cb5d431a65571aba6a34cc8f90d109604d) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/642.js#L149) · [Before (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/642.js#L422)

```diff
-       c: () => vF
+       DDSTools: () => LV
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/642.js` (Changed code · before: `L424-L425` → after: `L151-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b8d517a9cca2bd0c50cd6b6cf50c94cb5d431a65571aba6a34cc8f90d109604dR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b8d517a9cca2bd0c50cd6b6cf50c94cb5d431a65571aba6a34cc8f90d109604d) · [After (L151-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/642.js#L151-L164) · [Before (L424-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/642.js#L424-L425)

```diff
-     var HF = pF(55202),
-       oF = pF(55217);
+     var tV = PV(40003),
+       pV = PV(41666),
+       fV = PV(55521),
+       IV = PV(43410);
+     const SV = 131072,
+       gV = 131072;
+ 
+     function jV(VV) {
+       return VV.charCodeAt(0) + (VV.charCodeAt(1) << 8) + (VV.charCodeAt(2) << 16) + (VV.charCodeAt(3) << 24)
+     }
+     const ZV = jV("DXT1"),
+       cV = jV("DXT3"),
+       bV = jV("DXT5"),
+       kV = jV("DX10");
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/642.js` (Changed code · before: `L427-L432` → after: `L166-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b8d517a9cca2bd0c50cd6b6cf50c94cb5d431a65571aba6a34cc8f90d109604dR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b8d517a9cca2bd0c50cd6b6cf50c94cb5d431a65571aba6a34cc8f90d109604d) · [After (L166-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/642.js#L166-L325) · [Before (L427-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/642.js#L427-L432)

```diff
-       static ExpandRGBDTexture(FF) {
-         const jF = FF._texture;
-         if (!jF || !FF.isRGBD) return;
-         const oF = jF.Gl(),
-           vF = oF.getCaps(),
-           WF = jF.isReady;
+       static GetDDSInfo(VV) {
+         const XV = new Int32Array(VV.buffer, VV.byteOffset, 31),
+           PV = new Int32Array(VV.buffer, VV.byteOffset, 35);
+         let tV = 1;
+         XV[2] & SV && (tV = Math.max(1, XV[7]));
+         const pV = XV[21],
+           fV = pV === kV ? PV[32] : 0;
+         let IV = 0;
+         switch (pV) {
+           case 113:
+             IV = 2;
+             break;
+           case 116:
+             IV = 1;
+             break;
+           case kV:
+ ... (144 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/642.js` (Changed code · before: `L434-L461` → after: `L327-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b8d517a9cca2bd0c50cd6b6cf50c94cb5d431a65571aba6a34cc8f90d109604dR327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b8d517a9cca2bd0c50cd6b6cf50c94cb5d431a65571aba6a34cc8f90d109604d) · [After (L327-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/642.js#L327-L426) · [Before (L434-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/642.js#L434-L461)

```diff
-         vF.textureHalfFloatRender && vF.textureHalfFloatLinearFiltering ? (tF = !0, jF.type = 2) : vF.textureFloatRender && vF.textureFloatLinearFiltering && (tF = !0, jF.type = 1), tF && (jF.isReady = !1, jF._isRGBD = !1, jF.invertY = !1);
-         const KF = async () => {
-           const vF = oF.isWebGPU,
-             WF = vF ? 1 : 0;
-           jF.isReady = !1, vF ? await pF.e(676).then((() => pF(65847))) : await pF.e(658).then((() => pF(65850)));
-           const tF = new HF.c("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, oF, !1, void 0, jF.type, void 0, null, !1, void 0, WF);
-           tF.externalTextureSamplerBinding = !0;
-           const KF = oF.createRenderTargetTexture(jF.width, {
-             generateDepthBuffer: !1,
-             generateMipMaps: !1,
-             generateStencilBuffer: !1,
-             samplingMode: jF.samplingMode,
-             type: jF.type,
-             format: 5
-           });
-           tF.onEffectCreatedObservable.addOnce((pF => {
- ... (12 more removed lines; see GitHub link above)
+         if (tV.isFourCC) switch (YV = sV[21], YV) {
+           case ZV:
+             WV = 8, rV = 33777;
+             break;
+           case cV:
+             WV = 16, rV = 33778;
+             break;
+           case bV:
+             WV = 16, rV = 33779;
+             break;
+           case 113:
+             aV = !0, dV = 64;
+             break;
+           case 116:
+             aV = !0, dV = 128;
+             break;
+ ... (84 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/643.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/643.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d737fca56af6b5928026f2288fefa40f57998248ce270676916482412cd985f2)

#### 1. `bundles/preprod.bloxd.io/chunks/js/643.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d737fca56af6b5928026f2288fefa40f57998248ce270676916482412cd985f2R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d737fca56af6b5928026f2288fefa40f57998248ce270676916482412cd985f2) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/643.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/643.js#L2)

```diff
- export const ids = [643];
+ export const ids = [642, 643];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/643.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d737fca56af6b5928026f2288fefa40f57998248ce270676916482412cd985f2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d737fca56af6b5928026f2288fefa40f57998248ce270676916482412cd985f2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/643.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/643.js#L4)

```diff
-   55180: (FF, jF, pF) => {
+   55530: (VV, XV, PV) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/643.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d737fca56af6b5928026f2288fefa40f57998248ce270676916482412cd985f2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d737fca56af6b5928026f2288fefa40f57998248ce270676916482412cd985f2) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/643.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/643.js#L6)

```diff
-       _IESTextureLoader: () => tF
+       _DDSTextureLoader: () => fV
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/643.js` (Changed code · before: `L8` → after: `L8-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d737fca56af6b5928026f2288fefa40f57998248ce270676916482412cd985f2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d737fca56af6b5928026f2288fefa40f57998248ce270676916482412cd985f2) · [After (L8-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/643.js#L8-L195) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/643.js#L8)

```diff
-     var HF = pF(39433);
+     var tV = PV(43320),
+       pV = PV(55517);
+     class fV {
+       constructor() {
+         this.supportCascades = !0
+       }
+       loadCubeData(VV, XV, PV, fV) {
+         const IV = XV.QL();
+         let SV, gV = !1,
+           jV = 1e3;
+         if (Array.isArray(VV))
+           for (let tV = 0; tV < VV.length; tV++) {
+             const PV = VV[tV];
+             SV = pV.DDSTools.GetDDSInfo(PV), XV.width = SV.width, XV.height = SV.height, gV = (SV.isRGB || SV.isLuminance || SV.mipmapCount > 1) && XV.generateMipMaps, IV._unpackFlipY(SV.isCompressed), pV.DDSTools.UploadDDSLevels(IV, XV, PV, SV, gV, 6, -1, tV), SV.isFourCC || 1 ! … [truncated]
+           } else {
+             const fV = VV;
+ ... (172 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/643.js` (Changed code · before: `L11` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d737fca56af6b5928026f2288fefa40f57998248ce270676916482412cd985f2R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d737fca56af6b5928026f2288fefa40f57998248ce270676916482412cd985f2) · [After (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/643.js#L198) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/643.js#L11)

```diff
-       return FF.split(" ").filter((FF => "" !== FF)).map((FF => parseFloat(FF)))
+       return VV.charCodeAt(0) + (VV.charCodeAt(1) << 8) + (VV.charCodeAt(2) << 16) + (VV.charCodeAt(3) << 24)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/643.js` (Changed code · before: `L13-L17` → after: `L200-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d737fca56af6b5928026f2288fefa40f57998248ce270676916482412cd985f2R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d737fca56af6b5928026f2288fefa40f57998248ce270676916482412cd985f2) · [After (L200-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/643.js#L200-L465) · [Before (L13-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/643.js#L13-L17)

```diff
- 
-     function vF(FF, jF, pF) {
-       for (; pF.length !== jF;) {
-         const jF = oF(FF.lines[FF.index++]);
-         pF.push(...jF)
+     const ZV = jV("DXT1"),
+       cV = jV("DXT3"),
+       bV = jV("DXT5"),
+       kV = jV("DX10");
+     class LV {
+       static GetDDSInfo(VV) {
+         const XV = new Int32Array(VV.buffer, VV.byteOffset, 31),
+           PV = new Int32Array(VV.buffer, VV.byteOffset, 35);
+         let tV = 1;
+         XV[2] & SV && (tV = Math.max(1, XV[7]));
+         const pV = XV[21],
+           fV = pV === kV ? PV[32] : 0;
+         let IV = 0;
+         switch (pV) {
+           case 113:
+             IV = 2;
+ ... (250 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/643.js` (Changed code · before: `L20-L101` → after: `L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d737fca56af6b5928026f2288fefa40f57998248ce270676916482412cd985f2R468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d737fca56af6b5928026f2288fefa40f57998248ce270676916482412cd985f2) · [After (L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/643.js#L468) · [Before (L20-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/643.js#L20-L101)

```diff
- 
-     function WF(FF, jF, pF) {
-       let oF = 0,
-         vF = 0,
-         WF = 0,
-         tF = 0,
-         KF = 0,
-         zF = 0;
-       for (let HF = 0; HF < FF.numberOfHorizontalAngles - 1; HF++)
-         if (pF < FF.horizontalAngles[HF + 1] || HF === FF.numberOfHorizontalAngles - 2) {
-           vF = HF, WF = FF.horizontalAngles[HF], tF = FF.horizontalAngles[HF + 1];
-           break
-         } for (let HF = 0; HF < FF.numberOfVerticalAngles - 1; HF++)
-         if (jF < FF.verticalAngles[HF + 1] || HF === FF.numberOfVerticalAngles - 2) {
-           oF = HF, KF = FF.verticalAngles[HF], zF = FF.verticalAngles[HF + 1];
-           break
- ... (66 more removed lines; see GitHub link above)
+     LV.StoreLODInAlphaChannel = !1
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/644.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/644.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69)

#### 1. `bundles/preprod.bloxd.io/chunks/js/644.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/644.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/644.js#L4)

```diff
-   55195: (FF, jF, pF) => {
+   55547: (VV, XV, PV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/644.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/644.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/644.js#L6)

```diff
-       _BasisTextureLoader: () => JF
+       _ENVTextureLoader: () => OV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/644.js` (Changed code · before: `L8-L28` → after: `L8-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69) · [After (L8-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/644.js#L8-L85) · [Before (L8-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/644.js#L8-L28)

```diff
-     var HF, oF = pF(42910),
-       vF = pF(41093),
-       WF = pF(43248),
-       tF = pF(42641);
- 
-     function KF() {
-       const FF = 0,
-         jF = 1,
-         pF = 2,
-         HF = 3,
-         oF = 6,
-         vF = 8,
-         WF = 9,
-         tF = 10,
-         KF = 14;
-       let zF = null;
- ... (5 more removed lines; see GitHub link above)
+     var tV = PV(43274),
+       pV = PV(39969),
+       fV = PV(40003),
+       IV = PV(43320),
+       SV = PV(43171),
+       gV = PV(43328),
+       jV = (PV(43431), PV(55549)),
+       ZV = PV(41666),
+       cV = (PV(55558), PV(55584), PV(43405));
+     const bV = "image/png",
+       kV = [134, 22, 135, 150, 246, 214, 150, 54];
+ 
+     function LV(VV) {
+       const XV = new DataView(VV.buffer, VV.byteOffset, VV.byteLength);
+       let PV = 0;
+       for (let IV = 0; IV < kV.length; IV++)
+ ... (62 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/644.js` (Changed code · before: `L30-L43` → after: `L87-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69) · [After (L87-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/644.js#L87-L186) · [Before (L30-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/644.js#L30-L43)

```diff
-           WF = function(FF, jF, pF, HF) {
-             const oF = new Uint16Array(4),
-               vF = new Uint16Array(pF * HF),
-               WF = pF / 4,
-               tF = HF / 4;
-             for (let KF = 0; KF < tF; KF++)
-               for (let HF = 0; HF < WF; HF++) {
-                 const tF = jF + 8 * (KF * WF + HF);
-                 oF[0] = FF[tF] | FF[tF + 1] << 8, oF[1] = FF[tF + 2] | FF[tF + 3] << 8, oF[2] = (2 * (31 & oF[0]) + 1 * (31 & oF[1])) / 3 | (2 * (2016 & oF[0]) + 1 * (2016 & oF[1])) / 3 & 2016 | (2 * (63488 & oF[0]) + 1 * (63488 & oF[1])) / 3 & 63488, oF[3] = (2 * (31 & oF[1]) +  … [truncated]
-                 for (let jF = 0; jF < 4; jF++) {
-                   const WF = FF[tF + 4 + jF];
-                   let zF = (4 * KF + jF) * pF + 4 * HF;
-                   vF[zF++] = oF[3 & WF], vF[zF++] = oF[WF >> 2 & 3], vF[zF++] = oF[WF >> 4 & 3], vF[zF] = oF[WF >> 6 & 3]
-                 }
+           const PV = XV.createTexture(null, !0, !0, null, 1, null, (VV => {
+             bV(VV)
+           }), VV);
+           tV?.onEffectCreatedObservable.addOnce((SV => {
+             SV.executeWhenCompiled((() => {
+               tV.externalTextureSamplerBinding = !0, tV.onApply = tV => {
+                 tV._bindTexture("textureSampler", PV), tV.setFloat2("scale", 1, XV._features.needsInvertingBitmap && VV instanceof ImageBitmap ? -1 : 1)
+               }, XV.scenes.length && (XV.scenes[0].postProcessManager.directRender([tV], jV, !0, fV, IV), XV.restoreDefaultFramebuffer(), PV.dispose(), URL.revokeObjectURL(pV), cV())
+             }))
+           }))
+         } else {
+           if (XV._uploadImageToTexture(ZV, VV, fV, IV), SV) {
+             const PV = gV[IV];
+             PV && XV._uploadImageToTexture(PV._texture, VV, fV, 0)
+           }
+           cV()
+ ... (84 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/644.js` (Changed code · before: `L198-L212` → after: `L190-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69) · [After (L190-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/644.js#L190-L192) · [Before (L198-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/644.js#L198-L212)

```diff
-         else {
-           FF.width = KF.width, FF.height = KF.height, FF.generateMipMaps = jF.fileInfo.images[oF].levels.length > 1;
-           const HF = yF.GetInternalFormatFromBasisFormat(jF.format, pF);
-           FF.format = HF, sF(FF, pF);
-           const tF = jF.fileInfo.images[oF].levels;
-           for (let jF = 0; jF < tF.length; jF++) {
-             const vF = tF[jF];
-             pF._uploadCompressedDataToTextureDirectly(FF, HF, vF.width, vF.height, vF.transcodedPixels, oF, jF)
-           }!pF._features.basisNeedsPOT || Math.log2(FF.width) % 1 === 0 && Math.log2(FF.height) % 1 === 0 || (vF.e.Warn("Loaded .basis texture width and height are not a power of two. Texture wrapping will be set to Texture.CLAMP_ADDRESSMODE as other modes are not supported with  … [truncated]
-         }
-       }
-     }, yF = {
-       JSModuleURL: zF.JSModuleURL,
-       WasmModuleURL: zF.WasmModuleURL,
-       GetInternalFormatFromBasisFormat: (FF, jF) => {
+           CV.push(jV)
+         }
+       if (await Promise.all(CV), XV.length < ZV) {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/644.js` (Changed code · before: `L214-L216` → after: `L194-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69) · [After (L194-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/644.js#L194-L198) · [Before (L214-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/644.js#L214-L216)

```diff
-         switch (FF) {
-           case HF.cTFETC1:
-             pF = 36196;
+         const tV = Math.pow(2, ZV - 1 - XV.length),
+           pV = tV * tV * 4;
+         switch (VV.type) {
+           case 0:
+             PV = new Uint8Array(pV);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/644.js` (Changed code · before: `L218-L219` → after: `L200-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69) · [After (L200-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/644.js#L200-L201) · [Before (L218-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/644.js#L218-L219)

```diff
-           case HF.cTFBC1:
-             pF = 33776;
+           case 2:
+             PV = new Uint16Array(pV);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/644.js` (Changed code · before: `L221-L238` → after: `L203-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69) · [After (L203-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/644.js#L203-L222) · [Before (L221-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/644.js#L221-L238)

```diff
-           case HF.cTFBC4:
-             pF = 33779;
-             break;
-           case HF.cTFASTC_4x4:
-             pF = 37808;
-             break;
-           case HF.cTFETC2:
-             pF = 37496;
-             break;
-           case HF.cTFBC7:
-             pF = 36492
-         }
-         if (void 0 === pF) throw "The chosen Basis transcoder format is not currently supported";
-         return pF
-       },
-       TranscodeAsync: lF,
- ... (2 more removed lines; see GitHub link above)
+           case 1:
+             PV = new Float32Array(pV)
+         }
+         for (let fV = XV.length; fV < ZV; fV++)
+           for (let XV = 0; XV < 6; XV++) kV._uploadArrayBufferViewToTexture(nV?.texture || VV, PV, XV, fV)
+       }
+       if (nV) {
+         const XV = VV._irradianceTexture;
+         VV._irradianceTexture = null, kV._releaseTexture(VV), nV._swapAndDie(VV), VV._irradianceTexture = XV
+       }
+       wV && wV.dispose(), TV && (VV._lodTextureHigh && VV._lodTextureHigh._texture && (VV._lodTextureHigh._texture.isReady = !0), VV._lodTextureMid && VV._lodTextureMid._texture && (VV._lodTextureMid._texture.isReady = !0), VV._lodTextureLow && VV._lodTextureLow._texture && (VV._ … [truncated]
+     }
+ 
+     function lV(VV, XV) {
+       const PV = (XV = TV(XV)).irradiance;
+       if (!PV) return;
+ ... (4 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/644.js` (Changed code · before: `L245` → after: `L229-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69) · [After (L229-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/644.js#L229-L372) · [Before (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/644.js#L245)

```diff
-         const WF = jF.Gl().getCaps(),
+         const fV = LV(VV);
+         if (fV) {
+           XV.width = fV.width, XV.height = fV.width;
+           try {
+             (0, EV.b)(), lV(XV, fV), eV(XV, VV, fV).then((() => {
+               XV.isReady = !0, XV.onLoadedObservable.notifyObservers(XV), XV.onLoadedObservable.clear(), tV && tV()
+             }), (VV => {
+               pV?.("Can not upload environment levels", VV)
+             }))
+           } catch (IV) {
+             pV?.("Can not upload environment file", IV)
+           }
+         } else pV && pV("Can not parse the environment file", null)
+       }
+       loadData() {
+         throw ".env not supported in 2d."
+ ... (128 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/644.js` (Changed code · before: `L247-L253` → after: `L374-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69) · [After (L374-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/644.js#L374-L409) · [Before (L247-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/644.js#L247-L253)

```diff
-             supportedCompressionFormats: {
-               etc1: !!WF.etc1,
-               s3tc: !!WF.s3tc,
-               pvrtc: !!WF.pvrtc,
-               etc2: !!WF.etc2,
-               astc: !!WF.astc,
-               bc7: !!WF.bptc
+             ...VV,
+             ...pV,
+             size: PV
+           }
+         }
+         const tV = new fV.c;
+         let gV = 0;
+         const jV = 2 / VV.size,
+           ZV = jV,
+           cV = .5 * jV,
+           bV = cV - 1;
+         for (let fV = 0; fV < 6; fV++) {
+           const XV = this._FileFaces[fV],
+             PV = VV[XV.name];
+           let kV = bV;
+           const LV = 5 === VV.format ? 4 : 3;
+ ... (20 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/644.js` (Changed code · before: `L255-L279` → after: `L411-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69R411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69) · [After (L411-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/644.js#L411-L454) · [Before (L255-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/644.js#L255-L279)

```diff
-           };
-         lF(FF, tF).then((FF => {
-           const pF = FF.fileInfo.images[0].levels.length > 1 && jF.generateMipMaps;
-           ZF(jF, FF), jF.Gl()._setCubeMapTextureParams(jF, pF), jF.isReady = !0, jF.onLoadedObservable.notifyObservers(jF), jF.onLoadedObservable.clear(), HF && HF()
-         })).catch((FF => {
-           oF.l.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), jF.isReady = !0, vF && vF(FF)
-         }))
-       }
-       loadData(FF, jF, pF) {
-         const HF = jF.Gl().getCaps(),
-           vF = {
-             supportedCompressionFormats: {
-               etc1: !!HF.etc1,
-               s3tc: !!HF.s3tc,
-               pvrtc: !!HF.pvrtc,
-               etc2: !!HF.etc2,
- ... (9 more removed lines; see GitHub link above)
+             kV += ZV
+           }
+         }
+         const kV = 6 * (4 * Math.PI) / 6 / gV;
+         return tV.scaleInPlace(kV), tV.convertIncidentRadianceToIrradiance(), tV.convertIrradianceToLambertianRadiance(), fV.f.FromHarmonics(tV)
+       }
+     }
+     jV._FileFaces = [new gV("right", new tV.o(1, 0, 0), new tV.o(0, 0, -1), new tV.o(0, -1, 0)), new gV("left", new tV.o(-1, 0, 0), new tV.o(0, 0, 1), new tV.o(0, -1, 0)), new gV("up", new tV.o(0, 1, 0), new tV.o(1, 0, 0), new tV.o(0, 0, 1)), new gV("down", new tV.o(0, -1, 0), ne … [truncated]
+   },
+   55558: (VV, XV, PV) => {
+     PV.d(XV, {
+       e: () => fV
+     });
+     var tV = PV(55549),
+       pV = PV(55567);
+     class fV {
+ ... (28 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/644.js` (Changed code · before: `L281-L283` → after: `L456-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69R456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69) · [After (L456-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/644.js#L456-L461) · [Before (L281-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/644.js#L281-L283)

```diff
-         })).catch((FF => {
-           oF.l.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), oF.l.Warn(`Failed to transcode Basis file: ${FF}`), pF(0, 0, !1, !1, (() => {}), !0)
-         }))
+         };
+         SV && (IV ? gV() : VV.onLoadObservable.addOnce(gV))
+       }
+       static async EncodeTextureToRGBD(VV, XV) {
+         let tV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         return XV.QL().isWebGPU ? await PV.e(679).then((() => PV(66012))) : await PV.e(661).then((() => PV(66008))), await (0, pV.d)("rgbdEncode", VV, XV, tV, 1, 5)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/645.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/645.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e9efd8a4ad680d88cd23533baf4b08f7ca3586b3c3dc9508b88220fa1a70be85)

#### 1. `bundles/preprod.bloxd.io/chunks/js/645.js` (Changed code · before: `L4-L936` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e9efd8a4ad680d88cd23533baf4b08f7ca3586b3c3dc9508b88220fa1a70be85R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e9efd8a4ad680d88cd23533baf4b08f7ca3586b3c3dc9508b88220fa1a70be85) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/645.js#L4) · [Before (L4-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/645.js#L4-L936)

```diff
-   55221: (FF, jF, pF) => {
-     pF.d(jF, {
-       d: () => yF
-     });
-     var HF = pF(39429),
-       oF = pF(39410),
-       vF = pF(43248),
-       WF = pF(42950),
-       tF = pF(42745),
-       KF = pF(41093),
-       zF = pF(42934),
-       CF = pF(42961),
-       qF = pF(39420),
-       gF = pF(42701),
-       iF = pF(42920),
-       lF = pF(42995);
- ... (917 more removed lines; see GitHub link above)
+   55524: (VV, XV, PV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/645.js` (Changed code · before: `L938-L944` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e9efd8a4ad680d88cd23533baf4b08f7ca3586b3c3dc9508b88220fa1a70be85R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e9efd8a4ad680d88cd23533baf4b08f7ca3586b3c3dc9508b88220fa1a70be85) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/645.js#L6) · [Before (L938-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/645.js#L938-L944)

```diff
-       Dispose: () => JF,
-       DumpData: () => yF,
-       DumpDataAsync: () => ZF,
-       DumpFramebuffer: () => sF,
-       DumpTools: () => RF,
-       EncodeImageAsync: () => lF,
-       RegisterDumpTools: () => hF
+       _IESTextureLoader: () => SV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/645.js` (Changed code · before: `L946-L1057` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e9efd8a4ad680d88cd23533baf4b08f7ca3586b3c3dc9508b88220fa1a70be85R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e9efd8a4ad680d88cd23533baf4b08f7ca3586b3c3dc9508b88220fa1a70be85) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/645.js#L8) · [Before (L946-L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/645.js#L946-L1057)

```diff
-     var HF = pF(42813),
-       oF = pF(55210),
-       vF = pF(42910),
-       WF = pF(39433),
-       tF = pF(39427),
-       KF = pF(41093),
-       zF = pF(42869),
-       CF = pF(42815);
-     let qF = null;
-     async function gF() {
-       return qF || (qF = async function() {
-         const FF = tF.e.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
-         FF instanceof OffscreenCanvas && KF.e.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
-         const {
-           ThinEngine: jF
-         } = await Promise.resolve().then((() => pF(42657)));
- ... (96 more removed lines; see GitHub link above)
+     var tV = PV(40003);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/645.js` (Changed code · before: `L1059-L1063` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e9efd8a4ad680d88cd23533baf4b08f7ca3586b3c3dc9508b88220fa1a70be85R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e9efd8a4ad680d88cd23533baf4b08f7ca3586b3c3dc9508b88220fa1a70be85) · [After (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/645.js#L10-L11) · [Before (L1059-L1063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/645.js#L1059-L1063)

```diff
-     function yF(FF, jF, pF, HF) {
-       let oF = arguments.length > 5 ? arguments[5] : void 0;
-       void 0 !== oF || HF || (oF = ""), ZF(FF, jF, pF, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", oF, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.len … [truncated]
-         HF && HF(FF)
-       }))
+     function pV(VV) {
+       return VV.split(" ").filter((VV => "" !== VV)).map((VV => parseFloat(VV)))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/645.js` (Changed code · before: `L1066-L1069` → after: `L14-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e9efd8a4ad680d88cd23533baf4b08f7ca3586b3c3dc9508b88220fa1a70be85R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e9efd8a4ad680d88cd23533baf4b08f7ca3586b3c3dc9508b88220fa1a70be85) · [After (L14-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/645.js#L14-L18) · [Before (L1066-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/645.js#L1066-L1069)

```diff
-     function JF() {
-       qF && (qF?.then((FF => {
-         FF.canvas instanceof HTMLCanvasElement && FF.canvas.remove(), FF.dumpEngine && (FF.dumpEngine.engine.dispose(), FF.dumpEngine.renderer.dispose(), FF.dumpEngine.wrapper.dispose())
-       })), qF = null)
+     function fV(VV, XV, PV) {
+       for (; PV.length !== XV;) {
+         const XV = pV(VV.lines[VV.index++]);
+         PV.push(...XV)
+       }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/645.js` (Changed code · before: `L1079-L1082` → after: `L21-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e9efd8a4ad680d88cd23533baf4b08f7ca3586b3c3dc9508b88220fa1a70be85R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e9efd8a4ad680d88cd23533baf4b08f7ca3586b3c3dc9508b88220fa1a70be85) · [After (L21-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/645.js#L21-L44) · [Before (L1079-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/645.js#L1079-L1082)

```diff
-     function hF() {
-       if (DF) return;
-       DF = !0;
-       vF.l.DumpData = yF, vF.l.DumpDataAsync = ZF, vF.l.DumpFramebuffer = sF
+     function IV(VV, XV, PV) {
+       let pV = 0,
+         fV = 0,
+         IV = 0,
+         SV = 0,
+         gV = 0,
+         jV = 0;
+       for (let tV = 0; tV < VV.numberOfHorizontalAngles - 1; tV++)
+         if (PV < VV.horizontalAngles[tV + 1] || tV === VV.numberOfHorizontalAngles - 2) {
+           fV = tV, IV = VV.horizontalAngles[tV], SV = VV.horizontalAngles[tV + 1];
+           break
+         } for (let tV = 0; tV < VV.numberOfVerticalAngles - 1; tV++)
+         if (XV < VV.verticalAngles[tV + 1] || tV === VV.numberOfVerticalAngles - 2) {
+           pV = tV, gV = VV.verticalAngles[tV], jV = VV.verticalAngles[tV + 1];
+           break
+         } const ZV = SV - IV,
+ ... (8 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/645.js` (Changed code · before: `L1084-L1117` → after: `L46-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e9efd8a4ad680d88cd23533baf4b08f7ca3586b3c3dc9508b88220fa1a70be85R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e9efd8a4ad680d88cd23533baf4b08f7ca3586b3c3dc9508b88220fa1a70be85) · [After (L46-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/645.js#L46-L48) · [Before (L1084-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/645.js#L1084-L1117)

```diff
-   },
-   55217: (FF, jF, pF) => {
-     pF.d(jF, {
-       d: () => iF,
-       e: () => lF,
-       h: () => sF
-     });
-     var HF = pF(43248),
-       oF = pF(55221),
-       vF = pF(42813),
-       WF = pF(55202),
-       tF = pF(42835),
-       KF = pF(55226),
-       zF = pF(42815);
-     class CF extends WF.c {
-       getClassName() {
- ... (18 more removed lines; see GitHub link above)
+     class SV {
+       constructor() {
+         this.supportCascades = !1
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/645.js` (Changed code · before: `L1119-L1120` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e9efd8a4ad680d88cd23533baf4b08f7ca3586b3c3dc9508b88220fa1a70be85R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e9efd8a4ad680d88cd23533baf4b08f7ca3586b3c3dc9508b88220fa1a70be85) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/645.js#L50-L51) · [Before (L1119-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/645.js#L1119-L1120)

```diff
-       static _Parse(FF, jF, pF, HF) {
-         return tF.b.Parse((() => new CF(FF.name, FF.options, jF, FF.renderTargetSamplingMode, FF._engine, FF.reusable)), FF, pF, HF)
+       loadCubeData() {
+         throw ".ies not supported in Cube."
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/645.js` (Changed code · before: `L1122-L1137` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e9efd8a4ad680d88cd23533baf4b08f7ca3586b3c3dc9508b88220fa1a70be85R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e9efd8a4ad680d88cd23533baf4b08f7ca3586b3c3dc9508b88220fa1a70be85) · [After (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/645.js#L53-L54) · [Before (L1122-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/645.js#L1122-L1137)

```diff
-     }(() => {
-       var FF;
-       let jF, pF = WF.c,
-         HF = [];
-       FF = class extends pF {
-         get face() {
-           return this._effectWrapper.face
-         }
-         set face(FF) {
-           this._effectWrapper.face = FF
-         }
-         getClassName() {
-           return "PassCubePostProcess"
-         }
-         constructor(FF, jF) {
-           let pF = arguments.length > 4 ? arguments[4] : void 0;
+       loadData(VV, XV, PV) {
+         const tV = function(VV) {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/645.js` (Changed code · before: `L1139-L1382` → after: `L56-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e9efd8a4ad680d88cd23533baf4b08f7ca3586b3c3dc9508b88220fa1a70be85R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e9efd8a4ad680d88cd23533baf4b08f7ca3586b3c3dc9508b88220fa1a70be85) · [After (L56-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/645.js#L56-L65) · [Before (L1139-L1382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/645.js#L1139-L1382)

```diff
-             size: "number" === typeof jF ? jF : void 0,
-             camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-             samplingMode: arguments.length > 3 ? arguments[3] : void 0,
-             engine: pF,
-             reusable: arguments.length > 5 ? arguments[5] : void 0,
-             textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
-             blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
-             ...jF
-           };
-           super(FF, KF.h.FragmentUrl, {
-             effectWrapper: "number" !== typeof jF && jF.effectWrapper ? void 0 : new KF.e(FF, pF, oF),
-             ...oF
-           }), (0, vF.k)(this, HF)
-         }
-         static _Parse(jF, pF, HF, oF) {
-           return tF.b.Parse((() => new FF(jF.name, jF.options, pF, jF.renderTargetSamplingMode, jF._engine, jF.reusable)), jF, HF, oF)
- ... (228 more removed lines; see GitHub link above)
+               lines: new TextDecoder("utf-8").decode(VV).split("\n"),
+               index: 0
+             },
+             PV = {
+               version: XV.lines[0],
+               candelaValues: [],
+               horizontalAngles: [],
+               verticalAngles: [],
+               numberOfHorizontalAngles: 0,
+               numberOfVerticalAngles: 0
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/645.js` (Changed code · before: `L1384-L2017` → after: `L67-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e9efd8a4ad680d88cd23533baf4b08f7ca3586b3c3dc9508b88220fa1a70be85R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e9efd8a4ad680d88cd23533baf4b08f7ca3586b3c3dc9508b88220fa1a70be85) · [After (L67-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/645.js#L67-L99) · [Before (L1384-L2017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/645.js#L1384-L2017)

```diff
-             const jF = KF.renderTarget;
-             jF && (WF.postProcessManager.directRender([zF], jF), tF.unBindFramebuffer(jF), KF.disposeFramebufferObjects(), zF.dispose(), KF.getInternalTexture().isReady = !0)
-           }))
-         })), KF
-       },
-       ApplyPostProcess: iF,
-       ToHalfFloat: gF.k,
-       FromHalfFloat: gF.c,
-       GetTextureDataAsync: lF
-     }
-   },
-   55202: (FF, jF, pF) => {
-     pF.d(jF, {
-       c: () => lF
-     });
-     var HF = pF(42813),
- ... (618 more removed lines; see GitHub link above)
+           for (XV.index = 1; XV.lines.length > 0 && !XV.lines[XV.index].includes("TILT=");) XV.index++;
+           XV.lines[XV.index].includes("INCLUDE"), XV.index++;
+           const tV = pV(XV.lines[XV.index++]);
+           PV.numberOfLights = tV[0], PV.lumensPerLamp = tV[1], PV.numberOfVerticalAngles = tV[3], PV.numberOfHorizontalAngles = tV[4], PV.photometricType = tV[5], PV.unitsType = tV[6], PV.width = tV[7], PV.length = tV[8], PV.height = tV[9], XV.index++;
+           for (let pV = 0; pV < PV.numberOfHorizontalAngles; pV++) PV.candelaValues[pV] = [];
+           fV(XV, PV.numberOfVerticalAngles, PV.verticalAngles), fV(XV, PV.numberOfHorizontalAngles, PV.horizontalAngles);
+           for (let pV = 0; pV < PV.numberOfHorizontalAngles; pV++) fV(XV, PV.numberOfVerticalAngles, PV.candelaValues[pV]);
+           let SV = -1;
+           for (let pV = 0; pV < PV.numberOfHorizontalAngles; pV++)
+             for (let VV = 0; VV < PV.numberOfVerticalAngles; VV++) SV = Math.max(SV, PV.candelaValues[pV][VV]);
+           if (SV > 0)
+             for (let pV = 0; pV < PV.numberOfHorizontalAngles; pV++)
+               for (let VV = 0; VV < PV.numberOfVerticalAngles; VV++) PV.candelaValues[pV][VV] /= SV;
+           const gV = 180,
+             jV = 360,
+             ZV = new Float32Array(64800),
+ ... (17 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/646.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/646.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6829bc66aabab5d6fcf84477a29a36a789bd10a1109f3111542472f1897148cb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/646.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6829bc66aabab5d6fcf84477a29a36a789bd10a1109f3111542472f1897148cbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6829bc66aabab5d6fcf84477a29a36a789bd10a1109f3111542472f1897148cb) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/646.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/646.js#L4)

```diff
-   55237: (FF, jF, pF) => {
+   55539: (VV, XV, PV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/646.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6829bc66aabab5d6fcf84477a29a36a789bd10a1109f3111542472f1897148cbR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6829bc66aabab5d6fcf84477a29a36a789bd10a1109f3111542472f1897148cb) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/646.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/646.js#L6)

```diff
-       _HDRTextureLoader: () => CF
+       _BasisTextureLoader: () => eV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/646.js` (Changed code · before: `L8-L44` → after: `L8-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6829bc66aabab5d6fcf84477a29a36a789bd10a1109f3111542472f1897148cbR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6829bc66aabab5d6fcf84477a29a36a789bd10a1109f3111542472f1897148cb) · [After (L8-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/646.js#L8-L34) · [Before (L8-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/646.js#L8-L44)

```diff
-     var HF = pF(39410);
-     class oF {
-       static ConvertPanoramaToCubemap(FF, jF, pF, HF) {
-         let oF, vF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           WF = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
-         if (!FF) throw "ConvertPanoramaToCubemap: input cannot be null";
-         if (FF.length != jF * pF * 3) {
-           if (FF.length != jF * pF * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
-           oF = 4
-         } else oF = 3;
-         return {
-           front: this.CreateCubemapTexture(HF, this.FACE_FRONT, FF, jF, pF, vF, WF, oF),
-           back: this.CreateCubemapTexture(HF, this.FACE_BACK, FF, jF, pF, vF, WF, oF),
-           left: this.CreateCubemapTexture(HF, this.FACE_LEFT, FF, jF, pF, vF, WF, oF),
-           right: this.CreateCubemapTexture(HF, this.FACE_RIGHT, FF, jF, pF, vF, WF, oF),
-           up: this.CreateCubemapTexture(HF, this.FACE_UP, FF, jF, pF, vF, WF, oF),
- ... (21 more removed lines; see GitHub link above)
+     var tV, pV = PV(43439),
+       fV = PV(41666),
+       IV = PV(43789),
+       SV = PV(43171);
+ 
+     function gV() {
+       const VV = 0,
+         XV = 1,
+         PV = 2,
+         tV = 3,
+         pV = 6,
+         fV = 8,
+         IV = 9,
+         SV = 10,
+         gV = 14;
+       let jV = null;
+ ... (11 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/646.js` (Changed code · before: `L47-L52` → after: `L37-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6829bc66aabab5d6fcf84477a29a36a789bd10a1109f3111542472f1897148cbR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6829bc66aabab5d6fcf84477a29a36a789bd10a1109f3111542472f1897148cb) · [After (L37-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/646.js#L37-L58) · [Before (L47-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/646.js#L47-L52)

```diff
-                 const CF = KF.subtract(vF).scale(ZF).add(vF);
-                 CF.normalize();
-                 const qF = this.CalcProjectionSpherical(CF, pF, HF, oF, tF, WF);
-                 zF[yF * FF * 3 + 3 * jF + 0] += qF.r * gF, zF[yF * FF * 3 + 3 * jF + 1] += qF.g * gF, zF[yF * FF * 3 + 3 * jF + 2] += qF.b * gF, vF = vF.add(iF), KF = KF.add(lF)
-               }
-             ZF += sF * qF
+                 const SV = XV + 8 * (gV * IV + tV);
+                 pV[0] = VV[SV] | VV[SV + 1] << 8, pV[1] = VV[SV + 2] | VV[SV + 3] << 8, pV[2] = (2 * (31 & pV[0]) + 1 * (31 & pV[1])) / 3 | (2 * (2016 & pV[0]) + 1 * (2016 & pV[1])) / 3 & 2016 | (2 * (63488 & pV[0]) + 1 * (63488 & pV[1])) / 3 & 63488, pV[3] = (2 * (31 & pV[1]) +  … [truncated]
+                 for (let XV = 0; XV < 4; XV++) {
+                   const IV = VV[SV + 4 + XV];
+                   let jV = (4 * gV + XV) * PV + 4 * tV;
+                   fV[jV++] = pV[3 & IV], fV[jV++] = pV[IV >> 2 & 3], fV[jV++] = pV[IV >> 4 & 3], fV[jV] = pV[IV >> 6 & 3]
+                 }
+               }
+             return fV
+           }(IV, 0, VV.getImageWidth(XV, PV) + 3 & -4, VV.getImageHeight(XV, PV) + 3 & -4)
+         }
+         return IV
+       }
+       onmessage = cV => {
+         if ("init" === cV.data.action) {
+           if (cV.data.url) try {
+ ... (6 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/646.js` (Changed code · before: `L55-L152` → after: `L235-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6829bc66aabab5d6fcf84477a29a36a789bd10a1109f3111542472f1897148cbR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6829bc66aabab5d6fcf84477a29a36a789bd10a1109f3111542472f1897148cb) · [After (L235-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/646.js#L235-L238) · [Before (L55-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/646.js#L55-L152)

```diff
-       }
-       static CalcProjectionSpherical(FF, jF, pF, HF, oF, vF) {
-         let WF = Math.atan2(FF.z, FF.x);
-         const tF = Math.acos(FF.y);
-         for (; WF < -Math.PI;) WF += 2 * Math.PI;
-         for (; WF > Math.PI;) WF -= 2 * Math.PI;
-         let KF = WF / Math.PI;
-         const zF = tF / Math.PI;
-         KF = .5 * KF + .5;
-         let CF = Math.round(KF * pF);
-         CF < 0 ? CF = 0 : CF >= pF && (CF = pF - 1);
-         let qF = Math.round(zF * HF);
-         qF < 0 ? qF = 0 : qF >= HF && (qF = HF - 1);
-         const gF = vF ? HF - qF - 1 : qF;
-         return {
-           r: jF[gF * pF * oF + CF * oF + 0],
- ... (82 more removed lines; see GitHub link above)
+       },
+       TranscodeAsync: LV,
+       LoadTextureFromTranscodeResult: wV
+     };
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/646.js` (Changed code · before: `L157-L158` → after: `L243-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6829bc66aabab5d6fcf84477a29a36a789bd10a1109f3111542472f1897148cbR243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6829bc66aabab5d6fcf84477a29a36a789bd10a1109f3111542472f1897148cb) · [After (L243-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/646.js#L243-L261) · [Before (L157-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/646.js#L157-L158)

```diff
-       loadCubeData() {
-         throw ".hdr not supported in Cube."
+       loadCubeData(VV, XV, PV, tV, fV) {
+         if (Array.isArray(VV)) return;
+         const IV = XV.QL().getCaps(),
+           SV = {
+             supportedCompressionFormats: {
+               etc1: !!IV.etc1,
+               s3tc: !!IV.s3tc,
+               pvrtc: !!IV.pvrtc,
+               etc2: !!IV.etc2,
+               astc: !!IV.astc,
+               bc7: !!IV.bptc
+             }
+           };
+         LV(VV, SV).then((VV => {
+           const PV = VV.fileInfo.images[0].levels.length > 1 && XV.generateMipMaps;
+           wV(XV, VV), XV.QL()._setCubeMapTextureParams(XV, PV), XV.isReady = !0, XV.onLoadedObservable.notifyObservers(XV), XV.onLoadedObservable.clear(), tV && tV()
+ ... (3 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/646.js` (Changed code · before: `L161-L169` → after: `L264-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6829bc66aabab5d6fcf84477a29a36a789bd10a1109f3111542472f1897148cbR264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6829bc66aabab5d6fcf84477a29a36a789bd10a1109f3111542472f1897148cb) · [After (L264-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/646.js#L264-L282) · [Before (L161-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/646.js#L161-L169)

```diff
-         const HF = new Uint8Array(FF.buffer, FF.byteOffset, FF.byteLength),
-           oF = tF(HF),
-           vF = KF(HF, oF),
-           WF = oF.width * oF.height,
-           zF = new Float32Array(4 * WF);
-         for (let tF = 0; tF < WF; tF += 1) zF[4 * tF] = vF[3 * tF], zF[4 * tF + 1] = vF[3 * tF + 1], zF[4 * tF + 2] = vF[3 * tF + 2], zF[4 * tF + 3] = 1;
-         pF(oF.width, oF.height, jF.generateMipMaps, !1, (() => {
-           const FF = jF.Gl();
-           jF.type = 1, jF.format = 5, jF._gammaSpace = !1, FF._uploadDataToTextureDirectly(jF, zF)
+         const tV = XV.QL().getCaps(),
+           fV = {
+             supportedCompressionFormats: {
+               etc1: !!tV.etc1,
+               s3tc: !!tV.s3tc,
+               pvrtc: !!tV.pvrtc,
+               etc2: !!tV.etc2,
+               astc: !!tV.astc,
+               bc7: !!tV.bptc
+             }
+           };
+         LV(VV, fV).then((VV => {
+           const tV = VV.fileInfo.images[0].levels[0],
+             pV = VV.fileInfo.images[0].levels.length > 1 && XV.generateMipMaps;
+           PV(tV.width, tV.height, pV, -1 !== VV.format, (() => {
+             wV(XV, VV)
+ ... (3 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/647.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/647.js` (29 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608)

#### 1. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/647.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/647.js#L4-L6)

```diff
-   55240: (FF, jF, pF) => {
-     pF.r(jF), pF.d(jF, {
-       _KTXTextureLoader: () => lF
+   55569: (VV, XV, PV) => {
+     PV.d(XV, {
+       e: () => nV
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L8` → after: `L8-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L8-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/647.js#L8-L19) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/647.js#L8)

```diff
-     var HF = pF(41093);
+     var tV = PV(39997),
+       pV = PV(39969),
+       fV = PV(43789),
+       IV = PV(43486),
+       SV = PV(43274),
+       gV = PV(41666),
+       jV = PV(43472),
+       ZV = PV(43496),
+       cV = PV(39982),
+       bV = PV(43232),
+       kV = PV(43448),
+       LV = PV(43531);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L10-L23` → after: `L21-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L21-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/647.js#L21-L50) · [Before (L10-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/647.js#L10-L23)

```diff
-       constructor(FF, jF) {
-         if (this.data = FF, this.isInvalid = !1, !oF.IsValid(FF)) return this.isInvalid = !0, void HF.e.Error("texture missing KTX identifier");
-         const pF = Uint32Array.BYTES_PER_ELEMENT,
-           vF = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * pF),
-           WF = 67305985 === vF.getUint32(0, !0);
-         return this.glType = vF.getUint32(1 * pF, WF), this.glTypeSize = vF.getUint32(2 * pF, WF), this.glFormat = vF.getUint32(3 * pF, WF), this.glInternalFormat = vF.getUint32(4 * pF, WF), this.glBaseInternalFormat = vF.getUint32(5 * pF, WF), this.pixelWidth = vF.getUint32(6 *  … [truncated]
-       }
-       uploadLevels(FF, jF) {
-         switch (this.loadType) {
-           case oF.COMPRESSED_2D:
-             this._upload2DCompressedLevels(FF, jF);
-           case oF.TEX_2D:
-           case oF.COMPRESSED_3D:
-           case oF.TEX_3D:
+       get renderList() {
+         return this._renderList
+       }
+       set renderList(VV) {
+         this._renderList !== VV && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), VV && (this._unObserveRenderList = (0, cV.h)(VV, this._renderListHasChanged)), this._renderList = VV)
+       }
+       get disableImageProcessing() {
+         return this._disableImageProcessing
+       }
+       set disableImageProcessing(VV) {
+         VV !== this._disableImageProcessing && (this._disableImageProcessing = VV, this._scene.markAllMaterialsAsDirty(64))
+       }
+       get disableDepthPrePass() {
+         return this._disableDepthPrePass
+       }
+       set disableDepthPrePass(VV) {
+ ... (14 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L26-L36` → after: `L53-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L53-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/647.js#L53-L68) · [Before (L26-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/647.js#L26-L36)

```diff
-       _upload2DCompressedLevels(FF, jF) {
-         let pF = oF.HEADER_LEN + this.bytesOfKeyValueData,
-           HF = this.pixelWidth,
-           vF = this.pixelHeight;
-         const WF = jF ? this.numberOfMipmapLevels : 1;
-         for (let oF = 0; oF < WF; oF++) {
-           const jF = new Int32Array(this.data.buffer, this.data.byteOffset + pF, 1)[0];
-           pF += 4;
-           for (let WF = 0; WF < this.numberOfFaces; WF++) {
-             const tF = new Uint8Array(this.data.buffer, this.data.byteOffset + pF, jF);
-             FF.Gl()._uploadCompressedDataToTextureDirectly(FF, FF.format, HF, vF, tF, WF, oF), pF += jF, pF += 3 - (jF + 3) % 4
+       get renderPassIds() {
+         return this._renderPassIds
+       }
+       get currentRefreshId() {
+         return this._currentRefreshId
+       }
+       getActiveMeshes() {
+         return this._activeMeshes
+       }
+       setMaterialForRendering(VV, XV) {
+         let PV;
+         PV = Array.isArray(VV) ? VV : [VV];
+         for (let tV = 0; tV < PV.length; ++tV)
+           for (let VV = 0; VV < this.options.numPasses; ++VV) {
+             let pV = PV[tV];
+             PV[tV].mJ && (pV = PV[tV].RgV), pV.setMaterialForRenderPass(this._renderPassIds[VV], void 0 !== XV ? Array.isArray(XV) ? XV[VV] : XV : void 0)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L41-L46` → after: `L71-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L71-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/647.js#L71-L78) · [Before (L41-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/647.js#L41-L46)

```diff
-       static IsValid(FF) {
-         if (FF.byteLength >= 12) {
-           const jF = new Uint8Array(FF.buffer, FF.byteOffset, 12);
-           if (171 === jF[0] && 75 === jF[1] && 84 === jF[2] && 88 === jF[3] && 32 === jF[4] && 49 === jF[5] && 49 === jF[6] && 187 === jF[7] && 13 === jF[8] && 10 === jF[9] && 26 === jF[10] && 10 === jF[11]) return !0
-         }
-         return !1
+       _freezeActiveMeshes(VV) {
+         this._freezeActiveMeshesCancel = (0, bV.f)((() => this._checkReadiness()), (() => {
+           if (this._freezeActiveMeshesCancel = null, VV)
+             for (let VV = 0; VV < this._activeMeshes.length; VV++) this._activeMeshes.data[VV]._freeze();
+           this._prepareRenderingManager(0, !0), this._isFrozen = !0
+         }), ((VV, XV) => {
+           this._freezeActiveMeshesCancel = null, XV ? (gV.d.Error("ObjectRenderer: Timeout while waiting for the renderer to be ready."), VV && gV.d.Error(VV)) : (gV.d.Error("ObjectRenderer: An unexpected error occurred while waiting for the renderer to be ready."), VV && (gV.d.E … [truncated]
+         }))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L48-L70` → after: `L80-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L80-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/647.js#L80-L149) · [Before (L48-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/647.js#L48-L70)

```diff
-     }
-     oF.HEADER_LEN = 64, oF.COMPRESSED_2D = 0, oF.COMPRESSED_3D = 1, oF.TEX_2D = 2, oF.TEX_3D = 3;
-     var vF, WF, tF, KF = pF(55242),
-       zF = pF(42910);
- 
-     function CF(FF, jF) {
-       const pF = jF?.jsDecoderModule || KTX2DECODER;
-       FF && (FF.wasmBaseUrl && (pF.Transcoder.WasmBaseUrl = FF.wasmBaseUrl), FF.wasmUASTCToASTC && (pF.LiteTranscoder_UASTC_ASTC.WasmModuleURL = FF.wasmUASTCToASTC), FF.wasmUASTCToBC7 && (pF.LiteTranscoder_UASTC_BC7.WasmModuleURL = FF.wasmUASTCToBC7), FF.wasmUASTCToRGBA_UNORM &&  … [truncated]
-     }
- 
-     function qF(FF) {
-       let jF;
-       "undefined" === typeof FF && "undefined" !== typeof KTX2DECODER && (FF = KTX2DECODER), onmessage = pF => {
-         if (pF.data) switch (pF.data.action) {
-           case "init": {
-             const HF = pF.data.urls;
- ... (7 more removed lines; see GitHub link above)
+       _unfreezeActiveMeshes() {
+         this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null;
+         for (let VV = 0; VV < this._activeMeshes.length; VV++) this._activeMeshes.data[VV]._unFreeze();
+         this._isFrozen = !1
+       }
+       constructor(VV, XV, PV) {
+         this._unObserveRenderList = null, this._renderListHasChanged = (VV, XV) => {
+           const PV = this._renderList ? this._renderList.length : 0;
+           if (0 === XV && PV > 0 || 0 === PV)
+             for (const tV of this._scene.meshes) tV._markSubMeshesAsLightDirty()
+         }, this.particleSystemList = null, this.spriteManagerList = null, this.getCustomRenderList = null, this.renderMeshes = !0, this.renderDepthOnlyMeshes = !0, this.renderOpaqueMeshes = !0, this.renderAlphaTestMeshes = !0, this.renderTransparentMeshes = !0, this.renderParticl … [truncated]
+           numPasses: 1,
+           doNotChangeAspectRatio: !0,
+           enableClusteredLights: !1,
+           ...PV
+         }, this._createRenderPassId(), this.renderPassId = this._renderPassIds[0], this._renderingManager = new ZV.c(XV), this._renderingManager._useSceneAutoClearSetup = !0, this.options.enableClusteredLights && this.onInitRenderingObservable.add((() => {
+ ... (54 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L72-L93` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/647.js#L151) · [Before (L72-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/647.js#L72-L93)

```diff
-           case "setDefaultDecoderOptions":
-             FF.KTX2Decoder.DefaultDecoderOptions = pF.data.options;
-             break;
-           case "decode":
-             jF.decode(pF.data.data, pF.data.caps, pF.data.options).then((FF => {
-               const jF = [];
-               for (let pF = 0; pF < FF.mipmaps.length; ++pF) {
-                 const HF = FF.mipmaps[pF];
-                 HF && HF.data && jF.push(HF.data.buffer)
-               }
-               postMessage({
-                 action: "decoded",
-                 success: !0,
-                 decodedData: FF
-               }, jF)
-             })).catch((FF => {
- ... (6 more removed lines; see GitHub link above)
+           this._waitingRenderList = void 0
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L96-L107` → after: `L163-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L163-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/647.js#L163-L165) · [Before (L96-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/647.js#L96-L107)

```diff
-     }! function(FF) {
-       FF[FF.ETC1S = 0] = "ETC1S", FF[FF.UASTC4x4 = 1] = "UASTC4x4", FF[FF.RGBA32 = 2] = "RGBA32"
-     }(vF || (vF = {})),
-     function(FF) {
-       FF[FF.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", FF[FF.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", FF[FF.BC7_RGBA = 1] = "BC7_RGBA", FF[FF.BC3_RGBA = 2] = "BC3_RGBA", FF[FF.BC1_RGB = 3] = "BC1_RGB", FF[FF.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", FF[FF.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB",  … [truncated]
-     }(WF || (WF = {})),
-     function(FF) {
-       FF[FF.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", FF[FF.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", FF[FF.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", FF[FF.COMPRESSED_RGBA_S3TC_DXT5_EXT  … [truncated]
-     }(tF || (tF = {}));
-     class gF {
-       static GetDefaultNumWorkers() {
-         return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
+       initRender(VV, XV) {
+         const PV = this.activeCamera ?? this._scene.activeCamera;
+         this._currentSceneCamera = this._scene.activeCamera, this._useUBO && (this._currentSceneUBO = this._scene.getSceneUniformBuffer(), this._currentSceneUBO.unbindEffect(), this._scene.setSceneUniformBuffer(this._getSceneUBO())), this.onInitRenderingObservable.notifyObservers … [truncated]
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L109-L144` → after: `L167-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L167-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/647.js#L167-L169) · [Before (L109-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/647.js#L109-L144)

```diff
-       static _Initialize(FF) {
-         if (gF._WorkerPoolPromise || gF._DecoderModulePromise) return;
-         const jF = {
-           wasmBaseUrl: zF.l.ScriptBaseUrl,
-           jsDecoderModule: zF.l.GetBabylonScriptURL(this.URLConfig.jsDecoderModule, !0),
-           wasmUASTCToASTC: zF.l.GetBabylonScriptURL(this.URLConfig.wasmUASTCToASTC, !0),
-           wasmUASTCToBC7: zF.l.GetBabylonScriptURL(this.URLConfig.wasmUASTCToBC7, !0),
-           wasmUASTCToRGBA_UNORM: zF.l.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_UNORM, !0),
-           wasmUASTCToRGBA_SRGB: zF.l.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_SRGB, !0),
-           wasmUASTCToR8_UNORM: zF.l.GetBabylonScriptURL(this.URLConfig.wasmUASTCToR8_UNORM, !0),
-           wasmUASTCToRG8_UNORM: zF.l.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRG8_UNORM, !0),
-           jsMSCTranscoder: zF.l.GetBabylonScriptURL(this.URLConfig.jsMSCTranscoder, !0),
-           wasmMSCTranscoder: zF.l.GetBabylonScriptURL(this.URLConfig.wasmMSCTranscoder, !0),
-           wasmZSTDDecoder: zF.l.GetBabylonScriptURL(this.URLConfig.wasmZSTDDecoder, !0)
-         };
-         FF && "function" === typeof Worker && "undefined" !== typeof URL ? gF._WorkerPoolPromise = new Promise((pF => {
- ... (20 more removed lines; see GitHub link above)
+       finishRender() {
+         const VV = this._scene;
+         this._useUBO && this._scene.setSceneUniformBuffer(this._currentSceneUBO), this._disableImageProcessing && (VV.imageProcessingConfiguration._applyByPostProcess = this._currentApplyByPostProcessSetting), VV._activeCamera = this._currentSceneCamera, this._currentSceneCamera  … [truncated]
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L146-L150` → after: `L171-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L171-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/647.js#L171-L176) · [Before (L146-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/647.js#L146-L150)

```diff
-       constructor(FF) {
-         let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gF.DefaultNumWorkers;
-         this._engine = FF;
-         const pF = "object" === typeof jF && jF.workerPool || gF.WorkerPool;
-         if (pF) gF._WorkerPoolPromise = Promise.resolve(pF);
+       render() {
+         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         const PV = this._engine.currentRenderPassId;
+         this._engine.currentRenderPassId = this._renderPassIds[VV], this.onBeforeRenderObservable.notifyObservers(VV);
+         if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this.onFastPathRenderObservable.notifyObservers(VV);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L152-L154` → after: `L178-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L178-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/647.js#L178-L181) · [Before (L152-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/647.js#L152-L154)

```diff
-           "object" === typeof jF ? gF._KTX2DecoderModule = jF?.binariesAndModulesContainer?.jsDecoderModule : "undefined" !== typeof KTX2DECODER && (gF._KTX2DecoderModule = KTX2DECODER);
-           const FF = "number" === typeof jF ? jF : jF.numWorkers ?? gF.DefaultNumWorkers;
-           gF._Initialize(FF)
+           const XV = this._prepareRenderingManager(VV),
+             PV = this._scene.getOutlineRenderer?.(),
+             tV = PV?.enabled;
+           PV && (PV.enabled = this.enableOutlineRendering), this.onBeforeRenderingManagerRenderObservable.notifyObservers(VV), this._renderingManager.render(this.customRenderFunction, XV, this.renderParticles, this.renderSprites, this.renderDepthOnlyMeshes, this.renderOpaqueMeshe … [truncated]
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L157-L207` → after: `L185-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L185-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/647.js#L185-L227) · [Before (L157-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/647.js#L157-L207)

```diff
-       async _uploadAsync(FF, jF, pF) {
-         const HF = await this._decodeAsync(FF, pF);
-         this._createTexture(HF, jF, pF)
-       }
-       async _decodeAsync(FF, jF) {
-         const pF = this._engine.getCaps(),
-           HF = {
-             astc: !!pF.astc,
-             bptc: !!pF.bptc,
-             s3tc: !!pF.s3tc,
-             pvrtc: !!pF.pvrtc,
-             etc2: !!pF.etc2,
-             etc1: !!pF.etc1
-           };
-         if (gF._WorkerPoolPromise) {
-           const pF = await gF._WorkerPoolPromise;
- ... (35 more removed lines; see GitHub link above)
+       _checkReadiness() {
+         const VV = this._scene,
+           XV = this._engine.currentRenderPassId;
+         let PV = !0;
+         VV.getViewMatrix() || VV.updateTransformMatrix();
+         const tV = this.options.numPasses;
+         for (let pV = 0; pV < tV && PV; pV++) {
+           const XV = this.renderList ? this.renderList : VV.frameGraph ? VV.meshes : VV.getActiveMeshes().data,
+             fV = this.renderList || VV.frameGraph ? XV.length : VV.getActiveMeshes().length;
+           this._engine.currentRenderPassId = this._renderPassIds[pV], this.onBeforeRenderObservable.notifyObservers(pV);
+           let IV = null,
+             SV = fV;
+           this.getCustomRenderList && (IV = this.getCustomRenderList(pV, XV, fV), IV && (SV = IV.length)), IV || (IV = XV), this.options.doNotChangeAspectRatio || VV.updateTransformMatrix(!0);
+           for (let VV = 0; VV < SV && PV; ++VV) {
+             const XV = IV[VV];
+             if (!XV.isEnabled() || XV.isBlocked || !XV.isVisible || !XV.YF) continue;
+ ... (27 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L209` → after: `L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/647.js#L229) · [Before (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/647.js#L209)

```diff
-         throw new Error("KTX2 decoder module is not available")
+         return this._engine.currentRenderPassId = XV, PV
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L211-L226` → after: `L231-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L231-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/647.js#L231-L254) · [Before (L211-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/647.js#L211-L226)

```diff
-       _createTexture(FF, jF, pF) {
-         if ((FF.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
-         this._engine._bindTextureDirectly(3553, jF), pF && (pF.transcodedFormat = FF.transcodedFormat, pF.isInGammaSpace = FF.isInGammaSpace, pF.hasAlpha = FF.hasAlpha, pF.transcoderName = FF.transcoderName);
-         let HF = !0;
-         switch (FF.transcodedFormat) {
-           case 32856:
-             jF.type = 0, jF.format = 5;
-             break;
-           case 33321:
-             jF.type = 0, jF.format = 6;
-             break;
-           case 33323:
-             jF.type = 0, jF.format = 7;
-             break;
-           default:
-             jF.format = FF.transcodedFormat, HF = !1
+       _prepareRenderingManager() {
+         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         const PV = this._scene;
+         let tV, pV, fV = null;
+         const IV = this.renderList ? this.renderList : PV.frameGraph ? PV.meshes : PV.getActiveMeshes().data,
+           SV = this.renderList || PV.frameGraph ? IV.length : PV.getActiveMeshes().length;
+         if (this.getCustomRenderList && (fV = this.getCustomRenderList(VV, IV, SV)), fV) tV = fV.length, pV = this.forceLayerMaskCheck;
+         else {
+           if (this._defaultRenderListPrepared && !XV && !this._engine.isWebGPU) return IV;
+           this._defaultRenderListPrepared = !0, fV = IV, tV = SV, pV = !this.renderList || this.forceLayerMaskCheck
+         }
+         const gV = PV.activeCamera,
+           jV = this.cameraForLOD ?? gV,
+           ZV = PV.getBoundingBoxRenderer?.();
+         if (PV._activeMeshesFrozen && this._isFrozen) {
+ ... (8 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L228-L232` → after: `L256-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L256-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/647.js#L256-L288) · [Before (L228-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/647.js#L228-L232)

```diff
-         if (jF._gammaSpace = FF.isInGammaSpace, jF.generateMipMaps = FF.mipmaps.length > 1, jF.width = FF.mipmaps[0].width, jF.height = FF.mipmaps[0].height, FF.errors) throw new Error("KTX2 container - could not transcode the data. " + FF.errors);
-         for (let oF = 0; oF < FF.mipmaps.length; ++oF) {
-           const pF = FF.mipmaps[oF];
-           if (!pF || !pF.data) throw new Error("KTX2 container - could not transcode one of the image");
-           HF ? (jF.width = pF.width, jF.height = pF.height, this._engine._uploadDataToTextureDirectly(jF, pF.data, 0, oF, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(jF, FF.transcodedFormat, pF.width, pF.height, pF.data, 0, oF)
+         if (this._renderingManager.reset(), this._activeMeshes.reset(), this._activeBoundingBoxes.reset(), ZV && ZV.reset(), this.renderMeshes) {
+           const VV = PV.getRenderId(),
+             XV = PV.getFrameId();
+           for (let IV = 0; IV < tV; IV++) {
+             const tV = fV[IV];
+             if (tV && !tV.isBlocked) {
+               if (this.customIsReadyFunction) {
+                 if (!this.customIsReadyFunction(tV, this.refreshRate, !1)) {
+                   this.resetRefreshCounter();
+                   continue
+                 }
+               } else if (!tV.isReady(0 === this.refreshRate)) {
+                 this.resetRefreshCounter();
+                 continue
+               }
+               let fV, IV;
+ ... (17 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L234` → after: `L290-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L290-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/647.js#L290-L323) · [Before (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/647.js#L234)

```diff
-         jF._extension = ".ktx2", jF.isReady = !0, this._engine._bindTextureDirectly(3553, null)
+         if (this.enableBoundingBoxRendering && ZV && XV)
+           for (let cV = 0; cV < ZV.renderList.length; cV++) {
+             const VV = ZV.renderList.data[cV];
+             this._activeBoundingBoxes.push(VV)
+           }
+         if (this._scene.particlesEnabled && this.renderParticles) {
+           this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
+           const VV = this.particleSystemList || PV.uF;
+           for (let XV = 0; XV < VV.length; XV++) {
+             const PV = VV[XV],
+               tV = PV.emitter;
+             PV.isStarted() && tV && (!tV.position || tV.isEnabled()) && this._renderingManager.dispatchParticles(PV)
+           }
+           this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
+         }
+         return fV
+ ... (18 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L236-L239` → after: `L325-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L325-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/647.js#L325-L330) · [Before (L236-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/647.js#L236-L239)

```diff
-       static IsValid(FF) {
-         if (FF.byteLength >= 12) {
-           const jF = new Uint8Array(FF.buffer, FF.byteOffset, 12);
-           if (171 === jF[0] && 75 === jF[1] && 84 === jF[2] && 88 === jF[3] && 32 === jF[4] && 50 === jF[5] && 48 === jF[6] && 187 === jF[7] && 13 === jF[8] && 10 === jF[9] && 26 === jF[10] && 10 === jF[11]) return !0
+       dispose() {
+         const VV = this.renderList ? this.renderList : this._scene.getActiveMeshes().data,
+           XV = this.renderList ? this.renderList.length : this._scene.getActiveMeshes().length;
+         for (let PV = 0; PV < XV; PV++) {
+           const XV = VV[PV];
+           XV && void 0 !== XV.getMaterialForRenderPass(this.renderPassId) && XV.setMaterialForRenderPass(this.renderPassId, void 0)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L241` → after: `L332-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L332-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/647.js#L332-L340) · [Before (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/647.js#L241)

```diff
-         return !1
+         if (this.onInitRenderingObservable.clear(), this.onFinishRenderingObservable.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderingManagerRenderObservable.clear(), this.onAfterRenderingManagerRenderObservable.clear(),  … [truncated]
+           for (const PV of this._sceneUBOs) PV.dispose();
+         this._sceneUBOs = void 0, this._scene.removeObjectRenderer(this)
+       }
+       _rebuild() {
+         this.refreshRate === TV.REFRESHRATE_RENDER_ONCE && (this.refreshRate = TV.REFRESHRATE_RENDER_ONCE)
+       }
+       freeRenderingGroups() {
+         this._renderingManager && this._renderingManager.freeRenderingGroups()
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L244-L357` → after: `L343-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L343-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/647.js#L343-L569) · [Before (L244-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/647.js#L244-L357)

```diff
- 
-     function iF(FF) {
-       switch (FF) {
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
+     TV.REFRESHRATE_RENDER_ONCE = 0, TV.REFRESHRATE_RENDER_ONEVERYFRAME = 1, TV.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
+     var wV = PV(43221);
+     class nV extends fV.g {
+       get renderListPredicate() {
+         return this._objectRenderer.renderListPredicate
+       }
+       set renderListPredicate(VV) {
+         this._objectRenderer.renderListPredicate = VV
+       }
+       get renderList() {
+         return this._objectRenderer.renderList
+       }
+       set renderList(VV) {
+         this._objectRenderer.renderList = VV
+       }
+       get particleSystemList() {
+ ... (211 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L359` → after: `L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/647.js#L571) · [Before (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/647.js#L359)

```diff
-         }), this._ktx2DecoderOptions = FF, FF
+         } else this._size = VV
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L361-L390` → after: `L573-L741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L573-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/647.js#L573-L741) · [Before (L361-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/647.js#L361-L390)

```diff
-     };
-     class lF {
-       constructor() {
-         this.supportCascades = !1
-       }
-       loadCubeData(FF, jF, pF, HF) {
-         if (Array.isArray(FF)) return;
-         jF._invertVScale = !jF.invertY;
-         const vF = jF.Gl(),
-           WF = new oF(FF, 6),
-           tF = iF(WF.glInternalFormat);
-         null !== tF ? (jF.format = tF, jF._useSRGBBuffer = vF._getUseSRGBBuffer(!0, !jF.generateMipMaps), jF._gammaSpace = !0) : jF.format = WF.glInternalFormat;
-         const KF = WF.numberOfMipmapLevels > 1 && jF.generateMipMaps;
-         vF._unpackFlipY(!0), WF.uploadLevels(jF, jF.generateMipMaps), jF.width = WF.pixelWidth, jF.height = WF.pixelHeight, vF._setCubeMapTextureParams(jF, KF, WF.numberOfMipmapLevels - 1), jF.isReady = !0, jF.onLoadedObservable.notifyObservers(jF), jF.onLoadedObservable.clear(), … [truncated]
-       }
-       loadData(FF, jF, pF, vF) {
- ... (14 more removed lines; see GitHub link above)
+       get samples() {
+         return this._renderTarget?.samples ?? this._samples
+       }
+       set samples(VV) {
+         this._renderTarget && (this._samples = this._renderTarget.setSamples(VV))
+       }
+       addPostProcess(VV) {
+         if (!this._postProcessManager) {
+           const VV = this.xJ();
+           if (!VV) return;
+           this._postProcessManager = new IV.d(VV), this._postProcesses = new Array
+         }
+         this._postProcesses.push(VV), this._postProcesses[0].autoClear = !1
+       }
+       clearPostProcesses() {
+         let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+ ... (153 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L394` → after: `L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/647.js#L747) · [Before (L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/647.js#L394)

```diff
-   55242: (FF, jF, pF) => {
+   55555: (VV, XV, PV) => {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L396` → after: `L749-L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L749-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/647.js#L749-L750) · [Before (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/647.js#L396)

```diff
-       e: () => oF
+       d: () => jV,
+       g: () => ZV
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L400-L403` → after: `L763-L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L763-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/647.js#L763-L805) · [Before (L400-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/647.js#L400-L403)

```diff
-         this._pendingActions = new Array, this._workerInfos = FF.map((FF => ({
-           workerPromise: Promise.resolve(FF),
-           idle: !0
-         })))
+         let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gV;
+         this._fullscreenViewport = new pV.b(0, 0, 1, 1);
+         const PV = XV.positions ?? gV.positions,
+           fV = XV.indices ?? gV.indices;
+         this.engine = VV, this._vertexBuffers = {
+           [tV.k.PositionKind]: new tV.k(VV, PV, tV.k.PositionKind, !1, !1, 2)
+         }, this._indexBuffer = VV.createIndexBuffer(fV), this._indexBufferLength = fV.length, this._onContextRestoredObserver = VV.BL.add((() => {
+           this._indexBuffer = VV.createIndexBuffer(fV);
+           for (const VV in this._vertexBuffers) {
+             this._vertexBuffers[VV]._rebuild()
+           }
+         }))
+       }
+       setViewport() {
+         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._fullscreenViewport;
+         this.engine.setViewport(VV)
+ ... (27 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L406-L423` → after: `L808-L1007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L808-L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/647.js#L808-L1007) · [Before (L406-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/647.js#L406-L423)

```diff
-         for (const FF of this._workerInfos) FF.workerPromise.then((FF => {
-           FF.terminate()
-         }));
-         this._workerInfos.length = 0, this._pendingActions.length = 0
-       }
-       push(FF) {
-         this._executeOnIdleWorker(FF) || this._pendingActions.push(FF)
-       }
-       _executeOnIdleWorker(FF) {
-         for (const jF of this._workerInfos)
-           if (jF.idle) return this._execute(jF, FF), !0;
-         return !1
-       }
-       _execute(FF, jF) {
-         FF.idle = !1, FF.workerPromise.then((pF => {
-           jF(pF, (() => {
- ... (2 more removed lines; see GitHub link above)
+         const VV = this._vertexBuffers[tV.k.PositionKind];
+         VV && (VV.dispose(), delete this._vertexBuffers[tV.k.PositionKind]), this._indexBuffer && this.engine._releaseBuffer(this._indexBuffer), this._onContextRestoredObserver && (this.engine.BL.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null)
+       }
+     }
+     class ZV {
+       static RegisterShaderCodeProcessing(VV, XV) {
+         XV ? ZV._CustomShaderCodeProcessing[VV ?? ""] = XV : delete ZV._CustomShaderCodeProcessing[VV ?? ""]
+       }
+       static _GetShaderCodeProcessing(VV) {
+         return ZV._CustomShaderCodeProcessing[VV] ?? ZV._CustomShaderCodeProcessing[""]
+       }
+       get name() {
+         return this.options.name
+       }
+       set name(VV) {
+         this.options.name = VV
+ ... (184 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L425` → after: `L1009-L1051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1009-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/647.js#L1009-L1051) · [Before (L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/647.js#L425)

```diff
-         }))
+         }
+       }, (() => {
+         const pV = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+         XV = [ZV.j], (0, tV.j)(VV, null, XV, {
+           kind: "method",
+           name: "EncodeImageAsync",
+           static: !0,
+           private: !1,
+           access: {
+             has: VV => "EncodeImageAsync" in VV,
+             get: VV => VV.EncodeImageAsync
+           },
+           metadata: pV
+         }, null, PV), pV && Object.defineProperty(VV, Symbol.metadata, {
+           enumerable: !0,
+           configurable: !0,
+ ... (27 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L428` → after: `L1058-L1101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1058-L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/647.js#L1058-L1101) · [Before (L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/647.js#L428)

```diff
-     class oF extends HF {
+ 
+     function nV(VV, XV, PV, tV) {
+       let pV = arguments.length > 5 ? arguments[5] : void 0;
+       void 0 !== pV || tV || (pV = ""), wV(VV, XV, PV, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", pV, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.len … [truncated]
+         tV && tV(VV)
+       }))
+     }
+ 
+     function eV() {
+       cV && (cV?.then((VV => {
+         VV.canvas instanceof HTMLCanvasElement && VV.canvas.remove(), VV.dumpEngine && (VV.dumpEngine.engine.dispose(), VV.dumpEngine.renderer.dispose(), VV.dumpEngine.wrapper.dispose())
+       })), cV = null)
+     }
+     const sV = {
+       DumpData: nV,
+       DumpDataAsync: wV,
+ ... (28 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L430-L451` → after: `L1103-L1199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1103-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/647.js#L1103-L1199) · [Before (L430-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/647.js#L430-L451)

```diff
-         let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : oF.DefaultOptions;
-         super([]), this._maxWorkers = FF, this._createWorkerAsync = jF, this._options = pF
-       }
-       push(FF) {
-         if (!this._executeOnIdleWorker(FF))
-           if (this._workerInfos.length < this._maxWorkers) {
-             const jF = {
-               workerPromise: this._createWorkerAsync(),
-               idle: !1
-             };
-             this._workerInfos.push(jF), this._execute(jF, FF)
-           } else this._pendingActions.push(FF)
-       }
-       _execute(FF, jF) {
-         FF.timeoutId && (clearTimeout(FF.timeoutId), delete FF.timeoutId), super._execute(FF, ((pF, HF) => {
-           jF(pF, (() => {
- ... (6 more removed lines; see GitHub link above)
+         let PV = arguments.length > 4 ? arguments[4] : void 0;
+         const tV = {
+           size: "number" === typeof XV ? XV : void 0,
+           camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+           samplingMode: arguments.length > 3 ? arguments[3] : void 0,
+           engine: PV,
+           reusable: arguments.length > 5 ? arguments[5] : void 0,
+           textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
+           blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
+           ...XV
+         };
+         super(VV, gV.f.FragmentUrl, {
+           effectWrapper: "number" !== typeof XV && XV.effectWrapper ? void 0 : new gV.f(VV, PV, tV),
+           ...tV
+         })
+       }
+ ... (81 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L456-L457` → after: `L1979-L2018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1979-L2018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/647.js#L1979-L2018) · [Before (L456-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/647.js#L456-L457)

```diff
-     oF.DefaultOptions = {
-       idleTimeElapsedBeforeRelease: 1e3
+     fV.FragmentUrl = "pass";
+     class IV extends tV.g {
+       _gatherImports(VV, XV) {
+         VV ? (this._webGPUReady = !0, XV.push(Promise.all([PV.e(708).then((() => PV(66063)))]))) : XV.push(Promise.all([PV.e(709).then((() => PV(66066)))])), super._gatherImports(VV, XV)
+       }
+       constructor(VV) {
+         super({
+           ...arguments.length > 2 ? arguments[2] : void 0,
+           name: VV,
+           engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || pV.c.LastCreatedEngine,
+           useShaderStore: !0,
+           useAsPostProcess: !0,
+           fragmentShader: IV.FragmentUrl,
+           defines: "#define POSITIVEX"
+         }), this._face = 0
+       }
+ ... (24 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/648.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/648.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873)

#### 1. `bundles/preprod.bloxd.io/chunks/js/648.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/648.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/648.js#L4)

```diff
-   55250: (FF, jF, pF) => {
+   55596: (VV, XV, PV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/648.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/648.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/648.js#L6)

```diff
-       _TGATextureLoader: () => tF
+       _HDRTextureLoader: () => ZV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/648.js` (Changed code · before: `L8` → after: `L8-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873) · [After (L8-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/648.js#L8-L87) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/648.js#L8)

```diff
-     var HF = pF(41093);
+     var tV = PV(39969);
+     class pV {
+       static ConvertPanoramaToCubemap(VV, XV, PV, tV) {
+         let pV, fV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           IV = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
+         if (!VV) throw "ConvertPanoramaToCubemap: input cannot be null";
+         if (VV.length != XV * PV * 3) {
+           if (VV.length != XV * PV * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
+           pV = 4
+         } else pV = 3;
+         return {
+           front: this.CreateCubemapTexture(tV, this.FACE_FRONT, VV, XV, PV, fV, IV, pV),
+           back: this.CreateCubemapTexture(tV, this.FACE_BACK, VV, XV, PV, fV, IV, pV),
+           left: this.CreateCubemapTexture(tV, this.FACE_LEFT, VV, XV, PV, fV, IV, pV),
+           right: this.CreateCubemapTexture(tV, this.FACE_RIGHT, VV, XV, PV, fV, IV, pV),
+           up: this.CreateCubemapTexture(tV, this.FACE_UP, VV, XV, PV, fV, IV, pV),
+ ... (64 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/648.js` (Changed code · before: `L11-L23` → after: `L90-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873) · [After (L90-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/648.js#L90-L108) · [Before (L11-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/648.js#L11-L23)

```diff
-       let jF = 0;
-       return {
-         id_length: FF[jF++],
-         colormap_type: FF[jF++],
-         image_type: FF[jF++],
-         colormap_index: FF[jF++] | FF[jF++] << 8,
-         colormap_length: FF[jF++] | FF[jF++] << 8,
-         colormap_size: FF[jF++],
-         origin: [FF[jF++] | FF[jF++] << 8, FF[jF++] | FF[jF++] << 8],
-         width: FF[jF++] | FF[jF++] << 8,
-         height: FF[jF++] | FF[jF++] << 8,
-         pixel_size: FF[jF++],
-         flags: FF[17]
+       let XV = IV(VV, 0);
+       if ("#" != XV[0] || "?" != XV[1]) throw "Bad HDR Format.";
+       let PV = !1,
+         tV = !1,
+         pV = 0;
+       do {
+         pV += XV.length + 1, XV = IV(VV, pV), "FORMAT=32-bit_rle_rgbe" == XV ? tV = !0 : 0 == XV.length && (PV = !0)
+       } while (!PV);
+       if (!tV) throw "HDR Bad header format, unsupported FORMAT";
+       pV += XV.length + 1, XV = IV(VV, pV);
+       const fV = /^-Y (.*) \+X (.*)$/g.exec(XV);
+       if (!fV || fV.length < 3) throw "HDR Bad header format, no size";
+       const SV = parseInt(fV[2]),
+         gV = parseInt(fV[1]);
+       if (SV < 8 || SV > 32767) throw "HDR Bad header format, unsupported size";
+       return pV += XV.length + 1, {
+ ... (3 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/648.js` (Changed code · before: `L28-L49` → after: `L113-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873) · [After (L113-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/648.js#L113-L148) · [Before (L28-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/648.js#L28-L49)

```diff
-       if (jF.length < 19) return void HF.e.Error("Unable to load TGA file - Not enough data to contain header");
-       let pF = 18;
-       const vF = oF(jF);
-       if (vF.id_length + pF > jF.length) return void HF.e.Error("Unable to load TGA file - Not enough data");
-       pF += vF.id_length;
-       let tF, KF = !1,
-         zF = !1,
-         CF = !1;
-       switch (vF.image_type) {
-         case 9:
-           KF = !0;
-         case 1:
-           zF = !0;
-           break;
-         case 10:
-           KF = !0;
- ... (6 more removed lines; see GitHub link above)
+       return function(VV, XV) {
+         let PV = XV.height;
+         const tV = XV.width;
+         let pV, IV, SV, gV, ZV, cV, bV, kV, LV = XV.dataPosition;
+         const TV = new ArrayBuffer(4 * tV),
+           wV = new Uint8Array(TV),
+           nV = new ArrayBuffer(XV.width * XV.height * 4 * 3),
+           eV = new Float32Array(nV);
+         for (; PV > 0;) {
+           if (pV = VV[LV++], IV = VV[LV++], SV = VV[LV++], gV = VV[LV++], 2 != pV || 2 != IV || 128 & SV || XV.width < 8 || XV.width > 32767) return jV(VV, XV);
+           if ((SV << 8 | gV) != tV) throw "HDR Bad header format, wrong scan line width";
+           for (cV = 0, kV = 0; kV < 4; kV++)
+             for (bV = (kV + 1) * tV; cV < bV;)
+               if (pV = VV[LV++], IV = VV[LV++], pV > 128) {
+                 if (ZV = pV - 128, 0 == ZV || ZV > bV - cV) throw "HDR Bad Format, bad scanline data (run)";
+                 for (; ZV-- > 0;) wV[cV++] = IV
+ ... (20 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/648.js` (Changed code · before: `L51-L85` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873) · [After (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/648.js#L150) · [Before (L51-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/648.js#L51-L85)

```diff
-       const qF = vF.pixel_size >> 3,
-         gF = vF.width * vF.height * qF;
-       let iF, lF, sF, ZF, yF, JF, RF;
-       if (zF && (iF = jF.subarray(pF, pF += vF.colormap_length * (vF.colormap_size >> 3))), KF) {
-         let FF, HF, oF;
-         tF = new Uint8Array(gF);
-         let vF = 0;
-         const WF = new Uint8Array(qF);
-         for (; pF < gF && vF < gF;)
-           if (FF = jF[pF++], HF = 1 + (127 & FF), 128 & FF) {
-             for (oF = 0; oF < qF; ++oF) WF[oF] = jF[pF++];
-             for (oF = 0; oF < HF; ++oF) tF.set(WF, vF + oF * qF);
-             vF += qF * HF
-           } else {
-             for (HF *= qF, oF = 0; oF < HF; ++oF) tF[vF + oF] = jF[pF++];
-             vF += HF
- ... (19 more removed lines; see GitHub link above)
+       return bV
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/648.js` (Changed code · before: `L87-L157` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873) · [After (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/648.js#L152) · [Before (L87-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/648.js#L87-L157)

```diff
-     const WF = {
-       GetTGAHeader: oF,
-       UploadContent: vF,
-       _getImageData8bits: function(FF, jF, pF, HF, oF, vF, WF, tF, KF) {
-         const zF = pF,
-           CF = jF,
-           qF = FF.width,
-           gF = FF.height;
-         let iF, lF, sF, ZF = 0;
-         const yF = new Uint8Array(qF * gF * 4);
-         for (sF = HF; sF !== vF; sF += oF)
-           for (lF = WF; lF !== KF; lF += tF, ZF++) iF = zF[ZF], yF[4 * (lF + qF * sF) + 3] = 255, yF[4 * (lF + qF * sF) + 2] = CF[3 * iF + 0], yF[4 * (lF + qF * sF) + 1] = CF[3 * iF + 1], yF[4 * (lF + qF * sF) + 0] = CF[3 * iF + 2];
-         return yF
-       },
-       _getImageData16bits: function(FF, jF, pF, HF, oF, vF, WF, tF, KF) {
-         const zF = pF,
- ... (55 more removed lines; see GitHub link above)
+     pV.FACE_LEFT = [new tV.o(-1, -1, -1), new tV.o(1, -1, -1), new tV.o(-1, 1, -1), new tV.o(1, 1, -1)], pV.FACE_RIGHT = [new tV.o(1, -1, 1), new tV.o(-1, -1, 1), new tV.o(1, 1, 1), new tV.o(-1, 1, 1)], pV.FACE_FRONT = [new tV.o(1, -1, -1), new tV.o(1, -1, 1), new tV.o(1, 1, -1), … [truncated]
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/648.js` (Changed code · before: `L163` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873) · [After (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/648.js#L158) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/648.js#L163)

```diff
-         throw ".env not supported in Cube."
+         throw ".hdr not supported in Cube."
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/648.js` (Changed code · before: `L167` → after: `L162-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873) · [After (L162-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/648.js#L162-L166) · [Before (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/648.js#L167)

```diff
-           WF = oF(HF);
+           pV = SV(tV),
+           fV = gV(tV, pV),
+           IV = pV.width * pV.height,
+           jV = new Float32Array(4 * IV);
+         for (let SV = 0; SV < IV; SV += 1) jV[4 * SV] = fV[3 * SV], jV[4 * SV + 1] = fV[3 * SV + 1], jV[4 * SV + 2] = fV[3 * SV + 2], jV[4 * SV + 3] = 1;
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/648.js` (Changed code · before: `L169` → after: `L168-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873) · [After (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/648.js#L168-L169) · [Before (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/648.js#L169)

```diff
-           vF(jF, HF)
+           const VV = XV.QL();
+           XV.type = 1, XV.format = 5, XV._gammaSpace = !1, VV._uploadDataToTextureDirectly(XV, jV)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/649.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/649.js` (29 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7)

#### 1. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/649.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/649.js#L4)

```diff
-   55252: (FF, jF, pF) => {
+   55598: (VV, XV, PV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/649.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/649.js#L6-L7)

```diff
-       ReadExrDataAsync: () => qj,
-       _ExrTextureLoader: () => Cj
+       _KTXTextureLoader: () => LV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L9-L53` → after: `L8-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L8-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/649.js#L8-L47) · [Before (L9-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/649.js#L9-L53)

```diff
-     var HF = pF(41093),
-       oF = pF(39433),
-       vF = pF(42882);
-     const WF = 4,
-       tF = 4,
-       KF = 1,
-       zF = 2,
-       CF = 8,
-       qF = 65536,
-       gF = qF >> 3,
-       iF = 14,
-       lF = 65537,
-       sF = 1 << iF,
-       ZF = sF - 1,
-       yF = 59,
-       JF = 63,
- ... (29 more removed lines; see GitHub link above)
+     var tV = PV(41666);
+     class pV {
+       constructor(VV, XV) {
+         if (this.data = VV, this.isInvalid = !1, !pV.IsValid(VV)) return this.isInvalid = !0, void tV.d.Error("texture missing KTX identifier");
+         const PV = Uint32Array.BYTES_PER_ELEMENT,
+           fV = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * PV),
+           IV = 67305985 === fV.getUint32(0, !0);
+         return this.glType = fV.getUint32(1 * PV, IV), this.glTypeSize = fV.getUint32(2 * PV, IV), this.glFormat = fV.getUint32(3 * PV, IV), this.glInternalFormat = fV.getUint32(4 * PV, IV), this.glBaseInternalFormat = fV.getUint32(5 * PV, IV), this.pixelWidth = fV.getUint32(6 *  … [truncated]
+       }
+       uploadLevels(VV, XV) {
+         switch (this.loadType) {
+           case pV.COMPRESSED_2D:
+             this._upload2DCompressedLevels(VV, XV);
+           case pV.TEX_2D:
+           case pV.COMPRESSED_3D:
+           case pV.TEX_3D:
+ ... (24 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L57-L58` → after: `L54-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/649.js#L54-L55) · [Before (L57-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/649.js#L57-L58)

```diff
-       const pF = FF[jF.value];
-       return jF.value += KF, pF
+       const PV = XV?.jsDecoderModule || KTX2DECODER;
+       VV && (VV.wasmBaseUrl && (PV.Transcoder.WasmBaseUrl = VV.wasmBaseUrl), VV.wasmUASTCToASTC && (PV.LiteTranscoder_UASTC_ASTC.WasmModuleURL = VV.wasmUASTCToASTC), VV.wasmUASTCToBC7 && (PV.LiteTranscoder_UASTC_BC7.WasmModuleURL = VV.wasmUASTCToBC7), VV.wasmUASTCToRGBA_UNORM &&  … [truncated]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L61` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/649.js#L58) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/649.js#L61)

```diff
-     function IF(FF, jF) {
+     function cV(VV) {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L63-L104` → after: `L60-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L60-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/649.js#L60-L91) · [Before (L63-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/649.js#L63-L104)

```diff
-       return pF = "getBigInt64" in DataView.prototype ? Number(FF.getBigInt64(jF.value, !0)) : FF.getUint32(jF.value + 4, !0) + Number(FF.getUint32(jF.value, !0) << 32), jF.value += CF, pF
-     }
- 
-     function MF(FF, jF) {
-       const pF = FF.getFloat32(jF.value, !0);
-       return jF.value += tF, pF
-     }
- 
-     function TF(FF, jF) {
-       return (0, vF.c)(QF(FF, jF))
-     }
- 
-     function LF(FF, jF) {
-       return (0, vF.k)((0, oF.Clamp)(MF(FF, jF), -vF.g, vF.g))
-     }
- 
- ... (26 more removed lines; see GitHub link above)
+       "undefined" === typeof VV && "undefined" !== typeof KTX2DECODER && (VV = KTX2DECODER), onmessage = PV => {
+         if (PV.data) switch (PV.data.action) {
+           case "init": {
+             const tV = PV.data.urls;
+             tV && (tV.jsDecoderModule && "undefined" === typeof VV && (importScripts(tV.jsDecoderModule), VV = KTX2DECODER), ZV(tV)), PV.data.wasmBinaries && ZV(void 0, {
+               ...PV.data.wasmBinaries,
+               jsDecoderModule: VV
+             }), XV = new VV.KTX2Decoder, postMessage({
+               action: "init"
+             });
+             break
+           }
+           case "setDefaultDecoderOptions":
+             VV.KTX2Decoder.DefaultDecoderOptions = PV.data.options;
+             break;
+           case "decode":
+ ... (16 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L106-L170` → after: `L93-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L93-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/649.js#L93-L94) · [Before (L106-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/649.js#L106-L170)

```diff
-             }
-             return jF.value += 1, oF
-           }(FF, jF, HF);
-         case "chromaticities":
-           return function(FF, jF) {
-             return {
-               redX: MF(FF, jF),
-               redY: MF(FF, jF),
-               greenX: MF(FF, jF),
-               greenY: MF(FF, jF),
-               blueX: MF(FF, jF),
-               blueY: MF(FF, jF),
-               whiteX: MF(FF, jF),
-               whiteY: MF(FF, jF)
-             }
-           }(FF, jF);
- ... (49 more removed lines; see GitHub link above)
+             }))
+         }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L181` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/649.js#L97) · [Before (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/649.js#L181)

```diff
-       FF[FF.NO_COMPRESSION = 0] = "NO_COMPRESSION", FF[FF.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", FF[FF.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", FF[FF.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", FF[FF.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", FF[FF.PXR24_COMPRESSION = 5] = "PX … [truncated]
+       VV[VV.ETC1S = 0] = "ETC1S", VV[VV.UASTC4x4 = 1] = "UASTC4x4", VV[VV.RGBA32 = 2] = "RGBA32"
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L184` → after: `L100-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L100-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/649.js#L100-L103) · [Before (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/649.js#L184)

```diff
-       FF[FF.INCREASING_Y = 0] = "INCREASING_Y", FF[FF.DECREASING_Y = 1] = "DECREASING_Y"
+       VV[VV.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", VV[VV.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", VV[VV.BC7_RGBA = 1] = "BC7_RGBA", VV[VV.BC3_RGBA = 2] = "BC3_RGBA", VV[VV.BC1_RGB = 3] = "BC1_RGB", VV[VV.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", VV[VV.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB",  … [truncated]
+     }(IV || (IV = {})),
+     function(VV) {
+       VV[VV.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", VV[VV.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", VV[VV.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", VV[VV.COMPRESSED_RGBA_S3TC_DXT5_EXT  … [truncated]
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L186-L224` → after: `L105-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L105-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/649.js#L105-L107) · [Before (L186-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/649.js#L186-L224)

```diff
-     const VF = 20000630;
- 
-     function EF(FF, jF) {
-       if (FF.getUint32(0, !0) != VF) throw new Error("Incorrect OpenEXR format");
-       const pF = FF.getUint8(4),
-         oF = FF.getUint8(5),
-         vF = {
-           singleTile: !!(2 & oF),
-           longName: !!(4 & oF),
-           deepFormat: !!(8 & oF),
-           multiPart: !!(16 & oF)
-         };
-       jF.value = 8;
-       const WF = {};
-       let tF = !0;
-       for (; tF;) {
- ... (23 more removed lines; see GitHub link above)
+     class bV {
+       static GetDefaultNumWorkers() {
+         return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L226-L231` → after: `L109-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L109-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/649.js#L109-L144) · [Before (L226-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/649.js#L226-L231)

```diff
-     }
- 
-     function AF(FF, jF, pF, HF) {
-       return {
-         c: FF = FF << 8 | mF(pF, HF),
-         lc: jF += 8
+       static _Initialize(VV) {
+         if (bV._WorkerPoolPromise || bV._DecoderModulePromise) return;
+         const XV = {
+           wasmBaseUrl: jV.i.ScriptBaseUrl,
+           jsDecoderModule: jV.i.GetBabylonScriptURL(this.URLConfig.jsDecoderModule, !0),
+           wasmUASTCToASTC: jV.i.GetBabylonScriptURL(this.URLConfig.wasmUASTCToASTC, !0),
+           wasmUASTCToBC7: jV.i.GetBabylonScriptURL(this.URLConfig.wasmUASTCToBC7, !0),
+           wasmUASTCToRGBA_UNORM: jV.i.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_UNORM, !0),
+           wasmUASTCToRGBA_SRGB: jV.i.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_SRGB, !0),
+           wasmUASTCToR8_UNORM: jV.i.GetBabylonScriptURL(this.URLConfig.wasmUASTCToR8_UNORM, !0),
+           wasmUASTCToRG8_UNORM: jV.i.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRG8_UNORM, !0),
+           jsMSCTranscoder: jV.i.GetBabylonScriptURL(this.URLConfig.jsMSCTranscoder, !0),
+           wasmMSCTranscoder: jV.i.GetBabylonScriptURL(this.URLConfig.wasmMSCTranscoder, !0),
+           wasmZSTDDecoder: jV.i.GetBabylonScriptURL(this.URLConfig.wasmZSTDDecoder, !0)
+         };
+         VV && "function" === typeof Worker && "undefined" !== typeof URL ? bV._WorkerPoolPromise = new Promise((PV => {
+ ... (20 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L233-L239` → after: `L146-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L146-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/649.js#L146-L154) · [Before (L233-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/649.js#L233-L239)

```diff
-     }
- 
-     function UF(FF, jF, pF, HF, oF, vF, WF, tF, KF) {
-       if (FF == jF) {
-         if (HF < 8) {
-           const FF = AF(pF, HF, oF, vF);
-           pF = FF.c, HF = FF.lc
+       constructor(VV) {
+         let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bV.DefaultNumWorkers;
+         this._engine = VV;
+         const PV = "object" === typeof XV && XV.workerPool || bV.WorkerPool;
+         if (PV) bV._WorkerPoolPromise = Promise.resolve(PV);
+         else {
+           "object" === typeof XV ? bV._KTX2DecoderModule = XV?.binariesAndModulesContainer?.jsDecoderModule : "undefined" !== typeof KTX2DECODER && (bV._KTX2DecoderModule = KTX2DECODER);
+           const VV = "number" === typeof XV ? XV : XV.numWorkers ?? bV.DefaultNumWorkers;
+           bV._Initialize(VV)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L253-L283` → after: `L157-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L157-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/649.js#L157-L195) · [Before (L253-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/649.js#L253-L283)

```diff
-     }
-     const eF = new Array(59);
- 
-     function GF(FF, jF, pF, HF, oF, vF) {
-       const WF = jF;
-       let tF = 0,
-         KF = 0;
-       for (; HF <= oF; HF++) {
-         if (WF.value - jF.value > pF) return;
-         let zF = BF(6, tF, KF, FF, WF);
-         const CF = zF.l;
-         if (tF = zF.c, KF = zF.lc, vF[HF] = CF, CF == JF) {
-           if (WF.value - jF.value > pF) throw new Error("Error in HufUnpackEncTable");
-           zF = BF(8, tF, KF, FF, WF);
-           let CF = zF.l + RF;
-           if (tF = zF.c, KF = zF.lc, HF + CF > oF + 1) throw new Error("Error in HufUnpackEncTable");
- ... (15 more removed lines; see GitHub link above)
+       async _uploadAsync(VV, XV, PV) {
+         const tV = await this._decodeAsync(VV, PV);
+         this._createTexture(tV, XV, PV)
+       }
+       async _decodeAsync(VV, XV) {
+         const PV = this._engine.getCaps(),
+           tV = {
+             astc: !!PV.astc,
+             bptc: !!PV.bptc,
+             s3tc: !!PV.s3tc,
+             pvrtc: !!PV.pvrtc,
+             etc2: !!PV.etc2,
+             etc1: !!PV.etc1
+           };
+         if (bV._WorkerPoolPromise) {
+           const PV = await bV._WorkerPoolPromise;
+ ... (23 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L285-L287` → after: `L197-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L197-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/649.js#L197-L207) · [Before (L285-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/649.js#L285-L287)

```diff
-         for (let pF = 0; pF < lF; ++pF) {
-           const jF = FF[pF];
-           jF > 0 && (FF[pF] = jF | eF[jF]++ << 6)
+         if (bV._DecoderModulePromise) {
+           const tV = await bV._DecoderModulePromise;
+           return bV.DefaultDecoderOptions.isDirty && (bV._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = bV.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((pV, fV) => {
+             tV.decode(VV, PV, XV).then((VV => {
+               pV(VV)
+             })).catch((VV => {
+               fV({
+                 message: VV
+               })
+             }))
+           }))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L289-L334` → after: `L209-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L209-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/649.js#L209-L226) · [Before (L289-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/649.js#L289-L334)

```diff
-       }(vF)
-     }
- 
-     function SF(FF) {
-       return 63 & FF
-     }
- 
-     function wF(FF) {
-       return FF >> 6
-     }
- 
-     function cF(FF, jF, pF, HF, oF, vF) {
-       const WF = pF.value,
-         tF = YF(jF, pF),
-         KF = YF(jF, pF);
-       pF.value += 4;
- ... (30 more removed lines; see GitHub link above)
+         throw new Error("KTX2 decoder module is not available")
+       }
+       _createTexture(VV, XV, PV) {
+         if ((VV.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
+         this._engine._bindTextureDirectly(3553, XV), PV && (PV.transcodedFormat = VV.transcodedFormat, PV.isInGammaSpace = VV.isInGammaSpace, PV.hasAlpha = VV.hasAlpha, PV.transcoderName = VV.transcoderName);
+         let tV = !0;
+         switch (VV.transcodedFormat) {
+           case 32856:
+             XV.type = 0, XV.format = 5;
+             break;
+           case 33321:
+             XV.type = 0, XV.format = 6;
+             break;
+           case 33323:
+             XV.type = 0, XV.format = 7;
+             break;
+ ... (2 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L336-L365` → after: `L228-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L228-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/649.js#L228-L232) · [Before (L336-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/649.js#L336-L365)

```diff
-       }(CF, tF, KF, qF),
-       function(FF, jF, pF, HF, oF, vF, WF, tF, KF) {
-         let zF = 0,
-           CF = 0;
-         const qF = WF,
-           gF = Math.trunc(HF.value + (oF + 7) / 8);
-         for (; HF.value < gF;) {
-           let oF = AF(zF, CF, pF, HF);
-           for (zF = oF.c, CF = oF.lc; CF >= iF;) {
-             const WF = jF[zF >> CF - iF & ZF];
-             if (WF.len) {
-               CF -= WF.len;
-               const FF = UF(WF.lit, vF, zF, CF, pF, HF, tF, KF, qF);
-               FF && (zF = FF.c, CF = FF.lc)
-             } else {
-               if (!WF.p) throw new Error("hufDecode issues");
- ... (14 more removed lines; see GitHub link above)
+         if (XV._gammaSpace = VV.isInGammaSpace, XV.generateMipMaps = VV.mipmaps.length > 1, XV.width = VV.mipmaps[0].width, XV.height = VV.mipmaps[0].height, VV.errors) throw new Error("KTX2 container - could not transcode the data. " + VV.errors);
+         for (let pV = 0; pV < VV.mipmaps.length; ++pV) {
+           const PV = VV.mipmaps[pV];
+           if (!PV || !PV.data) throw new Error("KTX2 container - could not transcode one of the image");
+           tV ? (XV.width = PV.width, XV.height = PV.height, this._engine._uploadDataToTextureDirectly(XV, PV.data, 0, pV, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(XV, VV.transcodedFormat, PV.width, PV.height, PV.data, 0, pV)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L367-L375` → after: `L234-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L234-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/649.js#L234-L239) · [Before (L367-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/649.js#L367-L375)

```diff
-         const lF = 8 - oF & 7;
-         for (zF >>= lF, CF -= lF; CF > 0;) {
-           const FF = jF[zF << iF - CF & ZF];
-           if (!FF.len) throw new Error("HufDecode issues");
-           {
-             CF -= FF.len;
-             const jF = UF(FF.lit, vF, zF, CF, pF, HF, tF, KF, qF);
-             jF && (zF = jF.c, CF = jF.lc)
-           }
+         XV._extension = ".ktx2", XV.isReady = !0, this._engine._bindTextureDirectly(3553, null)
+       }
+       static IsValid(VV) {
+         if (VV.byteLength >= 12) {
+           const XV = new Uint8Array(VV.buffer, VV.byteOffset, 12);
+           if (171 === XV[0] && 75 === XV[1] && 84 === XV[2] && 88 === XV[3] && 32 === XV[4] && 50 === XV[5] && 48 === XV[6] && 187 === XV[7] && 13 === XV[8] && 10 === XV[9] && 26 === XV[10] && 10 === XV[11]) return !0
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L377-L383` → after: `L241-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/649.js#L241-L242) · [Before (L377-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/649.js#L377-L383)

```diff
-       }(CF, qF, FF, pF, zF, KF, vF, oF, {
-         value: 0
-       })
-     }
- 
-     function uF(FF) {
-       return 65535 & FF
+         return !1
+       }
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L387-L397` → after: `L246-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L246-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/649.js#L246-L288) · [Before (L387-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/649.js#L387-L397)

```diff
-       const jF = uF(FF);
-       return jF > 32767 ? jF - 65536 : jF
-     }
- 
-     function kF(FF, jF) {
-       const pF = rF(FF),
-         HF = rF(jF),
-         oF = pF + (1 & HF) + (HF >> 1);
-       return {
-         a: oF,
-         b: oF - HF
+       switch (VV) {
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

#### 20. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L399-L407` → after: `L290-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L290-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/649.js#L290-L305) · [Before (L399-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/649.js#L399-L407)

```diff
-     }
- 
-     function PF(FF, jF) {
-       const pF = uF(FF),
-         HF = uF(jF),
-         oF = pF - (HF >> 1) & nF;
-       return {
-         a: HF + oF - dF & nF,
-         b: oF
+       return null
+     }
+     bV.URLConfig = {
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
+     }, bV.DefaultNumWorkers = bV.GetDefaultNumWorkers(), bV.DefaultDecoderOptions = new class {
+       constructor() {
+         this._isDirty = !0, this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = !0, this._ktx2DecoderOptions = {}
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L409-L454` → after: `L307-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L307-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/649.js#L307-L308) · [Before (L409-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/649.js#L409-L454)

```diff
-     }
- 
-     function NF(FF, jF, pF, HF, oF, vF, WF) {
-       const tF = WF < 16384,
-         KF = pF > oF ? oF : pF;
-       let zF, CF, qF = 1;
-       for (; qF <= KF;) qF <<= 1;
-       for (qF >>= 1, zF = qF, qF >>= 1; qF >= 1;) {
-         CF = 0;
-         const WF = CF + vF * (oF - zF),
-           KF = vF * qF,
-           gF = vF * zF,
-           iF = HF * qF,
-           lF = HF * zF;
-         let sF, ZF, yF, JF;
-         for (; CF <= WF; CF += gF) {
- ... (30 more removed lines; see GitHub link above)
+       get isDirty() {
+         return this._isDirty
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L456-L654` → after: `L310-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L310-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/649.js#L310-L311) · [Before (L456-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/649.js#L456-L654)

```diff
-       return CF
-     }
- 
-     function Fj(FF) {
-       return new DataView(FF.array.buffer, FF.offset.value, FF.size)
-     }
- 
-     function jj(FF) {
-       const jF = FF.viewer.buffer.slice(FF.offset.value, FF.offset.value + FF.size),
-         pF = new Uint8Array(function(FF) {
-           let jF = FF.byteLength;
-           const pF = [];
-           let HF = 0;
-           const oF = new DataView(FF);
-           for (; jF > 0;) {
-             const FF = oF.getInt8(HF++);
- ... (183 more removed lines; see GitHub link above)
+       get useRGBAIfASTCBC7NotAvailableWhenUASTC() {
+         return this._useRGBAIfASTCBC7NotAvailableWhenUASTC
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L656-L670` → after: `L313-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L313-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/649.js#L313-L314) · [Before (L656-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/649.js#L656-L670)

```diff
-       if (1 === oF.type) switch (HF) {
-         case vj.Float:
-           oF.getter = TF, oF.inputSize = zF;
-           break;
-         case vj.HalfFloat:
-           oF.getter = QF, oF.inputSize = zF
-       } else {
-         if (2 !== oF.type) throw new Error("Unsupported pixelType " + oF.type + " for " + FF.compression);
-         switch (HF) {
-           case vj.Float:
-             oF.getter = MF, oF.inputSize = tF;
-             break;
-           case vj.HalfFloat:
-             oF.getter = LF, oF.inputSize = tF
-         }
+       set useRGBAIfASTCBC7NotAvailableWhenUASTC(VV) {
+         this._useRGBAIfASTCBC7NotAvailableWhenUASTC !== VV && (this._useRGBAIfASTCBC7NotAvailableWhenUASTC = VV, this._isDirty = !0)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L672-L714` → after: `L316-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L316-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/649.js#L316-L356) · [Before (L672-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/649.js#L672-L714)

```diff
-       oF.blockCount = oF.height / oF.scanlineBlockSize;
-       for (let tF = 0; tF < oF.blockCount; tF++) IF(jF, pF);
-       const KF = oF.width * oF.height * oF.outputChannels;
-       switch (HF) {
-         case vj.Float:
-           oF.byteArray = new Float32Array(KF), oF.textureType = 1, WF && oF.byteArray.fill(1, 0, KF);
-           break;
-         case vj.HalfFloat:
-           oF.byteArray = new Uint16Array(KF), oF.textureType = 2, WF && oF.byteArray.fill(15360, 0, KF);
-           break;
-         default:
-           throw new Error("Unsupported type: " + HF)
-       }
-       let CF = 0;
-       for (const tF of FF.channels) void 0 !== oF.decodeChannels[tF.name] && (oF.channelLineOffsets[tF.name] = CF * oF.width), CF += 2 * tF.pixelType;
-       return oF.bytesPerLine = oF.width * CF, oF.outLineWidth = oF.width * oF.outputChannels, "INCREASING_Y" === FF.lineOrder ? oF.scanOrder = FF => FF : oF.scanOrder = FF => oF.height - 1 - FF, 4 == oF.outputChannels ? (oF.format = 5, oF.linearSpace = !0) : (oF.format = 6, oF.li … [truncated]
- ... (27 more removed lines; see GitHub link above)
+       get useRGBAIfOnlyBC1BC3AvailableWhenUASTC() {
+         return this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC
+       }
+       set useRGBAIfOnlyBC1BC3AvailableWhenUASTC(VV) {
+         this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC !== VV && (this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = VV, this._isDirty = !0)
+       }
+       get forceRGBA() {
+         return this._forceRGBA
+       }
+       set forceRGBA(VV) {
+         this._forceRGBA !== VV && (this._forceRGBA = VV, this._isDirty = !0)
+       }
+       get forceR8() {
+         return this._forceR8
+       }
+       set forceR8(VV) {
+ ... (25 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L717` → after: `L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/649.js#L359) · [Before (L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/649.js#L717)

```diff
-         }
+         }), this._ktx2DecoderOptions = VV, VV
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L719-L720` → after: `L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/649.js#L361) · [Before (L719-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/649.js#L719-L720)

```diff
-     }
-     tj.DefaultOutputType = vj.HalfFloat, tj.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
+     };
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L725-L726` → after: `L366-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L366-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/649.js#L366-L374) · [Before (L725-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/649.js#L725-L726)

```diff
-       loadCubeData(FF, jF, pF, HF, oF) {
-         throw ".exr not supported in Cube."
+       loadCubeData(VV, XV, PV, tV) {
+         if (Array.isArray(VV)) return;
+         XV._invertVScale = !XV.invertY;
+         const fV = XV.QL(),
+           IV = new pV(VV, 6),
+           SV = kV(IV.glInternalFormat);
+         null !== SV ? (XV.format = SV, XV._useSRGBBuffer = fV._getUseSRGBBuffer(!0, !XV.generateMipMaps), XV._gammaSpace = !0) : XV.format = IV.glInternalFormat;
+         const gV = IV.numberOfMipmapLevels > 1 && XV.generateMipMaps;
+         fV._unpackFlipY(!0), IV.uploadLevels(XV, XV.generateMipMaps), XV.width = IV.pixelWidth, XV.height = IV.pixelHeight, fV._setCubeMapTextureParams(XV, gV, IV.numberOfMipmapLevels - 1), XV.isReady = !0, XV.onLoadedObservable.notifyObservers(XV), XV.onLoadedObservable.clear(), … [truncated]
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L728-L740` → after: `L376-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L376-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/649.js#L376-L423) · [Before (L728-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/649.js#L728-L740)

```diff
-       loadData(FF, jF, pF) {
-         const oF = new DataView(FF.buffer),
-           vF = {
-             value: 0
-           },
-           WF = EF(oF, vF);
-         Kj(WF, oF, vF, tj.DefaultOutputType).then((FF => {
-           zj(FF, WF, oF, vF);
-           const HF = WF.dataWindow.xMax - WF.dataWindow.xMin + 1,
-             tF = WF.dataWindow.yMax - WF.dataWindow.yMin + 1;
-           pF(HF, tF, jF.generateMipMaps, !1, (() => {
-             const pF = jF.Gl();
-             jF.format = WF.format, jF.type = FF.textureType, jF.invertY = !1, jF._gammaSpace = !WF.linearSpace, FF.byteArray && pF._uploadDataToTextureDirectly(jF, FF.byteArray, 0, 0, void 0, !0)
+       loadData(VV, XV, PV, fV) {
+         if (pV.IsValid(VV)) {
+           XV._invertVScale = !XV.invertY;
+           const tV = new pV(VV, 1),
+             fV = kV(tV.glInternalFormat);
+           null !== fV ? (XV.format = fV, XV._useSRGBBuffer = XV.QL()._getUseSRGBBuffer(!0, !XV.generateMipMaps), XV._gammaSpace = !0) : XV.format = tV.glInternalFormat, PV(tV.pixelWidth, tV.pixelHeight, XV.generateMipMaps, !0, (() => {
+             tV.uploadLevels(XV, XV.generateMipMaps)
+           }), tV.isInvalid)
+         } else if (bV.IsValid(VV)) {
+           new bV(XV.QL())._uploadAsync(VV, XV, fV).then((() => {
+             PV(XV.width, XV.height, XV.generateMipMaps, !0, (() => {}), !1)
+           }), (VV => {
+             tV.d.Warn(`Failed to load KTX2 texture data: ${VV.message}`), PV(0, 0, !1, !1, (() => {}), !0)
+           }))
+         } else tV.d.Error("texture missing KTX identifier"), PV(0, 0, !1, !1, (() => {}), !0)
+       }
+ ... (32 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L747-L770` → after: `L428-L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L428-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/649.js#L428-L431) · [Before (L747-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/649.js#L747-L770)

```diff
-     async function qj(FF) {
-       const jF = new DataView(FF),
-         pF = {
-           value: 0
-         },
-         oF = EF(jF, pF);
-       try {
-         const FF = await Kj(oF, jF, pF, vj.Float);
-         return zj(FF, oF, jF, pF), FF.byteArray ? {
-           width: oF.dataWindow.xMax - oF.dataWindow.xMin + 1,
-           height: oF.dataWindow.yMax - oF.dataWindow.yMin + 1,
-           data: new Float32Array(FF.byteArray)
-         } : (HF.e.Error("Failed to decode EXR data: No byte array available."), {
-           width: 0,
-           height: 0,
-           data: null
- ... (8 more removed lines; see GitHub link above)
+     class pV extends tV {
+       constructor(VV, XV) {
+         let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pV.DefaultOptions;
+         super([]), this._maxWorkers = VV, this._createWorkerAsync = XV, this._options = PV
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/650.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/650.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0a405e55047d7150cf626ac714782daaab60fe218e479138d9cf5fc6606000c9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/650.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0a405e55047d7150cf626ac714782daaab60fe218e479138d9cf5fc6606000c9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0a405e55047d7150cf626ac714782daaab60fe218e479138d9cf5fc6606000c9) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/650.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/650.js#L4-L6)

```diff
-   55428: (FF, jF, pF) => {
-     pF.d(jF, {
-       e: () => WF
+   55612: (VV, XV, PV) => {
+     PV.r(XV), PV.d(XV, {
+       _TGATextureLoader: () => SV
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/650.js` (Changed code · before: `L8-L11` → after: `L8-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0a405e55047d7150cf626ac714782daaab60fe218e479138d9cf5fc6606000c9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0a405e55047d7150cf626ac714782daaab60fe218e479138d9cf5fc6606000c9) · [After (L8-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/650.js#L8-L86) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/650.js#L8-L11)

```diff
-     var HF = pF(42669);
-     const oF = "bumpVertex",
-       vF = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL)\nvec3 tbnNormal=normalize(normalUpdated);vec3 tbnTangent=normalize(tangentUpdated.xyz);vec3 tbnBitangent=cross(tbnNormal,tbnTangent)*tang … [truncated]
-     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
+     var tV = PV(41666);
+ 
+     function pV(VV) {
+       let XV = 0;
+       return {
+         id_length: VV[XV++],
+         colormap_type: VV[XV++],
+         image_type: VV[XV++],
+         colormap_index: VV[XV++] | VV[XV++] << 8,
+         colormap_length: VV[XV++] | VV[XV++] << 8,
+         colormap_size: VV[XV++],
+         origin: [VV[XV++] | VV[XV++] << 8, VV[XV++] | VV[XV++] << 8],
+         width: VV[XV++] | VV[XV++] << 8,
+         height: VV[XV++] | VV[XV++] << 8,
+         pixel_size: VV[XV++],
+         flags: VV[17]
+ ... (63 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/650.js` (Changed code · before: `L13-L55` → after: `L88-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0a405e55047d7150cf626ac714782daaab60fe218e479138d9cf5fc6606000c9R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0a405e55047d7150cf626ac714782daaab60fe218e479138d9cf5fc6606000c9) · [After (L88-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/650.js#L88-L156) · [Before (L13-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/650.js#L13-L55)

```diff
-       name: oF,
-       shader: vF
-     }
-   },
-   55329: (FF, jF, pF) => {
-     pF.d(jF, {
-       c: () => WF
-     });
-     var HF = pF(42669);
-     const oF = "bumpVertexDeclaration",
-       vF = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL) \nvarying mat3 vTBN;\n#endif\n#endif\n";
-     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
-     const WF = {
-       name: oF,
-       shader: vF
-     }
- ... (27 more removed lines; see GitHub link above)
+       GetTGAHeader: pV,
+       UploadContent: fV,
+       _getImageData8bits: function(VV, XV, PV, tV, pV, fV, IV, SV, gV) {
+         const jV = PV,
+           ZV = XV,
+           cV = VV.width,
+           bV = VV.height;
+         let kV, LV, TV, wV = 0;
+         const nV = new Uint8Array(cV * bV * 4);
+         for (TV = tV; TV !== fV; TV += pV)
+           for (LV = IV; LV !== gV; LV += SV, wV++) kV = jV[wV], nV[4 * (LV + cV * TV) + 3] = 255, nV[4 * (LV + cV * TV) + 2] = ZV[3 * kV + 0], nV[4 * (LV + cV * TV) + 1] = ZV[3 * kV + 1], nV[4 * (LV + cV * TV) + 0] = ZV[3 * kV + 2];
+         return nV
+       },
+       _getImageData16bits: function(VV, XV, PV, tV, pV, fV, IV, SV, gV) {
+         const jV = PV,
+           ZV = VV.width,
+ ... (53 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/650.js` (Changed code · before: `L57-L104` → after: `L158-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0a405e55047d7150cf626ac714782daaab60fe218e479138d9cf5fc6606000c9R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0a405e55047d7150cf626ac714782daaab60fe218e479138d9cf5fc6606000c9) · [After (L158-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/650.js#L158-L171) · [Before (L57-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/650.js#L57-L104)

```diff
-     var KF = pF(55276),
-       zF = pF(55279),
-       CF = pF(55283),
-       qF = pF(55287),
-       gF = pF(55293),
-       iF = pF(55301),
-       lF = pF(55309),
-       sF = pF(55312),
-       ZF = pF(55318),
-       yF = pF(55323),
-       JF = pF(55325),
-       RF = pF(55329),
-       DF = pF(55337),
-       hF = pF(55340),
-       bF = pF(55349),
-       OF = pF(55358),
- ... (32 more removed lines; see GitHub link above)
+     class SV {
+       constructor() {
+         this.supportCascades = !1
+       }
+       loadCubeData() {
+         throw ".env not supported in Cube."
+       }
+       loadData(VV, XV, PV) {
+         const tV = new Uint8Array(VV.buffer, VV.byteOffset, VV.byteLength),
+           IV = pV(tV);
+         PV(IV.width, IV.height, XV.generateMipMaps, !1, (() => {
+           fV(XV, tV)
+         }))
+       }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/651.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/651.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/651.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7a) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/651.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/651.js#L4-L6)

```diff
-   55405: (FF, jF, pF) => {
-     pF.d(jF, {
-       e: () => WF
+   55621: (VV, XV, PV) => {
+     PV.r(XV), PV.d(XV, {
+       ReadExrDataAsync: () => cX,
+       _ExrTextureLoader: () => ZX
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/651.js` (Changed code · before: `L8-L404` → after: `L9-L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7aR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7a) · [After (L9-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/651.js#L9-L771) · [Before (L8-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/651.js#L8-L404)

```diff
-     var HF = pF(42669);
-     const oF = "bakedVertexAnimation",
-       vF = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
-     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
-     const WF = {
-       name: oF,
-       shader: vF
-     }
-   },
-   55309: (FF, jF, pF) => {
-     pF.d(jF, {
-       e: () => WF
-     });
-     var HF = pF(42669);
-     const oF = "bakedVertexAnimationDeclaration",
-       vF = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
- ... (381 more removed lines; see GitHub link above)
+     var tV = PV(41666),
+       pV = PV(40003),
+       fV = PV(43410);
+     const IV = 4,
+       SV = 4,
+       gV = 1,
+       jV = 2,
+       ZV = 8,
+       cV = 65536,
+       bV = cV >> 3,
+       kV = 14,
+       LV = 65537,
+       TV = 1 << kV,
+       wV = TV - 1,
+       nV = 59,
+       eV = 63,
+ ... (747 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/652.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/652.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b48d1dd08293b46de02c20b452381f566562cf32b85e894c9cfcba75e81deb3b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/652.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b48d1dd08293b46de02c20b452381f566562cf32b85e894c9cfcba75e81deb3bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b48d1dd08293b46de02c20b452381f566562cf32b85e894c9cfcba75e81deb3b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/652.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/652.js#L4)

```diff
-   55465: (FF, jF, pF) => {
+   55782: (VV, XV, PV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/652.js` (Changed code · before: `L6-L97` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b48d1dd08293b46de02c20b452381f566562cf32b85e894c9cfcba75e81deb3bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b48d1dd08293b46de02c20b452381f566562cf32b85e894c9cfcba75e81deb3b) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/652.js#L6) · [Before (L6-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/652.js#L6-L97)

```diff
-       d: () => WF
-     });
-     var HF = pF(42669);
-     const oF = "decalFragmentDeclaration",
-       vF = "#ifdef DECAL\nuniform vec4 vDecalInfos;\n#endif\n";
-     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
-     const WF = {
-       name: oF,
-       shader: vF
-     }
-   },
-   55591: (FF, jF, pF) => {
-     pF.d(jF, {
-       b: () => WF
-     });
-     var HF = pF(42669);
- ... (76 more removed lines; see GitHub link above)
+       c: () => IV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/652.js` (Changed code · before: `L99-L102` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b48d1dd08293b46de02c20b452381f566562cf32b85e894c9cfcba75e81deb3bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b48d1dd08293b46de02c20b452381f566562cf32b85e894c9cfcba75e81deb3b) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/652.js#L8-L11) · [Before (L99-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/652.js#L99-L102)

```diff
-     var HF = pF(42669);
-     const oF = "oitDeclaration",
-       vF = "#ifdef ORDER_INDEPENDENT_TRANSPARENCY\n#extension GL_EXT_draw_buffers : require\nlayout(location=0) out vec2 depth; \nlayout(location=1) out vec4 frontColor;layout(location=2) out vec4 backColor;\n#define MAX_DEPTH 99999.0\nhighp vec4 gl_FragColor;uniform sampler2D oi … [truncated]
-     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
+     var tV = PV(43189);
+     const pV = "bumpVertex",
+       fV = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL)\nvec3 tbnNormal=normalize(normalUpdated);vec3 tbnTangent=normalize(tangentUpdated.xyz);vec3 tbnBitangent=cross(tbnNormal,tbnTangent)*tang … [truncated]
+     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/652.js` (Changed code · before: `L108` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b48d1dd08293b46de02c20b452381f566562cf32b85e894c9cfcba75e81deb3bR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b48d1dd08293b46de02c20b452381f566562cf32b85e894c9cfcba75e81deb3b) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/652.js#L17) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/652.js#L108)

```diff
-   55612: (FF, jF, pF) => {
+   55698: (VV, XV, PV) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/652.js` (Changed code · before: `L112-L115` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b48d1dd08293b46de02c20b452381f566562cf32b85e894c9cfcba75e81deb3bR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b48d1dd08293b46de02c20b452381f566562cf32b85e894c9cfcba75e81deb3b) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/652.js#L21-L24) · [Before (L112-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/652.js#L112-L115)

```diff
-     var HF = pF(42669);
-     const oF = "oitFragment",
-       vF = "#ifdef ORDER_INDEPENDENT_TRANSPARENCY\nfloat fragDepth=gl_FragCoord.z; \n#ifdef ORDER_INDEPENDENT_TRANSPARENCY_16BITS\nuint halfFloat=packHalf2x16(vec2(fragDepth));vec2 full=unpackHalf2x16(halfFloat);fragDepth=full.x;\n#endif\nivec2 fragCoord=ivec2(gl_FragCoord.xy);ve … [truncated]
-     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
+     var tV = PV(43189);
+     const pV = "bumpVertexDeclaration",
+       fV = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL) \nvarying mat3 vTBN;\n#endif\n#endif\n";
+     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/652.js` (Changed code · before: `L121` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b48d1dd08293b46de02c20b452381f566562cf32b85e894c9cfcba75e81deb3bR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b48d1dd08293b46de02c20b452381f566562cf32b85e894c9cfcba75e81deb3b) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/652.js#L30) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/652.js#L121)

```diff
-   55525: (FF, jF, pF) => {
+   55639: (VV, XV, PV) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/652.js` (Changed code · before: `L123` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b48d1dd08293b46de02c20b452381f566562cf32b85e894c9cfcba75e81deb3bR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b48d1dd08293b46de02c20b452381f566562cf32b85e894c9cfcba75e81deb3b) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/652.js#L32) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/652.js#L123)

```diff
-       b: () => WF
+       c: () => IV
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/652.js` (Changed code · before: `L125-L128` → after: `L34-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b48d1dd08293b46de02c20b452381f566562cf32b85e894c9cfcba75e81deb3bR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b48d1dd08293b46de02c20b452381f566562cf32b85e894c9cfcba75e81deb3b) · [After (L34-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/652.js#L34-L38) · [Before (L125-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/652.js#L125-L128)

```diff
-     var HF = pF(42669);
-     const oF = "reflectionFunction",
-       vF = "vec3 computeFixedEquirectangularCoords(vec4 worldPos,vec3 worldNormal,vec3 direction)\n{float lon=atan(direction.z,direction.x);float lat=acos(direction.y);vec2 sphereCoords=vec2(lon,lat)*RECIPROCAL_PI2*2.0;float s=sphereCoords.x*0.5+0.5;float t=sphereCoords.y;return  … [truncated]
-     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
+     var tV = PV(43189);
+     PV(55633), PV(55635);
+     const pV = "defaultUboDeclaration",
+       fV = "layout(std140,column_major) uniform;uniform Material\n{vec4 diffuseLeftColor;vec4 diffuseRightColor;vec4 opacityParts;vec4 reflectionLeftColor;vec4 reflectionRightColor;vec4 refractionLeftColor;vec4 refractionRightColor;vec4 emissiveLeftColor;vec4 emissiveRightColor;v … [truncated]
+     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/652.js` (Changed code · before: `L134-L136` → after: `L44-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b48d1dd08293b46de02c20b452381f566562cf32b85e894c9cfcba75e81deb3bR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b48d1dd08293b46de02c20b452381f566562cf32b85e894c9cfcba75e81deb3b) · [After (L44-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/652.js#L44-L46) · [Before (L134-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/652.js#L134-L136)

```diff
-   55518: (FF, jF, pF) => {
-     pF.d(jF, {
-       e: () => WF
+   55625: (VV, XV, PV) => {
+     PV.r(XV), PV.d(XV, {
+       defaultVertexShader: () => AV
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/652.js` (Changed code · before: `L138-L141` → after: `L48-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b48d1dd08293b46de02c20b452381f566562cf32b85e894c9cfcba75e81deb3bR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b48d1dd08293b46de02c20b452381f566562cf32b85e894c9cfcba75e81deb3b) · [After (L48-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/652.js#L48-L52) · [Before (L138-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/652.js#L138-L141)

```diff
-     var HF = pF(42669);
-     const oF = "samplerFragmentDeclaration",
-       vF = "#ifdef _DEFINENAME_\n#if _DEFINENAME_DIRECTUV==1\n#define v_VARYINGNAME_UV vMainUV1\n#elif _DEFINENAME_DIRECTUV==2\n#define v_VARYINGNAME_UV vMainUV2\n#elif _DEFINENAME_DIRECTUV==3\n#define v_VARYINGNAME_UV vMainUV3\n#elif _DEFINENAME_DIRECTUV==4\n#define v_VARYINGNAM … [truncated]
-     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
+     var tV = PV(43189),
+       pV = PV(55627);
+     const fV = "defaultVertexDeclaration",
+       IV = "uniform mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nuniform mat4 view;\n#ifdef DIFFUSE\nuniform mat4 diffuseMatrix;uniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform mat4 ambientMatrix;uniform vec2 vAmbientInfos;\n#endif\n#ifdef O … [truncated]
+     tV.d.IncludesShadersStore[fV] || (tV.d.IncludesShadersStore[fV] = IV);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/652.js` (Changed code · before: `L145-L154` → after: `L56-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b48d1dd08293b46de02c20b452381f566562cf32b85e894c9cfcba75e81deb3bR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b48d1dd08293b46de02c20b452381f566562cf32b85e894c9cfcba75e81deb3b) · [After (L56-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/652.js#L56-L91) · [Before (L145-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/652.js#L145-L154)

```diff
-     }
-   },
-   55276: (FF, jF, pF) => {
-     pF.d(jF, {
-       b: () => WF
-     });
-     var HF = pF(42669);
-     const oF = "sceneUboDeclaration",
-       vF = "layout(std140,column_major) uniform;uniform Scene {mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nmat4 view;mat4 projection;vec4 vEyePosition;mat4 inverseProjection;};\n";
-     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
+     };
+     var gV = PV(55633),
+       jV = PV(55635),
+       ZV = PV(55639),
+       cV = PV(55648),
+       bV = PV(55655),
+       kV = PV(55663),
+       LV = PV(55665),
+       TV = PV(55672),
+       wV = PV(55681),
+       nV = PV(55686),
+       eV = PV(55691),
+       sV = PV(55698),
+       YV = PV(55704),
+       UV = PV(55706),
+       CV = PV(55715),
+ ... (20 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/652.js` (Changed code · before: `L158-L180` → after: `L95-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b48d1dd08293b46de02c20b452381f566562cf32b85e894c9cfcba75e81deb3bR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b48d1dd08293b46de02c20b452381f566562cf32b85e894c9cfcba75e81deb3b) · [After (L95-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/652.js#L95-L101) · [Before (L158-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/652.js#L158-L180)

```diff
-     }
-   },
-   55515: (FF, jF, pF) => {
-     pF.d(jF, {
-       b: () => WF
-     });
-     var HF = pF(42669);
-     const oF = "shadowsFragmentFunctions",
-       vF = "#ifdef SHADOWS\n#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)\n#define TEXTUREFUNC(s,c,l) texture2DLodEXT(s,c,l)\n#else\n#define TEXTUREFUNC(s,c,b) texture2D(s,c,b)\n#endif\n#ifndef SHADOWFLOAT\nfloat unpack(vec4 color)\n{const vec4 bit_shift=vec4(1.0/(255 … [truncated]
-     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
-     const WF = {
-       name: oF,
-       shader: vF
-     }
-   },
-   55543: (FF, jF, pF) => {
- ... (7 more removed lines; see GitHub link above)
+     };
+     var JV = PV(55812);
+     const NV = "defaultVertexShader",
+       RV = "#define CUSTOM_VERTEX_EXTENSION\n#include<__decl__defaultVertex>\n#define CUSTOM_VERTEX_BEGIN\nattribute vec3 position;\n#ifdef NORMAL\nattribute vec3 normal;\n#endif\n#ifdef TANGENT\nattribute vec4 tangent;\n#endif\n#ifdef UV1\nattribute vec2 uv;\n#endif\n#include<uv … [truncated]
+     tV.d.ShadersStore[NV] || (tV.d.ShadersStore[NV] = RV);
+     const MV = [pV.e, SV, gV.b, jV.b, ZV.c, cV.e, bV.d, kV.d, LV.e, TV.b, wV.c, nV.e, eV.d, sV.d, YV.b, UV.b, CV.b, lV.e, EV.d, OV.b, FV.d, KV.e, rV.c, WV.e, dV.e, aV.b, iV.d, zV.c, uV.d, vV.c, DV.c, BV.b, QV.c, oV.d, GV, JV.b];
+     for (const yV of MV) tV.d.IncludesShadersStore[yV.name] || (tV.d.IncludesShadersStore[yV.name] = yV.shader);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/653.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/653.js` (46 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74)

#### 1. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L4` → after: `L4-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/653.js#L4-L17) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/653.js#L4)

```diff
-   55580: (FF, jF, pF) => {
+   55760: (VV, XV, PV) => {
+     PV.d(XV, {
+       b: () => IV
+     });
+     var tV = PV(43189);
+     const pV = "bakedVertexAnimation",
+       fV = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
+     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
+     const IV = {
+       name: pV,
+       shader: fV
+     }
+   },
+   55665: (VV, XV, PV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L8-L11` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/653.js#L21-L24) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/653.js#L8-L11)

```diff
-     var HF = pF(42669);
-     const oF = "bumpFragment",
-       vF = "vec2 uvOffset=vec2(0.0,0.0);\n#if defined(BUMP) || defined(PARALLAX) || defined(DETAIL)\n#ifdef NORMALXYSCALE\nfloat normalScale=1.0;\n#elif defined(BUMP)\nfloat normalScale=vBumpInfos.y;\n#else\nfloat normalScale=1.0;\n#endif\n#if defined(TANGENT) && defined(NORMAL)\ … [truncated]
-     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
+     var tV = PV(43189);
+     const pV = "bakedVertexAnimationDeclaration",
+       fV = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
+     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L17` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/653.js#L30) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/653.js#L17)

```diff
-   55551: (FF, jF, pF) => {
+   55663: (VV, XV, PV) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L19` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/653.js#L32) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/653.js#L19)

```diff
-       b: () => WF
+       d: () => IV
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L21-L25` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/653.js#L34-L37) · [Before (L21-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/653.js#L21-L25)

```diff
-     var HF = pF(42669);
-     pF(55518);
-     const oF = "bumpFragmentFunctions",
-       vF = "#if defined(BUMP)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,BUMP,_VARYINGNAME_,Bump,_SAMPLERNAME_,bump)\n#endif\n#if defined(DETAIL)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,DETAIL,_VARYINGNAME_,Detail,_SAMPLERNAME_,detail)\n#endif\n#if defined(BUMP … [truncated]
-     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
+     var tV = PV(43189);
+     const pV = "bonesDeclaration",
+       fV = "#if NUM_BONE_INFLUENCERS>0\nattribute vec4 matricesIndices;attribute vec4 matricesWeights;\n#if NUM_BONE_INFLUENCERS>4\nattribute vec4 matricesIndicesExtra;attribute vec4 matricesWeightsExtra;\n#endif\n#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#ifdef BONETEXTURE\nunifor … [truncated]
+     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L31` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/653.js#L43) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/653.js#L31)

```diff
-   55546: (FF, jF, pF) => {
+   55753: (VV, XV, PV) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L35-L38` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/653.js#L47-L50) · [Before (L35-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/653.js#L35-L38)

```diff
-     var HF = pF(42669);
-     const oF = "bumpFragmentMainFunctions",
-       vF = "#ifndef TEXRD_DEFINED\n#define TEXRD(s,uv) texture2D(s,uv)\n#define TEXRD_DEFINED\n#endif\n#if defined(BUMP) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC) || defined(DETAIL)\n#if defined(TANGENT) && defined(NORMAL) \nvarying mat3 vTBN;\n#endif\n#ifdef OBJECTSPACE … [truncated]
-     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
+     var tV = PV(43189);
+     const pV = "bonesVertex",
+       fV = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nmat4 influence;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,matricesIndices[0])*matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluence+=readMatrixFromRawSampler(boneSampler … [truncated]
+     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L44` → after: `L56-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L56-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/653.js#L56-L69) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/653.js#L44)

```diff
-   55573: (FF, jF, pF) => {
+   55789: (VV, XV, PV) => {
+     PV.d(XV, {
+       c: () => IV
+     });
+     var tV = PV(43189);
+     const pV = "clipPlaneVertex",
+       fV = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
+     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
+     const IV = {
+       name: pV,
+       shader: fV
+     }
+   },
+   55704: (VV, XV, PV) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L48-L51` → after: `L73-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/653.js#L73-L76) · [Before (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/653.js#L48-L51)

```diff
-     var HF = pF(42669);
-     const oF = "clipPlaneFragment",
-       vF = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
-     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
+     var tV = PV(43189);
+     const pV = "clipPlaneVertexDeclaration",
+       fV = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
+     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L57` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/653.js#L82) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/653.js#L57)

```diff
-   55560: (FF, jF, pF) => {
+   55627: (VV, XV, PV) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L59` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/653.js#L84) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/653.js#L59)

```diff
-       c: () => WF
+       e: () => IV
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L61-L64` → after: `L86-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/653.js#L86-L89) · [Before (L61-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/653.js#L61-L64)

```diff
-     var HF = pF(42669);
-     const oF = "clipPlaneFragmentDeclaration",
-       vF = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
-     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
+     var tV = PV(43189);
+     const pV = "decalVertexDeclaration",
+       fV = "#ifdef DECAL\nuniform vec4 vDecalInfos;uniform mat4 decalMatrix;\n#endif\n";
+     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L70` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/653.js#L95) · [Before (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/653.js#L70)

```diff
-   55293: (FF, jF, pF) => {
+   55797: (VV, XV, PV) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L74-L77` → after: `L99-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L99-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/653.js#L99-L102) · [Before (L74-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/653.js#L74-L77)

```diff
-     var HF = pF(42669);
-     const oF = "helperFunctions",
-       vF = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
-     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
+     var tV = PV(43189);
+     const pV = "fogVertex",
+       fV = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
+     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L83` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/653.js#L108) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/653.js#L83)

```diff
-   55471: (FF, jF, pF) => {
+   55706: (VV, XV, PV) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L87-L90` → after: `L112-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L112-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/653.js#L112-L115) · [Before (L87-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/653.js#L87-L90)

```diff
-     var HF = pF(42669);
-     const oF = "objectIdFunctions",
-       vF = "highp vec4 encodeObjectId(highp float objectId) {\n#ifdef PREPASS_OBJECT_ID_R8\nreturn vec4(objectId/255.0,0.0,0.0,1.0);\n#else\nhighp float id=floor(objectId);highp vec3 encodedId=vec3(\nfloor(mod(id,16777216.0)/65536.0),\nfloor(mod(id,65536.0)/256.0),\nmod(id,256.0) … [truncated]
-     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
+     var tV = PV(43189);
+     const pV = "fogVertexDeclaration",
+       fV = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
+     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L96` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/653.js#L121) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/653.js#L96)

```diff
-   66206: (FF, jF, pF) => {
+   55655: (VV, XV, PV) => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L100-L103` → after: `L125-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L125-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/653.js#L125-L128) · [Before (L100-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/653.js#L100-L103)

```diff
-     var HF = pF(42669);
-     const oF = "openpbrDielectricReflectance",
-       vF = "struct ReflectanceParams\n{float F0;float F90;vec3 coloredF0;vec3 coloredF90;};\n#define pbr_inline\nReflectanceParams dielectricReflectance(\nin float insideIOR,in float outsideIOR,in vec3 specularColor,in float specularWeight\n)\n{ReflectanceParams outParams;float d … [truncated]
-     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
+     var tV = PV(43189);
+     const pV = "helperFunctions",
+       fV = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L109` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/653.js#L134) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/653.js#L109)

```diff
-   66208: (FF, jF, pF) => {
+   55672: (VV, XV, PV) => {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L111` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/653.js#L136) · [Before (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/653.js#L111)

```diff
-       d: () => WF
+       b: () => IV
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L113-L116` → after: `L138-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L138-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/653.js#L138-L141) · [Before (L113-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/653.js#L113-L116)

```diff
-     var HF = pF(42669);
-     const oF = "openpbrGeometryInfo",
-       vF = "struct geometryInfoOutParams\n{float NdotV;float NdotVUnclamped;vec3 environmentBrdf;float horizonOcclusion;};struct geometryInfoAnisoOutParams\n{float NdotV;float NdotVUnclamped;vec3 environmentBrdf;float horizonOcclusion;float anisotropy;vec3 anisotropicTangent;vec3 … [truncated]
-     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
+     var tV = PV(43189);
+     const pV = "instancesDeclaration",
+       fV = "#ifdef INSTANCES\nattribute vec4 world0;attribute vec4 world1;attribute vec4 world2;attribute vec4 world3;\n#ifdef INSTANCESCOLOR\nattribute vec4 instanceColor;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform mat4 world;\n#endif\n#if defined(VELOC … [truncated]
+     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L122` → after: `L147-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L147-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/653.js#L147-L160) · [Before (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/653.js#L122)

```diff
-   66212: (FF, jF, pF) => {
+   55746: (VV, XV, PV) => {
+     PV.d(XV, {
+       e: () => IV
+     });
+     var tV = PV(43189);
+     const pV = "instancesVertex",
+       fV = "#ifdef INSTANCES\nmat4 finalWorld=mat4(world0,world1,world2,world3);\n#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)\nmat4 finalPreviousWorld=mat4(previousWorld0,previousWorld1,\npreviousWorld2,previo … [truncated]
+     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
+     const IV = {
+       name: pV,
+       shader: fV
+     }
+   },
+   55715: (VV, XV, PV) => {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L126-L129` → after: `L164-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L164-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/653.js#L164-L167) · [Before (L126-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/653.js#L126-L129)

```diff
-     var HF = pF(42669);
-     const oF = "openpbrIblFunctions",
-       vF = "#ifdef REFLECTION\nvec3 sampleIrradiance(\nin vec3 surfaceNormal\n#if defined(NORMAL) && defined(USESPHERICALINVERTEX)\n,in vec3 vEnvironmentIrradianceSH\n#endif\n#if (defined(USESPHERICALFROMREFLECTIONMAP) && (!defined(NORMAL) || !defined(USESPHERICALINVERTEX))) || ( … [truncated]
-     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
+     var tV = PV(43189);
+     const pV = "lightVxFragmentDeclaration",
+       fV = "#ifdef LIGHT{X}\nuniform vec4 vLightData{X};uniform vec4 vLightDiffuse{X};\n#ifdef SPECULARTERM\nuniform vec4 vLightSpecular{X};\n#else\nvec4 vLightSpecular{X}=vec4(0.);\n#endif\n#ifdef SHADOW{X}\n#ifdef SHADOWCSM{X}\nuniform mat4 lightMatrix{X}[SHADOWCSMNUM_CASCADES{ … [truncated]
+     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L135` → after: `L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/653.js#L173) · [Before (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/653.js#L135)

```diff
-   66229: (FF, jF, pF) => {
+   55719: (VV, XV, PV) => {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L139-L142` → after: `L177-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L177-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/653.js#L177-L180) · [Before (L139-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/653.js#L139-L142)

```diff
-     var HF = pF(42669);
-     const oF = "openpbrSubsurfaceLayerData",
-       vF = "float subsurface_weight=vSubsurfaceWeight;vec3 subsurface_color=vSubsurfaceColor.rgb;float subsurface_radius=vSubsurfaceRadius;vec3 subsurface_radius_scale=vSubsurfaceRadiusScale;float subsurface_scatter_anisotropy=clamp(vSubsurfaceScatterAnisotropy,-0.9999,0.9999);\n … [truncated]
-     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
+     var tV = PV(43189);
+     const pV = "lightVxUboDeclaration",
+       fV = "#ifdef LIGHT{X}\nuniform Light{X}\n{vec4 vLightData;vec4 vLightDiffuse;vec4 vLightSpecular;\n#ifdef SPOTLIGHT{X}\nvec4 vLightDirection;vec4 vLightFalloff;\n#elif defined(POINTLIGHT{X})\nvec4 vLightFalloff;\n#elif defined(HEMILIGHT{X})\nvec3 vLightGround;\n#elif define … [truncated]
+     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L148` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/653.js#L186) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/653.js#L148)

```diff
-   66221: (FF, jF, pF) => {
+   55734: (VV, XV, PV) => {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L152-L155` → after: `L190-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L190-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/653.js#L190-L193) · [Before (L152-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/653.js#L152-L155)

```diff
-     var HF = pF(42669);
-     const oF = "openpbrTransmissionLayerData",
-       vF = "float transmission_weight=vTransmissionWeight;vec3 transmission_color=vTransmissionColor.rgb;float transmission_depth=vTransmissionDepth;vec3 transmission_scatter=vTransmissionScatter.rgb;float transmission_scatter_anisotropy=clamp(vTransmissionScatterAnisotropy,-0.99 … [truncated]
-     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
+     var tV = PV(43189);
+     const pV = "logDepthDeclaration",
+       fV = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
+     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L161` → after: `L199-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L199-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/653.js#L199-L212) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/653.js#L161)

```diff
-   65978: (FF, jF, pF) => {
+   55812: (VV, XV, PV) => {
+     PV.d(XV, {
+       b: () => IV
+     });
+     var tV = PV(43189);
+     const pV = "logDepthVertex",
+       fV = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
+     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
+     const IV = {
+       name: pV,
+       shader: fV
+     }
+   },
+   55686: (VV, XV, PV) => {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L165-L168` → after: `L216-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L216-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/653.js#L216-L219) · [Before (L165-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/653.js#L165-L168)

```diff
-     var HF = pF(42669);
-     const oF = "pbrBRDFFunctions",
-       vF = "#define FRESNEL_MAXIMUM_ON_ROUGH 0.25\n#define BRDF_DIFFUSE_MODEL_EON 0\n#define BRDF_DIFFUSE_MODEL_BURLEY 1\n#define BRDF_DIFFUSE_MODEL_LAMBERT 2\n#define BRDF_DIFFUSE_MODEL_LEGACY 3\n#define DIELECTRIC_SPECULAR_MODEL_GLTF 0\n#define DIELECTRIC_SPECULAR_MODEL_OPENPBR … [truncated]
-     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
+     var tV = PV(43189);
+     const pV = "mainUVVaryingDeclaration",
+       fV = "#ifdef MAINUV{X}\nvarying vec2 vMainUV{X};\n#endif\n";
+     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L174` → after: `L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/653.js#L225) · [Before (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/653.js#L174)

```diff
-   65995: (FF, jF, pF) => {
+   55635: (VV, XV, PV) => {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L178-L181` → after: `L229-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L229-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/653.js#L229-L232) · [Before (L178-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/653.js#L178-L181)

```diff
-     var HF = pF(42669);
-     const oF = "pbrFragmentReflectionDeclaration",
-       vF = "#ifdef REFLECTION\n#ifdef REFLECTIONMAP_3D\n#define sampleReflection(s,c) textureCube(s,c)\nuniform samplerCube reflectionSampler;\n#ifdef LODBASEDMICROSFURACE\n#define sampleReflectionLod(s,c,l) textureCubeLodEXT(s,c,l)\n#else\nuniform samplerCube reflectionSamplerLo … [truncated]
-     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
+     var tV = PV(43189);
+     const pV = "meshUboDeclaration",
+       fV = "#ifdef WEBGL2\nuniform mat4 world;uniform float visibility;\n#else\nlayout(std140,column_major) uniform;uniform Mesh\n{mat4 world;float visibility;};\n#endif\n#define WORLD_UBO\n";
+     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L187` → after: `L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/653.js#L238) · [Before (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/653.js#L187)

```diff
-   66045: (FF, jF, pF) => {
+   55742: (VV, XV, PV) => {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L191-L194` → after: `L242-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L242-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/653.js#L242-L245) · [Before (L191-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/653.js#L191-L194)

```diff
-     var HF = pF(42669);
-     const oF = "pbrIBLFunctions",
-       vF = "#if defined(REFLECTION) || defined(SS_REFRACTION)\nfloat getLodFromAlphaG(float cubeMapDimensionPixels,float microsurfaceAverageSlope) {float microsurfaceAverageSlopeTexels=cubeMapDimensionPixels*microsurfaceAverageSlope;float lod=log2(microsurfaceAverageSlopeTexels); … [truncated]
-     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
+     var tV = PV(43189);
+     const pV = "morphTargetsVertex",
+       fV = "#ifdef MORPHTARGETS\n#ifdef MORPHTARGETS_TEXTURE\n#if {X}==0\nfor (int i=0; i<NUM_MORPH_INFLUENCERS; i++) {if (float(i)>=morphTargetCount) break;vertexID=float(gl_VertexID)*morphTargetTextureInfo.x;\n#ifdef MORPHTARGETS_POSITION\npositionUpdated+=(readVector3FromRawSa … [truncated]
+     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L200` → after: `L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/653.js#L251) · [Before (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/653.js#L200)

```diff
-   55525: (FF, jF, pF) => {
+   55731: (VV, XV, PV) => {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L204-L207` → after: `L255-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L255-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/653.js#L255-L258) · [Before (L204-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/653.js#L204-L207)

```diff
-     var HF = pF(42669);
-     const oF = "reflectionFunction",
-       vF = "vec3 computeFixedEquirectangularCoords(vec4 worldPos,vec3 worldNormal,vec3 direction)\n{float lon=atan(direction.z,direction.x);float lat=acos(direction.y);vec2 sphereCoords=vec2(lon,lat)*RECIPROCAL_PI2*2.0;float s=sphereCoords.x*0.5+0.5;float t=sphereCoords.y;return  … [truncated]
-     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
+     var tV = PV(43189);
+     const pV = "morphTargetsVertexDeclaration",
+       fV = "#ifdef MORPHTARGETS\n#ifndef MORPHTARGETS_TEXTURE\n#ifdef MORPHTARGETS_POSITION\nattribute vec3 position{X};\n#endif\n#ifdef MORPHTARGETS_NORMAL\nattribute vec3 normal{X};\n#endif\n#ifdef MORPHTARGETS_TANGENT\nattribute vec3 tangent{X};\n#endif\n#ifdef MORPHTARGETS_UV … [truncated]
+     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L213` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/653.js#L264) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/653.js#L213)

```diff
-   55518: (FF, jF, pF) => {
+   55738: (VV, XV, PV) => {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L217-L220` → after: `L268-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L268-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/653.js#L268-L271) · [Before (L217-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/653.js#L217-L220)

```diff
-     var HF = pF(42669);
-     const oF = "samplerFragmentDeclaration",
-       vF = "#ifdef _DEFINENAME_\n#if _DEFINENAME_DIRECTUV==1\n#define v_VARYINGNAME_UV vMainUV1\n#elif _DEFINENAME_DIRECTUV==2\n#define v_VARYINGNAME_UV vMainUV2\n#elif _DEFINENAME_DIRECTUV==3\n#define v_VARYINGNAME_UV vMainUV3\n#elif _DEFINENAME_DIRECTUV==4\n#define v_VARYINGNAM … [truncated]
-     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
+     var tV = PV(43189);
+     const pV = "morphTargetsVertexGlobal",
+       fV = "#ifdef MORPHTARGETS\n#ifdef MORPHTARGETS_TEXTURE\nfloat vertexID;\n#endif\n#endif\n";
+     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L226` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/653.js#L277) · [Before (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/653.js#L226)

```diff
-   66204: (FF, jF, pF) => {
+   55728: (VV, XV, PV) => {
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L228` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/653.js#L279) · [Before (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/653.js#L228)

```diff
-       e: () => WF
+       d: () => IV
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L230-L233` → after: `L281-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L281-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/653.js#L281-L284) · [Before (L230-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/653.js#L230-L233)

```diff
-     var HF = pF(42669);
-     const oF = "sceneFragmentDeclaration",
-       vF = "uniform mat4 viewProjection;\n#ifdef MULTIVIEW\nuniform mat4 viewProjectionR;\n#endif\nuniform mat4 view;uniform mat4 projection;uniform vec4 vEyePosition;uniform mat4 inverseProjection;\n";
-     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
+     var tV = PV(43189);
+     const pV = "morphTargetsVertexGlobalDeclaration",
+       fV = "#ifdef MORPHTARGETS\nuniform float morphTargetInfluences[NUM_MORPH_INFLUENCERS];\n#ifdef MORPHTARGETS_TEXTURE \nuniform float morphTargetTextureIndices[NUM_MORPH_INFLUENCERS];uniform vec3 morphTargetTextureInfo;uniform highp sampler2DArray morphTargets;vec3 readVector … [truncated]
+     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L239` → after: `L290-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L290-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/653.js#L290-L342) · [Before (L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/653.js#L239)

```diff
-   55276: (FF, jF, pF) => {
+   55765: (VV, XV, PV) => {
+     PV.d(XV, {
+       d: () => IV
+     });
+     var tV = PV(43189);
+     const pV = "prePassVertex",
+       fV = "#ifdef PREPASS_DEPTH\nvViewPos=(view*worldPos).rgb;\n#endif\n#ifdef PREPASS_NORMALIZED_VIEW_DEPTH\nvNormViewDepth=((view*worldPos).z-cameraInfo.x)/(cameraInfo.y-cameraInfo.x);\n#endif\n#ifdef PREPASS_LOCAL_POSITION\nvPosition=positionUpdated.xyz;\n#endif\n#if (defined … [truncated]
+     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
+     const IV = {
+       name: pV,
+       shader: fV
+     }
+   },
+   55681: (VV, XV, PV) => {
+     PV.d(XV, {
+       c: () => IV
+ ... (37 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L243` → after: `L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/653.js#L346) · [Before (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/653.js#L243)

```diff
-     var HF = pF(42669);
+     var tV = PV(43189);
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L246` → after: `L349-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L349-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/653.js#L349-L375) · [Before (L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/653.js#L246)

```diff
-     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
+     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
+     const IV = {
+       name: pV,
+       shader: fV
+     }
+   },
+   55803: (VV, XV, PV) => {
+     PV.d(XV, {
+       c: () => IV
+     });
+     var tV = PV(43189);
+     const pV = "shadowsVertex",
+       fV = "#ifdef SHADOWS\n#if defined(SHADOWCSM{X})\nvPositionFromCamera{X}=view*worldPos;for (int i=0; i<SHADOWCSMNUM_CASCADES{X}; i++) {vPositionFromLight{X}[i]=lightMatrix{X}[i]*worldPos;\n#ifdef USE_REVERSE_DEPTHBUFFER\nvDepthMetric{X}[i]=(-vPositionFromLight{X}[i].z+light{ … [truncated]
+     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
+     const IV = {
+       name: pV,
+ ... (11 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L252-L254` → after: `L381-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L381-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/653.js#L381-L383) · [Before (L252-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/653.js#L252-L254)

```diff
-   66288: (FF, jF, pF) => {
-     pF.r(jF), pF.d(jF, {
-       geometryPixelShader: () => MF
+   55768: (VV, XV, PV) => {
+     PV.d(XV, {
+       c: () => IV
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L256-L261` → after: `L385-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L385-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/653.js#L385-L388) · [Before (L256-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/653.js#L256-L261)

```diff
-     var HF = pF(42669),
-       oF = pF(55471),
-       vF = pF(55560);
-     const WF = "mrtFragmentDeclaration",
-       tF = "#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)\n#ifdef MESH_BLEND_TAG\n#if {X}>0\n#if MESH_BLEND_TAG_INDEX==0\nlayout(location=0) out highp uvec4 meshBlendTagOutput;\n#else\nlayout(location=0) out highp vec4 glFragData0;\n#endif\n#endif\n#if {X}>1\n#if MESH … [truncated]
-     HF.c.IncludesShadersStore[WF] || (HF.c.IncludesShadersStore[WF] = tF);
+     var tV = PV(43189);
+     const pV = "uvVariableDeclaration",
+       fV = "#if !defined(UV{X}) && defined(MAINUV{X})\nvec2 uv{X}=vec2(0.,0.);\n#endif\n#ifdef MAINUV{X}\nvMainUV{X}=uv{X};\n#endif\n";
+     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L265-L287` → after: `L392-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L392-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/653.js#L392-L401) · [Before (L265-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/653.js#L265-L287)

```diff
-     };
-     var zF = pF(55546),
-       CF = pF(55518),
-       qF = pF(55551),
-       gF = pF(55293),
-       iF = pF(65995),
-       lF = pF(66204),
-       sF = pF(55276),
-       ZF = pF(65978),
-       yF = pF(66206),
-       JF = pF(66045),
-       RF = pF(55525),
-       DF = pF(66208),
-       hF = pF(66212),
-       bF = pF(55573),
-       OF = pF(55580),
- ... (7 more removed lines; see GitHub link above)
+     }
+   },
+   55805: (VV, XV, PV) => {
+     PV.d(XV, {
+       d: () => IV
+     });
+     var tV = PV(43189);
+     const pV = "vertexColorMixing",
+       fV = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvColor=vec4(1.0);\n#ifdef VERTEXCOLOR\n#ifdef VERTEXALPHA\nvColor*=colorUpdated;\n#else\nvColor.rgb*=colorUpdated.rgb;\n#endif\n#endif\n#ifdef INSTANCESCOLOR\nvColor*=instanceColor;\n#endif\n#e … [truncated]
+     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/654.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/654.js` (38 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaff)

#### 1. `bundles/preprod.bloxd.io/chunks/js/654.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaffR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaff) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/654.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/654.js#L4)

```diff
-   55405: (FF, jF, pF) => {
+   55819: (VV, XV, PV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/654.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaffR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaff) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/654.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/654.js#L6)

```diff
-       e: () => WF
+       d: () => IV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/654.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaffR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaff) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/654.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/654.js#L8-L11)

```diff
-     var HF = pF(42669);
-     const oF = "bakedVertexAnimation",
-       vF = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
-     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
+     var tV = PV(43189);
+     const pV = "decalFragmentDeclaration",
+       fV = "#ifdef DECAL\nuniform vec4 vDecalInfos;\n#endif\n";
+     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/654.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaffR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaff) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/654.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/654.js#L17)

```diff
-   55309: (FF, jF, pF) => {
+   55913: (VV, XV, PV) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/654.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaffR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaff) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/654.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/654.js#L19)

```diff
-       e: () => WF
+       c: () => IV
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/654.js` (Changed code · before: `L21-L24` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaffR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaff) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/654.js#L21-L24) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/654.js#L21-L24)

```diff
-     var HF = pF(42669);
-     const oF = "bakedVertexAnimationDeclaration",
-       vF = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
-     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
+     var tV = PV(43189);
+     const pV = "depthPrePass",
+       fV = "#ifdef DEPTHPREPASS\ngl_FragColor=vec4(0.,0.,0.,1.0);return;\n#endif\n";
+     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/654.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaffR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaff) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/654.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/654.js#L30)

```diff
-   55301: (FF, jF, pF) => {
+   55840: (VV, XV, PV) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/654.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaffR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaff) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/654.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/654.js#L32)

```diff
-       b: () => WF
+       c: () => IV
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/654.js` (Changed code · before: `L34-L37` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaffR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaff) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/654.js#L34-L37) · [Before (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/654.js#L34-L37)

```diff
-     var HF = pF(42669);
-     const oF = "bonesDeclaration",
-       vF = "#if NUM_BONE_INFLUENCERS>0\nattribute vec4 matricesIndices;attribute vec4 matricesWeights;\n#if NUM_BONE_INFLUENCERS>4\nattribute vec4 matricesIndicesExtra;attribute vec4 matricesWeightsExtra;\n#endif\n#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#ifdef BONETEXTURE\nunifor … [truncated]
-     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
+     var tV = PV(43189);
+     const pV = "lightFragmentDeclaration",
+       fV = "#ifdef LIGHT{X}\nuniform vec4 vLightData{X};uniform vec4 vLightDiffuse{X};\n#ifdef SPECULARTERM\nuniform vec4 vLightSpecular{X};\n#else\nvec4 vLightSpecular{X}=vec4(0.);\n#endif\n#ifdef SHADOW{X}\n#ifdef SHADOWCSM{X}\nuniform mat4 lightMatrix{X}[SHADOWCSMNUM_CASCADES{ … [truncated]
+     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/654.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaffR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaff) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/654.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/654.js#L43)

```diff
-   55397: (FF, jF, pF) => {
+   55842: (VV, XV, PV) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/654.js` (Changed code · before: `L47-L50` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaffR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaff) · [After (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/654.js#L47-L50) · [Before (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/654.js#L47-L50)

```diff
-     var HF = pF(42669);
-     const oF = "bonesVertex",
-       vF = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nmat4 influence;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,matricesIndices[0])*matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluence+=readMatrixFromRawSampler(boneSampler … [truncated]
-     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
+     var tV = PV(43189);
+     const pV = "lightUboDeclaration",
+       fV = "#ifdef LIGHT{X}\nuniform Light{X}\n{vec4 vLightData;vec4 vLightDiffuse;vec4 vLightSpecular;\n#ifdef SPOTLIGHT{X}\nvec4 vLightDirection;vec4 vLightFalloff;\n#elif defined(POINTLIGHT{X})\nvec4 vLightFalloff;\n#elif defined(HEMILIGHT{X})\nvec3 vLightGround;\n#elif define … [truncated]
+     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/654.js` (Changed code · before: `L56` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaffR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaff) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/654.js#L56) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/654.js#L56)

```diff
-   55428: (FF, jF, pF) => {
+   55846: (VV, XV, PV) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/654.js` (Changed code · before: `L60-L63` → after: `L60-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaffR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaff) · [After (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/654.js#L60-L63) · [Before (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/654.js#L60-L63)

```diff
-     var HF = pF(42669);
-     const oF = "bumpVertex",
-       vF = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL)\nvec3 tbnNormal=normalize(normalUpdated);vec3 tbnTangent=normalize(tangentUpdated.xyz);vec3 tbnBitangent=cross(tbnNormal,tbnTangent)*tang … [truncated]
-     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
+     var tV = PV(43189);
+     const pV = "ltcHelperFunctions",
+       fV = "vec2 LTCUv( const in vec3 N,const in vec3 V,const in float roughness ) {const float LUTSIZE=64.0;const float LUTSCALE=( LUTSIZE-1.0 )/LUTSIZE;const float LUTBIAS=0.5/LUTSIZE;float dotNV=saturate( dot( N,V ) );vec2 uv=vec2( roughness,sqrt( 1.0-dotNV ) );uv=uv*LUTSCALE+ … [truncated]
+     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/654.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaffR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaff) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/654.js#L69) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/654.js#L69)

```diff
-   55434: (FF, jF, pF) => {
+   55686: (VV, XV, PV) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/654.js` (Changed code · before: `L71` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaffR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaff) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/654.js#L71) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/654.js#L71)

```diff
-       c: () => WF
+       e: () => IV
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/654.js` (Changed code · before: `L73-L76` → after: `L73-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaffR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaff) · [After (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/654.js#L73-L76) · [Before (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/654.js#L73-L76)

```diff
-     var HF = pF(42669);
-     const oF = "clipPlaneVertex",
-       vF = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
-     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
+     var tV = PV(43189);
+     const pV = "mainUVVaryingDeclaration",
+       fV = "#ifdef MAINUV{X}\nvarying vec2 vMainUV{X};\n#endif\n";
+     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/654.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaffR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaff) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/654.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/654.js#L82)

```diff
-   55337: (FF, jF, pF) => {
+   55635: (VV, XV, PV) => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/654.js` (Changed code · before: `L84` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaffR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaff) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/654.js#L84) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/654.js#L84)

```diff
-       d: () => WF
+       b: () => IV
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/654.js` (Changed code · before: `L86-L89` → after: `L86-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaffR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaff) · [After (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/654.js#L86-L89) · [Before (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/654.js#L86-L89)

```diff
-     var HF = pF(42669);
-     const oF = "clipPlaneVertexDeclaration",
-       vF = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
-     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
+     var tV = PV(43189);
+     const pV = "meshUboDeclaration",
+       fV = "#ifdef WEBGL2\nuniform mat4 world;uniform float visibility;\n#else\nlayout(std140,column_major) uniform;uniform Mesh\n{mat4 world;float visibility;};\n#endif\n#define WORLD_UBO\n";
+     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/654.js` (Changed code · before: `L95` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaffR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaff) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/654.js#L95) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/654.js#L95)

```diff
-   65983: (FF, jF, pF) => {
+   55836: (VV, XV, PV) => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/654.js` (Changed code · before: `L97` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaffR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaff) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/654.js#L97) · [Before (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/654.js#L97)

```diff
-       c: () => WF
+       b: () => IV
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/654.js` (Changed code · before: `L99-L102` → after: `L99-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaffR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaff) · [After (L99-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/654.js#L99-L102) · [Before (L99-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/654.js#L99-L102)

```diff
-     var HF = pF(42669);
-     const oF = "harmonicsFunctions",
-       vF = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nvec3 computeEnvironmentIrradiance(vec3 normal) {return vSphericalL00\n+ vSphericalL1_1*(normal.y)\n+ vSphericalL10*(normal.z)\n+ vSphericalL11*(normal.x)\n+ vSphericalL2_2*(normal.y*normal.x)\n+ vSpheri … [truncated]
-     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
+     var tV = PV(43189);
+     const pV = "oitDeclaration",
+       fV = "#ifdef ORDER_INDEPENDENT_TRANSPARENCY\n#extension GL_EXT_draw_buffers : require\nlayout(location=0) out vec2 depth; \nlayout(location=1) out vec4 frontColor;layout(location=2) out vec4 backColor;\n#define MAX_DEPTH 99999.0\nhighp vec4 gl_FragColor;uniform sampler2D oi … [truncated]
+     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/654.js` (Changed code · before: `L108` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaffR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaff) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/654.js#L108) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/654.js#L108)

```diff
-   55312: (FF, jF, pF) => {
+   55937: (VV, XV, PV) => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/654.js` (Changed code · before: `L112-L115` → after: `L112-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaffR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaff) · [After (L112-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/654.js#L112-L115) · [Before (L112-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/654.js#L112-L115)

```diff
-     var HF = pF(42669);
-     const oF = "instancesDeclaration",
-       vF = "#ifdef INSTANCES\nattribute vec4 world0;attribute vec4 world1;attribute vec4 world2;attribute vec4 world3;\n#ifdef INSTANCESCOLOR\nattribute vec4 instanceColor;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform mat4 world;\n#endif\n#if defined(VELOC … [truncated]
-     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
+     var tV = PV(43189);
+     const pV = "oitFragment",
+       fV = "#ifdef ORDER_INDEPENDENT_TRANSPARENCY\nfloat fragDepth=gl_FragCoord.z; \n#ifdef ORDER_INDEPENDENT_TRANSPARENCY_16BITS\nuint halfFloat=packHalf2x16(vec2(fragDepth));vec2 full=unpackHalf2x16(halfFloat);fragDepth=full.x;\n#endif\nivec2 fragCoord=ivec2(gl_FragCoord.xy);ve … [truncated]
+     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/654.js` (Changed code · before: `L121-L134` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaffR121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaff) · [After (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/654.js#L121) · [Before (L121-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/654.js#L121-L134)

```diff
-   55389: (FF, jF, pF) => {
-     pF.d(jF, {
-       d: () => WF
-     });
-     var HF = pF(42669);
-     const oF = "instancesVertex",
-       vF = "#ifdef INSTANCES\nmat4 finalWorld=mat4(world0,world1,world2,world3);\n#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)\nmat4 finalPreviousWorld=mat4(previousWorld0,previousWorld1,\npreviousWorld2,previo … [truncated]
-     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
-     const WF = {
-       name: oF,
-       shader: vF
-     }
-   },
-   55385: (FF, jF, pF) => {
+   55864: (VV, XV, PV) => {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/654.js` (Changed code · before: `L138-L141` → after: `L125-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaffR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaff) · [After (L125-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/654.js#L125-L128) · [Before (L138-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/654.js#L138-L141)

```diff
-     var HF = pF(42669);
-     const oF = "morphTargetsVertex",
-       vF = "#ifdef MORPHTARGETS\n#ifdef MORPHTARGETS_TEXTURE\n#if {X}==0\nfor (int i=0; i<NUM_MORPH_INFLUENCERS; i++) {if (float(i)>=morphTargetCount) break;vertexID=float(gl_VertexID)*morphTargetTextureInfo.x;\n#ifdef MORPHTARGETS_POSITION\npositionUpdated+=(readVector3FromRawSa … [truncated]
-     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
+     var tV = PV(43189);
+     const pV = "reflectionFunction",
+       fV = "vec3 computeFixedEquirectangularCoords(vec4 worldPos,vec3 worldNormal,vec3 direction)\n{float lon=atan(direction.z,direction.x);float lat=acos(direction.y);vec2 sphereCoords=vec2(lon,lat)*RECIPROCAL_PI2*2.0;float s=sphereCoords.x*0.5+0.5;float t=sphereCoords.y;return  … [truncated]
+     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/654.js` (Changed code · before: `L147` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaffR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaff) · [After (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/654.js#L134) · [Before (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/654.js#L147)

```diff
-   55365: (FF, jF, pF) => {
+   55857: (VV, XV, PV) => {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/654.js` (Changed code · before: `L149` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaffR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaff) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/654.js#L136) · [Before (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/654.js#L149)

```diff
-       b: () => WF
+       d: () => IV
```
