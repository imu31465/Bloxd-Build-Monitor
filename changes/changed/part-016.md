# Changed — Bundle Modifications Report (Part 016 / 100)

- **Updated at**: `2027-01-01T01:01 JST`
- **Part**: `16 / 100` (**382** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 015](part-015.md) · [Part 017 →](part-017.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/130.js` (1snwdh.321deb68 → emduab.0f45d2ca · continued)

- **File**: `bundles/bloxd.io/chunks/js/130.js` (646 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a)

#### 556. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16980-L16981` → after: `L17688-L17690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR17688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L17688-L17690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L17688-L17690) · [Before (L16980-L16981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L16980-L16981)

```diff
-     remove(DD, ED) {
-       return this.update(DD, (DD => DD.filter((DD => DD !== ED))))
+ 
+     function MU(UU) {
+       return EU.e[UU].callStyle
```

#### 557. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16983-L17388` → after: `L17692-L17734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR17692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L17692-L17734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L17692-L17734) · [Before (L16983-L17388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L16983-L17388)

```diff
-     async update(DD, ED) {
-       var aD;
-       const cD = this.load(DD).then((async aD => {
-         var cD;
-         if (this.store.update) try {
-           return await this.store.update(this.storeKey(DD), (DD => ED(FD(DD) ? DD.slice(0, mD) : aD)))
-         } catch {}
-         const kD = ED(null !== (cD = await this.read(DD)) && void 0 !== cD ? cD : aD);
-         return await this.store.setItem(this.storeKey(DD), kD).catch((() => !1)), kD
-       }));
-       this.Dy.set(DD, cD);
-       const kD = await cD;
-       return null === (aD = this.signal) || void 0 === aD || aD.post(DD), kD
-     }
-     read(DD) {
-       return this.store.getItem(this.storeKey(DD)).then((DD => FD(DD) ? DD.slice(0, mD) : null)).catch((() => null))
- ... (390 more removed lines; see GitHub link above)
+ 
+     function KU(UU, pU) {
+       return UU.map((UU => EU.e[pU].lookupResult(UU.tool, UU.about, UU.text))).join("\n\n")
+     }
+ 
+     function VU(UU, pU, aU, cU) {
+       return pU.map((pU => EU.e[cU].fileResult(pU, UU[pU], pU === aU))).join("\n\n")
+     }
+ 
+     function bU(UU) {
+       const pU = null === UU.path ? UU.tool : `${UU.tool} ${UU.path}`;
+       var aU;
+       if ("prefab" === UU.reason) return `${pU}: ${null!==(aU=UU.detail)&&void 0!==aU?aU:"the prefab couldn't go in."} Nothing changed.`;
+       if ("missingArgs" === UU.reason) return `${pU}: the call was missing an argument it needs, so nothing changed.`;
+       if ("placeholder" === UU.reason) return "write_file" === UU.tool ? `${pU}: the content was only "..." or had a line standing in for the rest, so nothing changed. Send the whole file, every line of it.` : `${pU}: the code had a line standing in for code left out ("// ... exi … [truncated]
+       if ("unread" === UU.reason) return `${pU}: you hadn't seen this code, so writing it whole could have lost what it has, and nothing changed. Make the change from its code, which ${null!==UU.path&&(0,cU.g)(UU.path)?"view_world_code":"view_file"} shows.`;
+ ... (27 more added lines; see GitHub link above)
```

#### 558. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L17390-L17392` → after: `L17736-L17738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR17736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L17736-L17738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L17736-L17738) · [Before (L17390-L17392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L17390-L17392)

```diff
-       annotations: {
-         readOnlyHint: !1,
-         destructiveHint: !0,
+       HU = {
+         readOnlyHint: !0,
+         destructiveHint: !1,
```

#### 559. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L17395-L17410` → after: `L17741-L17757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR17741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L17741-L17757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L17741-L17757) · [Before (L17395-L17410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L17395-L17410)

```diff
-       }
-     }, {
-       name: "edit_file",
-       title: "Change part of a file",
-       description: "Changes one part of a file: the lines in search become the lines in replace",
-       inputSchema: {
-         type: "object",
-         properties: {
-           path: {
-             type: "string",
-             description: "The file's path, e.g. index.js"
-           },
-           why: TD,
-           search: {
-             type: "string",
-             description: "Lines to find, copied exactly from the current file"
+       },
+       sU = [{
+         name: "write_file",
+         title: "Write a file",
+         description: "Replaces a file with new code, or makes a new file",
+         inputSchema: {
+           type: "object",
+           properties: {
+             path: {
+               type: "string",
+               description: "The file's path, e.g. index.js"
+             },
+             why: dU,
+             content: {
+               type: "string",
+               description: "The whole new file"
+ ... (1 more added lines; see GitHub link above)
```

#### 560. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L17412-L17415` → after: `L17759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR17759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L17759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L17759) · [Before (L17412-L17415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L17412-L17415)

```diff
-           replace: {
-             type: "string",
-             description: "Lines to put instead"
-           }
+           required: ["path", "content"]
```

#### 561. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L17417-L17434` → after: `L17761-L17786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR17761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L17761-L17786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L17761-L17786) · [Before (L17417-L17434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L17417-L17434)

```diff
-         required: ["path", "search", "replace"]
-       },
-       annotations: {
-         readOnlyHint: !1,
-         destructiveHint: !0,
-         idempotentHint: !1,
-         openWorldHint: !1
-       }
-     }, {
-       name: "replace_function",
-       title: "Replace a function",
-       description: "Replaces one whole function or callback, found by its name, with new code; adds it at the end when the file has none by that name",
-       inputSchema: {
-         type: "object",
-         properties: {
-           path: {
- ... (2 more removed lines; see GitHub link above)
+         annotations: {
+           readOnlyHint: !1,
+           destructiveHint: !0,
+           idempotentHint: !0,
+           openWorldHint: !1
+         }
+       }, {
+         name: "edit_file",
+         title: "Change part of a file",
+         description: "Changes one part of a file: the lines in search become the lines in replace",
+         inputSchema: {
+           type: "object",
+           properties: {
+             path: {
+               type: "string",
+               description: "The file's path, e.g. index.js"
+ ... (10 more added lines; see GitHub link above)
```

#### 562. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L17436-L17438` → after: `L17788-L17815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR17788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L17788-L17815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L17788-L17815) · [Before (L17436-L17438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L17436-L17438)

```diff
-           name: {
-             type: "string",
-             description: "The function's or callback's name, e.g. onPlayerJoin"
+           required: ["path", "search", "replace"]
+         },
+         annotations: {
+           readOnlyHint: !1,
+           destructiveHint: !0,
+           idempotentHint: !1,
+           openWorldHint: !1
+         }
+       }, {
+         name: "replace_function",
+         title: "Replace a function",
+         description: "Replaces one whole function or callback, found by its name, with new code; adds it at the end when the file has none by that name",
+         inputSchema: {
+           type: "object",
+           properties: {
+             path: {
+ ... (12 more added lines; see GitHub link above)
```

#### 563. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L17440-L17444` → after: `L17817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR17817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L17817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L17817) · [Before (L17440-L17444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L17440-L17444)

```diff
-           why: TD,
-           code: {
-             type: "string",
-             description: "The whole new function"
-           }
+           required: ["path", "name", "code"]
```

#### 564. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L17446-L17463` → after: `L17819-L17844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR17819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L17819-L17844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L17819-L17844) · [Before (L17446-L17463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L17446-L17463)

```diff
-         required: ["path", "name", "code"]
-       },
-       annotations: {
-         readOnlyHint: !1,
-         destructiveHint: !0,
-         idempotentHint: !0,
-         openWorldHint: !1
-       }
-     }, {
-       name: "insert_code",
-       title: "Add new code",
-       description: "Adds new code to a file without changing any code already there",
-       inputSchema: {
-         type: "object",
-         properties: {
-           path: {
- ... (2 more removed lines; see GitHub link above)
+         annotations: {
+           readOnlyHint: !1,
+           destructiveHint: !0,
+           idempotentHint: !0,
+           openWorldHint: !1
+         }
+       }, {
+         name: "insert_code",
+         title: "Add new code",
+         description: "Adds new code to a file without changing any code already there",
+         inputSchema: {
+           type: "object",
+           properties: {
+             path: {
+               type: "string",
+               description: "The file's path, e.g. index.js"
+ ... (10 more added lines; see GitHub link above)
```

#### 565. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L17465-L17467` → after: `L17846-L17873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR17846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L17846-L17873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L17846-L17873) · [Before (L17465-L17467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L17465-L17467)

```diff
-           after: {
-             type: "string",
-             description: 'Where it goes: "top", "end", or the name of the function to put it after'
+           required: ["path", "after", "code"]
+         },
+         annotations: {
+           readOnlyHint: !1,
+           destructiveHint: !1,
+           idempotentHint: !1,
+           openWorldHint: !1
+         }
+       }, {
+         name: "use_prefab",
+         title: "Use a ready-made game",
+         description: "Puts a prefab (ready-made, tested code for a game or a feature) into a file, with its settings filled in. The code goes in by itself and fits around the code already there",
+         inputSchema: {
+           type: "object",
+           properties: {
+             name: {
+ ... (12 more added lines; see GitHub link above)
```

#### 566. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L17469-L17473` → after: `L17875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR17875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L17875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L17875) · [Before (L17469-L17473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L17469-L17473)

```diff
-           why: TD,
-           code: {
-             type: "string",
-             description: "Only the new code"
-           }
+           required: ["name"]
```

#### 567. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L17475-L17492` → after: `L17877-L17893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR17877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L17877-L17893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L17877-L17893) · [Before (L17475-L17492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L17475-L17492)

```diff
-         required: ["path", "after", "code"]
-       },
-       annotations: {
-         readOnlyHint: !1,
-         destructiveHint: !1,
-         idempotentHint: !1,
-         openWorldHint: !1
-       }
-     }, {
-       name: "use_prefab",
-       title: "Use a ready-made game",
-       description: "Puts a prefab (ready-made, tested code for a game or a feature) into a file, with its settings filled in. The code goes in by itself and fits around the code already there",
-       inputSchema: {
-         type: "object",
-         properties: {
-           name: {
- ... (2 more removed lines; see GitHub link above)
+         annotations: {
+           readOnlyHint: !1,
+           destructiveHint: !1,
+           idempotentHint: !0,
+           openWorldHint: !1
+         }
+       }, {
+         name: "add_world_code",
+         title: "Add to World Code",
+         description: "For a code block: the part of the request that needs World Code, which the creator adds there",
+         inputSchema: {
+           type: "object",
+           properties: {
+             code: {
+               type: "string",
+               description: "Only the World Code to add"
+ ... (1 more added lines; see GitHub link above)
```

#### 568. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L17494-L17496` → after: `L17895-L17918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR17895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L17895-L17918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L17895-L17918) · [Before (L17494-L17496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L17494-L17496)

```diff
-           settings: {
-             type: "string",
-             description: 'The settings to change, one per line as key: value, e.g. finishBlock: "Block of Gold"'
+           required: ["code"]
+         },
+         annotations: {
+           readOnlyHint: !1,
+           destructiveHint: !1,
+           idempotentHint: !0,
+           openWorldHint: !1
+         }
+       }, {
+         name: "edit_code_in_place",
+         title: "Change my code now",
+         description: "Changes one part of the code open in the editor straight away, as the Apply button does: the lines in search become the lines in replace",
+         inputSchema: {
+           type: "object",
+           properties: {
+             why: dU,
+ ... (8 more added lines; see GitHub link above)
```

#### 569. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L17498-L17500` → after: `L17920-L17956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR17920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L17920-L17956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L17920-L17956) · [Before (L17498-L17500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L17498-L17500)

```diff
-           path: {
-             type: "string",
-             description: "The file's path, e.g. index.js"
+           required: ["search", "replace"]
+         },
+         annotations: {
+           readOnlyHint: !1,
+           destructiveHint: !0,
+           idempotentHint: !1,
+           openWorldHint: !1
+         },
+         _meta: {
+           appliesAtOnce: !0
+         }
+       }, {
+         name: "export_game",
+         title: "Save my game",
+         description: "Saves the world and its code as the creator's custom game, as the Code Editor's Export button does. Only this call saves: an answer that says it saved without it saves nothing",
+         inputSchema: {
+ ... (21 more added lines; see GitHub link above)
```

#### 570. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L17502` → after: `L17958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR17958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L17958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L17958) · [Before (L17502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L17502)

```diff
-           why: TD
+           required: []
```

#### 571. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L17504-L17522` → after: `L17960-L17986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR17960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L17960-L17986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L17960-L17986) · [Before (L17504-L17522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L17504-L17522)

```diff
-         required: ["name"]
-       },
-       annotations: {
-         readOnlyHint: !1,
-         destructiveHint: !1,
-         idempotentHint: !0,
-         openWorldHint: !1
-       }
-     }, {
-       name: "add_world_code",
-       title: "Add to World Code",
-       description: "For a code block: the part of the request that needs World Code, which the creator adds there",
-       inputSchema: {
-         type: "object",
-         properties: {
-           code: {
- ... (3 more removed lines; see GitHub link above)
+         annotations: {
+           readOnlyHint: !1,
+           destructiveHint: !1,
+           idempotentHint: !0,
+           openWorldHint: !1
+         }
+       }, {
+         name: "ask_creator",
+         title: "Ask you a question",
+         description: "Asks the creator one multiple-choice question instead of changing code, only when the request is too unclear to build anything sensible. Never asks for personal details",
+         inputSchema: {
+           type: "object",
+           properties: {
+             question: {
+               type: "string",
+               description: "One short question"
+ ... (11 more added lines; see GitHub link above)
```

#### 572. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L17524-L17542` → after: `L17988-L18004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR17988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L17988-L18004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L17988-L18004) · [Before (L17524-L17542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L17524-L17542)

```diff
-         required: ["code"]
-       },
-       annotations: {
-         readOnlyHint: !1,
-         destructiveHint: !1,
-         idempotentHint: !0,
-         openWorldHint: !1
-       }
-     }, {
-       name: "edit_code_in_place",
-       title: "Change my code now",
-       description: "Changes one part of the code open in the editor straight away, as the Apply button does: the lines in search become the lines in replace",
-       inputSchema: {
-         type: "object",
-         properties: {
-           why: TD,
- ... (3 more removed lines; see GitHub link above)
+         annotations: {
+           readOnlyHint: !0,
+           destructiveHint: !1,
+           idempotentHint: !0,
+           openWorldHint: !1
+         }
+       }, {
+         name: "plan",
+         title: "Plan a big request in steps",
+         description: "Splits a big request into 2 to 5 small steps instead of building it all at once. The creator builds and tries them one at a time. Writes no code: never in the same answer as a change",
+         inputSchema: {
+           type: "object",
+           properties: {
+             steps: {
+               type: "string",
+               description: "2 to 5 short steps, one per line, each small enough to build and try on its own"
+ ... (1 more added lines; see GitHub link above)
```

#### 573. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L17544-L17547` → after: `L18006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18006) · [Before (L17544-L17547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L17544-L17547)

```diff
-           replace: {
-             type: "string",
-             description: "Lines to put instead"
-           }
+           required: ["steps"]
```

#### 574. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L17549-L17585` → after: `L18008-L18026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18008-L18026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18008-L18026) · [Before (L17549-L17585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L17549-L17585)

```diff
-         required: ["search", "replace"]
-       },
-       annotations: {
-         readOnlyHint: !1,
-         destructiveHint: !0,
-         idempotentHint: !1,
-         openWorldHint: !1
-       },
-       _meta: {
-         appliesAtOnce: !0
-       }
-     }, {
-       name: "export_game",
-       title: "Save my game",
-       description: "Saves the world and its code as the creator's custom game, as the Code Editor's Export button does. Only this call saves: an answer that says it saved without it saves nothing",
-       inputSchema: {
- ... (21 more removed lines; see GitHub link above)
+         annotations: {
+           readOnlyHint: !0,
+           destructiveHint: !1,
+           idempotentHint: !0,
+           openWorldHint: !1
+         }
+       }, {
+         name: "remember",
+         title: "Remember something about your game",
+         description: "Suggests one short note about the creator's game (its idea, rules, or names in it) to keep in AI notes, which goes with every later request. The creator says yes or no before it is kept. Never personal details",
+         inputSchema: {
+           type: "object",
+           properties: {
+             note: {
+               type: "string",
+               description: "One short sentence about the game, under 120 characters"
+ ... (3 more added lines; see GitHub link above)
```

#### 575. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L17587-L17604` → after: `L18028-L18044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18028-L18044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18028-L18044) · [Before (L17587-L17604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L17587-L17604)

```diff
-         required: []
-       },
-       annotations: {
-         readOnlyHint: !1,
-         destructiveHint: !1,
-         idempotentHint: !0,
-         openWorldHint: !1
-       }
-     }, {
-       name: "ask_creator",
-       title: "Ask you a question",
-       description: "Asks the creator one multiple-choice question instead of changing code, only when the request is too unclear to build anything sensible. Never asks for personal details",
-       inputSchema: {
-         type: "object",
-         properties: {
-           question: {
- ... (2 more removed lines; see GitHub link above)
+         annotations: {
+           readOnlyHint: !1,
+           destructiveHint: !1,
+           idempotentHint: !0,
+           openWorldHint: !1
+         }
+       }, {
+         name: "view_file",
+         title: "Look at a file",
+         description: "Shows the whole code of one of the creator's files, from the list of their files. Look at a file before changing it",
+         inputSchema: {
+           type: "object",
+           properties: {
+             path: {
+               type: "string",
+               description: "The file's path, e.g. shop.js"
+ ... (1 more added lines; see GitHub link above)
```

#### 576. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L17606-L17608` → after: `L18046-L18075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18046-L18075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18046-L18075) · [Before (L17606-L17608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L17606-L17608)

```diff
-           choices: {
-             type: "string",
-             description: "2 to 4 short answers, one per line"
+           required: ["path"]
+         },
+         annotations: HU,
+         _meta: {
+           isLookup: !0
+         }
+       }, {
+         name: "view_world_code",
+         title: "Look at World Code",
+         description: "For a code block: shows every World Code file, so the answer can change World Code itself",
+         inputSchema: {
+           type: "object",
+           properties: {},
+           required: []
+         },
+         annotations: HU,
+ ... (14 more added lines; see GitHub link above)
```

#### 577. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L17610-L17613` → after: `L18077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18077) · [Before (L17610-L17613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L17610-L17613)

```diff
-           allow_other: {
-             type: "string",
-             description: '"true" to let them type their own answer too, "false" if the choices are all there is'
-           }
+           required: []
```

#### 578. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L17615-L17633` → after: `L18079-L18090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18079-L18090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18079-L18090) · [Before (L17615-L17633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L17615-L17633)

```diff
-         required: ["question", "choices"]
-       },
-       annotations: {
-         readOnlyHint: !0,
-         destructiveHint: !1,
-         idempotentHint: !0,
-         openWorldHint: !1
-       }
-     }, {
-       name: "plan",
-       title: "Plan a big request in steps",
-       description: "Splits a big request into 2 to 5 small steps instead of building it all at once. The creator builds and tries them one at a time. Writes no code: never in the same answer as a change",
-       inputSchema: {
-         type: "object",
-         properties: {
-           steps: {
- ... (3 more removed lines; see GitHub link above)
+         annotations: HU,
+         _meta: {
+           isLookup: !0
+         }
+       }, {
+         name: "view_game_state",
+         title: "Look at the game",
+         description: "Shows what the creator sees in their world now: where they stand, their health, creative mode, what they hold and their inventory, and the players and mobs near them",
+         inputSchema: {
+           type: "object",
+           properties: {},
+           required: []
```

#### 579. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L17635-L17653` → after: `L18092-L18108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18092-L18108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18092-L18108) · [Before (L17635-L17653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L17635-L17653)

```diff
-         required: ["steps"]
-       },
-       annotations: {
-         readOnlyHint: !0,
-         destructiveHint: !1,
-         idempotentHint: !0,
-         openWorldHint: !1
-       }
-     }, {
-       name: "remember",
-       title: "Remember something about your game",
-       description: "Suggests one short note about the creator's game (its idea, rules, or names in it) to keep in AI notes, which goes with every later request. The creator says yes or no before it is kept. Never personal details",
-       inputSchema: {
-         type: "object",
-         properties: {
-           note: {
- ... (3 more removed lines; see GitHub link above)
+         annotations: HU,
+         _meta: {
+           isLookup: !0
+         }
+       }, {
+         name: "fetch_url",
+         title: "Read a docs page",
+         description: `Reads a page of Bloxd's docs as Markdown. ${EU.l} lists every page with its link; then read the page, or the part of a long page, you need`,
+         inputSchema: {
+           type: "object",
+           properties: {
+             url: {
+               type: "string",
+               description: `${EU.l}, or a page it links to`
+             }
+           },
+ ... (1 more added lines; see GitHub link above)
```

#### 580. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L17655-L17673` → after: `L18110-L18130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18110-L18130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18110-L18130) · [Before (L17655-L17673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L17655-L17673)

```diff
-         required: ["note"]
-       },
-       annotations: {
-         readOnlyHint: !1,
-         destructiveHint: !1,
-         idempotentHint: !0,
-         openWorldHint: !1
-       }
-     }, {
-       name: "view_file",
-       title: "Look at a file",
-       description: "Shows the whole code of one of the creator's files, from the list of their files. Look at a file before changing it",
-       inputSchema: {
-         type: "object",
-         properties: {
-           path: {
- ... (3 more removed lines; see GitHub link above)
+         annotations: HU,
+         _meta: {
+           isLookup: !0
+         }
+       }, {
+         name: "get_docs",
+         title: "Read the docs",
+         description: "Lists every api method, callback or client option, a line each, or shows the full docs of one of them: its arguments, what it returns and an example",
+         inputSchema: {
+           type: "object",
+           properties: {
+             list: {
+               type: "string",
+               description: `${XU}, to list every one of them`
+             },
+             name: {
+ ... (5 more added lines; see GitHub link above)
```

#### 581. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L17675-L17704` → after: `L18132-L18148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18132-L18148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18132-L18148) · [Before (L17675-L17704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L17675-L17704)

```diff
-         required: ["path"]
-       },
-       annotations: vD,
-       _meta: {
-         isLookup: !0
-       }
-     }, {
-       name: "view_world_code",
-       title: "Look at World Code",
-       description: "For a code block: shows every World Code file, so the answer can change World Code itself",
-       inputSchema: {
-         type: "object",
-         properties: {},
-         required: []
-       },
-       annotations: vD,
- ... (14 more removed lines; see GitHub link above)
+         annotations: HU,
+         _meta: {
+           isLookup: !0
+         }
+       }, {
+         name: "find_names",
+         title: "Look up block and item names",
+         description: "Finds the exact block, item and mob names that match some words",
+         inputSchema: {
+           type: "object",
+           properties: {
+             words: {
+               type: "string",
+               description: "A few words, e.g. gold sword"
+             }
+           },
+ ... (1 more added lines; see GitHub link above)
```

#### 582. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L17706-L17735` → after: `L18150-L18166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18150-L18166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18150-L18166) · [Before (L17706-L17735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L17706-L17735)

```diff
-         required: []
-       },
-       annotations: vD,
-       _meta: {
-         isLookup: !0
-       }
-     }, {
-       name: "view_game_state",
-       title: "Look at the game",
-       description: "Shows what the creator sees in their world now: where they stand, their health, creative mode, what they hold and their inventory, and the players and mobs near them",
-       inputSchema: {
-         type: "object",
-         properties: {},
-         required: []
-       },
-       annotations: vD,
- ... (14 more removed lines; see GitHub link above)
+         annotations: HU,
+         _meta: {
+           isLookup: !0
+         }
+       }, {
+         name: "list_prefabs",
+         title: "Look at ready-made games",
+         description: "Lists the prefabs (ready-made games and features) of one kind of game, with their settings, and the ready-made functions for it",
+         inputSchema: {
+           type: "object",
+           properties: {
+             category: {
+               type: "string",
+               description: "The kind of game, e.g. pvp; left out, every prefab"
+             }
+           },
+ ... (1 more added lines; see GitHub link above)
```

#### 583. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L17737-L17752` → after: `L18168-L18182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18168-L18182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18168-L18182) · [Before (L17737-L17752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L17737-L17752)

```diff
-         required: ["url"]
-       },
-       annotations: vD,
-       _meta: {
-         isLookup: !0
-       }
-     }, {
-       name: "get_docs",
-       title: "Read the docs",
-       description: "Lists every api method, callback or client option, a line each, or shows the full docs of one of them: its arguments, what it returns and an example",
-       inputSchema: {
-         type: "object",
-         properties: {
-           list: {
-             type: "string",
-             description: `${kD}, to list every one of them`
+         annotations: HU,
+         _meta: {
+           isLookup: !0
+         }
+       }, {
+         name: "view_prefab",
+         title: "Look at a ready-made game",
+         description: "Shows one prefab in full: how it plays, every setting with its default, and the functions to replace by name to change it",
+         inputSchema: {
+           type: "object",
+           properties: {
+             name: {
+               type: "string",
+               description: "The prefab's name, e.g. parkour"
+             }
```

#### 584. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L17754-L17757` → after: `L18184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18184) · [Before (L17754-L17757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L17754-L17757)

```diff
-           name: {
-             type: "string",
-             description: "One exact name to show in full, e.g. setClientOption, onPlayerJoin or RightInfoText"
-           }
+           required: ["name"]
```

#### 585. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L17759-L17775` → after: `L18186-L18197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18186-L18197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18186-L18197) · [Before (L17759-L17775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L17759-L17775)

```diff
-         required: []
-       },
-       annotations: vD,
-       _meta: {
-         isLookup: !0
-       }
-     }, {
-       name: "find_names",
-       title: "Look up block and item names",
-       description: "Finds the exact block, item and mob names that match some words",
-       inputSchema: {
-         type: "object",
-         properties: {
-           words: {
-             type: "string",
-             description: "A few words, e.g. gold sword"
- ... (1 more removed lines; see GitHub link above)
+         annotations: HU,
+         _meta: {
+           isLookup: !0
+         }
+       }, {
+         name: "view_errors",
+         title: "Look at errors",
+         description: "Shows every error their world showed recently, not only the newest few",
+         inputSchema: {
+           type: "object",
+           properties: {},
+           required: []
```

#### 586. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L17777-L17781` → after: `L18199-L18240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18199-L18240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18199-L18240) · [Before (L17777-L17781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L17777-L17781)

```diff
-         required: ["words"]
-       },
-       annotations: vD,
-       _meta: {
-         isLookup: !0
+         annotations: HU,
+         _meta: {
+           isLookup: !0
+         }
+       }];
+ 
+     function hU(UU) {
+       return sU.some((pU => pU.name === UU))
+     }
+ 
+     function DU(UU) {
+       var pU;
+       return !0 === (null === (pU = vU(UU)._meta) || void 0 === pU ? void 0 : pU.isLookup)
+     }
+ 
+     function vU(UU) {
+ ... (26 more added lines; see GitHub link above)
```

#### 587. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L17783-L17799` → after: `L18242-L18285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18242-L18285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18242-L18285) · [Before (L17783-L17799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L17783-L17799)

```diff
-     }, {
-       name: "list_prefabs",
-       title: "Look at ready-made games",
-       description: "Lists the prefabs (ready-made games and features) of one kind of game, with their settings, and the ready-made functions for it",
-       inputSchema: {
-         type: "object",
-         properties: {
-           category: {
-             type: "string",
-             description: "The kind of game, e.g. pvp; left out, every prefab"
-           }
-         },
-         required: []
-       },
-       annotations: vD,
-       _meta: {
- ... (1 more removed lines; see GitHub link above)
+     }
+ 
+     function sU(UU, pU) {
+       let aU = UU;
+       try {
+         const pU = JSON.parse(UU),
+           EU = pU.error && "object" === typeof pU.error ? pU.error.message : void 0,
+           cU = [pU.error, EU, pU.message].find((UU => "string" === typeof UU));
+         aU = "string" === typeof cU ? cU : UU
+       } catch {}
+       const EU = pU.reduce(((UU, pU) => DU(UU, pU)), aU.replace(/\s+/g, " ").trim()).slice(0, 200);
+       return "" === EU ? void 0 : EU
+     }
+ 
+     function hU(UU) {
+       const pU = [];
+ ... (28 more added lines; see GitHub link above)
```

#### 588. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L17801-L17817` → after: `L18287-L18312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18287-L18312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18287-L18312) · [Before (L17801-L17817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L17801-L17817)

```diff
-     }, {
-       name: "view_prefab",
-       title: "Look at a ready-made game",
-       description: "Shows one prefab in full: how it plays, every setting with its default, and the functions to replace by name to change it",
-       inputSchema: {
-         type: "object",
-         properties: {
-           name: {
-             type: "string",
-             description: "The prefab's name, e.g. parkour"
-           }
-         },
-         required: ["name"]
-       },
-       annotations: vD,
-       _meta: {
- ... (1 more removed lines; see GitHub link above)
+     }
+     const AU = 16,
+       nU = 48,
+       MU = 240;
+ 
+     function KU(UU, pU) {
+       var aU, EU;
+       const cU = pU.trimStart(),
+         XU = UU.trimStart();
+       if (XU.length >= AU && cU.startsWith(XU.slice(0, MU))) return cU;
+       const dU = null !== (aU = null === (EU = UU.match(/```/g)) || void 0 === EU ? void 0 : EU.length) && void 0 !== aU ? aU : 0,
+         HU = PU(UU) !== UU.trim() || dU % 2 === 1 ? nU : AU;
+       for (let sU = Math.min(UU.length, cU.length, 4e3); sU >= HU; sU--)
+         if (UU.endsWith(cU.slice(0, sU))) return UU + cU.slice(sU);
+       return UU + pU
+     }
+ ... (10 more added lines; see GitHub link above)
```

#### 589. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L17819-L17830` → after: `L18314-L18323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18314-L18323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18314-L18323) · [Before (L17819-L17830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L17819-L17830)

```diff
-     }, {
-       name: "view_errors",
-       title: "Look at errors",
-       description: "Shows every error their world showed recently, not only the newest few",
-       inputSchema: {
-         type: "object",
-         properties: {},
-         required: []
-       },
-       annotations: vD,
-       _meta: {
-         isLookup: !0
+     }
+ 
+     function CU(UU) {
+       var pU;
+       const aU = UU.at(-1);
+       if (!aU || null !== (0, dU.k)(aU.name, aU.args) || bU(aU.args)) return;
+       const EU = null === (pU = /"path"\s*:\s*"((?:[^"\\]|\\.)*)"/.exec(aU.args)) || void 0 === pU ? void 0 : pU[1];
+       return {
+         name: aU.name || "write_file",
+         path: EU
```

#### 590. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L17832` → after: `L18325-L18328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18325-L18328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18325-L18328) · [Before (L17832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L17832)

```diff
-     }];
+     }
+     const rU = 1e4,
+       TU = 3e5,
+       fU = 16e3;
```

#### 591. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L17834-L17976` → after: `L18330-L18367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18330-L18367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18330-L18367) · [Before (L17834-L17976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L17834-L17976)

```diff
-   function sD(DD) {
-     return nD.some((ED => ED.name === DD))
-   }
- 
-   function ID(DD) {
-     var ED;
-     return !0 === (null === (ED = uD(DD)._meta) || void 0 === ED ? void 0 : ED.isLookup)
-   }
- 
-   function uD(DD) {
-     const ED = nD.find((ED => ED.name === DD));
-     if (!ED) throw new Error(`No AI Helper tool ${DD}`);
-     return ED
-   }
- }, 55830: (DD, ED, aD) => {
-   aD.d(ED, {
- ... (127 more removed lines; see GitHub link above)
+     function WU(UU) {
+       const pU = UU.headers.get("retry-after");
+       if (!pU) return;
+       const aU = Number(pU);
+       return Number.isFinite(aU) ? 1e3 * aU : Math.max(0, Date.parse(pU) - Date.now()) || void 0
+     }
+ 
+     function qU(UU, pU, aU) {
+       const EU = !("gemini" === UU && 429 === pU) && /credit|quota|billing|balance|payment|spend|budget|limit[ _]exceeded|key limit/i.test(aU);
+       return 401 === pU ? "badKey" : 404 !== pU && 400 !== pU || !/model_not_found|not_found_error[^\n]{0,80}model:|models?\b[^\n]{0,80}?(does not exist|not found)|no such model|unknown model|(invalid|not a valid) model/i.test(aU) ? 402 === pU || (400 === pU || 403 === pU || 429  … [truncated]
+     }
+     async function lU(UU, pU, aU, EU) {
+       if ("custom" !== UU && !(0, XU.i)(pU)) throw new Error(`AI key request to an unknown host for ${UU}`);
+       const cU = await fetch(pU, {
+         ...aU,
+         credentials: "omit",
+ ... (22 more added lines; see GitHub link above)
```

#### 592. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L17987-L18093` → after: `L18378-L18424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18378-L18424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18378-L18424) · [Before (L17987-L18093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L17987-L18093)

```diff
-     }(DD, ED.index)));
-     return cD && cD.index < ED && (ED = cD.index), DD.slice(0, ED).replace(/```[\w-]*\s*$/, "").trim()
-   }
- 
-   function wD(DD, ED) {
-     let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "simple",
-       cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
-     const {
-       answer: kD,
-       reasoning: TD,
-       mED: nD,
-       isCutShort: sD,
-       nativeCalls: SD = []
-     } = ED, FD = kD.replace(/<think>[\s\S]*?<\/think>/g, ""), jD = "" === cD ? FD.trim() : function(DD, ED) {
-       var aD, cD;
-       const mD = ED.trimStart(),
- ... (91 more removed lines; see GitHub link above)
+     }
+ 
+     function PU(UU) {
+       let pU = UU.length;
+       const aU = UU.lastIndexOf("<tool_call"); - 1 === aU || UU.includes("</tool_call>", aU) || (pU = aU);
+       const EU = [...UU.matchAll(/\{\s*"(?:jsonrpc|name|tool|method|function)"/g)].find((pU => null === FU(UU, pU.index)));
+       return EU && EU.index < pU && (pU = EU.index), UU.slice(0, pU).replace(/```[\w-]*\s*$/, "").trim()
+     }
+ 
+     function IU(UU, pU) {
+       let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "simple",
+         EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
+       const {
+         answer: XU,
+         reasoning: dU,
+         lT: sU,
+ ... (31 more added lines; see GitHub link above)
```

#### 593. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18095-L18116` → after: `L18426-L18530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18426-L18530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18426-L18530) · [Before (L18095-L18116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L18095-L18116)

```diff
-       gemini: {
-         fast: [{
-           id: "gemini-3.5-flash-lite",
-           name: "Gemini 3.5 Flash-Lite"
-         }, {
-           id: "gemini-3.1-flash-lite",
-           name: "Gemini 3.1 Flash-Lite"
-         }],
-         smart: [{
-           id: "gemini-3.8-flash",
-           name: "Gemini 3.8 Flash"
-         }, {
-           id: "gemini-3.6-flash",
-           name: "Gemini 3.6 Flash"
-         }],
-         smartest: [{
- ... (6 more removed lines; see GitHub link above)
+       cU = {
+         anthropic: {
+           fast: [{
+             id: "claude-haiku-5-5",
+             name: "Claude Haiku 5.5"
+           }, {
+             id: "claude-haiku-4-5",
+             name: "Claude Haiku 4.5"
+           }],
+           smart: [{
+             id: "claude-sonnet-5-5",
+             name: "Claude Sonnet 5.5"
+           }, {
+             id: "claude-sonnet-5",
+             name: "Claude Sonnet 5"
+           }, {
+ ... (89 more added lines; see GitHub link above)
```

#### 594. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18118-L18142` → after: `L18532-L18563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18532-L18563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18532-L18563) · [Before (L18118-L18142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L18118-L18142)

```diff
-       openrouter: {
-         fast: [{
-           id: "anthropic/claude-haiku-5.5",
-           name: "Claude Haiku 5.5"
-         }, {
-           id: "anthropic/claude-haiku-4.5",
-           name: "Claude Haiku 4.5"
-         }],
-         smart: [{
-           id: "anthropic/claude-sonnet-5.5",
-           name: "Claude Sonnet 5.5"
-         }, {
-           id: "anthropic/claude-sonnet-5",
-           name: "Claude Sonnet 5"
-         }, {
-           id: "anthropic/claude-sonnet-4.6",
- ... (9 more removed lines; see GitHub link above)
+       XU = 20;
+ 
+     function dU(UU) {
+       return /claude-(sonnet|opus|fable)|gpt-5(\.\d+)?($|-codex|-pro|-sol)|gpt-6(\.\d+)?-(sol|astra)|gemini-[\d.]+-pro|gemini-4/.test(UU) ? "mcp" : "simple"
+     }
+ 
+     function HU(UU, pU) {
+       return "custom" !== UU && /claude-|gpt-|gemini-/.test(pU)
+     }
+ 
+     function sU(UU, pU) {
+       if ("custom" === UU) return [];
+       const aU = new Set(pU.map((UU => UU.id))),
+         EU = cU[UU];
+       return Object.keys(EU).flatMap((cU => {
+         const XU = EU[cU].find((UU => aU.has(UU.id)));
+ ... (16 more added lines; see GitHub link above)
```

#### 595. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18144-L18145` → after: `L18565-L18625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18565-L18625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18565-L18625) · [Before (L18144-L18145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L18144-L18145)

```diff
-     },
-     kD = 20;
+     }
+ 
+     function DU(UU, pU) {
+       return "custom" !== UU ? sU(UU, pU) : pU.slice(0, XU).map((aU => hU(UU, aU.id, pU)))
+     }
+ 
+     function vU(UU) {
+       var pU;
+       return null !== (pU = UU.find((UU => "smart" === UU.tier))) && void 0 !== pU ? pU : UU[0]
+     }
+   },
+   56086: (UU, pU, aU) => {
+     aU.d(pU, {
+       e: () => HU,
+       h: () => sU,
+       i: () => dU,
+ ... (45 more added lines; see GitHub link above)
```

#### 596. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18147-L18149` → after: `L18627-L18629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18627-L18629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18627-L18629) · [Before (L18147-L18149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L18147-L18149)

```diff
-   function TD(DD) {
-     return /claude-(sonnet|opus|fable)|gpt-5(\.\d+)?($|-codex|-pro|-sol)|gpt-6(\.\d+)?-(sol|astra)|gemini-[\d.]+-pro|gemini-4/.test(DD) ? "mcp" : "simple"
-   }
+     function dU(UU) {
+       return XU.has(new URL(UU).host)
+     }
```

#### 597. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18151-L18153` → after: `L18631-L18633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18631-L18633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18631-L18633) · [Before (L18151-L18153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L18151-L18153)

```diff
-   function vD(DD, ED) {
-     return "custom" !== DD && /claude-|gpt-|gemini-/.test(ED)
-   }
+     function HU(UU) {
+       return UU.trim().replace(/^[A-Z_]+\s*=\s*/, "").replace(/^["'`]+|["'`]+$/g, "").replace(/^Bearer\s+/i, "").replace(/\s+/g, "")
+     }
```

#### 598. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18155-L18162` → after: `L18635-L18636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18635-L18636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18635-L18636) · [Before (L18155-L18162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L18155-L18162)

```diff
-   function nD(DD, ED, aD) {
-     var cD;
-     const mD = aD.find((DD => DD.id === ED));
-     return {
-       id: ED,
-       name: null !== (cD = null === mD || void 0 === mD ? void 0 : mD.name) && void 0 !== cD ? cD : ED,
-       callFormat: TD(ED),
-       nativeTools: vD(DD, ED)
+     function sU(UU) {
+       return UU.startsWith("sk-or-") ? "openrouter" : UU.startsWith("sk-ant-") ? "anthropic" : UU.startsWith("AIza") ? "gemini" : UU.startsWith("sk-") ? "openai" : null
```

#### 599. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18166-L18262` → after: `L18639-L18644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18639-L18644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18639-L18644) · [Before (L18166-L18262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L18166-L18262)

```diff
-   function sD(DD, ED) {
-     return "custom" !== DD ? function(DD, ED) {
-       if ("custom" === DD) return [];
-       const aD = new Set(ED.map((DD => DD.id))),
-         cD = mD[DD];
-       return Object.keys(cD).flatMap((mD => {
-         const kD = cD[mD].find((DD => aD.has(DD.id)));
-         return kD ? [{
-           ...nD(DD, kD.id, ED),
-           name: kD.name,
-           tier: mD
-         }] : []
-       }))
-     }(DD, ED) : ED.slice(0, kD).map((aD => nD(DD, aD.id, ED)))
-   }
- 
- ... (81 more removed lines; see GitHub link above)
+     function hU(UU, pU) {
+       var aU, EU;
+       if ("" === UU) return "no key needed";
+       if (UU.length <= 12) return "\u2022\u2022\u2022\u2022";
+       if ("custom" === pU) return `key \u2026${UU.slice(-4)}`;
+       return `${(null!==(aU=null===(EU=/^[a-zA-Z]+-/.exec(UU))||void 0===EU?void 0:EU[0])&&void 0!==aU?aU:UU.slice(0,4)).slice(0,6)}\u2026${UU.slice(-4)}`
```

#### 600. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18264-L18325` → after: `L18646-L18655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18646-L18655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18646-L18655) · [Before (L18264-L18325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L18264-L18325)

```diff
-     const aD = "localhost" === ED.hostname || "127.0.0.1" === ED.hostname;
-     return "https:" !== ED.protocol && ("http:" !== ED.protocol || !aD) || ED.username || ED.password || ED.search ? null : `${ED.origin}${ED.pathname}`.replace(/\/chat\/completions\/?$/, "").replace(/\/+$/, "")
-   }
- 
-   function uD(DD, ED) {
-     let aD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-     return "custom" === DD && ED ? new URL(ED).host : aD ? cD[DD].shortName : cD[DD].name
-   }
- }, 55823: (DD, ED, aD) => {
-   aD.d(ED, {
-     c: () => ND,
-     f: () => CD,
-     i: () => FD,
-     k: () => AD,
-     o: () => MD,
-     q: () => wD
- ... (46 more removed lines; see GitHub link above)
+ 
+     function DU(UU) {
+       let pU;
+       try {
+         pU = new URL(UU.trim())
+       } catch {
+         return null
+       }
+       const aU = "localhost" === pU.hostname || "127.0.0.1" === pU.hostname;
+       return "https:" !== pU.protocol && ("http:" !== pU.protocol || !aU) || pU.username || pU.password || pU.search ? null : `${pU.origin}${pU.pathname}`.replace(/\/chat\/completions\/?$/, "").replace(/\/+$/, "")
```

#### 601. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18327-L18330` → after: `L18657-L18660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18657-L18660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18657-L18660) · [Before (L18327-L18330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L18327-L18330)

```diff
-   }
-   class nD {
-     constructor(DD, ED, aD) {
-       this.provider = DD, this.baseUrl = ED, this.key = aD
+ 
+     function vU(UU, pU) {
+       let aU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       return "custom" === UU && pU ? new URL(pU).host : aU ? EU[UU].shortName : EU[UU].name
```

#### 602. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18332-L18344` → after: `L18662-L18717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18662-L18717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18662-L18717) · [Before (L18332-L18344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L18332-L18344)

```diff
-     async check(DD) {
-       return (0, kD.w)(kD.o, DD, (async DD => {
-         var ED;
-         const aD = await (0, kD.r)(this.provider, `${this.baseUrl}/models`, {
-           headers: this.headers()
-         }, DD);
-         return {
-           models: (null !== (ED = (await aD.json()).data) && void 0 !== ED ? ED : []).map((DD => ({
-             id: DD.id,
-             name: DD.name
-           })))
-         }
-       }))
+   },
+   56068: (UU, pU, aU) => {
+     aU.d(pU, {
+       e: () => PU,
+       h: () => MU,
+       k: () => KU,
+       l: () => lU,
+       m: () => qU,
+       p: () => fU
+     });
+     var EU = aU(76),
+       cU = aU(56038),
+       XU = aU(56077),
+       dU = aU(56086);
+ 
+     function HU(UU, pU) {
+ ... (40 more added lines; see GitHub link above)
```

#### 603. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18346-L18374` → after: `L18719-L18733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18719-L18733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18719-L18733) · [Before (L18346-L18374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L18346-L18374)

```diff
-     async ask(DD, ED) {
-       let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       return (0, kD.w)(kD.m, aD.signal, (async cD => {
-         var TD;
-         const nD = await (0, kD.r)(this.provider, `${this.baseUrl}/chat/completions`, {
-           method: "POST",
-           headers: this.headers(),
-           body: JSON.stringify({
-             model: DD,
-             messages: ED,
-             ["openai" === this.provider ? "max_completion_tokens" : "max_tokens"]: kD.t,
-             stream: !0,
-             ...vD("openai", aD)
-           })
-         }, cD);
-         let sD = "",
- ... (13 more removed lines; see GitHub link above)
+     class sU {
+       constructor(UU, pU, aU) {
+         this.provider = UU, this.baseUrl = pU, this.key = aU
+       }
+       async check(UU) {
+         return (0, XU.x)(XU.p, UU, (async UU => {
+           var pU;
+           const aU = await (0, XU.r)(this.provider, `${this.baseUrl}/models`, {
+             headers: this.headers()
+           }, UU);
+           return {
+             models: (null !== (pU = (await aU.json()).data) && void 0 !== pU ? pU : []).map((UU => ({
+               id: UU.id,
+               name: UU.name
+             })))
```

#### 604. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18376-L18377` → after: `L18735-L18772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18735-L18772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18735-L18772) · [Before (L18376-L18377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L18376-L18377)

```diff
-           uD ||= "content_filter" === (null === bD || void 0 === bD ? void 0 : bD.finish_reason), yD ||= "length" === (null === bD || void 0 === bD ? void 0 : bD.finish_reason), null === (VD = aD.onProgress) || void 0 === VD || VD.call(aD, {
-             model: DD,
+         }))
+       }
+       async ask(UU, pU) {
+         let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+         return (0, XU.x)(XU.m, aU.signal, (async EU => {
+           var dU;
+           const sU = await (0, XU.r)(this.provider, `${this.baseUrl}/chat/completions`, {
+             method: "POST",
+             headers: this.headers(),
+             body: JSON.stringify({
+               model: UU,
+               messages: pU,
+               ["openai" === this.provider ? "max_completion_tokens" : "max_tokens"]: XU.s,
+               stream: !0,
+               ...HU("openai", aU)
+             })
+ ... (22 more added lines; see GitHub link above)
```

#### 605. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18379-L18395` → after: `L18774-L18779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18774-L18779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18774-L18779) · [Before (L18379-L18395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L18379-L18395)

```diff
-             isCalling: SD.length > 0
-           })
-         })), (0, kD.h)(DD, {
-           answer: sD,
-           reasoning: ID,
-           mED: uD,
-           isCutShort: yD,
-           nativeCalls: SD
-         }, aD.callFormat, aD.continueFrom)
-       }))
-     }
-     headers() {
-       return "" === this.key ? {
-         "Content-Type": "application/json"
-       } : {
-         Authorization: `Bearer ${this.key}`,
- ... (1 more removed lines; see GitHub link above)
+             reasoning: DU,
+             lT: vU,
+             isCutShort: AU,
+             nativeCalls: nU
+           }, aU.callFormat, aU.continueFrom)
+         }))
```

#### 606. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18397-L18428` → after: `L18781-L18786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18781-L18786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18781-L18786) · [Before (L18397-L18428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L18397-L18428)

```diff
-     }
-   }
-   class sD {
-     constructor(DD) {
-       this.key = DD, this.chat = void 0, this.chat = new nD("openrouter", TD.s.openrouter.baseUrl, DD)
-     }
-     async check(DD) {
-       return await (0, kD.w)(kD.o, DD, (async DD => (0, kD.r)("openrouter", `${TD.s.openrouter.baseUrl}/key`, {
-         headers: {
-           Authorization: `Bearer ${this.key}`
-         }
-       }, DD))), this.chat.check(DD)
-     }
-     ask(DD, ED, aD) {
-       return this.chat.ask(DD, ED, aD)
-     }
- ... (16 more removed lines; see GitHub link above)
+       headers() {
+         return "" === this.key ? {
+           "Content-Type": "application/json"
+         } : {
+           Authorization: `Bearer ${this.key}`,
+           "Content-Type": "application/json"
```

#### 607. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18430` → after: `L18788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18788) · [Before (L18430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L18430)

```diff
-       }))
+       }
```

#### 608. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18432-L18475` → after: `L18790-L18797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18790-L18797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18790-L18797) · [Before (L18432-L18475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L18432-L18475)

```diff
-     async ask(DD, ED) {
-       let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       const cD = ED.filter((DD => "system" === DD.role)).map((DD => DD.content)).join("\n\n"),
-         TD = (0, kD.l)(ED).map((DD => ({
-           role: DD.role,
-           content: DD.content
-         })));
-       return (0, kD.w)(kD.m, aD.signal, (async ED => {
-         var nD;
-         const sD = await (0, kD.r)("anthropic", `${this.baseUrl}/messages`, {
-           method: "POST",
-           headers: this.headers(),
-           body: JSON.stringify({
-             model: DD,
-             max_tokens: kD.t,
-             system: cD,
- ... (28 more removed lines; see GitHub link above)
+     class hU {
+       constructor(UU) {
+         this.key = UU, this.chat = void 0, this.chat = new sU("openrouter", dU.w.openrouter.baseUrl, UU)
+       }
+       async check(UU) {
+         return await (0, XU.x)(XU.p, UU, (async UU => (0, XU.r)("openrouter", `${dU.w.openrouter.baseUrl}/key`, {
+           headers: {
+             Authorization: `Bearer ${this.key}`
```

#### 609. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18477-L18498` → after: `L18799-L18802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18799-L18802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18799-L18802) · [Before (L18477-L18498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L18477-L18498)

```diff
-           null === (mD = aD.onProgress) || void 0 === mD || mD.call(aD, {
-             model: DD,
-             answer: ID,
-             isCalling: CD.size > 0
-           })
-         }));
-         const FD = [...CD.values()];
-         return (0, kD.h)(DD, {
-           answer: ID,
-           reasoning: uD,
-           mED: yD,
-           isCutShort: SD,
-           nativeCalls: FD
-         }, aD.callFormat, aD.continueFrom)
-       }))
-     }
- ... (6 more removed lines; see GitHub link above)
+         }, UU))), this.chat.check(UU)
+       }
+       ask(UU, pU, aU) {
+         return this.chat.ask(UU, pU, aU)
```

#### 610. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18501-L18513` → after: `L18805-L18849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18805-L18849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18805-L18849) · [Before (L18501-L18513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L18501-L18513)

```diff
-   }
-   class uD {
-     constructor(DD) {
-       this.key = DD, this.baseUrl = TD.s.gemini.baseUrl
-     }
-     async check(DD) {
-       return (0, kD.w)(kD.o, DD, (async DD => {
-         var ED;
-         const aD = await (0, kD.r)("gemini", `${this.baseUrl}/models?pageSize=1000`, {
-           headers: this.headers()
-         }, DD);
-         return {
-           models: (null !== (ED = (await aD.json()).models) && void 0 !== ED ? ED : []).filter((DD => {
+     class DU {
+       constructor(UU) {
+         this.key = UU, this.baseUrl = dU.w.anthropic.baseUrl
+       }
+       async check(UU) {
+         return (0, XU.x)(XU.p, UU, (async UU => {
+           var pU;
+           const aU = await (0, XU.r)("anthropic", `${this.baseUrl}/models?limit=1000`, {
+             headers: this.headers()
+           }, UU);
+           return {
+             models: (null !== (pU = (await aU.json()).data) && void 0 !== pU ? pU : []).map((UU => ({
+               id: UU.id,
+               name: UU.display_name
+             })))
+           }
+ ... (29 more added lines; see GitHub link above)
```

#### 611. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18515-L18559` → after: `L18851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18851) · [Before (L18515-L18559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L18515-L18559)

```diff
-             return null === (ED = null === (aD = DD.supportedGenerationMethods) || void 0 === aD ? void 0 : aD.includes("generateContent")) || void 0 === ED || ED
-           })).map((DD => ({
-             id: DD.name.replace(/^models\//, ""),
-             name: DD.displayName
-           })))
-         }
-       }))
-     }
-     async ask(DD, ED) {
-       let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       const cD = ED.filter((DD => "system" === DD.role)).map((DD => ({
-           text: DD.content
-         }))),
-         TD = (0, kD.l)(ED).map((DD => ({
-           role: "assistant" === DD.role ? "model" : "user",
-           parts: [{
- ... (29 more removed lines; see GitHub link above)
+             const dU = pU;
```

#### 612. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18561-L18563` → after: `L18853-L18856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18853-L18856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18853-L18856) · [Before (L18561-L18563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L18561-L18563)

```diff
-             if (DD.functionCall) CD.push({
-               name: null !== (FD = DD.functionCall.name) && void 0 !== FD ? FD : "",
-               args: JSON.stringify(null !== (jD = DD.functionCall.args) && void 0 !== jD ? jD : {})
+             if ("error" === dU.type) throw new XU.d("overloaded_error" === (null === (HU = dU.error) || void 0 === HU ? void 0 : HU.type) || "rate_limit_error" === (null === (sU = dU.error) || void 0 === sU ? void 0 : sU.type) ? "busy" : "failed");
+             if ("content_block_start" === dU.type && "tool_use" === (null === (EU = dU.content_block) || void 0 === EU ? void 0 : EU.type)) MU.set(null !== (hU = dU.index) && void 0 !== hU ? hU : MU.size, {
+               name: null !== (KU = dU.content_block.name) && void 0 !== KU ? KU : "",
+               args: ""
```

#### 613. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18565-L18568` → after: `L18858-L18861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18858-L18861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18858-L18861) · [Before (L18565-L18568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L18565-L18568)

```diff
-             else if (DD.thought) {
-               var VD;
-               uD += null !== (VD = DD.text) && void 0 !== VD ? VD : ""
-             } else {
+             else if ("content_block_delta" === dU.type) {
+               var VU, bU, CU, rU, TU, fU;
+               DU += null !== (VU = null === (bU = dU.delta) || void 0 === bU ? void 0 : bU.text) && void 0 !== VU ? VU : "", vU += null !== (CU = null === (rU = dU.delta) || void 0 === rU ? void 0 : rU.thinking) && void 0 !== CU ? CU : "";
+               const UU = MU.get(null !== (TU = dU.index) && void 0 !== TU ? TU : -1);
```

#### 614. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18570` → after: `L18863-L18866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18863-L18866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18863-L18866) · [Before (L18570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L18570)

```diff
-               ID += null !== (eD = DD.text) && void 0 !== eD ? eD : ""
+               if (UU && "input_json_delta" === (null === (fU = dU.delta) || void 0 === fU ? void 0 : fU.type)) UU.args += null !== (WU = dU.delta.partial_json) && void 0 !== WU ? WU : ""
+             } else if ("message_delta" === dU.type) {
+               var qU, lU;
+               AU ||= "refusal" === (null === (qU = dU.delta) || void 0 === qU ? void 0 : qU.stop_reason), nU ||= "max_tokens" === (null === (lU = dU.delta) || void 0 === lU ? void 0 : lU.stop_reason)
```

#### 615. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18573-L18574` → after: `L18912-L18969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18912-L18969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18912-L18969) · [Before (L18573-L18574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L18573-L18574)

```diff
-           yD ||= void 0 !== (null === (mD = TD.promptFeedback) || void 0 === mD ? void 0 : mD.blockReason) || "SAFETY" === (null === vD || void 0 === vD ? void 0 : vD.finishReason) || "PROHIBITED_CONTENT" === (null === vD || void 0 === vD ? void 0 : vD.finishReason), SD ||= "MAX_ … [truncated]
-             model: DD,
+         }))
+       }
+       async ask(UU, pU) {
+         let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+         const EU = pU.filter((UU => "system" === UU.role)).map((UU => ({
+             text: UU.content
+           }))),
+           dU = (0, XU.j)(pU).map((UU => ({
+             role: "assistant" === UU.role ? "model" : "user",
+             parts: [{
+               text: UU.content
+             }]
+           })));
+         return (0, XU.x)(XU.m, aU.signal, (async pU => {
+           var sU;
+           const hU = await (0, XU.r)("gemini", `${this.baseUrl}/models/${encodeURIComponent(UU)}:streamGenerateContent?alt=sse`, {
+ ... (42 more added lines; see GitHub link above)
```

#### 616. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18576-L18585` → after: `L18971-L18983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18971-L18983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18971-L18983) · [Before (L18576-L18585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L18576-L18585)

```diff
-             isCalling: CD.length > 0
-           })
-         })), (0, kD.h)(DD, {
-           answer: ID,
-           reasoning: uD,
-           mED: yD,
-           isCutShort: SD,
-           nativeCalls: CD
-         }, aD.callFormat, aD.continueFrom)
-       }))
+             reasoning: vU,
+             lT: AU,
+             isCutShort: nU,
+             nativeCalls: MU
+           }, aU.callFormat, aU.continueFrom)
+         }))
+       }
+       headers() {
+         return {
+           "x-goog-api-key": this.key,
+           "Content-Type": "application/json"
+         }
+       }
```

#### 617. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18624-L18634` → after: `L18986-L18998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18986-L18998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18986-L18998) · [Before (L18624-L18634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L18624-L18634)

```diff
-   function eD(DD, ED) {
-     return DD.id === ED.id || "custom" === DD.provider && "custom" === ED.provider && DD.baseUrl === ED.baseUrl
-   }
- 
-   function bD(DD) {
-     if ("custom" !== DD.provider) return !0;
-     try {
-       var ED;
-       return new URL(null !== (ED = DD.baseUrl) && void 0 !== ED ? ED : "").protocol.startsWith("http")
-     } catch {
-       return !1
+     function AU(UU, pU, aU) {
+       switch (UU) {
+         case "openrouter":
+           return new hU(pU);
+         case "anthropic":
+           return new DU(pU);
+         case "gemini":
+           return new vU(pU);
+         case "openai":
+           return new sU("openai", dU.w.openai.baseUrl, pU);
+         case "custom":
+           return new sU("custom", null !== aU && void 0 !== aU ? aU : "", pU)
+       }
```

#### 618. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18636` → after: `L19000-L19001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR19000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L19000-L19001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L19000-L19001) · [Before (L18636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L18636)

```diff
-   }
+     var nU = aU(56088);
+     const MU = 30;
```

#### 619. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18638-L18646` → after: `L19003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR19003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L19003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L19003) · [Before (L18638-L18646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L18638-L18646)

```diff
-   function WD(DD) {
-     try {
-       return "undefined" === typeof window ? null : window[DD]
-     } catch (ED) {
-       return console.warn(`AI Helper: no ${DD}`, ED), null
-     }
-   }
-   const wD = new class {
-     constructor(DD, ED) {
+     function KU(UU) {
```

#### 620. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18648-L18660` → after: `L19005-L19006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR19005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L19005-L19006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L19005-L19006) · [Before (L18648-L18660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L18648-L18660)

```diff
-       this.session = DD, this.local = ED, this.state = void 0, this.listeners = new Set, this.ownsRemembered = !1, this.lastUsedAt = 0, this.getState = () => this.state, this.subscribe = DD => (this.listeners.add(DD), () => {
-         this.listeners.delete(DD)
-       });
-       for (const kD of [DD, ED]) null !== kD && void 0 !== kD && kD.getItem(jD) && !this.read(kD) && kD.removeItem(jD);
-       const cD = this.read(DD),
-         mD = this.read(ED);
-       this.state = null !== cD && void 0 !== cD && cD.remember ? null !== mD && void 0 !== mD && mD.remember ? mD : {
-         ...cD,
-         remember: !1
-       } : null !== (aD = null !== cD && void 0 !== cD ? cD : mD) && void 0 !== aD ? aD : VD, this.ownsRemembered = this.state.remember && null !== mD
-     }
-     nextUsedAt() {
-       return this.lastUsedAt = Math.max(Date.now(), this.lastUsedAt + 1), this.lastUsedAt
+       let aU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       return null !== (pU = UU.name) && void 0 !== pU ? pU : (0, dU.j)(UU.provider, UU.baseUrl, aU)
```

#### 621. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18662-L18669` → after: `L19008-L19016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR19008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L19008-L19016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L19008-L19016) · [Before (L18662-L18669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L18662-L18669)

```diff
-     activeKey() {
-       const DD = this.state.selected,
-         ED = DD ? this.state.keys.find((ED => ED.id === DD.keyId)) : void 0,
-         aD = null === ED || void 0 === ED ? void 0 : ED.models.find((ED => ED.id === (null === DD || void 0 === DD ? void 0 : DD.modelId)));
-       return ED && aD ? {
-         ...ED,
-         model: aD
-       } : null
+     const VU = "bloxdAiHelperKeys",
+       bU = {
+         keys: [],
+         selected: null,
+         remember: !1
+       };
+ 
+     function CU(UU, pU) {
+       return UU.id === pU.id || "custom" === UU.provider && "custom" === pU.provider && UU.baseUrl === pU.baseUrl
```

#### 622. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18671-L18714` → after: `L19018-L19026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR19018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L19018-L19026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L19018-L19026) · [Before (L18671-L18714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L18671-L18714)

```diff
-     addKey(DD, ED, aD) {
-       var cD, mD, kD;
-       const TD = this.state.keys.find((ED => "custom" === ED.provider && ED.baseUrl === DD.baseUrl)),
-         vD = "custom" !== DD.provider ? DD.provider : null !== (cD = null === TD || void 0 === TD ? void 0 : TD.id) && void 0 !== cD ? cD : `custom-${Date.now().toString(36)}${Math.random().toString(36).slice(2,6)}`,
-         nD = void 0 === ED ? (0, SD.d)(DD.models) : null !== (mD = DD.models.find((DD => DD.id === ED))) && void 0 !== mD ? mD : DD.models[0],
-         sD = this.state.keys.find((DD => DD.id === vD)),
-         ID = {
-           ...DD,
-           id: vD,
-           usedAt: this.nextUsedAt(),
-           ...nD ? {
-             usedModelId: nD.id
-           } : {},
-           ...null !== sD && void 0 !== sD && sD.name && !DD.name ? {
-             name: sD.name
-           } : {}
- ... (28 more removed lines; see GitHub link above)
+ 
+     function rU(UU) {
+       if ("custom" !== UU.provider) return !0;
+       try {
+         var pU;
+         return new URL(null !== (pU = UU.baseUrl) && void 0 !== pU ? pU : "").protocol.startsWith("http")
+       } catch {
+         return !1
+       }
```

#### 623. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18716-L18726` → after: `L19028-L19034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR19028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L19028-L19034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L19028-L19034) · [Before (L18716-L18726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L18716-L18726)

```diff
-     select(DD) {
-       const ED = this.nextUsedAt(),
-         aD = null === DD ? this.state.keys : this.state.keys.map((aD => aD.id === DD.keyId ? {
-           ...aD,
-           usedAt: ED,
-           usedModelId: DD.modelId
-         } : aD));
-       this.update({
-         keys: aD,
-         selected: DD
-       })
+ 
+     function TU(UU) {
+       try {
+         return "undefined" === typeof window ? null : window[UU]
+       } catch (pU) {
+         return console.warn(`AI Helper: no ${UU}`, pU), null
+       }
```

#### 624. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18728-L18733` → after: `L19036-L19068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR19036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L19036-L19068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L19036-L19068) · [Before (L18728-L18733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L18728-L18733)

```diff
-     refreshModels(DD, ED, aD) {
-       const cD = this.state.keys.find((ED => ED.id === DD));
-       if (!cD || aD && (cD.key !== aD.key || cD.baseUrl !== aD.baseUrl)) return !1;
-       const mD = [...ED.map((DD => {
-           const ED = cD.models.find((ED => ED.id === DD.id));
-           return {
+     const fU = new class {
+       constructor(UU, pU) {
+         var aU;
+         this.session = UU, this.local = pU, this.state = void 0, this.listeners = new Set, this.ownsRemembered = !1, this.lastUsedAt = 0, this.getState = () => this.state, this.subscribe = UU => (this.listeners.add(UU), () => {
+           this.listeners.delete(UU)
+         });
+         for (const XU of [UU, pU]) null !== XU && void 0 !== XU && XU.getItem(VU) && !this.read(XU) && XU.removeItem(VU);
+         const EU = this.read(UU),
+           cU = this.read(pU);
+         this.state = null !== EU && void 0 !== EU && EU.remember ? null !== cU && void 0 !== cU && cU.remember ? cU : {
+           ...EU,
+           remember: !1
+         } : null !== (aU = null !== EU && void 0 !== EU ? EU : cU) && void 0 !== aU ? aU : bU, this.ownsRemembered = this.state.remember && null !== cU
+       }
+       nextUsedAt() {
+         return this.lastUsedAt = Math.max(Date.now(), this.lastUsedAt + 1), this.lastUsedAt
+ ... (17 more added lines; see GitHub link above)
```

#### 625. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18735-L18736` → after: `L19070-L19073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR19070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L19070-L19073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L19070-L19073) · [Before (L18735-L18736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L18735-L18736)

```diff
-             ...!1 === (null === ED || void 0 === ED ? void 0 : ED.nativeTools) ? {
-               nativeTools: !1
+             id: HU,
+             usedAt: this.nextUsedAt(),
+             ...sU ? {
+               usedModelId: sU.id
```

#### 626. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18738-L18739` → after: `L19075-L19076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR19075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L19075-L19076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L19075-L19076) · [Before (L18738-L18739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L18738-L18739)

```diff
-             ...null !== ED && void 0 !== ED && ED.typed ? {
-               typed: !0
+             ...null !== hU && void 0 !== hU && hU.name && !UU.name ? {
+               name: hU.name
```

#### 627. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18741-L18761` → after: `L19078-L19109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR19078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L19078-L19109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L19078-L19109) · [Before (L18741-L18761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L18741-L18761)

```diff
-           }
-         })), ...cD.models.filter((DD => DD.typed && !ED.some((ED => ED.id === DD.id))))],
-         kD = this.state.selected,
-         TD = (null === kD || void 0 === kD ? void 0 : kD.keyId) === DD && !mD.some((DD => DD.id === kD.modelId)),
-         vD = (0, SD.d)(mD);
-       return this.update({
-         keys: this.state.keys.map((ED => ED.id === DD ? {
-           ...ED,
-           models: mD
-         } : ED)),
-         selected: TD ? vD ? {
-           keyId: DD,
-           modelId: vD.id
-         } : null : kD
-       }), !0
-     }
- ... (5 more removed lines; see GitHub link above)
+           },
+           vU = this.state.keys.every((UU => UU.id !== HU)),
+           AU = void 0 !== aU && aU !== HU && this.state.keys.some((UU => UU.id === aU)),
+           MU = AU ? this.state.keys.filter((UU => UU.id !== HU)).map((UU => UU.id === aU ? DU : UU)) : vU ? [...this.state.keys, DU] : this.state.keys.map((UU => UU.id === HU ? DU : UU)),
+           KU = sU ? {
+             keyId: HU,
+             modelId: sU.id
+           } : (null === (XU = this.state.selected) || void 0 === XU ? void 0 : XU.keyId) === aU && AU ? null : this.state.selected;
+         return this.update({
+           keys: MU,
+           selected: KU
+         }), HU
+       }
+       renameKey(UU, pU) {
+         const aU = pU.replace(/\s+/g, " ").trim().slice(0, MU);
+         this.update({
+ ... (16 more added lines; see GitHub link above)
```

#### 628. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18763` → after: `L19111-L19112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR19111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L19111-L19112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L19111-L19112) · [Before (L18763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L18763)

```diff
-             nativeTools: !1
+             usedAt: pU,
+             usedModelId: UU.modelId
```

#### 629. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18765` → after: `L19114-L19138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR19114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L19114-L19138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L19114-L19138) · [Before (L18765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L18765)

```diff
-           return {
+         this.update({
+           keys: aU,
+           selected: UU
+         })
+       }
+       refreshModels(UU, pU, aU) {
+         const EU = this.state.keys.find((pU => pU.id === UU));
+         if (!EU || aU && (EU.key !== aU.key || EU.baseUrl !== aU.baseUrl)) return !1;
+         const cU = [...pU.map((UU => {
+             const pU = EU.models.find((pU => pU.id === UU.id));
+             return {
+               ...UU,
+               ...!1 === (null === pU || void 0 === pU ? void 0 : pU.nativeTools) ? {
+                 nativeTools: !1
+               } : {},
+               ...null !== pU && void 0 !== pU && pU.typed ? {
+ ... (9 more added lines; see GitHub link above)
```

#### 630. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18768-L18789` → after: `L19141-L19148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR19141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L19141-L19148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L19141-L19148) · [Before (L18768-L18789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L18768-L18789)

```diff
-           }
-         }))
-       })
-     }
-     removeKey(DD) {
-       var ED;
-       const aD = this.state,
-         cD = aD.keys.findIndex((ED => ED.id === DD)),
-         mD = aD.keys[cD];
-       if (!mD) return () => {};
-       const kD = aD.keys.filter((ED => ED.id !== DD)),
-         TD = (null === (ED = aD.selected) || void 0 === ED ? void 0 : ED.keyId) === DD ? null : aD.selected;
-       return this.update({
-         keys: kD,
-         selected: TD,
-         remember: kD.length > 0 && aD.remember
- ... (6 more removed lines; see GitHub link above)
+           } : pU)),
+           selected: dU ? HU ? {
+             keyId: UU,
+             modelId: HU.id
+           } : null : XU
+         }), !0
+       }
+       stopNativeTools(UU, pU) {
```

#### 631. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18792-L18793` → after: `L19173-L19197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR19173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L19173-L19197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L19173-L19197) · [Before (L18792-L18793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L18792-L18793)

```diff
-           selected: TD ? aD.selected : this.state.selected,
-           remember: this.state.remember || aD.remember
+           selected: dU,
+           remember: XU.length > 0 && aU.remember
+         }), () => {
+           var pU;
+           if (this.state.keys.some((UU => CU(UU, cU)))) return;
+           const XU = [...this.state.keys];
+           XU.splice(Math.min(EU, XU.length), 0, cU);
+           const dU = (null === (pU = aU.selected) || void 0 === pU ? void 0 : pU.keyId) === UU && null === this.state.selected;
+           this.update({
+             keys: XU,
+             selected: dU ? aU.selected : this.state.selected,
+             remember: this.state.remember || aU.remember
+           })
+         }
+       }
+       removeAll() {
+ ... (9 more added lines; see GitHub link above)
```

#### 632. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18797-L18807` → after: `L19251-L19272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR19251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L19251-L19272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L19251-L19272) · [Before (L18797-L18807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L18797-L18807)

```diff
-     removeAll() {
-       this.update(VD), this.local && null !== this.local.getItem(jD) && (this.local.setItem(jD, JSON.stringify(VD)), this.local.removeItem(jD))
-     }
-     setRemember(DD) {
-       var ED;
-       const aD = DD && !this.ownsRemembered ? this.read(this.local) : null,
-         cD = (null !== (ED = null === aD || void 0 === aD ? void 0 : aD.keys) && void 0 !== ED ? ED : []).filter((DD => this.state.keys.every((ED => !eD(ED, DD)))));
-       this.update({
-         remember: DD,
-         keys: [...cD, ...this.state.keys]
-       })
+ 
+     function qU() {
+       const UU = WU(),
+         pU = fU.activeKey();
+       return {
+         ...UU,
+         active: pU,
+         isSelected: aU => {
+           return (EU = pU ? UU.selected : null) === (cU = aU) || null !== EU && null !== cU && EU.keyId === cU.keyId && EU.modelId === cU.modelId;
+           var EU, cU
+         },
+         select: UU => {
+           fU.select(UU)
+         },
+         removeKey: UU => fU.removeKey(UU),
+         renameKey: (UU, pU) => {
+ ... (6 more added lines; see GitHub link above)
```

#### 633. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18809` → after: `L19274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR19274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L19274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L19274) · [Before (L18809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L18809)

```diff
-     otherTabChanged(DD) {
+     async function lU(UU, pU) {
```

#### 634. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18811-L18819` → after: `L19276-L19302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR19276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L19276-L19302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L19276-L19302) · [Before (L18811-L18819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L18811-L18819)

```diff
-       if (!this.state.remember) return;
-       const aD = DD ? this.parse(DD) : null;
-       aD ? (this.state = aD, this.ownsRemembered = aD.remember) : (this.ownsRemembered = !1, this.state = {
-         ...this.state,
-         remember: !1
-       }), null === (ED = this.session) || void 0 === ED || ED.setItem(jD, JSON.stringify(this.state)), this.notify()
-     }
-     notify() {
-       for (const DD of this.listeners) DD()
+       let {
+         provider: EU,
+         key: cU,
+         baseUrl: dU,
+         modelName: HU
+       } = UU;
+       const sU = null !== (aU = null === HU || void 0 === HU ? void 0 : HU.trim()) && void 0 !== aU ? aU : "";
+       let hU = [];
+       try {
+         hU = (await AU(EU, cU, dU).check(pU)).models
+       } catch (DU) {
+         if (!("custom" === EU && DU instanceof XU.d && ("failed" === DU.problem || "noModel" === DU.problem))) throw DU
+       }
+       if (null !== pU && void 0 !== pU && pU.aborted) throw new DOMException("The AI key test was stopped", "AbortError");
+       return "" !== sU ? [{
+         ...(0, nU.e)(EU, sU, hU),
+ ... (11 more added lines; see GitHub link above)
```

#### 635. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18821-L18825` → after: `L19304-L19310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR19304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L19304-L19310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L19304-L19310) · [Before (L18821-L18825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L18821-L18825)

```diff
-     update(DD) {
-       var ED;
-       this.state = {
-         ...this.state,
-         ...DD
+     async function PU(UU, pU) {
+       let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const EU = AU(UU.provider, UU.key, UU.baseUrl);
+       let cU = {
+         ...aU,
+         callFormat: UU.model.callFormat,
+         tools: UU.model.nativeTools ? aU.tools : void 0
```

#### 636. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18827-L18830` → after: `L19312-L19327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR19312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L19312-L19327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L19312-L19327) · [Before (L18827-L18830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L18827-L18830)

```diff
-       const aD = JSON.stringify(this.state);
-       var cD;
-       if (null === (ED = this.session) || void 0 === ED || ED.setItem(jD, aD), this.state.remember && this.state.keys.length > 0) null === (cD = this.local) || void 0 === cD || cD.setItem(jD, aD), this.ownsRemembered = !0;
-       else if (this.ownsRemembered) {
+       const dU = async () => {
+         try {
+           return await EU.ask(UU.model.id, pU, cU)
+         } catch (aU) {
+           if (!FU(aU, cU)) throw aU;
+           const XU = {
+               ...cU,
+               tools: void 0
+             },
+             dU = await EU.ask(UU.model.id, pU, XU);
+           return fU.stopNativeTools(UU.id, UU.model.id), cU = XU, dU
+         }
+       };
+       try {
+         return await dU()
+       } catch (nU) {
```

#### 637. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18832-L18833` → after: `L19329-L19338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR19329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L19329-L19338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L19329-L19338) · [Before (L18832-L18833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L18832-L18833)

```diff
-         if (0 === this.state.keys.length) null === (kD = this.local) || void 0 === kD || kD.setItem(jD, JSON.stringify(VD));
-         null === (mD = this.local) || void 0 === mD || mD.removeItem(jD), this.ownsRemembered = !1
+         if (!((vU = nU) instanceof XU.d && void 0 !== vU.status && "noCredit" !== vU.problem && (429 === vU.status || 408 === vU.status || vU.status >= 500))) throw nU;
+         return await (hU = Math.min(null !== (HU = null !== (sU = nU.retryAfterMs) && void 0 !== sU ? sU : aU.retryWaitMs) && void 0 !== HU ? HU : 3e3, RU), DU = aU.signal, new Promise(((UU, pU) => {
+           if (null !== DU && void 0 !== DU && DU.aborted) return void pU(new DOMException("The AI key request was stopped", "AbortError"));
+           const aU = setTimeout(UU, hU);
+           null === DU || void 0 === DU || DU.addEventListener("abort", (() => {
+             clearTimeout(aU), pU(new DOMException("The AI key request was stopped", "AbortError"))
+           }), {
+             once: !0
+           })
+         }))), dU()
```

#### 638. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18835` → after: `L19340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR19340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L19340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L19340) · [Before (L18835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L18835)

```diff
-       this.notify()
+       var hU, DU, vU
```

#### 639. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18837-L18839` → after: `L19342-L19356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR19342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L19342-L19356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L19342-L19356) · [Before (L18837-L18839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L18837-L18839)

```diff
-     read(DD) {
-       const ED = null === DD || void 0 === DD ? void 0 : DD.getItem(jD);
-       return ED ? this.parse(ED) : null
+   },
+   10417: (UU, pU, aU) => {
+     aU.d(pU, {
+       b: () => vU,
+       f: () => dU,
+       j: () => HU
+     });
+     aU(10415);
+     var EU = aU(76),
+       cU = aU(8644),
+       XU = aU(1455);
+     const dU = /\[([^\][\n]{1,200})\]\(([^)\s]{1,500})\)|\*\*([^*]+)\*\*|__([^_]+)__|\*([^*\s][^*]*)\*|`([^`]+)`/g;
+ 
+     function HU(UU, pU) {
+       return UU === pU ? UU : `${UU} (${pU})`
```

#### 640. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18841-L18849` → after: `L19358-L19371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR19358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L19358-L19371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L19358-L19371) · [Before (L18841-L18849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L18841-L18849)

```diff
-     parse(DD) {
-       try {
-         const ED = {
-           ...VD,
-           ...JSON.parse(DD)
-         };
-         return Array.isArray(ED.keys) && ED.keys.every(bD) ? ED : (console.warn("AI Helper: saved keys are in a form this version doesn't read"), null)
-       } catch (ED) {
-         return console.warn("AI Helper: saved keys couldn't be read", ED instanceof Error ? ED.name : "error"), null
+ 
+     function sU(UU) {
+       const pU = [];
+       let aU = 0;
+       for (const EU of UU.matchAll(dU)) {
+         EU.index > aU && pU.push(UU.slice(aU, EU.index));
+         const [, cU, dU, sU, hU, DU, vU] = EU;
+         void 0 !== cU ? pU.push(HU(cU, dU)) : void 0 !== sU || void 0 !== hU ? pU.push((0, XU.jsx)("strong", {
+           children: null !== sU && void 0 !== sU ? sU : hU
+         }, EU.index)) : void 0 !== DU ? pU.push((0, XU.jsx)("em", {
+           children: DU
+         }, EU.index)) : pU.push((0, XU.jsx)("code", {
+           children: vU
+         }, EU.index)), aU = EU.index + EU[0].length
```

#### 641. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18854-L18971` → after: `L19376-L19382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR19376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L19376-L19382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L19376-L19382) · [Before (L18854-L18971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L18854-L18971)

```diff
-   function MD() {
-     const DD = function() {
-         const [DD, ED] = (0, cD.useState)(wD.getState);
-         return (0, cD.useEffect)((() => (ED(wD.getState()), wD.subscribe((() => {
-           ED(wD.getState())
-         })))), []), DD
-       }(),
-       ED = wD.activeKey();
-     return {
-       ...DD,
-       active: ED,
-       isSelected: aD => {
-         return (cD = ED ? DD.selected : null) === (mD = aD) || null !== cD && null !== mD && cD.keyId === mD.keyId && cD.modelId === mD.modelId;
-         var cD, mD
-       },
-       select: DD => {
- ... (102 more removed lines; see GitHub link above)
+     function hU(UU, pU) {
+       let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+       const EU = UU.map(((UU, pU) => (0, XU.jsxs)("li", {
+         children: [sU(UU.text), UU.children.length > 0 && hU(UU.children, !1)]
+       }, pU)));
+       return pU ? (0, XU.jsx)("ol", {
+         start: aU,
```

#### 642. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18973` → after: `L19384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR19384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L19384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L19384) · [Before (L18973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L18973)

```diff
-       }, cD.index)) : ED.push((0, kD.jsx)("code", {
+       }) : (0, XU.jsx)("ul", {
```

#### 643. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18975-L19025` → after: `L19386-L19412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR19386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L19386-L19412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L19386-L19412) · [Before (L18975-L19025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L18975-L19025)

```diff
-       }, cD.index)), aD = cD.index + cD[0].length
-     }
-     return aD < DD.length && ED.push(DD.slice(aD)), ED
-   }
- 
-   function sD(DD, ED) {
-     let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-     const cD = DD.map(((DD, ED) => (0, kD.jsxs)("li", {
-       children: [nD(DD.text), DD.children.length > 0 && sD(DD.children, !1)]
-     }, ED)));
-     return ED ? (0, kD.jsx)("ol", {
-       start: aD,
-       children: cD
-     }) : (0, kD.jsx)("ul", {
-       children: cD
-     })
- ... (35 more removed lines; see GitHub link above)
+       })
+     }
+ 
+     function DU(UU, pU) {
+       switch (UU.kind) {
+         case "heading":
+           return UU.level <= 2 ? (0, XU.jsx)("h3", {
+             children: sU(UU.text)
+           }, pU) : (0, XU.jsx)("h4", {
+             children: sU(UU.text)
+           }, pU);
+         case "paragraph":
+           return (0, XU.jsx)("p", {
+             children: sU(UU.text)
+           }, pU);
+         case "list":
+ ... (11 more added lines; see GitHub link above)
```

#### 644. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L19027-L19030` → after: `L19414-L19427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR19414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L19414-L19427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L19414-L19427) · [Before (L19027-L19030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L19027-L19030)

```diff
-           }), (0, kD.jsx)("tbody", {
-             children: DD.rows.map(((DD, ED) => (0, kD.jsx)("tr", {
-               children: DD.map(((DD, ED) => (0, kD.jsx)("td", {
-                 children: nD(DD)
+           }, pU);
+         case "table":
+           return (0, XU.jsxs)("table", {
+             children: [(0, XU.jsx)("thead", {
+               children: (0, XU.jsx)("tr", {
+                 children: UU.header.map(((UU, pU) => (0, XU.jsx)("th", {
+                   children: sU(UU)
+                 }, pU)))
+               })
+             }), (0, XU.jsx)("tbody", {
+               children: UU.rows.map(((UU, pU) => (0, XU.jsx)("tr", {
+                 children: UU.map(((UU, pU) => (0, XU.jsx)("td", {
+                   children: sU(UU)
+                 }, pU)))
```

#### 645. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L19032-L19056` → after: `L19429-L19500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR19429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L19429-L19500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L19429-L19500) · [Before (L19032-L19056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L19032-L19056)

```diff
-             }, ED)))
-           })]
-         }, ED);
-       case "image":
-         return (0, kD.jsx)("p", {
-           children: DD.alt
-         }, ED);
-       case "rule":
-         return (0, kD.jsx)("hr", {}, ED)
-     }
-   }
- 
-   function uD(DD) {
-     let {
-       markdown: ED
-     } = DD, aD = 0;
- ... (9 more removed lines; see GitHub link above)
+             })]
+           }, pU);
+         case "image":
+           return (0, XU.jsx)("p", {
+             children: UU.alt
+           }, pU);
+         case "rule":
+           return (0, XU.jsx)("hr", {}, pU)
+       }
+     }
+ 
+     function vU(UU) {
+       let {
+         markdown: pU
+       } = UU, aU = 0;
+       return (0, XU.jsx)("div", {
+ ... (56 more added lines; see GitHub link above)
```

#### 646. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L19058-L19124` → after: `L19502-L19525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR19502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L19502-L19525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L19502-L19525) · [Before (L19058-L19124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L19058-L19124)

```diff
-   }
- }, 8605: (DD, ED, aD) => {
-   aD.d(ED, {
-     c: () => vD,
-     e: () => mD,
-     f: () => nD,
-     g: () => TD,
-     k: () => kD
-   });
-   var cD = aD(2166);
-   const mD = {
-       name: "ChatGPT",
-       url: "https://chatgpt.com/?hints=search&q="
-     },
-     kD = {
-       name: "Claude",
- ... (51 more removed lines; see GitHub link above)
+   },
+   56057: (UU, pU, aU) => {
+     aU.d(pU, {
+       c: () => DU,
+       f: () => HU,
+       i: () => cU,
+       j: () => EU,
+       n: () => hU
+     });
+     const EU = 10,
+       cU = 20,
+       XU = 1e5,
+       dU = 12,
+       HU = 4e5,
+       sU = 1e5;
+ 
+ ... (8 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/131.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/131.js` (241 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430)

#### 1. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L4)

```diff
-   14056: (DD, ED, aD) => {
+   14196: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L8-L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L8-L10)

```diff
-     var cD = aD(1583),
-       mD = aD(1394),
-       kD = aD(1399),
+     var EU = aU(1651),
+       cU = aU(1420),
+       XU = aU(1423),
```

#### 3. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L12-L22` → after: `L12-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L12-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L12-L22) · [Before (L12-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L12-L22)

```diff
-       vD = aD(70),
-       nD = aD(2062),
-       sD = aD(5801),
-       ID = aD(1522),
-       uD = aD(3407),
-       yD = aD(2025),
-       SD = aD(3401),
-       CD = aD(5418),
-       FD = aD(5867),
-       jD = aD(1454),
-       VD = aD(1435);
+       HU = aU(76),
+       sU = aU(2056),
+       hU = aU(5915),
+       DU = aU(1609),
+       vU = aU(3455),
+       AU = aU(2027),
+       nU = aU(3450),
+       MU = aU(5548),
+       KU = aU(5980),
+       VU = aU(1482),
+       bU = aU(1455);
```

#### 4. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L35-L107` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L35) · [Before (L35-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L35-L107)

```diff
-       } = (0, ID.H)(), AD = mD.g[aD], [PD, ND] = (0, vD.useState)((() => Date.now() >= AD.endsAt.getTime())), [GD, tD] = (0, vD.useState)("overall"), KD = function(DD, ED) {
-         const {
-           userContext: aD,
-           isUserContextUpdating: cD
-         } = (0, jD.d)(), mD = `${DD}:${ED}`, [kD, TD] = (0, vD.useState)({
-           requestKey: mD,
-           leaderboard: {
-             status: "loading"
-           }
-         });
-         return (0, vD.useEffect)((() => {
-           if (cD) return;
-           let kD, vD = !1;
-           const sD = async () => {
-             if ("visible" === document.visibilityState) try {
-               const cD = await nD.b.getGameEventLeaderboard(aD, {
- ... (57 more removed lines; see GitHub link above)
+       } = (0, DU.J)(), CU = cU.g[aU], [rU, TU] = (0, HU.useState)((() => Date.now() >= CU.endsAt.getTime())), [RU, FU] = (0, HU.useState)("overall"), PU = qU(aU, RU), IU = lU("loaded" === PU.status ? PU.leaderboard : null), ZU = WU(PU), xU = vU.e[`profileEffect_${CU.prizePack}`], … [truncated]
```

#### 5. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L110` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L38) · [Before (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L110)

```diff
-         JD = null !== (ED = null === BD || void 0 === BD ? void 0 : BD.entries) && void 0 !== ED ? ED : null,
+         uU = null !== (pU = null === BU || void 0 === BU ? void 0 : BU.entries) && void 0 !== pU ? pU : null,
```

#### 6. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L116` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L44) · [Before (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L116)

```diff
-         children: (0, VD.jsxs)(cD.c, {
+         children: (0, bU.jsxs)(EU.e, {
```

#### 7. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L131` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L59) · [Before (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L131)

```diff
-                 children: [MD("gameEvents:endsIn"), (0, VD.jsx)(CD.c, {
+                 children: [VU("gameEvents:endsIn"), (0, bU.jsx)(MU.e, {
```

#### 8. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L177` → after: `L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L105) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L177)

```diff
-               }), (0, VD.jsx)(FD.c, {
+               }), (0, bU.jsx)(KU.e, {
```

#### 9. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L179` → after: `L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L107) · [Before (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L179)

```diff
-                 options: mD.e.map((DD => ({
+                 options: cU.d.map((UU => ({
```

#### 10. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L181` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L109) · [Before (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L181)

```diff
-                   label: MD(`gameEvents:${DD}Scope`)
+                   label: VU(`gameEvents:${UU}Scope`)
```

#### 11. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L209` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L137) · [Before (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L209)

```diff
-                     children: (0, VD.jsx)(SD.c, {
+                     children: (0, bU.jsx)(nU.g, {
```

#### 12. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L252` → after: `L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L180) · [Before (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L252)

```diff
-       } = (0, ID.H)(), mD = null !== aD && ED.prizeGoals.some(((DD, ED) => aD[ED] >= DD.target));
+       } = (0, DU.J)(), cU = null !== aU && pU.prizeGoals.some(((UU, pU) => aU[pU] >= UU.target));
```

#### 13. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L279` → after: `L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L207) · [Before (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L279)

```diff
-                       width: (null !== mD && void 0 !== mD ? mD : 0) / DD.target * 100 + "%"
+                       width: (null !== cU && void 0 !== cU ? cU : 0) / UU.target * 100 + "%"
```

#### 14. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L293` → after: `L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L299) · [Before (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L293)

```diff
-   14054: (DD, ED, aD) => {
+   14194: (UU, pU, aU) => {
```

#### 15. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L297-L308` → after: `L303-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L303-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L303-L314) · [Before (L297-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L297-L308)

```diff
-     var cD = aD(1583),
-       mD = aD(442),
-       kD = aD(6015),
-       TD = aD(5988),
-       vD = aD(6037),
-       nD = aD(7240),
-       sD = aD(1522),
-       ID = aD(44),
-       uD = aD(2478),
-       yD = aD(1883),
-       SD = aD(2012),
-       CD = aD(1399),
+     var EU = aU(1651),
+       cU = aU(467),
+       XU = aU(6115),
+       dU = aU(6086),
+       HU = aU(6123),
+       sU = aU(7324),
+       hU = aU(1609),
+       DU = aU(43),
+       vU = aU(2485),
+       AU = aU(1906),
+       nU = aU(2018),
+       MU = aU(1423),
```

#### 16. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L310-L323` → after: `L316-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L316-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L316-L329) · [Before (L310-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L310-L323)

```diff
-       jD = aD(2361),
-       VD = aD(70),
-       eD = aD(85),
-       bD = aD(3274),
-       WD = aD(120),
-       wD = aD(2203),
-       MD = aD(1454),
-       AD = aD(6790),
-       PD = aD(7739),
-       ND = aD(5418),
-       GD = aD(2729),
-       tD = aD(7216),
-       KD = aD(14056),
-       HD = aD(2116),
+       VU = aU(2370),
+       bU = aU(76),
+       CU = aU(89),
+       rU = aU(3328),
+       TU = aU(118),
+       fU = aU(2195),
+       WU = aU(1482),
+       qU = aU(6925),
+       lU = aU(7844),
+       RU = aU(5548),
+       FU = aU(2716),
+       PU = aU(7304),
+       IU = aU(14196),
+       ZU = aU(2105),
```

#### 17. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L325-L329` → after: `L331-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L331-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L331-L335) · [Before (L325-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L325-L329)

```diff
-       rD = aD(1380),
-       qD = aD(1178),
-       BD = aD(1283),
-       JD = aD(7207),
-       RD = aD(1435);
+       zU = aU(1409),
+       BU = aU(1203),
+       uU = aU(1304),
+       YU = aU(7295),
+       NU = aU(1455);
```

#### 18. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L340` → after: `L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L346) · [Before (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L340)

```diff
-           return Promise.all([(0, QD.m)(aD), (0, qD.d)()]).then((ED => {
+           return Promise.all([(0, xU.j)(aU), (0, BU.f)()]).then((pU => {
```

#### 19. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L344` → after: `L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L350) · [Before (L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L344)

```diff
-             console.error(`Failed to load the page copy for ${aD.name}`, DD)
+             console.error(`Failed to load the page copy for ${aU.name}`, UU)
```

#### 20. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L349-L350` → after: `L355-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L355-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L355-L356) · [Before (L349-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L349-L350)

```diff
-       const kD = (0, QD.i)(cD),
-         TD = new Set((0, rD.c)((0, BD.i)()).map((DD => (0, HD.w)(DD)))),
+       const XU = (0, xU.h)(EU),
+         dU = new Set((0, zU.e)((0, uU.q)()).map((UU => (0, ZU.w)(UU)))),
```

#### 21. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L413` → after: `L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L419) · [Before (L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L413)

```diff
-                 children: (0, RD.jsx)(JD.e, {
+                 children: (0, NU.jsx)(YU.d, {
```

#### 22. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L495` → after: `L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L501) · [Before (L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L495)

```diff
-         const TD = null !== (aD = DD[kD].divisions) && void 0 !== aD ? aD : 1,
+         const dU = null !== (aU = UU[XU].divisions) && void 0 !== aU ? aU : 1,
```

#### 23. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L497` → after: `L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L503) · [Before (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L497)

```diff
-           nD = null !== (cD = null === (mD = DD[kD + 1]) || void 0 === mD ? void 0 : mD.mmr) && void 0 !== cD ? cD : 1 / 0;
+           sU = null !== (EU = null === (cU = UU[XU + 1]) || void 0 === cU ? void 0 : cU.mmr) && void 0 !== EU ? EU : 1 / 0;
```

#### 24. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L499` → after: `L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L505) · [Before (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L499)

```diff
-           name: 1 === TD ? DD[kD].name : `${DD[kD].name} ${xD[aD]}`,
+           name: 1 === dU ? UU[XU].name : `${UU[XU].name} ${iU[aU]}`,
```

#### 25. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L503-L504` → after: `L509-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L509-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L509-L510) · [Before (L503-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L503-L504)

```diff
-           min: 1 === TD ? vD : Math.round(vD + (nD - vD) * aD / TD),
-           max: 1 === TD ? nD : Math.round(vD + (nD - vD) * (aD + 1) / TD)
+           min: 1 === dU ? HU : Math.round(HU + (sU - HU) * aU / dU),
+           max: 1 === dU ? sU : Math.round(HU + (sU - HU) * (aU + 1) / dU)
```

#### 26. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L537` → after: `L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L543) · [Before (L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L537)

```diff
-           divisions: aD.length > 1 ? aD : []
+           divisions: aU.length > 1 ? aU : []
```

#### 27. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L541` → after: `L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L547) · [Before (L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L541)

```diff
-     var fD = aD(148);
+     var QU = aU(153);
```

#### 28. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L545-L559` → after: `L551-L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L551-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L551-L581) · [Before (L545-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L545-L559)

```diff
-     var YD = aD(1530),
-       UD = aD(1456);
-     var pD = aD(1911),
-       gD = aD(10894),
-       ZD = aD(14060),
-       OD = aD(8025),
-       dD = aD(8046),
-       DE = aD(8052),
-       EE = aD(14063),
-       aE = aD(14072),
-       cE = aD(14074),
-       mE = aD(10236),
-       kE = aD(10243),
-       TE = aD(10250),
-       vE = aD(14076);
+ 
+     function yU(UU) {
+       return JU.includes(UU)
+     }
+     var kU = aU(1577),
+       oU = aU(1484);
+     async function gU(UU, pU) {
+       try {
+         const aU = await (0, oU.postJsonWithMetricsCookiesAndJsonResponse)(`${kU.clientSideServerUrls.indexUrl}/index/ranked/standing`, {
+           variation: pU
+         }, {
+           retries: 1
+         }, UU.getMetricsCookies());
+         return Array.isArray(null === aU || void 0 === aU ? void 0 : aU.standings) ? aU.standings : null
+       } catch (aU) {
+         return console.error("Failed to fetch ranked standing:", aU), null
+ ... (15 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L561` → after: `L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L583) · [Before (L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L561)

```diff
-         "Wood Sword": aD(14084),
+         "Wood Sword": aU(14234),
```

#### 30. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L612-L622` → after: `L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L646) · [Before (L612-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L612-L622)

```diff
-         return function(DD) {
-           let ED = yE.get(DD);
-           return void 0 === ED && (ED = (0, ZD.e)().then((ED => {
-             let {
-               drawBlockIcon: aD
-             } = ED;
-             return aD(DD, IE, uE, (() => sE[DD]))
-           })).then((DD => DD.toDataURL())), yE.set(DD, ED), ED.catch((() => {
-             yE.delete(DD)
-           }))), ED
-         }(ED).then((ED => {
+         return Kp(pU).then((pU => {
```

#### 31. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L625` → after: `L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L649) · [Before (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L625)

```diff
-           console.error(`Failed to draw the ranked tier icon ${ED}`, aD), DD && kD(!0)
+           console.error(`Failed to draw the ranked tier icon ${pU}`, aU), UU && XU(!0)
```

#### 32. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L630` → after: `L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L654) · [Before (L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L630)

```diff
-         url: null !== aD && void 0 !== aD ? aD : mD ? sE[ED].left : void 0,
+         url: null !== aU && void 0 !== aU ? aU : cU ? vp[pU].left : void 0,
```

#### 33. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L645` → after: `L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L669) · [Before (L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L645)

```diff
-           backgroundImage: `url("${ED}")`
+           backgroundImage: `url("${pU}")`
```

#### 34. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L662` → after: `L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L686) · [Before (L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L662)

```diff
-           color: (0, gD.i)(aD)
+           color: (0, wU.e)(aU)
```

#### 35. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L667-L668` → after: `L691-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L691-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L691-L692) · [Before (L667-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L667-L668)

```diff
-     var eE = aD(1870),
-       bE = aD(1642);
+     var fp = aU(1897),
+       Wp = aU(1702);
```

#### 36. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L675` → after: `L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L699) · [Before (L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L675)

```diff
-       return aD === 1 / 0 ? `${ED}+` : `${ED}\u2013${aD-1}`
+       return aU === 1 / 0 ? `${pU}+` : `${pU}\u2013${aU-1}`
```

#### 37. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L681` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L705) · [Before (L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L681)

```diff
-       } = (0, sD.H)();
+       } = (0, hU.J)();
```

#### 38. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L683` → after: `L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L707) · [Before (L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L683)

```diff
-         children: [(0, RD.jsx)(bE.e, {
+         children: [(0, NU.jsx)(Wp.c, {
```

#### 39. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L750` → after: `L774-L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L774-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L774-L783) · [Before (L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L750)

```diff
-       return `rankedStandingLines:${DD}`
+       return `rankedStandingLines:${UU}`
+     }
+ 
+     function Zp(UU) {
+       try {
+         const pU = Number(localStorage.getItem(Ip(UU)));
+         return Number.isInteger(pU) && pU >= 0 && pU <= 2 ? pU : 0
+       } catch {
+         return 0
+       }
```

#### 40. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L766` → after: `L804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L804) · [Before (L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L766)

```diff
-       } = (0, sD.H)(), mD = PE.find((DD => {
+       } = (0, hU.J)(), cU = Pp.find((UU => {
```

#### 41. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L774` → after: `L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L812) · [Before (L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L774)

```diff
-         children: [(0, RD.jsx)(pD.e, {
+         children: [(0, NU.jsx)(mU.d, {
```

#### 42. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L789` → after: `L827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L827) · [Before (L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L789)

```diff
-           children: null !== (ED = aD.mmr) && void 0 !== ED ? ED : `${Math.min(aD.gamesPlayed,oD)}/${oD}`
+           children: null !== (pU = aU.mmr) && void 0 !== pU ? pU : `${Math.min(aU.gamesPlayed,GU)}/${GU}`
```

#### 43. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L800` → after: `L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L838) · [Before (L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L800)

```diff
-       } = (0, sD.H)(), {
+       } = (0, hU.J)(), {
```

#### 44. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L803-L805` → after: `L841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L841) · [Before (L803-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L803-L805)

```diff
-       } = (0, MD.d)(), kD = (0, fD.Ab)(ED), TD = (0, fD.Gb)(ED) === lD && function(DD) {
-         return hD.includes(DD)
-       }(kD), [vD, nD] = (0, VD.useState)(null), ID = `${cD.getPlayerName()}|${ED}`;
+       } = (0, WU.d)(), XU = (0, QU.Gb)(pU), dU = (0, QU.Mb)(pU) === tU && yU(XU), [HU, sU] = (0, bU.useState)(null), DU = `${EU.getPlayerName()}|${pU}`;
```

#### 45. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L808-L819` → after: `L844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L844) · [Before (L808-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L808-L819)

```diff
-         return TD && !mD && async function(DD, ED) {
-           try {
-             const aD = await (0, UD.postJsonWithMetricsCookiesAndJsonResponse)(`${YD.clientSideServerUrls.indexUrl}/index/ranked/standing`, {
-               variation: ED
-             }, {
-               retries: 1
-             }, DD.getMetricsCookies());
-             return Array.isArray(null === aD || void 0 === aD ? void 0 : aD.standings) ? aD.standings : null
-           } catch (aD) {
-             return console.error("Failed to fetch ranked standing:", aD), null
-           }
-         }(cD, kD).then((aD => {
+         return dU && !cU && gU(EU, XU).then((aU => {
```

#### 46. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L831-L834` → after: `L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L856) · [Before (L831-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L831-L834)

```diff
-           yD.current && GE(ED, function(DD) {
-             const [ED, aD] = DD.querySelectorAll(".RankedStanding");
-             return void 0 !== aD && aD.offsetTop > ED.offsetTop ? 2 : 1
-           }(yD.current))
+           AU.current && xp(pU, zp(AU.current))
```

#### 47. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L837-L844` → after: `L859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L859) · [Before (L837-L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L837-L844)

```diff
-         const DD = function(DD) {
-           try {
-             const ED = Number(localStorage.getItem(NE(DD)));
-             return Number.isInteger(ED) && ED >= 0 && ED <= 2 ? ED : 0
-           } catch {
-             return 0
-           }
-         }(ED);
+         const UU = Zp(pU);
```

#### 48. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L866-L877` → after: `L881-L892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L881-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L881-L892) · [Before (L866-L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L866-L877)

```diff
-     var HE = aD(7929),
-       QE = aD(104),
-       rE = aD(2062),
-       qE = aD(7871),
-       BE = aD(2302),
-       JE = aD(2092),
-       RE = aD(2079),
-       XE = aD(2201),
-       oE = aD(1411),
-       LE = aD(3242),
-       xE = aD(3401),
-       iE = aD(724),
+     var Np = aU(8060),
+       Lp = aU(106),
+       Gp = aU(2056),
+       Sp = aU(7997),
+       ip = aU(2305),
+       jp = aU(2082),
+       ep = aU(2071),
+       Qp = aU(2189),
+       tp = aU(1432),
+       Jp = aU(3291),
+       yp = aU(3450),
+       kp = aU(783),
```

#### 49. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L879-L891` → after: `L894-L906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L894-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L894-L906) · [Before (L879-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L879-L891)

```diff
-       fE = aD(1366),
-       lE = aD(2108),
-       hE = aD(1233),
-       YE = aD(1229),
-       UE = aD(25),
-       pE = aD(5210),
-       gE = aD(1357),
-       ZE = aD(128),
-       OE = aD(5191),
-       dE = aD(715),
-       Da = aD(10381),
-       Ea = aD(3166),
-       aa = aD(2025);
+       gp = aU(1398),
+       mp = aU(2097),
+       wp = aU(1250),
+       Op = aU(1247),
+       Ua = aU(28),
+       pa = aU(5347),
+       aa = aU(1395),
+       Ea = aU(125),
+       ca = aU(5328),
+       Xa = aU(768),
+       da = aU(10464),
+       Ha = aU(3212),
+       sa = aU(2027);
```

#### 50. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L898-L899` → after: `L913-L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L913-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L913-L914) · [Before (L898-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L898-L899)

```diff
-       const cD = null === ED ? null : (0, TD.f)(ED, "small"),
-         mD = (0, kD.h)(null !== cD && void 0 !== cD ? cD : TD.r);
+       const EU = null === pU ? null : (0, dU.g)(pU, "small"),
+         cU = (0, XU.g)(null !== EU && void 0 !== EU ? EU : dU.o);
```

#### 51. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L904` → after: `L919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L919) · [Before (L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L904)

```diff
-         children: (0, RD.jsx)(pD.e, {
+         children: (0, NU.jsx)(mU.d, {
```

#### 52. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L908-L909` → after: `L923-L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L923-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L923-L924) · [Before (L908-L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L908-L909)

```diff
-         className: FD()("FeaturedGamesPopupSlotThumbnail", nD.m),
-         style: (0, nD.i)(mD),
+         className: KU()("FeaturedGamesPopupSlotThumbnail", sU.h),
+         style: (0, sU.f)(cU),
```

#### 53. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L912` → after: `L927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L927) · [Before (L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L912)

```diff
-         children: (0, RD.jsx)(nD.e, {
+         children: (0, NU.jsx)(sU.b, {
```

#### 54. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L925-L926` → after: `L940-L941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L940-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L940-L941) · [Before (L925-L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L925-L926)

```diff
-       } = (0, MD.d)(), kD = (0, Ea.e)(), [TD, vD] = (0, VD.useState)(null), [nD, sD] = (0, VD.useState)(null), [ID, uD] = (0, VD.useState)(!1), yD = (0, VD.useCallback)((() => {
-         sD(null), rE.b.getFeaturedGames(cD).then((DD => {
+       } = (0, WU.d)(), XU = (0, Ha.b)(), [dU, HU] = (0, bU.useState)(null), [sU, hU] = (0, bU.useState)(null), [DU, vU] = (0, bU.useState)(!1), AU = (0, bU.useCallback)((() => {
+         hU(null), Gp.e.getFeaturedGames(EU).then((UU => {
```

#### 55. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L936` → after: `L951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L951) · [Before (L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L936)

```diff
-         ID || (uD(!0), rE.b.setFeaturedGame(cD, DD, ED).then((() => {
+         DU || (vU(!0), Gp.e.setFeaturedGame(EU, UU, pU).then((() => {
```

#### 56. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L946` → after: `L961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L961) · [Before (L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L946)

```diff
-         children: [(0, RD.jsx)(bE.e, {
+         children: [(0, NU.jsx)(Wp.c, {
```

#### 57. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L964` → after: `L979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L979) · [Before (L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L964)

```diff
-                 } = mD.V[DD.slotId];
+                 } = cU._[UU.slotId];
```

#### 58. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L974` → after: `L989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L989) · [Before (L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L974)

```diff
-                     children: [(0, mD.ub)(kD), " \xb7 position", " ", (0, mD.X)(DD.slotId, mD.cc) + 1, " of", " ", (0, mD.bc)(kD, mD.cc)]
+                     children: [(0, cU.Gb)(XU), " \xb7 position", " ", (0, cU.$)(UU.slotId, cU.lc) + 1, " of", " ", (0, cU.kc)(XU, cU.lc)]
```

#### 59. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L983` → after: `L998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L998) · [Before (L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L983)

```diff
-                     children: [(0, RD.jsx)(pD.e, {
+                     children: [(0, NU.jsx)(mU.d, {
```

#### 60. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L989` → after: `L1004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1004) · [Before (L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L989)

```diff
-                   children: [cD && (0, RD.jsxs)(SD.s, {
+                   children: [EU && (0, NU.jsxs)(nU.m, {
```

#### 61. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L995` → after: `L1010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1010) · [Before (L995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L995)

```diff
-                     children: [(0, RD.jsx)(pD.e, {
+                     children: [(0, NU.jsx)(mU.d, {
```

#### 62. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L998` → after: `L1013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1013) · [Before (L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L998)

```diff
-                   }), !cD && !aD && (0, RD.jsxs)(SD.Y, {
+                   }), !EU && !aU && (0, NU.jsxs)(nU.V, {
```

#### 63. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1004` → after: `L1019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1019) · [Before (L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1004)

```diff
-                     children: [(0, RD.jsx)(pD.e, {
+                     children: [(0, NU.jsx)(mU.d, {
```

#### 64. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1007` → after: `L1022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1022) · [Before (L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1007)

```diff
-                   }), !cD && (0, RD.jsxs)(SD.R, {
+                   }), !EU && (0, NU.jsxs)(nU.K, {
```

#### 65. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1013` → after: `L1028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1028) · [Before (L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1013)

```diff
-                     children: [(0, RD.jsx)(pD.e, {
+                     children: [(0, NU.jsx)(mU.d, {
```

#### 66. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1027-L1028` → after: `L1042-L1043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1042-L1043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1042-L1043) · [Before (L1027-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1027-L1028)

```diff
-     var ka = aD(7925),
-       Ta = aD(7771);
+     var va = aU(8051),
+       Aa = aU(7878);
```

#### 67. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1043` → after: `L1058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1058) · [Before (L1043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1043)

```diff
-         return (0, qD.d)().then((() => {
+         return (0, BU.f)().then((() => {
```

#### 68. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1049` → after: `L1064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1064) · [Before (L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1049)

```diff
-         children: ED.slice(0, kD).map((DD => (0, RD.jsx)(Ta.h, {
+         children: pU.slice(0, XU).map((UU => (0, NU.jsx)(Aa.g, {
```

#### 69. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1057-L1065` → after: `L1072-L1095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1072-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1072-L1095) · [Before (L1057-L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1057-L1065)

```diff
-     var Ia = aD(7778),
-       ua = aD(7787),
-       ya = aD(7757),
-       Sa = aD(2221),
-       Ca = aD(7911),
-       Fa = aD(3267),
-       ja = aD(1346),
-       Va = aD(2246);
-     var ea = aD(13861);
+     var Va = aU(7880),
+       ba = aU(7896),
+       Ca = aU(7862),
+       ra = aU(2214),
+       Ta = aU(8034),
+       fa = aU(3322),
+       Wa = aU(1373),
+       qa = aU(2243);
+     var la = aU(14028);
+ 
+     function Ra(UU, pU, aU, EU) {
+       const cU = void 0 === pU || aU ? null : EU("homePage:rejoinLobbyNumber", {
+         number: pU
+       });
+       return UU.length > 0 ? {
+         target: UU,
+ ... (8 more added lines; see GitHub link above)
```

#### 70. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1068` → after: `L1098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1098) · [Before (L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1068)

```diff
-       skyblock: [aD(14089).c]
+       skyblock: [aU(14237).e]
```

#### 71. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1070` → after: `L1100-L1108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1100-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1100-L1108) · [Before (L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1070)

```diff
-     var wa = aD(433);
+ 
+     function Ia(UU) {
+       for (const [pU, aU] of Object.entries(Pa)) {
+         const EU = [pU, ...aU.map((UU => (0, QU.Jb)(pU, UU)))];
+         if (EU.includes(UU)) return EU
+       }
+       return null
+     }
+     var Za = aU(455);
```

#### 72. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1073` → after: `L1111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1111) · [Before (L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1073)

```diff
-       backgroundImage: TD.r,
+       backgroundImage: dU.o,
```

#### 73. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1090` → after: `L1150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1150) · [Before (L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1090)

```diff
-       const aD = ZE.f[DD.schematicId];
+       const aU = Ea.j[UU.schematicId];
```

#### 74. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1093` → after: `L1153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1153) · [Before (L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1093)

```diff
-         backgroundImage: (0, TD.f)(DD, "large"),
+         backgroundImage: (0, dU.g)(UU, "large"),
```

#### 75. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1112-L1118` → after: `L1199-L1207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1199-L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1199-L1207) · [Before (L1112-L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1112-L1118)

```diff
-       return null !== (ED = null !== (aD = (0, ba.h)() ? function(DD) {
-         for (const [ED, aD] of Object.entries(Wa)) {
-           const cD = [ED, ...aD.map((DD => (0, fD.Cb)(ED, DD)))];
-           if (cD.includes(DD)) return cD
-         }
-         return null
-       }(DD) : null) && void 0 !== aD ? aD : null === (cD = ZE.c[DD]) || void 0 === cD ? void 0 : cD.listedVariations) && void 0 !== ED ? ED : null
+       return null !== (pU = null !== (aU = (0, Fa.i)() ? Ia(UU) : null) && void 0 !== aU ? aU : null === (EU = Ea.e[UU]) || void 0 === EU ? void 0 : EU.listedVariations) && void 0 !== pU ? pU : null
+     }
+ 
+     function Na(UU) {
+       var pU, aU;
+       const EU = Ya(UU);
+       if (!EU || 0 === EU.length || EU.includes(UU)) return UU;
+       const cU = DU.g.getItem((0, rU.o)(UU));
+       return cU && EU.includes(cU) ? cU : null !== (pU = null === (aU = Ea.e[UU]) || void 0 === aU ? void 0 : aU.defaultListedVariation) && void 0 !== pU ? pU : EU[0]
```

#### 76. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1120` → after: `L1209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1209) · [Before (L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1120)

```diff
-     const Na = (0, OE.d)() ? (0, VD.lazy)((() => Promise.all([aD.e(321), aD.e(316), aD.e(319), aD.e(323), aD.e(300)]).then((() => aD(45236))))) : null;
+     const La = (0, ca.c)() ? (0, bU.lazy)((() => Promise.all([aU.e(322), aU.e(317), aU.e(320), aU.e(324), aU.e(301)]).then((() => aU(45392))))) : null;
```

#### 77. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1125-L1126` → after: `L1214-L1215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1214-L1215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1214-L1215) · [Before (L1125-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1125-L1126)

```diff
-       } = (0, JE.z)();
-       if ((0, VD.useEffect)(Sa.r, []), DD && (0, iE.p)(DD)) return (0, RD.jsx)(ta, {
+       } = (0, jp.B)();
+       if ((0, bU.useEffect)(ra.m, []), UU && (0, kp.t)(UU)) return (0, NU.jsx)(Sa, {
```

#### 78. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1129` → after: `L1218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1218) · [Before (L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1129)

```diff
-       const ED = DD && (0, zE.k)(DD) ? DD : "firstParty";
+       const pU = UU && (0, op.i)(UU) ? UU : "firstParty";
```

#### 79. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1139` → after: `L1228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1228) · [Before (L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1139)

```diff
-       } = (0, sD.H)(), {
+       } = (0, hU.J)(), {
```

#### 80. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1142` → after: `L1231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1231) · [Before (L1142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1142)

```diff
-       } = (0, MD.d)(), kD = (0, VD.useMemo)((() => (0, BE.e)(ED)), [ED]);
+       } = (0, WU.d)(), XU = (0, bU.useMemo)((() => (0, ip.k)(pU)), [pU]);
```

#### 81. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1146-L1147` → after: `L1235-L1236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1235-L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1235-L1236) · [Before (L1146-L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1146-L1147)

```diff
-         (null !== DD ? rE.b.getGame(DD, kD.schematicId) : UD.userContextManager.getCurrentUserContext().then((DD => rE.b.getGame(DD, kD.schematicId)))).catch((DD => {
-           null === (0, rE.e)(DD) && console.error(`Failed to get the custom game ${kD.schematicId}`, DD), (0, BE.d)(ED)
+         (null !== UU ? Gp.e.getGame(UU, XU.schematicId) : oU.userContextManager.getCurrentUserContext().then((UU => Gp.e.getGame(UU, XU.schematicId)))).catch((UU => {
+           null === (0, Gp.m)(UU) && console.error(`Failed to get the custom game ${XU.schematicId}`, UU), (0, ip.h)(pU)
```

#### 82. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1150` → after: `L1239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1239) · [Before (L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1150)

```diff
-       const [TD, vD] = (0, VD.useState)(null), nD = (0, qE.d)();
+       const [dU, HU] = (0, bU.useState)(null), sU = (0, Sp.e)();
```

#### 83. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1154` → after: `L1243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1243) · [Before (L1154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1154)

```diff
-         return rE.b.getGameByUrlId(cD, ED).then((cD => {
+         return Gp.e.getGameByUrlId(EU, pU).then((EU => {
```

#### 84. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1160-L1161` → after: `L1249-L1250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1249-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1249-L1250) · [Before (L1160-L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1160-L1161)

```diff
-           const mD = null !== (0, rE.e)(cD);
-           mD || console.error(`Failed to find the custom game with urlId ${ED}`, cD), DD && (mD ? Ka(aD, null) : (0, RE.replaceWithHomePage)())
+           const cU = null !== (0, Gp.m)(EU);
+           cU || console.error(`Failed to find the custom game with urlId ${pU}`, EU), UU && (cU ? ia(aU, null) : (0, ep.replaceWithHomePage)())
```

#### 85. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1166` → after: `L1255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1255) · [Before (L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1166)

```diff
-       const ID = null !== kD && void 0 !== kD ? kD : (null === TD || void 0 === TD ? void 0 : TD.urlId) === ED ? TD.game : null;
+       const DU = null !== XU && void 0 !== XU ? XU : (null === dU || void 0 === dU ? void 0 : dU.urlId) === pU ? dU.game : null;
```

#### 86. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1168` → after: `L1257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1257) · [Before (L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1168)

```diff
-         gameNameWithVariation: (0, zE.t)(ID.schematicId),
+         gameNameWithVariation: (0, op.w)(DU.schematicId),
```

#### 87. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1170` → after: `L1259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1259) · [Before (L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1170)

```diff
-       }, ID.schematicId) : (0, RD.jsx)(HE.g, {})
+       }, DU.schematicId) : (0, NU.jsx)(Np.e, {})
```

#### 88. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1174` → after: `L1263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1263) · [Before (L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1174)

```diff
-       (0, RE.replaceWithHomePage)(), (0, ea.g)(DD, ED)
+       (0, ep.replaceWithHomePage)(), (0, la.d)(UU, pU)
```

#### 89. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1185` → after: `L1274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1274) · [Before (L1185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1185)

```diff
-       } = (0, sD.H)();
+       } = (0, hU.J)();
```

#### 90. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1187` → after: `L1276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1276) · [Before (L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1187)

```diff
-       const xD = (0, pE.o)(),
+       const YU = (0, pa.k)(),
```

#### 91. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1192` → after: `L1281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1281) · [Before (L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1192)

```diff
-         lD = (0, ya.h)(),
+         iU = (0, Ca.e)(),
```

#### 92. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1194` → after: `L1283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1283) · [Before (L1194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1194)

```diff
-         YD = (0, JE.z)(),
+         eU = (0, jp.B)(),
```

#### 93. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1198` → after: `L1287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1287) · [Before (L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1198)

```diff
-         gD = (0, hE.r)(UD),
+         JU = (0, wp.i)(tU),
```

#### 94. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1200-L1207` → after: `L1289-L1290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1289-L1290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1289-L1290) · [Before (L1200-L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1200-L1207)

```diff
-           const DD = function(DD) {
-             var ED, aD;
-             const cD = Pa(DD);
-             if (!cD || 0 === cD.length || cD.includes(DD)) return DD;
-             const mD = ID.h.getItem((0, bD.n)(DD));
-             return mD && cD.includes(mD) ? mD : null !== (ED = null === (aD = ZE.c[DD]) || void 0 === aD ? void 0 : aD.defaultListedVariation) && void 0 !== ED ? ED : cD[0]
-           }(gD.gameNameWithVariation);
-           return DD === gD.gameNameWithVariation ? gD : {
+           const UU = Na(JU.gameNameWithVariation);
+           return UU === JU.gameNameWithVariation ? JU : {
```

#### 95. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1214` → after: `L1297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1297) · [Before (L1214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1214)

```diff
-         ZD.gameNameWithVariation !== DD && DD !== (0, fD.Gb)(DD) && hD((0, HD.y)(ZD.gameNameWithVariation), {
+         yU.gameNameWithVariation !== UU && UU !== (0, QU.Mb)(UU) && jU((0, ZU.A)(yU.gameNameWithVariation), {
```

#### 96. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1218` → after: `L1301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1301) · [Before (L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1218)

```diff
-       const OD = (0, Fa.o)({
+       const kU = (0, fa.p)({
```

#### 97. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1225-L1226` → after: `L1308-L1309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1308-L1309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1308-L1309) · [Before (L1225-L1226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1225-L1226)

```diff
-         if (!ja.f.has(dD)) return Va.b.setViewingGame(dD), () => {
-           Va.b.setViewingGame(null)
+         if (!Wa.g.has(oU)) return qa.e.setViewingGame(oU), () => {
+           qa.e.setViewingGame(null)
```

#### 98. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1229-L1249` → after: `L1312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1312) · [Before (L1229-L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1229-L1249)

```diff
-       const [DE, EE] = (0, VD.useState)(""), aE = VD.useRef(null), [cE, mE] = (0, VD.useState)(), kE = (0, zE.k)(ZD.gameNameWithVariation), TE = (0, VD.useMemo)((() => kE ? null : function(DD, ED, aD) {
-         var cD, mD;
-         const kD = ZE.c[DD];
-         return (0, wa.L)(kD) ? null : {
-           listedVariations: Pa(DD),
-           backgroundImage: (0, TD.l)(DD, (0, TD.b)(kD)),
-           badges: (0, uD.filterBadges)(kD.badges),
-           category: kD.type,
-           title: aD(kD.title),
-           variationTitle: kD.variationTitle ? aD(kD.variationTitle) : null,
-           description: aD(kD.description),
-           ownerSocialPreviewWithoutLocation: null,
-           ccu: null !== ED ? null !== (cD = ED[DD]) && void 0 !== cD ? cD : 0 : null,
-           favourites: null,
-           isFavourite: null,
-           useRejoinLastLobbyButton: kD.useRejoinLastLobbyButton,
- ... (5 more removed lines; see GitHub link above)
+       const [gU, wU] = (0, bU.useState)(""), OU = bU.useRef(null), [Up, pp] = (0, bU.useState)(), ap = (0, op.i)(yU.gameNameWithVariation), Ep = (0, bU.useMemo)((() => ap ? null : za(yU.gameNameWithVariation, YU, uU)), [ap, yU.gameNameWithVariation, YU, uU]), [cp, Xp] = (0, bU.us … [truncated]
```

#### 99. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1255-L1280` → after: `L1318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1318) · [Before (L1255-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1255-L1280)

```diff
-       } = (0, VD.useMemo)((() => function(DD, ED, aD, cD) {
-         var mD;
-         const kD = DD => {
-             const aD = (0, zE.r)(DD),
-               cD = ED.find((ED => "custom" === ED.type ? ED.schematicId === aD : ED.gameNameWithVariation === DD));
-             return cD ? [...cD.recentLobbies] : []
-           },
-           TD = (0, uD.getRecentGameNameWithVariationLobbiesKey)(DD),
-           vD = null !== (mD = ID.h.getItem(TD)) && void 0 !== mD ? mD : [],
-           nD = [...kD(DD), ...vD],
-           sD = [];
-         for (const ID of nD)(0, dE.y)(ID) && !sD.includes(ID) && sD.push(ID);
-         let yD = nD;
-         if (aD) {
-           const DD = kD("classic_worlds"),
-             ED = nD.filter((ED => !DD.includes(ED)));
- ... (10 more removed lines; see GitHub link above)
+       } = (0, bU.useMemo)((() => ua(yU.gameNameWithVariation, iU, Dp.showWorldsInsteadOfCustomLobbies, Dp.canCreateCustomLobbies)), [yU.gameNameWithVariation, iU, Dp.showWorldsInsteadOfCustomLobbies, Dp.canCreateCustomLobbies]), [Kp, Vp] = (0, bU.useState)(!0), [bp, Cp] = (0, bU. … [truncated]
```

#### 100. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1289` → after: `L1327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1327) · [Before (L1289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1289)

```diff
-         null === UE.d.get("gameEntrySource") && (0, UE.j)("gameInformationPageDirect")
+         null === Ua.e.get("gameEntrySource") && (0, Ua.m)("gameInformationPageDirect")
```

#### 101. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1307` → after: `L1345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1345) · [Before (L1307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1307)

```diff
-       })), (0, PD.b)((() => {
+       })), (0, lU.c)((() => {
```

#### 102. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1316-L1332` → after: `L1354-L1357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1354-L1357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1354-L1357) · [Before (L1316-L1332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1316-L1332)

```diff
-         ca = null !== (aD = null === (vD = SE.badges.find((DD => "event" === DD.type))) || void 0 === vD ? void 0 : vD.event) && void 0 !== aD ? aD : null,
-         va = iE ? SD.m : SD.h,
-         na = function(DD, ED, aD, cD) {
-           const mD = void 0 === ED || aD ? null : cD("homePage:rejoinLobbyNumber", {
-             number: ED
-           });
-           return DD.length > 0 ? {
-             target: DD,
-             label: cD("general:join"),
-             reserveLabel: mD
-           } : {
-             target: ED,
-             label: null !== mD && void 0 !== mD ? mD : cD("general:join"),
-             reserveLabel: null
-           }
-         }(DE, oE, !iE, LD),
- ... (1 more removed lines; see GitHub link above)
+         Np = null !== (aU = null === (dU = Dp.badges.find((UU => "event" === UU.type))) || void 0 === dU ? void 0 : dU.event) && void 0 !== aU ? aU : null,
+         Sp = Zp ? nU.j : nU.c,
+         ip = Ra(gU, Ip, !Zp, uU),
+         tp = (0, NU.jsx)(AU.g, {
```

#### 103. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1347` → after: `L1372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1372) · [Before (L1347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1347)

```diff
-                 children: [(0, RD.jsx)(pD.e, {
+                 children: [(0, NU.jsx)(mU.d, {
```

#### 104. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1350` → after: `L1375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1375) · [Before (L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1350)

```diff
-               }), (0, Fa.e)(LD, OD, "homePage:quickPlay")]
+               }), (0, fa.d)(uU, kU, "homePage:quickPlay")]
```

#### 105. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1357-L1358` → after: `L1382-L1383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1382-L1383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1382-L1383) · [Before (L1357-L1358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1357-L1358)

```diff
-         const ED = (0, zE.r)(ZD.gameNameWithVariation);
-         return rE.b.getGame(iD, ED).then((ED => {
+         const pU = (0, op.s)(yU.gameNameWithVariation);
+         return Gp.e.getGame(GU, pU).then((pU => {
```

#### 106. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1363` → after: `L1388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1388) · [Before (L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1363)

```diff
-           const aD = null !== (0, rE.e)(ED);
+           const aU = null !== (0, Gp.m)(pU);
```

#### 107. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1367` → after: `L1392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1392) · [Before (L1367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1367)

```diff
-         })), rE.b.getFavouriteGames(iD).then((aD => {
+         })), Gp.e.getFavouriteGames(GU).then((aU => {
```

#### 108. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1383-L1387` → after: `L1408-L1436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1408-L1436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1408-L1436) · [Before (L1383-L1387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1383-L1387)

```diff
-         (0, Fa.n)(ZD.gameNameWithVariation, null !== DD && void 0 !== DD ? DD : null, "game_page", void 0 !== DD) || function(DD) {
-           (0, Ca.g)();
-           const ED = void 0 === DD ? (0, YE.g)() : null;
-           hD(null !== ED && void 0 !== ED ? ED : (0, WD.e)(ZD.gameNameWithVariation, DD))
-         }(DD)
+         (0, fa.m)(yU.gameNameWithVariation, null !== UU && void 0 !== UU ? UU : null, "game_page", void 0 !== UU) || Ha(UU)
+       }
+ 
+       function Ha(UU) {
+         (0, Ta.h)();
+         const pU = void 0 === UU ? (0, Op.h)() : null;
+         jU(null !== pU && void 0 !== pU ? pU : (0, TU.e)(yU.gameNameWithVariation, UU))
+       }
+ 
+       function sa() {
+         if (!0 !== lp.current && (lp.current = !0, null !== Dp.isFavourite)) {
+           const UU = (0, op.s)(yU.gameNameWithVariation);
+           let pU;
+           Dp.isFavourite ? (pU = -1, Gp.e.unfavouriteGame(GU, UU).catch((UU => {
+             console.error("Failed to get unfavourite game", UU)
+           })).finally((() => {
+ ... (13 more added lines; see GitHub link above)
```

#### 109. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1393` → after: `L1442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1442) · [Before (L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1393)

```diff
-         return null !== SE.showWorldsInsteadOfCustomLobbies && !1 === zD && (WE(!0), rE.b.getFavouriteLobbies(iD).then((DD => {
+         return null !== Dp.showWorldsInsteadOfCustomLobbies && !1 === SU && (Vp(!0), Gp.e.getFavouriteLobbies(GU).then((UU => {
```

#### 110. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1395` → after: `L1444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1444) · [Before (L1395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1395)

```diff
-         })), rE.b.getOpenCustomLobbies(iD, {
+         })), Gp.e.getOpenCustomLobbies(GU, {
```

#### 111. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1412` → after: `L1461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1461) · [Before (L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1412)

```diff
-             AE.includes(DD) ? (rE.b.unfavouriteLobby(iD, DD), PE(AE.filter((ED => ED !== DD)))) : (rE.b.favouriteLobby(iD, DD).catch((DD => {
+             rp.includes(UU) ? (Gp.e.unfavouriteLobby(GU, UU), Tp(rp.filter((pU => pU !== UU)))) : (Gp.e.favouriteLobby(GU, UU).catch((UU => {
```

#### 112. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1419-L1421` → after: `L1468-L1470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1468-L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1468-L1470) · [Before (L1419-L1421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1419-L1421)

```diff
-         Ga = (null === cE || void 0 === cE ? void 0 : cE.schematicId) === (0, zE.r)(gD.gameNameWithVariation) ? cE : null,
-         ta = Ga && (0, HD.I)(gD.gameNameWithVariation, (DD => LD(DD)), Ga);
-       (0, XE.h)(Ga && (0, HD.y)(gD.gameNameWithVariation, Ga));
+         na = (null === Up || void 0 === Up ? void 0 : Up.schematicId) === (0, op.s)(JU.gameNameWithVariation) ? Up : null,
+         Ma = na && (0, ZU.G)(JU.gameNameWithVariation, (UU => uU(UU)), na);
+       (0, Qp.i)(na && (0, ZU.A)(JU.gameNameWithVariation, na));
```

#### 113. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1424` → after: `L1473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1473) · [Before (L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1424)

```diff
-         Ha && (0, LE.k)()
+         ra && (0, Jp.g)()
```

#### 114. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1438` → after: `L1487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1487) · [Before (L1438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1438)

```diff
-           children: [ta && (0, RD.jsx)(wD.b, {
+           children: [Ma && (0, NU.jsx)(fU.d, {
```

#### 115. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1449-L1451` → after: `L1498-L1500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1498-L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1498-L1500) · [Before (L1449-L1451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1449-L1451)

```diff
-                   className: FD()("GameInformationTopBackgroundImage", nD.m),
-                   style: (0, nD.i)(FE),
-                   children: (0, RD.jsx)(nD.e, {
+                   className: KU()("GameInformationTopBackgroundImage", sU.h),
+                   style: (0, sU.f)(Ap),
+                   children: (0, NU.jsx)(sU.b, {
```

#### 116. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1457` → after: `L1506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1506) · [Before (L1457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1457)

```diff
-                 children: [(0, RD.jsx)(ka.c, {}), (0, RD.jsxs)("div", {
+                 children: [(0, NU.jsx)(va.b, {}), (0, NU.jsxs)("div", {
```

#### 117. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1465` → after: `L1514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1514) · [Before (L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1465)

```diff
-                       children: [SE.badges.map((DD => (0, RD.jsx)(cD.c, {
+                       children: [Dp.badges.map((UU => (0, NU.jsx)(EU.e, {
```

#### 118. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1468` → after: `L1517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1517) · [Before (L1468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1468)

```diff
-                         className: `GameInformationHeaderTag AnimFadeInScaleUp ${DD.type}`,
+                         className: `GameInformationHeaderTag AnimFadeInScaleUp ${UU.type}`,
```

#### 119. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1472` → after: `L1521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1521) · [Before (L1472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1472)

```diff
-                       }, DD.type))), kE && (0, RD.jsx)(cD.c, {
+                       }, UU.type))), ap && (0, NU.jsx)(EU.e, {
```

#### 120. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1477` → after: `L1526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1526) · [Before (L1477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1477)

```diff
-                           text: (0, mD.rb)({
+                           text: (0, cU.Ab)({
```

#### 121. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1481` → after: `L1530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1530) · [Before (L1481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1481)

```diff
-                       }), SE.category && (0, RD.jsx)(cD.c, {
+                       }), Dp.category && (0, NU.jsx)(EU.e, {
```

#### 122. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1487` → after: `L1536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1536) · [Before (L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1487)

```diff
-                             str: (0, mD.sb)(SE.category).toUpperCase()
+                             str: (0, cU.Cb)(Dp.category).toUpperCase()
```

#### 123. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1490` → after: `L1539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1539) · [Before (L1490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1490)

```diff
-                       }), null !== SE.ccu && (0, RD.jsxs)(cD.c, {
+                       }), null !== Dp.ccu && (0, NU.jsxs)(EU.e, {
```

#### 124. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1494` → after: `L1543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1543) · [Before (L1494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1494)

```diff
-                         children: [(0, RD.jsx)(pD.e, {
+                         children: [(0, NU.jsx)(mU.d, {
```

#### 125. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1496-L1497` → after: `L1545-L1546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1545-L1546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1545-L1546) · [Before (L1496-L1497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1496-L1497)

```diff
-                         }), (0, dE.I)(SE.ccu), " online"]
-                       }), null !== SE.ownerSocialPreviewWithoutLocation && (0, RD.jsxs)(cD.c, {
+                         }), (0, Xa.H)(Dp.ccu), " online"]
+                       }), null !== Dp.ownerSocialPreviewWithoutLocation && (0, NU.jsxs)(EU.e, {
```

#### 126. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1503` → after: `L1552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1552) · [Before (L1503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1503)

```diff
-                         }), (0, RD.jsx)(xE.c, {
+                         }), (0, NU.jsx)(yp.g, {
```

#### 127. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1514` → after: `L1563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1563) · [Before (L1514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1514)

```diff
-                       }), OE && (0, RD.jsxs)(cD.c, {
+                       }), xp && (0, NU.jsxs)(EU.e, {
```

#### 128. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1523` → after: `L1572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1572) · [Before (L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1523)

```diff
-                       }), null !== SE.favourites && (null !== SE.isFavourite || kE && !vE) && (0, RD.jsx)(SD.A, {
+                       }), null !== Dp.favourites && (null !== Dp.isFavourite || ap && !cp) && (0, NU.jsx)(nU.u, {
```

#### 129. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1525-L1545` → after: `L1574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1574) · [Before (L1525-L1545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1525-L1545)

```diff
-                           ! function() {
-                             if (!0 !== tE.current && (tE.current = !0, null !== SE.isFavourite)) {
-                               const DD = (0, zE.r)(ZD.gameNameWithVariation);
-                               let ED;
-                               SE.isFavourite ? (ED = -1, rE.b.unfavouriteGame(iD, DD).catch((DD => {
-                                 console.error("Failed to get unfavourite game", DD)
-                               })).finally((() => {
-                                 tE.current = !1
-                               }))) : (ED = 1, rE.b.favouriteGame(iD, DD).catch((DD => {
-                                 console.error("Failed to get favourite game", DD)
-                               })).finally((() => {
-                                 tE.current = !1
-                               }))), yE((DD => ({
-                                 ...DD,
-                                 isFavourite: !DD.isFavourite
-                               }))), yE((DD => ({
- ... (5 more removed lines; see GitHub link above)
+                           sa()
```

#### 130. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1552` → after: `L1581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1581) · [Before (L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1552)

```diff
-                       }, null === SE.isFavourite ? "pending" : "known"), kE && !OE && QE.featureFlags.useSocialFeatures && !Ea && (0, RD.jsx)(Ia.c, {
+                       }, null === Dp.isFavourite ? "pending" : "known"), ap && !xp && Lp.featureFlags.useSocialFeatures && !zp && (0, NU.jsx)(Va.b, {
```

#### 131. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1554` → after: `L1583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1583) · [Before (L1554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1554)

```diff
-                         targetId: (0, zE.r)(ZD.gameNameWithVariation),
+                         targetId: (0, op.s)(yU.gameNameWithVariation),
```

#### 132. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1556` → after: `L1585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1585) · [Before (L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1556)

```diff
-                       }), aa && (kE || (0, gE.f)(aa)) && (0, RD.jsxs)(SD.m, {
+                       }), Bp && (ap || (0, aa.f)(Bp)) && (0, NU.jsxs)(nU.j, {
```

#### 133. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1559` → after: `L1588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1588) · [Before (L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1559)

```diff
-                           hD((0, lE.r)(aa))
+                           jU((0, mp.t)(Bp))
```

#### 134. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1561` → after: `L1590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1590) · [Before (L1561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1561)

```diff
-                         children: [(0, RD.jsx)(pD.e, {
+                         children: [(0, NU.jsx)(mU.d, {
```

#### 135. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1564` → after: `L1593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1593) · [Before (L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1564)

```diff
-                       }), kE && iD.playerHasRank("developer") && (0, RD.jsxs)(SD.h, {
+                       }), ap && GU.playerHasRank("developer") && (0, NU.jsxs)(nU.c, {
```

#### 136. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1567-L1568` → after: `L1596-L1597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1596-L1597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1596-L1597) · [Before (L1567-L1568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1567-L1568)

```diff
-                           (0, Da.e)({
-                             schematicId: (0, zE.r)(ZD.gameNameWithVariation),
+                           (0, da.d)({
+                             schematicId: (0, op.s)(yU.gameNameWithVariation),
```

#### 137. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1572` → after: `L1601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1601) · [Before (L1572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1572)

```diff
-                         children: [(0, RD.jsx)(pD.e, {
+                         children: [(0, NU.jsx)(mU.d, {
```

#### 138. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1575` → after: `L1604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1604) · [Before (L1575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1575)

```diff
-                       }), kE && iD.playerHasRank("developer") && (0, RD.jsxs)(SD.h, {
+                       }), ap && GU.playerHasRank("developer") && (0, NU.jsxs)(nU.c, {
```

#### 139. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1580` → after: `L1609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1609) · [Before (L1580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1580)

```diff
-                               schematicId: (0, zE.r)(ZD.gameNameWithVariation),
+                               schematicId: (0, op.s)(yU.gameNameWithVariation),
```

#### 140. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1588` → after: `L1617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1617) · [Before (L1588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1588)

```diff
-                         children: [(0, RD.jsx)(pD.e, {
+                         children: [(0, NU.jsx)(mU.d, {
```

#### 141. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1591` → after: `L1620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1620) · [Before (L1591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1591)

```diff
-                       }), "updateCountdown" === (null === (rD = SE.countdownInformation) || void 0 === rD ? void 0 : rD.type) && (0, RD.jsxs)(cD.c, {
+                       }), "updateCountdown" === (null === (MU = Dp.countdownInformation) || void 0 === MU ? void 0 : MU.type) && (0, NU.jsxs)(EU.e, {
```

#### 142. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1596` → after: `L1625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1625) · [Before (L1596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1596)

```diff
-                           children: ["Update in ", (0, RD.jsx)(ND.c, {
+                           children: ["Update in ", (0, NU.jsx)(RU.e, {
```

#### 143. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1610` → after: `L1639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1639) · [Before (L1610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1610)

```diff
-                           children: [SE.title, " ", SE.variationTitle && (null === (qD = ZE.c[ZD.gameNameWithVariation]) || void 0 === qD ? void 0 : qD.variationThumbnailUseBigRatio) && (0, RD.jsx)("span", {
+                           children: [Dp.title, " ", Dp.variationTitle && (null === (rU = Ea.e[yU.gameNameWithVariation]) || void 0 === rU ? void 0 : rU.variationThumbnailUseBigRatio) && (0, NU.jsx)("span", {
```

#### 144. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1617` → after: `L1646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1646) · [Before (L1617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1617)

```diff
-                           GameInformationVariationListBig: null === (BD = ZE.c[ZD.gameNameWithVariation]) || void 0 === BD ? void 0 : BD.variationThumbnailUseBigRatio
+                           GameInformationVariationListBig: null === (xU = Ea.e[yU.gameNameWithVariation]) || void 0 === xU ? void 0 : xU.variationThumbnailUseBigRatio
```

#### 145. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1628` → after: `L1657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1657) · [Before (L1628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1628)

```diff
-                                 children: [(0, RD.jsx)(pD.e, {
+                                 children: [(0, NU.jsx)(mU.d, {
```

#### 146. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1630` → after: `L1659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1659) · [Before (L1630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1630)

```diff
-                                 }), " ", (0, dE.I)(null !== (ED = xD[DD]) && void 0 !== ED ? ED : 0)]
+                                 }), " ", (0, Xa.H)(null !== (pU = YU[UU]) && void 0 !== pU ? pU : 0)]
```

#### 147. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1634` → after: `L1663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1663) · [Before (L1634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1634)

```diff
-                               children: LD(null !== (aD = ZE.c[DD].variationTitle) && void 0 !== aD ? aD : ZE.c[DD].title)
+                               children: uU(null !== (aU = Ea.e[UU].variationTitle) && void 0 !== aU ? aU : Ea.e[UU].title)
```

#### 148. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1637` → after: `L1666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1666) · [Before (L1637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1637)

```diff
-                               children: (0, uD.filterBadges)(ZE.c[DD].badges).map((DD => (0, RD.jsx)("div", {
+                               children: (0, vU.filterBadges)(Ea.e[UU].badges).map((UU => (0, NU.jsx)("div", {
```

#### 149. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1660` → after: `L1689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1689) · [Before (L1660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1660)

```diff
-                       children: [!iE && (0, RD.jsx)(yD.d, {
+                       children: [!Zp && (0, NU.jsx)(AU.g, {
```

#### 150. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1665` → after: `L1694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1694) · [Before (L1665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1665)

```diff
-                         children: (0, RD.jsx)(SD.m, {
+                         children: (0, NU.jsx)(nU.j, {
```

#### 151. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1673` → after: `L1702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1702) · [Before (L1673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1673)

```diff
-                             children: [(0, RD.jsx)(pD.e, {
+                             children: [(0, NU.jsx)(mU.d, {
```

#### 152. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1685` → after: `L1714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1714) · [Before (L1685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1685)

```diff
-                         children: [(0, RD.jsx)(pD.e, {
+                         children: [(0, NU.jsx)(mU.d, {
```

#### 153. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1688` → after: `L1717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1717) · [Before (L1688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1688)

```diff
-                         }), (0, RD.jsx)(jD.c, {
+                         }), (0, NU.jsx)(VU.e, {
```

#### 154. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1691` → after: `L1720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1720) · [Before (L1691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1691)

```diff
-                           maxLength: dE.E,
+                           maxLength: Xa.G,
```

#### 155. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1699` → after: `L1728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1728) · [Before (L1699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1699)

```diff
-                         }), (0, RD.jsx)(SD.h, {
+                         }), (0, NU.jsx)(nU.c, {
```

#### 156. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1724` → after: `L1753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1753) · [Before (L1724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1724)

```diff
-                           children: [(0, RD.jsx)(pD.e, {
+                           children: [(0, NU.jsx)(mU.d, {
```

#### 157. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1770` → after: `L1799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1799) · [Before (L1770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1770)

```diff
-                     children: [(0, RD.jsx)(pD.e, {
+                     children: [(0, NU.jsx)(mU.d, {
```

#### 158. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1781` → after: `L1810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1810) · [Before (L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1781)

```diff
-                     children: [(0, RD.jsx)(pD.e, {
+                     children: [(0, NU.jsx)(mU.d, {
```

#### 159. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1789` → after: `L1818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1818) · [Before (L1789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1789)

```diff
-                   }), (0, RD.jsx)(SD.Y, {
+                   }), (0, NU.jsx)(nU.V, {
```

#### 160. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1795` → after: `L1824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1824) · [Before (L1795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1795)

```diff
-                   }), (0, RD.jsx)(SD.Y, {
+                   }), (0, NU.jsx)(nU.V, {
```

#### 161. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1801` → after: `L1830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1830) · [Before (L1801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1801)

```diff
-                   }), (0, RD.jsx)(SD.Y, {
+                   }), (0, NU.jsx)(nU.V, {
```

#### 162. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1812` → after: `L1841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1841) · [Before (L1812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1812)

```diff
-                     children: [(0, RD.jsx)(Ta.e, {
+                     children: [(0, NU.jsx)(Aa.d, {
```

#### 163. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1816` → after: `L1845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1845) · [Before (L1816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1816)

```diff
-                         (0, LE.h)(ZD.gameNameWithVariation)
+                         (0, Jp.c)(yU.gameNameWithVariation)
```

#### 164. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1839` → after: `L1868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1868) · [Before (L1839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1839)

```diff
-       const sD = ZE.c[ED],
+       const hU = Ea.e[pU],
```

#### 165. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1841-L1843` → after: `L1870-L1872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1870-L1872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1870-L1872) · [Before (L1841-L1843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1841-L1843)

```diff
-         yD = (0, kD.h)(uD),
-         SD = (0, vD.e)([(0, TD.j)(ED, (0, TD.b)(sD))]);
-       return (0, RD.jsxs)(cD.c, {
+         AU = (0, XU.g)(vU),
+         nU = (0, HU.e)([(0, dU.h)(pU, (0, dU.e)(hU))]);
+       return (0, NU.jsxs)(EU.e, {
```

#### 166. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1847` → after: `L1876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1876) · [Before (L1847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1847)

```diff
-         to: (0, HD.y)(ED),
+         to: (0, ZU.A)(pU),
```

#### 167. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1849` → after: `L1878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1878) · [Before (L1849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1849)

```diff
-         className: FD()("GameInformationVariation", nD.m, {
+         className: KU()("GameInformationVariation", sU.h, {
```

#### 168. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1853-L1855` → after: `L1882-L1884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1882-L1884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1882-L1884) · [Before (L1853-L1855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1853-L1855)

```diff
-           if (!(0, oE.d)(DD)) return;
-           const aD = (0, bD.n)(ED);
-           ID.h.setItem(aD, ED)
+           if (!(0, tp.c)(UU)) return;
+           const aU = (0, rU.o)(pU);
+           DU.g.setItem(aU, pU)
```

#### 169. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1862` → after: `L1891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1891) · [Before (L1862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1862)

```diff
-           "--variation-art": `url(${yD.src})`
+           "--variation-art": `url(${AU.src})`
```

#### 170. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1864` → after: `L1893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1893) · [Before (L1864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1864)

```diff
-         children: [(0, RD.jsx)(nD.e, {
+         children: [(0, NU.jsx)(sU.b, {
```

#### 171. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1870` → after: `L1899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1899) · [Before (L1870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1870)

```diff
-   10894: (DD, ED, aD) => {
+   11012: (UU, pU, aU) => {
```

#### 172. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1872-L1873` → after: `L1901-L1902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1901-L1902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1901-L1902) · [Before (L1872-L1873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1872-L1873)

```diff
-       e: () => nD,
-       i: () => sD
+       b: () => sU,
+       e: () => hU
```

#### 173. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1875` → after: `L1904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1904) · [Before (L1875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1875)

```diff
-     var cD = aD(8614);
+     var EU = aU(8700);
```

#### 174. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1890` → after: `L1919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1919) · [Before (L1890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1890)

```diff
-       const mD = uD((0, cD.d)(ED)),
+       const cU = vU((0, EU.e)(pU)),
```

#### 175. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1895` → after: `L1924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1924) · [Before (L1895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1895)

```diff
-         TD = (0, cD.d)(DD);
+         dU = (0, EU.e)(UU);
```

#### 176. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1898-L1899` → after: `L1927-L1928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1927-L1928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1927-L1928) · [Before (L1898-L1899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1898-L1899)

```diff
-         const DD = (0, cD.d)((0, cD.e)(TD.map((DD => DD + (255 - DD) * vD / 100))));
-         if (kD(DD)) return (0, cD.e)(DD)
+         const UU = (0, EU.e)((0, EU.i)(dU.map((UU => UU + (255 - UU) * HU / 100))));
+         if (XU(UU)) return (0, EU.i)(UU)
```

#### 177. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1912` → after: `L1941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1941) · [Before (L1912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1912)

```diff
-   10381: (DD, ED, aD) => {
+   10464: (UU, pU, aU) => {
```

#### 178. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1914` → after: `L1943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1943) · [Before (L1914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1914)

```diff
-       e: () => bD
+       d: () => rU
```

#### 179. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1916-L1924` → after: `L1945-L1953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1945-L1953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1945-L1953) · [Before (L1916-L1924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1916-L1924)

```diff
-     var cD = aD(70),
-       mD = aD(2012),
-       kD = aD(2062),
-       TD = aD(3166),
-       vD = aD(1454),
-       nD = aD(2025),
-       sD = aD(1883),
-       ID = aD(1911),
-       uD = aD(1399),
+     var EU = aU(76),
+       cU = aU(2018),
+       XU = aU(2056),
+       dU = aU(3212),
+       HU = aU(1482),
+       sU = aU(2027),
+       hU = aU(1906),
+       DU = aU(1932),
+       vU = aU(1423),
```

#### 180. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1926-L1927` → after: `L1955-L1956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1955-L1956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1955-L1956) · [Before (L1926-L1927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1926-L1927)

```diff
-       SD = aD(10365),
-       CD = aD(1435);
+       nU = aU(10451),
+       MU = aU(1455);
```

#### 181. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1937` → after: `L1966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1966) · [Before (L1937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1937)

```diff
-       } = (0, SD.i)();
+       } = (0, nU.d)();
```

#### 182. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1942` → after: `L1971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1971) · [Before (L1942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1942)

```diff
-           children: [(0, CD.jsx)(ID.e, {
+           children: [(0, MU.jsx)(DU.d, {
```

#### 183. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1956` → after: `L1985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1985) · [Before (L1956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1956)

```diff
-               children: [(0, CD.jsx)(ID.e, {
+               children: [(0, MU.jsx)(DU.d, {
```

#### 184. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1973-L1975` → after: `L2002-L2004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2002-L2004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L2002-L2004) · [Before (L1973-L1975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1973-L1975)

```diff
-     var jD = aD(1522),
-       VD = aD(1870),
-       eD = aD(1642);
+     var VU = aU(1609),
+       bU = aU(1897),
+       CU = aU(1702);
```

#### 185. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1996` → after: `L2025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L2025) · [Before (L1996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1996)

```diff
-       } = (0, jD.H)(), {
+       } = (0, VU.J)(), {
```

#### 186. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1998-L1999` → after: `L2027-L2028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2027-L2028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L2027-L2028) · [Before (L1998-L1999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L1998-L1999)

```diff
-       } = (0, vD.d)(), VD = (0, TD.e)(), [bD, WD] = (0, cD.useState)(null), [wD, MD] = (0, cD.useState)(null), [AD, PD] = (0, cD.useState)(!1), ND = (0, cD.useCallback)((() => {
-         MD(null), kD.b.getGameApprovalInfo(SD, ED).then((DD => {
+       } = (0, HU.d)(), bU = (0, dU.b)(), [rU, TU] = (0, EU.useState)(null), [fU, WU] = (0, EU.useState)(null), [qU, lU] = (0, EU.useState)(!1), RU = (0, EU.useCallback)((() => {
+         WU(null), XU.e.getGameApprovalInfo(nU, pU).then((UU => {
```

#### 187. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L2009` → after: `L2038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L2038) · [Before (L2009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L2009)

```diff
-         AD || (PD(!0), kD.b.setGameApproval(SD, ED, DD).then((() => {
+         qU || (lU(!0), XU.e.setGameApproval(nU, pU, UU).then((() => {
```

#### 188. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L2019` → after: `L2048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L2048) · [Before (L2019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L2019)

```diff
-         children: [(0, CD.jsx)(eD.e, {
+         children: [(0, MU.jsx)(CU.c, {
```

#### 189. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L2034` → after: `L2063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L2063) · [Before (L2034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L2034)

```diff
-             children: [!0 !== bD.manualOverride && (0, CD.jsx)(sD.d, {
+             children: [!0 !== rU.manualOverride && (0, MU.jsx)(hU.g, {
```

#### 190. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L2038` → after: `L2067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L2067) · [Before (L2038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L2038)

```diff
-               children: (0, CD.jsxs)(mD.m, {
+               children: (0, MU.jsxs)(cU.j, {
```

#### 191. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L2044` → after: `L2073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L2073) · [Before (L2044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L2044)

```diff
-                 children: [(0, CD.jsx)(ID.e, {
+                 children: [(0, MU.jsx)(DU.d, {
```

#### 192. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L2048` → after: `L2077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L2077) · [Before (L2048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L2048)

```diff
-             }), !1 !== bD.manualOverride && (0, CD.jsx)(sD.d, {
+             }), !1 !== rU.manualOverride && (0, MU.jsx)(hU.g, {
```

#### 193. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L2052` → after: `L2081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L2081) · [Before (L2052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L2052)

```diff
-               children: (0, CD.jsxs)(mD.R, {
+               children: (0, MU.jsxs)(cU.K, {
```

#### 194. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L2058` → after: `L2087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L2087) · [Before (L2058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L2058)

```diff
-                 children: [(0, CD.jsx)(ID.e, {
+                 children: [(0, MU.jsx)(DU.d, {
```

#### 195. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L2062` → after: `L2091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L2091) · [Before (L2062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L2062)

```diff
-             }), null !== bD.manualOverride && (0, CD.jsx)(sD.d, {
+             }), null !== rU.manualOverride && (0, MU.jsx)(hU.g, {
```

#### 196. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L2066` → after: `L2095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L2095) · [Before (L2066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L2066)

```diff
-               children: (0, CD.jsxs)(mD.h, {
+               children: (0, MU.jsxs)(cU.c, {
```

#### 197. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L2072` → after: `L2101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L2101) · [Before (L2072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L2072)

```diff
-                 children: [(0, CD.jsx)(ID.e, {
+                 children: [(0, MU.jsx)(DU.d, {
```

#### 198. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L2082` → after: `L2111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L2111) · [Before (L2082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L2082)

```diff
-   10365: (DD, ED, aD) => {
+   10451: (UU, pU, aU) => {
```

#### 199. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L2084-L2085` → after: `L2113-L2114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2113-L2114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L2113-L2114) · [Before (L2084-L2085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L2084-L2085)

```diff
-       e: () => vD,
-       i: () => TD
+       c: () => HU,
+       d: () => dU
```

#### 200. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L2087-L2088` → after: `L2116-L2117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2116-L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L2116-L2117) · [Before (L2087-L2088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L2087-L2088)

```diff
-     var cD = aD(148),
-       mD = aD(1522);
+     var EU = aU(153),
+       cU = aU(1609);
```

#### 201. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L2102` → after: `L2131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L2131) · [Before (L2102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L2102)

```diff
-       } = (0, mD.H)();
+       } = (0, cU.J)();
```

#### 202. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L2106-L2107` → after: `L2135-L2136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2135-L2136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L2135-L2136) · [Before (L2106-L2107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L2106-L2107)

```diff
-           const kD = (DD, aD) => (0, cD.U)((0, mD.p)(ED.code, DD), 0, aD),
-             TD = (ED, aD) => null === aD ? ED : DD("studio:approvalWithMinDays", {
+           const XU = (UU, aU) => (0, EU.T)((0, cU.s)(pU.code, UU), 0, aU),
+             dU = (pU, aU) => null === aU ? pU : UU("studio:approvalWithMinDays", {
```

#### 203. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L2124` → after: `L2153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L2153) · [Before (L2124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L2124)

```diff
-                     time: (0, cD.Y)(-mD)
+                     time: (0, EU.Z)(-cU)
```

#### 204. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L2183` → after: `L2212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L2212) · [Before (L2183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L2183)

```diff
-   13861: (DD, ED, aD) => {
+   14028: (UU, pU, aU) => {
```

#### 205. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L2186` → after: `L2215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L2215) · [Before (L2186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L2186)

```diff
-       g: () => VD
+       d: () => bU
```

#### 206. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L2188-L2189` → after: `L2217-L2218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2217-L2218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L2217-L2218) · [Before (L2188-L2189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L2188-L2189)

```diff
-     var cD = aD(412),
-       mD = aD(879),
+     var EU = aU(434),
+       cU = aU(951),
```

#### 207. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L2191-L2200` → after: `L2220-L2229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2220-L2229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L2220-L2229) · [Before (L2191-L2200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L2191-L2200)

```diff
-       TD = aD(1366),
-       vD = aD(715),
-       nD = aD(2772),
-       sD = aD(3274),
-       ID = aD(2062),
-       uD = aD(1870),
-       yD = aD(1456),
-       SD = aD(13855),
-       CD = aD(2079),
-       FD = aD(2108);
+       dU = aU(1398),
+       HU = aU(768),
+       sU = aU(2760),
+       hU = aU(3328),
+       DU = aU(2056),
+       vU = aU(1897),
+       AU = aU(1484),
+       nU = aU(14022),
+       MU = aU(2071),
+       KU = aU(2097);
```

#### 208. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L2204-L2215` → after: `L2233-L2235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2233-L2235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L2233-L2235) · [Before (L2204-L2215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L2204-L2215)

```diff
-         kD = aD || ED.code === cD.p.REQUEST_TO_MATCHMAKING ? (0, SD.l)(ED.message) : null;
-       if (null !== kD) return wD(DD, DD((0, SD.o)(kD)), DD(SD.m[kD])), !0;
-       if (aD) return async function(DD) {
-         const {
-           gameNameWithVariation: ED,
-           lobbyName: aD,
-           shownLobbyName: cD
-         } = nD.gameBridge.latest("connectedGame"), mD = "classic" === ED && (0, vD.u)(aD) ? cD : await (0, sD.g)(DD, ED, aD);
-         return "" !== mD ? DD("general:cantJoinGame", {
-           game: mD
-         }) : DD("general:cantJoinThisGame")
-       }(DD).then((aD => {
+         XU = aU || pU.code === EU.l.REQUEST_TO_MATCHMAKING ? (0, nU.m)(pU.message) : null;
+       if (null !== XU) return lU(UU, UU((0, nU.q)(XU)), UU(nU.p[XU])), !0;
+       if (aU) return qU(UU).then((aU => {
```

#### 209. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L2221-L2231` → after: `L2241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L2241) · [Before (L2221-L2231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L2221-L2231)

```diff
-       return ID === mD.b.reviewLobbyEmpty.code ? (wD(DD, DD("general:cantJoinThisGame"), mD.b.reviewLobbyEmpty.text), !0) : ID === mD.b.schematicNotPublished.code ? (async function(DD, ED) {
-         const aD = eD(),
-           cD = await WD(aD);
-         if (null === cD || cD.gamePublished || !await async function(DD) {
-             const ED = await yD.userContextManager.getCurrentUserContext();
-             return !ED.playerHasRank("developer") || ED.getPlayerName() === DD.owner.name
-           }(cD)) return void wD(DD, DD("general:cantJoinThisGame"), ED);
-         await bD(DD, "rocket-launch", DD("studio:gameNotPublishedTitle", {
-           game: cD.name
-         }), DD("studio:publishInStudio"), aD)
-       }(DD, ED.message), !0) : (ID === mD.b.schematicBanned.code || ID === mD.b.customGameTakenDown.code) && (WD(eD()).then((ED => {
+       return HU === cU.c.reviewLobbyEmpty.code ? (lU(UU, UU("general:cantJoinThisGame"), cU.c.reviewLobbyEmpty.text), !0) : HU === cU.c.schematicNotPublished.code ? (CU(UU, pU.message), !0) : (HU === cU.c.schematicBanned.code || HU === cU.c.customGameTakenDown.code) && (WU(TU()). … [truncated]
```

#### 210. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L2237` → after: `L2247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L2247) · [Before (L2237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L2237)

```diff
-       !0 !== (null === ED || void 0 === ED ? void 0 : ED.takenDown) ? wD(DD, DD("general:cantJoinThisGame"), mD.b.customGameTakenDown.text) : bD(DD, "lock", DD("studio:gameTakenDownTitle", {
+       !0 !== (null === pU || void 0 === pU ? void 0 : pU.takenDown) ? lU(UU, UU("general:cantJoinThisGame"), cU.c.customGameTakenDown.text) : fU(UU, "lock", UU("studio:gameTakenDownTitle", {
```

#### 211. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L2243` → after: `L2264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L2264) · [Before (L2243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L2243)

```diff
-       return (0, kD.r)(nD.gameBridge.latest("connectedGame").gameNameWithVariation)
+       return (0, XU.s)(sU.gameBridge.latest("connectedGame").gameNameWithVariation)
```

#### 212. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L2251` → after: `L2272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L2272) · [Before (L2251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L2251)

```diff
-       }).getResult() && (0, CD.navigatePreserveSearch)((0, FD.r)((0, TD.d)(mD), "manage"))
+       }).getResult() && (0, MU.navigatePreserveSearch)((0, KU.t)((0, dU.d)(cU), "manage"))
```

#### 213. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L2255` → after: `L2276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L2276) · [Before (L2255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L2255)

```diff
-         return await ID.b.getGame(await yD.userContextManager.getCurrentUserContext(), DD, !0)
+         return await DU.e.getGame(await AU.userContextManager.getCurrentUserContext(), UU, !0)
```

#### 214. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L2257` → after: `L2278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L2278) · [Before (L2257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L2257)

```diff
-         return (0, ID.c)(ED) || console.error(`Failed to get game ${DD}`, ED), null
+         return (0, DU.i)(pU) || console.error(`Failed to get game ${UU}`, pU), null
```

#### 215. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L2271` → after: `L2302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L2302) · [Before (L2271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L2271)

```diff
-   8614: (DD, ED, aD) => {
+   8700: (UU, pU, aU) => {
```

#### 216. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L2273` → after: `L2304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L2304) · [Before (L2273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L2273)

```diff
-       return `#${[0,1,2].map((ED=>Math.round(Math.min(255,Math.max(0,DD[ED]))).toString(16).padStart(2,"0"))).join("")}`
+       return `#${[0,1,2].map((pU=>Math.round(Math.min(255,Math.max(0,UU[pU]))).toString(16).padStart(2,"0"))).join("")}`
```

#### 217. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L2280-L2281` → after: `L2311-L2312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2311-L2312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L2311-L2312) · [Before (L2280-L2281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L2280-L2281)

```diff
-       d: () => mD,
-       e: () => cD
+       e: () => cU,
+       i: () => EU
```

#### 218. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L2284` → after: `L2315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L2315) · [Before (L2284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L2284)

```diff
-   13855: (DD, ED, aD) => {
+   14022: (UU, pU, aU) => {
```

#### 219. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L2287-L2290` → after: `L2319-L2320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2319-L2320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L2319-L2320) · [Before (L2287-L2290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L2287-L2290)

```diff
-       f: () => nD,
-       i: () => TD,
-       j: () => ID,
-       l: () => uD,
+       g: () => dU,
+       k: () => DU,
```

#### 220. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L2292` → after: `L2322-L2323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2322-L2323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L2322-L2323) · [Before (L2292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L2292)

```diff
-       o: () => yD
+       p: () => nU,
+       q: () => AU
```

#### 221. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L2294-L2295` → after: `L2325-L2326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2325-L2326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L2325-L2326) · [Before (L2294-L2295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L2294-L2295)

```diff
-     var cD = aD(879),
-       mD = aD(8726);
+     var EU = aU(951),
+       cU = aU(8806);
```

#### 222. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L2298` → after: `L2329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L2329) · [Before (L2298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L2298)

```diff
-       return TD(DD) === cD.b.gameOrPluginOnPlayerAuthRejected.code
+       return dU(UU) === EU.c.gameOrPluginOnPlayerAuthRejected.code
```

#### 223. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L2304` → after: `L2335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L2335) · [Before (L2304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L2304)

```diff
-     const vD = new Set([cD.b.failedConnectionArgs.code, cD.b.failedConnectionArgs2.code, cD.b.failedConnectionArgs4.code, cD.b.failedConnectionArgs5.code]);
+     const HU = new Set([EU.c.failedConnectionArgs.code, EU.c.failedConnectionArgs2.code, EU.c.failedConnectionArgs4.code, EU.c.failedConnectionArgs5.code]);
```

#### 224. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L2317` → after: `L2348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L2348) · [Before (L2317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L2317)

```diff
-       return null !== (ED = Object.keys(mD.c).find((ED => mD.c[ED] === DD))) && void 0 !== ED ? ED : null
+       return null !== (pU = Object.keys(cU.e).find((pU => cU.e[pU] === UU))) && void 0 !== pU ? pU : null
```

#### 225. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L2330` → after: `L2361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L2361) · [Before (L2330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L2330)

```diff
-   14060: (DD, ED, aD) => {
+   14201: (UU, pU, aU) => {
```

#### 226. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L2332` → after: `L2363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L2363) · [Before (L2332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L2332)

```diff
-       e: () => kD
+       b: () => XU
```

#### 227. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L2338` → after: `L2369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L2369) · [Before (L2338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L2338)

```diff
-       return cD ??= Promise.all([aD.e(314), aD.e(1)]).then((() => aD(45319))).then((DD => (mD = DD, DD)), (DD => {
+       return EU ??= Promise.all([aU.e(315), aU.e(1)]).then((() => aU(45477))).then((UU => (cU = UU, UU)), (UU => {
```

#### 228. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L2343` → after: `L2374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L2374) · [Before (L2343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L2343)

```diff
-   14089: (DD, ED, aD) => {
+   14237: (UU, pU, aU) => {
```

#### 229. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L2345-L2346` → after: `L2376-L2377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2376-L2377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L2376-L2377) · [Before (L2345-L2346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L2345-L2346)

```diff
-       c: () => mD,
-       f: () => cD
+       e: () => cU,
+       h: () => EU
```

#### 230. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L2351` → after: `L2382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L2382) · [Before (L2351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L2351)

```diff
-   8726: (DD, ED, aD) => {
+   8806: (UU, pU, aU) => {
```

#### 231. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L2353` → after: `L2384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L2384) · [Before (L2353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L2353)

```diff
-       A: () => FD,
+       B: () => KU,
```

#### 232. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L2355-L2359` → after: `L2386-L2390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2386-L2390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L2386-L2390) · [Before (L2355-L2359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L2355-L2359)

```diff
-       E: () => vD,
-       H: () => sD,
-       c: () => TD,
-       g: () => mD,
-       j: () => uD,
+       F: () => HU,
+       G: () => hU,
+       e: () => dU,
+       h: () => cU,
+       i: () => vU,
```

#### 233. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L2362-L2364` → after: `L2393-L2395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2393-L2395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L2393-L2395) · [Before (L2362-L2364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L2362-L2364)

```diff
-       q: () => nD,
-       s: () => cD,
-       v: () => SD,
+       t: () => sU,
+       w: () => EU,
+       x: () => nU,
```

#### 234. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L2405` → after: `L2436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L2436) · [Before (L2405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L2405)

```diff
-   14063: DD => {
+   14207: UU => {
```

#### 235. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L2408` → after: `L2439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L2439) · [Before (L2408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L2408)

```diff
-   14072: DD => {
+   14212: UU => {
```

#### 236. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L2411` → after: `L2442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L2442) · [Before (L2411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L2411)

```diff
-   14074: DD => {
+   14220: UU => {
```

#### 237. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L2414` → after: `L2445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L2445) · [Before (L2414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L2414)

```diff
-   10236: DD => {
+   10318: UU => {
```

#### 238. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L2417` → after: `L2448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L2448) · [Before (L2417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L2417)

```diff
-   10243: DD => {
+   10325: UU => {
```

#### 239. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L2420` → after: `L2451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L2451) · [Before (L2420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L2420)

```diff
-   10250: DD => {
+   10330: UU => {
```

#### 240. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L2423` → after: `L2454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L2454) · [Before (L2423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L2423)

```diff
-   14076: DD => {
+   14225: UU => {
```

#### 241. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L2426` → after: `L2457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L2457) · [Before (L2426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/131.js#L2426)

```diff
-   14084: DD => {
+   14234: UU => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/132.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/132.js` (58 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f)

#### 1. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L4-L7` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/132.js#L4-L7) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/132.js#L4-L7)

```diff
-   10876: (DD, ED, aD) => {
-     aD.d(ED, {
-       b: () => FD,
-       d: () => jD,
+   10997: (UU, pU, aU) => {
+     aU.d(pU, {
+       c: () => KU,
+       e: () => VU,
```

#### 2. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L9-L10` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/132.js#L9-L10) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/132.js#L9-L10)

```diff
-       j: () => CD,
-       n: () => VD
+       i: () => MU,
+       j: () => bU
```

#### 3. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/132.js#L12) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/132.js#L12)

```diff
-     var cD = aD(1399),
+     var EU = aU(1423),
```

#### 4. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L14` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/132.js#L14) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/132.js#L14)

```diff
-       kD = aD(1522),
+       XU = aU(1609),
```

#### 5. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L16-L22` → after: `L16-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L16-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/132.js#L16-L22) · [Before (L16-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/132.js#L16-L22)

```diff
-       vD = aD(1911),
-       nD = aD(3769),
-       sD = aD(2729),
-       ID = aD(10880),
-       uD = aD(10887),
-       yD = aD(10894),
-       SD = aD(1435);
+       HU = aU(1932),
+       sU = aU(3787),
+       hU = aU(2716),
+       DU = aU(11003),
+       vU = aU(11005),
+       AU = aU(11012),
+       nU = aU(1455);
```

#### 6. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L34` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/132.js#L34) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/132.js#L34)

```diff
-           "--teamColour": null === cD.colour ? void 0 : (0, yD.e)(cD.colour)
+           "--teamColour": null === EU.colour ? void 0 : (0, AU.b)(EU.colour)
```

#### 7. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L48` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/132.js#L48) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/132.js#L48)

```diff
-       } = (0, kD.H)();
+       } = (0, XU.J)();
```

#### 8. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L61` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/132.js#L61) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/132.js#L61)

```diff
-       } = (0, kD.H)();
+       } = (0, XU.J)();
```

#### 9. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L74` → after: `L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/132.js#L74) · [Before (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/132.js#L74)

```diff
-       } = (0, kD.H)();
+       } = (0, XU.J)();
```

#### 10. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L94` → after: `L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/132.js#L94) · [Before (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/132.js#L94)

```diff
-           key: `${DD.team}-1`,
+           key: `${UU.team}-1`,
```

#### 11. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L100` → after: `L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/132.js#L100) · [Before (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/132.js#L100)

```diff
-           key: `${DD.team}-2`,
+           key: `${UU.team}-2`,
```

#### 12. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L128` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/132.js#L128) · [Before (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/132.js#L128)

```diff
-       } = (0, kD.H)(), eD = (0, TD.g)("players", ID.c), bD = sD ? eD : ID.c, {
+       } = (0, XU.J)(), CU = (0, dU.f)("players", DU.b), rU = hU ? CU : DU.b, {
```

#### 13. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L136` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/132.js#L136) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/132.js#L136)

```diff
-           "--teamColour": null !== (ED = cD.colour) && void 0 !== ED ? ED : void 0
+           "--teamColour": null !== (pU = EU.colour) && void 0 !== pU ? pU : void 0
```

#### 14. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L147` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/132.js#L147) · [Before (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/132.js#L147)

```diff
-                 }), cD.won && (0, SD.jsx)(vD.e, {
+                 }), EU.won && (0, nU.jsx)(HU.d, {
```

#### 15. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L152` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/132.js#L152) · [Before (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/132.js#L152)

```diff
-               children: (0, SD.jsx)(uD.c, {
+               children: (0, nU.jsx)(vU.d, {
```

#### 16. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L159` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/132.js#L159) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/132.js#L159)

```diff
-             const ED = (0, ID.s)(DD, bD.byId);
+             const pU = (0, DU.o)(UU, rU.byId);
```

#### 17. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L172` → after: `L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/132.js#L172) · [Before (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/132.js#L172)

```diff
-                     children: (0, ID.r)(DD)
+                     children: (0, DU.n)(UU)
```

#### 18. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L192` → after: `L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/132.js#L192) · [Before (L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/132.js#L192)

```diff
-                   children: null !== (aD = DD.stats[ED.key]) && void 0 !== aD ? aD : 0
+                   children: null !== (aU = UU.stats[pU.key]) && void 0 !== aU ? aU : 0
```

#### 19. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L201-L203` → after: `L201-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L201-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/132.js#L201-L203) · [Before (L201-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/132.js#L201-L203)

```diff
-   10887: (DD, ED, aD) => {
-     aD.d(ED, {
-       c: () => nD
+   11005: (UU, pU, aU) => {
+     aU.d(pU, {
+       d: () => sU
```

#### 20. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L205-L208` → after: `L205-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L205-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/132.js#L205-L208) · [Before (L205-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/132.js#L205-L208)

```diff
-     var cD = aD(1911),
-       mD = aD(2915),
-       kD = aD(2729),
-       TD = aD(1435);
+     var EU = aU(1932),
+       cU = aU(2926),
+       XU = aU(2716),
+       dU = aU(1455);
```

#### 21. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L217` → after: `L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/132.js#L217) · [Before (L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/132.js#L217)

```diff
-         children: (0, TD.jsx)(mD.e, {
+         children: (0, dU.jsx)(cU.d, {
```

#### 22. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L221` → after: `L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/132.js#L221) · [Before (L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/132.js#L221)

```diff
-       }) : (0, TD.jsx)(cD.e, {
+       }) : (0, dU.jsx)(EU.d, {
```

#### 23. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L244-L247` → after: `L244-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L244-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/132.js#L244-L247) · [Before (L244-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/132.js#L244-L247)

```diff
-   10870: (DD, ED, aD) => {
-     aD.d(ED, {
-       b: () => jD,
-       e: () => VD
+   10995: (UU, pU, aU) => {
+     aU.d(pU, {
+       c: () => VU,
+       d: () => bU
```

#### 24. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L249-L251` → after: `L249-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L249-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/132.js#L249-L251) · [Before (L249-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/132.js#L249-L251)

```diff
-     var cD = aD(10876),
-       mD = aD(70),
-       kD = aD(1399),
+     var EU = aU(10997),
+       cU = aU(76),
+       XU = aU(1423),
```

#### 25. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L254-L260` → after: `L254-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L254-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/132.js#L254-L260) · [Before (L254-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/132.js#L254-L260)

```diff
-       nD = aD(1911),
-       sD = aD(3769),
-       ID = aD(2729),
-       uD = aD(10880),
-       yD = aD(10887),
-       SD = aD(2371),
-       CD = aD(1435);
+       sU = aU(1932),
+       hU = aU(3787),
+       DU = aU(2716),
+       vU = aU(11003),
+       AU = aU(11005),
+       nU = aU(2378),
+       MU = aU(1455);
```

#### 26. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L267-L268` → after: `L267-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L267-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/132.js#L267-L268) · [Before (L267-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/132.js#L267-L268)

```diff
-       const kD = (0, vD.g)("players", uD.c),
-         FD = aD ? kD : uD.c,
+       const XU = (0, HU.f)("players", vU.b),
+         KU = aU ? XU : vU.b,
```

#### 27. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L275` → after: `L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/132.js#L275) · [Before (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/132.js#L275)

```diff
-         } = (0, SD.j)(WD, "x");
+         } = (0, nU.i)(TU, "x");
```

#### 28. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L289` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/132.js#L289) · [Before (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/132.js#L289)

```diff
-                 const aD = (0, uD.s)(DD, FD.byId);
+                 const aU = (0, vU.o)(UU, KU.byId);
```

#### 29. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L296` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/132.js#L296) · [Before (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/132.js#L296)

```diff
-                     "--teamColour": null !== (ED = DD.colour) && void 0 !== ED ? ED : void 0
+                     "--teamColour": null !== (pU = UU.colour) && void 0 !== pU ? pU : void 0
```

#### 30. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L306` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/132.js#L306) · [Before (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/132.js#L306)

```diff
-                   }), (0, CD.jsx)(cD.n, {
+                   }), (0, MU.jsx)(EU.j, {
```

#### 31. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L308` → after: `L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/132.js#L308) · [Before (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/132.js#L308)

```diff
-                   }), (0, CD.jsx)(cD.b, {
+                   }), (0, MU.jsx)(EU.c, {
```

#### 32. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L310` → after: `L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/132.js#L310) · [Before (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/132.js#L310)

```diff
-                   }), (0, CD.jsx)(cD.d, {
+                   }), (0, MU.jsx)(EU.e, {
```

#### 33. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L332` → after: `L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/132.js#L332) · [Before (L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/132.js#L332)

```diff
-                       children: [(0, CD.jsx)(nD.e, {
+                       children: [(0, MU.jsx)(sU.d, {
```

#### 34. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L345` → after: `L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/132.js#L345) · [Before (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/132.js#L345)

```diff
-                     children: (0, CD.jsx)(yD.c, {
+                     children: (0, MU.jsx)(AU.d, {
```

#### 35. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L355` → after: `L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/132.js#L355) · [Before (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/132.js#L355)

```diff
-                       children: (null !== (aD = ED.stats[DD.key]) && void 0 !== aD ? aD : 0).toLocaleString()
+                       children: (null !== (aU = pU.stats[UU.key]) && void 0 !== aU ? aU : 0).toLocaleString()
```

#### 36. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L392-L393` → after: `L392-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L392-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/132.js#L392-L394) · [Before (L392-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/132.js#L392-L393)

```diff
-   10880: (DD, ED, aD) => {
-     aD.d(ED, {
+   11003: (UU, pU, aU) => {
+     aU.d(pU, {
+       b: () => AU,
```

#### 37. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L399` → after: `L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/132.js#L400) · [Before (L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/132.js#L399)

```diff
-       r: () => ID,
+       o: () => MU,
```

#### 38. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L401-L403` → after: `L402-L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L402-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/132.js#L402-L403) · [Before (L401-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/132.js#L401-L403)

```diff
-       t: () => VD,
-       x: () => FD,
-       z: () => TD
+       u: () => VU,
+       v: () => dU
```

#### 39. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L405-L406` → after: `L405-L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L405-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/132.js#L405-L406) · [Before (L405-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/132.js#L405-L406)

```diff
-     var cD = aD(148),
-       mD = aD(7866);
+     var EU = aU(153),
+       cU = aU(7992);
```

#### 40. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L428` → after: `L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/132.js#L428) · [Before (L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/132.js#L428)

```diff
-             colour: DD.teams && null !== aD.team && null !== (nD = (0, cD.gb)(aD.team)) && void 0 !== nD ? nD : null
+             colour: UU.teams && null !== aU.team && null !== (sU = (0, EU.kb)(aU.team)) && void 0 !== sU ? sU : null
```

#### 41. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L431-L446` → after: `L431-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L431-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/132.js#L431-L432) · [Before (L431-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/132.js#L431-L446)

```diff
-         sD = null !== (aD = vD.find((DD => DD.isLocal))) && void 0 !== aD ? aD : null,
-         ID = DD.teams ? function(DD) {
-           const ED = new Map;
-           for (const cD of DD) {
-             var aD;
-             const DD = null !== (aD = cD.team) && void 0 !== aD ? aD : "";
-             let mD = ED.get(DD);
-             void 0 === mD && (mD = {
-               team: DD,
-               colour: cD.colour,
-               won: !1,
-               rows: []
-             }, ED.set(DD, mD)), mD.won ||= cD.won, mD.rows.push(cD)
-           }
-           return [...ED.values()]
-         }(vD) : [{
+         DU = null !== (aU = HU.find((UU => UU.isLocal))) && void 0 !== aU ? aU : null,
+         vU = UU.teams ? hU(HU) : [{
```

#### 42. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L483` → after: `L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/132.js#L485) · [Before (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/132.js#L483)

```diff
-       return !0 === DD.left ? DD.index + 1 : null !== (ED = DD.place) && void 0 !== ED ? ED : DD.index + 1
+       return !0 === UU.left ? UU.index + 1 : null !== (pU = UU.place) && void 0 !== pU ? pU : UU.index + 1
```

#### 43. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L494` → after: `L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/132.js#L496) · [Before (L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/132.js#L494)

```diff
-       return kD ? Object.entries((0, mD.p)(kD)) : null !== (cD = DD.cosmetics) && void 0 !== cD ? cD : []
+       return XU ? Object.entries((0, cU.p)(XU)) : null !== (EU = UU.cosmetics) && void 0 !== EU ? EU : []
```

#### 44. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L508` → after: `L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/132.js#L510) · [Before (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/132.js#L508)

```diff
-           return 0 !== (null !== (aD = ED.stats[DD.key]) && void 0 !== aD ? aD : 0)
+           return 0 !== (null !== (aU = pU.stats[UU.key]) && void 0 !== aU ? aU : 0)
```

#### 45. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L524-L527` → after: `L526-L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L526-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/132.js#L526-L529) · [Before (L524-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/132.js#L524-L527)

```diff
-   10894: (DD, ED, aD) => {
-     aD.d(ED, {
-       e: () => nD,
-       i: () => sD
+   11012: (UU, pU, aU) => {
+     aU.d(pU, {
+       b: () => sU,
+       e: () => hU
```

#### 46. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L529` → after: `L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/132.js#L531) · [Before (L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/132.js#L529)

```diff
-     var cD = aD(8614);
+     var EU = aU(8700);
```

#### 47. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L544` → after: `L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/132.js#L546) · [Before (L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/132.js#L544)

```diff
-       const mD = uD((0, cD.d)(ED)),
+       const cU = vU((0, EU.e)(pU)),
```

#### 48. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L549` → after: `L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/132.js#L551) · [Before (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/132.js#L549)

```diff
-         TD = (0, cD.d)(DD);
+         dU = (0, EU.e)(UU);
```

#### 49. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L552-L553` → after: `L554-L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L554-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/132.js#L554-L555) · [Before (L552-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/132.js#L552-L553)

```diff
-         const DD = (0, cD.d)((0, cD.e)(TD.map((DD => DD + (255 - DD) * vD / 100))));
-         if (kD(DD)) return (0, cD.e)(DD)
+         const UU = (0, EU.e)((0, EU.i)(dU.map((UU => UU + (255 - UU) * HU / 100))));
+         if (XU(UU)) return (0, EU.i)(UU)
```

#### 50. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L566-L569` → after: `L568-L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L568-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/132.js#L568-L571) · [Before (L566-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/132.js#L566-L569)

```diff
-   10917: (DD, ED, aD) => {
-     aD.d(ED, {
-       e: () => TD,
-       h: () => kD
+   11045: (UU, pU, aU) => {
+     aU.d(pU, {
+       b: () => dU,
+       d: () => XU
```
