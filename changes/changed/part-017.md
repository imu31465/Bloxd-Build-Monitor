# Changed — Bundle Modifications Report (Part 017 / 134)

- **Updated at**: `2026-12-23T02:24 JST`
- **Part**: `17 / 134` (**440** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 016](part-016.md) · [Part 018 →](part-018.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/124.js` (n07lhx.7a0e17e6 → txy4so.c1788b14 · continued)

- **File**: `bundles/bloxd.io/chunks/js/124.js` (1243 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c)

#### 1102. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16218-L16219` → after: `L16218-L16219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16218-L16219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L16218-L16219) · [Before (L16218-L16219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L16218-L16219)

```diff
-   function Xk(kk, mk) {
-     return kk.map((kk => Qk.i[mk].lookupResult(kk.tool, kk.about, kk.text))).join("\n\n")
+   function GF(FF, LF) {
+     return FF.map((FF => EF.j[LF].lookupResult(FF.tool, FF.about, FF.text))).join("\n\n")
```

#### 1103. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16222-L16223` → after: `L16222-L16223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16222-L16223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L16222-L16223) · [Before (L16222-L16223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L16222-L16223)

```diff
-   function Uk(kk, mk, Gk, hk) {
-     return mk.map((mk => Qk.i[hk].fileResult(mk, kk[mk], mk === Gk))).join("\n\n")
+   function eF(FF, LF, yF, VF) {
+     return LF.map((LF => EF.j[VF].fileResult(LF, FF[LF], LF === yF))).join("\n\n")
```

#### 1104. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16226-L16234` → after: `L16226-L16234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16226-L16234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L16226-L16234) · [Before (L16226-L16234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L16226-L16234)

```diff
-   function gk(kk) {
-     const mk = null === kk.path ? kk.tool : `${kk.tool} ${kk.path}`;
-     var Gk;
-     if ("prefab" === kk.reason) return `${mk}: ${null!==(Gk=kk.detail)&&void 0!==Gk?Gk:"the prefab couldn't go in."} Nothing changed.`;
-     if ("missingArgs" === kk.reason) return `${mk}: the call was missing an argument it needs, so nothing changed.`;
-     if ("placeholder" === kk.reason) return "write_file" === kk.tool ? `${mk}: the content was only "..." or had a line standing in for the rest, so nothing changed. Send the whole file, every line of it.` : `${mk}: the code had a line standing in for code left out ("// ... exist … [truncated]
-     if ("unread" === kk.reason) return `${mk}: you hadn't seen this code, so writing it whole could have lost what it has, and nothing changed. Make the change from its code, which ${null!==kk.path&&(0,hk.f)(kk.path)?"view_world_code":"view_file"} shows.`;
-     if ("brokenCode" === kk.reason) return `${mk}: the code around that function doesn't parse (a bracket is likely missing), so where it ends isn't clear and nothing changed. Send the whole fixed file with write_file instead.`;
-     return `${mk}: search matched nothing in the file, so nothing changed. ${kk.closest?`The closest lines (${kk.closest.line}-${kk.closest.lastLine}) are:\n${kk.closest.text}`:"No lines in the file are like it."}\nCopy the lines exactly${kk.functions.length>0?`, or use replace_f … [truncated]
+   function bF(FF) {
+     const LF = null === FF.path ? FF.tool : `${FF.tool} ${FF.path}`;
+     var yF;
+     if ("prefab" === FF.reason) return `${LF}: ${null!==(yF=FF.detail)&&void 0!==yF?yF:"the prefab couldn't go in."} Nothing changed.`;
+     if ("missingArgs" === FF.reason) return `${LF}: the call was missing an argument it needs, so nothing changed.`;
+     if ("placeholder" === FF.reason) return "write_file" === FF.tool ? `${LF}: the content was only "..." or had a line standing in for the rest, so nothing changed. Send the whole file, every line of it.` : `${LF}: the code had a line standing in for code left out ("// ... exist … [truncated]
+     if ("unread" === FF.reason) return `${LF}: you hadn't seen this code, so writing it whole could have lost what it has, and nothing changed. Make the change from its code, which ${null!==FF.path&&(0,VF.i)(FF.path)?"view_world_code":"view_file"} shows.`;
+     if ("brokenCode" === FF.reason) return `${LF}: the code around that function doesn't parse (a bracket is likely missing), so where it ends isn't clear and nothing changed. Send the whole fixed file with write_file instead.`;
+     return `${LF}: search matched nothing in the file, so nothing changed. ${FF.closest?`The closest lines (${FF.closest.line}-${FF.closest.lastLine}) are:\n${FF.closest.text}`:"No lines in the file are like it."}\nCopy the lines exactly${FF.functions.length>0?`, or use replace_f … [truncated]
```

#### 1105. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16237-L16238` → after: `L16237-L16238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16237-L16238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L16237-L16238) · [Before (L16237-L16238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L16237-L16238)

```diff
-   function lk(kk, mk) {
-     return kk.map((kk => Qk.i[mk].editFailure(kk.tool, gk(kk)))).join("\n\n")
+   function vF(FF, LF) {
+     return FF.map((FF => EF.j[LF].editFailure(FF.tool, bF(FF)))).join("\n\n")
```

#### 1106. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16240-L16247` → after: `L16240-L16247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16240-L16247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L16240-L16247) · [Before (L16240-L16247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L16240-L16247)

```diff
- }, 54787: (kk, mk, Gk) => {
-   Gk.d(mk, {
-     c: () => jk,
-     f: () => Zk,
-     g: () => dk,
-     j: () => ck,
-     m: () => hk,
-     n: () => Jk
+ }, 54831: (FF, LF, yF) => {
+   yF.d(LF, {
+     c: () => rF,
+     e: () => NF,
+     i: () => HF,
+     k: () => UF,
+     o: () => VF,
+     q: () => uF
```

#### 1107. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16249-L16250` → after: `L16249-L16250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16249-L16250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L16249-L16250) · [Before (L16249-L16250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L16249-L16250)

```diff
-   var Qk = Gk(2044);
-   const hk = {
+   var EF = yF(2094);
+   const VF = {
```

#### 1108. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16255-L16256` → after: `L16255-L16256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16255-L16256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L16255-L16256) · [Before (L16255-L16256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L16255-L16256)

```diff
-     ck = Object.keys(hk).map((kk => `"${kk}"`)).join(", ").replace(/, ([^,]*)$/, " or $1"),
-     xk = {
+     UF = Object.keys(VF).map((FF => `"${FF}"`)).join(", ").replace(/, ([^,]*)$/, " or $1"),
+     ZF = {
```

#### 1109. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16260` → after: `L16260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L16260) · [Before (L16260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L16260)

```diff
-     Hk = {
+     pF = {
```

#### 1110. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16266` → after: `L16266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L16266) · [Before (L16266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L16266)

```diff
-     Jk = [{
+     uF = [{
```

#### 1111. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16277` → after: `L16277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L16277) · [Before (L16277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L16277)

```diff
-           why: xk,
+           why: ZF,
```

#### 1112. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16302` → after: `L16302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L16302) · [Before (L16302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L16302)

```diff
-           why: xk,
+           why: ZF,
```

#### 1113. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16335` → after: `L16335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L16335) · [Before (L16335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L16335)

```diff
-           why: xk,
+           why: ZF,
```

#### 1114. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16364` → after: `L16364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L16364) · [Before (L16364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L16364)

```diff
-           why: xk,
+           why: ZF,
```

#### 1115. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16397` → after: `L16397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L16397) · [Before (L16397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L16397)

```diff
-           why: xk
+           why: ZF
```

#### 1116. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16434` → after: `L16434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L16434) · [Before (L16434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L16434)

```diff
-           why: xk,
+           why: ZF,
```

#### 1117. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16572` → after: `L16572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L16572) · [Before (L16572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L16572)

```diff
-       annotations: Hk,
+       annotations: pF,
```

#### 1118. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16585` → after: `L16585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L16585) · [Before (L16585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L16585)

```diff
-       annotations: Hk,
+       annotations: pF,
```

#### 1119. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16603` → after: `L16603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L16603) · [Before (L16603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L16603)

```diff
-       annotations: Hk,
+       annotations: pF,
```

#### 1120. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16616` → after: `L16616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L16616) · [Before (L16616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L16616)

```diff
-       annotations: Hk,
+       annotations: pF,
```

#### 1121. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16623` → after: `L16623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L16623) · [Before (L16623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L16623)

```diff
-       description: `Reads a page of Bloxd's docs as Markdown. ${Qk.l} lists every page with its link; then read the page, or the part of a long page, you need`,
+       description: `Reads a page of Bloxd's docs as Markdown. ${EF.g} lists every page with its link; then read the page, or the part of a long page, you need`,
```

#### 1122. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16629` → after: `L16629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L16629) · [Before (L16629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L16629)

```diff
-             description: `${Qk.l}, or a page it links to`
+             description: `${EF.g}, or a page it links to`
```

#### 1123. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16634` → after: `L16634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L16634) · [Before (L16634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L16634)

```diff
-       annotations: Hk,
+       annotations: pF,
```

#### 1124. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16647` → after: `L16647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L16647) · [Before (L16647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L16647)

```diff
-             description: `${ck}, to list every one of them`
+             description: `${UF}, to list every one of them`
```

#### 1125. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16656` → after: `L16656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L16656) · [Before (L16656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L16656)

```diff
-       annotations: Hk,
+       annotations: pF,
```

#### 1126. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16674` → after: `L16674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L16674) · [Before (L16674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L16674)

```diff
-       annotations: Hk,
+       annotations: pF,
```

#### 1127. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16692` → after: `L16692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L16692) · [Before (L16692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L16692)

```diff
-       annotations: Hk,
+       annotations: pF,
```

#### 1128. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16710` → after: `L16710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L16710) · [Before (L16710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L16710)

```diff
-       annotations: Hk,
+       annotations: pF,
```

#### 1129. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16723` → after: `L16723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L16723) · [Before (L16723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L16723)

```diff
-       annotations: Hk,
+       annotations: pF,
```

#### 1130. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16729-L16755` → after: `L16729-L16755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16729-L16755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L16729-L16755) · [Before (L16729-L16755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L16729-L16755)

```diff
-   function dk(kk) {
-     return Jk.some((mk => mk.name === kk))
-   }
- 
-   function Zk(kk) {
-     var mk;
-     return !0 === (null === (mk = jk(kk)._meta) || void 0 === mk ? void 0 : mk.isLookup)
-   }
- 
-   function jk(kk) {
-     const mk = Jk.find((mk => mk.name === kk));
-     if (!mk) throw new Error(`No AI Helper tool ${kk}`);
-     return mk
-   }
- }, 54871: (kk, mk, Gk) => {
-   Gk.d(mk, {
- ... (11 more removed lines; see GitHub link above)
+   function HF(FF) {
+     return uF.some((LF => LF.name === FF))
+   }
+ 
+   function NF(FF) {
+     var LF;
+     return !0 === (null === (LF = rF(FF)._meta) || void 0 === LF ? void 0 : LF.isLookup)
+   }
+ 
+   function rF(FF) {
+     const LF = uF.find((LF => LF.name === FF));
+     if (!LF) throw new Error(`No AI Helper tool ${FF}`);
+     return LF
+   }
+ }, 54914: (FF, LF, yF) => {
+   yF.d(LF, {
+ ... (11 more added lines; see GitHub link above)
```

#### 1131. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16757-L16763` → after: `L16757-L16763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16757-L16763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L16757-L16763) · [Before (L16757-L16763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L16757-L16763)

```diff
-   var Qk = Gk(1450),
-     hk = Gk(54832),
-     ck = Gk(54879),
-     xk = Gk(54794);
-   class Hk extends Error {
-     constructor(kk, mk, Gk, Qk) {
-       super(`AI key request: ${kk}`), this.problem = kk, this.retryAfterMs = mk, this.status = Gk, this.detail = Qk
+   var EF = yF(1494),
+     VF = yF(54877),
+     UF = yF(54916),
+     ZF = yF(54835);
+   class pF extends Error {
+     constructor(FF, LF, yF, EF) {
+       super(`AI key request: ${FF}`), this.problem = FF, this.retryAfterMs = LF, this.status = yF, this.detail = EF
```

#### 1132. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16767-L16768` → after: `L16767-L16768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16767-L16768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L16767-L16768) · [Before (L16767-L16768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L16767-L16768)

```diff
-   function Jk(kk, mk) {
-     return ("" === mk ? kk : kk.split(mk).join("\u2026")).replace(/[\w-]{24,}/g, "\u2026")
+   function uF(FF, LF) {
+     return ("" === LF ? FF : FF.split(LF).join("\u2026")).replace(/[\w-]{24,}/g, "\u2026")
```

#### 1133. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16771-L16773` → after: `L16771-L16773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16771-L16773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L16771-L16773) · [Before (L16771-L16773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L16771-L16773)

```diff
-   function dk(kk, mk) {
-     const Gk = "custom" === mk ? "That server" : ck.w[mk].shortName;
-     switch (kk) {
+   function HF(FF, LF) {
+     const yF = "custom" === LF ? "That server" : UF.s[LF].shortName;
+     switch (FF) {
```

#### 1134. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16775` → after: `L16775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L16775) · [Before (L16775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L16775)

```diff
-         return `${Gk} didn't accept your key: it may be wrong or deleted. Check you copied all of it.`;
+         return `${yF} didn't accept your key: it may be wrong or deleted. Check you copied all of it.`;
```

#### 1135. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16781` → after: `L16781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L16781) · [Before (L16781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L16781)

```diff
-         return "anthropic" === mk ? "Claude didn't accept your key: check it, or make a new one." : "custom" === mk ? "Couldn't reach that address. Check it's typed right and the server is running. Your server must allow web pages to use it. In LM Studio turn on CORS; for Ollama  … [truncated]
+         return "anthropic" === LF ? "Claude didn't accept your key: check it, or make a new one." : "custom" === LF ? "Couldn't reach that address. Check it's typed right and the server is running. Your server must allow web pages to use it. In LM Studio turn on CORS; for Ollama  … [truncated]
```

#### 1136. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16783` → after: `L16783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L16783) · [Before (L16783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L16783)

```diff
-         return "custom" === mk ? "That server stopped your key for now: it has used all it can." : `${Gk} stopped your key for now: it has used all it can. Check it on ${Gk}'s website.`;
+         return "custom" === LF ? "That server stopped your key for now: it has used all it can." : `${yF} stopped your key for now: it has used all it can. Check it on ${yF}'s website.`;
```

#### 1137. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16785` → after: `L16785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L16785) · [Before (L16785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L16785)

```diff
-         return `${Gk} doesn't work from where you are.`;
+         return `${yF} doesn't work from where you are.`;
```

#### 1138. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16789` → after: `L16789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L16789) · [Before (L16789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L16789)

```diff
-         return `${Gk} had a problem with that. Try again in a minute.`
+         return `${yF} had a problem with that. Try again in a minute.`
```

#### 1139. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16792-L16794` → after: `L16792-L16794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16792-L16794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L16792-L16794) · [Before (L16792-L16794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L16792-L16794)

```diff
-   const Zk = 16,
-     jk = 48,
-     Mk = 240;
+   const NF = 16,
+     rF = 48,
+     AF = 240;
```

#### 1140. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16796-L16797` → after: `L16796-L16797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16796-L16797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L16796-L16797) · [Before (L16796-L16797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L16796-L16797)

```diff
-   function nk(kk) {
-     return `Your answer was cut short. Continue exactly where you stopped, from the next character: don't repeat anything or start again, and add nothing before it.${kk?` Your ${kk.name} call${kk.path?` for ${kk.path}`:""} was cut off part way and didn't come through: make that c … [truncated]
+   function CF(FF) {
+     return `Your answer was cut short. Continue exactly where you stopped, from the next character: don't repeat anything or start again, and add nothing before it.${FF?` Your ${FF.name} call${FF.path?` for ${FF.path}`:""} was cut off part way and didn't come through: make that c … [truncated]
```

#### 1141. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16800-L16803` → after: `L16800-L16803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16800-L16803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L16800-L16803) · [Before (L16800-L16803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L16800-L16803)

```diff
-   function ek(kk) {
-     var mk;
-     const Gk = kk.at(-1);
-     if (!Gk || null !== (0, xk.j)(Gk.name, Gk.args) || function(kk) {
+   function JF(FF) {
+     var LF;
+     const yF = FF.at(-1);
+     if (!yF || null !== (0, ZF.i)(yF.name, yF.args) || function(FF) {
```

#### 1142. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16805` → after: `L16805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L16805) · [Before (L16805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L16805)

```diff
-           return JSON.parse(kk), !0
+           return JSON.parse(FF), !0
```

#### 1143. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16809-L16810` → after: `L16809-L16810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16809-L16810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L16809-L16810) · [Before (L16809-L16810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L16809-L16810)

```diff
-       }(Gk.args)) return;
-     const Qk = null === (mk = /"path"\s*:\s*"((?:[^"\\]|\\.)*)"/.exec(Gk.args)) || void 0 === mk ? void 0 : mk[1];
+       }(yF.args)) return;
+     const EF = null === (LF = /"path"\s*:\s*"((?:[^"\\]|\\.)*)"/.exec(yF.args)) || void 0 === LF ? void 0 : LF[1];
```

#### 1144. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16820` → after: `L16820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L16820) · [Before (L16820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L16820)

```diff
-     if ("custom" !== kk && !(0, ck.j)(mk)) throw new Error(`AI key request to an unknown host for ${kk}`);
+     if ("custom" !== FF && !(0, UF.d)(LF)) throw new Error(`AI key request to an unknown host for ${FF}`);
```

#### 1145. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16829` → after: `L16829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L16829) · [Before (L16829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L16829)

```diff
-       throw console.warn(`AI key request: ${kk} answered ${hk.status}`), new Hk(function(kk, mk, Gk) {
+       throw console.warn(`AI key request: ${FF} answered ${VF.status}`), new pF(function(FF, LF, yF) {
```

#### 1146. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16836` → after: `L16836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L16836) · [Before (L16836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L16836)

```diff
-         return Number.isFinite(Gk) ? 1e3 * Gk : Math.max(0, Date.parse(mk) - Date.now()) || void 0
+         return Number.isFinite(yF) ? 1e3 * yF : Math.max(0, Date.parse(LF) - Date.now()) || void 0
```

#### 1147. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16843` → after: `L16843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L16843) · [Before (L16843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L16843)

```diff
-           Gk = "string" === typeof hk ? hk : kk
+           yF = "string" === typeof VF ? VF : FF
```

#### 1148. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16857` → after: `L16857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L16857) · [Before (L16857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L16857)

```diff
-     const hk = (0, Qk.j)(kk, mk);
+     const VF = (0, EF.h)(FF, LF);
```

#### 1149. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16892` → after: `L16892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L16892) · [Before (L16892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L16892)

```diff
-       hGk: Jk,
+       IyF: uF,
```

#### 1150. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16900-L16901` → after: `L16900-L16901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16900-L16901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L16900-L16901) · [Before (L16900-L16901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L16900-L16901)

```diff
-       const xk = null !== (Gk = null === (Qk = kk.match(/```/g)) || void 0 === Qk ? void 0 : Qk.length) && void 0 !== Gk ? Gk : 0,
-         Hk = qk(kk) !== kk.trim() || xk % 2 === 1 ? jk : Zk;
+       const ZF = null !== (yF = null === (EF = FF.match(/```/g)) || void 0 === EF ? void 0 : EF.length) && void 0 !== yF ? yF : 0,
+         pF = MF(FF) !== FF.trim() || ZF % 2 === 1 ? rF : NF;
```

#### 1151. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16905` → after: `L16905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L16905) · [Before (L16905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L16905)

```diff
-     }(Qk, Xk).trim(), gk = (0, hk.o)(Uk, "", nk, Gk), lk = (0, hk.o)(dk ? qk(Uk) : Uk, xk, nk, Gk, dk), pk = dk ? ek(nk) : void 0;
+     }(EF, GF).trim(), bF = (0, VF.q)(eF, "", CF, yF), vF = (0, VF.q)(HF ? MF(eF) : eF, ZF, CF, yF, HF), QF = HF ? JF(CF) : void 0;
```

#### 1152. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16913` → after: `L16913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L16913) · [Before (L16913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L16913)

```diff
-       written: dk ? gk : void 0,
+       written: HF ? bF : void 0,
```

#### 1153. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16922` → after: `L16922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L16922) · [Before (L16922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L16922)

```diff
- }, 54884: (kk, mk, Gk) => {
+ }, 54919: (FF, LF, yF) => {
```

#### 1154. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16926-L16927` → after: `L16925-L16927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16925-L16927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L16925-L16927) · [Before (L16926-L16927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L16926-L16927)

```diff
-     g: () => dk,
-     k: () => Qk
+     d: () => uF,
+     h: () => HF,
+     l: () => EF
```

#### 1155. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17055` → after: `L17055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17055) · [Before (L17055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17055)

```diff
-       name: null !== (Qk = null === hk || void 0 === hk ? void 0 : hk.name) && void 0 !== Qk ? Qk : mk,
+       name: null !== (EF = null === VF || void 0 === VF ? void 0 : VF.name) && void 0 !== EF ? EF : LF,
```

#### 1156. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17079` → after: `L17079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17079) · [Before (L17079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17079)

```diff
-     return null !== (mk = kk.find((kk => "smart" === kk.tier))) && void 0 !== mk ? mk : kk[0]
+     return null !== (LF = FF.find((FF => "smart" === FF.tier))) && void 0 !== LF ? LF : FF[0]
```

#### 1157. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17081` → after: `L17081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17081) · [Before (L17081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17081)

```diff
- }, 54879: (kk, mk, Gk) => {
+ }, 54916: (FF, LF, yF) => {
```

#### 1158. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17084-L17090` → after: `L17084-L17090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17084-L17090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17084-L17090) · [Before (L17084-L17090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17084-L17090)

```diff
-     f: () => Jk,
-     j: () => xk,
-     k: () => jk,
-     m: () => dk,
-     q: () => Zk,
-     s: () => hk,
-     w: () => Qk
+     c: () => uF,
+     d: () => ZF,
+     h: () => rF,
+     l: () => HF,
+     n: () => NF,
+     r: () => VF,
+     s: () => EF
```

#### 1159. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17148-L17149` → after: `L17148-L17149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17148-L17149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17148-L17149) · [Before (L17148-L17149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17148-L17149)

```diff
-     if ("custom" === mk) return `key \u2026${kk.slice(-4)}`;
-     return `${(null!==(Gk=null===(Qk=/^[a-zA-Z]+-/.exec(kk))||void 0===Qk?void 0:Qk[0])&&void 0!==Gk?Gk:kk.slice(0,4)).slice(0,6)}\u2026${kk.slice(-4)}`
+     if ("custom" === LF) return `key \u2026${FF.slice(-4)}`;
+     return `${(null!==(yF=null===(EF=/^[a-zA-Z]+-/.exec(FF))||void 0===EF?void 0:EF[0])&&void 0!==yF?yF:FF.slice(0,4)).slice(0,6)}\u2026${FF.slice(-4)}`
```

#### 1160. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17160` → after: `L17160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17160) · [Before (L17160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17160)

```diff
-     return "https:" !== mk.protocol && ("http:" !== mk.protocol || !Gk) || mk.username || mk.password || mk.search ? null : `${mk.origin}${mk.pathname}`.replace(/\/chat\/completions\/?$/, "").replace(/\/+$/, "")
+     return "https:" !== LF.protocol && ("http:" !== LF.protocol || !yF) || LF.username || LF.password || LF.search ? null : `${LF.origin}${LF.pathname}`.replace(/\/chat\/completions\/?$/, "").replace(/\/+$/, "")
```

#### 1161. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17167` → after: `L17167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17167) · [Before (L17167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17167)

```diff
- }, 54868: (kk, mk, Gk) => {
+ }, 54909: (FF, LF, yF) => {
```

#### 1162. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17169` → after: `L17169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17169) · [Before (L17169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17169)

```diff
-     c: () => ik,
+     e: () => gF,
```

#### 1163. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17172-L17174` → after: `L17172-L17174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17172-L17174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17172-L17174) · [Before (L17172-L17174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17172-L17174)

```diff
-     m: () => Pk,
-     p: () => Rk,
-     q: () => Ck
+     k: () => RF,
+     l: () => aF,
+     n: () => wF
```

#### 1164. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17176-L17179` → after: `L17176-L17179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17176-L17179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17176-L17179) · [Before (L17176-L17179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17176-L17179)

```diff
-   var Qk = Gk(68),
-     hk = Gk(54832),
-     ck = Gk(54871),
-     xk = Gk(54879);
+   var EF = yF(70),
+     VF = yF(54877),
+     UF = yF(54914),
+     ZF = yF(54916);
```

#### 1165. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17183` → after: `L17183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17183) · [Before (L17183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17183)

```diff
-     const Qk = null !== (Gk = mk.tools) && void 0 !== Gk ? Gk : [];
+     const EF = null !== (yF = LF.tools) && void 0 !== yF ? yF : [];
```

#### 1166. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17188` → after: `L17188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17188) · [Before (L17188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17188)

```diff
-           tools: (0, hk.p)(Qk)
+           tools: (0, VF.r)(EF)
```

#### 1167. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17228` → after: `L17228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17228) · [Before (L17228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17228)

```diff
-       return (0, ck.E)(ck.s, kk, (async kk => {
+       return (0, UF.w)(UF.m, FF, (async FF => {
```

#### 1168. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17230` → after: `L17230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17230) · [Before (L17230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17230)

```diff
-         const Gk = await (0, ck.u)(this.provider, `${this.baseUrl}/models`, {
+         const yF = await (0, UF.q)(this.provider, `${this.baseUrl}/models`, {
```

#### 1169. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17234` → after: `L17234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17234) · [Before (L17234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17234)

```diff
-           models: (null !== (mk = (await Gk.json()).data) && void 0 !== mk ? mk : []).map((kk => ({
+           models: (null !== (LF = (await yF.json()).data) && void 0 !== LF ? LF : []).map((FF => ({
```

#### 1170. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17243` → after: `L17243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17243) · [Before (L17243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17243)

```diff
-       return (0, ck.E)(ck.q, Gk.signal, (async Qk => {
+       return (0, UF.w)(UF.k, yF.signal, (async EF => {
```

#### 1171. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17245` → after: `L17245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17245) · [Before (L17245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17245)

```diff
-         const Jk = await (0, ck.u)(this.provider, `${this.baseUrl}/chat/completions`, {
+         const uF = await (0, UF.q)(this.provider, `${this.baseUrl}/chat/completions`, {
```

#### 1172. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17251` → after: `L17251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17251) · [Before (L17251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17251)

```diff
-             ["openai" === this.provider ? "max_completion_tokens" : "max_tokens"]: ck.w,
+             ["openai" === this.provider ? "max_completion_tokens" : "max_tokens"]: UF.r,
```

#### 1173. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17261` → after: `L17261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17261) · [Before (L17261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17261)

```diff
-         return await (0, hk.m)(null !== (xk = Jk.body) && void 0 !== xk ? xk : new ReadableStream, (mk => {
+         return await (0, VF.m)(null !== (ZF = uF.body) && void 0 !== ZF ? ZF : new ReadableStream, (LF => {
```

#### 1174. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17266-L17267` → after: `L17266-L17267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17266-L17267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17266-L17267) · [Before (L17266-L17267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17266-L17267)

```diff
-           Zk += null !== (xk = null !== (Hk = null === pk || void 0 === pk || null === (Jk = pk.delta) || void 0 === Jk ? void 0 : Jk.reasoning) && void 0 !== Hk ? Hk : null === pk || void 0 === pk || null === (ek = pk.delta) || void 0 === ek ? void 0 : ek.reasoning_content) && v … [truncated]
-           for (const kk of null !== (qk = null === pk || void 0 === pk || null === (Ck = pk.delta) || void 0 === Ck ? void 0 : Ck.tool_calls) && void 0 !== qk ? qk : []) {
+           NF += null !== (ZF = null !== (pF = null === QF || void 0 === QF || null === (uF = QF.delta) || void 0 === uF ? void 0 : uF.reasoning) && void 0 !== pF ? pF : null === QF || void 0 === QF || null === (JF = QF.delta) || void 0 === JF ? void 0 : JF.reasoning_content) && v … [truncated]
+           for (const FF of null !== (MF = null === QF || void 0 === QF || null === (wF = QF.delta) || void 0 === wF ? void 0 : wF.tool_calls) && void 0 !== MF ? MF : []) {
```

#### 1175. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17269` → after: `L17269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17269) · [Before (L17269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17269)

```diff
-             (0, hk.g)(nk, kk)
+             (0, VF.f)(CF, FF)
```

#### 1176. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17276` → after: `L17276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17276) · [Before (L17276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17276)

```diff
-         })), (0, ck.j)(kk, {
+         })), (0, UF.i)(FF, {
```

#### 1177. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17279` → after: `L17279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17279) · [Before (L17279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17279)

```diff
-           hGk: jk,
+           IyF: rF,
```

#### 1178. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17296` → after: `L17296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17296) · [Before (L17296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17296)

```diff
-       this.key = kk, this.chat = void 0, this.chat = new Jk("openrouter", xk.w.openrouter.baseUrl, kk)
+       this.key = FF, this.chat = void 0, this.chat = new uF("openrouter", ZF.s.openrouter.baseUrl, FF)
```

#### 1179. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17299` → after: `L17299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17299) · [Before (L17299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17299)

```diff
-       return await (0, ck.E)(ck.s, kk, (async kk => (0, ck.u)("openrouter", `${xk.w.openrouter.baseUrl}/key`, {
+       return await (0, UF.w)(UF.m, FF, (async FF => (0, UF.q)("openrouter", `${ZF.s.openrouter.baseUrl}/key`, {
```

#### 1180. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17311` → after: `L17311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17311) · [Before (L17311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17311)

```diff
-       this.key = kk, this.baseUrl = xk.w.anthropic.baseUrl
+       this.key = FF, this.baseUrl = ZF.s.anthropic.baseUrl
```

#### 1181. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17314` → after: `L17314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17314) · [Before (L17314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17314)

```diff
-       return (0, ck.E)(ck.s, kk, (async kk => {
+       return (0, UF.w)(UF.m, FF, (async FF => {
```

#### 1182. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17316` → after: `L17316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17316) · [Before (L17316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17316)

```diff
-         const Gk = await (0, ck.u)("anthropic", `${this.baseUrl}/models?limit=1000`, {
+         const yF = await (0, UF.q)("anthropic", `${this.baseUrl}/models?limit=1000`, {
```

#### 1183. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17320` → after: `L17320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17320) · [Before (L17320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17320)

```diff
-           models: (null !== (mk = (await Gk.json()).data) && void 0 !== mk ? mk : []).map((kk => ({
+           models: (null !== (LF = (await yF.json()).data) && void 0 !== LF ? LF : []).map((FF => ({
```

#### 1184. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17330` → after: `L17330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17330) · [Before (L17330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17330)

```diff
-         xk = (0, ck.m)(mk).map((kk => ({
+         ZF = (0, UF.j)(LF).map((FF => ({
```

#### 1185. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17334` → after: `L17334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17334) · [Before (L17334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17334)

```diff
-       return (0, ck.E)(ck.q, Gk.signal, (async mk => {
+       return (0, UF.w)(UF.k, yF.signal, (async LF => {
```

#### 1186. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17336` → after: `L17336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17336) · [Before (L17336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17336)

```diff
-         const dk = await (0, ck.u)("anthropic", `${this.baseUrl}/messages`, {
+         const HF = await (0, UF.q)("anthropic", `${this.baseUrl}/messages`, {
```

#### 1187. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17341` → after: `L17341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17341) · [Before (L17341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17341)

```diff
-             max_tokens: ck.w,
+             max_tokens: UF.r,
```

#### 1188. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17353` → after: `L17353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17353) · [Before (L17353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17353)

```diff
-         await (0, hk.m)(null !== (Jk = dk.body) && void 0 !== Jk ? Jk : new ReadableStream, (mk => {
+         await (0, VF.m)(null !== (uF = HF.body) && void 0 !== uF ? uF : new ReadableStream, (LF => {
```

#### 1189. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17358-L17359` → after: `L17358-L17359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17358-L17359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17358-L17359) · [Before (L17358-L17359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17358-L17359)

```diff
-           if ("content_block_start" === xk.type && "tool_use" === (null === (Qk = xk.content_block) || void 0 === Qk ? void 0 : Qk.type)) ek.set(null !== (dk = xk.index) && void 0 !== dk ? dk : ek.size, {
-             name: null !== (Xk = xk.content_block.name) && void 0 !== Xk ? Xk : "",
+           if ("content_block_start" === ZF.type && "tool_use" === (null === (EF = ZF.content_block) || void 0 === EF ? void 0 : EF.type)) JF.set(null !== (HF = ZF.index) && void 0 !== HF ? HF : JF.size, {
+             name: null !== (GF = ZF.content_block.name) && void 0 !== GF ? GF : "",
```

#### 1190. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17364-L17365` → after: `L17364-L17365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17364-L17365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17364-L17365) · [Before (L17364-L17365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17364-L17365)

```diff
-             Zk += null !== (Uk = null === (gk = xk.delta) || void 0 === gk ? void 0 : gk.text) && void 0 !== Uk ? Uk : "", jk += null !== (lk = null === (pk = xk.delta) || void 0 === pk ? void 0 : pk.thinking) && void 0 !== lk ? lk : "";
-             const kk = ek.get(null !== (qk = xk.index) && void 0 !== qk ? qk : -1);
+             NF += null !== (eF = null === (bF = ZF.delta) || void 0 === bF ? void 0 : bF.text) && void 0 !== eF ? eF : "", rF += null !== (vF = null === (QF = ZF.delta) || void 0 === QF ? void 0 : QF.thinking) && void 0 !== vF ? vF : "";
+             const FF = JF.get(null !== (MF = ZF.index) && void 0 !== MF ? MF : -1);
```

#### 1191. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17367` → after: `L17367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17367) · [Before (L17367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17367)

```diff
-             if (kk && "input_json_delta" === (null === (Ck = xk.delta) || void 0 === Ck ? void 0 : Ck.type)) kk.args += null !== (Rk = xk.delta.partial_json) && void 0 !== Rk ? Rk : ""
+             if (FF && "input_json_delta" === (null === (wF = ZF.delta) || void 0 === wF ? void 0 : wF.type)) FF.args += null !== (aF = ZF.delta.partial_json) && void 0 !== aF ? aF : ""
```

#### 1192. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17379` → after: `L17379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17379) · [Before (L17379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17379)

```diff
-         return (0, ck.j)(kk, {
+         return (0, UF.i)(FF, {
```

#### 1193. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17382` → after: `L17382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17382) · [Before (L17382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17382)

```diff
-           hGk: Mk,
+           IyF: AF,
```

#### 1194. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17399` → after: `L17399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17399) · [Before (L17399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17399)

```diff
-       this.key = kk, this.baseUrl = xk.w.gemini.baseUrl
+       this.key = FF, this.baseUrl = ZF.s.gemini.baseUrl
```

#### 1195. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17402` → after: `L17402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17402) · [Before (L17402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17402)

```diff
-       return (0, ck.E)(ck.s, kk, (async kk => {
+       return (0, UF.w)(UF.m, FF, (async FF => {
```

#### 1196. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17404` → after: `L17404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17404) · [Before (L17404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17404)

```diff
-         const Gk = await (0, ck.u)("gemini", `${this.baseUrl}/models?pageSize=1000`, {
+         const yF = await (0, UF.q)("gemini", `${this.baseUrl}/models?pageSize=1000`, {
```

#### 1197. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17408` → after: `L17408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17408) · [Before (L17408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17408)

```diff
-           models: (null !== (mk = (await Gk.json()).models) && void 0 !== mk ? mk : []).filter((kk => {
+           models: (null !== (LF = (await yF.json()).models) && void 0 !== LF ? LF : []).filter((FF => {
```

#### 1198. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17423` → after: `L17423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17423) · [Before (L17423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17423)

```diff
-         xk = (0, ck.m)(mk).map((kk => ({
+         ZF = (0, UF.j)(LF).map((FF => ({
```

#### 1199. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17429` → after: `L17429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17429) · [Before (L17429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17429)

```diff
-       return (0, ck.E)(ck.q, Gk.signal, (async mk => {
+       return (0, UF.w)(UF.k, yF.signal, (async LF => {
```

#### 1200. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17431` → after: `L17431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17431) · [Before (L17431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17431)

```diff
-         const dk = await (0, ck.u)("gemini", `${this.baseUrl}/models/${encodeURIComponent(kk)}:streamGenerateContent?alt=sse`, {
+         const HF = await (0, UF.q)("gemini", `${this.baseUrl}/models/${encodeURIComponent(FF)}:streamGenerateContent?alt=sse`, {
```

#### 1201. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17440` → after: `L17440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17440) · [Before (L17440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17440)

```diff
-               maxOutputTokens: ck.w
+               maxOutputTokens: UF.r
```

#### 1202. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17450` → after: `L17450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17450) · [Before (L17450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17450)

```diff
-         return await (0, hk.m)(null !== (Jk = dk.body) && void 0 !== Jk ? Jk : new ReadableStream, (mk => {
+         return await (0, VF.m)(null !== (uF = HF.body) && void 0 !== uF ? uF : new ReadableStream, (LF => {
```

#### 1203. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17454` → after: `L17454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17454) · [Before (L17454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17454)

```diff
-           for (const kk of null !== (Jk = null === Hk || void 0 === Hk || null === (dk = Hk.content) || void 0 === dk ? void 0 : dk.parts) && void 0 !== Jk ? Jk : []) {
+           for (const FF of null !== (uF = null === pF || void 0 === pF || null === (HF = pF.content) || void 0 === HF ? void 0 : HF.parts) && void 0 !== uF ? uF : []) {
```

#### 1204. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17457-L17458` → after: `L17457-L17458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17457-L17458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17457-L17458) · [Before (L17457-L17458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17457-L17458)

```diff
-               name: null !== (Xk = kk.functionCall.name) && void 0 !== Xk ? Xk : "",
-               args: JSON.stringify(null !== (Uk = kk.functionCall.args) && void 0 !== Uk ? Uk : {})
+               name: null !== (GF = FF.functionCall.name) && void 0 !== GF ? GF : "",
+               args: JSON.stringify(null !== (eF = FF.functionCall.args) && void 0 !== eF ? eF : {})
```

#### 1205. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17462` → after: `L17462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17462) · [Before (L17462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17462)

```diff
-               jk += null !== (gk = kk.text) && void 0 !== gk ? gk : ""
+               rF += null !== (bF = FF.text) && void 0 !== bF ? bF : ""
```

#### 1206. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17465` → after: `L17465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17465) · [Before (L17465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17465)

```diff
-               Zk += null !== (lk = kk.text) && void 0 !== lk ? lk : ""
+               NF += null !== (vF = FF.text) && void 0 !== vF ? vF : ""
```

#### 1207. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17473` → after: `L17473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17473) · [Before (L17473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17473)

```diff
-         })), (0, ck.j)(kk, {
+         })), (0, UF.i)(FF, {
```

#### 1208. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17476` → after: `L17476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17476) · [Before (L17476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17476)

```diff
-           hGk: Mk,
+           IyF: AF,
```

#### 1209. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17499` → after: `L17499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17499) · [Before (L17499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17499)

```diff
-         return new Jk("openai", xk.w.openai.baseUrl, mk);
+         return new uF("openai", ZF.s.openai.baseUrl, LF);
```

#### 1210. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17501` → after: `L17501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17501) · [Before (L17501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17501)

```diff
-         return new Jk("custom", null !== Gk && void 0 !== Gk ? Gk : "", mk)
+         return new uF("custom", null !== yF && void 0 !== yF ? yF : "", LF)
```

#### 1211. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17504` → after: `L17504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17504) · [Before (L17504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17504)

```diff
-   var nk = Gk(54884);
+   var CF = yF(54919);
```

#### 1212. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17510` → after: `L17510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17510) · [Before (L17510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17510)

```diff
-     return null !== (mk = kk.name) && void 0 !== mk ? mk : (0, xk.k)(kk.provider, kk.baseUrl, Gk)
+     return null !== (LF = FF.name) && void 0 !== LF ? LF : (0, ZF.h)(FF.provider, FF.baseUrl, yF)
```

#### 1213. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17527` → after: `L17527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17527) · [Before (L17527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17527)

```diff
-       return new URL(null !== (mk = kk.baseUrl) && void 0 !== mk ? mk : "").protocol.startsWith("http")
+       return new URL(null !== (LF = FF.baseUrl) && void 0 !== LF ? LF : "").protocol.startsWith("http")
```

#### 1214. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17537` → after: `L17537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17537) · [Before (L17537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17537)

```diff
-       return console.warn(`AI Helper: no ${kk}`, mk), null
+       return console.warn(`AI Helper: no ${FF}`, LF), null
```

#### 1215. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17549` → after: `L17549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17549) · [Before (L17549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17549)

```diff
-       this.state = null !== Qk && void 0 !== Qk && Qk.remember ? null !== hk && void 0 !== hk && hk.remember ? hk : {
+       this.state = null !== EF && void 0 !== EF && EF.remember ? null !== VF && void 0 !== VF && VF.remember ? VF : {
```

#### 1216. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17552` → after: `L17552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17552) · [Before (L17552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17552)

```diff
-       } : null !== (Gk = null !== Qk && void 0 !== Qk ? Qk : hk) && void 0 !== Gk ? Gk : gk, this.ownsRemembered = this.state.remember && null !== hk
+       } : null !== (yF = null !== EF && void 0 !== EF ? EF : VF) && void 0 !== yF ? yF : bF, this.ownsRemembered = this.state.remember && null !== VF
```

#### 1217. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17569-L17570` → after: `L17569-L17570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17569-L17570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17569-L17570) · [Before (L17569-L17570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17569-L17570)

```diff
-         Hk = "custom" !== kk.provider ? kk.provider : null !== (Qk = null === xk || void 0 === xk ? void 0 : xk.id) && void 0 !== Qk ? Qk : `custom-${Date.now().toString(36)}${Math.random().toString(36).slice(2,6)}`,
-         Jk = void 0 === mk ? (0, nk.b)(kk.models) : null !== (hk = kk.models.find((kk => kk.id === mk))) && void 0 !== hk ? hk : kk.models[0],
+         pF = "custom" !== FF.provider ? FF.provider : null !== (EF = null === ZF || void 0 === ZF ? void 0 : ZF.id) && void 0 !== EF ? EF : `custom-${Date.now().toString(36)}${Math.random().toString(36).slice(2,6)}`,
+         uF = void 0 === LF ? (0, CF.c)(FF.models) : null !== (VF = FF.models.find((FF => FF.id === LF))) && void 0 !== VF ? VF : FF.models[0],
```

#### 1218. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17585` → after: `L17585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17585) · [Before (L17585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17585)

```diff
-         ek = Mk ? this.state.keys.filter((kk => kk.id !== Hk)).map((kk => kk.id === Gk ? Zk : kk)) : jk ? [...this.state.keys, Zk] : this.state.keys.map((kk => kk.id === Hk ? Zk : kk)),
+         JF = AF ? this.state.keys.filter((FF => FF.id !== pF)).map((FF => FF.id === yF ? NF : FF)) : rF ? [...this.state.keys, NF] : this.state.keys.map((FF => FF.id === pF ? NF : FF)),
```

#### 1219. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17604` → after: `L17604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17604) · [Before (L17604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17604)

```diff
-           return "" === Gk ? hk : {
+           return "" === yF ? VF : {
```

#### 1220. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17640` → after: `L17640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17640) · [Before (L17640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17640)

```diff
-         Hk = (0, nk.b)(hk);
+         pF = (0, CF.c)(VF);
```

#### 1221. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17698` → after: `L17698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17698) · [Before (L17698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17698)

```diff
-         Qk = (null !== (mk = null === Gk || void 0 === Gk ? void 0 : Gk.keys) && void 0 !== mk ? mk : []).filter((kk => this.state.keys.every((mk => !lk(mk, kk)))));
+         EF = (null !== (LF = null === yF || void 0 === yF ? void 0 : yF.keys) && void 0 !== LF ? LF : []).filter((FF => this.state.keys.every((LF => !vF(LF, FF)))));
```

#### 1222. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17742` → after: `L17742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17742) · [Before (L17742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17742)

```diff
-         return Array.isArray(mk.keys) && mk.keys.every(pk) ? mk : (console.warn("AI Helper: saved keys are in a form this version doesn't read"), null)
+         return Array.isArray(LF.keys) && LF.keys.every(QF) ? LF : (console.warn("AI Helper: saved keys are in a form this version doesn't read"), null)
```

#### 1223. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17784` → after: `L17784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17784) · [Before (L17784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17784)

```diff
-     const Jk = null !== (Gk = null === Hk || void 0 === Hk ? void 0 : Hk.trim()) && void 0 !== Gk ? Gk : "";
+     const uF = null !== (yF = null === pF || void 0 === pF ? void 0 : pF.trim()) && void 0 !== yF ? yF : "";
```

#### 1224. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17793` → after: `L17793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17793) · [Before (L17793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17793)

```diff
-       ...(0, nk.c)(Qk, Jk, dk),
+       ...(0, CF.d)(EF, uF, HF),
```

#### 1225. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17795` → after: `L17795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17795) · [Before (L17795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17795)

```diff
-     }] : (0, nk.g)(Qk, dk)
+     }] : (0, CF.h)(EF, HF)
```

#### 1226. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17815` → after: `L17815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17815) · [Before (L17815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17815)

```diff
-             return 0 !== (null !== (Gk = null === (Qk = mk.tools) || void 0 === Qk ? void 0 : Qk.length) && void 0 !== Gk ? Gk : 0) && kk instanceof ck.d && "failed" === kk.problem && (400 === kk.status || 404 === kk.status && /\btool/i.test(null !== (hk = kk.detail) && void 0 != … [truncated]
+             return 0 !== (null !== (yF = null === (EF = LF.tools) || void 0 === EF ? void 0 : EF.length) && void 0 !== yF ? yF : 0) && FF instanceof UF.d && "failed" === FF.problem && (400 === FF.status || 404 === FF.status && /\btool/i.test(null !== (VF = FF.detail) && void 0 != … [truncated]
```

#### 1227. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17830` → after: `L17830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17830) · [Before (L17830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17830)

```diff
-       return await (dk = Math.min(null !== (Hk = null !== (Jk = nk.retryAfterMs) && void 0 !== Jk ? Jk : Gk.retryWaitMs) && void 0 !== Hk ? Hk : 3e3, Lk), Zk = Gk.signal, new Promise(((kk, mk) => {
+       return await (HF = Math.min(null !== (pF = null !== (uF = CF.retryAfterMs) && void 0 !== uF ? uF : yF.retryWaitMs) && void 0 !== pF ? pF : 3e3, qF), NF = yF.signal, new Promise(((FF, LF) => {
```

#### 1228. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17842` → after: `L17842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17842) · [Before (L17842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17842)

```diff
- }, 9596: (kk, mk, Gk) => {
+ }, 9529: (FF, LF, yF) => {
```

#### 1229. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17844` → after: `L17844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17844) · [Before (L17844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17844)

```diff
-     e: () => jk,
+     b: () => rF,
```

#### 1230. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17846` → after: `L17846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17846) · [Before (L17846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17846)

```diff
-     h: () => Hk
+     i: () => pF
```

#### 1231. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17848-L17851` → after: `L17848-L17851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17848-L17851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17848-L17851) · [Before (L17848-L17851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17848-L17851)

```diff
-   Gk(9588);
-   var Qk = Gk(68),
-     hk = Gk(7747),
-     ck = Gk(1322);
+   yF(9521);
+   var EF = yF(70),
+     VF = yF(7717),
+     UF = yF(1343);
```

#### 1232. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17855` → after: `L17855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17855) · [Before (L17855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17855)

```diff
-     return kk === mk ? kk : `${kk} (${mk})`
+     return FF === LF ? FF : `${FF} (${LF})`
```

#### 1233. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17865` → after: `L17865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17865) · [Before (L17865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17865)

```diff
-         children: null !== Jk && void 0 !== Jk ? Jk : dk
+         children: null !== uF && void 0 !== uF ? uF : HF
```

#### 1234. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17945` → after: `L17945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17945) · [Before (L17945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17945)

```diff
-       children: (0, hk.C)(mk).map(((kk, mk) => {
+       children: (0, VF.y)(LF).map(((FF, LF) => {
```

#### 1235. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17954` → after: `L17954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17954) · [Before (L17954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17954)

```diff
- }, 7813: (kk, mk, Gk) => {
+ }, 7783: (FF, LF, yF) => {
```

#### 1236. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17959-L17960` → after: `L17960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17960) · [Before (L17959-L17960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17959-L17960)

```diff
-     m: () => xk,
-     q: () => ck
+     m: () => UF
```

#### 1237. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17962` → after: `L17962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17962) · [Before (L17962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17962)

```diff
-   var Qk = Gk(2044);
+   var EF = yF(2094);
```

#### 1238. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17971` → after: `L17971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17971) · [Before (L17971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17971)

```diff
-     xk = `${Qk.l} lists every page of the Bloxd Code API docs.`;
+     ZF = `${EF.g} lists every page of the Bloxd Code API docs.`;
```

#### 1239. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17974` → after: `L17974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17974) · [Before (L17974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17974)

```diff
-     return `${kk.url}${encodeURIComponent(mk.toWellFormed())}`
+     return `${FF.url}${encodeURIComponent(LF.toWellFormed())}`
```

#### 1240. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17987` → after: `L17987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17987) · [Before (L17987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17987)

```diff
- }, 54854: (kk, mk, Gk) => {
+ }, 54891: (FF, LF, yF) => {
```

#### 1241. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17991-L17993` → after: `L17992-L17993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17992-L17993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L17992-L17993) · [Before (L17991-L17993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L17991-L17993)

```diff
-     j: () => hk,
-     m: () => Qk,
-     n: () => dk
+     h: () => EF,
+     i: () => HF
```

#### 1242. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L18004` → after: `L18004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR18004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L18004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L18004) · [Before (L18004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L18004)

```diff
-     return kk.messages.length > xk || kk.messages.some((kk => kk.content.length > Hk)) || (null !== (mk = null === (Gk = kk.toolsJson) || void 0 === Gk ? void 0 : Gk.length) && void 0 !== mk ? mk : 0) > Jk || (null !== (Qk = null === (hk = kk.request) || void 0 === hk ? void 0 :  … [truncated]
+     return FF.messages.length > ZF || FF.messages.some((FF => FF.content.length > pF)) || (null !== (LF = null === (yF = FF.toolsJson) || void 0 === yF ? void 0 : yF.length) && void 0 !== LF ? LF : 0) > uF || (null !== (EF = null === (VF = FF.request) || void 0 === VF ? void 0 :  … [truncated]
```

#### 1243. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L18007` → after: `L18007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR18007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L18007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L18007) · [Before (L18007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/124.js#L18007)

```diff
- }, 54916: () => {}, 9588: () => {}
+ }, 54943: () => {}, 9521: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/125.js` (n07lhx.7a0e17e6 → txy4so.c1788b14)

- **File**: `bundles/bloxd.io/chunks/js/125.js` (73 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c)

#### 1. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L4)

```diff
-   10131: (kk, mk, Gk) => {
+   10093: (FF, LF, yF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L6-L7)

```diff
-       b: () => Xk,
-       d: () => Uk,
+       c: () => GF,
```

#### 3. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L10` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L9-L10) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L10)

```diff
-       i: () => gk
+       j: () => JF,
+       n: () => bF
```

#### 4. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L12) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L12)

```diff
-     var Qk = Gk(1291),
+     var EF = yF(1302),
```

#### 5. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L14-L22` → after: `L14-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L14-L22) · [Before (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L14-L22)

```diff
-       ck = Gk(1424),
-       xk = Gk(2629),
-       Hk = Gk(1807),
-       Jk = Gk(4191),
-       dk = Gk(2548),
-       Zk = Gk(10139),
-       jk = Gk(10147),
-       Mk = Gk(10156),
-       nk = Gk(1322);
+       UF = yF(1469),
+       ZF = yF(2687),
+       pF = yF(1824),
+       uF = yF(4166),
+       HF = yF(2597),
+       NF = yF(10098),
+       rF = yF(10107),
+       AF = yF(10116),
+       CF = yF(1343);
```

#### 6. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L27` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L27) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L27)

```diff
-         Ej: Gk,
+         br: yF,
```

#### 7. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L34-L36` → after: `L34-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L34-L36) · [Before (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L34-L36)

```diff
-           "--teamColour": null === Qk.colour ? void 0 : (0, Mk.c)(Qk.colour)
-         },
-         children: [void 0 !== hk && (0, nk.jsx)(dk.d, {
+           "--teamColour": null === EF.colour ? void 0 : (0, AF.d)(EF.colour)
+         },
+         children: [void 0 !== VF && (0, CF.jsx)(HF.b, {
```

#### 8. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L48` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L48) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L48)

```diff
-       } = (0, ck.F)();
+       } = (0, UF.H)();
```

#### 9. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L61` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L61) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L61)

```diff
-       } = (0, ck.F)();
+       } = (0, UF.H)();
```

#### 10. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L74` → after: `L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L74) · [Before (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L74)

```diff
-       } = (0, ck.F)();
+       } = (0, UF.H)();
```

#### 11. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L88` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L88) · [Before (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L88)

```diff
-         if (mk.Ej.teams || kk.rows.length <= lk) return [{
+         if (LF.br.teams || FF.rows.length <= vF) return [{
```

#### 12. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L94` → after: `L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L94) · [Before (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L94)

```diff
-           key: `${kk.team}-1`,
+           key: `${FF.team}-1`,
```

#### 13. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L100` → after: `L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L100) · [Before (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L100)

```diff
-           key: `${kk.team}-2`,
+           key: `${FF.team}-2`,
```

#### 14. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L128` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L128) · [Before (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L128)

```diff
-       } = (0, ck.F)(), lk = (0, xk.g)("players", Zk.e), pk = dk ? lk : Zk.e, {
+       } = (0, UF.H)(), vF = (0, ZF.d)("players", NF.b), QF = HF ? vF : NF.b, {
```

#### 15. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L130` → after: `L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L130) · [Before (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L130)

```diff
-       } = Gk.Ej, Ck = !Gk.Ej.teams;
+       } = yF.br, wF = !yF.br.teams;
```

#### 16. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L136` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L136) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L136)

```diff
-           "--teamColour": null !== (mk = Qk.colour) && void 0 !== mk ? mk : void 0
+           "--teamColour": null !== (LF = EF.colour) && void 0 !== LF ? LF : void 0
```

#### 17. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L145` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L145) · [Before (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L145)

```diff
-                   Ej: Gk.Ej,
+                   br: yF.br,
```

#### 18. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L147` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L147) · [Before (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L147)

```diff
-                 }), Qk.won && (0, nk.jsx)(Hk.c, {
+                 }), EF.won && (0, CF.jsx)(pF.b, {
```

#### 19. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L152` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L152) · [Before (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L152)

```diff
-               children: (0, nk.jsx)(jk.e, {
+               children: (0, CF.jsx)(rF.b, {
```

#### 20. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L159` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L159) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L159)

```diff
-             const mk = (0, Zk.t)(kk, pk.byId);
+             const LF = (0, NF.r)(FF, QF.byId);
```

#### 21. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L172` → after: `L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L172) · [Before (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L172)

```diff
-                     children: (0, Zk.q)(kk)
+                     children: (0, NF.o)(FF)
```

#### 22. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L175` → after: `L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L175) · [Before (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L175)

```diff
-                     children: mk && (0, nk.jsx)(Jk.c, {
+                     children: LF && (0, CF.jsx)(uF.b, {
```

#### 23. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L192` → after: `L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L192) · [Before (L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L192)

```diff
-                   children: null !== (Gk = kk.stats[mk.key]) && void 0 !== Gk ? Gk : 0
+                   children: null !== (yF = FF.stats[LF.key]) && void 0 !== yF ? yF : 0
```

#### 24. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L201` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L201) · [Before (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L201)

```diff
-   10147: (kk, mk, Gk) => {
+   10107: (FF, LF, yF) => {
```

#### 25. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L203` → after: `L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L203) · [Before (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L203)

```diff
-       e: () => Jk
+       b: () => uF
```

#### 26. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L205-L208` → after: `L205-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L205-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L205-L208) · [Before (L205-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L205-L208)

```diff
-     var Qk = Gk(1807),
-       hk = Gk(2748),
-       ck = Gk(2548),
-       xk = Gk(1322);
+     var EF = yF(1824),
+       VF = yF(2783),
+       UF = yF(2597),
+       ZF = yF(1343);
```

#### 27. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L217` → after: `L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L217) · [Before (L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L217)

```diff
-         children: (0, xk.jsx)(hk.b, {
+         children: (0, ZF.jsx)(VF.d, {
```

#### 28. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L221` → after: `L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L221) · [Before (L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L221)

```diff
-       }) : (0, xk.jsx)(Qk.c, {
+       }) : (0, ZF.jsx)(EF.b, {
```

#### 29. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L237` → after: `L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L237) · [Before (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L237)

```diff
-           children: (0, xk.jsx)(ck.d, {
+           children: (0, ZF.jsx)(UF.b, {
```

#### 30. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L244` → after: `L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L244) · [Before (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L244)

```diff
-   10123: (kk, mk, Gk) => {
+   10088: (FF, LF, yF) => {
```

#### 31. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L246-L247` → after: `L246-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L246-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L246-L247) · [Before (L246-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L246-L247)

```diff
-       d: () => Uk,
-       e: () => gk
+       c: () => eF,
+       f: () => bF
```

#### 32. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L249-L251` → after: `L249-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L249-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L249-L251) · [Before (L249-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L249-L251)

```diff
-     var Qk = Gk(10131),
-       hk = Gk(68),
-       ck = Gk(1291),
+     var EF = yF(10093),
+       VF = yF(70),
+       UF = yF(1302),
```

#### 33. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L253-L260` → after: `L253-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L253-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L253-L260) · [Before (L253-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L253-L260)

```diff
-       Hk = Gk(2629),
-       Jk = Gk(1807),
-       dk = Gk(4191),
-       Zk = Gk(2548),
-       jk = Gk(10139),
-       Mk = Gk(10147),
-       nk = Gk(7014),
-       ek = Gk(1322);
+       pF = yF(2687),
+       uF = yF(1824),
+       HF = yF(4166),
+       NF = yF(2597),
+       rF = yF(10098),
+       AF = yF(10107),
+       CF = yF(7046),
+       JF = yF(1343);
```

#### 34. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L267-L268` → after: `L267-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L267-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L267-L268) · [Before (L267-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L267-L268)

```diff
-       const ck = (0, Hk.g)("players", jk.e),
-         Xk = Gk ? ck : jk.e,
+       const UF = (0, pF.d)("players", rF.b),
+         GF = yF ? UF : rF.b,
```

#### 35. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L289` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L289) · [Before (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L289)

```diff
-                 const Gk = (0, jk.t)(kk, Xk.byId);
+                 const yF = (0, rF.r)(FF, GF.byId);
```

#### 36. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L296` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L296) · [Before (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L296)

```diff
-                     "--teamColour": null !== (mk = kk.colour) && void 0 !== mk ? mk : void 0
+                     "--teamColour": null !== (LF = FF.colour) && void 0 !== LF ? LF : void 0
```

#### 37. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L300` → after: `L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L300) · [Before (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L300)

```diff
-                     children: Gk && (0, ek.jsx)(dk.c, {
+                     children: yF && (0, JF.jsx)(HF.b, {
```

#### 38. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L306` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L306) · [Before (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L306)

```diff
-                   }), (0, ek.jsx)(Qk.i, {
+                   }), (0, JF.jsx)(EF.n, {
```

#### 39. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L308` → after: `L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L308) · [Before (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L308)

```diff
-                   }), (0, ek.jsx)(Qk.b, {
+                   }), (0, JF.jsx)(EF.c, {
```

#### 40. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L310` → after: `L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L310) · [Before (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L310)

```diff
-                   }), (0, ek.jsx)(Qk.d, {
+                   }), (0, JF.jsx)(EF.f, {
```

#### 41. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L332` → after: `L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L332) · [Before (L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L332)

```diff
-                       children: [(0, ek.jsx)(Jk.c, {
+                       children: [(0, JF.jsx)(uF.b, {
```

#### 42. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L337` → after: `L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L337) · [Before (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L337)

```diff
-                       }), (0, ek.jsx)(Zk.d, {
+                       }), (0, JF.jsx)(NF.b, {
```

#### 43. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L345` → after: `L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L345) · [Before (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L345)

```diff
-                     children: (0, ek.jsx)(Mk.e, {
+                     children: (0, JF.jsx)(AF.b, {
```

#### 44. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L355` → after: `L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L355) · [Before (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L355)

```diff
-                       children: (null !== (Gk = mk.stats[kk.key]) && void 0 !== Gk ? Gk : 0).toLocaleString()
+                       children: (null !== (yF = LF.stats[FF.key]) && void 0 !== yF ? yF : 0).toLocaleString()
```

#### 45. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L375` → after: `L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L375) · [Before (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L375)

```diff
-         Ej: mk,
+         br: LF,
```

#### 46. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L385` → after: `L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L385) · [Before (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L385)

```diff
-         }), !hk && mk.columns.length > 0 && (0, ek.jsx)(Qk.f, {
+         }), !VF && LF.columns.length > 0 && (0, JF.jsx)(EF.g, {
```

#### 47. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L392` → after: `L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L392) · [Before (L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L392)

```diff
-   10139: (kk, mk, Gk) => {
+   10098: (FF, LF, yF) => {
```

#### 48. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L394-L400` → after: `L394-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L394-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L394-L400) · [Before (L394-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L394-L400)

```diff
-       A: () => xk,
-       e: () => jk,
-       i: () => Uk,
-       k: () => Mk,
-       n: () => Hk,
-       p: () => dk,
-       q: () => Zk,
+       b: () => rF,
+       c: () => eF,
+       f: () => AF,
+       j: () => pF,
+       l: () => HF,
+       o: () => NF,
+       r: () => CF,
```

#### 49. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L405-L406` → after: `L405-L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L405-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L405-L406) · [Before (L405-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L405-L406)

```diff
-     var Qk = Gk(450),
-       hk = Gk(7179);
+     var EF = yF(439),
+       VF = yF(7174);
```

#### 50. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L428` → after: `L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L428) · [Before (L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L428)

```diff
-             colour: kk.teams && null !== Gk.team && null !== (Jk = (0, Qk.fb)(Gk.team)) && void 0 !== Jk ? Jk : null
+             colour: FF.teams && null !== yF.team && null !== (uF = (0, EF.gb)(yF.team)) && void 0 !== uF ? uF : null
```

#### 51. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L431` → after: `L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L431) · [Before (L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L431)

```diff
-         dk = null !== (Gk = Hk.find((kk => kk.isLocal))) && void 0 !== Gk ? Gk : null,
+         HF = null !== (yF = pF.find((FF => FF.isLocal))) && void 0 !== yF ? yF : null,
```

#### 52. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L436` → after: `L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L436) · [Before (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L436)

```diff
-             const kk = null !== (Gk = Qk.team) && void 0 !== Gk ? Gk : "";
+             const FF = null !== (yF = EF.team) && void 0 !== yF ? yF : "";
```

#### 53. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L453` → after: `L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L453) · [Before (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L453)

```diff
-         Ej: kk,
+         br: FF,
```

#### 54. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L483` → after: `L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L483) · [Before (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L483)

```diff
-       return !0 === kk.left ? kk.index + 1 : null !== (mk = kk.place) && void 0 !== mk ? mk : kk.index + 1
+       return !0 === FF.left ? FF.index + 1 : null !== (LF = FF.place) && void 0 !== LF ? LF : FF.index + 1
```

#### 55. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L494` → after: `L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L494) · [Before (L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L494)

```diff
-       return ck ? Object.entries((0, hk.p)(ck)) : null !== (Qk = kk.cosmetics) && void 0 !== Qk ? Qk : []
+       return UF ? Object.entries((0, VF.j)(UF)) : null !== (EF = FF.cosmetics) && void 0 !== EF ? EF : []
```

#### 56. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L508` → after: `L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L508) · [Before (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L508)

```diff
-           return 0 !== (null !== (Gk = mk.stats[kk.key]) && void 0 !== Gk ? Gk : 0)
+           return 0 !== (null !== (yF = LF.stats[FF.key]) && void 0 !== yF ? yF : 0)
```

#### 57. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L524` → after: `L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L524) · [Before (L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L524)

```diff
-   10156: (kk, mk, Gk) => {
+   10116: (FF, LF, yF) => {
```

#### 58. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L526` → after: `L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L526) · [Before (L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L526)

```diff
-       c: () => xk
+       d: () => ZF
```

#### 59. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L528` → after: `L528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L528) · [Before (L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L528)

```diff
-     var Qk = Gk(7822);
+     var EF = yF(7791);
```

#### 60. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L530-L533` → after: `L530-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L530-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L530-L533) · [Before (L530-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L530-L533)

```diff
-       ck = Jk((0, Qk.d)("#35436e"));
- 
-     function xk(kk) {
-       const mk = (0, Qk.d)(kk);
+       UF = uF((0, EF.c)("#35436e"));
+ 
+     function ZF(FF) {
+       const LF = (0, EF.c)(FF);
```

#### 61. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L536-L537` → after: `L536-L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L536-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L536-L537) · [Before (L536-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L536-L537)

```diff
-         const kk = (0, Qk.d)((0, Qk.h)(mk.map((kk => kk + (255 - kk) * Gk / 100))));
-         if (Hk(kk)) return (0, Qk.h)(kk)
+         const FF = (0, EF.c)((0, EF.g)(LF.map((FF => FF + (255 - FF) * yF / 100))));
+         if (pF(FF)) return (0, EF.g)(FF)
```

#### 62. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L555` → after: `L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L555) · [Before (L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L555)

```diff
-   10185: (kk, mk, Gk) => {
+   10144: (FF, LF, yF) => {
```

#### 63. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L557-L558` → after: `L557-L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L557-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L557-L558) · [Before (L557-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L557-L558)

```diff
-       e: () => xk,
-       i: () => ck
+       b: () => ZF,
+       e: () => UF
```

#### 64. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L560` → after: `L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L560) · [Before (L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L560)

```diff
-     var Qk = Gk(10170);
+     var EF = yF(10131);
```

#### 65. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L563` → after: `L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L563) · [Before (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L563)

```diff
-         throw new Error(Qk.c.viewerLoadFailed.text)
+         throw new Error(EF.b.viewerLoadFailed.text)
```

#### 66. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L579` → after: `L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L579) · [Before (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L579)

```diff
-   10170: (kk, mk, Gk) => {
+   10131: (FF, LF, yF) => {
```

#### 67. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L581` → after: `L581-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L581-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L581-L582) · [Before (L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L581)

```diff
-       c: () => xk,
+       b: () => ZF,
+       e: () => HF,
```

#### 68. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L583-L584` → after: `L584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L584) · [Before (L583-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L583-L584)

```diff
-       k: () => Zk,
-       n: () => Jk
+       j: () => uF
```

#### 69. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L586` → after: `L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L586) · [Before (L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L586)

```diff
-     var Qk = Gk(27);
+     var EF = yF(22);
```

#### 70. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L705` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L705) · [Before (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L705)

```diff
-       Qk.l.Ij("hideBottomMessage", kk.text)
+       EF.j.Hr("hideBottomMessage", FF.text)
```

#### 71. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L710-L711` → after: `L710-L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L710-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L710-L711) · [Before (L710-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L710-L711)

```diff
-       const Gk = null !== (mk = kk.timeoutMs) && void 0 !== mk ? mk : "Error" === kk.type ? hk : ck;
-       Qk.l.Ij("showBottomMessage", {
+       const yF = null !== (LF = FF.timeoutMs) && void 0 !== LF ? LF : "Error" === FF.type ? VF : UF;
+       EF.j.Hr("showBottomMessage", {
```

#### 72. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L718-L720` → after: `L718-L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L718-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L718-L720) · [Before (L718-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L718-L720)

```diff
-   7822: (kk, mk, Gk) => {
-     function Qk(kk) {
-       return `#${[0,1,2].map((mk=>Math.round(Math.min(255,Math.max(0,kk[mk]))).toString(16).padStart(2,"0"))).join("")}`
+   7791: (FF, LF, yF) => {
+     function EF(FF) {
+       return `#${[0,1,2].map((LF=>Math.round(Math.min(255,Math.max(0,FF[LF]))).toString(16).padStart(2,"0"))).join("")}`
```

#### 73. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L727-L728` → after: `L727-L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L727-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/125.js#L727-L728) · [Before (L727-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/125.js#L727-L728)

```diff
-       d: () => hk,
-       h: () => Qk
+       c: () => VF,
+       g: () => EF
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/126.js` (n07lhx.7a0e17e6 → txy4so.c1788b14)

- **File**: `bundles/bloxd.io/chunks/js/126.js` (75 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b)

#### 1. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L4)

```diff
-   10139: (kk, mk, Gk) => {
+   10098: (FF, LF, yF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L6-L12` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L6-L12) · [Before (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L6-L12)

```diff
-       A: () => xk,
-       e: () => jk,
-       i: () => Uk,
-       k: () => Mk,
-       n: () => Hk,
-       p: () => dk,
-       q: () => Zk,
+       b: () => rF,
+       c: () => eF,
+       f: () => AF,
+       j: () => pF,
+       l: () => HF,
+       o: () => NF,
+       r: () => CF,
```

#### 3. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L17-L18` → after: `L17-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L17-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L17-L18) · [Before (L17-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L17-L18)

```diff
-     var Qk = Gk(450),
-       hk = Gk(7179);
+     var EF = yF(439),
+       VF = yF(7174);
```

#### 4. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L40` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L40) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L40)

```diff
-             colour: kk.teams && null !== Gk.team && null !== (Jk = (0, Qk.fb)(Gk.team)) && void 0 !== Jk ? Jk : null
+             colour: FF.teams && null !== yF.team && null !== (uF = (0, EF.gb)(yF.team)) && void 0 !== uF ? uF : null
```

#### 5. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L43)

```diff
-         dk = null !== (Gk = Hk.find((kk => kk.isLocal))) && void 0 !== Gk ? Gk : null,
+         HF = null !== (yF = pF.find((FF => FF.isLocal))) && void 0 !== yF ? yF : null,
```

#### 6. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L48` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L48) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L48)

```diff
-             const kk = null !== (Gk = Qk.team) && void 0 !== Gk ? Gk : "";
+             const FF = null !== (yF = EF.team) && void 0 !== yF ? yF : "";
```

#### 7. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L65` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L65) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L65)

```diff
-         Ej: kk,
+         br: FF,
```

#### 8. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L95` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L95) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L95)

```diff
-       return !0 === kk.left ? kk.index + 1 : null !== (mk = kk.place) && void 0 !== mk ? mk : kk.index + 1
+       return !0 === FF.left ? FF.index + 1 : null !== (LF = FF.place) && void 0 !== LF ? LF : FF.index + 1
```

#### 9. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L106` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L106) · [Before (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L106)

```diff
-       return ck ? Object.entries((0, hk.p)(ck)) : null !== (Qk = kk.cosmetics) && void 0 !== Qk ? Qk : []
+       return UF ? Object.entries((0, VF.j)(UF)) : null !== (EF = FF.cosmetics) && void 0 !== EF ? EF : []
```

#### 10. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L120` → after: `L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L120) · [Before (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L120)

```diff
-           return 0 !== (null !== (Gk = mk.stats[kk.key]) && void 0 !== Gk ? Gk : 0)
+           return 0 !== (null !== (yF = LF.stats[FF.key]) && void 0 !== yF ? yF : 0)
```

#### 11. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L136` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L136) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L136)

```diff
-   10156: (kk, mk, Gk) => {
+   10116: (FF, LF, yF) => {
```

#### 12. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L138` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L138) · [Before (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L138)

```diff
-       c: () => xk
+       d: () => ZF
```

#### 13. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L140` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L140) · [Before (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L140)

```diff
-     var Qk = Gk(7822);
+     var EF = yF(7791);
```

#### 14. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L142-L145` → after: `L142-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L142-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L142-L145) · [Before (L142-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L142-L145)

```diff
-       ck = Jk((0, Qk.d)("#35436e"));
- 
-     function xk(kk) {
-       const mk = (0, Qk.d)(kk);
+       UF = uF((0, EF.c)("#35436e"));
+ 
+     function ZF(FF) {
+       const LF = (0, EF.c)(FF);
```

#### 15. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L148-L149` → after: `L148-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L148-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L148-L149) · [Before (L148-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L148-L149)

```diff
-         const kk = (0, Qk.d)((0, Qk.h)(mk.map((kk => kk + (255 - kk) * Gk / 100))));
-         if (Hk(kk)) return (0, Qk.h)(kk)
+         const FF = (0, EF.c)((0, EF.g)(LF.map((FF => FF + (255 - FF) * yF / 100))));
+         if (pF(FF)) return (0, EF.g)(FF)
```

#### 16. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L167` → after: `L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L167) · [Before (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L167)

```diff
-   10241: (kk, mk, Gk) => {
+   10192: (FF, LF, yF) => {
```

#### 17. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L169-L170` → after: `L169-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L169-L170) · [Before (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L169-L170)

```diff
-       g: () => Jk,
-       e: () => dk
+       e: () => uF,
+       c: () => HF
```

#### 18. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L172-L176` → after: `L172-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L172-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L172-L176) · [Before (L172-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L172-L176)

```diff
-     var Qk = Gk(7534),
-       hk = Gk(1424),
-       ck = Gk(1913),
-       xk = Gk(6983),
-       Hk = Gk(1322);
+     var EF = yF(7540),
+       VF = yF(1469),
+       UF = yF(1936),
+       ZF = yF(7023),
+       pF = yF(1343);
```

#### 19. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L187-L188` → after: `L187-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L187-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L187-L188) · [Before (L187-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L187-L188)

```diff
-       } = (0, hk.F)();
-       return (0, xk.c)(Jk), (0, Hk.jsxs)("div", {
+       } = (0, VF.H)();
+       return (0, ZF.b)(uF), (0, pF.jsxs)("div", {
```

#### 20. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L195` → after: `L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L195) · [Before (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L195)

```diff
-               backgroundImage: `url(${Qk})`
+               backgroundImage: `url(${EF})`
```

#### 21. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L200` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L200) · [Before (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L200)

```diff
-           children: (0, Hk.jsx)(ck.b, {
+           children: (0, pF.jsx)(UF.c, {
```

#### 22. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L227` → after: `L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L227) · [Before (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L227)

```diff
-   10256: (kk, mk, Gk) => {
+   10205: (FF, LF, yF) => {
```

#### 23. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L229-L231` → after: `L229-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L229-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L229-L231) · [Before (L229-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L229-L231)

```diff
-       b: () => nk,
-       e: () => Xk,
-       h: () => ek
+       d: () => CF,
+       h: () => GF,
+       l: () => JF
```

#### 24. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L233-L243` → after: `L233-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L233-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L233-L243) · [Before (L233-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L233-L243)

```diff
-     Gk(10118);
-     var Qk = Gk(68),
-       hk = Gk(10236),
-       ck = Gk(1424),
-       xk = Gk(1757),
-       Hk = Gk(1935),
-       Jk = Gk(1913),
-       dk = Gk(1807),
-       Zk = Gk(10216),
-       jk = Gk(10211),
-       Mk = Gk(1322);
+     yF(10084);
+     var EF = yF(70),
+       VF = yF(10183),
+       UF = yF(1469),
+       ZF = yF(1789),
+       pF = yF(1965),
+       uF = yF(1936),
+       HF = yF(1824),
+       NF = yF(10172),
+       rF = yF(10166),
+       AF = yF(1343);
```

#### 25. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L254` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L254) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L254)

```diff
-       } = (0, ck.F)(), [Zk, jk] = (0, Qk.useState)(!1), nk = ek(mk);
+       } = (0, UF.H)(), [NF, rF] = (0, EF.useState)(!1), CF = JF(LF);
```

#### 26. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L256` → after: `L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L256) · [Before (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L256)

```diff
-       const Uk = nk.length > hk.g && !Zk;
+       const eF = CF.length > VF.f && !NF;
```

#### 27. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L263` → after: `L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L263) · [Before (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L263)

```diff
-           clips: Uk ? nk.slice(0, hk.g) : nk,
+           clips: eF ? CF.slice(0, VF.f) : CF,
```

#### 28. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L283` → after: `L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L283) · [Before (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L283)

```diff
-       } = (0, Zk.l)();
+       } = (0, NF.i)();
```

#### 29. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L296` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L296) · [Before (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L296)

```diff
-       } = (0, ck.F)(), [Xk, Uk] = (0, Qk.useState)(new Set), [gk] = (0, Qk.useState)(Date.now), lk = (0, ck.o)(ek.code, "homePage:profileTimeAgo");
+       } = (0, UF.H)(), [GF, eF] = (0, EF.useState)(new Set), [bF] = (0, EF.useState)(Date.now), vF = (0, UF.q)(JF.code, "homePage:profileTimeAgo");
```

#### 30. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L300` → after: `L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L300) · [Before (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L300)

```diff
-           const mk = (0, jk.w)(kk.game);
+           const LF = (0, rF.t)(FF.game);
```

#### 31. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L313` → after: `L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L313) · [Before (L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L313)

```diff
-               children: [(0, Mk.jsx)(dk.c, {
+               children: [(0, AF.jsx)(HF.b, {
```

#### 32. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L324` → after: `L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L324) · [Before (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L324)

```diff
-                     time: (0, jk.D)(lk, kk.at, gk)
+                     time: (0, rF.E)(vF, FF.at, bF)
```

#### 33. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L331` → after: `L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L331) · [Before (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L331)

```diff
-             }), null !== Gk && (0, Mk.jsx)(Jk.S, {
+             }), null !== yF && (0, AF.jsx)(uF.I, {
```

#### 34. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L353` → after: `L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L353) · [Before (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L353)

```diff
-                   })), Qk ? (0, Zk.g)(mk.key) : xk.NotificationProvider.showAlertPopup({
+                   })), EF ? (0, NF.d)(LF.key) : ZF.NotificationProvider.showAlertPopup({
```

#### 35. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L363` → after: `L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L363) · [Before (L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L363)

```diff
-               children: (0, Mk.jsx)(dk.c, {
+               children: (0, AF.jsx)(HF.b, {
```

#### 36. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L372` → after: `L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L372) · [Before (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L372)

```diff
-   10250: (kk, mk, Gk) => {
+   10201: (FF, LF, yF) => {
```

#### 37. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L376-L394` → after: `L376-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L376-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L376-L394) · [Before (L376-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L376-L394)

```diff
-     Gk(10118);
-     var Qk = Gk(68),
-       hk = Gk(1991),
-       ck = Gk(10216),
-       xk = Gk(2579),
-       Hk = Gk(1298),
-       Jk = Gk(1424),
-       dk = Gk(1807),
-       Zk = Gk(1922),
-       jk = Gk(1976),
-       Mk = Gk(1913),
-       nk = Gk(1355),
-       ek = Gk(4941),
-       Xk = Gk(10241),
-       Uk = Gk(7555),
-       gk = Gk(10247),
- ... (3 more removed lines; see GitHub link above)
+     yF(10084);
+     var EF = yF(70),
+       VF = yF(2014),
+       UF = yF(10172),
+       ZF = yF(2639),
+       pF = yF(1309),
+       uF = yF(1469),
+       HF = yF(1824),
+       NF = yF(1945),
+       rF = yF(2001),
+       AF = yF(1936),
+       CF = yF(1374),
+       JF = yF(4903),
+       GF = yF(10192),
+       eF = yF(7556),
+       bF = yF(10194),
+ ... (3 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L400` → after: `L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L400) · [Before (L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L400)

```diff
-       } = (0, Jk.F)(), Gk = (0, jk.useNavigatePreserveSearch)(), Ck = (0, hk.n)(), {
+       } = (0, uF.H)(), yF = (0, rF.useNavigatePreserveSearch)(), wF = (0, VF.l)(), {
```

#### 39. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L402` → after: `L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L402) · [Before (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L402)

```diff
-       } = (0, hk.v)(), {
+       } = (0, VF.s)(), {
```

#### 40. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L405` → after: `L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L405) · [Before (L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L405)

```diff
-       } = (0, nk.b)(), [ik, Ik] = (0, Qk.useState)({
+       } = (0, CF.e)(), [gF, fF] = (0, EF.useState)({
```

#### 41. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L407` → after: `L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L407) · [Before (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L407)

```diff
-       }), [Tk, vk] = (0, Qk.useState)(0), Sk = (0, ck.l)().version, uk = (0, Qk.useRef)(null);
+       }), [tF, XF] = (0, EF.useState)(0), kF = (0, UF.i)().version, PF = (0, EF.useRef)(null);
```

#### 42. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L411` → after: `L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L411) · [Before (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L411)

```diff
-         }), Hk.f.close({
+         }), pF.e.close({
```

#### 43. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L423` → after: `L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L423) · [Before (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L423)

```diff
-         }, Ik((kk => Gk && "loaded" === kk.status ? kk : {
+         }, fF((FF => yF && "loaded" === FF.status ? FF : {
```

#### 44. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L425` → after: `L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L425) · [Before (L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L425)

```diff
-         })), Sk > 0 && ek.d.invalidate({
+         })), kF > 0 && JF.b.invalidate({
```

#### 45. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L427` → after: `L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L427) · [Before (L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L427)

```diff
-         }), ek.d.get(Pk, {
+         }), JF.b.get(RF, {
```

#### 46. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L435` → after: `L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L435) · [Before (L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L435)

```diff
-           console.warn("Failed to load the profile of a Saved matches page", mk), kk || Ik((kk => Gk && "loaded" === kk.status ? kk : {
+           console.warn("Failed to load the profile of a Saved matches page", LF), FF || fF((FF => yF && "loaded" === FF.status ? FF : {
```

#### 47. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L443` → after: `L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L443) · [Before (L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L443)

```diff
-         ak = null !== (kk = null === Dk || void 0 === Dk ? void 0 : Dk.player.name) && void 0 !== kk ? kk : null,
+         IF = null !== (FF = null === nF || void 0 === nF ? void 0 : nF.player.name) && void 0 !== FF ? FF : null,
```

#### 48. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L445-L448` → after: `L445-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L445-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L445-L448) · [Before (L445-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L445-L448)

```diff
-         Ek = null === Dk ? null : (0, lk.J)(Dk),
-         Yk = (0, pk.h)(null !== Ek && void 0 !== Ek ? Ek : []),
-         Ok = (0, Uk.e)(Ck.pathname);
-       return (0, qk.jsxs)(Xk.g, {
+         WF = null === nF ? null : (0, vF.N)(nF),
+         KF = (0, QF.l)(null !== WF && void 0 !== WF ? WF : []),
+         cF = (0, eF.h)(wF.pathname);
+       return (0, MF.jsxs)(GF.e, {
```

#### 49. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L455-L456` → after: `L455-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L455-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L455-L456) · [Before (L455-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L455-L456)

```diff
-         children: ["failed" === ik.status && (0, qk.jsxs)(Xk.e, {
-           children: [(0, qk.jsx)(dk.c, {
+         children: ["failed" === gF.status && (0, MF.jsxs)(GF.c, {
+           children: [(0, MF.jsx)(HF.b, {
```

#### 50. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L466-L467` → after: `L466-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L466-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L466-L467) · [Before (L466-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L466-L467)

```diff
-         }), "failed" !== ik.status && null === Dk && (0, qk.jsx)(Xk.e, {
-           children: (0, qk.jsx)(Zk.b, {})
+         }), "failed" !== gF.status && null === nF && (0, MF.jsx)(GF.c, {
+           children: (0, MF.jsx)(NF.c, {})
```

#### 51. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L476` → after: `L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L476) · [Before (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L476)

```diff
-         }), Yk.length > 0 && (0, qk.jsx)(pk.e, {
+         }), KF.length > 0 && (0, MF.jsx)(QF.h, {
```

#### 52. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L478` → after: `L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L478) · [Before (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L478)

```diff
-           saver: wk ? gk.i : null,
+           saver: DF ? bF.d : null,
```

#### 53. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L480` → after: `L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L480) · [Before (L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L480)

```diff
-         }, `${Rk}:${String(wk)}`)]
+         }, `${aF}:${String(DF)}`)]
```

#### 54. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L484` → after: `L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L484) · [Before (L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L484)

```diff
-   10163: (kk, mk, Gk) => {
+   10128: (FF, LF, yF) => {
```

#### 55. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L488` → after: `L487-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L487-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L487-L488) · [Before (L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L488)

```diff
-       i: () => Mk,
+       g: () => CF,
+       k: () => AF,
```

#### 56. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L490` → after: `L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L490) · [Before (L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L490)

```diff
-       n: () => jk
+       o: () => rF
```

#### 57. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L492-L497` → after: `L492-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L492-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L492-L497) · [Before (L492-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L492-L497)

```diff
-     var Qk = Gk(10177),
-       hk = Gk(730),
-       ck = Gk(1958),
-       xk = Gk(119),
-       Hk = Gk(1362),
-       Jk = Gk(10170);
+     var EF = yF(10135),
+       VF = yF(683),
+       UF = yF(1984),
+       ZF = yF(113),
+       pF = yF(1379),
+       uF = yF(10131);
```

#### 58. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L501` → after: `L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L501) · [Before (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L501)

```diff
-       return "start" === mk.from ? kk : null !== mk.followEntityId && Qk.b.test(mk.followEntityId) ? `${kk}${dk}~${mk.followEntityId}` : `${kk}${dk}`
+       return "start" === LF.from ? FF : null !== LF.followEntityId && EF.e.test(LF.followEntityId) ? `${FF}${HF}~${LF.followEntityId}` : `${FF}${HF}`
```

#### 59. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L508-L509` → after: `L508-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L508-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L508-L509) · [Before (L508-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L508-L509)

```diff
-           Gk = mk < 0 ? kk : kk.slice(0, mk);
-         if (!(0, Qk.k)(Gk)) return null;
+           yF = LF < 0 ? FF : FF.slice(0, LF);
+         if (!(0, EF.l)(yF)) return null;
```

#### 60. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L521` → after: `L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L521) · [Before (L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L521)

```diff
-             followEntityId: Qk.b.test(hk.slice(1)) ? hk.slice(1) : null
+             followEntityId: EF.e.test(VF.slice(1)) ? VF.slice(1) : null
```

#### 61. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L538` → after: `L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L538) · [Before (L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L538)

```diff
-       (0, Jk.k)(Jk.c.matchDownloading);
+       (0, uF.g)(uF.b.matchDownloading);
```

#### 62. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L548` → after: `L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L548) · [Before (L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L548)

```diff
-         const kk = mk instanceof hk.b && 435 === mk.httpCode && (0, Qk.i)(mk.responseBody) ? Jk.c.matchNotKept : Jk.c.matchDownloadFailed;
+         const FF = LF instanceof VF.d && 435 === LF.httpCode && (0, EF.k)(LF.responseBody) ? uF.b.matchNotKept : uF.b.matchDownloadFailed;
```

#### 63. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L553` → after: `L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L553) · [Before (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L553)

```diff
-         (0, Jk.g)(Jk.c.matchDownloading)
+         (0, uF.e)(uF.b.matchDownloading)
```

#### 64. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L557` → after: `L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L557) · [Before (L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L557)

```diff
-   10170: (kk, mk, Gk) => {
+   10131: (FF, LF, yF) => {
```

#### 65. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L559` → after: `L559-L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L559-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L559-L560) · [Before (L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L559)

```diff
-       c: () => xk,
+       b: () => ZF,
+       e: () => HF,
```

#### 66. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L561-L562` → after: `L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L562) · [Before (L561-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L561-L562)

```diff
-       k: () => Zk,
-       n: () => Jk
+       j: () => uF
```

#### 67. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L564` → after: `L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L564) · [Before (L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L564)

```diff
-     var Qk = Gk(27);
+     var EF = yF(22);
```

#### 68. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L683` → after: `L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L683) · [Before (L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L683)

```diff
-       Qk.l.Ij("hideBottomMessage", kk.text)
+       EF.j.Hr("hideBottomMessage", FF.text)
```

#### 69. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L688-L689` → after: `L688-L689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L688-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L688-L689) · [Before (L688-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L688-L689)

```diff
-       const Gk = null !== (mk = kk.timeoutMs) && void 0 !== mk ? mk : "Error" === kk.type ? hk : ck;
-       Qk.l.Ij("showBottomMessage", {
+       const yF = null !== (LF = FF.timeoutMs) && void 0 !== LF ? LF : "Error" === FF.type ? VF : UF;
+       EF.j.Hr("showBottomMessage", {
```

#### 70. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L696-L698` → after: `L696-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L696-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L696-L698) · [Before (L696-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L696-L698)

```diff
-   7822: (kk, mk, Gk) => {
-     function Qk(kk) {
-       return `#${[0,1,2].map((mk=>Math.round(Math.min(255,Math.max(0,kk[mk]))).toString(16).padStart(2,"0"))).join("")}`
+   7791: (FF, LF, yF) => {
+     function EF(FF) {
+       return `#${[0,1,2].map((LF=>Math.round(Math.min(255,Math.max(0,FF[LF]))).toString(16).padStart(2,"0"))).join("")}`
```

#### 71. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L705-L706` → after: `L705-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L705-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L705-L706) · [Before (L705-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L705-L706)

```diff
-       d: () => hk,
-       h: () => Qk
+       c: () => VF,
+       g: () => EF
```

#### 72. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L709` → after: `L709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L709) · [Before (L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L709)

```diff
-   10177: (kk, mk, Gk) => {
+   10135: (FF, LF, yF) => {
```

#### 73. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L711-L714` → after: `L711-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L711-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L711-L714) · [Before (L711-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L711-L714)

```diff
-       b: () => Zk,
-       f: () => xk,
-       i: () => hk,
-       k: () => Mk
+       e: () => NF,
+       g: () => ZF,
+       k: () => VF,
+       l: () => AF
```

#### 74. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L726` → after: `L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L726) · [Before (L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L726)

```diff
-       Jk = new RegExp(`^${ck.replace(/\//g,"\\/")}\\d{8}\\/[${Hk}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
+       uF = new RegExp(`^${UF.replace(/\//g,"\\/")}\\d{8}\\/[${pF}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
```

#### 75. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L733` → after: `L733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/126.js#L733) · [Before (L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/126.js#L733)

```diff
-     new RegExp(`(${Jk.source})|(${jk.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");
+     new RegExp(`(${uF.source})|(${rF.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/127.js` (n07lhx.7a0e17e6 → txy4so.c1788b14)

- **File**: `bundles/bloxd.io/chunks/js/127.js` (66 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009)

#### 1. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/127.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/127.js#L4)

```diff
-   7837: (kk, mk, Gk) => {
+   7816: (FF, LF, yF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/127.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/127.js#L6-L7)

```diff
-       b: () => wk,
-       c: () => ak
+       e: () => DF,
+       f: () => IF
```

#### 3. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L9-L10` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/127.js#L9-L10) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/127.js#L9-L10)

```diff
-     var Qk = Gk(7842),
-       hk = Gk(439);
+     var EF = yF(7823),
+       VF = yF(430);
```

#### 4. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L21-L23` → after: `L21-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/127.js#L21-L23) · [Before (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/127.js#L21-L23)

```diff
-       Xk = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${ek}$`),
-       Uk = new RegExp(`[?\uff1f]${ek}$`),
-       gk = new RegExp(`[!\uff01]${ek}$`),
+       GF = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${JF}$`),
+       eF = new RegExp(`[?\uff1f]${JF}$`),
+       bF = new RegExp(`[!\uff01]${JF}$`),
```

#### 5. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L26-L27` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/127.js#L26-L27) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/127.js#L26-L27)

```diff
-       qk = new RegExp(`[${pk}]`),
-       Ck = new RegExp(`[${pk}]|[^${pk}]+`, "g"),
+       MF = new RegExp(`[${QF}]`),
+       wF = new RegExp(`[${QF}]|[^${QF}]+`, "g"),
```

#### 6. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L42` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/127.js#L42) · [Before (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/127.js#L42)

```diff
-       const hk = null !== (mk = Gk.match(Rk)) && void 0 !== mk ? mk : [];
+       const VF = null !== (LF = yF.match(aF)) && void 0 !== LF ? LF : [];
```

#### 7. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/127.js#L45) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/127.js#L45)

```diff
-         const kk = null !== (ck = null === (xk = Gk.match(/\p{L}/gu)) || void 0 === xk ? void 0 : xk.length) && void 0 !== ck ? ck : 0;
+         const FF = null !== (UF = null === (ZF = yF.match(/\p{L}/gu)) || void 0 === ZF ? void 0 : ZF.length) && void 0 !== UF ? UF : 0;
```

#### 8. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L64-L65` → after: `L64-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/127.js#L64-L65) · [Before (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/127.js#L64-L65)

```diff
-       const nk = mk && (0, Qk.k)(mk),
-         ek = null !== (Gk = null === nk || void 0 === nk ? void 0 : nk.syllableMs) && void 0 !== Gk ? Gk : Qk.d,
+       const CF = LF && (0, EF.i)(LF),
+         JF = null !== (yF = null === CF || void 0 === CF ? void 0 : CF.syllableMs) && void 0 !== yF ? yF : EF.b,
```

#### 9. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L68` → after: `L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/127.js#L68) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/127.js#L68)

```diff
-           for (const Qk of (0, hk.zc)(kk))
+           for (const EF of (0, VF.Bc)(FF))
```

#### 10. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L88` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/127.js#L88) · [Before (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/127.js#L88)

```diff
-                 for (const hk of null !== (Gk = kk.match(Ck)) && void 0 !== Gk ? Gk : []) {
+                 for (const VF of null !== (yF = FF.match(wF)) && void 0 !== yF ? yF : []) {
```

#### 11. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L115` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/127.js#L115) · [Before (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/127.js#L115)

```diff
-         const kk = null !== (uk = null === (Dk = Qk.at(-1)) || void 0 === Dk ? void 0 : Dk.text) && void 0 !== uk ? uk : "",
+         const FF = null !== (PF = null === (nF = EF.at(-1)) || void 0 === nF ? void 0 : nF.text) && void 0 !== PF ? PF : "",
```

#### 12. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L129` → after: `L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/127.js#L129) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/127.js#L129)

```diff
-             xk += Pk(`${ik(gk.text)}|${hk}`) * ck.variationSemitones;
+             ZF += RF(`${gF(bF.text)}|${VF}`) * UF.variationSemitones;
```

#### 13. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L141` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/127.js#L141) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/127.js#L141)

```diff
-           Sk += Qk * ek + (Xk.test(gk.text) ? xk : lk.test(gk.text) ? ck : 0)
+           kF += EF * JF + (GF.test(bF.text) ? ZF : vF.test(bF.text) ? UF : 0)
```

#### 14. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L145` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/127.js#L145) · [Before (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/127.js#L145)

```diff
-         pieces: pk.map((kk => "space" === kk.kind ? kk : "icon" === kk.kind ? {
+         pieces: QF.map((FF => "space" === FF.kind ? FF : "icon" === FF.kind ? {
```

#### 15. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L157-L159` → after: `L157-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L157-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/127.js#L157-L159) · [Before (L157-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/127.js#L157-L159)

```diff
-     var vk = Gk(1424),
-       Sk = Gk(1480),
-       uk = Gk(2581);
+     var XF = yF(1469),
+       kF = yF(1516),
+       PF = yF(2648);
```

#### 16. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L163-L164` → after: `L163-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/127.js#L163-L164) · [Before (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/127.js#L163-L164)

```diff
-       const mk = Sk.e.get().getCurrentLanguageCode();
-       return (0, vk.t)(mk, kk.translationKey, (0, vk.q)(kk.params, uk.d.shown))
+       const LF = kF.f.get().getCurrentLanguageCode();
+       return (0, XF.u)(LF, FF.translationKey, (0, XF.r)(FF.params, PF.d.shown))
```

#### 17. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L168-L169` → after: `L168-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/127.js#L168-L169) · [Before (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/127.js#L168-L169)

```diff
-       const mk = void 0 === kk.voice ? null : (0, Qk.l)(kk.voice),
-         Gk = mk && (0, Qk.k)(mk);
+       const LF = void 0 === FF.voice ? null : (0, EF.j)(FF.voice),
+         yF = LF && (0, EF.i)(LF);
```

#### 18. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L186` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/127.js#L186) · [Before (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/127.js#L186)

```diff
-   65300: (kk, mk, Gk) => {
+   65265: (FF, LF, yF) => {
```

#### 19. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L188` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/127.js#L188) · [Before (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/127.js#L188)

```diff
-       c: () => pm
+       e: () => vL
```

#### 20. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L190-L195` → after: `L190-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L190-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/127.js#L190-L195) · [Before (L190-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/127.js#L190-L195)

```diff
-     var Qk = Gk(44186),
-       hk = Gk(3922),
-       ck = Gk(9868),
-       xk = Gk(9761);
-     const Hk = ck.l.map((kk => {
-         const mk = (0, ck.k)(kk.source, kk.reach).map((kk => xk.g[kk].id)),
+     var EF = yF(44266),
+       VF = yF(3889),
+       UF = yF(9787),
+       ZF = yF(9693);
+     const pF = UF.o.map((FF => {
+         const LF = (0, UF.m)(FF.source, FF.reach).map((FF => ZF.f[FF].id)),
```

#### 21. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L203-L204` → after: `L203-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L203-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/127.js#L203-L204) · [Before (L203-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/127.js#L203-L204)

```diff
-           sourceId: xk.g[kk.source].id,
-           fallingId: xk.g[(0, ck.h)(kk.source)].id,
+           sourceId: ZF.f[FF.source].id,
+           fallingId: ZF.f[(0, UF.j)(FF.source)].id,
```

#### 22. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L207` → after: `L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/127.js#L207) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/127.js#L207)

```diff
-           stillId: xk.g[kk.still].id
+           stillId: ZF.f[FF.still].id
```

#### 23. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L230` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/127.js#L230) · [Before (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/127.js#L230)

```diff
-     xk.g.Obsidian.id, xk.g["Messy Stone"].id;
+     ZF.f.Obsidian.id, ZF.f["Messy Stone"].id;
```

#### 24. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L238-L239` → after: `L238-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L238-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/127.js#L238-L239) · [Before (L238-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/127.js#L238-L239)

```diff
-         mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ck.e,
-         Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ck.b;
+         LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UF.i,
+         yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : UF.e;
```

#### 25. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L257-L258` → after: `L257-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/127.js#L257-L258) · [Before (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/127.js#L257-L258)

```diff
-     var ek = Gk(65289),
-       Xk = Gk(45244);
+     var JF = yF(65258),
+       GF = yF(45386);
```

#### 26. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L261` → after: `L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/127.js#L261) · [Before (L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/127.js#L261)

```diff
-         this.bounds = new Int32Array(6 * Xk.j), this.next = new Float64Array(4 * Xk.j), this.sent = new Float64Array(4 * Xk.j), this.VY = 0, this.midX = 0, this.midY = 0, this.midZ = 0
+         this.bounds = new Int32Array(6 * GF.k), this.next = new Float64Array(4 * GF.k), this.sent = new Float64Array(4 * GF.k), this.iK = 0, this.midX = 0, this.midY = 0, this.midZ = 0
```

#### 27. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L297` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/127.js#L297) · [Before (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/127.js#L297)

```diff
-         let hk = mk === this.VY;
+         let VF = LF === this.iK;
```

#### 28. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L299` → after: `L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/127.js#L299) · [Before (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/127.js#L299)

```diff
-         hk || (Qk.set(Gk), this.VY = mk, kk.setLavaLights(Qk, mk))
+         VF || (EF.set(yF), this.iK = LF, FF.setLavaLights(EF, LF))
```

#### 29. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L302` → after: `L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/127.js#L302) · [Before (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/127.js#L302)

```diff
-     var gk = Gk(65305);
+     var bF = yF(65271);
```

#### 30. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L315` → after: `L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/127.js#L315) · [Before (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/127.js#L315)

```diff
-         blendMode: hk.e.Standard,
+         blendMode: VF.c.Standard,
```

#### 31. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L338-L339` → after: `L338-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L338-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/127.js#L338-L339) · [Before (L338-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/127.js#L338-L339)

```diff
-       const mk = xk.g[kk];
-       return 0 !== kk && !mk.model && !mk.CM && !mk.transTex
+       const LF = ZF.f[FF];
+       return 0 !== FF && !LF.model && !LF.NA && !LF.transTex
```

#### 32. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L341` → after: `L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/127.js#L341) · [Before (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/127.js#L341)

```diff
-     const Tk = [(0, ek.j)(0, ...Ck), (0, ek.j)(.35, [228, 92, 24], [220, 84, 22]), (0, ek.j)(.85, [206, 70, 18], [198, 64, 16]), (0, ek.j)(1, [196, 62, 16], [188, 56, 14])],
+     const tF = [(0, JF.i)(0, ...wF), (0, JF.i)(.35, [228, 92, 24], [220, 84, 22]), (0, JF.i)(.85, [206, 70, 18], [198, 64, 16]), (0, JF.i)(1, [196, 62, 16], [188, 56, 14])],
```

#### 33. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L364` → after: `L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/127.js#L364) · [Before (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/127.js#L364)

```diff
-         this.lava = kk, this.fluidColumn = mk, this.hang = new ek.h(Pk, 4, Sk), this.land = new ek.h(vk, 4, Sk), this.falls = Array.from({
+         this.lava = FF, this.fluidColumn = LF, this.hang = new JF.f(RF, 4, kF), this.land = new JF.f(XF, 4, kF), this.falls = Array.from({
```

#### 34. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L366` → after: `L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/127.js#L366) · [Before (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/127.js#L366)

```diff
-         }, ((kk, mk) => new ek.h(function(kk) {
+         }, ((FF, LF) => new JF.f(function(FF) {
```

#### 35. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L435` → after: `L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/127.js#L435) · [Before (L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/127.js#L435)

```diff
-             if (xk.g[mk].CM) {
+             if (ZF.f[LF].NA) {
```

#### 36. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L540-L542` → after: `L540-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L540-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/127.js#L540-L542) · [Before (L540-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/127.js#L540-L542)

```diff
-     var Ok = Gk(906),
-       Kk = Gk(13480),
-       bk = Gk(27);
+     var cF = yF(870),
+       mF = yF(13462),
+       hF = yF(22);
```

#### 37. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L545` → after: `L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/127.js#L545) · [Before (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/127.js#L545)

```diff
-       Nk = Ok.f.Ze * Ok.f.playerEyeToHeightRatio;
+       oF = cF.g.YC * cF.g.playerEyeToHeightRatio;
```

#### 38. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L553` → after: `L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/127.js#L553) · [Before (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/127.js#L553)

```diff
-           Ek: this.popAt,
+           WF: this.popAt,
```

#### 39. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L576` → after: `L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/127.js#L576) · [Before (L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/127.js#L576)

```diff
-         const Qk = (0, Kk.f)("lavaPop");
+         const EF = (0, mF.e)("lavaPop");
```

#### 40. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L583` → after: `L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/127.js#L583) · [Before (L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/127.js#L583)

```diff
-         this.stopLoop(0), this.stopLoop(1), this.volumeWatch && (bk.l.unsubscribe(this.volumeWatch), this.volumeWatch = null), this.adWatch && (bk.l.unsubscribe(this.adWatch), this.adWatch = null)
+         this.stopLoop(0), this.stopLoop(1), this.volumeWatch && (hF.j.unsubscribe(this.volumeWatch), this.volumeWatch = null), this.adWatch && (hF.j.unsubscribe(this.adWatch), this.adWatch = null)
```

#### 41. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L611` → after: `L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/127.js#L611) · [Before (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/127.js#L611)

```diff
-         Jk ? Math.abs(Hk - this.levels[mk]) > .002 && (this.levels[mk] = Hk, Jk.setRelativeVolume(Hk)) : (this.levels[mk] = Hk, this.loops[mk] = kk.playSound(this.localPlayerId, "lavaNear", Hk, 1, void 0, !0), this.volumeWatch ??= bk.l.subscribe("appManagerUpdated|soundVolume", t … [truncated]
+         uF ? Math.abs(pF - this.levels[LF]) > .002 && (this.levels[LF] = pF, uF.setRelativeVolume(pF)) : (this.levels[LF] = pF, this.loops[LF] = FF.playSound(this.localPlayerId, "lavaNear", pF, 1, void 0, !0), this.volumeWatch ??= hF.j.subscribe("appManagerUpdated|soundVolume", t … [truncated]
```

#### 42. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L663` → after: `L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/127.js#L663) · [Before (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/127.js#L663)

```diff
-         blendMode: hk.e.Add,
+         blendMode: VF.c.Add,
```

#### 43. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L678` → after: `L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/127.js#L678) · [Before (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/127.js#L678)

```diff
-         blendMode: hk.e.Add,
+         blendMode: VF.c.Add,
```

#### 44. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L693` → after: `L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/127.js#L693) · [Before (L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/127.js#L693)

```diff
-         blendMode: hk.e.Standard,
+         blendMode: VF.c.Standard,
```

#### 45. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L734` → after: `L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/127.js#L734) · [Before (L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/127.js#L734)

```diff
-         this.localPlayerId = kk, this.sounds = mk, this.lava = new Uint8Array(65536), this.fluidColumn = Mk(), this.embers = new ek.h(Gm, jm, xm), this.pops = new ek.h(Qm, Mm, Hm), this.popSmoke = new ek.h(hm, nm, Jm), this.smoke = new ek.h(cm, em, dm), this.drips = new ak(this.l … [truncated]
+         this.localPlayerId = FF, this.sounds = LF, this.lava = new Uint8Array(65536), this.fluidColumn = AF(), this.embers = new JF.f(LL, NL, UL), this.pops = new JF.f(yL, rL, ZL), this.popSmoke = new JF.f(EL, AL, pL), this.smoke = new JF.f(VL, CL, uL), this.drips = new IF(this.l … [truncated]
```

#### 46. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L774` → after: `L774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/127.js#L774) · [Before (L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/127.js#L774)

```diff
-         this.x0 = Math.floor(kk[0]) - 8, this.y0 = Math.floor(kk[1]) - 5, this.z0 = Math.floor(kk[2]) - 8, this.seen = 0, this.nearSeen = 0, this.lavaSeen = !1, this.ear[0] = kk[0], this.ear[1] = kk[1] + Nk, this.ear[2] = kk[2], this.feetY = kk[1], this.band = 0, this.lights.Vj(t … [truncated]
+         this.x0 = Math.floor(FF[0]) - 8, this.y0 = Math.floor(FF[1]) - 5, this.z0 = Math.floor(FF[2]) - 8, this.seen = 0, this.nearSeen = 0, this.lavaSeen = !1, this.ear[0] = FF[0], this.ear[1] = FF[1] + oF, this.ear[2] = FF[2], this.feetY = FF[1], this.band = 0, this.lights.tr(t … [truncated]
```

#### 47. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L839` → after: `L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/127.js#L839) · [Before (L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/127.js#L839)

```diff
-           Gk = kk, (0, Qk.c)() && hk.drawNoParticles()
+           yF = FF, (0, EF.d)() && VF.drawNoParticles()
```

#### 48. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L850` → after: `L850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/127.js#L850) · [Before (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/127.js#L850)

```diff
-   65289: (kk, mk, Gk) => {
+   65258: (FF, LF, yF) => {
```

#### 49. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L852-L854` → after: `L852-L854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L852-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/127.js#L852-L854) · [Before (L852-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/127.js#L852-L854)

```diff
-       e: () => Qk,
-       h: () => Hk,
-       j: () => hk
+       d: () => EF,
+       f: () => pF,
+       i: () => VF
```

#### 50. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L899` → after: `L899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/127.js#L899) · [Before (L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/127.js#L899)

```diff
-         const ck = null !== (Qk = this.particles) && void 0 !== Qk ? Qk : this.make(kk, mk, Gk);
+         const UF = null !== (EF = this.particles) && void 0 !== EF ? EF : this.make(FF, LF, yF);
```

#### 51. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L907` → after: `L907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/127.js#L907) · [Before (L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/127.js#L907)

```diff
-             texture: null !== (Gk = kk.texture) && void 0 !== Gk ? Gk : kk.soft ? ck : "square_particle",
+             texture: null !== (yF = FF.texture) && void 0 !== yF ? yF : FF.soft ? UF : "square_particle",
```

#### 52. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L952` → after: `L952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/127.js#L952) · [Before (L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/127.js#L952)

```diff
-   44186: (kk, mk, Gk) => {
+   44266: (FF, LF, yF) => {
```

#### 53. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L954` → after: `L954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/127.js#L954) · [Before (L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/127.js#L954)

```diff
-       c: () => xk
+       d: () => ZF
```

#### 54. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L956-L957` → after: `L956-L957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L956-L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/127.js#L956-L957) · [Before (L956-L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/127.js#L956-L957)

```diff
-     var Qk = Gk(948),
-       hk = Gk(110);
+     var EF = yF(909),
+       VF = yF(104);
```

#### 55. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L961` → after: `L961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/127.js#L961) · [Before (L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/127.js#L961)

```diff
-       return "undefined" !== typeof window && (kk = (0, hk.isMobile)(), mk = (0, Qk.c)(), kk && null !== mk && ck.has(mk));
+       return "undefined" !== typeof window && (FF = (0, VF.isMobile)(), LF = (0, EF.e)(), FF && null !== LF && UF.has(LF));
```

#### 56. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L965` → after: `L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/127.js#L965) · [Before (L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/127.js#L965)

```diff
-   65305: (kk, mk, Gk) => {
+   65271: (FF, LF, yF) => {
```

#### 57. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L970-L973` → after: `L970-L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L970-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/127.js#L970-L973) · [Before (L970-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/127.js#L970-L973)

```diff
-     var Qk = Gk(9761),
-       hk = Gk(9807),
-       ck = Gk(9816);
-     const xk = hk.l.map((kk => {
+     var EF = yF(9693),
+       VF = yF(9736),
+       UF = yF(9740);
+     const ZF = VF.j.map((FF => {
```

#### 58. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L982-L983` → after: `L982-L983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L982-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/127.js#L982-L983) · [Before (L982-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/127.js#L982-L983)

```diff
-       const mk = Qk.g[kk];
-       return !!mk && kk !== Qk.e && !mk.model && !mk.CM && !1 !== mk.solid && !mk.kN
+       const LF = EF.f[FF];
+       return !!LF && FF !== EF.b && !LF.model && !LF.NA && !1 !== LF.solid && !LF.aY
```

#### 59. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L990` → after: `L990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/127.js#L990) · [Before (L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/127.js#L990)

```diff
-         const mk = Qk.g[kk];
+         const LF = EF.f[FF];
```

#### 60. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L994` → after: `L994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/127.js#L994) · [Before (L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/127.js#L994)

```diff
-         return this.handles(kk) || Hk(kk) || (0, ck.n)(Qk.g[kk])
+         return this.handles(FF) || pF(FF) || (0, UF.u)(EF.f[FF])
```

#### 61. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L997-L998` → after: `L997-L998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L997-L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/127.js#L997-L998) · [Before (L997-L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/127.js#L997-L998)

```diff
-         let dk = this.handles(kk(mk, Gk + 1, xk)) ? hk.f : 0;
-         return hk.l.forEach(((Jk, Zk) => {
+         let HF = this.handles(FF(LF, yF + 1, ZF)) ? VF.g : 0;
+         return VF.j.forEach(((uF, NF) => {
```

#### 62. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1005-L1006` → after: `L1005-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1005-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/127.js#L1005-L1006) · [Before (L1005-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/127.js#L1005-L1006)

```diff
-             const Gk = Qk.g[kk];
-             return (0, ck.n)(Gk) && (0, ck.i)(Gk.meta.rot) === (0 !== hk.l[mk].dx)
+             const yF = EF.f[FF];
+             return (0, UF.u)(yF) && (0, UF.o)(yF.meta.rot) === (0 !== VF.j[LF].dx)
```

#### 63. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1008` → after: `L1008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/127.js#L1008) · [Before (L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/127.js#L1008)

```diff
-         })), (0, Qk.h)((0, hk.h)(Qk.g[Jk].meta.rootName, dk))
+         })), (0, EF.i)((0, VF.h)(EF.f[uF].meta.rootName, HF))
```

#### 64. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1012` → after: `L1012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/127.js#L1012) · [Before (L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/127.js#L1012)

```diff
-   7842: (kk, mk, Gk) => {
+   7823: (FF, LF, yF) => {
```

#### 65. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1016-L1018` → after: `L1017-L1018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1017-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/127.js#L1017-L1018) · [Before (L1016-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/127.js#L1016-L1018)

```diff
-       j: () => ck,
-       k: () => Jk,
-       l: () => xk
+       i: () => uF,
+       j: () => ZF
```

#### 66. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1162` → after: `L1162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/127.js#L1162) · [Before (L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/127.js#L1162)

```diff
-       return "string" !== typeof kk ? kk : Object.hasOwn(ck, kk) ? ck[kk] : null
+       return "string" !== typeof FF ? FF : Object.hasOwn(UF, FF) ? UF[FF] : null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/128.js` (n07lhx.7a0e17e6 → txy4so.c1788b14)

- **File**: `bundles/bloxd.io/chunks/js/128.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf)

#### 1. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/128.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/128.js#L4)

```diff
-   7847: (kk, mk, Gk) => {
+   7838: (FF, LF, yF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L15-L17` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/128.js#L15-L17) · [Before (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/128.js#L15-L17)

```diff
-     var Qk, hk = Gk(7852),
-       ck = Gk(1114),
-       xk = Gk(7197);
+     var EF, VF = yF(7840),
+       UF = yF(1084),
+       ZF = yF(7188);
```

#### 3. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L23` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/128.js#L23) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/128.js#L23)

```diff
-       if (Hk.ctx || !Hk.usingWebAudio || "undefined" === typeof AudioContext || !(0, xk.i)()) return;
+       if (pF.ctx || !pF.usingWebAudio || "undefined" === typeof AudioContext || !(0, ZF.j)()) return;
```

#### 4. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L35` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/128.js#L35) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/128.js#L35)

```diff
-       hk.gain.setValueAtTime(Hk._muted ? 0 : null !== (kk = Hk._volume) && void 0 !== kk ? kk : 1, Qk.currentTime), hk.connect(Qk.destination), Hk.ctx = Qk, Hk.masterGain = hk, null === (mk = Hk._setup) || void 0 === mk || mk.call(Hk)
+       VF.gain.setValueAtTime(pF._muted ? 0 : null !== (FF = pF._volume) && void 0 !== FF ? FF : 1, EF.currentTime), VF.connect(EF.destination), pF.ctx = EF, pF.masterGain = VF, null === (LF = pF._setup) || void 0 === LF || LF.call(pF)
```

#### 5. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L79` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/128.js#L79) · [Before (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/128.js#L79)

```diff
-     }, (0, xk.i)() && (Hk._unlockAudio = () => {
+     }, (0, ZF.j)() && (pF._unlockAudio = () => {
```

#### 6. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L104` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/128.js#L104) · [Before (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/128.js#L104)

```diff
-           } else "afterPaint" === Qk && (Qk = "queued", (0, ck.c)(mk.timeStamp, (() => {
+           } else "afterPaint" === EF && (EF = "queued", (0, UF.e)(LF.timeStamp, (() => {
```

#### 7. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L112` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/128.js#L112) · [Before (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/128.js#L112)

```diff
-       for (const ck of xk.b) document.addEventListener(ck, dk, {
+       for (const UF of ZF.c) document.addEventListener(UF, HF, {
```

#### 8. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L177` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/128.js#L177) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/128.js#L177)

```diff
-     pk && (Hk._autoSuspend = () => lk > 0 ? hk.Howler : pk()), Promise.all([Gk.e(259), Gk.e(258)]).then((() => Gk(13467))).catch((kk => {
+     QF && (pF._autoSuspend = () => vF > 0 ? VF.Howler : QF()), Promise.all([yF.e(259), yF.e(258)]).then((() => yF(13448))).catch((FF => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/129.js` (n07lhx.7a0e17e6 → txy4so.c1788b14)

- **File**: `bundles/bloxd.io/chunks/js/129.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15)

#### 1. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/129.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/129.js#L4)

```diff
-   7847: (kk, mk, Gk) => {
+   7838: (FF, LF, yF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L15-L17` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/129.js#L15-L17) · [Before (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/129.js#L15-L17)

```diff
-     var Qk, hk = Gk(7852),
-       ck = Gk(1114),
-       xk = Gk(7197);
+     var EF, VF = yF(7840),
+       UF = yF(1084),
+       ZF = yF(7188);
```

#### 3. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L23` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/129.js#L23) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/129.js#L23)

```diff
-       if (Hk.ctx || !Hk.usingWebAudio || "undefined" === typeof AudioContext || !(0, xk.i)()) return;
+       if (pF.ctx || !pF.usingWebAudio || "undefined" === typeof AudioContext || !(0, ZF.j)()) return;
```

#### 4. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L35` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/129.js#L35) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/129.js#L35)

```diff
-       hk.gain.setValueAtTime(Hk._muted ? 0 : null !== (kk = Hk._volume) && void 0 !== kk ? kk : 1, Qk.currentTime), hk.connect(Qk.destination), Hk.ctx = Qk, Hk.masterGain = hk, null === (mk = Hk._setup) || void 0 === mk || mk.call(Hk)
+       VF.gain.setValueAtTime(pF._muted ? 0 : null !== (FF = pF._volume) && void 0 !== FF ? FF : 1, EF.currentTime), VF.connect(EF.destination), pF.ctx = EF, pF.masterGain = VF, null === (LF = pF._setup) || void 0 === LF || LF.call(pF)
```

#### 5. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L79` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/129.js#L79) · [Before (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/129.js#L79)

```diff
-     }, (0, xk.i)() && (Hk._unlockAudio = () => {
+     }, (0, ZF.j)() && (pF._unlockAudio = () => {
```

#### 6. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L104` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/129.js#L104) · [Before (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/129.js#L104)

```diff
-           } else "afterPaint" === Qk && (Qk = "queued", (0, ck.c)(mk.timeStamp, (() => {
+           } else "afterPaint" === EF && (EF = "queued", (0, UF.e)(LF.timeStamp, (() => {
```

#### 7. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L112` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/129.js#L112) · [Before (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/129.js#L112)

```diff
-       for (const ck of xk.b) document.addEventListener(ck, dk, {
+       for (const UF of ZF.c) document.addEventListener(UF, HF, {
```

#### 8. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L177` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/129.js#L177) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/129.js#L177)

```diff
-     pk && (Hk._autoSuspend = () => lk > 0 ? hk.Howler : pk()), Promise.all([Gk.e(259), Gk.e(258)]).then((() => Gk(13467))).catch((kk => {
+     QF && (pF._autoSuspend = () => vF > 0 ? VF.Howler : QF()), Promise.all([yF.e(259), yF.e(258)]).then((() => yF(13448))).catch((FF => {
```

#### 9. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L181` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/129.js#L181) · [Before (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/129.js#L181)

```diff
-   13467: (kk, mk, Gk) => {
+   13448: (FF, LF, yF) => {
```

#### 10. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L183-L186` → after: `L183-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L183-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/129.js#L183-L186) · [Before (L183-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/129.js#L183-L186)

```diff
-     var Qk = Gk(7847),
-       hk = Gk(13473),
-       ck = Gk(13480),
-       xk = Gk(2211);
+     var EF = yF(7838),
+       VF = yF(13456),
+       UF = yF(13462),
+       ZF = yF(2283);
```

#### 11. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L188` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/129.js#L188) · [Before (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/129.js#L188)

```diff
-     (0, xk.b)((kk => {
+     (0, ZF.d)((FF => {
```

#### 12. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L193` → after: `L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/129.js#L193) · [Before (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/129.js#L193)

```diff
-       (0, hk.e)(Hk, .5 * kk, mk)
+       (0, VF.d)(pF, .5 * FF, LF)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/130.js` (n07lhx.7a0e17e6 → txy4so.c1788b14)

- **File**: `bundles/bloxd.io/chunks/js/130.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a)

#### 1. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/130.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/130.js#L4)

```diff
-   38839: (kk, mk, Gk) => {
+   38974: (FF, LF, yF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L9-L10` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/130.js#L9-L10) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/130.js#L9-L10)

```diff
-     var Qk = Gk(6009),
-       hk = Gk(7847);
+     var EF = yF(5995),
+       VF = yF(7838);
```

#### 3. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L47` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/130.js#L47) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/130.js#L47)

```diff
-               Hk += Gk - (null !== (Qk = xk.get(mk)) && void 0 !== Qk ? Qk : 0), xk.set(mk, Gk);
+               pF += yF - (null !== (EF = ZF.get(LF)) && void 0 !== EF ? EF : 0), ZF.set(LF, yF);
```

#### 4. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L77` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/130.js#L77) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/130.js#L77)

```diff
-   7847: (kk, mk, Gk) => {
+   7838: (FF, LF, yF) => {
```

#### 5. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L88-L90` → after: `L88-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L88-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/130.js#L88-L90) · [Before (L88-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/130.js#L88-L90)

```diff
-     var Qk, hk = Gk(7852),
-       ck = Gk(1114),
-       xk = Gk(7197);
+     var EF, VF = yF(7840),
+       UF = yF(1084),
+       ZF = yF(7188);
```

#### 6. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L96` → after: `L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/130.js#L96) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/130.js#L96)

```diff
-       if (Hk.ctx || !Hk.usingWebAudio || "undefined" === typeof AudioContext || !(0, xk.i)()) return;
+       if (pF.ctx || !pF.usingWebAudio || "undefined" === typeof AudioContext || !(0, ZF.j)()) return;
```

#### 7. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L108` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/130.js#L108) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/130.js#L108)

```diff
-       hk.gain.setValueAtTime(Hk._muted ? 0 : null !== (kk = Hk._volume) && void 0 !== kk ? kk : 1, Qk.currentTime), hk.connect(Qk.destination), Hk.ctx = Qk, Hk.masterGain = hk, null === (mk = Hk._setup) || void 0 === mk || mk.call(Hk)
+       VF.gain.setValueAtTime(pF._muted ? 0 : null !== (FF = pF._volume) && void 0 !== FF ? FF : 1, EF.currentTime), VF.connect(EF.destination), pF.ctx = EF, pF.masterGain = VF, null === (LF = pF._setup) || void 0 === LF || LF.call(pF)
```

#### 8. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L152` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/130.js#L152) · [Before (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/130.js#L152)

```diff
-     }, (0, xk.i)() && (Hk._unlockAudio = () => {
+     }, (0, ZF.j)() && (pF._unlockAudio = () => {
```

#### 9. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L177` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/130.js#L177) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/130.js#L177)

```diff
-           } else "afterPaint" === Qk && (Qk = "queued", (0, ck.c)(mk.timeStamp, (() => {
+           } else "afterPaint" === EF && (EF = "queued", (0, UF.e)(LF.timeStamp, (() => {
```

#### 10. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L185` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/130.js#L185) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/130.js#L185)

```diff
-       for (const ck of xk.b) document.addEventListener(ck, dk, {
+       for (const UF of ZF.c) document.addEventListener(UF, HF, {
```

#### 11. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L250` → after: `L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/130.js#L250) · [Before (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/130.js#L250)

```diff
-     pk && (Hk._autoSuspend = () => lk > 0 ? hk.Howler : pk()), Promise.all([Gk.e(259), Gk.e(258)]).then((() => Gk(13467))).catch((kk => {
+     QF && (pF._autoSuspend = () => vF > 0 ? VF.Howler : QF()), Promise.all([yF.e(259), yF.e(258)]).then((() => yF(13448))).catch((FF => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/131.js` (n07lhx.7a0e17e6 → txy4so.c1788b14)

- **File**: `bundles/bloxd.io/chunks/js/131.js` (40 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430)

#### 1. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/131.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/131.js#L4)

```diff
-   38839: (kk, mk, Gk) => {
+   38974: (FF, LF, yF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L9-L10` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/131.js#L9-L10) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/131.js#L9-L10)

```diff
-     var Qk = Gk(6009),
-       hk = Gk(7847);
+     var EF = yF(5995),
+       VF = yF(7838);
```

#### 3. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L47` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/131.js#L47) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/131.js#L47)

```diff
-               Hk += Gk - (null !== (Qk = xk.get(mk)) && void 0 !== Qk ? Qk : 0), xk.set(mk, Gk);
+               pF += yF - (null !== (EF = ZF.get(LF)) && void 0 !== EF ? EF : 0), ZF.set(LF, yF);
```

#### 4. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L77` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/131.js#L77) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/131.js#L77)

```diff
-   38866: (kk, mk, Gk) => {
+   39009: (FF, LF, yF) => {
```

#### 5. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/131.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/131.js#L82)

```diff
-       if (!mk.ok) throw new Error(`Fetching ${kk} failed: HTTP ${mk.status}`);
+       if (!LF.ok) throw new Error(`Fetching ${FF} failed: HTTP ${LF.status}`);
```

#### 6. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L87` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/131.js#L87) · [Before (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/131.js#L87)

```diff
-       e: () => Qk
+       b: () => EF
```

#### 7. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L90` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/131.js#L90) · [Before (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/131.js#L90)

```diff
-   7847: (kk, mk, Gk) => {
+   7838: (FF, LF, yF) => {
```

#### 8. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L101-L103` → after: `L101-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L101-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/131.js#L101-L103) · [Before (L101-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/131.js#L101-L103)

```diff
-     var Qk, hk = Gk(7852),
-       ck = Gk(1114),
-       xk = Gk(7197);
+     var EF, VF = yF(7840),
+       UF = yF(1084),
+       ZF = yF(7188);
```

#### 9. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L109` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/131.js#L109) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/131.js#L109)

```diff
-       if (Hk.ctx || !Hk.usingWebAudio || "undefined" === typeof AudioContext || !(0, xk.i)()) return;
+       if (pF.ctx || !pF.usingWebAudio || "undefined" === typeof AudioContext || !(0, ZF.j)()) return;
```

#### 10. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L121` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/131.js#L121) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/131.js#L121)

```diff
-       hk.gain.setValueAtTime(Hk._muted ? 0 : null !== (kk = Hk._volume) && void 0 !== kk ? kk : 1, Qk.currentTime), hk.connect(Qk.destination), Hk.ctx = Qk, Hk.masterGain = hk, null === (mk = Hk._setup) || void 0 === mk || mk.call(Hk)
+       VF.gain.setValueAtTime(pF._muted ? 0 : null !== (FF = pF._volume) && void 0 !== FF ? FF : 1, EF.currentTime), VF.connect(EF.destination), pF.ctx = EF, pF.masterGain = VF, null === (LF = pF._setup) || void 0 === LF || LF.call(pF)
```

#### 11. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L165` → after: `L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/131.js#L165) · [Before (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/131.js#L165)

```diff
-     }, (0, xk.i)() && (Hk._unlockAudio = () => {
+     }, (0, ZF.j)() && (pF._unlockAudio = () => {
```

#### 12. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L190` → after: `L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/131.js#L190) · [Before (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/131.js#L190)

```diff
-           } else "afterPaint" === Qk && (Qk = "queued", (0, ck.c)(mk.timeStamp, (() => {
+           } else "afterPaint" === EF && (EF = "queued", (0, UF.e)(LF.timeStamp, (() => {
```

#### 13. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L198` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/131.js#L198) · [Before (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/131.js#L198)

```diff
-       for (const ck of xk.b) document.addEventListener(ck, dk, {
+       for (const UF of ZF.c) document.addEventListener(UF, HF, {
```

#### 14. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L263` → after: `L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/131.js#L263) · [Before (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/131.js#L263)

```diff
-     pk && (Hk._autoSuspend = () => lk > 0 ? hk.Howler : pk()), Promise.all([Gk.e(259), Gk.e(258)]).then((() => Gk(13467))).catch((kk => {
+     QF && (pF._autoSuspend = () => vF > 0 ? VF.Howler : QF()), Promise.all([yF.e(259), yF.e(258)]).then((() => yF(13448))).catch((FF => {
```

#### 15. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L267` → after: `L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/131.js#L267) · [Before (L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/131.js#L267)

```diff
-   38843: (kk, mk, Gk) => {
+   38987: (FF, LF, yF) => {
```

#### 16. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L274` → after: `L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/131.js#L274) · [Before (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/131.js#L274)

```diff
-         Nm: xk = () => !1
+         hL: ZF = () => !1
```

#### 17. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L291` → after: `L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/131.js#L291) · [Before (L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/131.js#L291)

```diff
-   38854: (kk, mk, Gk) => {
+   38998: (FF, LF, yF) => {
```

#### 18. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L294` → after: `L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/131.js#L294) · [Before (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/131.js#L294)

```diff
-       d: () => xk,
+       f: () => ZF,
```

#### 19. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L296` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/131.js#L296) · [Before (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/131.js#L296)

```diff
-       k: () => hk
+       i: () => VF
```

#### 20. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L349-L351` → after: `L349-L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L349-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/131.js#L349-L351) · [Before (L349-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/131.js#L349-L351)

```diff
-   38841: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       b: () => Qk
+   38979: (FF, LF, yF) => {
+     yF.d(LF, {
+       d: () => EF
```

#### 21. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L355-L365` → after: `L355-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L355-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/131.js#L355-L365) · [Before (L355-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/131.js#L355-L365)

```diff
-   38849: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       b: () => Mk,
-       f: () => nk,
-       j: () => ek
-     });
-     var Qk = Gk(19),
-       hk = Gk(1196),
-       ck = Gk(38854),
-       xk = Gk(27),
-       Hk = Gk(932);
+   38995: (FF, LF, yF) => {
+     yF.d(LF, {
+       e: () => AF,
+       g: () => CF,
+       h: () => JF
+     });
+     var EF = yF(15),
+       VF = yF(1209),
+       UF = yF(38998),
+       ZF = yF(22),
+       pF = yF(894);
```

#### 22. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L369` → after: `L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/131.js#L369) · [Before (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/131.js#L369)

```diff
-           (0, hk.e)(mk(), (() => {
+           (0, VF.c)(LF(), (() => {
```

#### 23. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L373` → after: `L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/131.js#L373) · [Before (L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/131.js#L373)

```diff
-         ck = xk.l.subscribe("appManagerUpdated|gameState", (mk => {
+         UF = ZF.j.subscribe("appManagerUpdated|gameState", (LF => {
```

#### 24. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L383` → after: `L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/131.js#L383) · [Before (L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/131.js#L383)

```diff
-             return (0, hk.i)(Gk) || "inGame" === Gk && !kk.settled
+             return (0, VF.d)(yF) || "inGame" === yF && !FF.settled
```

#### 25. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L398` → after: `L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/131.js#L398) · [Before (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/131.js#L398)

```diff
-           xk.l.unsubscribe(ck)
+           ZF.j.unsubscribe(UF)
```

#### 26. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L403-L404` → after: `L403-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L403-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/131.js#L403-L404) · [Before (L403-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/131.js#L403-L404)

```diff
-       Zk = Jk(ck.h, dk, Hk.h),
-       jk = Jk(ck.k, dk, Hk.h),
+       NF = uF(UF.h, HF, pF.i),
+       rF = uF(UF.i, HF, pF.i),
```

#### 27. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L409` → after: `L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/131.js#L409) · [Before (L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/131.js#L409)

```diff
-   38858: (kk, mk, Gk) => {
+   39002: (FF, LF, yF) => {
```

#### 28. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L413-L416` → after: `L413-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L413-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/131.js#L413-L416) · [Before (L413-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/131.js#L413-L416)

```diff
-     var Qk = Gk(13480),
-       hk = Gk(38866),
-       ck = Gk(7847),
-       xk = Gk(38843);
+     var EF = yF(13462),
+       VF = yF(39009),
+       UF = yF(7838),
+       ZF = yF(38987);
```

#### 29. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L431` → after: `L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/131.js#L431) · [Before (L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/131.js#L431)

```diff
-         const Jk = (0, Qk.h)(ck),
+         const uF = (0, EF.g)(UF),
```

#### 30. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L433-L434` → after: `L433-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L433-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/131.js#L433-L434) · [Before (L433-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/131.js#L433-L434)

```diff
-         mk.has(Jk) || (mk.add(Jk), dk.push(...hk((0, Qk.k)(Jk).filter((kk => kk !== ck)))));
-         const [Zk, jk] = null !== (Hk = [...Qk.e].find((kk => {
+         LF.has(uF) || (LF.add(uF), HF.push(...VF((0, EF.i)(uF).filter((FF => FF !== UF)))));
+         const [NF, rF] = null !== (pF = [...EF.d].find((FF => {
```

#### 31. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L437` → after: `L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/131.js#L437) · [Before (L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/131.js#L437)

```diff
-         }))) && void 0 !== Hk ? Hk : [void 0, []];
+         }))) && void 0 !== pF ? pF : [void 0, []];
```

#### 32. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L440` → after: `L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/131.js#L440) · [Before (L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/131.js#L440)

```diff
-           for (const kk of jk) mk.has(kk) || (mk.add(kk), dk.push(...hk((0, Qk.k)(kk))))
+           for (const FF of rF) LF.has(FF) || (LF.add(FF), HF.push(...VF((0, EF.i)(FF))))
```

#### 33. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L445-L446` → after: `L445-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L445-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/131.js#L445-L446) · [Before (L445-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/131.js#L445-L446)

```diff
-       ...Gk(38849).b,
-       fetchFile: hk.e,
+       ...yF(38995).e,
+       fetchFile: VF.b,
```

#### 34. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L450-L457` → after: `L450-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L450-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/131.js#L450-L457) · [Before (L450-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/131.js#L450-L457)

```diff
-   38871: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       e: () => pk,
-       h: () => gk,
-       l: () => Uk
-     });
-     var Qk = Gk(1612),
-       hk = Gk(7847);
+   39011: (FF, LF, yF) => {
+     yF.d(LF, {
+       c: () => QF,
+       g: () => bF,
+       h: () => eF
+     });
+     var EF = yF(1669),
+       VF = yF(7838);
```

#### 35. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L487` → after: `L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/131.js#L487) · [Before (L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/131.js#L487)

```diff
-       kk !== ek && (0, Qk.u)("audio") && (0, Qk.m)("audio", "lava: muffle " + (kk ? "on" : "off")), ek = kk, lk()
+       FF !== JF && (0, EF.o)("audio") && (0, EF.i)("audio", "lava: muffle " + (FF ? "on" : "off")), JF = FF, vF()
```

#### 36. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L497-L498` → after: `L497-L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L497-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/131.js#L497-L498) · [Before (L497-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/131.js#L497-L498)

```diff
-       if (!mk || !Gk) return jk = null, void((0, Qk.u)("audio") && (0, Qk.m)("audio", `muffle: no audio output yet, not muffled (${null!==kk&&void 0!==kk?kk:"out"})`));
-       jk = kk, null !== Mk && (clearTimeout(Mk), Mk = null), dk && dk.context === mk && Zk || (dk = mk.createBiquadFilter(), dk.type = "lowpass", dk.Q.value = ck[null !== kk && void 0 !== kk ? kk : "water"].q, Zk = !1);
+       if (!LF || !yF) return rF = null, void((0, EF.o)("audio") && (0, EF.i)("audio", `muffle: no audio output yet, not muffled (${null!==FF&&void 0!==FF?FF:"out"})`));
+       rF = FF, null !== AF && (clearTimeout(AF), AF = null), HF && HF.context === LF && NF || (HF = LF.createBiquadFilter(), HF.type = "lowpass", HF.Q.value = UF[null !== FF && void 0 !== FF ? FF : "water"].q, NF = !1);
```

#### 37. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L508` → after: `L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/131.js#L508) · [Before (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/131.js#L508)

```diff
-         return Zk ? (Uk.setValueAtTime(Uk.value, lk), gk.cancelScheduledValues(lk), gk.setValueAtTime(gk.value, lk), gk.linearRampToValueAtTime(Hk, lk + xk)) : (Uk.setValueAtTime(Xk(mk), lk), gk.cancelScheduledValues(lk), gk.setValueAtTime(Hk, lk), dk.connect(mk.destination), Gk. … [truncated]
+         return NF ? (eF.setValueAtTime(eF.value, vF), bF.cancelScheduledValues(vF), bF.setValueAtTime(bF.value, vF), bF.linearRampToValueAtTime(pF, vF + ZF)) : (eF.setValueAtTime(GF(LF), vF), bF.cancelScheduledValues(vF), bF.setValueAtTime(pF, vF), HF.connect(LF.destination), yF. … [truncated]
```

#### 38. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L523` → after: `L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/131.js#L523) · [Before (L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/131.js#L523)

```diff
-       kk && kk.context === mk && (kk.connect(mk.destination), Ck(kk, dk)), dk.disconnect(), (0, Qk.u)("audio") && (0, Qk.m)("audio", "muffle: low-pass out of the graph")
+       FF && FF.context === LF && (FF.connect(LF.destination), wF(FF, HF)), HF.disconnect(), (0, EF.o)("audio") && (0, EF.i)("audio", "muffle: low-pass out of the graph")
```

#### 39. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L534-L537` → after: `L534-L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L534-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/131.js#L534-L537) · [Before (L534-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/131.js#L534-L537)

```diff
-   38873: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       c: () => ck,
-       g: () => Qk
+   39019: (FF, LF, yF) => {
+     yF.d(LF, {
+       d: () => UF,
+       e: () => EF
```

#### 40. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L605` → after: `L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/131.js#L605) · [Before (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/131.js#L605)

```diff
-         return kk ? mk : null
+         return FF ? LF : null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/132.js` (n07lhx.7a0e17e6 → txy4so.c1788b14)

- **File**: `bundles/bloxd.io/chunks/js/132.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f)

#### 1. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/132.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/132.js#L4)

```diff
-   42053: (kk, mk, Gk) => {
+   42184: (FF, LF, yF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/132.js#L8-L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/132.js#L8-L10)

```diff
-     var Qk = Gk(1114),
-       hk = Gk(7847),
-       ck = Gk(7197);
+     var EF = yF(1084),
+       VF = yF(7838),
+       UF = yF(7188);
```

#### 3. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L21` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/132.js#L21) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/132.js#L21)

```diff
-         "running" !== Gk.state ? (0, Qk.c)(kk.timeStamp, hk.resumeHowler) : Hk.abort()
+         "running" !== yF.state ? (0, EF.e)(FF.timeStamp, VF.resumeHowler) : pF.abort()
```

#### 4. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L23` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/132.js#L23) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/132.js#L23)

```diff
-       for (const Qk of ck.f) document.addEventListener(Qk, Jk, {
+       for (const EF of UF.e) document.addEventListener(EF, uF, {
```

#### 5. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L34` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/132.js#L34) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/132.js#L34)

```diff
-   7847: (kk, mk, Gk) => {
+   7838: (FF, LF, yF) => {
```

#### 6. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L45-L47` → after: `L45-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L45-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/132.js#L45-L47) · [Before (L45-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/132.js#L45-L47)

```diff
-     var Qk, hk = Gk(7852),
-       ck = Gk(1114),
-       xk = Gk(7197);
+     var EF, VF = yF(7840),
+       UF = yF(1084),
+       ZF = yF(7188);
```

#### 7. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L53` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/132.js#L53) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/132.js#L53)

```diff
-       if (Hk.ctx || !Hk.usingWebAudio || "undefined" === typeof AudioContext || !(0, xk.i)()) return;
+       if (pF.ctx || !pF.usingWebAudio || "undefined" === typeof AudioContext || !(0, ZF.j)()) return;
```

#### 8. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L65` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/132.js#L65) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/132.js#L65)

```diff
-       hk.gain.setValueAtTime(Hk._muted ? 0 : null !== (kk = Hk._volume) && void 0 !== kk ? kk : 1, Qk.currentTime), hk.connect(Qk.destination), Hk.ctx = Qk, Hk.masterGain = hk, null === (mk = Hk._setup) || void 0 === mk || mk.call(Hk)
+       VF.gain.setValueAtTime(pF._muted ? 0 : null !== (FF = pF._volume) && void 0 !== FF ? FF : 1, EF.currentTime), VF.connect(EF.destination), pF.ctx = EF, pF.masterGain = VF, null === (LF = pF._setup) || void 0 === LF || LF.call(pF)
```

#### 9. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L109` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/132.js#L109) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/132.js#L109)

```diff
-     }, (0, xk.i)() && (Hk._unlockAudio = () => {
+     }, (0, ZF.j)() && (pF._unlockAudio = () => {
```

#### 10. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L134` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/132.js#L134) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/132.js#L134)

```diff
-           } else "afterPaint" === Qk && (Qk = "queued", (0, ck.c)(mk.timeStamp, (() => {
+           } else "afterPaint" === EF && (EF = "queued", (0, UF.e)(LF.timeStamp, (() => {
```

#### 11. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L142` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/132.js#L142) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/132.js#L142)

```diff
-       for (const ck of xk.b) document.addEventListener(ck, dk, {
+       for (const UF of ZF.c) document.addEventListener(UF, HF, {
```

#### 12. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L207` → after: `L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/132.js#L207) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/132.js#L207)

```diff
-     pk && (Hk._autoSuspend = () => lk > 0 ? hk.Howler : pk()), Promise.all([Gk.e(259), Gk.e(258)]).then((() => Gk(13467))).catch((kk => {
+     QF && (pF._autoSuspend = () => vF > 0 ? VF.Howler : QF()), Promise.all([yF.e(259), yF.e(258)]).then((() => yF(13448))).catch((FF => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/133.js` (n07lhx.7a0e17e6 → txy4so.c1788b14)

- **File**: `bundles/bloxd.io/chunks/js/133.js` (40 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934)

#### 1. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/133.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/133.js#L1)

```diff
- /*! For license information please see n07lhx.133.f38525b7.chunk.js.LICENSE.txt */
+ /*! For license information please see txy4so.133.d78fcad8.chunk.js.LICENSE.txt */
```
