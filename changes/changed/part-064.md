# Changed — Bundle Modifications Report (Part 064 / 134)

- **Updated at**: `2026-12-02T03:48 JST`
- **Part**: `64 / 134` (**400** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 063](part-063.md) · [Part 065 →](part-065.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/630.js` (1zrnn8.1a81ae0c → 31brog.767ccb17 · continued)

- **File**: `bundles/bloxd.io/chunks/js/630.js` (100 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9)

#### 100. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L7366-L7371` → after: `L3660-L4318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R3660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L3660-L4318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L3660-L4318) · [Before (L7366-L7371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L7366-L7371)

```diff
- 	function require(id: string): any
- }
- 
- export {}
- `
-   }
+ 	gripStrength: number
+ 	/** Whether it also grips while floating in water, so a boat can corner like a kart. */
+ 	gripInFluid: boolean
+ }>
+ type FluidSkipOpts = Readonly<{
+ 	/** How fast it must be going, in blocks per second, to start skipping. */
+ 	minSpeed: number
+ 	/** How much of its speed above \`minSpeed\` becomes upward launch speed. Bigger = higher skips. */
+ 	launchSpeedFraction: number
+ 	/** How snappily it leaves the water. Bigger = a sharp pop; smaller = a slow heave. */
+ 	launchApproachRate: number
+ }>
+ type AirborneModeOpts = Readonly<{
+ 	/** Which movement type to switch to: \`GLIDING\` for gliders, \`FLOATING\` for balloons. */
+ 	activeMovementType: MovementType
+ 	/** How long the flying lasts, in milliseconds, before it drops the rider. \`null\` = no limit. */
+ ... (643 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/631.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/631.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ffce4f6e9a716e3170024a253170c1ed0177affc0f03dcde40b3bd48c57aeaa7)

#### 1. `bundles/bloxd.io/chunks/js/631.js` (Changed code · before: `L4-L13` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ffce4f6e9a716e3170024a253170c1ed0177affc0f03dcde40b3bd48c57aeaa7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ffce4f6e9a716e3170024a253170c1ed0177affc0f03dcde40b3bd48c57aeaa7) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/631.js#L4) · [Before (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/631.js#L4-L13)

```diff
-   55061: (ee, Me, Pe) => {
-     function Be() {
-       return Be = Object.assign ? Object.assign.bind() : function(ee) {
-         for (var Me = 1; Me < arguments.length; Me++) {
-           var Pe = arguments[Me];
-           for (var Be in Pe)({}).hasOwnProperty.call(Pe, Be) && (ee[Be] = Pe[Be])
-         }
-         return ee
-       }, Be.apply(null, arguments)
-     }
+   54685: (rr, Lr, tr) => {
```

#### 2. `bundles/bloxd.io/chunks/js/631.js` (Changed code · before: `L15-L16` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ffce4f6e9a716e3170024a253170c1ed0177affc0f03dcde40b3bd48c57aeaa7R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ffce4f6e9a716e3170024a253170c1ed0177affc0f03dcde40b3bd48c57aeaa7) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/631.js#L6) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/631.js#L15-L16)

```diff
-       b: () => ke,
-       f: () => Qe
+       e: () => pr
```

#### 3. `bundles/bloxd.io/chunks/js/631.js` (Changed code · before: `L18-L230` → after: `L8-L7370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ffce4f6e9a716e3170024a253170c1ed0177affc0f03dcde40b3bd48c57aeaa7R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ffce4f6e9a716e3170024a253170c1ed0177affc0f03dcde40b3bd48c57aeaa7) · [After (L8-L7370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/631.js#L8-L7370) · [Before (L18-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/631.js#L18-L230)

```diff
-     var fe = !1;
-     try {
-       fe = "undefined" !== typeof localStorage
-     } catch (de) {}
-     var Ee = "undefined" !== typeof process,
-       Ne = fe && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || Ee && {
-         NODE_ENV: "production",
-         PUBLIC_URL: "",
-         WDS_SOCKET_HOST: void 0,
-         WDS_SOCKET_PATH: void 0,
-         WDS_SOCKET_PORT: void 0,
-         FAST_REFRESH: !0,
-         REACT_APP_DEV_URLS: "false"
-       }.DEBUG ? console.log : function(ee) {
-         return ""
-       };
- ... (197 more removed lines; see GitHub link above)
+     const pr = String.raw`interface Map<K, V> {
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
+ ... (7347 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/632.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/632.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a2b9aad4a3cd7429c342970921be0dbec6ad80d04a87e808789fa385c96a258e)

#### 1. `bundles/bloxd.io/chunks/js/632.js` (Changed code · before: `L4-L122489` → after: `L4-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a2b9aad4a3cd7429c342970921be0dbec6ad80d04a87e808789fa385c96a258eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a2b9aad4a3cd7429c342970921be0dbec6ad80d04a87e808789fa385c96a258e) · [After (L4-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/632.js#L4-L32) · [Before (L4-L122489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/632.js#L4-L122489)

```diff
-   55076: (ee, Me, Pe) => {
-     var Be = "/index.js",
-       fe = {};
-     (ee => {
-       var Me = Object.defineProperty,
-         fe = (Object.getOwnPropertyDescriptor, Object.getOwnPropertyNames, Object.prototype.hasOwnProperty, (ee, Pe) => {
-           for (var Be in Pe) Me(ee, Be, {
-             get: Pe[Be],
-             enumerable: !0
-           })
-         }),
-         Ee = {};
-       fe(Ee, {
-         ANONYMOUS: () => c8,
-         AccessFlags: () => FE,
-         AssertionLevel: () => ZP,
- ... (122470 more removed lines; see GitHub link above)
+   54692: (rr, Lr, tr) => {
+     function pr() {
+       return pr = Object.assign ? Object.assign.bind() : function(rr) {
+         for (var Lr = 1; Lr < arguments.length; Lr++) {
+           var tr = arguments[Lr];
+           for (var pr in tr)({}).hasOwnProperty.call(tr, pr) && (rr[pr] = tr[pr])
+         }
+         return rr
+       }, pr.apply(null, arguments)
+     }
+     tr.d(Lr, {
+       d: () => yr,
+       h: () => br
+     });
+     var sr = !1;
+     try {
+ ... (13 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/632.js` (Changed code · before: `L122492-L123061` → after: `L35-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a2b9aad4a3cd7429c342970921be0dbec6ad80d04a87e808789fa385c96a258eR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a2b9aad4a3cd7429c342970921be0dbec6ad80d04a87e808789fa385c96a258e) · [After (L35-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/632.js#L35-L48) · [Before (L122492-L123061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/632.js#L122492-L123061)

```diff
-       function yIe(ee, Me) {
-         return {
-           seq: 0,
-           type: "event",
-           event: ee,
-           body: Me
-         }
-       }
- 
-       function LIe(ee) {
-         return MP((ee => {
-           let {
-             textSpan: Me
-           } = ee;
-           return Me.start + 100003 * Me.length
-         }), p_(ee))
- ... (554 more removed lines; see GitHub link above)
+     function br(rr, Lr, tr, sr, Kr) {
+       void 0 === sr && (sr = {});
+       var Cr = pr({}, Rr(tr), sr),
+         br = function(rr, Lr, tr, sr, Kr) {
+           var Cr = [].concat(Lr),
+             br = qr(rr, tr, sr),
+             kr = br.compilerHost,
+             Sr = br.updateFile,
+             Rr = br.deleteFile,
+             Nr = new Map,
+             yr = 0,
+             Br = pr({}, kr, {
+               getProjectVersion: function() {
+                 return yr.toString()
```

#### 3. `bundles/bloxd.io/chunks/js/632.js` (Changed code · before: `L123063-L123371` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a2b9aad4a3cd7429c342970921be0dbec6ad80d04a87e808789fa385c96a258eR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a2b9aad4a3cd7429c342970921be0dbec6ad80d04a87e808789fa385c96a258e) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/632.js#L50-L51) · [Before (L123063-L123371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/632.js#L123063-L123371)

```diff
-               ge = () => {
-                 if (this.changeSeq !== fe) return;
-                 let Pe, Ee = Me[Ne];
-                 if (fP(Ee) ? Ee = this.toPendingErrorCheck(Ee) : "OO" in Ee && (Pe = Ee.OO, Ee = this.toPendingErrorCheck(Ee.file)), !Ee) return Qe();
-                 const {
-                   fileName: ge,
-                   project: Ue
-                 } = Ee;
-                 return KIe(Ue), Ue.containsFile(ge, Be) && (this.syntacticCheck(ge, Ue), this.changeSeq === fe) ? 0 !== Ue.projectService.serverMode ? Qe() : Pe ? ee.immediate("regionSemanticCheck", (() => {
-                   const Me = this.projectService.getScriptInfoForNormalizedPath(ge);
-                   Me && this.regionSemanticCheck(ge, Ue, Pe.map((ee => this.getRange({
-                     file: ge,
-                     ...ee
-                   }, Me)))), this.changeSeq === fe && ee.immediate("semanticCheck", (() => Fe(ge, Ue)))
-                 })) : void ee.immediate("semanticCheck", (() => Fe(ge, Ue))) : void 0
-               };
- ... (293 more removed lines; see GitHub link above)
+               getCompilationSettings: function() {
+                 return tr
```

#### 4. `bundles/bloxd.io/chunks/js/632.js` (Changed code · before: `L123373-L123775` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a2b9aad4a3cd7429c342970921be0dbec6ad80d04a87e808789fa385c96a258eR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a2b9aad4a3cd7429c342970921be0dbec6ad80d04a87e808789fa385c96a258e) · [After (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/632.js#L53-L54) · [Before (L123373-L123775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/632.js#L123373-L123775)

```diff
-               end: {
-                 line: Ee.line + 1,
-                 offset: Ee.character + 1
-               }
-             }
-           }
-           toFileSpanWithContext(ee, Me, Pe, Be) {
-             const fe = this.toFileSpan(ee, Me, Be),
-               Ee = Pe && this.toFileSpan(ee, Pe, Be);
-             return Ee ? {
-               ...fe,
-               contextStart: Ee.start,
-               contextEnd: Ee.end
-             } : fe
-           }
-           getTypeDefinition(ee) {
- ... (387 more removed lines; see GitHub link above)
+               getCustomTransformers: function() {
+                 return Kr
```

#### 5. `bundles/bloxd.io/chunks/js/632.js` (Changed code · before: `L123777-L124121` → after: `L56-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a2b9aad4a3cd7429c342970921be0dbec6ad80d04a87e808789fa385c96a258eR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a2b9aad4a3cd7429c342970921be0dbec6ad80d04a87e808789fa385c96a258e) · [After (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/632.js#L56-L57) · [Before (L123777-L124121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/632.js#L123777-L124121)

```diff
-               Ne = YIe(Pe, this.getDefaultProject(ee), Ee, Ee, TIe, (ee => (this.logger.info(`Finding references to file ${Be} in project ${ee.getProjectName()}`), ee.getLanguageService().getFileReferences(Be))));
-             let Qe;
-             if (PP(Ne)) Qe = Ne;
-             else {
-               Qe = [];
-               const ee = LIe(this.host.useCaseSensitiveFileNames);
-               Ne.forEach((Me => {
-                 for (const Pe of Me) ee.has(Pe) || (Qe.push(Pe), ee.add(Pe))
-               }))
-             }
-             if (!Me) return Qe;
-             return {
-               refs: Qe.map((ee => EDe(this.projectService, ee, fe))),
-               symbolName: `"${ee.file}"`
-             }
-           }
- ... (329 more removed lines; see GitHub link above)
+               getScriptFileNames: function() {
+                 return Cr.slice()
```

#### 6. `bundles/bloxd.io/chunks/js/632.js` (Changed code · before: `L124123-L124872` → after: `L59-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a2b9aad4a3cd7429c342970921be0dbec6ad80d04a87e808789fa385c96a258eR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a2b9aad4a3cd7429c342970921be0dbec6ad80d04a87e808789fa385c96a258e) · [After (L59-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/632.js#L59-L114) · [Before (L124123-L124872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/632.js#L124123-L124872)

```diff
-               yN: ee.insertString
-             })))
-           }
-           reload(ee) {
-             const Me = DSe(ee.file),
-               Pe = void 0 === ee.tmpfile ? void 0 : DSe(ee.tmpfile),
-               Be = this.projectService.getScriptInfoForNormalizedPath(Me);
-             Be && (this.changeSeq++, Be.reloadFromFile(Pe))
-           }
-           saveToTmp(ee, Me) {
-             const Pe = this.projectService.getScriptInfo(ee);
-             Pe && Pe.saveTo(Me)
-           }
-           closeClientFile(ee) {
-             if (!ee) return;
-             const Me = BQ(ee);
- ... (734 more removed lines; see GitHub link above)
+               getScriptSnapshot: function(Lr) {
+                 var tr = rr.readFile(Lr);
+                 if (tr && "string" === typeof tr) return sr.ScriptSnapshot.fromString(tr)
+               },
+               getScriptVersion: function(rr) {
+                 return Nr.get(rr) || "0"
+               },
+               writeFile: rr.writeFile
+             }),
+             ar = {
+               languageServiceHost: Br,
+               updateFile: function(rr) {
+                 yr++, Nr.set(rr.fileName, yr.toString()), Cr.includes(rr.fileName) || Cr.push(rr.fileName), Sr(rr)
+               },
+               deleteFile: function(rr) {
+                 yr++, Nr.set(rr.fileName, yr.toString());
+ ... (40 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/632.js` (Changed code · before: `L124876-L124899` → after: `L119-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a2b9aad4a3cd7429c342970921be0dbec6ad80d04a87e808789fa385c96a258eR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a2b9aad4a3cd7429c342970921be0dbec6ad80d04a87e808789fa385c96a258e) · [After (L119-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/632.js#L119-L121) · [Before (L124876-L124899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/632.js#L124876-L124899)

```diff
-       function EDe(ee, Me, Pe) {
-         let {
-           fileName: Be,
-           textSpan: fe,
-           contextSpan: Ee,
-           isWriteAccess: Ne,
-           isDefinition: Qe
-         } = Me, {
-           disableLineTextInReferences: Fe
-         } = Pe;
-         const ge = RB.checkDefined(ee.getScriptInfo(Be)),
-           Ue = PDe(fe, Ee, ge),
-           Ke = Fe ? void 0 : function(ee, Me) {
-             const Pe = ee.lineToTextSpan(Me.start.line - 1);
-             return ee.getSnapshot().getText(Pe.start, jF(Pe)).replace(/\r|\n/g, "")
-           }(ge, Ue);
- ... (8 more removed lines; see GitHub link above)
+     function kr(rr) {
+       throw new Error("Method '" + rr + "' is not implemented.")
+     }
```

#### 8. `bundles/bloxd.io/chunks/js/632.js` (Changed code · before: `L124901-L124949` → after: `L123-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a2b9aad4a3cd7429c342970921be0dbec6ad80d04a87e808789fa385c96a258eR123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a2b9aad4a3cd7429c342970921be0dbec6ad80d04a87e808789fa385c96a258e) · [After (L123-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/632.js#L123-L148) · [Before (L124901-L124949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/632.js#L124901-L124949)

```diff
-       function NDe(ee) {
-         return void 0 === ee || ee && "object" === typeof ee && "string" === typeof ee.exportName && (void 0 === ee.fileName || "string" === typeof ee.fileName) && (void 0 === ee.ambientModuleName || "string" === typeof ee.ambientModuleName && (void 0 === ee.isPackageJsonImport | … [truncated]
-       }
-       var QDe = (ee => (ee[ee.PreStart = 0] = "PreStart", ee[ee.Start = 1] = "Start", ee[ee.Entire = 2] = "Entire", ee[ee.Mid = 3] = "Mid", ee[ee.End = 4] = "End", ee[ee.PostEnd = 5] = "PostEnd", ee))(QDe || {}),
-         FDe = class {
-           constructor() {
-             this.goSubtree = !0, this.lineIndex = new iDe, this.endBranch = [], this.state = 2, this.initialText = "", this.trailingText = "", this.lineIndex.root = new dDe, this.startPath = [this.lineIndex.root], this.stack = [this.lineIndex.root]
-           }
-           get done() {
-             return !1
-           }
-           insertLines(ee, Me) {
-             Me && (this.trailingText = ""), ee = ee ? this.initialText + ee + this.trailingText : this.initialText + this.trailingText;
-             const Pe = iDe.linesFromText(ee).lines;
-             let Be, fe;
-             Pe.length > 1 && "" === Pe[Pe.length - 1] && Pe.pop();
- ... (33 more removed lines; see GitHub link above)
+     function Sr(rr, Lr) {
+       return function() {
+         for (var tr = arguments.length, pr = new Array(tr), sr = 0; sr < tr; sr++) pr[sr] = arguments[sr];
+         var Kr = Lr.apply(void 0, pr),
+           br = "string" === typeof Kr ? Kr.slice(0, 80) + "..." : Kr;
+         return Cr.apply(void 0, ["> " + rr].concat(pr)), Cr("< " + br), Kr
+       }
+     }
+     var Rr = function(rr) {
+         return pr({}, rr.getDefaultCompilerOptions(), {
+           jsx: rr.JsxEmit.React,
+           strict: !0,
+           esModuleInterop: !0,
+           module: rr.ModuleKind.ESNext,
+           suppressOutputPathCheck: !0,
+           skipLibCheck: !0,
+ ... (10 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/632.js` (Changed code · before: `L124951-L124977` → after: `L150-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a2b9aad4a3cd7429c342970921be0dbec6ad80d04a87e808789fa385c96a258eR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a2b9aad4a3cd7429c342970921be0dbec6ad80d04a87e808789fa385c96a258e) · [After (L150-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/632.js#L150-L154) · [Before (L124951-L124977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/632.js#L124951-L124977)

```diff
-             function Qe(ee) {
-               return ee.isLeaf() ? new mDe("") : new dDe
-             }
-             switch (2 === this.state && 1 === fe && (this.state = 1, this.branchNode = Ee, this.lineCollectionAtBranch = Pe), fe) {
-               case 0:
-                 this.goSubtree = !1, 4 !== this.state && Ee.add(Pe);
-                 break;
-               case 1:
-                 4 === this.state ? this.goSubtree = !1 : (Ne = Qe(Pe), Ee.add(Ne), this.startPath.push(Ne));
-                 break;
-               case 2:
-                 4 !== this.state ? (Ne = Qe(Pe), Ee.add(Ne), this.startPath.push(Ne)) : Pe.isLeaf() || (Ne = Qe(Pe), Ee.add(Ne), this.endBranch.push(Ne));
-                 break;
-               case 3:
-                 this.goSubtree = !1;
-                 break;
- ... (11 more removed lines; see GitHub link above)
+     function yr(rr) {
+       return {
+         args: [],
+         createDirectory: function() {
+           return kr("createDirectory")
```

#### 10. `bundles/bloxd.io/chunks/js/632.js` (Changed code · before: `L124979-L124985` → after: `L156-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a2b9aad4a3cd7429c342970921be0dbec6ad80d04a87e808789fa385c96a258eR156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a2b9aad4a3cd7429c342970921be0dbec6ad80d04a87e808789fa385c96a258e) · [After (L156-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/632.js#L156-L162) · [Before (L124979-L124985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/632.js#L124979-L124985)

```diff
-         gDe = class {
-           constructor(ee, Me, Pe) {
-             this.pos = ee, this.deleteLen = Me, this.insertedText = Pe
-           }
-           getTextChangeRange() {
-             return Og(kg(this.pos, this.deleteLen), this.insertedText ? this.insertedText.length : 0)
-           }
+         directoryExists: Sr("directoryExists", (function(Lr) {
+           return Array.from(rr.keys()).some((function(rr) {
+             return rr.startsWith(Lr)
+           }))
+         })),
+         exit: function() {
+           return kr("exit")
```

#### 11. `bundles/bloxd.io/chunks/js/632.js` (Changed code · before: `L124987-L125069` → after: `L164-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a2b9aad4a3cd7429c342970921be0dbec6ad80d04a87e808789fa385c96a258eR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a2b9aad4a3cd7429c342970921be0dbec6ad80d04a87e808789fa385c96a258e) · [After (L164-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/632.js#L164-L168) · [Before (L124987-L125069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/632.js#L124987-L125069)

```diff
-         UDe = class ee {
-           constructor() {
-             this.changes = [], this.versions = new Array(ee.maxVersions), this.minVersion = 0, this.currentVersion = 0
-           }
-           versionToIndex(Me) {
-             if (!(Me < this.minVersion || Me > this.currentVersion)) return Me % ee.maxVersions
-           }
-           currentVersionToIndex() {
-             return this.currentVersion % ee.maxVersions
-           }
-           edit(Me, Pe, Be) {
-             this.changes.push(new gDe(Me, Pe, Be)), (this.changes.length > ee.changeNumberThreshold || Pe > ee.changeLengthThreshold || Be && Be.length > ee.changeLengthThreshold) && this.getSnapshot()
-           }
-           getSnapshot() {
-             return this._getSnapshot()
-           }
- ... (67 more removed lines; see GitHub link above)
+         fileExists: Sr("fileExists", (function(Lr) {
+           return rr.has(Lr) || rr.has(Nr(Lr))
+         })),
+         getCurrentDirectory: function() {
+           return "/"
```

#### 12. `bundles/bloxd.io/chunks/js/632.js` (Changed code · before: `L125071-L125197` → after: `L170-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a2b9aad4a3cd7429c342970921be0dbec6ad80d04a87e808789fa385c96a258eR170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a2b9aad4a3cd7429c342970921be0dbec6ad80d04a87e808789fa385c96a258e) · [After (L170-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/632.js#L170-L171) · [Before (L125071-L125197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/632.js#L125071-L125197)

```diff
-         iDe = class ee {
-           constructor() {
-             this.checkEdits = !1
-           }
-           absolutePositionOfStartOfLine(ee) {
-             return this.lineNumberToInfo(ee).absolutePosition
-           }
-           positionToLineOffset(ee) {
-             const {
-               oneBasedLine: Me,
-               zeroBasedColumn: Pe
-             } = this.root.charOffsetToLineInfo(1, ee);
-             return {
-               line: Me,
-               offset: Pe + 1
-             }
- ... (111 more removed lines; see GitHub link above)
+         getDirectories: function() {
+           return []
```

#### 13. `bundles/bloxd.io/chunks/js/632.js` (Changed code · before: `L125199-L125334` → after: `L173-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a2b9aad4a3cd7429c342970921be0dbec6ad80d04a87e808789fa385c96a258eR173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a2b9aad4a3cd7429c342970921be0dbec6ad80d04a87e808789fa385c96a258e) · [After (L173-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/632.js#L173-L174) · [Before (L125199-L125334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/632.js#L125199-L125334)

```diff
-         dDe = class ee {
-           constructor() {
-             let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
-             this.children = ee, this.totalChars = 0, this.totalLines = 0, ee.length && this.updateCounts()
-           }
-           isLeaf() {
-             return !1
-           }
-           updateCounts() {
-             this.totalChars = 0, this.totalLines = 0;
-             for (const ee of this.children) this.totalChars += ee.charCount(), this.totalLines += ee.lineCount()
-           }
-           execWalk(ee, Me, Pe, Be, fe) {
-             return Pe.pre && Pe.pre(ee, Me, this.children[Be], this, fe), Pe.goSubtree ? (this.children[Be].walk(ee, Me, Pe), Pe.post && Pe.post(ee, Me, this.children[Be], this, fe)) : Pe.goSubtree = !0, Pe.done
-           }
-           skipChild(ee, Me, Pe, Be, fe) {
- ... (120 more removed lines; see GitHub link above)
+         getExecutingFilePath: function() {
+           return kr("getExecutingFilePath")
```

#### 14. `bundles/bloxd.io/chunks/js/632.js` (Changed code · before: `L125336-L125351` → after: `L176-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a2b9aad4a3cd7429c342970921be0dbec6ad80d04a87e808789fa385c96a258eR176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a2b9aad4a3cd7429c342970921be0dbec6ad80d04a87e808789fa385c96a258e) · [After (L176-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/632.js#L176-L184) · [Before (L125336-L125351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/632.js#L125336-L125351)

```diff
-         mDe = class {
-           constructor(ee) {
-             this.text = ee
-           }
-           isLeaf() {
-             return !0
-           }
-           walk(ee, Me, Pe) {
-             Pe.leaf(ee, Me, this)
-           }
-           charCount() {
-             return this.text.length
-           }
-           lineCount() {
-             return 1
-           }
+         readDirectory: Sr("readDirectory", (function(Lr) {
+           return "/" === Lr ? Array.from(rr.keys()) : []
+         })),
+         readFile: Sr("readFile", (function(Lr) {
+           var tr;
+           return null != (tr = rr.get(Lr)) ? tr : rr.get(Nr(Lr))
+         })),
+         resolvePath: function(rr) {
+           return rr
```

#### 15. `bundles/bloxd.io/chunks/js/632.js` (Changed code · before: `L125353-L125391` → after: `L186-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a2b9aad4a3cd7429c342970921be0dbec6ad80d04a87e808789fa385c96a258eR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a2b9aad4a3cd7429c342970921be0dbec6ad80d04a87e808789fa385c96a258e) · [After (L186-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/632.js#L186-L213) · [Before (L125353-L125391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/632.js#L125353-L125391)

```diff
-         ODe = class ee {
-           constructor(ee, Me, Pe, Be, fe, Ee) {
-             this.telemetryEnabled = ee, this.logger = Me, this.host = Pe, this.globalTypingsCacheLocation = Be, this.event = fe, this.maxActiveRequestCount = Ee, this.activeRequestCount = 0, this.requestQueue = eP(), this.requestMap = new Map, this.requestedRegistry = !1, this.pa … [truncated]
-           }
-           isKnownTypesPackageName(ee) {
-             var Me;
-             return i2.validatePackageName(ee) === i2.NameValidationResult.Ok && (this.requestedRegistry || (this.requestedRegistry = !0, this.installer.send({
-               kind: "typesRegistry"
-             })), !!(null == (Me = this.typesRegistryCache) ? void 0 : Me.has(ee)))
-           }
-           installPackage(ee) {
-             this.packageInstallId++;
-             const Me = {
-                 kind: "installPackage",
-                 ...ee,
-                 id: this.packageInstallId
- ... (23 more removed lines; see GitHub link above)
+         newLine: "\n",
+         useCaseSensitiveFileNames: !0,
+         write: function() {
+           return kr("write")
+         },
+         writeFile: function(Lr, tr) {
+           rr.set(Lr, tr)
+         },
+         deleteFile: function(Lr) {
+           rr.delete(Lr)
+         }
+       }
+     }
+ 
+     function qr(rr, Lr, tr) {
+       var sr = new Map;
+ ... (12 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/632.js` (Changed code · before: `L125393-L125575` → after: `L215-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a2b9aad4a3cd7429c342970921be0dbec6ad80d04a87e808789fa385c96a258eR215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a2b9aad4a3cd7429c342970921be0dbec6ad80d04a87e808789fa385c96a258e) · [After (L215-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/632.js#L215-L218) · [Before (L125393-L125575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/632.js#L125393-L125575)

```diff
-             switch (this.logger.hasLevel(3) && this.logger.info(`TIAdapter:: Received response:${w2(ee)}`), ee.kind) {
-               case Z2:
-                 this.typesRegistryCache = new Map(Object.entries(ee.typesRegistry));
-                 break;
-               case u2: {
-                 const Be = null == (Me = this.packageInstalledPromise) ? void 0 : Me.get(ee.id);
-                 RB.assertIsDefined(Be, "Should find the promise for package install"), null == (Pe = this.packageInstalledPromise) || Pe.delete(ee.id), ee.success ? Be.resolve({
-                   successMessage: ee.message
-                 }) : Be.reject(ee.message), this.projectService.updateTypingsForProject(ee), this.event(ee, "setTypings");
-                 break
-               }
-               case I2: {
-                 const Me = {
-                     message: ee.message
-                   },
-                   Pe = "typesInstallerInitializationFailed";
- ... (167 more removed lines; see GitHub link above)
+             return sr.get(pr) || (br = tr.createSourceFile(pr, rr.readFile(pr), null != (Cr = null != Kr ? Kr : Lr.target) ? Cr : Rr(tr).target, !1), sr.set(br.fileName, br), br)
+           },
+           useCaseSensitiveFileNames: function() {
+             return rr.useCaseSensitiveFileNames
```

#### 17. `bundles/bloxd.io/chunks/js/632.js` (Changed code · before: `L125586` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a2b9aad4a3cd7429c342970921be0dbec6ad80d04a87e808789fa385c96a258eR230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a2b9aad4a3cd7429c342970921be0dbec6ad80d04a87e808789fa385c96a258e) · [After (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/632.js#L230) · [Before (L125586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/632.js#L125586)

```diff
-     })
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/633.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/633.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a15fd59e96c156f9d3eb5b7b91324b2a0a32a061c4bd237e03c0772e413f2813)

#### 1. `bundles/bloxd.io/chunks/js/633.js` (Changed code · before: `L4-L27` → after: `L4-L89110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a15fd59e96c156f9d3eb5b7b91324b2a0a32a061c4bd237e03c0772e413f2813R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a15fd59e96c156f9d3eb5b7b91324b2a0a32a061c4bd237e03c0772e413f2813) · [After (L4-L89110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/633.js#L4-L89110) · [Before (L4-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/633.js#L4-L27)

```diff
-   55168: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       collectImportedWorldCodePluginNames: () => ge
-     });
-     var Be = Pe(3527),
-       fe = Pe(39316),
-       Ee = Pe(55076),
-       Ne = Pe.n(Ee);
- 
-     function Qe(ee) {
-       return Ne().isImportDeclaration(ee) && Ne().isStringLiteral(ee.moduleSpecifier) && function(ee) {
-         const Me = ee.importClause;
-         if (!Me) return !0;
-         if (Me.isTypeOnly) return !1;
-         const Pe = Me.namedBindings;
-         return !(Pe && !Ne().isNamespaceImport(Pe)) || !!Me.name || Pe.elements.some((ee => !ee.isTypeOnly))
- ... (8 more removed lines; see GitHub link above)
+   54704: (rr, Lr, tr) => {
+     var pr = "/index.js",
+       sr = {};
+     (rr => {
+       var Lr = Object.defineProperty,
+         sr = (Object.getOwnPropertyDescriptor, Object.getOwnPropertyNames, Object.prototype.hasOwnProperty, (rr, tr) => {
+           for (var pr in tr) Lr(rr, pr, {
+             get: tr[pr],
+             enumerable: !0
+           })
+         }),
+         Kr = {};
+       sr(Kr, {
+         ANONYMOUS: () => m8,
+         AccessFlags: () => RK,
+         AssertionLevel: () => xt,
+ ... (89091 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/633.js` (Changed code · before: `L29-L31` → after: `L89112-L121996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a15fd59e96c156f9d3eb5b7b91324b2a0a32a061c4bd237e03c0772e413f2813R89112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a15fd59e96c156f9d3eb5b7b91324b2a0a32a061c4bd237e03c0772e413f2813) · [After (L89112-L121996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/633.js#L89112-L121996) · [Before (L29-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/633.js#L29-L31)

```diff
-       for (const Be of fe)
-         if ("" !== Be && "." !== Be)
-           if (".." !== Be) Ee.push(Be);
+ 
+       function U4(rr, Lr) {
+         I4 = Lr, X4 = rr;
+         try {
+           return Fr(function(rr) {
+             const Lr = [];
+ 
+             function tr(rr) {
+               if (pr(rr) && (Lr.push(rr), rr.children))
+                 for (const Lr of rr.children) tr(Lr)
+             }
+             return tr(rr), Lr;
+ 
+             function pr(rr) {
+               if (rr.children) return !0;
+               switch (p1(rr)) {
+ ... (32869 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/633.js` (Changed code · before: `L33-L57` → after: `L121998-L122198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a15fd59e96c156f9d3eb5b7b91324b2a0a32a061c4bd237e03c0772e413f2813R121998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a15fd59e96c156f9d3eb5b7b91324b2a0a32a061c4bd237e03c0772e413f2813) · [After (L121998-L122198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/633.js#L121998-L122198) · [Before (L33-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/633.js#L33-L57)

```diff
-             if (0 === Ee.length) return;
-             Ee.pop()
-           } const Ne = Ee.join("/");
-       for (const Qe of [Ne, `${Ne}.ts`, `${Ne}.js`])
-         if (Qe in Pe && !(0, Be.p)(Qe)) return Qe
-     }
- 
-     function ge(ee) {
-       const Me = new Set,
-         Pe = (0, fe.e)(ee);
-       if (!Pe) return [];
-       const Be = [Pe],
-         Ee = new Set;
-       for (; Be.length > 0;) {
-         const Pe = Be.pop();
-         if (!Pe || Ee.has(Pe)) continue;
- ... (9 more removed lines; see GitHub link above)
+             const Lr = this.findExternalProjectByProjectName(rr);
+             Lr && this.removeProject(Lr)
+           }
+           Lr && (this.cleanupConfiguredProjects(), this.printProjects())
+         }
+         openExternalProjects(rr) {
+           const Lr = new Set(this.externalProjects.map((rr => rr.getProjectName())));
+           this.externalProjectToConfiguredProjectMap.forEach(((rr, tr) => Lr.add(tr)));
+           for (const tr of rr) this.openExternalProject(tr, !1), Lr.delete(tr.projectFileName);
+           Lr.forEach((rr => this.closeExternalProject(rr, !1))), this.cleanupConfiguredProjects(), this.printProjects()
+         }
+         static escapeFilenameForRegex(rr) {
+           return rr.replace(this.filenameEscapeRegexp, "\\$&")
+         }
+         resetSafeList() {
+           this.safelist = Ojr
+ ... (185 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/633.js` (Changed code · before: `L59` → after: `L122200-L122424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a15fd59e96c156f9d3eb5b7b91324b2a0a32a061c4bd237e03c0772e413f2813R122200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a15fd59e96c156f9d3eb5b7b91324b2a0a32a061c4bd237e03c0772e413f2813) · [After (L122200-L122424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/633.js#L122200-L122424) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/633.js#L59)

```diff
-             Ne().forEachChild(ge, Ue)
+           }))
+         }
+         watchPackageJsonFile(rr, Lr, tr) {
+           vp.assert(void 0 !== tr);
+           let pr = (this.packageJsonFilesMap ?? (this.packageJsonFilesMap = new Map)).get(Lr);
+           if (!pr) {
+             let tr = this.watchFactory.watchFile(rr, ((rr, tr) => {
+               switch (tr) {
+                 case 0:
+                 case 1:
+                   this.packageJsonCache.addOrUpdate(rr, Lr), this.onPackageJsonChange(pr);
+                   break;
+                 case 2:
+                   this.packageJsonCache.delete(Lr), this.onPackageJsonChange(pr), pr.projects.clear(), pr.close()
+               }
+             }), 250, this.hostConfiguration.watchOptions, XV.PackageJson);
+ ... (209 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/633.js` (Changed code · before: `L61` → after: `L122426-L125584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a15fd59e96c156f9d3eb5b7b91324b2a0a32a061c4bd237e03c0772e413f2813R122426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a15fd59e96c156f9d3eb5b7b91324b2a0a32a061c4bd237e03c0772e413f2813) · [After (L122426-L125584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/633.js#L122426-L125584) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/633.js#L61)

```diff
-         Ue(ge)
+         return Lr ? {
+           ...br,
+           fileName: rr.file && rr.file.fileName
+         } : br
+       }
+       var Jgr = Oxr;
+ 
+       function Wgr(rr, Lr, tr, pr) {
+         const sr = Lr.hasLevel(3),
+           Kr = JSON.stringify(rr);
+         sr && Lr.info(`${rr.type}:${Y7(rr)}`);
+         return `Content-Length: ${1+tr(Kr,"utf8")}\r\n\r\n${Kr}${pr}`
+       }
+       var Pgr = class {
+         constructor(rr) {
+           this.operationHost = rr
+ ... (3143 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/633.js` (Changed code · before: `L63-L79` → after: `L125586-L125587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a15fd59e96c156f9d3eb5b7b91324b2a0a32a061c4bd237e03c0772e413f2813R125586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a15fd59e96c156f9d3eb5b7b91324b2a0a32a061c4bd237e03c0772e413f2813) · [After (L125586-L125587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/633.js#L125586-L125587) · [Before (L63-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/633.js#L63-L79)

```diff
-       return [...Me].sort()
-     }
-   },
-   55108: ee => {
-     function Me(ee) {
-       var Me = new Error("Cannot find module '" + ee + "'");
-       throw Me.code = "MODULE_NOT_FOUND", Me
-     }
-     Me.keys = () => [], Me.resolve = Me, Me.id = 55108, ee.exports = Me
-   },
-   55099: () => {},
-   55087: () => {},
-   55117: () => {},
-   55091: () => {},
-   55089: () => {},
-   55079: () => {},
- ... (1 more removed lines; see GitHub link above)
+     })
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/634.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/634.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c0e7994ee028a8a5e743069a0bf1f02b20d3ed0fdf2be2ec85ec07504f103fb4)

#### 1. `bundles/bloxd.io/chunks/js/634.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c0e7994ee028a8a5e743069a0bf1f02b20d3ed0fdf2be2ec85ec07504f103fb4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c0e7994ee028a8a5e743069a0bf1f02b20d3ed0fdf2be2ec85ec07504f103fb4) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/634.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/634.js#L4-L6)

```diff
-   55139: (ee, Me, Pe) => {
-     Pe.r(Me), Pe.d(Me, {
-       default: () => Ie
+   54795: (rr, Lr, tr) => {
+     tr.d(Lr, {
+       collectImportedWorldCodePluginNames: () => Sr
```

#### 2. `bundles/bloxd.io/chunks/js/634.js` (Changed code · before: `L8-L18` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c0e7994ee028a8a5e743069a0bf1f02b20d3ed0fdf2be2ec85ec07504f103fb4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c0e7994ee028a8a5e743069a0bf1f02b20d3ed0fdf2be2ec85ec07504f103fb4) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/634.js#L8-L11) · [Before (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/634.js#L8-L18)

```diff
-     var Be = Pe(59),
-       fe = Pe(5871),
-       Ee = Pe(1951),
-       Ne = Pe(1251),
-       Qe = Pe.n(Ne),
-       Fe = Pe(1702),
-       ge = Pe(1355),
-       Ue = Pe(5847),
-       Ke = Pe(5856),
-       ke = Pe(5864),
-       ie = Pe(1456);
+     var pr = tr(3641),
+       sr = tr(39009),
+       Kr = tr(54704),
+       Cr = tr.n(Kr);
```

#### 3. `bundles/bloxd.io/chunks/js/634.js` (Changed code · before: `L21-L27` → after: `L14-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c0e7994ee028a8a5e743069a0bf1f02b20d3ed0fdf2be2ec85ec07504f103fb4R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c0e7994ee028a8a5e743069a0bf1f02b20d3ed0fdf2be2ec85ec07504f103fb4) · [After (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/634.js#L14-L22) · [Before (L21-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/634.js#L21-L27)

```diff
-       return ee.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
-     }
-     Ue.d.registerLanguage("javascript", Ke.b), Ue.d.registerLanguage("typescript", ke.c);
- 
-     function me(ee, Me) {
-       const Pe = de(ee).replace(/"/g, "&quot;");
-       return `<button type="button" class="DocsCopyButton ${Me}" title="${Pe}" aria-label="${Pe}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" vi … [truncated]
+       return Cr().isImportDeclaration(rr) && Cr().isStringLiteral(rr.moduleSpecifier) && function(rr) {
+         const Lr = rr.importClause;
+         if (!Lr) return !0;
+         if (Lr.isTypeOnly) return !1;
+         const tr = Lr.namedBindings;
+         return !(tr && !Cr().isNamespaceImport(tr)) || !!Lr.name || tr.elements.some((rr => !rr.isTypeOnly))
+       }(rr) || Cr().isExportDeclaration(rr) && rr.moduleSpecifier && Cr().isStringLiteral(rr.moduleSpecifier) && function(rr) {
+         return !rr.isTypeOnly && (!rr.exportClause || !Cr().isNamedExports(rr.exportClause) || 0 === rr.exportClause.elements.length || rr.exportClause.elements.some((rr => !rr.isTypeOnly)))
+       }(rr) ? rr.moduleSpecifier.text : Cr().isImportEqualsDeclaration(rr) && !rr.isTypeOnly && Cr().isExternalModuleReference(rr.moduleReference) && rr.moduleReference.expression && Cr().isStringLiteral(rr.moduleReference.expression) ? rr.moduleReference.expression.text : Cr().i … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/634.js` (Changed code · before: `L30-L44` → after: `L25-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c0e7994ee028a8a5e743069a0bf1f02b20d3ed0fdf2be2ec85ec07504f103fb4R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c0e7994ee028a8a5e743069a0bf1f02b20d3ed0fdf2be2ec85ec07504f103fb4) · [After (L25-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/634.js#L25-L61) · [Before (L30-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/634.js#L30-L44)

```diff
-     function Oe(ee, Me) {
-       const Pe = [],
-         Be = ee.toLowerCase(),
-         fe = Me.toLowerCase();
-       let Ee = 0;
-       for (; Ee < ee.length;) {
-         const Ne = Be.indexOf(fe, Ee);
-         if (-1 === Ne) {
-           Pe.push(ee.slice(Ee));
-           break
-         }
-         Ne > Ee && Pe.push(ee.slice(Ee, Ne)), Pe.push((0, ie.jsx)("mark", {
-           className: "DocsHighlight",
-           children: ee.slice(Ne, Ne + Me.length)
-         }, Ne)), Ee = Ne + Me.length
+     function kr(rr, Lr, tr) {
+       if (!Lr.startsWith("./") && !Lr.startsWith("../")) return;
+       const sr = ((rr.includes("/") ? rr.slice(0, rr.lastIndexOf("/") + 1) : "") + Lr).split("/"),
+         Kr = [];
+       for (const pr of sr)
+         if ("" !== pr && "." !== pr)
+           if (".." !== pr) Kr.push(pr);
+           else {
+             if (0 === Kr.length) return;
+             Kr.pop()
+           } const Cr = Kr.join("/");
+       for (const br of [Cr, `${Cr}.ts`, `${Cr}.js`])
+         if (br in tr && !(0, pr.q)(br)) return br
+     }
+ 
+     function Sr(rr) {
+ ... (21 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/634.js` (Changed code · before: `L46` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c0e7994ee028a8a5e743069a0bf1f02b20d3ed0fdf2be2ec85ec07504f103fb4R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c0e7994ee028a8a5e743069a0bf1f02b20d3ed0fdf2be2ec85ec07504f103fb4) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/634.js#L63) · [Before (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/634.js#L46)

```diff
-       return Pe
+       return [...Lr].sort()
```

#### 6. `bundles/bloxd.io/chunks/js/634.js` (Changed code · before: `L48-L424` → after: `L65-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c0e7994ee028a8a5e743069a0bf1f02b20d3ed0fdf2be2ec85ec07504f103fb4R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c0e7994ee028a8a5e743069a0bf1f02b20d3ed0fdf2be2ec85ec07504f103fb4) · [After (L65-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/634.js#L65-L79) · [Before (L48-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/634.js#L48-L424)

```diff
-     var Re = Pe(1585),
-       ue = Pe(1617),
-       Ze = Pe(39368),
-       Se = Pe(39374);
-     const re = {
-         clientOptions: {
-           tabStep: "docsClientOptionsTab",
-           tabText: "codeEditor:tutorialClientOptionsTab",
-           pageStep: "docsClientOptions",
-           pageText: "codeEditor:tutorialClientOptions"
-         },
-         apiReference: {
-           tabStep: "docsApiReferenceTab",
-           tabText: "codeEditor:tutorialApiReferenceTab",
-           pageStep: "docsApiReference",
-           pageText: "codeEditor:tutorialApiReference"
- ... (361 more removed lines; see GitHub link above)
+   },
+   54746: rr => {
+     function Lr(rr) {
+       var Lr = new Error("Cannot find module '" + rr + "'");
+       throw Lr.code = "MODULE_NOT_FOUND", Lr
+     }
+     Lr.keys = () => [], Lr.resolve = Lr, Lr.id = 54746, rr.exports = Lr
+   },
+   54736: () => {},
+   54713: () => {},
+   54754: () => {},
+   54728: () => {},
+   54721: () => {},
+   54708: () => {},
+   54741: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/635.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/635.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-766dd1232ee6bdc71ac8177389e2df200ddcc34ae6dffb383173caf216df4c97)

#### 1. `bundles/bloxd.io/chunks/js/635.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-766dd1232ee6bdc71ac8177389e2df200ddcc34ae6dffb383173caf216df4c97R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-766dd1232ee6bdc71ac8177389e2df200ddcc34ae6dffb383173caf216df4c97) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/635.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/635.js#L4)

```diff
-   55157: (ee, Me, Pe) => {
+   54771: (rr, Lr, tr) => {
```

#### 2. `bundles/bloxd.io/chunks/js/635.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-766dd1232ee6bdc71ac8177389e2df200ddcc34ae6dffb383173caf216df4c97R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-766dd1232ee6bdc71ac8177389e2df200ddcc34ae6dffb383173caf216df4c97) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/635.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/635.js#L6)

```diff
-       openSeasonPassRewardsCreditedPopup: () => Ne
+       default: () => gr
```

#### 3. `bundles/bloxd.io/chunks/js/635.js` (Changed code · before: `L8-L10` → after: `L8-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-766dd1232ee6bdc71ac8177389e2df200ddcc34ae6dffb383173caf216df4c97R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-766dd1232ee6bdc71ac8177389e2df200ddcc34ae6dffb383173caf216df4c97) · [After (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/635.js#L8-L18) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/635.js#L8-L10)

```diff
-     var Be = Pe(1605),
-       fe = Pe(1612),
-       Ee = Pe(1456);
+     var pr = tr(72),
+       sr = tr(6017),
+       Kr = tr(1920),
+       Cr = tr(1218),
+       br = tr.n(Cr),
+       kr = tr(1678),
+       Sr = tr(1317),
+       Rr = tr(5995),
+       Nr = tr(6006),
+       yr = tr(6010),
+       qr = tr(1423);
```

#### 4. `bundles/bloxd.io/chunks/js/635.js` (Changed code · before: `L13-L31` → after: `L21-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-766dd1232ee6bdc71ac8177389e2df200ddcc34ae6dffb383173caf216df4c97R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-766dd1232ee6bdc71ac8177389e2df200ddcc34ae6dffb383173caf216df4c97) · [After (L21-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/635.js#L21-L185) · [Before (L13-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/635.js#L13-L31)

```diff
-       Be.NotificationProvider.showCustomPopup({
-         body: Me => (0, Ee.jsx)(fe.j, {
-           className: "SeasonPassRewardsCreditedPopup",
-           title: "seasonPass:rewardsCreditedTitle",
-           subtitle: "seasonPass:rewardsCreditedText",
-           confirm: {
-             text: "general:ok",
-             onClick: Me
-           },
-           children: (0, Ee.jsx)("ul", {
-             className: "SeasonPassRewardsCreditedList",
-             children: ee.map((ee => {
-               let {
-                 name: Me,
-                 amount: Pe
-               } = ee;
- ... (3 more removed lines; see GitHub link above)
+       return rr.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
+     }
+     Rr.e.registerLanguage("javascript", Nr.c), Rr.e.registerLanguage("typescript", yr.c);
+ 
+     function ar(rr, Lr) {
+       const tr = Br(rr).replace(/"/g, "&quot;");
+       return `<button type="button" class="DocsCopyButton ${Lr}" title="${tr}" aria-label="${tr}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" vi … [truncated]
+     }
+ 
+     function er(rr, Lr) {
+       const tr = [],
+         pr = rr.toLowerCase(),
+         sr = Lr.toLowerCase();
+       let Kr = 0;
+       for (; Kr < rr.length;) {
+         const Cr = pr.indexOf(sr, Kr);
+ ... (149 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/635.js` (Changed code · before: `L34-L37` → after: `L209-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-766dd1232ee6bdc71ac8177389e2df200ddcc34ae6dffb383173caf216df4c97R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-766dd1232ee6bdc71ac8177389e2df200ddcc34ae6dffb383173caf216df4c97) · [After (L209-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/635.js#L209-L423) · [Before (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/635.js#L34-L37)

```diff
-         }),
-         unlockPointerKey: "seasonPassRewardsCredited"
-       })
-     }
+         }), [Jr, rL]);
+         const pL = (0, pr.useCallback)((rr => {
+             if (!Fr.current) return;
+             const Lr = Fr.current.querySelectorAll(".DocsHighlight");
+             if (0 === Lr.length) return;
+             const tr = (Dr + rr + Lr.length) % Lr.length;
+             Tr(tr), Wr(tr)
+           }), [Dr]),
+           sL = (0, pr.useCallback)((rr => {
+             var Lr;
+             const tr = null === (Lr = jr[rr]) || void 0 === Lr ? void 0 : Lr.tabStep;
+             tr && tr === Xr && (0, xr.f)(tr), rr !== Hr ? (or(!0), Er(rr), Tr(0), Fr.current && (Fr.current.scrollTop = 0), Gr && Wr(0)) : or(!Pr)
+           }), [Gr, Hr, Pr, Xr]),
+           KL = (0, pr.useCallback)((rr => {
+             var Lr;
+             const tr = Array.from((null === (Lr = Fr.current) || void 0 === Lr ? void 0 : Lr.querySelectorAll(".DocsH2, .DocsH3")) || []).find((Lr => {
+ ... (199 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/636.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/636.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5499ef327aa1a75430195ac04ad6db946544f4f8cb6ed95d246fb015d32bad98)

#### 1. `bundles/bloxd.io/chunks/js/636.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5499ef327aa1a75430195ac04ad6db946544f4f8cb6ed95d246fb015d32bad98R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5499ef327aa1a75430195ac04ad6db946544f4f8cb6ed95d246fb015d32bad98) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/636.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/636.js#L4)

```diff
-   55162: (ee, Me, Pe) => {
+   54786: (rr, Lr, tr) => {
```

#### 2. `bundles/bloxd.io/chunks/js/636.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5499ef327aa1a75430195ac04ad6db946544f4f8cb6ed95d246fb015d32bad98R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5499ef327aa1a75430195ac04ad6db946544f4f8cb6ed95d246fb015d32bad98) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/636.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/636.js#L6)

```diff
-       openRankBenefitPopup: () => be
+       openSeasonPassRewardsCreditedPopup: () => Cr
```

#### 3. `bundles/bloxd.io/chunks/js/636.js` (Changed code · before: `L8-L27` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5499ef327aa1a75430195ac04ad6db946544f4f8cb6ed95d246fb015d32bad98R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5499ef327aa1a75430195ac04ad6db946544f4f8cb6ed95d246fb015d32bad98) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/636.js#L8-L10) · [Before (L8-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/636.js#L8-L27)

```diff
-     var Be = Pe(1251),
-       fe = Pe.n(Be),
-       Ee = Pe(59),
-       Ne = Pe(638),
-       Qe = Pe(1824),
-       Fe = Pe(3419),
-       ge = Pe(3168),
-       Ue = Pe(1355),
-       Ke = Pe(1605),
-       ke = Pe(1612),
-       ie = Pe(3491),
-       de = Pe(1702),
-       me = Pe(1272),
-       Oe = Pe(36192),
-       Re = Pe(36142),
-       ue = Pe(2381),
- ... (4 more removed lines; see GitHub link above)
+     var pr = tr(1583),
+       sr = tr(1589),
+       Kr = tr(1423);
```

#### 4. `bundles/bloxd.io/chunks/js/636.js` (Changed code · before: `L30-L100` → after: `L13-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5499ef327aa1a75430195ac04ad6db946544f4f8cb6ed95d246fb015d32bad98R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5499ef327aa1a75430195ac04ad6db946544f4f8cb6ed95d246fb015d32bad98) · [After (L13-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/636.js#L13-L35) · [Before (L30-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/636.js#L30-L100)

```diff
-       var Me, Pe;
-       let {
-         popup: Be,
-         closePopup: Ke
-       } = ee;
-       const {
-         t: re
-       } = (0, Ue.A)(), {
-         userContext: De
-       } = (0, me.c)(), be = (0, Re.g)(), ve = De.getPlayerRanks().includes(Ne.f.rank), ne = (0, Ee.useRef)(ve), [Ae, ae] = (0, Ee.useState)(ge.subscriptionsSold), oe = be && (0, ge.subscriptionsSold)() && Ae, we = null !== (Me = Be.noteKey) && void 0 !== Me ? Me : be ? function(e … [truncated]
-         return "homes" !== ee.benefit ? null : "rankBenefit:homeLockedTitle" === ee.titleKey ? "rankBenefit:homeLockedHint" : ee.lapsed ? "rankBenefit:homesOverHint" : "rankBenefit:homesHint"
-       }(Be) : null, Je = be && (0, Qe.k)(Ne.f.id, Date.now()), Xe = be ? oe || !Je ? "cancel" : "content" : "confirm";
-       return (0, Ee.useEffect)((() => {
-         ve && !ne.current && Ke(), ne.current = ve
-       }), [ve, Ke]), (0, Se.jsxs)(ke.j, {
-         className: "RankBenefitPopup",
- ... (55 more removed lines; see GitHub link above)
+       pr.NotificationProvider.showCustomPopup({
+         body: Lr => (0, Kr.jsx)(sr.e, {
+           className: "SeasonPassRewardsCreditedPopup",
+           title: "seasonPass:rewardsCreditedTitle",
+           subtitle: "seasonPass:rewardsCreditedText",
+           confirm: {
+             text: "general:ok",
+             onClick: Lr
+           },
+           children: (0, Kr.jsx)("ul", {
+             className: "SeasonPassRewardsCreditedList",
+             children: rr.map((rr => {
+               let {
+                 name: Lr,
+                 amount: tr
+               } = rr;
+ ... (7 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/637.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/637.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-83333122b0cb097ae6da3d535b1213886967a1281a3417b9a019f84ee1cf7544)

#### 1. `bundles/bloxd.io/chunks/js/637.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-83333122b0cb097ae6da3d535b1213886967a1281a3417b9a019f84ee1cf7544R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-83333122b0cb097ae6da3d535b1213886967a1281a3417b9a019f84ee1cf7544) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/637.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/637.js#L4)

```diff
-   55171: (ee, Me, Pe) => {
+   54802: (rr, Lr, tr) => {
```

#### 2. `bundles/bloxd.io/chunks/js/637.js` (Changed code · before: `L8-L13` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-83333122b0cb097ae6da3d535b1213886967a1281a3417b9a019f84ee1cf7544R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-83333122b0cb097ae6da3d535b1213886967a1281a3417b9a019f84ee1cf7544) · [After (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/637.js#L8-L13) · [Before (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/637.js#L8-L13)

```diff
-     var Be = Pe(5899),
-       fe = Pe(55052),
-       Ee = Pe(55049),
-       Ne = Pe(39311),
-       Qe = Pe(39316),
-       Fe = Pe(39330);
+     var pr = tr(6042),
+       sr = tr(54685),
+       Kr = tr(54683),
+       Cr = tr(39001),
+       br = tr(39009),
+       kr = tr(39019);
```

#### 3. `bundles/bloxd.io/chunks/js/637.js` (Changed code · before: `L24` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-83333122b0cb097ae6da3d535b1213886967a1281a3417b9a019f84ee1cf7544R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-83333122b0cb097ae6da3d535b1213886967a1281a3417b9a019f84ee1cf7544) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/637.js#L24) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/637.js#L24)

```diff
-       return Ue((0, Qe.z)(ee.name, "")).replace(/\/$/, "")
+       return Rr((0, br.u)(rr.name, "")).replace(/\/$/, "")
```

#### 4. `bundles/bloxd.io/chunks/js/637.js` (Changed code · before: `L41` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-83333122b0cb097ae6da3d535b1213886967a1281a3417b9a019f84ee1cf7544R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-83333122b0cb097ae6da3d535b1213886967a1281a3417b9a019f84ee1cf7544) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/637.js#L41) · [Before (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/637.js#L41)

```diff
-         const ee = Me ? `${Me}/${Be}` : Be;
+         const rr = Lr ? `${Lr}/${pr}` : pr;
```

#### 5. `bundles/bloxd.io/chunks/js/637.js` (Changed code · before: `L48` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-83333122b0cb097ae6da3d535b1213886967a1281a3417b9a019f84ee1cf7544R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-83333122b0cb097ae6da3d535b1213886967a1281a3417b9a019f84ee1cf7544) · [After (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/637.js#L48) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/637.js#L48)

```diff
-         fe = await (0, Fe.m)(ee, Be);
+         sr = await (0, kr.o)(rr, pr);
```

#### 6. `bundles/bloxd.io/chunks/js/637.js` (Changed code · before: `L57` → after: `L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-83333122b0cb097ae6da3d535b1213886967a1281a3417b9a019f84ee1cf7544R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-83333122b0cb097ae6da3d535b1213886967a1281a3417b9a019f84ee1cf7544) · [After (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/637.js#L57) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/637.js#L57)

```diff
-         await (0, Fe.A)(ee, `${Be}/${Ke}`);
+         await (0, kr.B)(rr, `${pr}/${Nr}`);
```

#### 7. `bundles/bloxd.io/chunks/js/637.js` (Changed code · before: `L63` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-83333122b0cb097ae6da3d535b1213886967a1281a3417b9a019f84ee1cf7544R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-83333122b0cb097ae6da3d535b1213886967a1281a3417b9a019f84ee1cf7544) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/637.js#L63) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/637.js#L63)

```diff
-         await (0, Fe.A)(ee, `${Be}/${Ke}`)
+         await (0, kr.B)(rr, `${pr}/${Nr}`)
```

#### 8. `bundles/bloxd.io/chunks/js/637.js` (Changed code · before: `L74` → after: `L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-83333122b0cb097ae6da3d535b1213886967a1281a3417b9a019f84ee1cf7544R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-83333122b0cb097ae6da3d535b1213886967a1281a3417b9a019f84ee1cf7544) · [After (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/637.js#L74) · [Before (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/637.js#L74)

```diff
-       for (const Be of Object.values(Ne.e)) Me[Be.specifier] = [`.${Be.typesVfsPath}`];
+       for (const pr of Object.values(Cr.f)) Lr[pr.specifier] = [`.${pr.typesVfsPath}`];
```

#### 9. `bundles/bloxd.io/chunks/js/637.js` (Changed code · before: `L77` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-83333122b0cb097ae6da3d535b1213886967a1281a3417b9a019f84ee1cf7544R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-83333122b0cb097ae6da3d535b1213886967a1281a3417b9a019f84ee1cf7544) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/637.js#L77) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/637.js#L77)

```diff
-         for (const ee of Object.keys(Be.files)) Pe.push(Ue((0, Qe.z)(Be.name, ee)));
+         for (const rr of Object.keys(pr.files)) tr.push(Rr((0, br.u)(pr.name, rr)));
```

#### 10. `bundles/bloxd.io/chunks/js/637.js` (Changed code · before: `L99` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-83333122b0cb097ae6da3d535b1213886967a1281a3417b9a019f84ee1cf7544R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-83333122b0cb097ae6da3d535b1213886967a1281a3417b9a019f84ee1cf7544) · [After (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/637.js#L99) · [Before (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/637.js#L99)

```diff
-         ke = Object.values(Ne.e).flatMap((Me => {
+         yr = Object.values(Cr.f).flatMap((Lr => {
```

#### 11. `bundles/bloxd.io/chunks/js/637.js` (Changed code · before: `L101` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-83333122b0cb097ae6da3d535b1213886967a1281a3417b9a019f84ee1cf7544R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-83333122b0cb097ae6da3d535b1213886967a1281a3417b9a019f84ee1cf7544) · [After (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/637.js#L101) · [Before (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/637.js#L101)

```diff
-             fe = `${Ke(Me)}/package.json`;
+             sr = `${Nr(Lr)}/package.json`;
```

#### 12. `bundles/bloxd.io/chunks/js/637.js` (Changed code · before: `L104-L105` → after: `L104-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-83333122b0cb097ae6da3d535b1213886967a1281a3417b9a019f84ee1cf7544R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-83333122b0cb097ae6da3d535b1213886967a1281a3417b9a019f84ee1cf7544) · [After (L104-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/637.js#L104-L105) · [Before (L104-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/637.js#L104-L105)

```diff
-             return (0, Fe.F)(ee, Ue((0, Qe.z)(Me.name, Be)), fe)
-           })) : [], (0, Fe.F)(ee, Be, Me.types), (0, Fe.F)(ee, fe, ie(Me))]
+             return (0, kr.J)(rr, Rr((0, br.u)(Lr.name, pr)), sr)
+           })) : [], (0, kr.J)(rr, pr, Lr.types), (0, kr.J)(rr, sr, qr(Lr))]
```

#### 13. `bundles/bloxd.io/chunks/js/637.js` (Changed code · before: `L107` → after: `L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-83333122b0cb097ae6da3d535b1213886967a1281a3417b9a019f84ee1cf7544R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-83333122b0cb097ae6da3d535b1213886967a1281a3417b9a019f84ee1cf7544) · [After (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/637.js#L107) · [Before (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/637.js#L107)

```diff
-       await Promise.all([(0, Fe.F)(ee, "node_modules/@bloxd/index.d.ts", Be.default), (0, Fe.F)(ee, "node_modules/@bloxd/globals.d.ts", Ee.c), (0, Fe.F)(ee, "node_modules/@bloxd/lib.d.ts", fe.c), (0, Fe.F)(ee, "node_modules/@bloxd/package.json", ge), (0, Fe.F)(ee, "tsconfig.json" … [truncated]
+       await Promise.all([(0, kr.J)(rr, "node_modules/@bloxd/index.d.ts", pr.default), (0, kr.J)(rr, "node_modules/@bloxd/globals.d.ts", Kr.b), (0, kr.J)(rr, "node_modules/@bloxd/lib.d.ts", sr.e), (0, kr.J)(rr, "node_modules/@bloxd/package.json", Sr), (0, kr.J)(rr, "tsconfig.json" … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/638.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/638.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f836eb2a1be3cfcaaa11ee6cddafb6611eb62ffcce02acac9bdd5fac17fc074)

#### 1. `bundles/bloxd.io/chunks/js/638.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f836eb2a1be3cfcaaa11ee6cddafb6611eb62ffcce02acac9bdd5fac17fc074R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f836eb2a1be3cfcaaa11ee6cddafb6611eb62ffcce02acac9bdd5fac17fc074) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/638.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/638.js#L4)

```diff
-   55307: (ee, Me, Pe) => {
+   54919: (rr, Lr, tr) => {
```

#### 2. `bundles/bloxd.io/chunks/js/638.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f836eb2a1be3cfcaaa11ee6cddafb6611eb62ffcce02acac9bdd5fac17fc074R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f836eb2a1be3cfcaaa11ee6cddafb6611eb62ffcce02acac9bdd5fac17fc074) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/638.js#L8-L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/638.js#L8-L10)

```diff
-     var Be = Pe(42889),
-       fe = Pe(55312),
-       Ee = Pe(4656);
+     var pr = tr(42664),
+       sr = tr(54925),
+       Kr = tr(4766);
```

#### 3. `bundles/bloxd.io/chunks/js/638.js` (Changed code · before: `L14-L15` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f836eb2a1be3cfcaaa11ee6cddafb6611eb62ffcce02acac9bdd5fac17fc074R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f836eb2a1be3cfcaaa11ee6cddafb6611eb62ffcce02acac9bdd5fac17fc074) · [After (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/638.js#L14-L15) · [Before (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/638.js#L14-L15)

```diff
-         const Pe = (0, Ee.h)(ee);
-         return Pe ? new Blob([(0, Ee.c)(Pe.base64)], {
+         const tr = (0, Kr.o)(rr);
+         return tr ? new Blob([(0, Kr.e)(tr.base64)], {
```

#### 4. `bundles/bloxd.io/chunks/js/638.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f836eb2a1be3cfcaaa11ee6cddafb6611eb62ffcce02acac9bdd5fac17fc074R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f836eb2a1be3cfcaaa11ee6cddafb6611eb62ffcce02acac9bdd5fac17fc074) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/638.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/638.js#L19)

```diff
-       return ee instanceof Blob ? ee : new Blob([ee], {
+       return rr instanceof Blob ? rr : new Blob([rr], {
```

#### 5. `bundles/bloxd.io/chunks/js/638.js` (Changed code · before: `L39-L40` → after: `L39-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f836eb2a1be3cfcaaa11ee6cddafb6611eb62ffcce02acac9bdd5fac17fc074R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f836eb2a1be3cfcaaa11ee6cddafb6611eb62ffcce02acac9bdd5fac17fc074) · [After (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/638.js#L39-L40) · [Before (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/638.js#L39-L40)

```diff
-         (0, fe.e)(ee, Me, Pe, Be, Qe, Fe, ge)
-       })), null) : (0, fe.e)(ee, Me, Pe, Be, Qe, Fe, ge)
+         (0, sr.g)(rr, Lr, tr, pr, br, kr, Sr)
+       })), null) : (0, sr.g)(rr, Lr, tr, pr, br, kr, Sr)
```

#### 6. `bundles/bloxd.io/chunks/js/638.js` (Changed code · before: `L62` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f836eb2a1be3cfcaaa11ee6cddafb6611eb62ffcce02acac9bdd5fac17fc074R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f836eb2a1be3cfcaaa11ee6cddafb6611eb62ffcce02acac9bdd5fac17fc074) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/638.js#L62) · [Before (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/638.js#L62)

```diff
-         "pending" === Fe && (Fe = "concluded"), ee && (Be.e.loadImage = Qe)
+         "pending" === kr && (kr = "concluded"), rr && (pr.c.loadImage = br)
```

#### 7. `bundles/bloxd.io/chunks/js/638.js` (Changed code · before: `L66` → after: `L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f836eb2a1be3cfcaaa11ee6cddafb6611eb62ffcce02acac9bdd5fac17fc074R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f836eb2a1be3cfcaaa11ee6cddafb6611eb62ffcce02acac9bdd5fac17fc074) · [After (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/638.js#L66) · [Before (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/638.js#L66)

```diff
-   55312: (ee, Me, Pe) => {
+   54925: (rr, Lr, tr) => {
```

#### 8. `bundles/bloxd.io/chunks/js/638.js` (Changed code · before: `L68-L69` → after: `L68-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f836eb2a1be3cfcaaa11ee6cddafb6611eb62ffcce02acac9bdd5fac17fc074R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f836eb2a1be3cfcaaa11ee6cddafb6611eb62ffcce02acac9bdd5fac17fc074) · [After (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/638.js#L68-L69) · [Before (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/638.js#L68-L69)

```diff
-       c: () => Be.i,
-       e: () => Be.n
+       e: () => pr.k,
+       g: () => pr.u
```

#### 9. `bundles/bloxd.io/chunks/js/638.js` (Changed code · before: `L71-L72` → after: `L71-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f836eb2a1be3cfcaaa11ee6cddafb6611eb62ffcce02acac9bdd5fac17fc074R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f836eb2a1be3cfcaaa11ee6cddafb6611eb62ffcce02acac9bdd5fac17fc074) · [After (L71-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/638.js#L71-L72) · [Before (L71-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/638.js#L71-L72)

```diff
-     var Be = Pe(43056);
-     (0, Be.r)()
+     var pr = tr(42811);
+     (0, pr.B)()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/639.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/639.js` (103 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af)

#### 1. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L4)

```diff
-   55391: (ee, Me, Pe) => {
+   54994: (rr, Lr, tr) => {
```

#### 2. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L6)

```diff
-       c: () => Ee
+       d: () => Kr
```

#### 3. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L8-L9) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L8-L9)

```diff
-     var Be = Pe(55381),
-       fe = Pe(55394);
+     var pr = tr(54981),
+       sr = tr(54999);
```

#### 4. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L12) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L12)

```diff
-       (0, fe.c)(ee), (0, Be.m)(ee);
+       (0, sr.c)(rr), (0, pr.p)(rr);
```

#### 5. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L23` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L23) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L23)

```diff
-   55381: (ee, Me, Pe) => {
+   54981: (rr, Lr, tr) => {
```

#### 6. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L25` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L25) · [Before (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L25)

```diff
-       c: () => ke,
+       d: () => yr,
```

#### 7. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L30-L31` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L30-L31) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L30-L31)

```diff
-       l: () => ue,
-       m: () => Ze
+       m: () => vr,
+       p: () => wr
```

#### 8. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L33` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L33) · [Before (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L33)

```diff
-     var Be = Pe(55336);
+     var pr = tr(54943);
```

#### 9. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L35` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L35) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L35)

```diff
-       Ee = Pe(55387);
+       Kr = tr(54985);
```

#### 10. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L44` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L44) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L44)

```diff
-       Fe || (0, Be.d)(54), Ne(Me) && Me.setAttribute("data-engine", fe);
+       kr || (0, pr.e)(54), Cr(Lr) && Lr.setAttribute("data-engine", sr);
```

#### 11. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L46` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L46) · [Before (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L46)

```diff
-         Ue = Pe?.srgb ? (Ke = ge).endsWith("-srgb") ? Ke : `${Ke}-srgb` : ge;
+         Rr = tr?.srgb ? (Nr = Sr).endsWith("-srgb") ? Nr : `${Nr}-srgb` : Sr;
```

#### 12. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L56` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L56) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L56)

```diff
-         de = (0, Ee.b)({
+         Br = (0, Kr.e)({
```

#### 13. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L123` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L123) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L123)

```diff
-       Ee || (0, Be.d)(47);
+       Kr || (0, pr.e)(47);
```

#### 14. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L131` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L131) · [Before (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L131)

```diff
-       console.log(`${fe} - WebGPU engine`);
+       console.log(`${sr} - WebGPU engine`);
```

#### 15. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L134` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L134) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L134)

```diff
-       if (ke && !Ke && (0, Be.d)(48), Ke) {
+       if (yr && !Nr && (0, pr.e)(48), Nr) {
```

#### 16. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L137` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L137) · [Before (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L137)

```diff
-         } = await Pe.e(690).then((() => Pe(66088)));
+         } = await tr.e(690).then((() => tr(65587)));
```

#### 17. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L148` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L148) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L148)

```diff
-         }] = await Promise.all([Pe.e(691).then((() => Pe(66093))), Pe.e(692).then((() => Pe(66095)))]);
+         }] = await Promise.all([tr.e(691).then((() => tr(65590))), tr.e(692).then((() => tr(65592)))]);
```

#### 18. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L188` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L188) · [Before (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L188)

```diff
-         for (let fe = Pe.length; fe--;) Pe[fe].engine !== ee && (0, Be.d)(49);
+         for (let sr = tr.length; sr--;) tr[sr].engine !== rr && (0, pr.e)(49);
```

#### 19. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L223` → after: `L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L223) · [Before (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L223)

```diff
-   55338: (ee, Me, Pe) => {
+   54946: (rr, Lr, tr) => {
```

#### 20. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L226-L227` → after: `L226-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L226-L227) · [Before (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L226-L227)

```diff
-       h: () => Ee,
-       k: () => Be
+       g: () => Kr,
+       i: () => pr
```

#### 21. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L234` → after: `L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L234) · [Before (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L234)

```diff
-   55394: (ee, Me, Pe) => {
+   54999: (rr, Lr, tr) => {
```

#### 22. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L273` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L273) · [Before (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L273)

```diff
-   55387: (ee, Me, Pe) => {
+   54985: (rr, Lr, tr) => {
```

#### 23. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L275` → after: `L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L275) · [Before (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L275)

```diff
-       b: () => Ee,
+       e: () => Kr,
```

#### 24. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L279` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L279) · [Before (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L279)

```diff
-     var Be = Pe(55338);
+     var pr = tr(54946);
```

#### 25. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L317` → after: `L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L317) · [Before (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L317)

```diff
-         usage: Be.k.RENDER_ATTACHMENT | Be.k.TEXTURE_BINDING | Be.k.COPY_SRC | Be.k.COPY_DST
+         usage: pr.i.RENDER_ATTACHMENT | pr.i.TEXTURE_BINDING | pr.i.COPY_SRC | pr.i.COPY_DST
```

#### 26. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L326` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L326) · [Before (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L326)

```diff
-         usage: Be.k.RENDER_ATTACHMENT | Be.k.TEXTURE_BINDING
+         usage: pr.i.RENDER_ATTACHMENT | pr.i.TEXTURE_BINDING
```

#### 27. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L342` → after: `L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L342) · [Before (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L342)

```diff
-   55403: (ee, Me, Pe) => {
+   55013: (rr, Lr, tr) => {
```

#### 28. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L352` → after: `L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L352) · [Before (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L352)

```diff
-   55412: (ee, Me, Pe) => {
+   55017: (rr, Lr, tr) => {
```

#### 29. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L358` → after: `L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L358) · [Before (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L358)

```diff
-   55336: (ee, Me, Pe) => {
+   54943: (rr, Lr, tr) => {
```

#### 30. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L360` → after: `L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L360) · [Before (L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L360)

```diff
-       d: () => fe
+       e: () => sr
```

#### 31. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L366` → after: `L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L366) · [Before (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L366)

```diff
-       const Ee = new Error(Be?.(ee, Pe) ?? `#${ee}`);
+       const Kr = new Error(pr?.(rr, tr) ?? `#${rr}`);
```

#### 32. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L370` → after: `L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L370) · [Before (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L370)

```diff
-   55365: (ee, Me, Pe) => {
+   54969: (rr, Lr, tr) => {
```

#### 33. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L372` → after: `L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L372) · [Before (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L372)

```diff
-       d: () => fe
+       e: () => sr
```

#### 34. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L374` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L374) · [Before (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L374)

```diff
-     var Be = Pe(55350);
+     var pr = tr(54955);
```

#### 35. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L381-L382` → after: `L381-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L381-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L381-L382) · [Before (L381-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L381-L382)

```diff
-         Ne = void 0 !== Pe || 0 !== fe || 32 !== Ee ? `${Pe??""}:${fe}:${Ee}` : "";
-       return (0, Be.d)(ee, Me, Ne)
+         Cr = void 0 !== tr || 0 !== sr || 32 !== Kr ? `${tr??""}:${sr}:${Kr}` : "";
+       return (0, pr.e)(rr, Lr, Cr)
```

#### 36. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L385` → after: `L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L385) · [Before (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L385)

```diff
-   55347: (ee, Me, Pe) => {
+   54953: (rr, Lr, tr) => {
```

#### 37. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L387` → after: `L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L387) · [Before (L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L387)

```diff
-       b: () => Ee
+       e: () => Kr
```

#### 38. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L400` → after: `L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L400) · [Before (L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L400)

```diff
-   55350: (ee, Me, Pe) => {
+   54955: (rr, Lr, tr) => {
```

#### 39. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L402` → after: `L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L402) · [Before (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L402)

```diff
-       d: () => Qe
+       e: () => br
```

#### 40. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L427` → after: `L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L427) · [Before (L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L427)

```diff
-         Fe += `:${Me[ee]??Ne[ee]}`
+         kr += `:${Lr[rr]??Cr[rr]}`
```

#### 41. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L433` → after: `L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L433) · [Before (L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L433)

```diff
-   55401: (ee, Me, Pe) => {
+   55007: (rr, Lr, tr) => {
```

#### 42. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L435-L436` → after: `L435-L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L435-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L435-L436) · [Before (L435-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L435-L436)

```diff
-       d: () => ye,
-       h: () => We
+       c: () => Wr,
+       g: () => Or
```

#### 43. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L438-L439` → after: `L438-L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L438-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L438-L439) · [Before (L438-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L438-L439)

```diff
-     var Be = Pe(55387),
-       fe = Pe(55381);
+     var pr = tr(54985),
+       sr = tr(54981);
```

#### 44. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L449` → after: `L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L449) · [Before (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L449)

```diff
-     var Ne = Pe(55403);
+     var Cr = tr(55013);
```

#### 45. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L478` → after: `L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L478) · [Before (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L478)

```diff
-     var Ke = Pe(55338);
+     var Nr = tr(54946);
```

#### 46. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L488` → after: `L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L488) · [Before (L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L488)

```diff
-     var ie = Pe(55394),
+     var qr = tr(54999),
```

#### 47. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L496` → after: `L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L496) · [Before (L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L496)

```diff
-         label: "PO",
+         label: "Se",
```

#### 48. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L499` → after: `L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L499) · [Before (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L499)

```diff
-           visibility: Ke.h.VERTEX | Ke.h.FRAGMENT,
+           visibility: Nr.g.VERTEX | Nr.g.FRAGMENT,
```

#### 49. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L505` → after: `L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L505) · [Before (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L505)

```diff
-           visibility: Ke.h.FRAGMENT,
+           visibility: Nr.g.FRAGMENT,
```

#### 50. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L523` → after: `L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L523) · [Before (L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L523)

```diff
-     var Re = Pe(55412),
+     var Zr = tr(55017),
```

#### 51. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L525` → after: `L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L525) · [Before (L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L525)

```diff
-       Ze = new Ne.e(ue.buffer);
+       wr = new Cr.b(vr.buffer);
```

#### 52. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L549` → after: `L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L549) · [Before (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L549)

```diff
-       const Ee = new Ne.e(Be / 4);
+       const Kr = new Cr.b(pr / 4);
```

#### 53. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L553` → after: `L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L553) · [Before (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L553)

```diff
-         lq: Se(Me.lights) + (ee._lightFoVersion?.(Me) ?? 0),
+         L_: xr(Lr.lights) + (rr._lightFoVersion?.(Lr) ?? 0),
```

#### 54. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L640` → after: `L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L640) · [Before (L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L640)

```diff
-           PO: Pe,
+           Se: tr,
```

#### 55. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L647` → after: `L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L647) · [Before (L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L647)

```diff
-           _suData: new Ne.e(92),
+           _suData: new Cr.b(92),
```

#### 56. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L660` → after: `L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L660) · [Before (L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L660)

```diff
-             const Be = ee.PO;
+             const pr = rr.Se;
```

#### 57. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L662` → after: `L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L662) · [Before (L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L662)

```diff
-               const Be = ee.PO;
+               const pr = rr.Se;
```

#### 58. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L671` → after: `L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L671) · [Before (L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L671)

```diff
-                 Be === Pe.lq && fe === Pe._listVersion && Me.lights.length === Pe._lightCount || (Pe.lq = Be, Pe._listVersion = fe, Pe._lightCount = Me.lights.length, re(Pe._scratch, Me.lights), ee._applyLightFoOffset?.(Pe._scratch, Me), ee._device.queue.writeBuffer(Pe._buffer, 0 … [truncated]
+                 pr === tr.L_ && sr === tr._listVersion && Lr.lights.length === tr._lightCount || (tr.L_ = pr, tr._listVersion = sr, tr._lightCount = Lr.lights.length, jr(tr._scratch, Lr.lights), rr._applyLightFoOffset?.(tr._scratch, Lr), rr._device.queue.writeBuffer(tr._buffer, 0 … [truncated]
```

#### 59. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L691` → after: `L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L691) · [Before (L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L691)

```diff
-               })(ee, Me, Be, Ee), fe.Ree = Ee, ee._batchState?._reset(), Xe(ee._opaqueBindings, fe), Xe(ee._directBindings, fe), Xe(ee._transparentBindings, fe), ee._batchState?._flush(Me),
+               })(rr, Lr, pr, Kr), sr.Trr = Kr, rr._batchState?._reset(), nr(rr._opaqueBindings, sr), nr(rr._directBindings, sr), nr(rr._transparentBindings, sr), rr._batchState?._flush(Lr),
```

#### 60. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L741` → after: `L741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L741) · [Before (L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L741)

```diff
-         ge = ve(Me, ee.PO._renderableVersion);
+         Sr = fr(Lr, rr.Se._renderableVersion);
```

#### 61. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L787` → after: `L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L787) · [Before (L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L787)

```diff
-         Ne = ee.PO,
+         Cr = rr.Se,
```

#### 62. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L799` → after: `L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L799) · [Before (L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L799)

```diff
-         }(Me, Be.cam ?? Ne.camera, Ee._width, Ee._height), Me.setBindGroup(0, ge), ee._lastVis !== fe.c || !Fe.length) {
+         }(Lr, pr.cam ?? Cr.camera, Kr._width, Kr._height), Lr.setBindGroup(0, Sr), rr._lastVis !== sr.d || !kr.length) {
```

#### 63. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L806` → after: `L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L806) · [Before (L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L806)

```diff
-         Be.setBindGroup(0, ge), le(Be, Qe, Pe), Fe[0] = Be.finish(), ee._lastVis = fe.c
+         pr.setBindGroup(0, Sr), Dr(pr, br, tr), kr[0] = pr.finish(), rr._lastVis = sr.d
```

#### 64. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L814` → after: `L814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L814) · [Before (L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L814)

```diff
-       const Be = Ie(Me, ee.PO)._buffer;
+       const pr = gr(Lr, rr.Se)._buffer;
```

#### 65. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L885` → after: `L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L885) · [Before (L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L885)

```diff
-       return Pe.e(696).then((() => Pe(66117))).then((Me => {
+       return tr.e(696).then((() => tr(65609))).then((Lr => {
```

#### 66. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L900` → after: `L900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L900) · [Before (L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L900)

```diff
-           _kind: "PO",
+           _kind: "Se",
```

#### 67. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L978` → after: `L978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L978) · [Before (L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L978)

```diff
-           Ee = Me ? (0, Be.b)({
+           Kr = Lr ? (0, pr.e)({
```

#### 68. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L985` → after: `L985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L985) · [Before (L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L985)

```diff
-           Qe = Me ? void 0 : (0, Be.b)({
+           br = Lr ? void 0 : (0, pr.e)({
```

#### 69. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L994` → after: `L994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L994) · [Before (L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L994)

```diff
-           name: "PO",
+           name: "Se",
```

#### 70. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L1014` → after: `L1014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR1014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L1014) · [Before (L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L1014)

```diff
-       (0, fe.h)(Be, Me) || (await Le(ee), Me._renderables.sort(Ye), await Promise.all(Me._frameGraph._tasks.map((ee => ee._preload?.()))), Ce && await Ce(Me), Me._frameGraph.build(), Be._renderingContexts[0] && (await Pe.e(694).then((() => Pe(66101)))).configureSwapchainOverlaySc … [truncated]
+       (0, sr.i)(pr, Lr) || (await Pr(rr), Lr._renderables.sort(Ar), await Promise.all(Lr._frameGraph._tasks.map((rr => rr._preload?.()))), or && await or(Lr), Lr._frameGraph.build(), pr._renderingContexts[0] && (await tr.e(694).then((() => tr(65601)))).configureSwapchainOverlaySc … [truncated]
```

#### 71. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L1018` → after: `L1018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR1018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L1018) · [Before (L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L1018)

```diff
-   55377: (ee, Me, Pe) => {
+   54977: (rr, Lr, tr) => {
```

#### 72. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L1020-L1021` → after: `L1020-L1021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR1020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L1020-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L1020-L1021) · [Before (L1020-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L1020-L1021)

```diff
-       d: () => ge,
-       h: () => Ue
+       b: () => Sr,
+       d: () => Rr
```

#### 73. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L1023-L1028` → after: `L1023-L1028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR1023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L1023-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L1023-L1028) · [Before (L1023-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L1023-L1028)

```diff
-     var Be = Pe(55336),
-       fe = Pe(55338),
-       Ee = Pe(55347),
-       Ne = Pe(55350),
-       Qe = Pe(55355),
-       Fe = Pe(55363);
+     var pr = tr(54943),
+       sr = tr(54946),
+       Kr = tr(54953),
+       Cr = tr(54955),
+       br = tr(54959),
+       kr = tr(54962);
```

#### 74. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L1032` → after: `L1032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR1032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L1032) · [Before (L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L1032)

```diff
-       (Me < 1 || Pe < 1) && (0, Be.d)(676, Me, Pe);
+       (Lr < 1 || tr < 1) && (0, pr.e)(676, Lr, tr);
```

#### 75. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L1036` → after: `L1036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR1036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L1036) · [Before (L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L1036)

```diff
-         ke = Ue ? (0, Fe.b)(Me, Pe) : 1,
+         yr = Rr ? (0, kr.c)(Lr, tr) : 1,
```

#### 76. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L1044` → after: `L1044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR1044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L1044) · [Before (L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L1044)

```diff
-           usage: fe.k.TEXTURE_BINDING | fe.k.COPY_DST | fe.k.RENDER_ATTACHMENT
+           usage: sr.i.TEXTURE_BINDING | sr.i.COPY_DST | sr.i.RENDER_ATTACHMENT
```

#### 77. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L1053` → after: `L1053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR1053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L1053) · [Before (L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L1053)

```diff
-         me = (0, Ne.d)(ee, de),
+         ar = (0, Cr.e)(rr, Br),
```

#### 78. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L1061` → after: `L1061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR1061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L1061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L1061) · [Before (L1061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L1061)

```diff
-       return (0, Ee.b)(Oe), ee._dlr && ee._dlr.t(Oe, {
+       return (0, Kr.e)(er), rr._dlr && rr._dlr.t(er, {
```

#### 79. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L1089` → after: `L1089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR1089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L1089) · [Before (L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L1089)

```diff
-   55370: (ee, Me, Pe) => {
+   54973: (rr, Lr, tr) => {
```

#### 80. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L1091` → after: `L1091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR1091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L1091) · [Before (L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L1091)

```diff
-       b: () => Fe
+       e: () => kr
```

#### 81. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L1093-L1097` → after: `L1093-L1097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR1093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L1093-L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L1093-L1097) · [Before (L1093-L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L1093-L1097)

```diff
-     var Be = Pe(55336),
-       fe = Pe(55338),
-       Ee = Pe(55347),
-       Ne = Pe(55350),
-       Qe = Pe(55363);
+     var pr = tr(54943),
+       sr = tr(54946),
+       Kr = tr(54953),
+       Cr = tr(54955),
+       br = tr(54962);
```

#### 82. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L1113` → after: `L1113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR1113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L1113) · [Before (L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L1113)

```diff
-         if (!Number.isInteger(Pe) || Pe < 1) throw new TypeError(`createTexture2DFromExternalImage: maxDimension must be a positive integer (got ${Pe})`);
+         if (!Number.isInteger(tr) || tr < 1) throw new TypeError(`createTexture2DFromExternalImage: maxDimension must be a positive integer (got ${tr})`);
```

#### 83. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L1133-L1134` → after: `L1133-L1134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR1133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L1133-L1134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L1133-L1134) · [Before (L1133-L1134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L1133-L1134)

```diff
-           Se = ie ? (0, Qe.b)(Ke, ke) : 1,
-           re = Se > 1 ? (await Promise.resolve().then((() => Pe(55355)))).generateMipmaps : null,
+           xr = qr ? (0, br.c)(Nr, yr) : 1,
+           jr = xr > 1 ? (await Promise.resolve().then((() => tr(54959)))).generateMipmaps : null,
```

#### 84. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L1156` → after: `L1156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR1156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L1156) · [Before (L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L1156)

```diff
-                 usage: fe.k.TEXTURE_BINDING | fe.k.COPY_DST | fe.k.RENDER_ATTACHMENT
+                 usage: sr.i.TEXTURE_BINDING | sr.i.COPY_DST | sr.i.RENDER_ATTACHMENT
```

#### 85. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L1167` → after: `L1167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR1167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L1167) · [Before (L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L1167)

```diff
-               }), re && re(ee, Pe), Ee = (0, Ne.d)(ee, Ie)
+               }), jr && jr(rr, tr), Kr = (0, Cr.e)(rr, gr)
```

#### 86. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L1174` → after: `L1174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR1174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L1174) · [Before (L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L1174)

```diff
-             if (ge) throw new Error(`createTexture2DFromExternalImage: GPU upload failed: ${ge.message}`, {
+             if (Sr) throw new Error(`createTexture2DFromExternalImage: GPU upload failed: ${Sr.message}`, {
```

#### 87. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L1178` → after: `L1178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR1178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L1178) · [Before (L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L1178)

```diff
-             return Ue && Ee || (0, Be.d)(677), {
+             return Rr && Kr || (0, pr.e)(677), {
```

#### 88. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L1186` → after: `L1186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR1186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L1186) · [Before (L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L1186)

```diff
-         return (0, Ee.b)(ve), ve
+         return (0, Kr.e)(fr), fr
```

#### 89. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L1194` → after: `L1194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR1194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L1194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L1194) · [Before (L1194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L1194)

```diff
-   55355: (ee, Me, Pe) => {
+   54959: (rr, Lr, tr) => {
```

#### 90. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L1199-L1200` → after: `L1199-L1200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR1199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L1199-L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L1199-L1200) · [Before (L1199-L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L1199-L1200)

```diff
-     var Be = Pe(55338),
-       fe = Pe(55350),
+     var pr = tr(54946),
+       sr = tr(54955),
```

#### 91. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L1217` → after: `L1217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR1217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L1217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L1217) · [Before (L1217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L1217)

```diff
-         return (0, fe.d)(ee, Ee)
+         return (0, sr.e)(rr, Kr)
```

#### 92. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L1221` → after: `L1221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR1221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L1221) · [Before (L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L1221)

```diff
-           visibility: Be.h.FRAGMENT,
+           visibility: pr.g.FRAGMENT,
```

#### 93. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L1227` → after: `L1227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR1227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L1227) · [Before (L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L1227)

```diff
-           visibility: Be.h.FRAGMENT,
+           visibility: pr.g.FRAGMENT,
```

#### 94. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L1309` → after: `L1309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR1309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L1309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L1309) · [Before (L1309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L1309)

```diff
-   55363: (ee, Me, Pe) => {
+   54962: (rr, Lr, tr) => {
```

#### 95. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L1314` → after: `L1314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR1314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L1314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L1314) · [Before (L1314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L1314)

```diff
-       b: () => Be
+       c: () => pr
```

#### 96. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L1317` → after: `L1317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR1317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L1317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L1317) · [Before (L1317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L1317)

```diff
-   55329: (ee, Me, Pe) => {
+   54940: (rr, Lr, tr) => {
```

#### 97. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L1319-L1320` → after: `L1319-L1320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR1319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L1319-L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L1319-L1320) · [Before (L1319-L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L1319-L1320)

```diff
-       d: () => ge,
-       g: () => Ue
+       e: () => Sr,
+       h: () => Rr
```

#### 98. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L1322-L1327` → after: `L1322-L1327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR1322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L1322-L1327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L1322-L1327) · [Before (L1322-L1327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L1322-L1327)

```diff
-     var Be = Pe(55336),
-       fe = Pe(55338),
-       Ee = Pe(55347),
-       Ne = Pe(55350),
-       Qe = Pe(55355),
-       Fe = Pe(55363);
+     var pr = tr(54943),
+       sr = tr(54946),
+       Kr = tr(54953),
+       Cr = tr(54955),
+       br = tr(54959),
+       kr = tr(54962);
```

#### 99. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L1331` → after: `L1331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR1331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L1331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L1331) · [Before (L1331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L1331)

```diff
-       (Me < 1 || Pe < 1 || Qe < 1) && (0, Be.d)(722, Me, Pe, Qe);
+       (Lr < 1 || tr < 1 || br < 1) && (0, pr.e)(722, Lr, tr, br);
```

#### 100. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L1343-L1344` → after: `L1343-L1344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR1343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L1343-L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L1343-L1344) · [Before (L1343-L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L1343-L1344)

```diff
-           mipLevelCount: Ke ? (0, Fe.b)(Me, Pe) : 1,
-           usage: fe.k.TEXTURE_BINDING | fe.k.COPY_DST | fe.k.RENDER_ATTACHMENT
+           mipLevelCount: Nr ? (0, kr.c)(Lr, tr) : 1,
+           usage: sr.i.TEXTURE_BINDING | sr.i.COPY_DST | sr.i.RENDER_ATTACHMENT
```

#### 101. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L1346` → after: `L1346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR1346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L1346) · [Before (L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L1346)

```diff
-         de = (0, Ne.d)(ee, {
+         Br = (0, Cr.e)(rr, {
```

#### 102. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L1363` → after: `L1363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR1363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L1363) · [Before (L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L1363)

```diff
-       return (0, Ee.b)(me), me
+       return (0, Kr.e)(ar), ar
```

#### 103. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L1368` → after: `L1368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR1368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/639.js#L1368) · [Before (L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/639.js#L1368)

```diff
-       (Pe < 0 || Pe >= Me.layers || (0 | Pe) !== Pe) && (0, Be.d)(723, Me.layers, Pe);
+       (tr < 0 || tr >= Lr.layers || (0 | tr) !== tr) && (0, pr.e)(723, Lr.layers, tr);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/640.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/640.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-8f99c07630e4260bdaee5cdc7f2702c3fff063dd16b02acf4bc09a640f256598)

#### 1. `bundles/bloxd.io/chunks/js/640.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-8f99c07630e4260bdaee5cdc7f2702c3fff063dd16b02acf4bc09a640f256598R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-8f99c07630e4260bdaee5cdc7f2702c3fff063dd16b02acf4bc09a640f256598) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/640.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/640.js#L4)

```diff
-   55434: (ee, Me, Pe) => {
+   55037: (rr, Lr, tr) => {
```

#### 2. `bundles/bloxd.io/chunks/js/640.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-8f99c07630e4260bdaee5cdc7f2702c3fff063dd16b02acf4bc09a640f256598R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-8f99c07630e4260bdaee5cdc7f2702c3fff063dd16b02acf4bc09a640f256598) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/640.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/640.js#L6)

```diff
-       b: () => ge
+       d: () => Sr
```

#### 3. `bundles/bloxd.io/chunks/js/640.js` (Changed code · before: `L8-L12` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-8f99c07630e4260bdaee5cdc7f2702c3fff063dd16b02acf4bc09a640f256598R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-8f99c07630e4260bdaee5cdc7f2702c3fff063dd16b02acf4bc09a640f256598) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/640.js#L8-L12) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/640.js#L8-L12)

```diff
-     var Be = Pe(39549),
-       fe = Pe(39582),
-       Ee = Pe(42996),
-       Ne = Pe(39558),
-       Qe = Pe(39674);
+     var pr = tr(39282),
+       sr = tr(39319),
+       Kr = tr(42762),
+       Cr = tr(39287),
+       br = tr(39406);
```

#### 4. `bundles/bloxd.io/chunks/js/640.js` (Changed code · before: `L24` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-8f99c07630e4260bdaee5cdc7f2702c3fff063dd16b02acf4bc09a640f256598R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-8f99c07630e4260bdaee5cdc7f2702c3fff063dd16b02acf4bc09a640f256598) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/640.js#L24) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/640.js#L24)

```diff
-         ee.oW()?.xd().flushFramebuffer();
+         rr.rM()?.zB().flushFramebuffer();
```

#### 5. `bundles/bloxd.io/chunks/js/640.js` (Changed code · before: `L67` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-8f99c07630e4260bdaee5cdc7f2702c3fff063dd16b02acf4bc09a640f256598R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-8f99c07630e4260bdaee5cdc7f2702c3fff063dd16b02acf4bc09a640f256598) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/640.js#L67) · [Before (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/640.js#L67)

```diff
-         const fe = ee instanceof Float32Array ? ee : Float32Array.from(ee),
+         const sr = rr instanceof Float32Array ? rr : Float32Array.from(rr),
```

#### 6. `bundles/bloxd.io/chunks/js/640.js` (Changed code · before: `L126` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-8f99c07630e4260bdaee5cdc7f2702c3fff063dd16b02acf4bc09a640f256598R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-8f99c07630e4260bdaee5cdc7f2702c3fff063dd16b02acf4bc09a640f256598) · [After (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/640.js#L126) · [Before (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/640.js#L126)

```diff
-               isNaN(Re) && (Re = 0), isNaN(ue) && (ue = 0), isNaN(Ze) && (Ze = 0), 0 === ee.type && (Re /= 255, ue /= 255, Ze /= 255), ee.gammaSpace && (Re = Math.pow((0, fe.Clamp)(Re), Ne.i), ue = Math.pow((0, fe.Clamp)(ue), Ne.i), Ze = Math.pow((0, fe.Clamp)(Ze), Ne.i));
+               isNaN(Zr) && (Zr = 0), isNaN(vr) && (vr = 0), isNaN(wr) && (wr = 0), 0 === rr.type && (Zr /= 255, vr /= 255, wr /= 255), rr.gammaSpace && (Zr = Math.pow((0, sr.Clamp)(Zr), Cr.f), vr = Math.pow((0, sr.Clamp)(vr), Cr.f), wr = Math.pow((0, sr.Clamp)(wr), Cr.f));
```

#### 7. `bundles/bloxd.io/chunks/js/640.js` (Changed code · before: `L135` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-8f99c07630e4260bdaee5cdc7f2702c3fff063dd16b02acf4bc09a640f256598R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-8f99c07630e4260bdaee5cdc7f2702c3fff063dd16b02acf4bc09a640f256598) · [After (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/640.js#L135) · [Before (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/640.js#L135)

```diff
-               const re = new Qe.b(Re, ue, Ze);
+               const jr = new br.d(Zr, vr, wr);
```

#### 8. `bundles/bloxd.io/chunks/js/640.js` (Changed code · before: `L142` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-8f99c07630e4260bdaee5cdc7f2702c3fff063dd16b02acf4bc09a640f256598R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-8f99c07630e4260bdaee5cdc7f2702c3fff063dd16b02acf4bc09a640f256598) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/640.js#L142) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/640.js#L142)

```diff
-         return Be.scaleInPlace(ie), Be.convertIncidentRadianceToIrradiance(), Be.convertIrradianceToLambertianRadiance(), Ee.h.FromHarmonics(Be)
+         return pr.scaleInPlace(qr), pr.convertIncidentRadianceToIrradiance(), pr.convertIrradianceToLambertianRadiance(), Kr.i.FromHarmonics(pr)
```

#### 9. `bundles/bloxd.io/chunks/js/640.js` (Changed code · before: `L145` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-8f99c07630e4260bdaee5cdc7f2702c3fff063dd16b02acf4bc09a640f256598R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-8f99c07630e4260bdaee5cdc7f2702c3fff063dd16b02acf4bc09a640f256598) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/640.js#L145) · [Before (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/640.js#L145)

```diff
-     ge._FileFaces = [new Fe("right", new Be.v(1, 0, 0), new Be.v(0, 0, -1), new Be.v(0, -1, 0)), new Fe("left", new Be.v(-1, 0, 0), new Be.v(0, 0, 1), new Be.v(0, -1, 0)), new Fe("up", new Be.v(0, 1, 0), new Be.v(1, 0, 0), new Be.v(0, 0, 1)), new Fe("down", new Be.v(0, -1, 0), ne … [truncated]
+     Sr._FileFaces = [new kr("right", new pr.r(1, 0, 0), new pr.r(0, 0, -1), new pr.r(0, -1, 0)), new kr("left", new pr.r(-1, 0, 0), new pr.r(0, 0, 1), new pr.r(0, -1, 0)), new kr("up", new pr.r(0, 1, 0), new pr.r(1, 0, 0), new pr.r(0, 0, 1)), new kr("down", new pr.r(0, -1, 0), ne … [truncated]
```

#### 10. `bundles/bloxd.io/chunks/js/640.js` (Changed code · before: `L147` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-8f99c07630e4260bdaee5cdc7f2702c3fff063dd16b02acf4bc09a640f256598R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-8f99c07630e4260bdaee5cdc7f2702c3fff063dd16b02acf4bc09a640f256598) · [After (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/640.js#L147) · [Before (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/640.js#L147)

```diff
-   55431: (ee, Me, Pe) => {
+   55034: (rr, Lr, tr) => {
```

#### 11. `bundles/bloxd.io/chunks/js/640.js` (Changed code · before: `L151-L154` → after: `L151-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-8f99c07630e4260bdaee5cdc7f2702c3fff063dd16b02acf4bc09a640f256598R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-8f99c07630e4260bdaee5cdc7f2702c3fff063dd16b02acf4bc09a640f256598) · [After (L151-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/640.js#L151-L154) · [Before (L151-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/640.js#L151-L154)

```diff
-     var Be = Pe(39582),
-       fe = Pe(41287),
-       Ee = Pe(55434),
-       Ne = Pe(43083);
+     var pr = tr(39319),
+       sr = tr(41029),
+       Kr = tr(55037),
+       Cr = tr(42839);
```

#### 12. `bundles/bloxd.io/chunks/js/640.js` (Changed code · before: `L181` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-8f99c07630e4260bdaee5cdc7f2702c3fff063dd16b02acf4bc09a640f256598R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-8f99c07630e4260bdaee5cdc7f2702c3fff063dd16b02acf4bc09a640f256598) · [After (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/640.js#L181) · [Before (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/640.js#L181)

```diff
-           case ie:
+           case qr:
```

#### 13. `bundles/bloxd.io/chunks/js/640.js` (Changed code · before: `L211` → after: `L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-8f99c07630e4260bdaee5cdc7f2702c3fff063dd16b02acf4bc09a640f256598R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-8f99c07630e4260bdaee5cdc7f2702c3fff063dd16b02acf4bc09a640f256598) · [After (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/640.js#L211) · [Before (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/640.js#L211)

```diff
-             Qe[ge] = (0, Ne.c)(Fe[Pe]), Qe[ge + 1] = (0, Ne.c)(Fe[Pe + 1]), Qe[ge + 2] = (0, Ne.c)(Fe[Pe + 2]), de.StoreLODInAlphaChannel ? Qe[ge + 3] = Ee : Qe[ge + 3] = (0, Ne.c)(Fe[Pe + 3]), ge += 4
+             br[Sr] = (0, Cr.c)(kr[tr]), br[Sr + 1] = (0, Cr.c)(kr[tr + 1]), br[Sr + 2] = (0, Cr.c)(kr[tr + 2]), Br.StoreLODInAlphaChannel ? br[Sr + 3] = Kr : br[Sr + 3] = (0, Cr.c)(kr[tr + 3]), Sr += 4
```

#### 14. `bundles/bloxd.io/chunks/js/640.js` (Changed code · before: `L223` → after: `L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-8f99c07630e4260bdaee5cdc7f2702c3fff063dd16b02acf4bc09a640f256598R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-8f99c07630e4260bdaee5cdc7f2702c3fff063dd16b02acf4bc09a640f256598) · [After (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/640.js#L223) · [Before (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/640.js#L223)

```diff
-               Qe[ge] = Fe[Be], Qe[ge + 1] = Fe[Be + 1], Qe[ge + 2] = Fe[Be + 2], Qe[ge + 3] = (0, Ne.h)(Ee), ge += 4
+               br[Sr] = kr[pr], br[Sr + 1] = kr[pr + 1], br[Sr + 2] = kr[pr + 2], br[Sr + 3] = (0, Cr.i)(Kr), Sr += 4
```

#### 15. `bundles/bloxd.io/chunks/js/640.js` (Changed code · before: `L248` → after: `L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-8f99c07630e4260bdaee5cdc7f2702c3fff063dd16b02acf4bc09a640f256598R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-8f99c07630e4260bdaee5cdc7f2702c3fff063dd16b02acf4bc09a640f256598) · [After (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/640.js#L248) · [Before (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/640.js#L248)

```diff
-           for (let Me = 0; Me < ee; Me++) Qe[ge] = (0, Ne.h)(Fe[ge]), Qe[ge + 1] = (0, Ne.h)(Fe[ge + 1]), Qe[ge + 2] = (0, Ne.h)(Fe[ge + 2]), de.StoreLODInAlphaChannel ? Qe[ge + 3] = (0, Ne.h)(Ee) : Qe[ge + 3] = (0, Ne.h)(Fe[ge + 3]), ge += 4;
+           for (let Lr = 0; Lr < rr; Lr++) br[Sr] = (0, Cr.i)(kr[Sr]), br[Sr + 1] = (0, Cr.i)(kr[Sr + 1]), br[Sr + 2] = (0, Cr.i)(kr[Sr + 2]), Br.StoreLODInAlphaChannel ? br[Sr + 3] = (0, Cr.i)(Kr) : br[Sr + 3] = (0, Cr.i)(kr[Sr + 3]), Sr += 4;
```

#### 16. `bundles/bloxd.io/chunks/js/640.js` (Changed code · before: `L258` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-8f99c07630e4260bdaee5cdc7f2702c3fff063dd16b02acf4bc09a640f256598R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-8f99c07630e4260bdaee5cdc7f2702c3fff063dd16b02acf4bc09a640f256598) · [After (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/640.js#L258) · [Before (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/640.js#L258)

```diff
-             Qe[ge] = 255 * (0, Be.Clamp)(Fe[Pe]), Qe[ge + 1] = 255 * (0, Be.Clamp)(Fe[Pe + 1]), Qe[ge + 2] = 255 * (0, Be.Clamp)(Fe[Pe + 2]), de.StoreLODInAlphaChannel ? Qe[ge + 3] = Ne : Qe[ge + 3] = 255 * (0, Be.Clamp)(Fe[Pe + 3]), ge += 4
+             br[Sr] = 255 * (0, pr.Clamp)(kr[tr]), br[Sr + 1] = 255 * (0, pr.Clamp)(kr[tr + 1]), br[Sr + 2] = 255 * (0, pr.Clamp)(kr[tr + 2]), Br.StoreLODInAlphaChannel ? br[Sr + 3] = Cr : br[Sr + 3] = 255 * (0, pr.Clamp)(kr[tr + 3]), Sr += 4
```

#### 17. `bundles/bloxd.io/chunks/js/640.js` (Changed code · before: `L269` → after: `L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-8f99c07630e4260bdaee5cdc7f2702c3fff063dd16b02acf4bc09a640f256598R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-8f99c07630e4260bdaee5cdc7f2702c3fff063dd16b02acf4bc09a640f256598) · [After (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/640.js#L269) · [Before (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/640.js#L269)

```diff
-             Fe[Ue] = 255 * (0, Be.Clamp)((0, Ne.c)(ge[Pe])), Fe[Ue + 1] = 255 * (0, Be.Clamp)((0, Ne.c)(ge[Pe + 1])), Fe[Ue + 2] = 255 * (0, Be.Clamp)((0, Ne.c)(ge[Pe + 2])), de.StoreLODInAlphaChannel ? Fe[Ue + 3] = Qe : Fe[Ue + 3] = 255 * (0, Be.Clamp)((0, Ne.c)(ge[Pe + 3])), Ue … [truncated]
+             kr[Rr] = 255 * (0, pr.Clamp)((0, Cr.c)(Sr[tr])), kr[Rr + 1] = 255 * (0, pr.Clamp)((0, Cr.c)(Sr[tr + 1])), kr[Rr + 2] = 255 * (0, pr.Clamp)((0, Cr.c)(Sr[tr + 2])), Br.StoreLODInAlphaChannel ? kr[Rr + 3] = br : kr[Rr + 3] = 255 * (0, pr.Clamp)((0, Cr.c)(Sr[tr + 3])), Rr … [truncated]
```

#### 18. `bundles/bloxd.io/chunks/js/640.js` (Changed code · before: `L321-L323` → after: `L321-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-8f99c07630e4260bdaee5cdc7f2702c3fff063dd16b02acf4bc09a640f256598R321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-8f99c07630e4260bdaee5cdc7f2702c3fff063dd16b02acf4bc09a640f256598) · [After (L321-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/640.js#L321-L323) · [Before (L321-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/640.js#L321-L323)

```diff
-         if (542327876 !== Ze[0]) return void fe.d.Error("Invalid magic number in DDS header");
-         if (!Be.isFourCC && !Be.isRGB && !Be.isLuminance) return void fe.d.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
-         if (Be.isCompressed && !ue) return void fe.d.Error("Compressed textures are not supported on this platform.");
+         if (542327876 !== wr[0]) return void sr.b.Error("Invalid magic number in DDS header");
+         if (!pr.isFourCC && !pr.isRGB && !pr.isLuminance) return void sr.b.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
+         if (pr.isCompressed && !vr) return void sr.b.Error("Compressed textures are not supported on this platform.");
```

#### 19. `bundles/bloxd.io/chunks/js/640.js` (Changed code · before: `L328` → after: `L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-8f99c07630e4260bdaee5cdc7f2702c3fff063dd16b02acf4bc09a640f256598R328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-8f99c07630e4260bdaee5cdc7f2702c3fff063dd16b02acf4bc09a640f256598) · [After (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/640.js#L328) · [Before (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/640.js#L328)

```diff
-           case Ue:
+           case Rr:
```

#### 20. `bundles/bloxd.io/chunks/js/640.js` (Changed code · before: `L331` → after: `L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-8f99c07630e4260bdaee5cdc7f2702c3fff063dd16b02acf4bc09a640f256598R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-8f99c07630e4260bdaee5cdc7f2702c3fff063dd16b02acf4bc09a640f256598) · [After (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/640.js#L331) · [Before (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/640.js#L331)

```diff
-           case Ke:
+           case Nr:
```

#### 21. `bundles/bloxd.io/chunks/js/640.js` (Changed code · before: `L334` → after: `L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-8f99c07630e4260bdaee5cdc7f2702c3fff063dd16b02acf4bc09a640f256598R334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-8f99c07630e4260bdaee5cdc7f2702c3fff063dd16b02acf4bc09a640f256598) · [After (L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/640.js#L334) · [Before (L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/640.js#L334)

```diff
-           case ke:
+           case yr:
```

#### 22. `bundles/bloxd.io/chunks/js/640.js` (Changed code · before: `L343` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-8f99c07630e4260bdaee5cdc7f2702c3fff063dd16b02acf4bc09a640f256598R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-8f99c07630e4260bdaee5cdc7f2702c3fff063dd16b02acf4bc09a640f256598) · [After (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/640.js#L343) · [Before (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/640.js#L343)

```diff
-           case ie: {
+           case qr: {
```

#### 23. `bundles/bloxd.io/chunks/js/640.js` (Changed code · before: `L359` → after: `L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-8f99c07630e4260bdaee5cdc7f2702c3fff063dd16b02acf4bc09a640f256598R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-8f99c07630e4260bdaee5cdc7f2702c3fff063dd16b02acf4bc09a640f256598) · [After (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/640.js#L359) · [Before (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/640.js#L359)

```diff
-             return void fe.d.Error(["Unsupported FourCC code:", (Xe = Se, String.fromCharCode(255 & Xe, Xe >> 8 & 255, Xe >> 16 & 255, Xe >> 24 & 255))])
+             return void sr.b.Error(["Unsupported FourCC code:", (nr = xr, String.fromCharCode(255 & nr, nr >> 8 & 255, nr >> 16 & 255, nr >> 24 & 255))])
```

#### 24. `bundles/bloxd.io/chunks/js/640.js` (Changed code · before: `L372` → after: `L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-8f99c07630e4260bdaee5cdc7f2702c3fff063dd16b02acf4bc09a640f256598R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-8f99c07630e4260bdaee5cdc7f2702c3fff063dd16b02acf4bc09a640f256598) · [After (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/640.js#L372) · [Before (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/640.js#L372)

```diff
-               const Ee = -1 === ge ? ne : 0;
+               const Kr = -1 === Sr ? ur : 0;
```

#### 25. `bundles/bloxd.io/chunks/js/640.js` (Changed code · before: `L415` → after: `L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-8f99c07630e4260bdaee5cdc7f2702c3fff063dd16b02acf4bc09a640f256598R415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-8f99c07630e4260bdaee5cdc7f2702c3fff063dd16b02acf4bc09a640f256598) · [After (L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/640.js#L415) · [Before (L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/640.js#L415)

```diff
-         Re && Re.length > 0 ? Be.sphericalPolynomial = Ee.b.ConvertCubeMapToSphericalPolynomial({
+         Zr && Zr.length > 0 ? pr.sphericalPolynomial = Kr.d.ConvertCubeMapToSphericalPolynomial({
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/641.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/641.js` (30 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365)

#### 1. `bundles/bloxd.io/chunks/js/641.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/641.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/641.js#L4)

```diff
-   55448: (ee, Me, Pe) => {
+   55047: (rr, Lr, tr) => {
```

#### 2. `bundles/bloxd.io/chunks/js/641.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/641.js#L8-L9) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/641.js#L8-L9)

```diff
-     var Be = Pe(42996),
-       fe = Pe(55431);
+     var pr = tr(42762),
+       sr = tr(55034);
```

#### 3. `bundles/bloxd.io/chunks/js/641.js` (Changed code · before: `L15` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/641.js#L15) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/641.js#L15)

```diff
-         const Ne = Me.xd();
+         const Cr = Lr.zB();
```

#### 4. `bundles/bloxd.io/chunks/js/641.js` (Changed code · before: `L24` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/641.js#L24) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/641.js#L24)

```diff
-             Qe = fe.DDSTools.GetDDSInfo(Ee), Me.width = Qe.width, Me.height = Qe.height, Pe && (Qe.sphericalPolynomial = new Be.h), Fe = (Qe.isRGB || Qe.isLuminance || Qe.mipmapCount > 1) && Me.generateMipMaps, Ne._unpackFlipY(Qe.isCompressed), fe.DDSTools.UploadDDSLevels(Ne, Me, … [truncated]
+             br = sr.DDSTools.GetDDSInfo(Kr), Lr.width = br.width, Lr.height = br.height, tr && (br.sphericalPolynomial = new pr.i), kr = (br.isRGB || br.isLuminance || br.mipmapCount > 1) && Lr.generateMipMaps, Cr._unpackFlipY(br.isCompressed), sr.DDSTools.UploadDDSLevels(Cr, Lr, … [truncated]
```

#### 5. `bundles/bloxd.io/chunks/js/641.js` (Changed code · before: `L38` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/641.js#L38) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/641.js#L38)

```diff
-           fe.DDSTools.UploadDDSLevels(Me.xd(), Me, ee, Be, Ee, 1)
+           sr.DDSTools.UploadDDSLevels(Lr.zB(), Lr, rr, pr, Kr, 1)
```

#### 6. `bundles/bloxd.io/chunks/js/641.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/641.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/641.js#L43)

```diff
-   55434: (ee, Me, Pe) => {
+   55037: (rr, Lr, tr) => {
```

#### 7. `bundles/bloxd.io/chunks/js/641.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/641.js#L45) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/641.js#L45)

```diff
-       b: () => ge
+       d: () => Sr
```

#### 8. `bundles/bloxd.io/chunks/js/641.js` (Changed code · before: `L47-L51` → after: `L47-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365) · [After (L47-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/641.js#L47-L51) · [Before (L47-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/641.js#L47-L51)

```diff
-     var Be = Pe(39549),
-       fe = Pe(39582),
-       Ee = Pe(42996),
-       Ne = Pe(39558),
-       Qe = Pe(39674);
+     var pr = tr(39282),
+       sr = tr(39319),
+       Kr = tr(42762),
+       Cr = tr(39287),
+       br = tr(39406);
```

#### 9. `bundles/bloxd.io/chunks/js/641.js` (Changed code · before: `L63` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/641.js#L63) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/641.js#L63)

```diff
-         ee.oW()?.xd().flushFramebuffer();
+         rr.rM()?.zB().flushFramebuffer();
```

#### 10. `bundles/bloxd.io/chunks/js/641.js` (Changed code · before: `L106` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365) · [After (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/641.js#L106) · [Before (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/641.js#L106)

```diff
-         const fe = ee instanceof Float32Array ? ee : Float32Array.from(ee),
+         const sr = rr instanceof Float32Array ? rr : Float32Array.from(rr),
```

#### 11. `bundles/bloxd.io/chunks/js/641.js` (Changed code · before: `L165` → after: `L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365) · [After (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/641.js#L165) · [Before (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/641.js#L165)

```diff
-               isNaN(Re) && (Re = 0), isNaN(ue) && (ue = 0), isNaN(Ze) && (Ze = 0), 0 === ee.type && (Re /= 255, ue /= 255, Ze /= 255), ee.gammaSpace && (Re = Math.pow((0, fe.Clamp)(Re), Ne.i), ue = Math.pow((0, fe.Clamp)(ue), Ne.i), Ze = Math.pow((0, fe.Clamp)(Ze), Ne.i));
+               isNaN(Zr) && (Zr = 0), isNaN(vr) && (vr = 0), isNaN(wr) && (wr = 0), 0 === rr.type && (Zr /= 255, vr /= 255, wr /= 255), rr.gammaSpace && (Zr = Math.pow((0, sr.Clamp)(Zr), Cr.f), vr = Math.pow((0, sr.Clamp)(vr), Cr.f), wr = Math.pow((0, sr.Clamp)(wr), Cr.f));
```

#### 12. `bundles/bloxd.io/chunks/js/641.js` (Changed code · before: `L174` → after: `L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365) · [After (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/641.js#L174) · [Before (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/641.js#L174)

```diff
-               const re = new Qe.b(Re, ue, Ze);
+               const jr = new br.d(Zr, vr, wr);
```

#### 13. `bundles/bloxd.io/chunks/js/641.js` (Changed code · before: `L181` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365) · [After (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/641.js#L181) · [Before (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/641.js#L181)

```diff
-         return Be.scaleInPlace(ie), Be.convertIncidentRadianceToIrradiance(), Be.convertIrradianceToLambertianRadiance(), Ee.h.FromHarmonics(Be)
+         return pr.scaleInPlace(qr), pr.convertIncidentRadianceToIrradiance(), pr.convertIrradianceToLambertianRadiance(), Kr.i.FromHarmonics(pr)
```

#### 14. `bundles/bloxd.io/chunks/js/641.js` (Changed code · before: `L184` → after: `L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365) · [After (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/641.js#L184) · [Before (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/641.js#L184)

```diff
-     ge._FileFaces = [new Fe("right", new Be.v(1, 0, 0), new Be.v(0, 0, -1), new Be.v(0, -1, 0)), new Fe("left", new Be.v(-1, 0, 0), new Be.v(0, 0, 1), new Be.v(0, -1, 0)), new Fe("up", new Be.v(0, 1, 0), new Be.v(1, 0, 0), new Be.v(0, 0, 1)), new Fe("down", new Be.v(0, -1, 0), ne … [truncated]
+     Sr._FileFaces = [new kr("right", new pr.r(1, 0, 0), new pr.r(0, 0, -1), new pr.r(0, -1, 0)), new kr("left", new pr.r(-1, 0, 0), new pr.r(0, 0, 1), new pr.r(0, -1, 0)), new kr("up", new pr.r(0, 1, 0), new pr.r(1, 0, 0), new pr.r(0, 0, 1)), new kr("down", new pr.r(0, -1, 0), ne … [truncated]
```

#### 15. `bundles/bloxd.io/chunks/js/641.js` (Changed code · before: `L186` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365) · [After (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/641.js#L186) · [Before (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/641.js#L186)

```diff
-   55431: (ee, Me, Pe) => {
+   55034: (rr, Lr, tr) => {
```

#### 16. `bundles/bloxd.io/chunks/js/641.js` (Changed code · before: `L190-L193` → after: `L190-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365) · [After (L190-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/641.js#L190-L193) · [Before (L190-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/641.js#L190-L193)

```diff
-     var Be = Pe(39582),
-       fe = Pe(41287),
-       Ee = Pe(55434),
-       Ne = Pe(43083);
+     var pr = tr(39319),
+       sr = tr(41029),
+       Kr = tr(55037),
+       Cr = tr(42839);
```

#### 17. `bundles/bloxd.io/chunks/js/641.js` (Changed code · before: `L220` → after: `L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365) · [After (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/641.js#L220) · [Before (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/641.js#L220)

```diff
-           case ie:
+           case qr:
```

#### 18. `bundles/bloxd.io/chunks/js/641.js` (Changed code · before: `L250` → after: `L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365) · [After (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/641.js#L250) · [Before (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/641.js#L250)

```diff
-             Qe[ge] = (0, Ne.c)(Fe[Pe]), Qe[ge + 1] = (0, Ne.c)(Fe[Pe + 1]), Qe[ge + 2] = (0, Ne.c)(Fe[Pe + 2]), de.StoreLODInAlphaChannel ? Qe[ge + 3] = Ee : Qe[ge + 3] = (0, Ne.c)(Fe[Pe + 3]), ge += 4
+             br[Sr] = (0, Cr.c)(kr[tr]), br[Sr + 1] = (0, Cr.c)(kr[tr + 1]), br[Sr + 2] = (0, Cr.c)(kr[tr + 2]), Br.StoreLODInAlphaChannel ? br[Sr + 3] = Kr : br[Sr + 3] = (0, Cr.c)(kr[tr + 3]), Sr += 4
```

#### 19. `bundles/bloxd.io/chunks/js/641.js` (Changed code · before: `L262` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365) · [After (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/641.js#L262) · [Before (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/641.js#L262)

```diff
-               Qe[ge] = Fe[Be], Qe[ge + 1] = Fe[Be + 1], Qe[ge + 2] = Fe[Be + 2], Qe[ge + 3] = (0, Ne.h)(Ee), ge += 4
+               br[Sr] = kr[pr], br[Sr + 1] = kr[pr + 1], br[Sr + 2] = kr[pr + 2], br[Sr + 3] = (0, Cr.i)(Kr), Sr += 4
```

#### 20. `bundles/bloxd.io/chunks/js/641.js` (Changed code · before: `L287` → after: `L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365) · [After (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/641.js#L287) · [Before (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/641.js#L287)

```diff
-           for (let Me = 0; Me < ee; Me++) Qe[ge] = (0, Ne.h)(Fe[ge]), Qe[ge + 1] = (0, Ne.h)(Fe[ge + 1]), Qe[ge + 2] = (0, Ne.h)(Fe[ge + 2]), de.StoreLODInAlphaChannel ? Qe[ge + 3] = (0, Ne.h)(Ee) : Qe[ge + 3] = (0, Ne.h)(Fe[ge + 3]), ge += 4;
+           for (let Lr = 0; Lr < rr; Lr++) br[Sr] = (0, Cr.i)(kr[Sr]), br[Sr + 1] = (0, Cr.i)(kr[Sr + 1]), br[Sr + 2] = (0, Cr.i)(kr[Sr + 2]), Br.StoreLODInAlphaChannel ? br[Sr + 3] = (0, Cr.i)(Kr) : br[Sr + 3] = (0, Cr.i)(kr[Sr + 3]), Sr += 4;
```

#### 21. `bundles/bloxd.io/chunks/js/641.js` (Changed code · before: `L297` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365) · [After (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/641.js#L297) · [Before (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/641.js#L297)

```diff
-             Qe[ge] = 255 * (0, Be.Clamp)(Fe[Pe]), Qe[ge + 1] = 255 * (0, Be.Clamp)(Fe[Pe + 1]), Qe[ge + 2] = 255 * (0, Be.Clamp)(Fe[Pe + 2]), de.StoreLODInAlphaChannel ? Qe[ge + 3] = Ne : Qe[ge + 3] = 255 * (0, Be.Clamp)(Fe[Pe + 3]), ge += 4
+             br[Sr] = 255 * (0, pr.Clamp)(kr[tr]), br[Sr + 1] = 255 * (0, pr.Clamp)(kr[tr + 1]), br[Sr + 2] = 255 * (0, pr.Clamp)(kr[tr + 2]), Br.StoreLODInAlphaChannel ? br[Sr + 3] = Cr : br[Sr + 3] = 255 * (0, pr.Clamp)(kr[tr + 3]), Sr += 4
```

#### 22. `bundles/bloxd.io/chunks/js/641.js` (Changed code · before: `L308` → after: `L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365) · [After (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/641.js#L308) · [Before (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/641.js#L308)

```diff
-             Fe[Ue] = 255 * (0, Be.Clamp)((0, Ne.c)(ge[Pe])), Fe[Ue + 1] = 255 * (0, Be.Clamp)((0, Ne.c)(ge[Pe + 1])), Fe[Ue + 2] = 255 * (0, Be.Clamp)((0, Ne.c)(ge[Pe + 2])), de.StoreLODInAlphaChannel ? Fe[Ue + 3] = Qe : Fe[Ue + 3] = 255 * (0, Be.Clamp)((0, Ne.c)(ge[Pe + 3])), Ue … [truncated]
+             kr[Rr] = 255 * (0, pr.Clamp)((0, Cr.c)(Sr[tr])), kr[Rr + 1] = 255 * (0, pr.Clamp)((0, Cr.c)(Sr[tr + 1])), kr[Rr + 2] = 255 * (0, pr.Clamp)((0, Cr.c)(Sr[tr + 2])), Br.StoreLODInAlphaChannel ? kr[Rr + 3] = br : kr[Rr + 3] = 255 * (0, pr.Clamp)((0, Cr.c)(Sr[tr + 3])), Rr … [truncated]
```

#### 23. `bundles/bloxd.io/chunks/js/641.js` (Changed code · before: `L360-L362` → after: `L360-L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365) · [After (L360-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/641.js#L360-L362) · [Before (L360-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/641.js#L360-L362)

```diff
-         if (542327876 !== Ze[0]) return void fe.d.Error("Invalid magic number in DDS header");
-         if (!Be.isFourCC && !Be.isRGB && !Be.isLuminance) return void fe.d.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
-         if (Be.isCompressed && !ue) return void fe.d.Error("Compressed textures are not supported on this platform.");
+         if (542327876 !== wr[0]) return void sr.b.Error("Invalid magic number in DDS header");
+         if (!pr.isFourCC && !pr.isRGB && !pr.isLuminance) return void sr.b.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
+         if (pr.isCompressed && !vr) return void sr.b.Error("Compressed textures are not supported on this platform.");
```

#### 24. `bundles/bloxd.io/chunks/js/641.js` (Changed code · before: `L367` → after: `L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365) · [After (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/641.js#L367) · [Before (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/641.js#L367)

```diff
-           case Ue:
+           case Rr:
```

#### 25. `bundles/bloxd.io/chunks/js/641.js` (Changed code · before: `L370` → after: `L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365R370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365) · [After (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/641.js#L370) · [Before (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/641.js#L370)

```diff
-           case Ke:
+           case Nr:
```

#### 26. `bundles/bloxd.io/chunks/js/641.js` (Changed code · before: `L373` → after: `L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365R373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365) · [After (L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/641.js#L373) · [Before (L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/641.js#L373)

```diff
-           case ke:
+           case yr:
```

#### 27. `bundles/bloxd.io/chunks/js/641.js` (Changed code · before: `L382` → after: `L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365R382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365) · [After (L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/641.js#L382) · [Before (L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/641.js#L382)

```diff
-           case ie: {
+           case qr: {
```

#### 28. `bundles/bloxd.io/chunks/js/641.js` (Changed code · before: `L398` → after: `L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365) · [After (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/641.js#L398) · [Before (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/641.js#L398)

```diff
-             return void fe.d.Error(["Unsupported FourCC code:", (Xe = Se, String.fromCharCode(255 & Xe, Xe >> 8 & 255, Xe >> 16 & 255, Xe >> 24 & 255))])
+             return void sr.b.Error(["Unsupported FourCC code:", (nr = xr, String.fromCharCode(255 & nr, nr >> 8 & 255, nr >> 16 & 255, nr >> 24 & 255))])
```

#### 29. `bundles/bloxd.io/chunks/js/641.js` (Changed code · before: `L411` → after: `L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365R411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365) · [After (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/641.js#L411) · [Before (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/641.js#L411)

```diff
-               const Ee = -1 === ge ? ne : 0;
+               const Kr = -1 === Sr ? ur : 0;
```

#### 30. `bundles/bloxd.io/chunks/js/641.js` (Changed code · before: `L454` → after: `L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365R454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365) · [After (L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/641.js#L454) · [Before (L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/641.js#L454)

```diff
-         Re && Re.length > 0 ? Be.sphericalPolynomial = Ee.b.ConvertCubeMapToSphericalPolynomial({
+         Zr && Zr.length > 0 ? pr.sphericalPolynomial = Kr.d.ConvertCubeMapToSphericalPolynomial({
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/642.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/642.js` (37 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9)

#### 1. `bundles/bloxd.io/chunks/js/642.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/642.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/642.js#L4)

```diff
-   55458: (ee, Me, Pe) => {
+   55053: (rr, Lr, tr) => {
```

#### 2. `bundles/bloxd.io/chunks/js/642.js` (Changed code · before: `L8-L16` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9) · [After (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/642.js#L8-L16) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/642.js#L8-L16)

```diff
-     var Be = Pe(42944),
-       fe = Pe(39549),
-       Ee = Pe(39582),
-       Ne = Pe(42996),
-       Qe = Pe(42853),
-       Fe = Pe(43001),
-       ge = (Pe(43100), Pe(55465)),
-       Ue = Pe(41287),
-       Ke = (Pe(55473), Pe(55493), Pe(43080));
+     var pr = tr(42704),
+       sr = tr(39282),
+       Kr = tr(39319),
+       Cr = tr(42762),
+       br = tr(42611),
+       kr = tr(42771),
+       Sr = (tr(42863), tr(55057)),
+       Rr = tr(41029),
+       Nr = (tr(55065), tr(55090), tr(42830));
```

#### 3. `bundles/bloxd.io/chunks/js/642.js` (Changed code · before: `L24` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/642.js#L24) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/642.js#L24)

```diff
-         if (Me.getUint8(Pe++) !== ie[Ne]) return Ue.d.Error("Not a babylon environment map"), null;
+         if (Lr.getUint8(tr++) !== qr[Cr]) return Rr.b.Error("Not a babylon environment map"), null;
```

#### 4. `bundles/bloxd.io/chunks/js/642.js` (Changed code · before: `L32-L33` → after: `L32-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9) · [After (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/642.js#L32-L33) · [Before (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/642.js#L32-L33)

```diff
-       if (ee.version > 2) throw new Error(`Unsupported babylon environment map version "${ee.version}". Latest supported version is "2".`);
-       return 2 === ee.version ? ee : ee = {
+       if (rr.version > 2) throw new Error(`Unsupported babylon environment map version "${rr.version}". Latest supported version is "2".`);
+       return 2 === rr.version ? rr : rr = {
```

#### 5. `bundles/bloxd.io/chunks/js/642.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/642.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/642.js#L43)

```diff
-       if (Be = Math.round(Be) + 1, Pe.mipmaps.length !== 6 * Be) throw new Error(`Unsupported specular mipmaps number "${Pe.mipmaps.length}"`);
+       if (pr = Math.round(pr) + 1, tr.mipmaps.length !== 6 * pr) throw new Error(`Unsupported specular mipmaps number "${tr.mipmaps.length}"`);
```

#### 6. `bundles/bloxd.io/chunks/js/642.js` (Changed code · before: `L60` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9) · [After (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/642.js#L60) · [Before (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/642.js#L60)

```diff
-         if (6 !== Be.faces.length) throw new Error(`Incorrect irradiance texture faces number "${Be.faces.length}"`);
+         if (6 !== pr.faces.length) throw new Error(`Incorrect irradiance texture faces number "${pr.faces.length}"`);
```

#### 7. `bundles/bloxd.io/chunks/js/642.js` (Changed code · before: `L80` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/642.js#L80) · [Before (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/642.js#L80)

```diff
-         Pe.irradiance?.irradianceTexture?.dominantDirection && (Ne = fe.v.FromArray(Pe.irradiance.irradianceTexture.dominantDirection)), Ee.push(re(ee, Be, Qe.size, Pe.imageType, Ne))
+         tr.irradiance?.irradianceTexture?.dominantDirection && (Cr = sr.r.FromArray(tr.irradiance.irradianceTexture.dominantDirection)), Kr.push(jr(rr, pr, br.size, tr.imageType, Cr))
```

#### 8. `bundles/bloxd.io/chunks/js/642.js` (Changed code · before: `L108` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/642.js#L108) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/642.js#L108)

```diff
-       const Be = ee.xd();
+       const pr = rr.zB();
```

#### 9. `bundles/bloxd.io/chunks/js/642.js` (Changed code · before: `L114` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9) · [After (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/642.js#L114) · [Before (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/642.js#L114)

```diff
-       const Ee = ee.xd(),
+       const Kr = rr.zB(),
```

#### 10. `bundles/bloxd.io/chunks/js/642.js` (Changed code · before: `L116` → after: `L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9) · [After (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/642.js#L116) · [Before (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/642.js#L116)

```diff
-         ge = new Fe.b(Ee, Ne);
+         Sr = new kr.c(Kr, Cr);
```

#### 11. `bundles/bloxd.io/chunks/js/642.js` (Changed code · before: `L121` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9) · [After (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/642.js#L121) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/642.js#L121)

```diff
-       if (!(0, Be.h)(ee.width)) throw new Error("Texture size must be a power of two");
+       if (!(0, pr.g)(rr.width)) throw new Error("Texture size must be a power of two");
```

#### 12. `bundles/bloxd.io/chunks/js/642.js` (Changed code · before: `L123` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9) · [After (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/642.js#L123) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/642.js#L123)

```diff
-         ie = ee.xd();
+         qr = rr.zB();
```

#### 13. `bundles/bloxd.io/chunks/js/642.js` (Changed code · before: `L132` → after: `L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9) · [After (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/642.js#L132) · [Before (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/642.js#L132)

```diff
-       if (de) ie.isWebGPU ? (re = 1, await Pe.e(676).then((() => Pe(66129)))) : await Pe.e(658).then((() => Pe(66131))), Oe = new ge.e("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, ie, !1, void 0, ee.type, void 0, null, !1, void 0, re), ee._isRGBD = !1, ee.invertY = !1, Re  … [truncated]
+       if (Br) qr.isWebGPU ? (jr = 1, await tr.e(676).then((() => tr(65619)))) : await tr.e(658).then((() => tr(65625))), er = new Sr.e("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, qr, !1, void 0, rr.type, void 0, null, !1, void 0, jr), rr._isRGBD = !1, rr.invertY = !1, Zr  … [truncated]
```

#### 14. `bundles/bloxd.io/chunks/js/642.js` (Changed code · before: `L151` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9) · [After (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/642.js#L151) · [Before (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/642.js#L151)

```diff
-           const ke = new Fe.b(null);
+           const yr = new kr.c(null);
```

#### 15. `bundles/bloxd.io/chunks/js/642.js` (Changed code · before: `L168` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9) · [After (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/642.js#L168) · [Before (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/642.js#L168)

```diff
-             Ee = (0, Ke.k)(fe),
+             Kr = (0, Nr.n)(sr),
```

#### 16. `bundles/bloxd.io/chunks/js/642.js` (Changed code · before: `L219-L222` → after: `L219-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9) · [After (L219-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/642.js#L219-L222) · [Before (L219-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/642.js#L219-L222)

```diff
-       const Be = new Ne.h;
-       fe.v.FromArrayToRef(Pe.x, 0, Be.x), fe.v.FromArrayToRef(Pe.y, 0, Be.y), fe.v.FromArrayToRef(Pe.z, 0, Be.z), fe.v.FromArrayToRef(Pe.xx, 0, Be.xx), fe.v.FromArrayToRef(Pe.yy, 0, Be.yy), fe.v.FromArrayToRef(Pe.zz, 0, Be.zz), fe.v.FromArrayToRef(Pe.yz, 0, Be.yz), fe.v.FromArray … [truncated]
-     }
-     var be = Pe(55501);
+       const pr = new Cr.i;
+       sr.r.FromArrayToRef(tr.x, 0, pr.x), sr.r.FromArrayToRef(tr.y, 0, pr.y), sr.r.FromArrayToRef(tr.z, 0, pr.z), sr.r.FromArrayToRef(tr.xx, 0, pr.xx), sr.r.FromArrayToRef(tr.yy, 0, pr.yy), sr.r.FromArrayToRef(tr.zz, 0, pr.zz), sr.r.FromArrayToRef(tr.yz, 0, pr.yz), sr.r.FromArray … [truncated]
+     }
+     var lr = tr(55096);
```

#### 17. `bundles/bloxd.io/chunks/js/642.js` (Changed code · before: `L233` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9) · [After (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/642.js#L233) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/642.js#L233)

```diff
-             (0, be.c)(), De(Me, Ee), ue(Me, ee, Ee).then((() => {
+             (0, lr.b)(), cr(Lr, Kr), vr(Lr, rr, Kr).then((() => {
```

#### 18. `bundles/bloxd.io/chunks/js/642.js` (Changed code · before: `L248` → after: `L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9) · [After (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/642.js#L248) · [Before (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/642.js#L248)

```diff
-   55501: (ee, Me, Pe) => {
+   55096: (rr, Lr, tr) => {
```

#### 19. `bundles/bloxd.io/chunks/js/642.js` (Changed code · before: `L250` → after: `L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9) · [After (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/642.js#L250) · [Before (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/642.js#L250)

```diff
-       c: () => Ne
+       b: () => Cr
```

#### 20. `bundles/bloxd.io/chunks/js/642.js` (Changed code · before: `L252-L253` → after: `L252-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9) · [After (L252-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/642.js#L252-L253) · [Before (L252-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/642.js#L252-L253)

```diff
-     var Be = Pe(55434),
-       fe = Pe(43001);
+     var pr = tr(55037),
+       sr = tr(42771);
```

#### 21. `bundles/bloxd.io/chunks/js/642.js` (Changed code · before: `L257` → after: `L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9) · [After (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/642.js#L257) · [Before (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/642.js#L257)

```diff
-       Ee || (Ee = !0, fe.b.prototype._sphericalPolynomialTargetSize = 0, fe.b.prototype.forceSphericalPolynomialsRecompute = function() {
+       Kr || (Kr = !0, sr.c.prototype._sphericalPolynomialTargetSize = 0, sr.c.prototype.forceSphericalPolynomialsRecompute = function() {
```

#### 22. `bundles/bloxd.io/chunks/js/642.js` (Changed code · before: `L259` → after: `L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9) · [After (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/642.js#L259) · [Before (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/642.js#L259)

```diff
-       }, Object.defineProperty(fe.b.prototype, "sphericalPolynomial", {
+       }, Object.defineProperty(sr.c.prototype, "sphericalPolynomial", {
```

#### 23. `bundles/bloxd.io/chunks/js/642.js` (Changed code · before: `L263` → after: `L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9) · [After (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/642.js#L263) · [Before (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/642.js#L263)

```diff
-             if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = Be.b.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialCo … [truncated]
+             if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = pr.d.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialCo … [truncated]
```

#### 24. `bundles/bloxd.io/chunks/js/642.js` (Changed code · before: `L277` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9) · [After (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/642.js#L277) · [Before (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/642.js#L277)

```diff
-   55434: (ee, Me, Pe) => {
+   55037: (rr, Lr, tr) => {
```

#### 25. `bundles/bloxd.io/chunks/js/642.js` (Changed code · before: `L279` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/642.js#L279) · [Before (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/642.js#L279)

```diff
-       b: () => ge
+       d: () => Sr
```

#### 26. `bundles/bloxd.io/chunks/js/642.js` (Changed code · before: `L281-L285` → after: `L281-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9) · [After (L281-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/642.js#L281-L285) · [Before (L281-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/642.js#L281-L285)

```diff
-     var Be = Pe(39549),
-       fe = Pe(39582),
-       Ee = Pe(42996),
-       Ne = Pe(39558),
-       Qe = Pe(39674);
+     var pr = tr(39282),
+       sr = tr(39319),
+       Kr = tr(42762),
+       Cr = tr(39287),
+       br = tr(39406);
```

#### 27. `bundles/bloxd.io/chunks/js/642.js` (Changed code · before: `L297` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9) · [After (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/642.js#L297) · [Before (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/642.js#L297)

```diff
-         ee.oW()?.xd().flushFramebuffer();
+         rr.rM()?.zB().flushFramebuffer();
```

#### 28. `bundles/bloxd.io/chunks/js/642.js` (Changed code · before: `L340` → after: `L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9) · [After (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/642.js#L340) · [Before (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/642.js#L340)

```diff
-         const fe = ee instanceof Float32Array ? ee : Float32Array.from(ee),
+         const sr = rr instanceof Float32Array ? rr : Float32Array.from(rr),
```

#### 29. `bundles/bloxd.io/chunks/js/642.js` (Changed code · before: `L399` → after: `L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9) · [After (L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/642.js#L399) · [Before (L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/642.js#L399)

```diff
-               isNaN(Re) && (Re = 0), isNaN(ue) && (ue = 0), isNaN(Ze) && (Ze = 0), 0 === ee.type && (Re /= 255, ue /= 255, Ze /= 255), ee.gammaSpace && (Re = Math.pow((0, fe.Clamp)(Re), Ne.i), ue = Math.pow((0, fe.Clamp)(ue), Ne.i), Ze = Math.pow((0, fe.Clamp)(Ze), Ne.i));
+               isNaN(Zr) && (Zr = 0), isNaN(vr) && (vr = 0), isNaN(wr) && (wr = 0), 0 === rr.type && (Zr /= 255, vr /= 255, wr /= 255), rr.gammaSpace && (Zr = Math.pow((0, sr.Clamp)(Zr), Cr.f), vr = Math.pow((0, sr.Clamp)(vr), Cr.f), wr = Math.pow((0, sr.Clamp)(wr), Cr.f));
```

#### 30. `bundles/bloxd.io/chunks/js/642.js` (Changed code · before: `L408` → after: `L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9R408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9) · [After (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/642.js#L408) · [Before (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/642.js#L408)

```diff
-               const re = new Qe.b(Re, ue, Ze);
+               const jr = new br.d(Zr, vr, wr);
```

#### 31. `bundles/bloxd.io/chunks/js/642.js` (Changed code · before: `L415-L418` → after: `L415-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9R415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9) · [After (L415-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/642.js#L415-L418) · [Before (L415-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/642.js#L415-L418)

```diff
-         return Be.scaleInPlace(ie), Be.convertIncidentRadianceToIrradiance(), Be.convertIrradianceToLambertianRadiance(), Ee.h.FromHarmonics(Be)
-       }
-     }
-     ge._FileFaces = [new Fe("right", new Be.v(1, 0, 0), new Be.v(0, 0, -1), new Be.v(0, -1, 0)), new Fe("left", new Be.v(-1, 0, 0), new Be.v(0, 0, 1), new Be.v(0, -1, 0)), new Fe("up", new Be.v(0, 1, 0), new Be.v(1, 0, 0), new Be.v(0, 0, 1)), new Fe("down", new Be.v(0, -1, 0), ne … [truncated]
+         return pr.scaleInPlace(qr), pr.convertIncidentRadianceToIrradiance(), pr.convertIrradianceToLambertianRadiance(), Kr.i.FromHarmonics(pr)
+       }
+     }
+     Sr._FileFaces = [new kr("right", new pr.r(1, 0, 0), new pr.r(0, 0, -1), new pr.r(0, -1, 0)), new kr("left", new pr.r(-1, 0, 0), new pr.r(0, 0, 1), new pr.r(0, -1, 0)), new kr("up", new pr.r(0, 1, 0), new pr.r(1, 0, 0), new pr.r(0, 0, 1)), new kr("down", new pr.r(0, -1, 0), ne … [truncated]
```

#### 32. `bundles/bloxd.io/chunks/js/642.js` (Changed code · before: `L420` → after: `L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9R420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9) · [After (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/642.js#L420) · [Before (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/642.js#L420)

```diff
-   55473: (ee, Me, Pe) => {
+   55065: (rr, Lr, tr) => {
```

#### 33. `bundles/bloxd.io/chunks/js/642.js` (Changed code · before: `L424-L425` → after: `L424-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9R424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9) · [After (L424-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/642.js#L424-L425) · [Before (L424-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/642.js#L424-L425)

```diff
-     var Be = Pe(55465),
-       fe = Pe(55475);
+     var pr = tr(55057),
+       sr = tr(55072);
```

#### 34. `bundles/bloxd.io/chunks/js/642.js` (Changed code · before: `L430` → after: `L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9R430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9) · [After (L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/642.js#L430) · [Before (L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/642.js#L430)

```diff
-         const fe = Me.xd(),
+         const sr = Lr.zB(),
```

#### 35. `bundles/bloxd.io/chunks/js/642.js` (Changed code · before: `L438` → after: `L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9R438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9) · [After (L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/642.js#L438) · [Before (L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/642.js#L438)

```diff
-           Me.isReady = !1, Ee ? await Pe.e(676).then((() => Pe(66129))) : await Pe.e(658).then((() => Pe(66131)));
+           Lr.isReady = !1, Kr ? await tr.e(676).then((() => tr(65619))) : await tr.e(658).then((() => tr(65625)));
```

#### 36. `bundles/bloxd.io/chunks/js/642.js` (Changed code · before: `L453` → after: `L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9) · [After (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/642.js#L453) · [Before (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/642.js#L453)

```diff
-               }, ee.oW()?.postProcessManager.directRender([Qe], Fe, !0), fe.restoreDefaultFramebuffer(), fe._releaseTexture(Me), Qe && Qe.dispose(), Fe._swapAndDie(Me), Me.isReady = !0
+               }, rr.rM()?.postProcessManager.directRender([br], kr, !0), sr.restoreDefaultFramebuffer(), sr._releaseTexture(Lr), br && br.dispose(), kr._swapAndDie(Lr), Lr.isReady = !0
```

#### 37. `bundles/bloxd.io/chunks/js/642.js` (Changed code · before: `L461` → after: `L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9R461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9) · [After (L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/642.js#L461) · [Before (L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/642.js#L461)

```diff
-         return Me.xd().isWebGPU ? await Pe.e(677).then((() => Pe(66151))) : await Pe.e(659).then((() => Pe(66142))), await (0, fe.c)("rgbdEncode", ee, Me, Be, 1, 5)
+         return Lr.zB().isWebGPU ? await tr.e(677).then((() => tr(65640))) : await tr.e(659).then((() => tr(65635))), await (0, sr.e)("rgbdEncode", rr, Lr, pr, 1, 5)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/643.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/643.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-802e5d96550cfa7d7a6878859956c4e1573dd5e2ba828bd51c9e1c1ac5010852)

#### 1. `bundles/bloxd.io/chunks/js/643.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-802e5d96550cfa7d7a6878859956c4e1573dd5e2ba828bd51c9e1c1ac5010852R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-802e5d96550cfa7d7a6878859956c4e1573dd5e2ba828bd51c9e1c1ac5010852) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/643.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/643.js#L4)

```diff
-   55441: (ee, Me, Pe) => {
+   55043: (rr, Lr, tr) => {
```

#### 2. `bundles/bloxd.io/chunks/js/643.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-802e5d96550cfa7d7a6878859956c4e1573dd5e2ba828bd51c9e1c1ac5010852R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-802e5d96550cfa7d7a6878859956c4e1573dd5e2ba828bd51c9e1c1ac5010852) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/643.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/643.js#L8)

```diff
-     var Be = Pe(39582);
+     var pr = tr(39319);
```

#### 3. `bundles/bloxd.io/chunks/js/643.js` (Changed code · before: `L41` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-802e5d96550cfa7d7a6878859956c4e1573dd5e2ba828bd51c9e1c1ac5010852R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-802e5d96550cfa7d7a6878859956c4e1573dd5e2ba828bd51c9e1c1ac5010852) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/643.js#L41) · [Before (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/643.js#L41)

```diff
-         de = 0 === Ue ? Ee : Ee + 1,
+         Br = 0 === Rr ? Kr : Kr + 1,
```

#### 4. `bundles/bloxd.io/chunks/js/643.js` (Changed code · before: `L97` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-802e5d96550cfa7d7a6878859956c4e1573dd5e2ba828bd51c9e1c1ac5010852R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-802e5d96550cfa7d7a6878859956c4e1573dd5e2ba828bd51c9e1c1ac5010852) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/643.js#L97) · [Before (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/643.js#L97)

```diff
-           const ee = Me.xd();
+           const rr = Lr.zB();
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/644.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/644.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e4c1c58c4dd8b286d9ea7302d22232716fc9b14ee22b1eb9b1da7cd3f7054e49)

#### 1. `bundles/bloxd.io/chunks/js/644.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e4c1c58c4dd8b286d9ea7302d22232716fc9b14ee22b1eb9b1da7cd3f7054e49R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e4c1c58c4dd8b286d9ea7302d22232716fc9b14ee22b1eb9b1da7cd3f7054e49) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/644.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/644.js#L4)

```diff
-   55453: (ee, Me, Pe) => {
+   55049: (rr, Lr, tr) => {
```

#### 2. `bundles/bloxd.io/chunks/js/644.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e4c1c58c4dd8b286d9ea7302d22232716fc9b14ee22b1eb9b1da7cd3f7054e49R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e4c1c58c4dd8b286d9ea7302d22232716fc9b14ee22b1eb9b1da7cd3f7054e49) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/644.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/644.js#L8-L11)

```diff
-     var Be, fe = Pe(43104),
-       Ee = Pe(41287),
-       Ne = Pe(43489),
-       Qe = Pe(42853);
+     var pr, sr = tr(42866),
+       Kr = tr(41029),
+       Cr = tr(43254),
+       br = tr(42611);
```

#### 3. `bundles/bloxd.io/chunks/js/644.js` (Changed code · before: `L96` → after: `L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e4c1c58c4dd8b286d9ea7302d22232716fc9b14ee22b1eb9b1da7cd3f7054e49R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e4c1c58c4dd8b286d9ea7302d22232716fc9b14ee22b1eb9b1da7cd3f7054e49) · [After (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/644.js#L96) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/644.js#L96)

```diff
-               ge.supportedCompressionFormats && (Ke = ge.supportedCompressionFormats.astc ? Qe : ge.supportedCompressionFormats.bc7 ? fe : ge.supportedCompressionFormats.s3tc ? Ue.hasAlpha ? Be : Pe : ge.supportedCompressionFormats.pvrtc ? Ue.hasAlpha ? Ne : Ee : ge.supportedComp … [truncated]
+               Sr.supportedCompressionFormats && (Nr = Sr.supportedCompressionFormats.astc ? br : Sr.supportedCompressionFormats.bc7 ? sr : Sr.supportedCompressionFormats.s3tc ? Rr.hasAlpha ? pr : tr : Sr.supportedCompressionFormats.pvrtc ? Rr.hasAlpha ? Cr : Kr : Sr.supportedComp … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/644.js` (Changed code · before: `L100` → after: `L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e4c1c58c4dd8b286d9ea7302d22232716fc9b14ee22b1eb9b1da7cd3f7054e49R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e4c1c58c4dd8b286d9ea7302d22232716fc9b14ee22b1eb9b1da7cd3f7054e49) · [After (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/644.js#L100) · [Before (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/644.js#L100)

```diff
-           null === me && (Oe = !0, me = de.hasAlpha ? Be : Pe);
+           null === ar && (er = !0, ar = Br.hasAlpha ? pr : tr);
```

#### 5. `bundles/bloxd.io/chunks/js/644.js` (Changed code · before: `L137-L138` → after: `L137-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e4c1c58c4dd8b286d9ea7302d22232716fc9b14ee22b1eb9b1da7cd3f7054e49R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e4c1c58c4dd8b286d9ea7302d22232716fc9b14ee22b1eb9b1da7cd3f7054e49) · [After (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/644.js#L137-L138) · [Before (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/644.js#L137-L138)

```diff
-       JSModuleURL: `${fe.f._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
-       WasmModuleURL: `${fe.f._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
+       JSModuleURL: `${sr.j._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
+       WasmModuleURL: `${sr.j._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
```

#### 6. `bundles/bloxd.io/chunks/js/644.js` (Changed code · before: `L144` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e4c1c58c4dd8b286d9ea7302d22232716fc9b14ee22b1eb9b1da7cd3f7054e49R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e4c1c58c4dd8b286d9ea7302d22232716fc9b14ee22b1eb9b1da7cd3f7054e49) · [After (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/644.js#L144) · [Before (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/644.js#L144)

```diff
-       Ke ? ee(Ke) : fe.f.LoadFileAsync(fe.f.GetBabylonScriptURL(ge.WasmModuleURL)).then((Pe => {
+       Nr ? rr(Nr) : sr.j.LoadFileAsync(sr.j.GetBabylonScriptURL(Sr.WasmModuleURL)).then((tr => {
```

#### 7. `bundles/bloxd.io/chunks/js/644.js` (Changed code · before: `L146` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e4c1c58c4dd8b286d9ea7302d22232716fc9b14ee22b1eb9b1da7cd3f7054e49R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e4c1c58c4dd8b286d9ea7302d22232716fc9b14ee22b1eb9b1da7cd3f7054e49) · [After (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/644.js#L146) · [Before (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/644.js#L146)

```diff
-         const Be = URL.createObjectURL(new Blob([`(${Fe})()`], {
+         const pr = URL.createObjectURL(new Blob([`(${kr})()`], {
```

#### 8. `bundles/bloxd.io/chunks/js/644.js` (Changed code · before: `L156` → after: `L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e4c1c58c4dd8b286d9ea7302d22232716fc9b14ee22b1eb9b1da7cd3f7054e49R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e4c1c58c4dd8b286d9ea7302d22232716fc9b14ee22b1eb9b1da7cd3f7054e49) · [After (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/644.js#L156) · [Before (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/644.js#L156)

```diff
-               url: Pe ? fe.f.GetBabylonScriptURL(Pe) : void 0,
+               url: tr ? sr.j.GetBabylonScriptURL(tr) : void 0,
```

#### 9. `bundles/bloxd.io/chunks/js/644.js` (Changed code · before: `L187` → after: `L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e4c1c58c4dd8b286d9ea7302d22232716fc9b14ee22b1eb9b1da7cd3f7054e49R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e4c1c58c4dd8b286d9ea7302d22232716fc9b14ee22b1eb9b1da7cd3f7054e49) · [After (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/644.js#L187) · [Before (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/644.js#L187)

```diff
-       const Pe = ee.xd();
+       const tr = rr.zB();
```

#### 10. `bundles/bloxd.io/chunks/js/644.js` (Changed code · before: `L206` → after: `L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e4c1c58c4dd8b286d9ea7302d22232716fc9b14ee22b1eb9b1da7cd3f7054e49R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e4c1c58c4dd8b286d9ea7302d22232716fc9b14ee22b1eb9b1da7cd3f7054e49) · [After (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/644.js#L206) · [Before (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/644.js#L206)

```diff
-           }!Pe._features.basisNeedsPOT || Math.log2(ee.width) % 1 === 0 && Math.log2(ee.height) % 1 === 0 || (Ee.d.Warn("Loaded .basis texture width and height are not a power of two. Texture wrapping will be set to Texture.CLAMP_ADDRESSMODE as other modes are not supported with  … [truncated]
+           }!tr._features.basisNeedsPOT || Math.log2(rr.width) % 1 === 0 && Math.log2(rr.height) % 1 === 0 || (Kr.b.Warn("Loaded .basis texture width and height are not a power of two. Texture wrapping will be set to Texture.CLAMP_ADDRESSMODE as other modes are not supported with  … [truncated]
```

#### 11. `bundles/bloxd.io/chunks/js/644.js` (Changed code · before: `L245` → after: `L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e4c1c58c4dd8b286d9ea7302d22232716fc9b14ee22b1eb9b1da7cd3f7054e49R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e4c1c58c4dd8b286d9ea7302d22232716fc9b14ee22b1eb9b1da7cd3f7054e49) · [After (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/644.js#L245) · [Before (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/644.js#L245)

```diff
-         const Ne = Me.xd().getCaps(),
+         const Cr = Lr.zB().getCaps(),
```

#### 12. `bundles/bloxd.io/chunks/js/644.js` (Changed code · before: `L258` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e4c1c58c4dd8b286d9ea7302d22232716fc9b14ee22b1eb9b1da7cd3f7054e49R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e4c1c58c4dd8b286d9ea7302d22232716fc9b14ee22b1eb9b1da7cd3f7054e49) · [After (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/644.js#L258) · [Before (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/644.js#L258)

```diff
-           Oe(Me, ee), Me.xd()._setCubeMapTextureParams(Me, Pe), Me.isReady = !0, Me.onLoadedObservable.notifyObservers(Me), Me.onLoadedObservable.clear(), Be && Be()
+           er(Lr, rr), Lr.zB()._setCubeMapTextureParams(Lr, tr), Lr.isReady = !0, Lr.onLoadedObservable.notifyObservers(Lr), Lr.onLoadedObservable.clear(), pr && pr()
```

#### 13. `bundles/bloxd.io/chunks/js/644.js` (Changed code · before: `L260` → after: `L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e4c1c58c4dd8b286d9ea7302d22232716fc9b14ee22b1eb9b1da7cd3f7054e49R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e4c1c58c4dd8b286d9ea7302d22232716fc9b14ee22b1eb9b1da7cd3f7054e49) · [After (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/644.js#L260) · [Before (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/644.js#L260)

```diff
-           fe.f.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), Me.isReady = !0, Ee && Ee(ee)
+           sr.j.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), Lr.isReady = !0, Kr && Kr(rr)
```

#### 14. `bundles/bloxd.io/chunks/js/644.js` (Changed code · before: `L264` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e4c1c58c4dd8b286d9ea7302d22232716fc9b14ee22b1eb9b1da7cd3f7054e49R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e4c1c58c4dd8b286d9ea7302d22232716fc9b14ee22b1eb9b1da7cd3f7054e49) · [After (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/644.js#L264) · [Before (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/644.js#L264)

```diff
-         const Be = Me.xd().getCaps(),
+         const pr = Lr.zB().getCaps(),
```

#### 15. `bundles/bloxd.io/chunks/js/644.js` (Changed code · before: `L282` → after: `L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e4c1c58c4dd8b286d9ea7302d22232716fc9b14ee22b1eb9b1da7cd3f7054e49R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e4c1c58c4dd8b286d9ea7302d22232716fc9b14ee22b1eb9b1da7cd3f7054e49) · [After (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/644.js#L282) · [Before (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/644.js#L282)

```diff
-           fe.f.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), fe.f.Warn(`Failed to transcode Basis file: ${ee}`), Pe(0, 0, !1, !1, (() => {}), !0)
+           sr.j.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), sr.j.Warn(`Failed to transcode Basis file: ${rr}`), tr(0, 0, !1, !1, (() => {}), !0)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/645.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/645.js` (140 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9)

#### 1. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L4)

```diff
-   55482: (ee, Me, Pe) => {
+   55076: (rr, Lr, tr) => {
```

#### 2. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L6)

```diff
-       e: () => Re
+       b: () => Zr
```

#### 3. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L8-L19` → after: `L8-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L8-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L8-L19) · [Before (L8-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L8-L19)

```diff
-     var Be = Pe(39579),
-       fe = Pe(39549),
-       Ee = Pe(43489),
-       Ne = Pe(43152),
-       Qe = Pe(42944),
-       Fe = Pe(41287),
-       ge = Pe(43134),
-       Ue = Pe(43163),
-       Ke = Pe(39564),
-       ke = Pe(42909),
-       ie = Pe(43112),
-       de = Pe(43197);
+     var pr = tr(39312),
+       sr = tr(39282),
+       Kr = tr(43254),
+       Cr = tr(42913),
+       br = tr(42704),
+       kr = tr(41029),
+       Sr = tr(42901),
+       Rr = tr(42925),
+       Nr = tr(39296),
+       yr = tr(42678),
+       qr = tr(42879),
+       Br = tr(42961);
```

#### 4. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L25` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L25) · [Before (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L25)

```diff
-         this._renderList !== ee && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), ee && (this._unObserveRenderList = (0, Ke.f)(ee, this._renderListHasChanged)), this._renderList = ee)
+         this._renderList !== rr && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), rr && (this._unObserveRenderList = (0, Nr.i)(rr, this._renderListHasChanged)), this._renderList = rr)
```

#### 5. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L45) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L45)

```diff
-             for (let ee = 0; ee < this._sceneUBOs.length; ++ee) this._sceneUBOs[ee].name = `Scene ubo #${ee} for ${this.name}`;
+             for (let rr = 0; rr < this._sceneUBOs.length; ++rr) this._sceneUBOs[rr].name = `Scene ubo #${rr} for ${this.name}`;
```

#### 6. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L49` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L49) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L49)

```diff
-               this._engine._renderPassNames[Me] = `${this._name}#${ee}`
+               this._engine._renderPassNames[Lr] = `${this._name}#${rr}`
```

#### 7. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L64` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L64) · [Before (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L64)

```diff
-         Pe = Array.isArray(ee) ? ee : [ee];
+         tr = Array.isArray(rr) ? rr : [rr];
```

#### 8. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L68` → after: `L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L68) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L68)

```diff
-             Pe[Be].pW && (fe = Pe[Be].Bge), fe.setMaterialForRenderPass(this._renderPassIds[ee], void 0 !== Me ? Array.isArray(Me) ? Me[ee] : Me : void 0)
+             tr[pr].bM && (sr = tr[pr].fSr), sr.setMaterialForRenderPass(this._renderPassIds[rr], void 0 !== Lr ? Array.isArray(Lr) ? Lr[rr] : Lr : void 0)
```

#### 9. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L72` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L72) · [Before (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L72)

```diff
-         this._freezeActiveMeshesCancel = (0, ke.i)((() => this._checkReadiness()), (() => {
+         this._freezeActiveMeshesCancel = (0, yr.f)((() => this._checkReadiness()), (() => {
```

#### 10. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L77` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L77) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L77)

```diff
-           this._freezeActiveMeshesCancel = null, Me ? (Fe.d.Error("ObjectRenderer: Timeout while waiting for the renderer to be ready."), ee && Fe.d.Error(ee)) : (Fe.d.Error("ObjectRenderer: An unexpected error occurred while waiting for the renderer to be ready."), ee && (Fe.d.E … [truncated]
+           this._freezeActiveMeshesCancel = null, Lr ? (kr.b.Error("ObjectRenderer: Timeout while waiting for the renderer to be ready."), rr && kr.b.Error(rr)) : (kr.b.Error("ObjectRenderer: An unexpected error occurred while waiting for the renderer to be ready."), rr && (kr.b.E … [truncated]
```

#### 11. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L90` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L90) · [Before (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L90)

```diff
-         }, this.particleSystemList = null, this.spriteManagerList = null, this.getCustomRenderList = null, this.renderMeshes = !0, this.renderDepthOnlyMeshes = !0, this.renderOpaqueMeshes = !0, this.renderAlphaTestMeshes = !0, this.renderTransparentMeshes = !0, this.renderParticl … [truncated]
+         }, this.particleSystemList = null, this.spriteManagerList = null, this.getCustomRenderList = null, this.renderMeshes = !0, this.renderDepthOnlyMeshes = !0, this.renderOpaqueMeshes = !0, this.renderAlphaTestMeshes = !0, this.renderTransparentMeshes = !0, this.renderParticl … [truncated]
```

#### 12. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L95-L96` → after: `L95-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L95-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L95-L96) · [Before (L95-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L95-L96)

```diff
-         }, this._createRenderPassId(), this.renderPassId = this._renderPassIds[0], this._renderingManager = new Ue.d(Me), this._renderingManager._useSceneAutoClearSetup = !0, this.options.enableClusteredLights && this.onInitRenderingObservable.add((() => {
-           for (const ee of this._scene.lights) ee.getTypeID() === de.e.LIGHTTYPEID_CLUSTERED_CONTAINER && ee.isSupported && ee._updateBatches(this.activeCamera).render()
+         }, this._createRenderPassId(), this.renderPassId = this._renderPassIds[0], this._renderingManager = new Rr.b(Lr), this._renderingManager._useSceneAutoClearSetup = !0, this.options.enableClusteredLights && this.onInitRenderingObservable.add((() => {
+           for (const rr of this._scene.lights) rr.getTypeID() === Br.c.LIGHTTYPEID_CLUSTERED_CONTAINER && rr.isSupported && rr._updateBatches(this.activeCamera).render()
```

#### 13. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L105` → after: `L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L105) · [Before (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L105)

```diff
-         for (let ee = 0; ee < this.options.numPasses; ++ee) this._renderPassIds[ee] = this._engine.createRenderPassId(`${this.name}#${ee}`)
+         for (let rr = 0; rr < this.options.numPasses; ++rr) this._renderPassIds[rr] = this._engine.createRenderPassId(`${this.name}#${rr}`)
```

#### 14. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L108-L109` → after: `L108-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L108-L109) · [Before (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L108-L109)

```diff
-         const Pe = this._scene.xd(),
-           Be = new ge.c(Pe, void 0, Me, ee, void 0, !1);
+         const tr = this._scene.zB(),
+           pr = new Sr.e(tr, void 0, Lr, rr, void 0, !1);
```

#### 15. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L118` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L118) · [Before (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L118)

```diff
-           this._sceneUBOs.push(this._createSceneUBO(`Scene ubo #${ee} for ${this.name}`, Me)), this._sceneUBOIsMultiview.push(Me)
+           this._sceneUBOs.push(this._createSceneUBO(`Scene ubo #${rr} for ${this.name}`, Lr)), this._sceneUBOIsMultiview.push(Lr)
```

#### 16. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L200` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L200) · [Before (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L200)

```diff
-             if (!Me.isEnabled() || Me.isBlocked || !Me.isVisible || !Me.aJ) continue;
+             if (!Lr.isEnabled() || Lr.isBlocked || !Lr.isVisible || !Lr.hY) continue;
```

#### 17. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L212-L213` → after: `L212-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L212-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L212-L213) · [Before (L212-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L212-L213)

```diff
-             if (Me.pW) {
-               const ee = Me.Bge;
+             if (Lr.bM) {
+               const rr = Lr.fSr;
```

#### 18. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L215` → after: `L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L215) · [Before (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L215)

```diff
-             } else Me.Pge && Me.edgesShareWithInstances && (fe = !0);
+             } else Lr.lSr && Lr.edgesShareWithInstances && (sr = !0);
```

#### 19. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L219` → after: `L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L219) · [Before (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L219)

```diff
-             const Me = this.particleSystemList || ee.GJ;
+             const Lr = this.particleSystemList || rr.mY;
```

#### 20. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L277-L281` → after: `L277-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L277-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L277-L281) · [Before (L277-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L277-L281)

```diff
-               if (Ee !== Be && 0 !== Ee.billboardMode && Ee.computeWorldMatrix(), Ee._preActivateForIntermediateRendering(ee), Ne = !(!fe || !Fe) && 0 === (Be.layerMask & Fe.layerMask), Be.isEnabled() && Be.isVisible && Be.aJ && !Ne) {
-                 if (this._activeMeshes.push(Be), Ee._internalAbstractMeshDataInfo._wasActiveLastFrame = !0, Ee !== Be && Ee._activate(ee, !0), this.enableBoundingBoxRendering && Ue && Ue._preActiveMesh(Be), Be._activate(ee, !0) && Be.aJ.length) {
-                   Be.pW ? Be._internalAbstractMeshDataInfo._actAsRegularMesh && (Ee = Be) : Ee._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !1, Ee._internalAbstractMeshDataInfo._isActiveIntermediate = !0, Pe._prepareSkeleton(Ee);
-                   for (let ee = 0; ee < Ee.aJ.length; ee++) {
-                     const Me = Ee.aJ[ee];
+               if (Kr !== pr && 0 !== Kr.billboardMode && Kr.computeWorldMatrix(), Kr._preActivateForIntermediateRendering(rr), Cr = !(!sr || !kr) && 0 === (pr.layerMask & kr.layerMask), pr.isEnabled() && pr.isVisible && pr.hY && !Cr) {
+                 if (this._activeMeshes.push(pr), Kr._internalAbstractMeshDataInfo._wasActiveLastFrame = !0, Kr !== pr && Kr._activate(rr, !0), this.enableBoundingBoxRendering && Rr && Rr._preActiveMesh(pr), pr._activate(rr, !0) && pr.hY.length) {
+                   pr.bM ? pr._internalAbstractMeshDataInfo._actAsRegularMesh && (Kr = pr) : Kr._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !1, Kr._internalAbstractMeshDataInfo._isActiveIntermediate = !0, tr._prepareSkeleton(Kr);
+                   for (let rr = 0; rr < Kr.hY.length; rr++) {
+                     const Lr = Kr.hY[rr];
```

#### 21. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L297` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L297) · [Before (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L297)

```diff
-           const ee = this.particleSystemList || Pe.GJ;
+           const rr = this.particleSystemList || tr.mY;
```

#### 22. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L344-L345` → after: `L344-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L344-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L344-L345) · [Before (L344-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L344-L345)

```diff
-     var Oe = Pe(42895);
-     class Re extends Ee.d {
+     var er = tr(42666);
+     class Zr extends Kr.f {
```

#### 23. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L487` → after: `L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L487) · [Before (L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L487)

```diff
-         const Me = this.oW();
+         const Lr = this.rM();
```

#### 24. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L501` → after: `L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L501) · [Before (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L501)

```diff
-           ie = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Ee.d.TRILINEAR_SAMPLINGMODE,
+           qr = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Kr.f.TRILINEAR_SAMPLINGMODE,
```

#### 25. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L515` → after: `L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L515) · [Before (L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L515)

```diff
-           ge = !!ee.generateMipMaps, Ue = ee.doNotChangeAspectRatio ?? !0, Ke = ee.type ?? 0, ke = !!ee.isCube, ie = ee.samplingMode ?? Ee.d.TRILINEAR_SAMPLINGMODE, de = ee.generateDepthBuffer ?? !0, Oe = !!ee.generateStencilBuffer, Re = !!ee.isMulti, ue = ee.format ?? 5, Ze = !! … [truncated]
+           Sr = !!rr.generateMipMaps, Rr = rr.doNotChangeAspectRatio ?? !0, Nr = rr.type ?? 0, yr = !!rr.isCube, qr = rr.samplingMode ?? Kr.f.TRILINEAR_SAMPLINGMODE, Br = rr.generateDepthBuffer ?? !0, er = !!rr.generateStencilBuffer, Zr = !!rr.isMulti, vr = rr.format ?? 5, wr = !! … [truncated]
```

#### 26. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L517-L519` → after: `L517-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L517-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L517-L519) · [Before (L517-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L517-L519)

```diff
-         if (super(null, Pe, !ge, void 0, ie, void 0, void 0, void 0, void 0, ue), this.ignoreCameraViewport = !1, this.onBeforeBindObservable = new Be.d, this.onAfterUnbindObservable = new Be.d, this.onClearObservable = new Be.d, this.onResizeObservable = new Be.d, this._cleared  … [truncated]
-         const ne = this.oW().xd();
-         this._gammaSpace = be, this._coordinatesMode = Ee.d.PROJECTION_MODE, this.name = ee, this.isRenderTarget = !0, this._initialSizeParameter = Me, this._dontDisposeObjectRenderer = !!Qe, this._processSizeParameter(Me), this._objectRenderer = Qe ?? new me(ee, Pe, {
+         if (super(null, tr, !Sr, void 0, qr, void 0, void 0, void 0, void 0, vr), this.ignoreCameraViewport = !1, this.onBeforeBindObservable = new pr.c, this.onAfterUnbindObservable = new pr.c, this.onClearObservable = new pr.c, this.onResizeObservable = new pr.c, this._cleared  … [truncated]
+         const ur = this.rM().zB();
+         this._gammaSpace = lr, this._coordinatesMode = Kr.f.PROJECTION_MODE, this.name = rr, this.isRenderTarget = !0, this._initialSizeParameter = Lr, this._dontDisposeObjectRenderer = !!br, this._processSizeParameter(Lr), this._objectRenderer = br ?? new ar(rr, tr, {
```

#### 27. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L536` → after: `L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L536) · [Before (L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L536)

```diff
-           this._texture && (this._texture.generateMipMaps = ee), this._doNotChangeAspectRatio || this._scene.updateTransformMatrix(!0), this._currentDumpForDebug && (this._dumpTools ? this._dumpTools.DumpFramebuffer(this.getRenderWidth(), this.getRenderHeight(), ne) : Fe.d.Error( … [truncated]
+           this._texture && (this._texture.generateMipMaps = rr), this._doNotChangeAspectRatio || this._scene.updateTransformMatrix(!0), this._currentDumpForDebug && (this._dumpTools ? this._dumpTools.DumpFramebuffer(this.getRenderWidth(), this.getRenderHeight(), ur) : kr.b.Error( … [truncated]
```

#### 28. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L552` → after: `L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L552) · [Before (L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L552)

```diff
-         }, this.samplingMode === Ee.d.NEAREST_SAMPLINGMODE && (this.wrapU = Ee.d.CLAMP_ADDRESSMODE, this.wrapV = Ee.d.CLAMP_ADDRESSMODE), Ze || (ke ? (this._renderTarget = Pe.xd().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions), this.coordinatesMode … [truncated]
+         }, this.samplingMode === Kr.f.NEAREST_SAMPLINGMODE && (this.wrapU = Kr.f.CLAMP_ADDRESSMODE, this.wrapV = Kr.f.CLAMP_ADDRESSMODE), wr || (yr ? (this._renderTarget = tr.zB().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions), this.coordinatesMode … [truncated]
```

#### 29. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L581` → after: `L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L581) · [Before (L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L581)

```diff
-           const ee = this.oW();
+           const rr = this.rM();
```

#### 30. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L642-L643` → after: `L642-L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L642-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L642-L643) · [Before (L642-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L642-L643)

```diff
-         const Pe = this.oW();
-         Pe && (this._processSizeParameter(ee), this._renderTarget = Me ? Pe.xd().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions) : Pe.xd().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture,  … [truncated]
+         const tr = this.rM();
+         tr && (this._processSizeParameter(rr), this._renderTarget = Lr ? tr.zB().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions) : tr.zB().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture,  … [truncated]
```

#### 31. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L651` → after: `L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L651) · [Before (L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L651)

```diff
-         this._dumpToolsLoading || (this._dumpToolsLoading = !0, Promise.resolve().then((() => Pe(55493))).then((ee => this._dumpTools = ee))), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRend … [truncated]
+         this._dumpToolsLoading || (this._dumpToolsLoading = !0, Promise.resolve().then((() => tr(55090))).then((rr => this._dumpTools = rr))), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRend … [truncated]
```

#### 32. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L658` → after: `L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L658) · [Before (L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L658)

```diff
-         const Pe = this.oW();
+         const tr = this.rM();
```

#### 33. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L661` → after: `L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L661) · [Before (L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L661)

```diff
-         const Be = Pe.xd();
+         const pr = tr.zB();
```

#### 34. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L672-L673` → after: `L672-L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L672-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L672-L673) · [Before (L672-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L672-L673)

```diff
-           Be = (0, Qe.n)(Pe + 16384 / (128 + Pe));
-         return Math.min((0, Qe.d)(ee), Be)
+           pr = (0, br.m)(tr + 16384 / (128 + tr));
+         return Math.min((0, br.c)(rr), pr)
```

#### 35. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L678` → after: `L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L678) · [Before (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L678)

```diff
-         const Pe = this.oW();
+         const tr = this.rM();
```

#### 36. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L680-L681` → after: `L680-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L680-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L680-L681) · [Before (L680-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L680-L681)

```diff
-         const Be = Pe.xd();
-         this._renderTarget && Be.bindFramebuffer(this._renderTarget, this.isCube ? ee : void 0, void 0, void 0, this.ignoreCameraViewport, 0, Me)
+         const pr = tr.zB();
+         this._renderTarget && pr.bindFramebuffer(this._renderTarget, this.isCube ? rr : void 0, void 0, void 0, this.ignoreCameraViewport, 0, Lr)
```

#### 37. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L693` → after: `L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L693) · [Before (L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L693)

```diff
-         const fe = this.oW();
+         const sr = this.rM();
```

#### 38. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L695` → after: `L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L695) · [Before (L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L695)

```diff
-         const Ee = fe.xd();
+         const Kr = sr.zB();
```

#### 39. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L709` → after: `L709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L709) · [Before (L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L709)

```diff
-           Me = new Re(this.name, ee, this.oW(), this._renderTargetOptions.generateMipMaps, this._doNotChangeAspectRatio, this._renderTargetOptions.type, this.isCube, this._renderTargetOptions.samplingMode, this._renderTargetOptions.generateDepthBuffer, this._renderTargetOptions.g … [truncated]
+           Lr = new Zr(this.name, rr, this.rM(), this._renderTargetOptions.generateMipMaps, this._doNotChangeAspectRatio, this._renderTargetOptions.type, this.isCube, this._renderTargetOptions.samplingMode, this._renderTargetOptions.generateDepthBuffer, this._renderTargetOptions.g … [truncated]
```

#### 40. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L726-L727` → after: `L726-L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L726-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L726-L727) · [Before (L726-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L726-L727)

```diff
-         this.onResizeObservable.clear(), this.onClearObservable.clear(), this.onAfterUnbindObservable.clear(), this.onBeforeBindObservable.clear(), this._postProcessManager && (this._postProcessManager.dispose(), this._postProcessManager = null), this._prePassRenderTarget && this … [truncated]
-         const ee = this.oW();
+         this.onResizeObservable.clear(), this.onClearObservable.clear(), this.onAfterUnbindObservable.clear(), this.onBeforeBindObservable.clear(), this._postProcessManager && (this._postProcessManager.dispose(), this._postProcessManager = null), this._prePassRenderTarget && this … [truncated]
+         const rr = this.rM();
```

#### 41. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L745` → after: `L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L745) · [Before (L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L745)

```diff
-     Object.getOwnPropertyDescriptor(Re.prototype, "noPrePassRenderer") || Object.defineProperty(Re.prototype, "noPrePassRenderer", (0, Oe.f)("RenderTargetTexture", "noPrePassRenderer"))
+     Object.getOwnPropertyDescriptor(Zr.prototype, "noPrePassRenderer") || Object.defineProperty(Zr.prototype, "noPrePassRenderer", (0, er.e)("RenderTargetTexture", "noPrePassRenderer"))
```

#### 42. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L747` → after: `L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L747) · [Before (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L747)

```diff
-   55468: (ee, Me, Pe) => {
+   55062: (rr, Lr, tr) => {
```

#### 43. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L749-L750` → after: `L749-L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L749-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L749-L750) · [Before (L749-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L749-L750)

```diff
-       b: () => ge,
-       e: () => Ue
+       c: () => Sr,
+       g: () => Rr
```

#### 44. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L752-L756` → after: `L752-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L752-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L752-L756) · [Before (L752-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L752-L756)

```diff
-     var Be = Pe(43146),
-       fe = Pe(40608),
-       Ee = Pe(39579),
-       Ne = Pe(42867),
-       Qe = Pe(43322);
+     var pr = tr(42911),
+       sr = tr(40320),
+       Kr = tr(39312),
+       Cr = tr(42631),
+       br = tr(43106);
```

#### 45. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L768-L769` → after: `L768-L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L768-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L768-L769) · [Before (L768-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L768-L769)

```diff
-           [Be.k.PositionKind]: new Be.k(ee, Pe, Be.k.PositionKind, !1, !1, 2)
-         }, this._indexBuffer = ee.createIndexBuffer(Ee), this._indexBufferLength = Ee.length, this._onContextRestoredObserver = ee.Td.add((() => {
+           [pr.m.PositionKind]: new pr.m(rr, tr, pr.m.PositionKind, !1, !1, 2)
+         }, this._indexBuffer = rr.createIndexBuffer(Kr), this._indexBufferLength = Kr.length, this._onContextRestoredObserver = rr.VB.add((() => {
```

#### 46. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L808-L809` → after: `L808-L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L808-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L808-L809) · [Before (L808-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L808-L809)

```diff
-         const ee = this._vertexBuffers[Be.k.PositionKind];
-         ee && (ee.dispose(), delete this._vertexBuffers[Be.k.PositionKind]), this._indexBuffer && this.engine._releaseBuffer(this._indexBuffer), this._onContextRestoredObserver && (this.engine.Td.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null)
+         const rr = this._vertexBuffers[pr.m.PositionKind];
+         rr && (rr.dispose(), delete this._vertexBuffers[pr.m.PositionKind]), this._indexBuffer && this.engine._releaseBuffer(this._indexBuffer), this._onContextRestoredObserver && (this.engine.VB.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null)
```

#### 47. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L814` → after: `L814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L814) · [Before (L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L814)

```diff
-         Me ? Ue._CustomShaderCodeProcessing[ee ?? ""] = Me : delete Ue._CustomShaderCodeProcessing[ee ?? ""]
+         Lr ? Rr._CustomShaderCodeProcessing[rr ?? ""] = Lr : delete Rr._CustomShaderCodeProcessing[rr ?? ""]
```

#### 48. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L838` → after: `L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L838) · [Before (L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L838)

```diff
-         this.alphaMode = 0, this.onEffectCreatedObservable = new Ee.d(void 0, !0), this.onApplyObservable = new Ee.d, this._shadersLoaded = !1, this._webGPUReady = !1, this._importPromises = [], this.options = {
+         this.alphaMode = 0, this.onEffectCreatedObservable = new Kr.c(void 0, !0), this.onApplyObservable = new Kr.c, this._shadersLoaded = !1, this._webGPUReady = !1, this._importPromises = [], this.options = {
```

#### 49. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L869` → after: `L869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L869) · [Before (L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L869)

```diff
-         })), this.options.useShaderStore || (this._onContextRestoredObserver = this.options.engine.Td.add((() => {
+         })), this.options.useShaderStore || (this._onContextRestoredObserver = this.options.engine.VB.add((() => {
```

#### 50. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L871` → after: `L871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L871) · [Before (L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L871)

```diff
-         }))), this._drawWrapper = new Qe.b(this.options.engine), this._webGPUReady = 1 === this.options.shaderLanguage;
+         }))), this._drawWrapper = new br.c(this.options.engine), this._webGPUReady = 1 === this.options.shaderLanguage;
```

#### 51. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L882` → after: `L882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L882) · [Before (L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L882)

```diff
-         this._gatherImports(Ee, this._importPromises), this.options.useShaderStore && "postprocess" === this._shaderPath.vertex && this._importPromises.push(Ee && this._webGPUReady ? Pe.e(697).then((() => Pe(66140))) : Pe.e(687).then((() => Pe(66012)))), void 0 !== Be && Be(Ee, t … [truncated]
+         this._gatherImports(Kr, this._importPromises), this.options.useShaderStore && "postprocess" === this._shaderPath.vertex && this._importPromises.push(Kr && this._webGPUReady ? tr.e(697).then((() => tr(65627))) : tr.e(687).then((() => tr(65512)))), void 0 !== pr && pr(Kr, t … [truncated]
```

#### 52. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L915` → after: `L915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L915) · [Before (L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L915)

```diff
-           defines: null !== ee ? ee : "",
+           defines: null !== rr ? rr : "",
```

#### 53. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L924` → after: `L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L924) · [Before (L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L924)

```diff
-         }, this.options.engine) : this._drawWrapper.effect = new Ne.e(this._shaderPath, this.options.attributeNames, Me || this.options.uniforms, Pe || this.options.samplerNames, this.options.engine, ee, void 0, fe || this.options.onCompiled, void 0, void 0, void 0, this.options. … [truncated]
+         }, this.options.engine) : this._drawWrapper.effect = new Cr.b(this._shaderPath, this.options.attributeNames, Lr || this.options.uniforms, tr || this.options.samplerNames, this.options.engine, rr, void 0, sr || this.options.onCompiled, void 0, void 0, void 0, this.options. … [truncated]
```

#### 54. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L931` → after: `L931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L931) · [Before (L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L931)

```diff
-         this._onContextRestoredObserver && (this.effect.xd().Td.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null), this.onEffectCreatedObservable.clear(), this._drawWrapper.dispose(!0)
+         this._onContextRestoredObserver && (this.effect.zB().VB.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null), this.onEffectCreatedObservable.clear(), this._drawWrapper.dispose(!0)
```

#### 55. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L936` → after: `L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L936) · [Before (L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L936)

```diff
-   55493: (ee, Me, Pe) => {
+   55090: (rr, Lr, tr) => {
```

#### 56. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L946-L953` → after: `L946-L953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L946-L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L946-L953) · [Before (L946-L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L946-L953)

```diff
-     var Be = Pe(43010),
-       fe = Pe(55468),
-       Ee = Pe(43104),
-       Ne = Pe(39582),
-       Qe = Pe(39574),
-       Fe = Pe(41287),
-       ge = Pe(43072),
-       Ue = Pe(43017);
+     var pr = tr(42778),
+       sr = tr(55062),
+       Kr = tr(42866),
+       Cr = tr(39319),
+       br = tr(39303),
+       kr = tr(41029),
+       Sr = tr(42826),
+       Rr = tr(42784);
```

#### 57. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L958` → after: `L958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L958) · [Before (L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L958)

```diff
-         ee instanceof OffscreenCanvas && Fe.d.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
+         rr instanceof OffscreenCanvas && kr.b.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
```

#### 58. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L961` → after: `L961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L961) · [Before (L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L961)

```diff
-         } = await Promise.resolve().then((() => Pe(42864)));
+         } = await Promise.resolve().then((() => tr(42622)));
```

#### 59. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L973` → after: `L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L973) · [Before (L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L973)

```diff
-           Be && ee !== Be && !Be.mG && 0 === Qe.c.Instances.length && ue()
+           pr && rr !== pr && !pr.fn && 0 === br.c.Instances.length && vr()
```

#### 60. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L975` → after: `L975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L975) · [Before (L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L975)

```diff
-         const Ee = new fe.b(Be),
+         const Kr = new sr.c(pr),
```

#### 61. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L978-L979` → after: `L978-L979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L978-L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L978-L979) · [Before (L978-L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L978-L979)

```diff
-           } = await Pe.e(705).then((() => Pe(66189))),
-           ge = new fe.e({
+           } = await tr.e(705).then((() => tr(65680))),
+           Sr = new sr.g({
```

#### 62. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1005` → after: `L1005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L1005) · [Before (L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L1005)

```diff
-             Ee.f.ToBlob(Qe.canvas, (Pe => {
+             Kr.j.ToBlob(br.canvas, (tr => {
```

#### 63. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1012` → after: `L1012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L1012) · [Before (L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L1012)

```diff
-         Me = [Ue.j], (0, Be.j)(ee, null, Me, {
+         Lr = [Rr.j], (0, pr.h)(rr, null, Lr, {
```

#### 64. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1027` → after: `L1027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L1027) · [Before (L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L1027)

```diff
-         }), (0, Be.m)(ee, Pe)
+         }), (0, pr.j)(rr, tr)
```

#### 65. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1054` → after: `L1054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L1054) · [Before (L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L1054)

```diff
-       void 0 !== fe && Ee.f.DownloadBlob(ke, fe), ke.type !== Be && Fe.d.Warn(`DumpData: The requested mimeType '${Be}' is not supported. The result has mimeType '${ke.type}' instead.`);
+       void 0 !== sr && Kr.j.DownloadBlob(yr, sr), yr.type !== pr && kr.b.Warn(`DumpData: The requested mimeType '${pr}' is not supported. The result has mimeType '${yr.type}' instead.`);
```

#### 66. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1056` → after: `L1056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L1056) · [Before (L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L1056)

```diff
-       return Ue ? de : `data:${Be};base64,${(0,ge.k)(de)}`
+       return Rr ? Br : `data:${pr};base64,${(0,Sr.i)(Br)}`
```

#### 67. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1082` → after: `L1082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L1082) · [Before (L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L1082)

```diff
-       Ee.f.DumpData = Re, Ee.f.DumpDataAsync = Oe, Ee.f.DumpFramebuffer = me
+       Kr.j.DumpData = Zr, Kr.j.DumpDataAsync = er, Kr.j.DumpFramebuffer = ar
```

#### 68. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1085` → after: `L1085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L1085) · [Before (L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L1085)

```diff
-   55475: (ee, Me, Pe) => {
+   55072: (rr, Lr, tr) => {
```

#### 69. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1087-L1089` → after: `L1087-L1089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1087-L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L1087-L1089) · [Before (L1087-L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L1087-L1089)

```diff
-       c: () => ie,
-       f: () => de,
-       h: () => me
+       e: () => qr,
+       i: () => Br,
+       l: () => ar
```

#### 70. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1091-L1097` → after: `L1091-L1097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1091-L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L1091-L1097) · [Before (L1091-L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L1091-L1097)

```diff
-     var Be = Pe(43489),
-       fe = Pe(55482),
-       Ee = Pe(43010),
-       Ne = Pe(55465),
-       Qe = Pe(43032),
-       Fe = Pe(55490),
-       ge = Pe(43017);
+     var pr = tr(43254),
+       sr = tr(55076),
+       Kr = tr(42778),
+       Cr = tr(55057),
+       br = tr(42797),
+       kr = tr(55083),
+       Sr = tr(42784);
```

#### 71. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1105` → after: `L1105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L1105) · [Before (L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L1105)

```diff
-           size: "number" === typeof Me ? Me : void 0,
+           size: "number" === typeof Lr ? Lr : void 0,
```

#### 72. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1114-L1115` → after: `L1114-L1115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1114-L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L1114-L1115) · [Before (L1114-L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L1114-L1115)

```diff
-         super(ee, Fe.f.FragmentUrl, {
-           effectWrapper: "number" !== typeof Me && Me.effectWrapper ? void 0 : new Fe.f(ee, Pe, Be),
+         super(rr, kr.e.FragmentUrl, {
+           effectWrapper: "number" !== typeof Lr && Lr.effectWrapper ? void 0 : new kr.e(rr, tr, pr),
```

#### 73. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1139` → after: `L1139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L1139) · [Before (L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L1139)

```diff
-             size: "number" === typeof Me ? Me : void 0,
+             size: "number" === typeof Lr ? Lr : void 0,
```

#### 74. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1148-L1149` → after: `L1148-L1149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1148-L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L1148-L1149) · [Before (L1148-L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L1148-L1149)

```diff
-           super(ee, Fe.f.FragmentUrl, {
-             effectWrapper: "number" !== typeof Me && Me.effectWrapper ? void 0 : new Fe.e(ee, Pe, fe),
+           super(rr, kr.e.FragmentUrl, {
+             effectWrapper: "number" !== typeof Lr && Lr.effectWrapper ? void 0 : new kr.d(rr, tr, sr),
```

#### 75. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1151` → after: `L1151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L1151) · [Before (L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L1151)

```diff
-           }), (0, Ee.m)(this, Be)
+           }), (0, Kr.j)(this, pr)
```

#### 76. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1158` → after: `L1158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L1158) · [Before (L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L1158)

```diff
-         Me = [(0, ge.L)()], (0, Ee.j)(ee, null, Me, {
+         Lr = [(0, Sr.T)()], (0, Kr.h)(rr, null, Lr, {
```

#### 77. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1176-L1177` → after: `L1176-L1177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1176-L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L1176-L1177) · [Before (L1176-L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L1176-L1177)

```diff
-     var Ke = Pe(39582),
-       ke = Pe(43083);
+     var Nr = tr(39319),
+       yr = tr(42839);
```

#### 78. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1180` → after: `L1180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L1180) · [Before (L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L1180)

```diff
-       const ge = Me.xd();
+       const Sr = Lr.zB();
```

#### 79. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1211` → after: `L1211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L1211) · [Before (L1211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L1211)

```diff
-         if (ee.loadingError) throw new Error(ee.errorObject?.message || `Texture ${ee.name} errored while loading.`);
+         if (rr.loadingError) throw new Error(rr.errorObject?.message || `Texture ${rr.name} errored while loading.`);
```

#### 80. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1216` → after: `L1216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L1216) · [Before (L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L1216)

```diff
-         throw new Error(`Cannot determine readiness of texture ${ee.name}.`)
+         throw new Error(`Cannot determine readiness of texture ${rr.name}.`)
```

#### 81. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1280` → after: `L1280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L1280) · [Before (L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L1280)

```diff
-         if (ee.is2DArray) throw new Error(`Reading pixels from 2D array textures with ${ge?"RTT":"compression"} is not supported.`);
+         if (rr.is2DArray) throw new Error(`Reading pixels from 2D array textures with ${Sr?"RTT":"compression"} is not supported.`);
```

#### 82. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1283-L1284` → after: `L1283-L1284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1283-L1284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L1283-L1284) · [Before (L1283-L1284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L1283-L1284)

```diff
-           const Ue = ee.oW(),
-             Ke = Ue.xd(),
+           const Rr = rr.rM(),
+             Nr = Rr.zB(),
```

#### 83. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1288` → after: `L1288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L1288) · [Before (L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L1288)

```diff
-           if (Ke.isWebGPU ? ie ? await Pe.e(701).then((() => Pe(66178))) : ee.isCube ? await Pe.e(702).then((() => Pe(66182))) : await Pe.e(703).then((() => Pe(66184))) : ie ? await Pe.e(698).then((() => Pe(66156))) : ee.isCube ? await Pe.e(699).then((() => Pe(66163))) : await Pe … [truncated]
+           if (Nr.isWebGPU ? qr ? await tr.e(701).then((() => tr(65661))) : rr.isCube ? await tr.e(702).then((() => tr(65670))) : await tr.e(703).then((() => tr(65673))) : qr ? await tr.e(698).then((() => tr(65645))) : rr.isCube ? await tr.e(699).then((() => tr(65653))) : await tr … [truncated]
```

#### 84. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1290` → after: `L1290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L1290) · [Before (L1290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L1290)

```diff
-             samplingMode: Be.d.NEAREST_NEAREST_MIPNEAREST,
+             samplingMode: pr.f.NEAREST_NEAREST_MIPNEAREST,
```

#### 85. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1298` → after: `L1298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L1298) · [Before (L1298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L1298)

```diff
-               samplingMode: Be.d.NEAREST_NEAREST_MIPNEAREST,
+               samplingMode: pr.f.NEAREST_NEAREST_MIPNEAREST,
```

#### 86. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1305` → after: `L1305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L1305) · [Before (L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L1305)

```diff
-             samplingMode: Be.d.NEAREST_NEAREST_MIPNEAREST,
+             samplingMode: pr.f.NEAREST_NEAREST_MIPNEAREST,
```

#### 87. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1316` → after: `L1316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L1316) · [Before (L1316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L1316)

```diff
-           const me = new fe.e("temp", {
+           const ar = new sr.b("temp", {
```

#### 88. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1326` → after: `L1326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L1326) · [Before (L1326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L1326)

```diff
-               0 !== Fe ? ee.updateSamplingMode(Be.d.NEAREST_NEAREST_MIPNEAREST) : ee.updateSamplingMode(Be.d.NEAREST_NEAREST), Ue.postProcessManager.directRender([de], me.renderTarget, !0), ee.updateSamplingMode(Pe);
+               0 !== kr ? rr.updateSamplingMode(pr.f.NEAREST_NEAREST_MIPNEAREST) : rr.updateSamplingMode(pr.f.NEAREST_NEAREST), Rr.postProcessManager.directRender([Br], ar.renderTarget, !0), rr.updateSamplingMode(tr);
```

#### 89. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1338` → after: `L1338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L1338) · [Before (L1338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L1338)

```diff
-       if (!ue) throw new Error(`Failed to read pixels from texture ${ee.name}.`);
+       if (!vr) throw new Error(`Failed to read pixels from texture ${rr.name}.`);
```

#### 90. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1371-L1373` → after: `L1371-L1373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1371-L1373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L1371-L1373) · [Before (L1371-L1373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L1371-L1373)

```diff
-         const Ne = ee.oW(),
-           Qe = Ne.xd(),
-           Fe = new fe.e("resized" + ee.name, {
+         const Cr = rr.rM(),
+           br = Cr.zB(),
+           kr = new sr.b("resized" + rr.name, {
```

#### 91. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1377-L1378` → after: `L1377-L1378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1377-L1378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L1377-L1378) · [Before (L1377-L1378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L1377-L1378)

```diff
-         Fe.wrapU = ee.wrapU, Fe.wrapV = ee.wrapV, Fe.uOffset = ee.uOffset, Fe.vOffset = ee.vOffset, Fe.uScale = ee.uScale, Fe.vScale = ee.vScale, Fe.uAng = ee.uAng, Fe.vAng = ee.vAng, Fe.wAng = ee.wAng, Fe.coordinatesIndex = ee.coordinatesIndex, Fe.level = ee.level, Fe.anisotropi … [truncated]
-         const ge = new Ue("pass", 1, null, Ee ? Be.d.BILINEAR_SAMPLINGMODE : Be.d.NEAREST_SAMPLINGMODE, Qe, !1, 0);
+         kr.wrapU = rr.wrapU, kr.wrapV = rr.wrapV, kr.uOffset = rr.uOffset, kr.vOffset = rr.vOffset, kr.uScale = rr.uScale, kr.vScale = rr.vScale, kr.uAng = rr.uAng, kr.vAng = rr.vAng, kr.wAng = rr.wAng, kr.coordinatesIndex = rr.coordinatesIndex, kr.level = rr.level, kr.anisotropi … [truncated]
+         const Sr = new Rr("pass", 1, null, Kr ? pr.f.BILINEAR_SAMPLINGMODE : pr.f.NEAREST_SAMPLINGMODE, br, !1, 0);
```

#### 92. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1390` → after: `L1390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L1390) · [Before (L1390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L1390)

```diff
-       ToHalfFloat: ke.h,
+       ToHalfFloat: yr.i,
```

#### 93. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1395` → after: `L1395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L1395) · [Before (L1395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L1395)

```diff
-   55465: (ee, Me, Pe) => {
+   55057: (rr, Lr, tr) => {
```

#### 94. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1399-L1409` → after: `L1399-L1409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1399-L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L1399-L1409) · [Before (L1399-L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L1399-L1409)

```diff
-     var Be = Pe(43010),
-       fe = Pe(43112),
-       Ee = Pe(39579),
-       Ne = Pe(39549),
-       Qe = Pe(42867),
-       Fe = Pe(43017),
-       ge = Pe(43032),
-       Ue = Pe(39593),
-       Ke = Pe(42912),
-       ke = Pe(42944),
-       ie = Pe(55468);
+     var pr = tr(42778),
+       sr = tr(42879),
+       Kr = tr(39312),
+       Cr = tr(39282),
+       br = tr(42631),
+       kr = tr(42784),
+       Sr = tr(42797),
+       Rr = tr(39332),
+       Nr = tr(42680),
+       yr = tr(42704),
+       qr = tr(55062);
```

#### 95. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1443` → after: `L1443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L1443) · [Before (L1443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L1443)

```diff
-             return ie.e.ForceGLSL
+             return qr.g.ForceGLSL
```

#### 96. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1446` → after: `L1446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L1446) · [Before (L1446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L1446)

```diff
-             ie.e.ForceGLSL = ee
+             qr.g.ForceGLSL = rr
```

#### 97. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1449` → after: `L1449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L1449) · [Before (L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L1449)

```diff
-             ie.e.RegisterShaderCodeProcessing(ee, Me)
+             qr.g.RegisterShaderCodeProcessing(rr, Lr)
```

#### 98. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1502` → after: `L1502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L1502) · [Before (L1502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L1502)

```diff
-             return this.Ree
+             return this.Trr
```

#### 99. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1505` → after: `L1505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L1505) · [Before (L1505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L1505)

```diff
-             return this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.texelSize : (this._forcedOutputTexture && this._texelSize.FPe(1 / this._forcedOutputTexture.width, 1 / this._forcedOutputTexture.height), this._texelSize)
+             return this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.texelSize : (this._forcedOutputTexture && this._texelSize.jtr(1 / this._forcedOutputTexture.width, 1 / this._forcedOutputTexture.height), this._texelSize)
```

#### 100. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1519` → after: `L1519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L1519) · [Before (L1519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L1519)

```diff
-             this._parentContainer = ((0, Be.m)(this, ae), null), this.uniqueId = (0, Be.m)(this, oe, void 0), this.width = ((0, Be.m)(this, we), (0, Be.m)(this, Je, -1)), this.height = ((0, Be.m)(this, Xe), (0, Be.m)(this, le, -1)), this.nodeMaterialSource = ((0, Be.m)(this, Ge), … [truncated]
+             this._parentContainer = ((0, pr.j)(this, Er), null), this.uniqueId = (0, pr.j)(this, Yr, void 0), this.width = ((0, pr.j)(this, Fr), (0, pr.j)(this, ir, -1)), this.height = ((0, pr.j)(this, nr), (0, pr.j)(this, Dr, -1)), this.nodeMaterialSource = ((0, pr.j)(this, Tr), … [truncated]
```

#### 101. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1525` → after: `L1525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L1525) · [Before (L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L1525)

```diff
-             } else ge && (ve = "number" === typeof ge ? ge : {
+             } else Sr && (fr = "number" === typeof Sr ? Sr : {
```

#### 102. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1529` → after: `L1529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L1529) · [Before (L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L1529)

```diff
-             if (this._useExistingThinPostProcess = !!be, this._effectWrapper = be ?? new ie.e({
+             if (this._useExistingThinPostProcess = !!lr, this._effectWrapper = lr ?? new qr.g({
```

#### 103. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1534` → after: `L1534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L1534) · [Before (L1534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L1534)

```diff
-                 engine: ke || Ue?.oW().xd(),
+                 engine: yr || Rr?.rM().zB(),
```

#### 104. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1544` → after: `L1544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L1544) · [Before (L1544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L1544)

```diff
-               }), this.name = Me, this.onEffectCreatedObservable = this._effectWrapper.onEffectCreatedObservable, null != Ue ? (this.Ree = Ue, this._scene = Ue.oW(), Ue.attachPostProcess(this), this._engine = this._scene.xd(), this._scene.addPostProcess(this), this.uniqueId = thi … [truncated]
+               }), this.name = Lr, this.onEffectCreatedObservable = this._effectWrapper.onEffectCreatedObservable, null != Rr ? (this.Trr = Rr, this._scene = Rr.rM(), Rr.attachPostProcess(this), this._engine = this._scene.zB(), this._scene.addPostProcess(this), this.uniqueId = thi … [truncated]
```

#### 105. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1552` → after: `L1552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L1552) · [Before (L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L1552)

```diff
-             arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && this._webGPUReady ? ee.push(Promise.all([Pe.e(697).then((() => Pe(66140)))])) : ee.push(Promise.all([Pe.e(687).then((() => Pe(66012)))]))
+             arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && this._webGPUReady ? rr.push(Promise.all([tr.e(697).then((() => tr(65627)))])) : rr.push(Promise.all([tr.e(687).then((() => tr(65512)))]))
```

#### 106. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1567` → after: `L1567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L1567) · [Before (L1567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L1567)

```diff
-             0 == this._textures.length && (this._textures = new fe.g(2)), this._shareOutputWithPostProcess = null
+             0 == this._textures.length && (this._textures = new sr.f(2)), this._shareOutputWithPostProcess = null
```

#### 107. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1634` → after: `L1634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L1634) · [Before (L1634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L1634)

```diff
-             this._textures.push(this._createRenderTargetTexture(Ne, Qe, 0)), this._reusable && this._textures.push(this._createRenderTargetTexture(Ne, Qe, 1)), this._texelSize.FPe(1 / this.width, 1 / this.height), this.onSizeChangedObservable.notifyObservers(this)
+             this._textures.push(this._createRenderTargetTexture(Cr, br, 0)), this._reusable && this._textures.push(this._createRenderTargetTexture(Cr, br, 1)), this._texelSize.jtr(1 / this.width, 1 / this.height), this.onSizeChangedObservable.notifyObservers(this)
```

#### 108. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1654-L1656` → after: `L1654-L1656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1654-L1656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L1654-L1656) · [Before (L1654-L1656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L1654-L1656)

```diff
-             const Be = null === ee || void 0 !== ee.cameraRigMode ? ee || this.Ree : null,
-               fe = Be?.oW() ?? ee,
-               Ee = fe.xd(),
+             const pr = null === rr || void 0 !== rr.cameraRigMode ? rr || this.Trr : null,
+               sr = pr?.rM() ?? rr,
+               Kr = sr.zB(),
```

#### 109. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1668` → after: `L1668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L1668) · [Before (L1668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L1668)

```diff
-               }(Ke || this.alwaysForcePOT) && (this._options.width || (ge = Ee.needPOTTextures ? (0, ke.f)(ge, Ne, this.scaleMode) : ge), this._options.height || (Ue = Ee.needPOTTextures ? (0, ke.f)(Ue, Ne, this.scaleMode) : Ue)), this.width === ge && this.height === Ue && (ie =  … [truncated]
+               }(Nr || this.alwaysForcePOT) && (this._options.width || (Sr = Kr.needPOTTextures ? (0, yr.d)(Sr, Cr, this.scaleMode) : Sr), this._options.height || (Rr = Kr.needPOTTextures ? (0, yr.d)(Rr, Cr, this.scaleMode) : Rr)), this.width === Sr && this.height === Rr && (qr =  … [truncated]
```

#### 110. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1672` → after: `L1672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L1672) · [Before (L1672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L1672)

```diff
-             return ie || (ie = this._getTarget()), this.enablePixelPerfectMode ? (this._scaleRatio.FPe(Qe / ge, Fe / Ue), this._engine.bindFramebuffer(ie, 0, Qe, Fe, this.forceFullscreenViewport)) : (this._scaleRatio.FPe(1, 1), this._engine.bindFramebuffer(ie, 0, void 0, void 0,  … [truncated]
+             return qr || (qr = this._getTarget()), this.enablePixelPerfectMode ? (this._scaleRatio.jtr(br / Sr, kr / Rr), this._engine.bindFramebuffer(qr, 0, br, kr, this.forceFullscreenViewport)) : (this._scaleRatio.jtr(1, 1), this._engine.bindFramebuffer(qr, 0, void 0, void 0,  … [truncated]
```

#### 111. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1686` → after: `L1686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L1686) · [Before (L1686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L1686)

```diff
-             return this._engine.enableEffect(this._effectWrapper.drawWrapper), this._engine.setState(!1), this._engine.setDepthBuffer(!1), this._engine.setDepthWrite(!1), this.alphaConstants && this.xd().setAlphaConstants(this.alphaConstants.r, this.alphaConstants.g, this.alphaCo … [truncated]
+             return this._engine.enableEffect(this._effectWrapper.drawWrapper), this._engine.setState(!1), this._engine.setDepthBuffer(!1), this._engine.setDepthWrite(!1), this.alphaConstants && this.zB().setAlphaConstants(this.alphaConstants.r, this.alphaConstants.g, this.alphaCo … [truncated]
```

#### 112. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1700` → after: `L1700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L1700) · [Before (L1700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L1700)

```diff
-             if (ee = ee || this.Ree, this._useExistingThinPostProcess || this._effectWrapper.dispose(), this._disposeTextures(), this._scene && this._scene.removePostProcess(this), this._parentContainer && (Me = this._parentContainer.postProcesses.indexOf(this), Me > -1 && this._ … [truncated]
+             if (rr = rr || this.Trr, this._useExistingThinPostProcess || this._effectWrapper.dispose(), this._disposeTextures(), this._scene && this._scene.removePostProcess(this), this._parentContainer && (Lr = this._parentContainer.postProcesses.indexOf(this), Lr > -1 && this._ … [truncated]
```

#### 113. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1702` → after: `L1702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L1702) · [Before (L1702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L1702)

```diff
-                 const ee = this.Ree._getFirstPostProcess();
+                 const rr = this.Trr._getFirstPostProcess();
```

#### 114. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1720` → after: `L1720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L1720) · [Before (L1720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L1720)

```diff
-             const Be = (0, Ue.e)(ee.customType);
+             const pr = (0, Rr.d)(rr.customType);
```

#### 115. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1730` → after: `L1730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L1730) · [Before (L1730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L1730)

```diff
-           Me = [(0, Fe.L)()], Qe = [(0, Fe.L)()], Ke = [(0, Fe.L)()], de = [(0, Fe.L)()], me = [(0, Fe.L)()], Re = [(0, Fe.m)()], ue = [(0, Fe.L)()], Ze = [(0, Fe.L)()], Se = [(0, Fe.L)()], re = [(0, Fe.L)()], Ie = [(0, Fe.L)()], De = [(0, Fe.L)()], be = [(0, Fe.L)()], ve = [(0,  … [truncated]
+           Lr = [(0, kr.T)()], br = [(0, kr.T)()], Nr = [(0, kr.T)()], Br = [(0, kr.T)()], ar = [(0, kr.T)()], Zr = [(0, kr.r)()], vr = [(0, kr.T)()], wr = [(0, kr.T)()], xr = [(0, kr.T)()], jr = [(0, kr.T)()], gr = [(0, kr.T)()], cr = [(0, kr.T)()], lr = [(0, kr.T)()], fr = [(0,  … [truncated]
```

#### 116. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1740` → after: `L1740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L1740) · [Before (L1740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L1740)

```diff
-           }, null, ae), (0, Be.j)(ee, null, Se, {
+           }, null, Er), (0, pr.h)(rr, null, xr, {
```

#### 117. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1750` → after: `L1750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L1750) · [Before (L1750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L1750)

```diff
-           }, null, ae), (0, Be.j)(null, null, Me, {
+           }, null, Er), (0, pr.h)(null, null, Lr, {
```

#### 118. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1763` → after: `L1763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L1763) · [Before (L1763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L1763)

```diff
-           }, oe, we), (0, Be.j)(null, null, Ke, {
+           }, Yr, Fr), (0, pr.h)(null, null, Nr, {
```

#### 119. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1776` → after: `L1776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L1776) · [Before (L1776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L1776)

```diff
-           }, Je, Xe), (0, Be.j)(null, null, de, {
+           }, ir, nr), (0, pr.h)(null, null, Br, {
```

#### 120. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1789` → after: `L1789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L1789) · [Before (L1789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L1789)

```diff
-           }, le, Ge), (0, Be.j)(null, null, me, {
+           }, Dr, Tr), (0, pr.h)(null, null, ar, {
```

#### 121. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1802` → after: `L1802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L1802) · [Before (L1802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L1802)

```diff
-           }, Ve, ye), (0, Be.j)(null, null, Re, {
+           }, Jr, Wr), (0, pr.h)(null, null, Zr, {
```

#### 122. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1815` → after: `L1815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/645.js#L1815) · [Before (L1815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/645.js#L1815)

```diff
-           }, Le, Ce), (0, Be.j)(null, null, ue, {
+           }, Pr, or), (0, pr.h)(null, null, vr, {
```
