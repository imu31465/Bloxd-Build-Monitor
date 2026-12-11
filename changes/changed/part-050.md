# Changed — Bundle Modifications Report (Part 050 / 117)

- **Updated at**: `2026-12-12T01:36 JST`
- **Part**: `50 / 117` (**331** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 049](part-049.md) · [Part 051 →](part-051.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/327.js` (b4ruis.e87503e6 → bvbs3a.145410a6 · continued)

- **File**: `bundles/bloxd.io/chunks/js/327.js` (705 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042)

#### 404. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10249-L10266` → after: `L11634-L11639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R11634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L11634-L11639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L11634-L11639) · [Before (L10249-L10266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10249-L10266)

```diff
-       var ia = new Map(Object.entries({
-           General_Category: "General_Category",
-           gc: "General_Category",
-           Script: "Script",
-           sc: "Script",
-           Script_Extensions: "Script_Extensions",
-           scx: "Script_Extensions"
-         })),
-         Ma = new Set(["ASCII", "ASCII_Hex_Digit", "AHex", "Alphabetic", "Alpha", "Any", "Assigned", "Bidi_Control", "Bidi_C", "Bidi_Mirrored", "Bidi_M", "Case_Ignorable", "CI", "Cased", "Changes_When_Casefolded", "CWCF", "Changes_When_Casemapped", "CWCM", "Changes_When_Lowercased … [truncated]
-         Wa = new Set(["Basic_Emoji", "Emoji_Keycap_Sequence", "RGI_Emoji_Modifier_Sequence", "RGI_Emoji_Flag_Sequence", "RGI_Emoji_Tag_Sequence", "RGI_Emoji_ZWJ_Sequence", "RGI_Emoji"]),
-         qa = {
-           General_Category: new Set(["C", "Other", "Cc", "Control", "cntrl", "Cf", "Format", "Cn", "Unassigned", "Co", "Private_Use", "Cs", "Surrogate", "L", "Letter", "LC", "Cased_Letter", "Ll", "Lowercase_Letter", "Lm", "Modifier_Letter", "Lo", "Other_Letter", "Lt", "Titlecase_ … [truncated]
-           Script: new Set(["Adlm", "Adlam", "Aghb", "Caucasian_Albanian", "Ahom", "Arab", "Arabic", "Armi", "Imperial_Aramaic", "Armn", "Armenian", "Avst", "Avestan", "Bali", "Balinese", "Bamu", "Bamum", "Bass", "Bassa_Vah", "Batk", "Batak", "Beng", "Bengali", "Bhks", "Bhaiksuki" … [truncated]
-           Script_Extensions: void 0
-         };
- 
- ... (2 more removed lines; see GitHub link above)
+       mountStyles() {
+         this.styleModules = this.state.facet(fH);
+         let xx = this.state.facet(br.cspNonce);
+         rx.b.mount(this.root, this.styleModules.concat(dr).reverse(), xx ? {
+           nonce: xx
+         } : void 0)
```

#### 405. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10268-L10270` → after: `L11641-L11643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R11641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L11641-L11643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L11641-L11643) · [Before (L10268-L10270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10268-L10270)

```diff
- 
-       function pa(ff) {
-         return Lt(ff, ck, uk)
+       readMeasured() {
+         if (2 == this.updateState) throw new Error("Reading the editor layout isn't allowed during an update");
+         0 == this.updateState && this.measureScheduled > -1 && this.measure(!1)
```

#### 406. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10272-L10303` → after: `L11645-L11651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R11645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L11645-L11651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L11645-L11651) · [Before (L10272-L10303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10272-L10303)

```diff
-       qa.Script_Extensions = qa.Script;
-       var Fa = new Map([
-         [99, "lib.esnext.full.d.ts"],
-         [11, "lib.es2024.full.d.ts"],
-         [10, "lib.es2023.full.d.ts"],
-         [9, "lib.es2022.full.d.ts"],
-         [8, "lib.es2021.full.d.ts"],
-         [7, "lib.es2020.full.d.ts"],
-         [6, "lib.es2019.full.d.ts"],
-         [5, "lib.es2018.full.d.ts"],
-         [4, "lib.es2017.full.d.ts"],
-         [3, "lib.es2016.full.d.ts"],
-         [2, "lib.es6.d.ts"]
-       ]);
- 
-       function Ha(ff) {
- ... (16 more removed lines; see GitHub link above)
+       requestMeasure(xx) {
+         if (this.measureScheduled < 0 && (this.measureScheduled = this.win.requestAnimationFrame((() => this.measure()))), xx) {
+           if (this.measureRequests.indexOf(xx) > -1) return;
+           if (null != xx.key)
+             for (let Ex = 0; Ex < this.measureRequests.length; Ex++)
+               if (this.measureRequests[Ex].key === xx.key) return void(this.measureRequests[Ex] = xx);
+           this.measureRequests.push(xx)
```

#### 407. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10306-L10308` → after: `L11654-L11656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R11654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L11654-L11656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L11654-L11656) · [Before (L10306-L10308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10306-L10308)

```diff
- 
-       function fd(ff) {
-         return ff.start + ff.length
+       plugin(xx) {
+         let Ex = this.pluginMap.get(xx);
+         return (void 0 === Ex || Ex && Ex.plugin != xx) && this.pluginMap.set(xx, Ex = this.plugins.find((Ex => Ex.plugin == xx)) || null), Ex && Ex.update(this).value
```

#### 408. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10310-L10312` → after: `L11658-L11659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R11658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L11658-L11659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L11658-L11659) · [Before (L10310-L10312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10310-L10312)

```diff
- 
-       function td(ff) {
-         return 0 === ff.length
+       get documentTop() {
+         return this.contentDOM.getBoundingClientRect().top + this.viewState.paddingTop
```

#### 409. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10314-L10316` → after: `L11661-L11665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R11661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L11661-L11665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L11661-L11665) · [Before (L10314-L10316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10314-L10316)

```diff
- 
-       function Id(ff, tf) {
-         return tf >= ff.start && tf < fd(ff)
+       get documentPadding() {
+         return {
+           top: this.viewState.paddingTop,
+           bottom: this.viewState.paddingBottom
+         }
```

#### 410. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10318-L10320` → after: `L11667-L11668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R11667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L11667-L11668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L11667-L11668) · [Before (L10318-L10320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10318-L10320)

```diff
- 
-       function bd(ff, tf) {
-         return tf >= ff.pos && tf <= ff.end
+       get scaleX() {
+         return this.viewState.scaleX
```

#### 411. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10322-L10324` → after: `L11670-L11671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R11670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L11670-L11671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L11670-L11671) · [Before (L10322-L10324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10322-L10324)

```diff
- 
-       function ed(ff, tf) {
-         return tf.start >= ff.start && fd(tf) <= fd(ff)
+       get scaleY() {
+         return this.viewState.scaleY
```

#### 412. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10326-L10328` → after: `L11673-L11674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R11673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L11673-L11674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L11673-L11674) · [Before (L10326-L10328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10326-L10328)

```diff
- 
-       function Ld(ff, tf) {
-         return tf.pos >= ff.start && tf.end <= fd(ff)
+       elementAtHeight(xx) {
+         return this.readMeasured(), this.viewState.elementAtHeight(xx)
```

#### 413. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10330-L10332` → after: `L11676-L11677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R11676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L11676-L11677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L11676-L11677) · [Before (L10330-L10332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10330-L10332)

```diff
- 
-       function nd(ff, tf) {
-         return tf.start >= ff.pos && fd(tf) <= ff.end
+       lineBlockAtHeight(xx) {
+         return this.readMeasured(), this.viewState.lineBlockAtHeight(xx)
```

#### 414. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10334-L10336` → after: `L11679-L11680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R11679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L11679-L11680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L11679-L11680) · [Before (L10334-L10336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10334-L10336)

```diff
- 
-       function Ed(ff, tf) {
-         return void 0 !== dd(ff, tf)
+       get viewportLineBlocks() {
+         return this.viewState.viewportLines
```

#### 415. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10338-L10341` → after: `L11682-L11683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R11682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L11682-L11683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L11682-L11683) · [Before (L10338-L10341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10338-L10341)

```diff
- 
-       function dd(ff, tf) {
-         const If = Xd(ff, tf);
-         return If && 0 === If.length ? void 0 : If
+       lineBlockAt(xx) {
+         return this.viewState.lineBlockAt(xx)
```

#### 416. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10343-L10345` → after: `L11685-L11686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R11685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L11685-L11686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L11685-L11686) · [Before (L10343-L10345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10343-L10345)

```diff
- 
-       function cd(ff, tf) {
-         return Dd(ff.start, ff.length, tf.start, tf.length)
+       get contentHeight() {
+         return this.viewState.contentHeight
```

#### 417. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10347-L10349` → after: `L11688-L11689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R11688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L11688-L11689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L11688-L11689) · [Before (L10347-L10349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10347-L10349)

```diff
- 
-       function sd(ff, tf, If) {
-         return Dd(ff.start, ff.length, tf, If)
+       moveByChar(xx, Ex, Hx) {
+         return OH(this, xx, eH(this, xx, Ex, Hx))
```

#### 418. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10351-L10353` → after: `L11691-L11699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R11691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L11691-L11699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L11691-L11699) · [Before (L10351-L10353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10351-L10353)

```diff
- 
-       function Dd(ff, tf, If, bf) {
-         return If <= ff + tf && If + bf >= ff
+       moveByGroup(xx, Ex) {
+         return OH(this, xx, eH(this, xx, Ex, (Ex => function(xx, Ex, Hx) {
+           let rx = xx.state.charCategorizer(Ex),
+             vx = rx(Hx);
+           return xx => {
+             let Ex = rx(xx);
+             return vx == Kx.k.Space && (vx = Ex), vx == Ex
+           }
+         }(this, xx.head, Ex))))
```

#### 419. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10355-L10357` → after: `L11701-L11705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R11701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L11701-L11705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L11701-L11705) · [Before (L10355-L10357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10355-L10357)

```diff
- 
-       function zd(ff, tf) {
-         return tf <= fd(ff) && tf >= ff.start
+       visualLineSide(xx, Ex) {
+         let Hx = this.bidiSpans(xx),
+           rx = this.textDirectionAt(xx.from),
+           vx = Hx[Ex ? Hx.length - 1 : 0];
+         return Kx.o.cursor(vx.side(Ex, rx) + xx.from, vx.forward(!Ex, rx) ? 1 : -1)
```

#### 420. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10359-L10361` → after: `L11707-L11751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R11707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L11707-L11751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L11707-L11751) · [Before (L10359-L10361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10359-L10361)

```diff
- 
-       function ud(ff, tf) {
-         return sd(tf, ff.pos, ff.end - ff.pos)
+       moveToLineBoundary(xx, Ex) {
+         return function(xx, Ex, Hx, rx) {
+           let vx = JH(xx, Ex.head, Ex.assoc || -1),
+             Bx = rx && vx.type == Fx.Text && (xx.lineWrapping || vx.widgetLineBreaks) ? xx.coordsAtPos(Ex.assoc < 0 && Ex.head > vx.from ? Ex.head - 1 : Ex.head) : null;
+           if (Bx) {
+             let Ex = xx.dom.getBoundingClientRect(),
+               rx = xx.textDirectionAt(vx.from),
+               ox = xx.posAtCoords({
+                 x: Hx == (rx == cE.LTR) ? Ex.right - 1 : Ex.left + 1,
+                 y: (Bx.top + Bx.bottom) / 2
+               });
+             if (null != ox) return Kx.o.cursor(ox, Hx ? -1 : 1)
+           }
+           return Kx.o.cursor(Hx ? vx.to : vx.from, Hx ? -1 : 1)
+         }(this, xx, Ex, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2])
+       }
+ ... (29 more added lines; see GitHub link above)
```

#### 421. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10363-L10367` → after: `L11753-L11755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R11753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L11753-L11755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L11753-L11755) · [Before (L10363-L10367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10363-L10367)

```diff
- 
-       function Xd(ff, tf) {
-         const If = Math.max(ff.start, tf.start),
-           bf = Math.min(fd(ff), fd(tf));
-         return If <= bf ? wd(If, bf) : void 0
+       domAtPos(xx) {
+         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         return this.docView.domAtPos(xx, Ex)
```

#### 422. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10369-L10382` → after: `L11757-L11759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R11757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L11757-L11759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L11757-L11759) · [Before (L10369-L10382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10369-L10382)

```diff
- 
-       function od(ff) {
-         ff = ff.filter((ff => ff.length > 0)).sort(((ff, tf) => ff.start !== tf.start ? ff.start - tf.start : ff.length - tf.length));
-         const tf = [];
-         let If = 0;
-         for (; If < ff.length;) {
-           let bf = ff[If],
-             ef = If + 1;
-           for (; ef < ff.length && cd(bf, ff[ef]);) {
-             bf = wd(Math.min(bf.start, ff[ef].start), Math.max(fd(bf), fd(ff[ef]))), ef++
-           }
-           If = ef, tf.push(bf)
-         }
-         return tf
+       posAtDOM(xx) {
+         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return this.docView.posFromDOM(xx, Ex)
```

#### 423. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10384-L10391` → after: `L11761-L11765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R11761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L11761-L11765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L11761-L11765) · [Before (L10384-L10391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10384-L10391)

```diff
- 
-       function Cd(ff, tf) {
-         if (ff < 0) throw new Error("start < 0");
-         if (tf < 0) throw new Error("length < 0");
-         return {
-           start: ff,
-           length: tf
-         }
+       posAtCoords(xx) {
+         let Ex = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         this.readMeasured();
+         let Hx = iH(this, xx, Ex);
+         return Hx && Hx.pos
```

#### 424. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10393-L10395` → after: `L11767-L11769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R11767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L11767-L11769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L11767-L11769) · [Before (L10393-L10395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10393-L10395)

```diff
- 
-       function wd(ff, tf) {
-         return Cd(ff, tf - ff)
+       posAndSideAtCoords(xx) {
+         let Ex = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         return this.readMeasured(), iH(this, xx, Ex)
```

#### 425. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10397-L10399` → after: `L11771-L11778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R11771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L11771-L11778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L11771-L11778) · [Before (L10397-L10399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10397-L10399)

```diff
- 
-       function Ud(ff) {
-         return Cd(ff.span.start, ff.newLength)
+       coordsAtPos(xx) {
+         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         this.readMeasured();
+         let Hx = this.docView.coordsAt(xx, Ex);
+         if (!Hx || Hx.left == Hx.right) return Hx;
+         let Kx = this.state.doc.lineAt(xx),
+           rx = this.bidiSpans(Kx);
+         return ix(Hx, rx[GE.find(rx, xx - Kx.from, -1, Ex)].dir == cE.LTR == Ex > 0)
```

#### 426. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10401-L10403` → after: `L11780-L11781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R11780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L11780-L11781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L11780-L11781) · [Before (L10401-L10403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10401-L10403)

```diff
- 
-       function Jd(ff) {
-         return td(ff.span) && 0 === ff.newLength
+       coordsForChar(xx) {
+         return this.readMeasured(), this.docView.coordsForChar(xx)
```

#### 427. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10405-L10411` → after: `L11783-L11784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R11783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L11783-L11784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L11783-L11784) · [Before (L10405-L10411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10405-L10411)

```diff
- 
-       function rd(ff, tf) {
-         if (tf < 0) throw new Error("newLength < 0");
-         return {
-           span: ff,
-           newLength: tf
-         }
+       get defaultCharacterWidth() {
+         return this.viewState.heightOracle.charWidth
```

#### 428. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10413-L10432` → after: `L11786-L11787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R11786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L11786-L11787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L11786-L11787) · [Before (L10413-L10432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10413-L10432)

```diff
-       var Td = rd(Cd(0, 0), 0);
- 
-       function Od(ff) {
-         if (0 === ff.length) return Td;
-         if (1 === ff.length) return ff[0];
-         const tf = ff[0];
-         let If = tf.span.start,
-           bf = fd(tf.span),
-           ef = If + tf.newLength;
-         for (let Lf = 1; Lf < ff.length; Lf++) {
-           const tf = ff[Lf],
-             nf = If,
-             Ef = bf,
-             af = ef,
-             df = tf.span.start,
-             sf = fd(tf.span),
- ... (4 more removed lines; see GitHub link above)
+       get defaultLineHeight() {
+         return this.viewState.heightOracle.lineHeight
```

#### 429. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10434-L10438` → after: `L11789-L11790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R11789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L11789-L11790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L11789-L11790) · [Before (L10434-L10438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10434-L10438)

```diff
- 
-       function kd(ff) {
-         if (ff && 169 === ff.kind)
-           for (let tf = ff; tf; tf = tf.parent)
-             if (ys(tf) || is(tf) || 265 === tf.kind) return tf
+       get textDirection() {
+         return this.viewState.defaultTextDirection
```

#### 430. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10440-L10442` → after: `L11792-L11793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R11792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L11792-L11793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L11792-L11793) · [Before (L10440-L10442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10440-L10442)

```diff
- 
-       function Kd(ff, tf) {
-         return MA(ff) && Yr(ff, 31) && 177 === tf.kind
+       textDirectionAt(xx) {
+         return !this.state.facet(UE) || xx < this.viewport.from || xx > this.viewport.to ? this.textDirection : (this.readMeasured(), this.docView.textDirectionAt(xx))
```

#### 431. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10444-L10446` → after: `L11795-L11796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R11795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L11795-L11796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L11795-L11796) · [Before (L10444-L10446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10444-L10446)

```diff
- 
-       function ld(ff) {
-         return !!bD(ff) && Jf(ff.elements, Bd)
+       get lineWrapping() {
+         return this.viewState.heightOracle.lineWrapping
```

#### 432. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10448-L10450` → after: `L11798-L11805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R11798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L11798-L11805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L11798-L11805) · [Before (L10448-L10450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10448-L10450)

```diff
- 
-       function Bd(ff) {
-         return !!eV(ff) || ld(ff.name)
+       bidiSpans(xx) {
+         if (xx.length > Qr) return bE(xx.length);
+         let Ex, Hx = this.textDirectionAt(xx.from);
+         for (let rx of this.bidiCache)
+           if (rx.from == xx.from && rx.dir == Hx && (rx.fresh || uE(rx.isolates, Ex = vH(this, xx)))) return rx.order;
+         Ex || (Ex = vH(this, xx));
+         let Kx = AE(xx.text, Hx, Ex);
+         return this.bidiCache.push(new wr(xx.from, xx.to, Hx, Ex, !0, Kx)), Kx
```

#### 433. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10452-L10456` → after: `L11807-L11809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R11807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L11807-L11809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L11807-L11809) · [Before (L10452-L10456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10452-L10456)

```diff
- 
-       function Qd(ff) {
-         let tf = ff.parent;
-         for (; VS(tf.parent);) tf = tf.parent.parent;
-         return tf.parent
+       get hasFocus() {
+         var xx;
+         return (this.dom.ownerDocument.hasFocus() || tx.safari && (null === (xx = this.inputState) || void 0 === xx ? void 0 : xx.lastContextMenu) > Date.now() - 3e4) && this.root.activeElement == this.contentDOM
```

#### 434. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10458-L10462` → after: `L11811-L11814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R11811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L11811-L11814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L11811-L11814) · [Before (L10458-L10462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10458-L10462)

```diff
- 
-       function Yd(ff, tf) {
-         VS(ff) && (ff = Qd(ff));
-         let If = tf(ff);
-         return 261 === ff.kind && (ff = ff.parent), ff && 262 === ff.kind && (If |= tf(ff), ff = ff.parent), ff && 244 === ff.kind && (If |= tf(ff)), If
+       focus() {
+         this.observer.ignore((() => {
+           HE(this.contentDOM), this.docView.updateSelection()
+         }))
```

#### 435. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10464-L10466` → after: `L11816-L11817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R11816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L11816-L11817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L11816-L11817) · [Before (L10464-L10466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10464-L10466)

```diff
- 
-       function Ad(ff) {
-         return Yd(ff, Gr)
+       setRoot(xx) {
+         this._root != xx && (this._root = xx, this.observer.setWindow((9 == xx.nodeType ? xx : xx.ownerDocument).defaultView || window), this.mountStyles())
```

#### 436. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10468-L10470` → after: `L11819-L11822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R11819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L11819-L11822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L11819-L11822) · [Before (L10468-L10470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10468-L10470)

```diff
- 
-       function Sd(ff) {
-         return Yd(ff, Zr)
+       destroy() {
+         this.root.activeElement == this.contentDOM && this.contentDOM.blur();
+         for (let xx of this.plugins) xx.destroy(this);
+         this.plugins = [], this.inputState.destroy(), this.docView.destroy(), this.dom.remove(), this.observer.destroy(), this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.destroyed = !0
```

#### 437. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10472-L10474` → after: `L11824-L11827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R11824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L11824-L11827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L11824-L11827) · [Before (L10472-L10474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10472-L10474)

```diff
- 
-       function Vd(ff) {
-         return Yd(ff, jd)
+       static scrollIntoView(xx) {
+         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         var Hx, rx, vx, Bx;
+         return eE.of(new JE("number" == typeof xx ? Kx.o.cursor(xx) : xx, null !== (Hx = Ex.y) && void 0 !== Hx ? Hx : "nearest", null !== (rx = Ex.x) && void 0 !== rx ? rx : "nearest", null !== (vx = Ex.yMargin) && void 0 !== vx ? vx : 5, null !== (Bx = Ex.xMargin) && void 0 !== … [truncated]
```

#### 438. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10476-L10478` → after: `L11829-L11834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R11829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L11829-L11834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L11829-L11834) · [Before (L10476-L10478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10476-L10478)

```diff
- 
-       function jd(ff) {
-         return ff.flags
+       scrollSnapshot() {
+         let {
+           scrollTop: xx,
+           scrollLeft: Ex
+         } = this.scrollDOM, Hx = this.viewState.scrollAnchorAt(xx);
+         return eE.of(new JE(Kx.o.cursor(Hx.from), "start", "start", Hx.top - xx, Ex, !0))
```

#### 439. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10480-L10505` → after: `L11836-L11837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R11836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L11836-L11837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L11836-L11837) · [Before (L10480-L10505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10480-L10505)

```diff
-       var Rd = ["cs", "de", "es", "fr", "it", "ja", "ko", "pl", "pt-br", "ru", "tr", "zh-cn", "zh-tw"];
- 
-       function Pd(ff, tf, If) {
-         const bf = ff.toLowerCase(),
-           ef = /^([a-z]+)(?:[_-]([a-z]+))?$/.exec(bf);
-         if (!ef) return void(If && If.push(Lk(SE.Locale_must_be_of_the_form_language_or_language_territory_For_example_0_or_1, "en", "ja-jp")));
-         const Lf = ef[1],
-           nf = ef[2];
- 
-         function Ef(ff, If, bf) {
-           let ef = bE(qn(EE(tf.getExecutingFilePath())), ff);
-           if (If && (ef = ef + "-" + If), ef = tf.resolvePath(bE(ef, "diagnosticMessages.generated.json")), !tf.fileExists(ef)) return !1;
-           let Lf = "";
-           try {
-             Lf = tf.readFile(ef)
-           } catch {
- ... (10 more removed lines; see GitHub link above)
+       setTabFocusMode(xx) {
+         null == xx ? this.inputState.tabFocusMode = this.inputState.tabFocusMode < 0 ? 0 : -1 : "boolean" == typeof xx ? this.inputState.tabFocusMode = xx ? 0 : -1 : 0 != this.inputState.tabFocusMode && (this.inputState.tabFocusMode = Date.now() + xx)
```

#### 440. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10507-L10511` → after: `L11839-L11842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R11839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L11839-L11842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L11839-L11842) · [Before (L10507-L10511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10507-L10511)

```diff
- 
-       function yd(ff, tf) {
-         if (ff)
-           for (; void 0 !== ff.original;) ff = ff.original;
-         return ff && tf ? tf(ff) ? ff : void 0 : ff
+       static domEventHandlers(xx) {
+         return zE.define((() => ({})), {
+           eventHandlers: xx
+         })
```

#### 441. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10513-L10520` → after: `L11844-L11847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R11844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L11844-L11847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L11844-L11847) · [Before (L10513-L10520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10513-L10520)

```diff
- 
-       function md(ff, tf) {
-         for (; ff;) {
-           const If = tf(ff);
-           if ("quit" === If) return;
-           if (If) return ff;
-           ff = ff.parent
-         }
+       static domEventObservers(xx) {
+         return zE.define((() => ({})), {
+           eventObservers: xx
+         })
```

#### 442. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10522-L10524` → after: `L11849-L11852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R11849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L11849-L11852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L11849-L11852) · [Before (L10522-L10524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10522-L10524)

```diff
- 
-       function hd(ff) {
-         return 0 === (16 & ff.flags)
+       static theme(xx, Ex) {
+         let Hx = rx.b.newName(),
+           Kx = [pr.of(Hx), fH.of(Sr(`.${Hx}`, xx))];
+         return Ex && Ex.dark && Kx.push(hr.of(!0)), Kx
```

#### 443. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10526-L10532` → after: `L11854-L11855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R11854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L11854-L11855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L11854-L11855) · [Before (L10526-L10532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10526-L10532)

```diff
- 
-       function vd(ff, tf) {
-         if (void 0 === ff || hd(ff)) return ff;
-         for (ff = ff.original; ff;) {
-           if (hd(ff)) return !tf || tf(ff) ? ff : void 0;
-           ff = ff.original
-         }
+       static baseTheme(xx) {
+         return Kx.w.lowest(fH.of(Sr("." + Pr, xx, Yr)))
```

#### 444. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10534-L10536` → after: `L11857-L11875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R11857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L11857-L11875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L11857-L11875) · [Before (L10534-L10536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10534-L10536)

```diff
- 
-       function Nd(ff) {
-         return ff.length >= 2 && 95 === ff.charCodeAt(0) && 95 === ff.charCodeAt(1) ? "_" + ff : ff
+       static findFromDOM(xx) {
+         var Ex;
+         let Hx = xx.querySelector(".cm-content"),
+           Kx = Hx && hH.get(Hx) || hH.get(xx);
+         return (null === (Ex = null === Kx || void 0 === Kx ? void 0 : Kx.root) || void 0 === Ex ? void 0 : Ex.view) || null
+       }
+     }
+     br.styleModule = fH, br.inputHandler = VE, br.clipboardInputFilter = lE, br.clipboardOutputFilter = yE, br.scrollHandler = ME, br.focusChangeEffect = IE, br.perLineTextDirection = UE, br.exceptionSink = qE, br.updateListener = gE, br.editable = OE, br.mouseSelectionStyle = XE … [truncated]
+       combine: xx => {
+         let Ex = 5,
+           Hx = 5;
+         for (let Kx of xx) "number" == typeof Kx ? Ex = Hx = Kx : ({
+           x: Ex,
+           y: Hx
+         } = Kx);
+         return {
+ ... (3 more added lines; see GitHub link above)
```

#### 445. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10538-L10541` → after: `L11877-L11896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R11877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L11877-L11896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L11877-L11896) · [Before (L10538-L10541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10538-L10541)

```diff
- 
-       function Gd(ff) {
-         const tf = ff;
-         return tf.length >= 3 && 95 === tf.charCodeAt(0) && 95 === tf.charCodeAt(1) && 95 === tf.charCodeAt(2) ? tf.substr(1) : tf
+     }), br.scrollMargins = BH, br.darkTheme = hr, br.cspNonce = Kx.s.define({
+       combine: xx => xx.length ? xx[0] : ""
+     }), br.contentAttributes = sE, br.editorAttributes = CE, br.lineWrapping = br.contentAttributes.of({
+       class: "cm-lineWrapping"
+     }), br.announce = Kx.L.define();
+     const Qr = 4096,
+       nr = {};
+     class wr {
+       constructor(xx, Ex, Hx, Kx, rx, vx) {
+         this.from = xx, this.to = Ex, this.dir = Hx, this.isolates = Kx, this.fresh = rx, this.order = vx
+       }
+       static update(xx, Ex) {
+         if (Ex.empty && !xx.some((xx => xx.fresh))) return xx;
+         let Hx = [],
+           Kx = xx.length ? xx[xx.length - 1].dir : cE.LTR;
+         for (let rx = Math.max(0, xx.length - 10); rx < xx.length; rx++) {
+ ... (4 more added lines; see GitHub link above)
```

#### 446. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10543-L10545` → after: `L11898-L12036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R11898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L11898-L12036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L11898-L12036) · [Before (L10543-L10545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10543-L10545)

```diff
- 
-       function Zd(ff) {
-         return Gd(ff.escapedText)
+     }
+ 
+     function Dr(xx, Ex, Hx) {
+       for (let Kx = xx.state.facet(Ex), rx = Kx.length - 1; rx >= 0; rx--) {
+         let Ex = Kx[rx],
+           vx = "function" == typeof Ex ? Ex(xx) : Ex;
+         vx && Ax(vx, Hx)
+       }
+       return Hx
+     }
+     const Fr = tx.mac ? "mac" : tx.windows ? "win" : tx.linux ? "linux" : "key";
+ 
+     function Xr(xx, Ex, Hx) {
+       return Ex.altKey && (xx = "Alt-" + xx), Ex.ctrlKey && (xx = "Ctrl-" + xx), Ex.metaKey && (xx = "Meta-" + xx), !1 !== Hx && Ex.shiftKey && (xx = "Shift-" + xx), xx
+     }
+     const qr = Kx.w.default(br.domEventHandlers({
+ ... (123 more added lines; see GitHub link above)
```

#### 447. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10547-L10550` → after: `L12038-L12040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R12038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L12038-L12040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L12038-L12040) · [Before (L10547-L10550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10547-L10550)

```diff
- 
-       function xd(ff) {
-         const tf = HE(ff.escapedText);
-         return tf ? dI(tf, TU) : void 0
+       draw() {
+         let xx = document.createElement("div");
+         return xx.className = this.className, this.adjust(xx), xx
```

#### 448. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10552-L10554` → after: `L12042-L12043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R12042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L12042-L12043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L12042-L12043) · [Before (L10552-L10554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10552-L10554)

```diff
- 
-       function Md(ff) {
-         return ff.valueDeclaration && ls(ff.valueDeclaration) ? Zd(ff.valueDeclaration.name) : Gd(ff.escapedName)
+       update(xx, Ex) {
+         return Ex.className == this.className && (this.adjust(xx), !0)
```

#### 449. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10556-L10580` → after: `L12045-L12046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R12045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L12045-L12046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L12045-L12046) · [Before (L10556-L10580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10556-L10580)

```diff
- 
-       function Wd(ff) {
-         const tf = ff.parent.parent;
-         if (tf) {
-           if (MD(tf)) return qd(tf);
-           switch (tf.kind) {
-             case 244:
-               if (tf.declarationList && tf.declarationList.declarations[0]) return qd(tf.declarationList.declarations[0]);
-               break;
-             case 245:
-               let ff = tf.expression;
-               switch (227 === ff.kind && 64 === ff.operatorToken.kind && (ff = ff.left), ff.kind) {
-                 case 212:
-                   return ff.name;
-                 case 213:
-                   const tf = ff.argumentExpression;
- ... (9 more removed lines; see GitHub link above)
+       adjust(xx) {
+         xx.style.left = this.left + "px", xx.style.top = this.top + "px", null != this.width && (xx.style.width = this.width + "px"), xx.style.height = this.height + "px"
```

#### 450. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10582-L10585` → after: `L12048-L12049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R12048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L12048-L12049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L12048-L12049) · [Before (L10582-L10585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10582-L10585)

```diff
- 
-       function qd(ff) {
-         const tf = fc(ff);
-         return tf && BA(tf) ? tf : void 0
+       eq(xx) {
+         return this.left == xx.left && this.top == xx.top && this.width == xx.width && this.height == xx.height && this.className == xx.className
```

#### 451. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10588-L10590` → after: `L12084-L12086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R12084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L12084-L12086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L12084-L12086) · [Before (L10588-L10590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10588-L10590)

```diff
-       function gd(ff, tf) {
-         return !(!Fd(ff) || !BA(ff.name) || Zd(ff.name) !== Zd(tf)) || !(!oV(ff) || !gf(ff.declarationList.declarations, (ff => gd(ff, tf))))
-       }
+           function Sx(xx, Hx, Kx, rx) {
+             return new Jr(Ex, xx - fx.left, Hx - fx.top, Math.max(0, Kx - xx), rx - Hx)
+           }
```

#### 452. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10592-L10594` → after: `L12088-L12096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R12088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L12088-L12096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L12088-L12096) · [Before (L10592-L10594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10592-L10594)

```diff
-       function pd(ff) {
-         return ff.name || Wd(ff)
-       }
+           function dx(xx) {
+             let {
+               top: Ex,
+               bottom: Hx,
+               horizontal: Kx
+             } = xx, rx = [];
+             for (let vx = 0; vx < Kx.length; vx += 2) rx.push(Sx(Kx[vx], Ex, Kx[vx + 1], Hx));
+             return rx
+           }
```

#### 453. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10596-L10598` → after: `L12098-L12101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R12098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L12098-L12101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L12098-L12101) · [Before (L10596-L10598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10596-L10598)

```diff
-       function Fd(ff) {
-         return !!ff.name
-       }
+           function Gx(Ex, Hx, Kx) {
+             let rx = 1e9,
+               Bx = -1e9,
+               ox = [];
```

#### 454. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10600-L10626` → after: `L12103-L12125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R12103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L12103-L12125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L12103-L12125) · [Before (L10600-L10626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10600-L10626)

```diff
-       function Hd(ff) {
-         switch (ff.kind) {
-           case 80:
-             return ff;
-           case 349:
-           case 342: {
-             const {
-               name: tf
-             } = ff;
-             if (167 === tf.kind) return tf.right;
-             break
-           }
-           case 214:
-           case 227: {
-             const tf = ff;
-             switch (qC(tf)) {
- ... (11 more removed lines; see GitHub link above)
+             function fx(Ex, Hx, fx, cx, Tx) {
+               let Px = xx.coordsAtPos(Ex, Ex == Kx.to ? -2 : 2),
+                 Zx = xx.coordsAtPos(fx, fx == Kx.from ? 2 : -2);
+               Px && Zx && (rx = Math.min(Px.top, Zx.top, rx), Bx = Math.max(Px.bottom, Zx.bottom, Bx), Tx == cE.LTR ? ox.push(vx && Hx ? px : Px.left, vx && cx ? hx : Zx.right) : ox.push(!vx && cx ? px : Zx.left, !vx && Hx ? hx : Px.right))
+             }
+             let cx = null !== Ex && void 0 !== Ex ? Ex : Kx.from,
+               Tx = null !== Hx && void 0 !== Hx ? Hx : Kx.to;
+             for (let vx of xx.crx)
+               if (vx.to > cx && vx.from < Tx)
+                 for (let Kx = Math.max(vx.from, cx), rx = Math.min(vx.to, Tx);;) {
+                   let vx = xx.state.doc.lineAt(Kx);
+                   for (let Bx of xx.bidiSpans(vx)) {
+                     let xx = Bx.from + vx.from,
+                       ox = Bx.to + vx.from;
+                     if (xx >= rx) break;
+                     ox > Kx && fx(Math.max(xx, Kx), null == Ex && xx <= cx, Math.min(ox, rx), null == Hx && ox >= Tx, Bx.dir)
+ ... (7 more added lines; see GitHub link above)
```

#### 455. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10629-L10637` → after: `L12128-L12135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R12128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L12128-L12135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L12128-L12135) · [Before (L10629-L10637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10629-L10637)

```diff
-           case 347:
-             return pd(ff);
-           case 341:
-             return Wd(ff);
-           case 278: {
-             const {
-               expression: tf
-             } = ff;
-             return BA(tf) ? tf : void 0
+ 
+           function ux(xx, Ex) {
+             let Hx = ox.top + (Ex ? xx.top : xx.bottom);
+             return {
+               top: Hx,
+               bottom: Hx,
+               horizontal: []
+             }
```

#### 456. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10639-L10643` → after: `L12137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R12137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L12137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L12137) · [Before (L10639-L10643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10639-L10643)

```diff
-           case 213:
-             const tf = ff;
-             if (fw(tf)) return tf.argumentExpression
-         }
-         return ff.name
+         }(xx, Ex, Hx)
```

#### 457. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10646-L10647` → after: `L12141-L12145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R12141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L12141-L12145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L12141-L12145) · [Before (L10646-L10647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10646-L10647)

```diff
-       function fc(ff) {
-         if (void 0 !== ff) return Hd(ff) || (ZS(ff) || xS(ff) || bV(ff) ? tc(ff) : void 0)
+     function er(xx) {
+       let Ex = xx.scrollDOM.getBoundingClientRect();
+       return {
+         left: (xx.textDirection == cE.LTR ? Ex.left : Ex.right - xx.scrollDOM.clientWidth * xx.scaleX) - xx.scrollDOM.scrollLeft * xx.scaleX,
+         top: Ex.top - xx.scrollDOM.scrollTop * xx.scaleY
```

#### 458. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10650-L10657` → after: `L12149-L12164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R12149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L12149-L12164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L12149-L12164) · [Before (L10650-L10657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10650-L10657)

```diff
-       function tc(ff) {
-         if (ff.parent) {
-           if (Aj(ff.parent) || VS(ff.parent)) return ff.parent.name;
-           if (FS(ff.parent) && ff === ff.parent.right) {
-             if (BA(ff.parent.left)) return ff.parent.left;
-             if (YO(ff.parent.left)) return bw(ff.parent.left)
-           } else if (RV(ff.parent) && BA(ff.parent.name)) return ff.parent.name
-         }
+     function mr(xx, Ex, Hx, Kx) {
+       let rx = xx.coordsAtPos(Ex, 2 * Hx);
+       if (!rx) return Kx;
+       let vx = xx.dom.getBoundingClientRect(),
+         Bx = (rx.top + rx.bottom) / 2,
+         ox = xx.posAtCoords({
+           x: vx.left + 1,
+           y: Bx
+         }),
+         fx = xx.posAtCoords({
+           x: vx.right - 1,
+           y: Bx
+         });
+       return null == ox || null == fx ? Kx : {
+         from: Math.max(Kx.from, Math.min(ox, fx)),
+         to: Math.min(Kx.to, Math.max(ox, fx))
```

#### 459. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10659-L10661` → after: `L12166-L12172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R12166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L12166-L12172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L12166-L12172) · [Before (L10659-L10661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10659-L10661)

```diff
- 
-       function Ic(ff) {
-         if (mr(ff)) return Qf(ff.modifiers, WA)
+     }
+     class Lr {
+       constructor(xx, Ex) {
+         this.view = xx, this.layer = Ex, this.drawn = [], this.scaleX = 1, this.scaleY = 1, this.measureReq = {
+           read: this.measure.bind(this),
+           write: this.draw.bind(this)
+         }, this.dom = xx.scrollDOM.appendChild(document.createElement("div")), this.dom.classList.add("cm-layer"), Ex.above && this.dom.classList.add("cm-layer-above"), Ex.class && this.dom.classList.add(Ex.class), this.scale(), this.dom.setAttribute("aria-hidden", "true"), this. … [truncated]
```

#### 460. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10663-L10665` → after: `L12174-L12175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R12174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L12174-L12175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L12174-L12175) · [Before (L10663-L10665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10663-L10665)

```diff
- 
-       function bc(ff) {
-         if (Yr(ff, 98303)) return Qf(ff.modifiers, Ss)
+       update(xx) {
+         xx.startState.facet(Or) != xx.state.facet(Or) && this.setOrder(xx.state), (this.layer.update(xx, this.dom) || xx.geometryChanged) && (this.scale(), xx.view.requestMeasure(this.measureReq))
```

#### 461. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10667-L10677` → after: `L12177-L12206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R12177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L12177-L12206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L12177-L12206) · [Before (L10667-L10677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10667-L10677)

```diff
- 
-       function ec(ff, tf) {
-         if (ff.name) {
-           if (BA(ff.name)) {
-             const If = ff.name.escapedText;
-             return jc(ff.parent, tf).filter((ff => uR(ff) && BA(ff.name) && ff.name.escapedText === If))
-           } {
-             const If = ff.parent.parameters.indexOf(ff);
-             Jb.assert(If > -1, "Parameters should always be in their parents' parameter list");
-             const bf = jc(ff.parent, tf).filter(uR);
-             if (If < bf.length) return [bf[If]]
+       docViewUpdate(xx) {
+         !1 !== this.layer.updateOnDocViewUpdate && xx.requestMeasure(this.measureReq)
+       }
+       setOrder(xx) {
+         let Ex = 0,
+           Hx = xx.facet(Or);
+         for (; Ex < Hx.length && Hx[Ex] != this.layer;) Ex++;
+         this.dom.style.zIndex = String((this.layer.above ? 150 : -1) - Ex)
+       }
+       measure() {
+         return this.layer.markers(this.view)
+       }
+       scale() {
+         let {
+           scaleX: xx,
+           scaleY: Ex
+ ... (14 more added lines; see GitHub link above)
```

#### 462. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10682-L10684` → after: `L12211-L12212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R12211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L12211-L12212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L12211-L12212) · [Before (L10682-L10684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10682-L10684)

```diff
- 
-       function Lc(ff) {
-         return ec(ff, !1)
+       destroy() {
+         this.layer.destroy && this.layer.destroy(this.dom, this.view), this.dom.remove()
```

#### 463. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10687-L10689` → after: `L12217-L12372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R12217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L12217-L12372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L12217-L12372) · [Before (L10687-L10689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10687-L10689)

```diff
-       function nc(ff) {
-         return ec(ff, !0)
-       }
+     function Wr(xx) {
+       return [zE.define((Ex => new Lr(Ex, xx))), Or.of(xx)]
+     }
+     const ir = Kx.s.define({
+       combine: xx => (0, Kx.bb)(xx, {
+         cursorBlinkRate: 1200,
+         drawRangeCursor: !0,
+         iosSelectionHandles: !0
+       }, {
+         cursorBlinkRate: (xx, Ex) => Math.min(xx, Ex),
+         drawRangeCursor: (xx, Ex) => xx || Ex
+       })
+     });
+ 
+     function zr() {
+       let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+ ... (140 more added lines; see GitHub link above)
```

#### 464. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10691-L10693` → after: `L12374-L12403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R12374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L12374-L12403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L12374-L12403) · [Before (L10691-L10693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10691-L10693)

```diff
-       function Ec(ff, tf) {
-         const If = ff.name.escapedText;
-         return jc(ff.parent, tf).filter((ff => wR(ff) && ff.typeParameters.some((ff => ff.name.escapedText === If))))
+     function vv() {
+       return [Kv, rv]
+     }
+ 
+     function Bv(xx, Ex, Hx, Kx, rx) {
+       Ex.lastIndex = 0;
+       for (let vx, Bx = xx.iterRange(Hx, Kx), ox = Hx; !Bx.next().done; ox += Bx.value.length)
+         if (!Bx.lineBreak)
+           for (; vx = Ex.exec(Bx.value);) rx(ox + vx.index, vx)
+     }
+     class ov {
+       constructor(xx) {
+         const {
+           regexp: Ex,
+           decoration: Hx,
+           decorate: Kx,
+ ... (14 more added lines; see GitHub link above)
```

#### 465. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10695-L10697` → after: `L12405-L12427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R12405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L12405-L12427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L12405-L12427) · [Before (L10695-L10697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10695-L10697)

```diff
- 
-       function ac(ff) {
-         return Ec(ff, !1)
+       createDeco(xx) {
+         let Ex = new Kx.A,
+           Hx = Ex.add.bind(Ex);
+         for (let {
+             from: Kx,
+             to: rx
+           }
+           of
+           function(xx, Ex) {
+             let Hx = xx.crx;
+             if (1 == Hx.length && Hx[0].from == xx.viewport.from && Hx[0].to == xx.viewport.to) return Hx;
+             let Kx = [];
+             for (let {
+                 from: rx,
+                 to: vx
+               }
+ ... (7 more added lines; see GitHub link above)
```

#### 466. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10699-L10701` → after: `L12429-L12470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R12429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L12429-L12470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L12429-L12470) · [Before (L10699-L10701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10699-L10701)

```diff
- 
-       function dc(ff) {
-         return Ec(ff, !0)
+       updateDeco(xx, Ex) {
+         let Hx = 1e9,
+           Kx = -1;
+         return xx.docChanged && xx.changes.iterChanges(((Ex, rx, vx, Bx) => {
+           Bx >= xx.view.viewport.from && vx <= xx.view.viewport.to && (Hx = Math.min(vx, Hx), Kx = Math.max(Bx, Kx))
+         })), xx.viewportMoved || Kx - Hx > 1e3 ? this.createDeco(xx.view) : Kx > -1 ? this.updateRange(xx.view, Ex.map(xx.changes), Hx, Kx) : Ex
+       }
+       updateRange(xx, Ex, Hx, Kx) {
+         for (let rx of xx.crx) {
+           let vx = Math.max(rx.from, Hx),
+             Bx = Math.min(rx.to, Kx);
+           if (Bx >= vx) {
+             let Hx = xx.state.doc.lineAt(vx),
+               Kx = Hx.to < Bx ? xx.state.doc.lineAt(Bx) : Hx,
+               ox = Math.max(rx.from, Hx.from),
+               fx = Math.min(rx.to, Kx.to);
+ ... (26 more added lines; see GitHub link above)
```

#### 467. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10703-L10705` → after: `L12472-L12513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R12472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L12472-L12513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L12472-L12513) · [Before (L10703-L10705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10703-L10705)

```diff
- 
-       function cc(ff) {
-         return !!Pc(ff, uR)
+     }
+     const fv = null != /x/.unicode ? "gu" : "g",
+       cv = new RegExp("[\0-\b\n-\x1f\x7f-\x9f\xad\u061c\u200b\u200e\u200f\u2028\u2029\u202d\u202e\u2066\u2067\u2069\ufeff\ufff9-\ufffc]", fv),
+       Tv = {
+         0: "null",
+         7: "bell",
+         8: "backspace",
+         10: "newline",
+         11: "vertical tab",
+         13: "carriage return",
+         27: "escape",
+         8203: "zero width space",
+         8204: "zero width non-joiner",
+         8205: "zero width joiner",
+         8206: "left-to-right mark",
+         8207: "right-to-left mark",
+ ... (26 more added lines; see GitHub link above)
```

#### 468. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10708-L10709` → after: `L12517-L12569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R12517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L12517-L12569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L12517-L12569) · [Before (L10708-L10709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10708-L10709)

```diff
-       function sc(ff) {
-         return Pc(ff, tR)
+     function Pv() {
+       let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+       return [hv.of(xx), Zv || (Zv = zE.fromClass(class {
+         constructor(xx) {
+           this.view = xx, this.mK = Xx.none, this.decorationCache = Object.create(null), this.decorator = this.makeDecorator(xx.state.facet(hv)), this.mK = this.decorator.createDeco(xx)
+         }
+         makeDecorator(xx) {
+           return new ov({
+             regexp: xx.specialChars,
+             decoration: (Ex, Hx, rx) => {
+               let {
+                 doc: vx
+               } = Hx.state, Bx = (0, Kx.Y)(Ex[0], 0);
+               if (9 == Bx) {
+                 let xx = vx.lineAt(rx),
+                   Ex = Hx.state.tabSize,
+ ... (37 more added lines; see GitHub link above)
```

#### 469. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10711-L10713` → after: `L12571-L12572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R12571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L12571-L12572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L12571-L12572) · [Before (L10711-L10713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10711-L10713)

```diff
- 
-       function Dc(ff) {
-         return yc(ff, TR)
+       ignoreEvent() {
+         return !1
```

#### 470. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10715-L10717` → after: `L12574-L12577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R12574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L12574-L12577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L12574-L12577) · [Before (L10715-L10717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10715-L10717)

```diff
- 
-       function zc(ff) {
-         return Pc(ff, bR)
+     }
+     class Yv extends Dx {
+       constructor(xx) {
+         super(), this.width = xx
```

#### 471. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10719-L10721` → after: `L12579-L12580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R12579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L12579-L12580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L12579-L12580) · [Before (L10719-L10721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10719-L10721)

```diff
- 
-       function uc(ff) {
-         return Pc(ff, LR)
+       eq(xx) {
+         return xx.width == this.width
```

#### 472. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10723-L10725` → after: `L12582-L12584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R12582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L12582-L12584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L12582-L12584) · [Before (L10723-L10725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10723-L10725)

```diff
- 
-       function Xc(ff) {
-         return Pc(ff, LR, !0)
+       toDOM() {
+         let xx = document.createElement("span");
+         return xx.textContent = "\t", xx.className = "cm-tab", xx.style.width = this.width + "px", xx
```

#### 473. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10727-L10729` → after: `L12586-L12587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R12586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L12586-L12587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L12586-L12587) · [Before (L10727-L10729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10727-L10729)

```diff
- 
-       function oc(ff) {
-         return Pc(ff, nR)
+       ignoreEvent() {
+         return !1
```

#### 474. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10732-L10733` → after: `L12591-L12635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R12591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L12591-L12635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L12591-L12635) · [Before (L10732-L10733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10732-L10733)

```diff
-       function Cc(ff) {
-         return Pc(ff, nR, !0)
+     function Sv() {
+       return Gv
+     }
+     const dv = Xx.line({
+         class: "cm-activeLine"
+       }),
+       Gv = zE.fromClass(class {
+         constructor(xx) {
+           this.mK = this.getDeco(xx)
+         }
+         update(xx) {
+           (xx.docChanged || xx.selectionSet) && (this.mK = this.getDeco(xx.view))
+         }
+         getDeco(xx) {
+           let Ex = -1,
+             Hx = [];
+ ... (29 more added lines; see GitHub link above)
```

#### 475. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10735-L10737` → after: `L12637-L12638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R12637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L12637-L12638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L12637-L12638) · [Before (L10735-L10737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10735-L10737)

```diff
- 
-       function wc(ff) {
-         return Pc(ff, ER)
+       ignoreEvent() {
+         return !1
```

#### 476. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10740-L10762` → after: `L12642-L12741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R12642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L12642-L12741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L12642-L12741) · [Before (L10740-L10762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10740-L10762)

```diff
-       function Uc(ff) {
-         return Pc(ff, ER, !0)
-       }
- 
-       function Jc(ff) {
-         return Pc(ff, aR)
-       }
- 
-       function rc(ff) {
-         return Pc(ff, aR, !0)
-       }
- 
-       function Tc(ff) {
-         return Pc(ff, dR, !0)
-       }
- 
- ... (7 more removed lines; see GitHub link above)
+     function av(xx) {
+       let Ex = zE.fromClass(class {
+         constructor(Ex) {
+           this.view = Ex, this.placeholder = xx ? Xx.set([Xx.widget({
+             widget: new uv(xx),
+             side: 1
+           }).range(0)]) : Xx.none
+         }
+         get mK() {
+           return this.view.state.doc.length ? Xx.none : this.placeholder
+         }
+       }, {
+         mK: xx => xx.mK
+       });
+       return "string" == typeof xx ? [Ex, br.contentAttributes.of({
+         "aria-placeholder": xx
+ ... (84 more added lines; see GitHub link above)
```

#### 477. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10764-L10765` → after: `L12743-L12804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R12743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L12743-L12804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L12743-L12804) · [Before (L10764-L10765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10764-L10765)

```diff
-       function Kc(ff) {
-         return Pc(ff, zR)
+     function wv() {
+       let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
+         [Ex, Hx] = Qv[xx.key || "Alt"],
+         Kx = zE.fromClass(class {
+           constructor(xx) {
+             this.view = xx, this.isDown = !1
+           }
+           set(xx) {
+             this.isDown != xx && (this.isDown = xx, this.view.update([]))
+           }
+         }, {
+           eventObservers: {
+             keydown(xx) {
+               this.set(xx.keyCode == Ex || Hx(xx))
+             },
+             keyup(xx) {
+ ... (46 more added lines; see GitHub link above)
```

#### 478. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10768-L10769` → after: `L12808-L12814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R12808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L12808-L12814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L12808-L12814) · [Before (L10768-L10769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10768-L10769)

```diff
-       function lc(ff) {
-         return Pc(ff, oR)
+     function Xv(xx) {
+       let Ex = xx.dom.ownerDocument.documentElement;
+       return {
+         top: 0,
+         left: 0,
+         bottom: Ex.clientHeight,
+         right: Ex.clientWidth
```

#### 479. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10772-L10773` → after: `L13006-L13084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R13006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L13006-L13084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L13006-L13084) · [Before (L10772-L10773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10772-L10773)

```diff
-       function Bc(ff) {
-         return Pc(ff, XR)
+     function Iv(xx, Ex) {
+       let Hx = parseInt(xx.style.left, 10);
+       (isNaN(Hx) || Math.abs(Ex - Hx) > 1) && (xx.style.left = Ex + "px")
+     }
+     const lv = br.baseTheme({
+         ".cm-tooltip": {
+           zIndex: 500,
+           boxSizing: "border-box"
+         },
+         "&light .cm-tooltip": {
+           border: "1px solid #bbb",
+           backgroundColor: "#f5f5f5"
+         },
+         "&light .cm-tooltip-section:not(:first-child)": {
+           borderTop: "1px solid #bbb"
+         },
+ ... (63 more added lines; see GitHub link above)
```

#### 480. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10775-L10777` → after: `L13086-L13087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R13086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L13086-L13087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L13086-L13087) · [Before (L10775-L10777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10775-L10777)

```diff
- 
-       function Qc(ff) {
-         return Pc(ff, wR)
+       constructor(xx) {
+         this.view = xx, this.mounted = !1, this.dom = document.createElement("div"), this.dom.classList.add("cm-tooltip-hover"), this.manager = new Fv(xx, kv, ((xx, Ex) => this.createHostedView(xx, Ex)), (xx => xx.dom.remove()))
```

#### 481. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10779-L10781` → after: `L13089-L13091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R13089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L13089-L13091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L13089-L13091) · [Before (L10779-L10781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10779-L10781)

```diff
- 
-       function Yc(ff) {
-         return Pc(ff, OR)
+       createHostedView(xx, Ex) {
+         let Hx = xx.create(this.view);
+         return Hx.dom.classList.add("cm-tooltip-section"), this.dom.insertBefore(Hx.dom, Ex ? Ex.dom.nextSibling : this.dom.firstChild), this.mounted && Hx.mount && Hx.mount(this.view), Hx
```

#### 482. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10783-L10786` → after: `L13093-L13095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R13093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L13093-L13095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L13093-L13095) · [Before (L10783-L10786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10783-L10786)

```diff
- 
-       function Ac(ff) {
-         const tf = Pc(ff, CR);
-         if (tf && tf.typeExpression && tf.typeExpression.type) return tf
+       mount(xx) {
+         for (let Ex of this.manager.tooltipViews) Ex.mount && Ex.mount(xx);
+         this.mounted = !0
```

#### 483. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10788-L10791` → after: `L13097-L13098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R13097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L13097-L13098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L13097-L13098) · [Before (L10788-L10791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10788-L10791)

```diff
- 
-       function Sc(ff) {
-         let tf = Pc(ff, CR);
-         return !tf && MA(ff) && (tf = rf(Lc(ff), (ff => !!ff.typeExpression))), tf && tf.typeExpression && tf.typeExpression.type
+       positioned(xx) {
+         for (let Ex of this.manager.tooltipViews) Ex.positioned && Ex.positioned(xx)
```

#### 484. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10793-L10805` → after: `L13100-L13101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R13100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L13100-L13101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L13100-L13101) · [Before (L10793-L10805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10793-L10805)

```diff
- 
-       function Vc(ff) {
-         const tf = Bc(ff);
-         if (tf && tf.typeExpression) return tf.typeExpression.type;
-         const If = Ac(ff);
-         if (If && If.typeExpression) {
-           const ff = If.typeExpression.type;
-           if (sS(ff)) {
-             const tf = rf(ff.members, bS);
-             return tf && tf.type
-           }
-           if (aS(ff) || qj(ff)) return ff.type
-         }
+       update(xx) {
+         this.manager.update(xx)
```

#### 485. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10807-L10808` → after: `L13103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R13103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L13103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L13103) · [Before (L10807-L10808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10807-L10808)

```diff
- 
-       function jc(ff, tf) {
+       destroy() {
```

#### 486. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10810-L10814` → after: `L13105-L13113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R13105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L13105-L13113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L13105-L13113) · [Before (L10810-L10814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10810-L10814)

```diff
-         if (!Aw(ff)) return df;
-         let bf = null == (If = ff.jsDoc) ? void 0 : If.jsDocCache;
-         if (void 0 === bf || tf) {
-           const If = Sw(ff, tf);
-           Jb.assert(If.length < 2 || If[0] !== If[1]), bf = Pf(If, (ff => Fj(ff) ? ff.tags : ff)), tf || (ff.jsDoc ?? (ff.jsDoc = []), ff.jsDoc.jsDocCache = bf)
+         for (let Ex of this.manager.tooltipViews) null === (xx = Ex.destroy) || void 0 === xx || xx.call(Ex)
+       }
+       passProp(xx) {
+         let Ex;
+         for (let Hx of this.manager.tooltipViews) {
+           let Kx = Hx[xx];
+           if (void 0 !== Kx)
+             if (void 0 === Ex) Ex = Kx;
+             else if (Ex !== Kx) return
```

#### 487. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10818-L10820` → after: `L13117-L13118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R13117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L13117-L13118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L13117-L13118) · [Before (L10818-L10820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10818-L10820)

```diff
- 
-       function Rc(ff) {
-         return jc(ff, !1)
+       get offset() {
+         return this.passProp("offset")
```

#### 488. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10822-L10824` → after: `L13120-L13121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R13120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L13120-L13121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L13120-L13121) · [Before (L10822-L10824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10822-L10824)

```diff
- 
-       function Pc(ff, tf, If) {
-         return rf(jc(ff, If), tf)
+       get getCoords() {
+         return this.passProp("getCoords")
```

#### 489. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10826-L10828` → after: `L13123-L13124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R13123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L13123-L13124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L13123-L13124) · [Before (L10826-L10828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10826-L10828)

```diff
- 
-       function yc(ff, tf) {
-         return Rc(ff).filter(tf)
+       get overlap() {
+         return this.passProp("overlap")
```

#### 490. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10830-L10832` → after: `L13126-L13127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R13126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L13126-L13127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L13126-L13127) · [Before (L10830-L10832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10830-L10832)

```diff
- 
-       function mc(ff, tf) {
-         return Rc(ff).filter((ff => ff.kind === tf))
+       get resize() {
+         return this.passProp("resize")
```

#### 491. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10834-L10841` → after: `L13129-L13192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R13129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L13129-L13192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L13129-L13192) · [Before (L10834-L10841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10834-L10841)

```diff
- 
-       function hc(ff) {
-         return "string" === typeof ff ? ff : null == ff ? void 0 : ff.map((ff => 322 === ff.kind ? ff.text : function(ff) {
-           const tf = 325 === ff.kind ? "link" : 326 === ff.kind ? "linkcode" : "linkplain",
-             If = ff.name ? kX(ff.name) : "",
-             bf = ff.name && ("" === ff.text || ff.text.startsWith("://")) ? "" : " ";
-           return `{@${tf} ${If}${bf}${ff.text}}`
-         }(ff))).join("")
+     }
+     const Jv = Uv.compute([kv], (xx => {
+       let Ex = xx.facet(kv);
+       return 0 === Ex.length ? null : {
+         pos: Math.min(...Ex.map((xx => xx.pos))),
+         end: Math.max(...Ex.map((xx => {
+           var Ex;
+           return null !== (Ex = xx.end) && void 0 !== Ex ? Ex : xx.pos
+         }))),
+         create: Mv.create,
+         above: Ex[0].above,
+         arrow: Ex.some((xx => xx.arrow))
+       }
+     }));
+     class ev {
+       constructor(xx, Ex, Hx, Kx, rx) {
+ ... (48 more added lines; see GitHub link above)
```

#### 492. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10843-L10850` → after: `L13194-L13238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R13194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L13194-L13238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L13194-L13238) · [Before (L10843-L10850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10843-L10850)

```diff
- 
-       function vc(ff) {
-         if (fR(ff)) {
-           if (cR(ff.parent)) {
-             const tf = Nw(ff.parent);
-             if (tf && Df(tf.tags)) return Pf(tf.tags, (ff => wR(ff) ? ff.typeParameters : void 0))
-           }
-           return df
+       get tooltip() {
+         let xx = this.view.plugin(Vv),
+           Ex = xx ? xx.manager.tooltips.findIndex((xx => xx.create == Mv.create)) : -1;
+         return Ex > -1 ? xx.manager.tooltipViews[Ex] : null
+       }
+       mousemove(xx) {
+         var Ex, Hx;
+         this.lastMove = {
+           x: xx.clientX,
+           y: xx.clientY,
+           target: xx.target,
+           time: Date.now()
+         }, this.hoverTimeout < 0 && (this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime));
+         let {
+           active: Kx,
+           tooltip: rx
+ ... (29 more added lines; see GitHub link above)
```

#### 493. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10852-L10859` → after: `L13240-L13252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R13240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L13240-L13252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L13240-L13252) · [Before (L10852-L10859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10852-L10859)

```diff
-         if (Ow(ff)) return Jb.assert(321 === ff.parent.kind), Pf(ff.parent.tags, (ff => wR(ff) ? ff.typeParameters : void 0));
-         if (ff.typeParameters) return ff.typeParameters;
-         if (TP(ff) && ff.typeParameters) return ff.typeParameters;
-         if (TC(ff)) {
-           const tf = wr(ff);
-           if (tf.length) return tf;
-           const If = Sc(ff);
-           if (If && aS(If) && If.typeParameters) return If.typeParameters
+       }
+       mouseleave(xx) {
+         clearTimeout(this.hoverTimeout), this.hoverTimeout = -1;
+         let {
+           active: Ex
+         } = this;
+         if (Ex.length) {
+           let {
+             tooltip: Ex
+           } = this;
+           Ex && Ex.dom.contains(xx.relatedTarget) ? this.watchTooltipLeave(Ex.dom) : this.view.dispatch({
+             effects: this.setHover.of([])
+           })
```

#### 494. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10863-L10865` → after: `L13255-L13261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R13255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L13255-L13261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L13255-L13261) · [Before (L10863-L10865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10863-L10865)

```diff
- 
-       function Nc(ff) {
-         return ff.constraint ? ff.constraint : wR(ff.parent) && ff === ff.parent.typeParameters[0] ? ff.parent.constraint : void 0
+       watchTooltipLeave(xx) {
+         let Ex = Hx => {
+           xx.removeEventListener("mouseleave", Ex), this.active.length && !this.view.dom.contains(Hx.relatedTarget) && this.view.dispatch({
+             effects: this.setHover.of([])
+           })
+         };
+         xx.addEventListener("mouseleave", Ex)
```

#### 495. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10867-L10869` → after: `L13263-L13264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R13263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L13263-L13264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L13263-L13264) · [Before (L10867-L10869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10867-L10869)

```diff
- 
-       function Gc(ff) {
-         return 80 === ff.kind || 81 === ff.kind
+       destroy() {
+         clearTimeout(this.hoverTimeout), clearTimeout(this.restartTimeout), this.view.dom.removeEventListener("mouseleave", this.mouseleave), this.view.dom.removeEventListener("mousemove", this.mousemove)
```

#### 496. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10872-L10873` → after: `L13269-L13344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R13269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L13269-L13344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L13269-L13344) · [Before (L10872-L10873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10872-L10873)

```diff
-       function Zc(ff) {
-         return 179 === ff.kind || 178 === ff.kind
+     function Lv(xx) {
+       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+         Hx = Kx.L.define(),
+         rx = Kx.P.define({
+           create: () => [],
+           update(xx, rx) {
+             if (xx.length && (Ex.hideOnChange && (rx.docChanged || rx.selection) ? xx = [] : Ex.hideOn && (xx = xx.filter((xx => !Ex.hideOn(rx, xx)))), rx.docChanged)) {
+               let Ex = [];
+               for (let Hx of xx) {
+                 let xx = rx.changes.mapPos(Hx.pos, -1, Kx.v.TrackDel);
+                 if (null != xx) {
+                   let Kx = Object.assign(Object.create(null), Hx);
+                   Kx.pos = xx, null != Kx.end && (Kx.end = rx.changes.mapPos(Kx.end)), Ex.push(Kx)
+                 }
+               }
+               xx = Ex
+ ... (60 more added lines; see GitHub link above)
```

#### 497. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10875-L10877` → after: `L13346-L13347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R13346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L13346-L13347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L13346-L13347) · [Before (L10875-L10877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10875-L10877)

```diff
- 
-       function xc(ff) {
-         return PS(ff) && !!(64 & ff.flags)
+       destroy() {
+         this.top.sync([]), this.bottom.sync([])
```

#### 498. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10880-L10881` → after: `L13431-L13457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R13431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L13431-L13457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L13431-L13457) · [Before (L10880-L10881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10880-L10881)

```diff
-       function ic(ff) {
-         return yS(ff) && !!(64 & ff.flags)
+           function Bx(Ex) {
+             vx.contains(vx.ownerDocument.activeElement) && xx.focus(), Hx(Ex)
+           }
+           return vx.classList.add("cm-dialog"), {
+             dom: vx,
+             top: Ex.top,
+             mount: () => {
+               if (Ex.focus) {
+                 let xx;
+                 xx = "string" == typeof Ex.focus ? Kx.querySelector(Ex.focus) : Kx.querySelector("input") || Kx.querySelector("button"), xx && "select" in xx ? xx.select() : xx && "focus" in xx && xx.focus()
+               }
+             }
+           }
+         }(xx, Ex, Hx);
+       xx.state.field(HB, !1) ? xx.dispatch({
+         effects: KB.of(vx)
+ ... (11 more added lines; see GitHub link above)
```

#### 499. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10883-L10885` → after: `L13459-L13472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R13459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L13459-L13472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L13459-L13472) · [Before (L10883-L10885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10883-L10885)

```diff
- 
-       function Mc(ff) {
-         return mS(ff) && !!(64 & ff.flags)
+     }
+     const HB = Kx.P.define({
+         create: () => [],
+         update(xx, Ex) {
+           for (let Hx of Ex.effects) Hx.is(KB) ? xx = [Hx.value].concat(xx) : Hx.is(rB) && (xx = xx.filter((xx => xx != Hx.value)));
+           return xx
+         },
+         provide: xx => xB.computeN([xx], (Ex => Ex.field(xx)))
+       }),
+       KB = Kx.L.define(),
+       rB = Kx.L.define();
+     class vB extends Kx.H {
+       compare(xx) {
+         return this == xx || this.constructor == xx.constructor && this.eq(xx)
```

#### 500. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10887-L10890` → after: `L13474-L13475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R13474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L13474-L13475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L13474-L13475) · [Before (L10887-L10890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10887-L10890)

```diff
- 
-       function Wc(ff) {
-         const tf = ff.kind;
-         return !!(64 & ff.flags) && (212 === tf || 213 === tf || 214 === tf || 236 === tf)
+       eq(xx) {
+         return !1
```

#### 501. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10893-L10894` → after: `L13497-L13574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R13497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L13497-L13574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L13497-L13574) · [Before (L10893-L10894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10893-L10894)

```diff
-       function qc(ff) {
-         return Wc(ff) && !aV(ff) && !!ff.questionDotToken
+     function TB(xx) {
+       return [hB(), cB.of({
+         ...fB,
+         ...xx
+       })]
+     }
+     const pB = Kx.s.define({
+       combine: xx => xx.some((xx => xx))
+     });
+ 
+     function hB(xx) {
+       let Ex = [PB];
+       return xx && !1 === xx.fixed && Ex.push(pB.of(!0)), Ex
+     }
+     const PB = zE.fromClass(class {
+       constructor(xx) {
+ ... (62 more added lines; see GitHub link above)
```

#### 502. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10897-L10899` → after: `L13596-L13598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R13596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L13596-L13598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L13596-L13598) · [Before (L10897-L10899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10897-L10899)

```diff
-       function gc(ff) {
-         return qc(ff.parent) && ff.parent.expression === ff
-       }
+     function ZB(xx) {
+       return Array.isArray(xx) ? xx : [xx]
+     }
```

#### 503. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10901-L10902` → after: `L13600-L13605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R13600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L13600-L13605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L13600-L13605) · [Before (L10901-L10902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10901-L10902)

```diff
-       function pc(ff) {
-         return !Wc(ff.parent) || qc(ff.parent) || ff !== ff.parent.expression
+     function jB(xx, Ex, Hx) {
+       for (; xx.value && xx.from <= Hx;) xx.from == Hx && Ex.push(xx.value), xx.next()
+     }
+     class YB {
+       constructor(xx, Ex, Hx) {
+         this.gutter = xx, this.height = Hx, this.i = 0, this.cursor = Kx.D.iter(xx.markers, Ex.from)
```

#### 504. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10904-L10906` → after: `L13607-L13655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R13607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L13607-L13655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L13607-L13655) · [Before (L10904-L10906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10904-L10906)

```diff
- 
-       function Fc(ff) {
-         return 227 === ff.kind && 61 === ff.operatorToken.kind
+       addElement(xx, Ex, Hx) {
+         let {
+           gutter: Kx
+         } = this, rx = (Ex.top - this.height) / xx.scaleY, vx = Ex.height / xx.scaleY;
+         if (this.i == Kx.elements.length) {
+           let Ex = new dB(xx, vx, rx, Hx);
+           Kx.elements.push(Ex), Kx.dom.appendChild(Ex.dom)
+         } else Kx.elements[this.i].update(xx, vx, rx, Hx);
+         this.height = Ex.bottom, this.i++
+       }
+       line(xx, Ex, Hx) {
+         let Kx = [];
+         jB(this.cursor, Kx, Ex.from), Hx.length && (Kx = Kx.concat(Hx));
+         let rx = this.gutter.config.lineMarker(xx, Ex, Kx);
+         rx && Kx.unshift(rx);
+         let vx = this.gutter;
+ ... (33 more added lines; see GitHub link above)
```

#### 505. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10908-L10910` → after: `L13657-L13664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R13657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L13657-L13664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L13657-L13664) · [Before (L10908-L10910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10908-L10910)

```diff
- 
-       function Hc(ff) {
-         return ES(ff) && BA(ff.typeName) && "const" === ff.typeName.escapedText && !ff.typeArguments
+       update(xx) {
+         let Ex = this.markers;
+         if (this.markers = ZB(this.config.markers(xx.view)), this.spacer && this.config.updateSpacer) {
+           let Ex = this.config.updateSpacer(this.spacer.markers[0], xx);
+           Ex != this.spacer.markers[0] && this.spacer.update(xx.view, 0, 0, [Ex])
+         }
+         let Hx = xx.view.viewport;
+         return !Kx.D.eq(this.markers, Ex, Hx.from, Hx.to) || !!this.config.lineMarkerChange && this.config.lineMarkerChange(xx)
```

#### 506. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10912-L10914` → after: `L13666-L13667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R13666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L13666-L13667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L13666-L13667) · [Before (L10912-L10914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10912-L10914)

```diff
- 
-       function fs(ff) {
-         return eP(ff, 8)
+       destroy() {
+         for (let xx of this.elements) xx.destroy()
```

#### 507. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10916-L10918` → after: `L13669-L13672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R13669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L13669-L13672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L13669-L13672) · [Before (L10916-L10918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10916-L10918)

```diff
- 
-       function ts(ff) {
-         return aV(ff) && !!(64 & ff.flags)
+     }
+     class dB {
+       constructor(xx, Ex, Hx, Kx) {
+         this.height = -1, this.above = 0, this.markers = [], this.dom = document.createElement("div"), this.dom.className = "cm-gutterElement", this.update(xx, Ex, Hx, Kx)
```

#### 508. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10920-L10922` → after: `L13674-L13681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R13674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L13674-L13681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L13674-L13681) · [Before (L10920-L10922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10920-L10922)

```diff
- 
-       function Is(ff) {
-         return 253 === ff.kind || 252 === ff.kind
+       update(xx, Ex, Hx, Kx) {
+         this.height != Ex && (this.height = Ex, this.dom.style.height = Ex + "px"), this.above != Hx && (this.dom.style.marginTop = (this.above = Hx) ? Hx + "px" : ""),
+           function(xx, Ex) {
+             if (xx.length != Ex.length) return !1;
+             for (let Hx = 0; Hx < xx.length; Hx++)
+               if (!xx[Hx].compare(Ex[Hx])) return !1;
+             return !0
+           }(this.markers, Kx) || this.setMarkers(xx, Kx)
```

#### 509. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10924-L10926` → after: `L13683-L13710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R13683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L13683-L13710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L13683-L13710) · [Before (L10924-L10926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10924-L10926)

```diff
- 
-       function bs(ff) {
-         return 281 === ff.kind || 280 === ff.kind
+       setMarkers(xx, Ex) {
+         let Hx = "cm-gutterElement",
+           Kx = this.dom.firstChild;
+         for (let rx = 0, vx = 0;;) {
+           let Bx = vx,
+             ox = rx < Ex.length ? Ex[rx++] : null,
+             fx = !1;
+           if (ox) {
+             let xx = ox.elementClass;
+             xx && (Hx += " " + xx);
+             for (let Ex = vx; Ex < this.markers.length; Ex++)
+               if (this.markers[Ex].compare(ox)) {
+                 Bx = Ex, fx = !0;
+                 break
+               }
+           } else Bx = this.markers.length;
+ ... (12 more added lines; see GitHub link above)
```

#### 510. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10928-L10930` → after: `L13712-L13713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R13712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L13712-L13713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L13712-L13713) · [Before (L10928-L10930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10928-L10930)

```diff
- 
-       function es(ff) {
-         return 349 === ff.kind || 342 === ff.kind
+       destroy() {
+         this.setMarkers(null, [])
```

#### 511. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10933-L10934` → after: `L13796-L13876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R13796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L13796-L13876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L13796-L13876) · [Before (L10933-L10934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10933-L10934)

```diff
-       function Ls(ff) {
-         return ff >= 167
+     function DB() {
+       return wB
+     }
+   },
+   53449: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       e: () => Kx,
+       f: () => Px,
+       i: () => Bx,
+       j: () => Tx,
+       n: () => cx,
+       q: () => qx,
+       r: () => Vx,
+       v: () => gx,
+       y: () => Zx
+     });
+ ... (65 more added lines; see GitHub link above)
```

#### 512. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10936-L10938` → after: `L13878-L13879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R13878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L13878-L13879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L13878-L13879) · [Before (L10936-L10938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10936-L10938)

```diff
- 
-       function ns(ff) {
-         return ff >= 0 && ff <= 166
+       prop(xx) {
+         return this.props[xx.id]
```

#### 513. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10940-L10942` → after: `L13881-L13882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R13881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L13881-L13882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L13881-L13882) · [Before (L10940-L10942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10940-L10942)

```diff
- 
-       function Es(ff) {
-         return ns(ff.kind)
+       get isTop() {
+         return (1 & this.flags) > 0
```

#### 514. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10944-L10946` → after: `L13884-L13885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R13884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L13884-L13885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L13884-L13885) · [Before (L10944-L10946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10944-L10946)

```diff
- 
-       function as(ff) {
-         return Rt(ff, "pos") && Rt(ff, "end")
+       get isSkipped() {
+         return (2 & this.flags) > 0
```

#### 515. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10948-L10950` → after: `L13887-L13888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R13887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L13887-L13888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L13887-L13888) · [Before (L10948-L10950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10948-L10950)

```diff
- 
-       function ds(ff) {
-         return 9 <= ff && ff <= 15
+       get isError() {
+         return (4 & this.flags) > 0
```

#### 516. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10952-L10954` → after: `L13890-L13891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R13890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L13890-L13891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L13890-L13891) · [Before (L10952-L10954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10952-L10954)

```diff
- 
-       function cs(ff) {
-         return ds(ff.kind)
+       get isAnonymous() {
+         return (8 & this.flags) > 0
```

#### 517. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10956-L10964` → after: `L13893-L13897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R13893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L13893-L13897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L13893-L13897) · [Before (L10956-L10964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10956-L10964)

```diff
- 
-       function ss(ff) {
-         switch (ff.kind) {
-           case 211:
-           case 210:
-           case 14:
-           case 219:
-           case 232:
-             return !0
+       is(xx) {
+         if ("string" == typeof xx) {
+           if (this.name == xx) return !0;
+           let Ex = this.prop(Bx.group);
+           return !!Ex && Ex.indexOf(xx) > -1
```

#### 518. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10966-L10970` → after: `L13899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R13899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L13899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L13899) · [Before (L10966-L10970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10966-L10970)

```diff
-         return !1
-       }
- 
-       function Ds(ff) {
-         return 15 <= ff && ff <= 18
+         return this.id == xx
```

#### 519. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10972-L10974` → after: `L13901-L13910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R13901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L13901-L13910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L13901-L13910) · [Before (L10972-L10974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10972-L10974)

```diff
- 
-       function zs(ff) {
-         return Ds(ff.kind)
+       static match(xx) {
+         let Ex = Object.create(null);
+         for (let Hx in xx)
+           for (let Kx of Hx.split(" ")) Ex[Kx] = xx[Hx];
+         return xx => {
+           for (let Hx = xx.prop(Bx.group), Kx = -1; Kx < (Hx ? Hx.length : 0); Kx++) {
+             let rx = Ex[Kx < 0 ? xx.name : Hx[Kx]];
+             if (rx) return rx
+           }
+         }
```

#### 520. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10976-L10979` → after: `L13912-L13918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R13912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L13912-L13918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L13912-L13918) · [Before (L10976-L10979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10976-L10979)

```diff
- 
-       function us(ff) {
-         const tf = ff.kind;
-         return 17 === tf || 18 === tf
+     }
+     cx.none = new cx("", Object.create(null), 0, 8);
+     class Tx {
+       constructor(xx) {
+         this.types = xx;
+         for (let Ex = 0; Ex < xx.length; Ex++)
+           if (xx[Ex].id != Ex) throw new RangeError("Node type ids should correspond to array positions when creating a node set")
```

#### 521. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10981-L10983` → after: `L13920-L13936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R13920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L13920-L13936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L13920-L13936) · [Before (L10981-L10983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10981-L10983)

```diff
- 
-       function Xs(ff) {
-         return ej(ff) || aj(ff)
+       extend() {
+         let xx = [];
+         for (var Ex = arguments.length, Hx = new Array(Ex), Kx = 0; Kx < Ex; Kx++) Hx[Kx] = arguments[Kx];
+         for (let rx of this.types) {
+           let Ex = null;
+           for (let xx of Hx) {
+             let Hx = xx(rx);
+             if (Hx) {
+               Ex || (Ex = Object.assign({}, rx.props));
+               let xx = Hx[1],
+                 Kx = Hx[0];
+               Kx.combine && Kx.id in Ex && (xx = Kx.combine(Ex[Kx.id], xx)), Ex[Kx.id] = xx
+             }
+           }
+           xx.push(Ex ? new cx(rx.name, Ex, rx.id, rx.flags) : rx)
+         }
+ ... (1 more added lines; see GitHub link above)
```

#### 522. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10985-L10995` → after: `L13938-L13949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R13938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L13938-L13949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L13938-L13949) · [Before (L10985-L10995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10985-L10995)

```diff
- 
-       function os(ff) {
-         switch (ff.kind) {
-           case 277:
-             return ff.isTypeOnly || 156 === ff.parent.parent.phaseModifier;
-           case 275:
-             return 156 === ff.parent.phaseModifier;
-           case 274:
-             return 156 === ff.phaseModifier;
-           case 272:
-             return ff.isTypeOnly
+     }
+     const px = new WeakMap,
+       hx = new WeakMap;
+     var Px;
+     ! function(xx) {
+       xx[xx.ExcludeBuffers = 1] = "ExcludeBuffers", xx[xx.IncludeAnonymous = 2] = "IncludeAnonymous", xx[xx.IgnoreMounts = 4] = "IgnoreMounts", xx[xx.IgnoreOverlays = 8] = "IgnoreOverlays", xx[xx.EnterBracketed = 16] = "EnterBracketed"
+     }(Px || (Px = {}));
+     class Zx {
+       constructor(xx, Ex, Hx, Kx, rx) {
+         if (this.type = xx, this.children = Ex, this.positions = Hx, this.length = Kx, this.props = null, rx && rx.length) {
+           this.props = Object.create(null);
+           for (let [xx, Ex] of rx) this.props["number" == typeof xx ? xx : xx.id] = Ex
```

#### 523. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10999-L11007` → after: `L13952-L13958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R13952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L13952-L13958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L13952-L13958) · [Before (L10999-L11007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10999-L11007)

```diff
- 
-       function Cs(ff) {
-         switch (ff.kind) {
-           case 282:
-             return ff.isTypeOnly || ff.parent.parent.isTypeOnly;
-           case 279:
-             return ff.isTypeOnly && !!ff.moduleSpecifier && !ff.exportClause;
-           case 281:
-             return ff.parent.isTypeOnly
+       toString() {
+         let xx = ox.get(this);
+         if (xx && !xx.overlay) return xx.tree.toString();
+         let Ex = "";
+         for (let Hx of this.children) {
+           let xx = Hx.toString();
+           xx && (Ex && (Ex += ","), Ex += xx)
```

#### 524. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11009` → after: `L13960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R13960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L13960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L13960) · [Before (L11009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11009)

```diff
-         return !1
+         return this.type.name ? (/\W/.test(this.type.name) && !this.type.isError ? JSON.stringify(this.type.name) : this.type.name) + (Ex.length ? "(" + Ex + ")" : "") : Ex
```

#### 525. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11011-L11013` → after: `L13962-L13964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R13962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L13962-L13964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L13962-L13964) · [Before (L11011-L11013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11011-L11013)

```diff
- 
-       function ws(ff) {
-         return os(ff) || Cs(ff)
+       cursor() {
+         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+         return new nx(this.topNode, xx)
```

#### 526. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11015-L11017` → after: `L13966-L13970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R13966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L13966-L13970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L13966-L13970) · [Before (L11015-L11017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11015-L11017)

```diff
- 
-       function Us(ff) {
-         return void 0 !== md(ff, ws)
+       cursorAt(xx) {
+         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           Hx = px.get(this) || this.topNode,
+           Kx = new nx(Hx);
+         return Kx.moveTo(xx, Ex), px.set(this, Kx._tree), Kx
```

#### 527. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11019-L11021` → after: `L13972-L13973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R13972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L13972-L13973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L13972-L13973) · [Before (L11019-L11021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11019-L11021)

```diff
- 
-       function rs(ff) {
-         return 11 === ff.kind || Ds(ff.kind)
+       get topNode() {
+         return new ux(this, 0, 0, null)
```

#### 528. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11023-L11025` → after: `L13975-L13978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R13975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L13975-L13978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L13975-L13978) · [Before (L11023-L11025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11023-L11025)

```diff
- 
-       function Ts(ff) {
-         return cA(ff) || BA(ff)
+       resolve(xx) {
+         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           Hx = dx(px.get(this) || this.topNode, xx, Ex, !1);
+         return px.set(this, Hx), Hx
```

#### 529. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11027-L11030` → after: `L13980-L13983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R13980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L13980-L13983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L13980-L13983) · [Before (L11027-L11030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11027-L11030)

```diff
- 
-       function Os(ff) {
-         var tf;
-         return BA(ff) && void 0 !== (null == (tf = ff.emitNode) ? void 0 : tf.autoGenerate)
+       resolveInner(xx) {
+         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           Hx = dx(hx.get(this) || this.topNode, xx, Ex, !0);
+         return hx.set(this, Hx), Hx
```

#### 530. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11032-L11035` → after: `L13985-L14000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R13985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L13985-L14000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L13985-L14000) · [Before (L11032-L11035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11032-L11035)

```diff
- 
-       function ks(ff) {
-         var tf;
-         return QA(ff) && void 0 !== (null == (tf = ff.emitNode) ? void 0 : tf.autoGenerate)
+       resolveStack(xx) {
+         return function(xx, Ex, Hx) {
+           let Kx = xx.resolveInner(Ex, Hx),
+             rx = null;
+           for (let vx = Kx instanceof ux ? Kx : Kx.context.parent; vx; vx = vx.parent)
+             if (vx.index < 0) {
+               let xx = vx.parent;
+               (rx || (rx = [Kx])).push(xx.resolve(Ex, Hx)), vx = xx
+             } else {
+               let xx = ox.get(vx.tree);
+               if (xx && xx.overlay && xx.overlay[0].from <= Ex && xx.overlay[xx.overlay.length - 1].to >= Ex) {
+                 let Bx = new ux(xx.tree, xx.overlay[0].from + vx.from, -1, vx);
+                 (rx || (rx = [Kx])).push(dx(Bx, Ex, Hx, !1))
+               }
+             } return rx ? bx(rx) : Kx
+         }(this, xx, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0)
```

#### 531. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11037-L11040` → after: `L14002-L14019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14002-L14019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14002-L14019) · [Before (L11037-L11040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11037-L11040)

```diff
- 
-       function Ks(ff) {
-         const tf = ff.emitNode.autoGenerate.flags;
-         return !!(32 & tf) && !!(16 & tf) && !!(8 & tf)
+       iterate(xx) {
+         let {
+           enter: Ex,
+           leave: Hx,
+           from: Kx = 0,
+           to: rx = this.length
+         } = xx, vx = xx.mode || 0, Bx = (vx & Px.IncludeAnonymous) > 0;
+         for (let ox = this.cursor(vx | Px.IncludeAnonymous);;) {
+           let xx = !1;
+           if (ox.from <= rx && ox.to >= Kx && (!Bx && ox.type.isAnonymous || !1 !== Ex(ox))) {
+             if (ox.firstChild()) continue;
+             xx = !0
+           }
+           for (; xx && Hx && (Bx || !ox.type.isAnonymous) && Hx(ox), !ox.nextSibling();) {
+             if (!ox.parent()) return;
+             xx = !0
+ ... (2 more added lines; see GitHub link above)
```

#### 532. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11042-L11044` → after: `L14021-L14022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14021-L14022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14021-L14022) · [Before (L11042-L11044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11042-L11044)

```diff
- 
-       function ls(ff) {
-         return (gA(ff) || gs(ff)) && QA(ff.name)
+       prop(xx) {
+         return xx.perNode ? this.props ? this.props[xx.id] : void 0 : this.type.prop(xx)
```

#### 533. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11046-L11048` → after: `L14024-L14028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14024-L14028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14024-L14028) · [Before (L11046-L11048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11046-L11048)

```diff
- 
-       function Bs(ff) {
-         return PS(ff) && QA(ff.name)
+       get propValues() {
+         let xx = [];
+         if (this.props)
+           for (let Ex in this.props) xx.push([+Ex, this.props[Ex]]);
+         return xx
```

#### 534. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11050-L11070` → after: `L14030-L14032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14030-L14032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14030-L14032) · [Before (L11050-L11070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11050-L11070)

```diff
- 
-       function Qs(ff) {
-         switch (ff) {
-           case 128:
-           case 129:
-           case 134:
-           case 87:
-           case 138:
-           case 90:
-           case 95:
-           case 103:
-           case 125:
-           case 123:
-           case 124:
-           case 148:
-           case 126:
- ... (5 more removed lines; see GitHub link above)
+       balance() {
+         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+         return this.children.length <= 8 ? this : Xx(cx.none, this.children, this.positions, 0, this.children.length, 0, this.length, ((xx, Ex, Hx) => new Zx(this.type, xx, Ex, Hx, this.propValues)), xx.makeTree || ((xx, Ex, Hx) => new Zx(cx.none, xx, Ex, Hx)))
```

#### 535. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11073-L11075` → after: `L14045-L14084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14045-L14084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14045-L14084) · [Before (L11073-L11075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11073-L11075)

```diff
-       function Ys(ff) {
-         return !!(31 & pr(ff))
-       }
+           function Px(xx, Ex, Hx, Kx, Bx, Zx) {
+             let {
+               id: jx,
+               start: tx,
+               end: Ax,
+               size: bx
+             } = cx, Qx = hx, nx = px;
+             if (bx < 0) {
+               if (cx.next(), -1 == bx) {
+                 let Ex = ox[jx];
+                 return Hx.push(Ex), void Kx.push(tx - xx)
+               }
+               if (-3 == bx) return void(px = jx);
+               if (-4 == bx) return void(hx = jx);
+               throw new RangeError(`Unrecognized record size: ${bx}`)
+             }
+ ... (24 more added lines; see GitHub link above)
```

#### 536. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11077-L11079` → after: `L14086-L14109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14086-L14109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14086-L14109) · [Before (L11077-L11079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11077-L11079)

```diff
-       function As(ff) {
-         return Ys(ff) || 126 === ff || 164 === ff || 129 === ff
-       }
+           function Sx(xx, Ex, Hx, Kx) {
+             let Bx = [],
+               ox = 0,
+               fx = -1;
+             for (; cx.pos > Ex;) {
+               let {
+                 id: xx,
+                 start: Ex,
+                 end: Hx,
+                 size: Kx
+               } = cx;
+               if (Kx > 4) cx.next();
+               else {
+                 if (fx > -1 && Ex < fx) break;
+                 fx < 0 && (fx = Hx - vx), Bx.push(xx, Ex, Hx), ox++, cx.next()
+               }
+ ... (8 more added lines; see GitHub link above)
```

#### 537. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11081-L11083` → after: `L14111-L14121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14111-L14121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14111-L14121) · [Before (L11081-L11083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11081-L11083)

```diff
-       function Ss(ff) {
-         return Qs(ff.kind)
-       }
+           function dx(xx, Ex) {
+             return (Hx, Kx, rx) => {
+               let vx, ox, fx = 0,
+                 cx = Hx.length - 1;
+               if (cx >= 0 && (vx = Hx[cx]) instanceof Zx) {
+                 if (!cx && vx.type == xx && vx.length == rx) return vx;
+                 (ox = vx.prop(Bx.lookAhead)) && (fx = Kx[cx] + vx.length + ox)
+               }
+               return ux(xx, Hx, Kx, rx, fx, Ex)
+             }
+           }
```

#### 538. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11085-L11088` → after: `L14123-L14128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14123-L14128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14123-L14128) · [Before (L11085-L11088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11085-L11088)

```diff
-       function Vs(ff) {
-         const tf = ff.kind;
-         return 167 === tf || 80 === tf
-       }
+           function Gx(xx, Ex, Hx, Kx, vx, Bx, ox, fx, cx) {
+             let Tx = [],
+               px = [];
+             for (; xx.length > Kx;) Tx.push(xx.pop()), px.push(Ex.pop() + Hx - vx);
+             xx.push(ux(rx.types[ox], Tx, px, Bx - vx, fx - Bx, cx)), Ex.push(vx - Hx)
+           }
```

#### 539. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11090-L11093` → after: `L14130-L14140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14130-L14140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14130-L14140) · [Before (L11090-L11093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11090-L11093)

```diff
-       function Rs(ff) {
-         const tf = ff.kind;
-         return 80 === tf || 81 === tf || 11 === tf || 9 === tf || 168 === tf
-       }
+           function ux(xx, Ex, Hx, Kx, rx, vx, ox) {
+             if (vx) {
+               let xx = [Bx.contextHash, vx];
+               ox = ox ? [xx].concat(ox) : [xx]
+             }
+             if (rx > 25) {
+               let xx = [Bx.lookAhead, rx];
+               ox = ox ? [xx].concat(ox) : [xx]
+             }
+             return new Zx(xx, Ex, Hx, Kx, ox)
+           }
```

#### 540. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11095-L11098` → after: `L14142-L14173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14142-L14173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14142-L14173) · [Before (L11095-L11098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11095-L11098)

```diff
-       function Ps(ff) {
-         const tf = ff.kind;
-         return 80 === tf || 207 === tf || 208 === tf
-       }
+           function ax(xx, Ex) {
+             let Hx = cx.fork(),
+               Kx = 0,
+               rx = 0,
+               Bx = 0,
+               ox = Hx.end - vx,
+               Tx = {
+                 size: 0,
+                 start: 0,
+                 skip: 0
+               };
+             xx: for (let vx = Hx.pos - xx; Hx.pos > vx;) {
+               let xx = Hx.size;
+               if (Hx.id == Ex && xx >= 0) {
+                 Tx.size = Kx, Tx.start = rx, Tx.skip = Bx, Bx += 4, Kx += 4, Hx.next();
+                 continue
+ ... (16 more added lines; see GitHub link above)
```

#### 541. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11100-L11101` → after: `L14175-L14197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14175-L14197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14175-L14197) · [Before (L11100-L11101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11100-L11101)

```diff
-       function ys(ff) {
-         return !!ff && Gs(ff.kind)
+           function Rx(xx, Ex, Hx) {
+             let {
+               id: Kx,
+               start: rx,
+               end: vx,
+               size: Bx
+             } = cx;
+             if (cx.next(), Bx >= 0 && Kx < fx) {
+               let ox = Hx;
+               if (Bx > 4) {
+                 let Kx = cx.pos - (Bx - 4);
+                 for (; cx.pos > Kx;) Hx = Rx(xx, Ex, Hx)
+               }
+               Ex[--Hx] = ox, Ex[--Hx] = vx - xx, Ex[--Hx] = rx - xx, Ex[--Hx] = Kx
+             } else - 3 == Bx ? px = Kx : -4 == Bx && (hx = Kx);
+             return Hx
+ ... (7 more added lines; see GitHub link above)
```

#### 542. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11103-L11105` → after: `L14199-L14203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14199-L14203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14199-L14203) · [Before (L11103-L11105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11103-L11105)

```diff
- 
-       function ms(ff) {
-         return !!ff && (Gs(ff.kind) || HA(ff))
+     }
+     Zx.empty = new Zx(cx.none, [], [], 0);
+     class jx {
+       constructor(xx, Ex) {
+         this.buffer = xx, this.index = Ex
```

#### 543. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11107-L11109` → after: `L14205-L14206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14205-L14206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14205-L14206) · [Before (L11107-L11109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11107-L11109)

```diff
- 
-       function hs(ff) {
-         return ff && Ns(ff.kind)
+       get id() {
+         return this.buffer[this.index - 4]
```

#### 544. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11111-L11113` → after: `L14208-L14209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14208-L14209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14208-L14209) · [Before (L11111-L11113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11111-L11113)

```diff
- 
-       function vs(ff) {
-         return 112 === ff.kind || 97 === ff.kind
+       get start() {
+         return this.buffer[this.index - 3]
```

#### 545. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11115-L11128` → after: `L14211-L14212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14211-L14212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14211-L14212) · [Before (L11115-L11128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11115-L11128)

```diff
- 
-       function Ns(ff) {
-         switch (ff) {
-           case 263:
-           case 175:
-           case 177:
-           case 178:
-           case 179:
-           case 219:
-           case 220:
-             return !0;
-           default:
-             return !1
-         }
+       get end() {
+         return this.buffer[this.index - 2]
```

#### 546. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11130-L11144` → after: `L14214-L14215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14214-L14215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14214-L14215) · [Before (L11130-L11144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11130-L11144)

```diff
- 
-       function Gs(ff) {
-         switch (ff) {
-           case 174:
-           case 180:
-           case 324:
-           case 181:
-           case 182:
-           case 185:
-           case 318:
-           case 186:
-             return !0;
-           default:
-             return Ns(ff)
-         }
+       get size() {
+         return this.buffer[this.index - 1]
```

#### 547. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11146-L11148` → after: `L14217-L14218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14217-L14218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14217-L14218) · [Before (L11146-L11148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11146-L11148)

```diff
- 
-       function Zs(ff) {
-         return Rj(ff) || ZV(ff) || XV(ff) && ys(ff.parent)
+       get pos() {
+         return this.index
```

#### 548. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11150-L11153` → after: `L14220-L14221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14220-L14221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14220-L14221) · [Before (L11150-L11153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11150-L11153)

```diff
- 
-       function xs(ff) {
-         const tf = ff.kind;
-         return 177 === tf || 173 === tf || 175 === tf || 178 === tf || 179 === tf || 182 === tf || 176 === tf || 241 === tf
+       next() {
+         this.index -= 4
```

#### 549. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11155-L11157` → after: `L14223-L14224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14223-L14224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14223-L14224) · [Before (L11155-L11157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11155-L11157)

```diff
- 
-       function is(ff) {
-         return ff && (264 === ff.kind || 232 === ff.kind)
+       fork() {
+         return new jx(this.buffer, this.index)
```

#### 550. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11159-L11161` → after: `L14226-L14229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14226-L14229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14226-L14229) · [Before (L11159-L11161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11159-L11161)

```diff
- 
-       function Ms(ff) {
-         return ff && (178 === ff.kind || 179 === ff.kind)
+     }
+     class Yx {
+       constructor(xx, Ex, Hx) {
+         this.buffer = xx, this.length = Ex, this.set = Hx
```

#### 551. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11163-L11165` → after: `L14231-L14232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14231-L14232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14231-L14232) · [Before (L11163-L11165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11163-L11165)

```diff
- 
-       function Ws(ff) {
-         return gA(ff) && Pr(ff)
+       get type() {
+         return cx.none
```

#### 552. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11167-L11169` → after: `L14234-L14247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14234-L14247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14234-L14247) · [Before (L11167-L11169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11167-L11169)

```diff
- 
-       function qs(ff) {
-         return TC(ff) && kB(ff) ? (!HC(ff) || !XT(ff.expression)) && !tw(ff, !0) : ff.parent && is(ff.parent) && gA(ff) && !Pr(ff)
+       toString() {
+         let xx = [];
+         for (let Ex = 0; Ex < this.buffer.length;) xx.push(this.childString(Ex)), Ex = this.buffer[Ex + 3];
+         return xx.join(",")
+       }
+       childString(xx) {
+         let Ex = this.buffer[xx],
+           Hx = this.buffer[xx + 3],
+           Kx = this.set.types[Ex],
+           rx = Kx.name;
+         if (/\W/.test(rx) && !Kx.isError && (rx = JSON.stringify(rx)), Hx == (xx += 4)) return rx;
+         let vx = [];
+         for (; xx < Hx;) vx.push(this.childString(xx)), xx = this.buffer[xx + 3];
+         return rx + "(" + vx.join(",") + ")"
```

#### 553. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11171-L11180` → after: `L14249-L14254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14249-L14254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14249-L14254) · [Before (L11171-L11180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11171-L11180)

```diff
- 
-       function gs(ff) {
-         switch (ff.kind) {
-           case 175:
-           case 178:
-           case 179:
-             return !0;
-           default:
-             return !1
-         }
+       findChild(xx, Ex, Hx, Kx, rx) {
+         let {
+           buffer: vx
+         } = this, Bx = -1;
+         for (let ox = xx; ox != Ex && !(Sx(rx, Kx, vx[ox + 1], vx[ox + 2]) && (Bx = ox, Hx > 0)); ox = vx[ox + 3]);
+         return Bx
```

#### 554. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11182-L11184` → after: `L14256-L14282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14256-L14282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14256-L14282) · [Before (L11182-L11184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11182-L11184)

```diff
- 
-       function ps(ff) {
-         return Ss(ff) || WA(ff)
+       slice(xx, Ex, Hx) {
+         let Kx = this.buffer,
+           rx = new Uint16Array(Ex - xx),
+           vx = 0;
+         for (let Bx = xx, ox = 0; Bx < Ex;) {
+           rx[ox++] = Kx[Bx++], rx[ox++] = Kx[Bx++] - Hx;
+           let Ex = rx[ox++] = Kx[Bx++] - Hx;
+           rx[ox++] = Kx[Bx++] - xx, vx = Math.max(vx, Ex)
+         }
+         return new Yx(rx, vx, this.set)
+       }
+     }
+ 
+     function Sx(xx, Ex, Hx, Kx) {
+       switch (xx) {
+         case -2:
+ ... (11 more added lines; see GitHub link above)
```

#### 555. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11187-L11189` → after: `L14286-L14290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14286-L14290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14286-L14290) · [Before (L11187-L11189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11187-L11189)

```diff
-       function Fs(ff) {
-         const tf = ff.kind;
-         return 181 === tf || 180 === tf || 172 === tf || 174 === tf || 182 === tf || 178 === tf || 179 === tf || 355 === tf
+     function dx(xx, Ex, Hx, Kx) {
+       for (var rx; xx.from == xx.to || (Hx < 1 ? xx.from >= Ex : xx.from > Ex) || (Hx > -1 ? xx.to <= Ex : xx.to < Ex);) {
+         let Ex = !Kx && xx instanceof ux && xx.index < 0 ? null : xx.parent;
+         if (!Ex) return xx;
+         xx = Ex
```

#### 556. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11191-L11193` → after: `L14292-L14298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14292-L14298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14292-L14298) · [Before (L11191-L11193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11191-L11193)

```diff
- 
-       function Hs(ff) {
-         return Fs(ff) || xs(ff)
+       let vx = Kx ? 0 : Px.IgnoreOverlays;
+       if (Kx)
+         for (let Bx = xx, ox = Bx.parent; ox; Bx = ox, ox = Bx.parent) Bx instanceof ux && Bx.index < 0 && (null === (rx = ox.enter(Ex, Hx, vx)) || void 0 === rx ? void 0 : rx.from) != Bx.from && (xx = ox);
+       for (;;) {
+         let Kx = xx.enter(Ex, Hx, vx);
+         if (!Kx) return xx;
+         xx = Kx
```

#### 557. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11195-L11198` → after: `L14300-L14303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14300-L14303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14300-L14303) · [Before (L11195-L11198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11195-L11198)

```diff
- 
-       function fD(ff) {
-         const tf = ff.kind;
-         return 304 === tf || 305 === tf || 306 === tf || 175 === tf || 178 === tf || 179 === tf
+     }
+     class Gx {
+       cursor() {
+         return new nx(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)
```

#### 558. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11200-L11202` → after: `L14305-L14307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14305-L14307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14305-L14307) · [Before (L11200-L11202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11200-L11202)

```diff
- 
-       function tD(ff) {
-         return QO(ff.kind)
+       getChild(xx) {
+         let Ex = ax(this, xx, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null);
+         return Ex.length ? Ex[0] : null
```

#### 559. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11204-L11211` → after: `L14309-L14310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14309-L14310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14309-L14310) · [Before (L11204-L11211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11204-L11211)

```diff
- 
-       function ID(ff) {
-         switch (ff.kind) {
-           case 185:
-           case 186:
-             return !0
-         }
-         return !1
+       getChildren(xx) {
+         return ax(this, xx, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
```

#### 560. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11213-L11219` → after: `L14312-L14313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14312-L14313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14312-L14313) · [Before (L11213-L11219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11213-L11219)

```diff
- 
-       function bD(ff) {
-         if (ff) {
-           const tf = ff.kind;
-           return 208 === tf || 207 === tf
-         }
-         return !1
+       resolve(xx) {
+         return dx(this, xx, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !1)
```

#### 561. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11221-L11224` → after: `L14315-L14316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14315-L14316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14315-L14316) · [Before (L11221-L11224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11221-L11224)

```diff
- 
-       function eD(ff) {
-         const tf = ff.kind;
-         return 210 === tf || 211 === tf
+       resolveInner(xx) {
+         return dx(this, xx, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !0)
```

#### 562. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11226-L11229` → after: `L14318-L14319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14318-L14319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14318-L14319) · [Before (L11226-L11229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11226-L11229)

```diff
- 
-       function LD(ff) {
-         const tf = ff.kind;
-         return 209 === tf || 233 === tf
+       matchContext(xx) {
+         return Rx(this.parent, xx)
```

#### 563. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11231-L11237` → after: `L14321-L14327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14321-L14327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14321-L14327) · [Before (L11231-L11237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11231-L11237)

```diff
- 
-       function nD(ff) {
-         switch (ff.kind) {
-           case 261:
-           case 170:
-           case 209:
-             return !0
+       enterUnfinishedNodesBefore(xx) {
+         let Ex = this.childBefore(xx),
+           Hx = this;
+         for (; Ex;) {
+           let xx = Ex.lastChild;
+           if (!xx || xx.to != Ex.to) break;
+           xx.type.isError && xx.from == xx.to ? (Hx = Ex, Ex = xx.prevSibling) : Ex = xx
```

#### 564. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11239` → after: `L14329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14329) · [Before (L11239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11239)

```diff
-         return !1
+         return Hx
```

#### 565. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11241-L11243` → after: `L14331-L14332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14331-L14332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14331-L14332) · [Before (L11241-L11243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11241-L11243)

```diff
- 
-       function ED(ff) {
-         return RV(ff) || MA(ff) || cD(ff) || DD(ff)
+       get node() {
+         return this
```

#### 566. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11245-L11247` → after: `L14334-L14335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14334-L14335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14334-L14335) · [Before (L11245-L11247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11245-L11247)

```diff
- 
-       function aD(ff) {
-         return dD(ff) || sD(ff)
+       get next() {
+         return this.parent
```

#### 567. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11249-L11256` → after: `L14337-L14340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14337-L14340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14337-L14340) · [Before (L11249-L11256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11249-L11256)

```diff
- 
-       function dD(ff) {
-         switch (ff.kind) {
-           case 207:
-           case 211:
-             return !0
-         }
-         return !1
+     }
+     class ux extends Gx {
+       constructor(xx, Ex, Hx, Kx) {
+         super(), this._tree = xx, this.from = Ex, this.index = Hx, this._parent = Kx
```

#### 568. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11258-L11267` → after: `L14342-L14343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14342-L14343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14342-L14343) · [Before (L11258-L11267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11258-L11267)

```diff
- 
-       function cD(ff) {
-         switch (ff.kind) {
-           case 209:
-           case 304:
-           case 305:
-           case 306:
-             return !0
-         }
-         return !1
+       get type() {
+         return this._tree.type
```

#### 569. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11269-L11276` → after: `L14345-L14346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14345-L14346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14345-L14346) · [Before (L11269-L11276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11269-L11276)

```diff
- 
-       function sD(ff) {
-         switch (ff.kind) {
-           case 208:
-           case 210:
-             return !0
-         }
-         return !1
+       get name() {
+         return this._tree.type.name
```

#### 570. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11278-L11289` → after: `L14348-L14373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14348-L14373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14348-L14373) · [Before (L11278-L11289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11278-L11289)

```diff
- 
-       function DD(ff) {
-         switch (ff.kind) {
-           case 209:
-           case 233:
-           case 231:
-           case 210:
-           case 211:
-           case 80:
-           case 212:
-           case 213:
-             return !0
+       get to() {
+         return this.from + this._tree.length
+       }
+       nextChild(xx, Ex, Hx, Kx) {
+         let rx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
+         for (let vx = this;;) {
+           for (let {
+               children: Bx,
+               positions: fx
+             } = vx._tree, cx = Ex > 0 ? Bx.length : -1; xx != cx; xx += Ex) {
+             let cx, Tx = Bx[xx],
+               px = fx[xx] + vx.from;
+             if (rx & Px.EnterBracketed && Tx instanceof Zx && (cx = ox.get(Tx)) && !cx.overlay && cx.bracketed && Hx >= px && Hx <= px + Tx.length || Sx(Kx, Hx, px, px + Tx.length))
+               if (Tx instanceof Yx) {
+                 if (rx & Px.ExcludeBuffers) continue;
+                 let Bx = Tx.findChild(0, Tx.buffer.length, Ex, Hx - px, Kx);
+ ... (10 more added lines; see GitHub link above)
```

#### 571. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11293-L11296` → after: `L14376-L14377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14376-L14377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14376-L14377) · [Before (L11293-L11296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11293-L11296)

```diff
- 
-       function zD(ff) {
-         const tf = ff.kind;
-         return 212 === tf || 167 === tf || 206 === tf
+       get firstChild() {
+         return this.nextChild(0, 1, 0, 4)
```

#### 572. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11298-L11301` → after: `L14379-L14380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14379-L14380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14379-L14380) · [Before (L11298-L11301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11298-L11301)

```diff
- 
-       function uD(ff) {
-         const tf = ff.kind;
-         return 212 === tf || 167 === tf
+       get lastChild() {
+         return this.nextChild(this._tree.children.length - 1, -1, 0, 4)
```

#### 573. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11303-L11305` → after: `L14382-L14383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14382-L14383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14382-L14383) · [Before (L11303-L11305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11303-L11305)

```diff
- 
-       function XD(ff) {
-         return oD(ff) || Hl(ff)
+       childAfter(xx) {
+         return this.nextChild(0, 1, xx, 2)
```

#### 574. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11307-L11321` → after: `L14385-L14401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14385-L14401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14385-L14401) · [Before (L11307-L11321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11307-L11321)

```diff
- 
-       function oD(ff) {
-         switch (ff.kind) {
-           case 214:
-           case 215:
-           case 216:
-           case 171:
-           case 287:
-           case 286:
-           case 290:
-             return !0;
-           case 227:
-             return 104 === ff.operatorToken.kind;
-           default:
-             return !1
+       childBefore(xx) {
+         return this.nextChild(this._tree.children.length - 1, -1, xx, -2)
+       }
+       prop(xx) {
+         return this._tree.prop(xx)
+       }
+       enter(xx, Ex) {
+         let Hx, Kx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         if (!(Kx & Px.IgnoreOverlays) && (Hx = ox.get(this._tree)) && Hx.overlay) {
+           let rx = xx - this.from,
+             vx = Kx & Px.EnterBracketed && Hx.bracketed;
+           for (let {
+               from: xx,
+               to: Kx
+             }
+             of Hx.overlay)
+ ... (1 more added lines; see GitHub link above)
```

#### 575. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11324-L11326` → after: `L14405-L14408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14405-L14408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14405-L14408) · [Before (L11324-L11326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11324-L11326)

```diff
- 
-       function CD(ff) {
-         return 214 === ff.kind || 215 === ff.kind
+       nextSignificantParent() {
+         let xx = this;
+         for (; xx.type.isAnonymous && xx._parent;) xx = xx._parent;
+         return xx
```

#### 576. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11328-L11331` → after: `L14410-L14411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14410-L14411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14410-L14411) · [Before (L11328-L11331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11328-L11331)

```diff
- 
-       function wD(ff) {
-         const tf = ff.kind;
-         return 229 === tf || 15 === tf
+       get parent() {
+         return this._parent ? this._parent.nextSignificantParent() : null
```

#### 577. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11333-L11335` → after: `L14413-L14414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14413-L14414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14413-L14414) · [Before (L11333-L11335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11333-L11335)

```diff
- 
-       function UD(ff) {
-         return JD(fs(ff).kind)
+       get nextSibling() {
+         return this._parent && this.index >= 0 ? this._parent.nextChild(this.index + 1, 1, 0, 4) : null
```

#### 578. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11337-L11374` → after: `L14416-L14417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14416-L14417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14416-L14417) · [Before (L11337-L11374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11337-L11374)

```diff
- 
-       function JD(ff) {
-         switch (ff) {
-           case 212:
-           case 213:
-           case 215:
-           case 214:
-           case 285:
-           case 286:
-           case 289:
-           case 216:
-           case 210:
-           case 218:
-           case 211:
-           case 232:
-           case 219:
- ... (22 more removed lines; see GitHub link above)
+       get prevSibling() {
+         return this._parent && this.index >= 0 ? this._parent.nextChild(this.index - 1, -1, 0, 4) : null
```

#### 579. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11376-L11378` → after: `L14419-L14420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14419-L14420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14419-L14420) · [Before (L11376-L11378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11376-L11378)

```diff
- 
-       function rD(ff) {
-         return TD(fs(ff).kind)
+       get tree() {
+         return this._tree
```

#### 580. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11380-L11393` → after: `L14422-L14423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14422-L14423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14422-L14423) · [Before (L11380-L11393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11380-L11393)

```diff
- 
-       function TD(ff) {
-         switch (ff) {
-           case 225:
-           case 226:
-           case 221:
-           case 222:
-           case 223:
-           case 224:
-           case 217:
-             return !0;
-           default:
-             return JD(ff)
-         }
+       toTree() {
+         return this._tree
```

#### 581. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11395-L11404` → after: `L14425-L14426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14425-L14426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14425-L14426) · [Before (L11395-L11404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11395-L11404)

```diff
- 
-       function OD(ff) {
-         switch (ff.kind) {
-           case 226:
-             return !0;
-           case 225:
-             return 46 === ff.operator || 47 === ff.operator;
-           default:
-             return !1
-         }
+       toString() {
+         return this._tree.toString()
```

#### 582. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11407-L11415` → after: `L14430-L14449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14430-L14449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14430-L14449) · [Before (L11407-L11415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11407-L11415)

```diff
-       function kD(ff) {
-         switch (ff.kind) {
-           case 106:
-           case 112:
-           case 97:
-           case 225:
-             return !0;
-           default:
-             return cs(ff)
+     function ax(xx, Ex, Hx, Kx) {
+       let rx = xx.cursor(),
+         vx = [];
+       if (!rx.firstChild()) return vx;
+       if (null != Hx)
+         for (let Bx = !1; !Bx;)
+           if (Bx = rx.type.is(Hx), !rx.nextSibling()) return vx;
+       for (;;) {
+         if (null != Kx && rx.type.is(Kx)) return vx;
+         if (rx.type.is(Ex) && vx.push(rx.node), !rx.nextSibling()) return null == Kx ? vx : []
+       }
+     }
+ 
+     function Rx(xx, Ex) {
+       let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ex.length - 1;
+       for (let Kx = xx; Hx >= 0; Kx = Kx.parent) {
+ ... (4 more added lines; see GitHub link above)
```

#### 583. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11418-L11441` → after: `L14452-L14456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14452-L14456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14452-L14456) · [Before (L11418-L11441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11418-L11441)

```diff
- 
-       function KD(ff) {
-         return function(ff) {
-           switch (ff) {
-             case 228:
-             case 230:
-             case 220:
-             case 227:
-             case 231:
-             case 235:
-             case 233:
-             case 357:
-             case 356:
-             case 239:
-               return !0;
-             default:
- ... (8 more removed lines; see GitHub link above)
+       return !0
+     }
+     class tx {
+       constructor(xx, Ex, Hx, Kx) {
+         this.parent = xx, this.buffer = Ex, this.index = Hx, this.start = Kx
```

#### 584. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11443-L11455` → after: `L14458-L14461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14458-L14461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14458-L14461) · [Before (L11443-L11455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11443-L11455)

```diff
- 
-       function BD(ff, tf) {
-         switch (ff.kind) {
-           case 249:
-           case 250:
-           case 251:
-           case 247:
-           case 248:
-             return !0;
-           case 257:
-             return tf && BD(ff.statement, tf)
-         }
-         return !1
+     }
+     class Ax extends Gx {
+       get name() {
+         return this.type.name
```

#### 585. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11457-L11459` → after: `L14463-L14464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14463-L14464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14463-L14464) · [Before (L11457-L11459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11457-L11459)

```diff
- 
-       function QD(ff) {
-         return Lj(ff) || nj(ff)
+       get from() {
+         return this.context.start + this.context.buffer.buffer[this.index + 1]
```

#### 586. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11461-L11463` → after: `L14466-L14467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14466-L14467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14466-L14467) · [Before (L11461-L11463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11461-L11463)

```diff
- 
-       function YD(ff) {
-         return gf(ff, QD)
+       get to() {
+         return this.context.start + this.context.buffer.buffer[this.index + 2]
```

#### 587. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11465-L11467` → after: `L14469-L14470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14469-L14470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14469-L14470) · [Before (L11465-L11467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11465-L11467)

```diff
- 
-       function AD(ff) {
-         return !XX(ff) && !Lj(ff) && !Yr(ff, 32) && !qu(ff)
+       constructor(xx, Ex, Hx) {
+         super(), this.context = xx, this._parent = Ex, this.index = Hx, this.type = xx.buffer.set.types[xx.buffer.buffer[Hx]]
```

#### 588. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11469-L11471` → after: `L14472-L14476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14472-L14476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14472-L14476) · [Before (L11469-L11471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11469-L11471)

```diff
- 
-       function SD(ff) {
-         return XX(ff) || Lj(ff) || Yr(ff, 32)
+       child(xx, Ex, Hx) {
+         let {
+           buffer: Kx
+         } = this.context, rx = Kx.findChild(this.index + 4, Kx.buffer[this.index + 3], xx, Ex - this.context.start, Hx);
+         return rx < 0 ? null : new Ax(this.context, this, rx)
```

#### 589. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11473-L11475` → after: `L14478-L14479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14478-L14479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14478-L14479) · [Before (L11473-L11475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11473-L11475)

```diff
- 
-       function VD(ff) {
-         return 250 === ff.kind || 251 === ff.kind
+       get firstChild() {
+         return this.child(1, 0, 4)
```

#### 590. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11477-L11479` → after: `L14481-L14482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14481-L14482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14481-L14482) · [Before (L11477-L11479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11477-L11479)

```diff
- 
-       function jD(ff) {
-         return XV(ff) || KD(ff)
+       get lastChild() {
+         return this.child(-1, 0, 4)
```

#### 591. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11481-L11483` → after: `L14484-L14485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14484-L14485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14484-L14485) · [Before (L11481-L11483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11481-L11483)

```diff
- 
-       function RD(ff) {
-         return XV(ff)
+       childAfter(xx) {
+         return this.child(1, xx, 2)
```

#### 592. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11485-L11487` → after: `L14487-L14488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14487-L14488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14487-L14488) · [Before (L11485-L11487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11485-L11487)

```diff
- 
-       function PD(ff) {
-         return PV(ff) || KD(ff)
+       childBefore(xx) {
+         return this.child(-1, xx, -2)
```

#### 593. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11489-L11492` → after: `L14490-L14491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14490-L14491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14490-L14491) · [Before (L11489-L11492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11489-L11492)

```diff
- 
-       function yD(ff) {
-         const tf = ff.kind;
-         return 269 === tf || 268 === tf || 80 === tf
+       prop(xx) {
+         return this.type.prop(xx)
```

#### 594. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11494-L11497` → after: `L14493-L14498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14493-L14498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14493-L14498) · [Before (L11494-L11497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11494-L11497)

```diff
- 
-       function mD(ff) {
-         const tf = ff.kind;
-         return 269 === tf || 268 === tf
+       enter(xx, Ex) {
+         if ((arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0) & Px.ExcludeBuffers) return null;
+         let {
+           buffer: Hx
+         } = this.context, Kx = Hx.findChild(this.index + 4, Hx.buffer[this.index + 3], Ex > 0 ? 1 : -1, xx - this.context.start, Ex);
+         return Kx < 0 ? null : new Ax(this.context, this, Kx)
```

#### 595. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11499-L11502` → after: `L14500-L14501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14500-L14501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14500-L14501) · [Before (L11499-L11502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11499-L11502)

```diff
- 
-       function hD(ff) {
-         const tf = ff.kind;
-         return 80 === tf || 268 === tf
+       get parent() {
+         return this._parent || this.context.parent.nextSignificantParent()
```

#### 596. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11504-L11507` → after: `L14503-L14504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14503-L14504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14503-L14504) · [Before (L11504-L11507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11504-L11507)

```diff
- 
-       function vD(ff) {
-         const tf = ff.kind;
-         return 276 === tf || 275 === tf
+       externalSibling(xx) {
+         return this._parent ? null : this.context.parent.nextChild(this.context.index + xx, xx, 0, 4)
```

#### 597. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11509-L11511` → after: `L14506-L14510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14506-L14510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14506-L14510) · [Before (L11509-L11511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11509-L11511)

```diff
- 
-       function ND(ff) {
-         return 268 === ff.kind || 267 === ff.kind
+       get nextSibling() {
+         let {
+           buffer: xx
+         } = this.context, Ex = xx.buffer[this.index + 3];
+         return Ex < (this._parent ? xx.buffer[this._parent.index + 3] : xx.buffer.length) ? new Ax(this.context, this._parent, Ex) : this.externalSibling(1)
```

#### 598. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11513-L11583` → after: `L14512-L14516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14512-L14516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14512-L14516) · [Before (L11513-L11583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11513-L11583)

```diff
- 
-       function GD(ff) {
-         switch (ff.kind) {
-           case 220:
-           case 227:
-           case 209:
-           case 214:
-           case 180:
-           case 264:
-           case 232:
-           case 176:
-           case 177:
-           case 186:
-           case 181:
-           case 213:
-           case 267:
- ... (55 more removed lines; see GitHub link above)
+       get prevSibling() {
+         let {
+           buffer: xx
+         } = this.context, Ex = this._parent ? this._parent.index + 4 : 0;
+         return this.index == Ex ? this.externalSibling(-1) : new Ax(this.context, this._parent, xx.findChild(Ex, this.index, -1, 0, 4))
```

#### 599. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11585-L11621` → after: `L14518-L14519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14518-L14519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14518-L14519) · [Before (L11585-L11621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11585-L11621)

```diff
- 
-       function ZD(ff) {
-         switch (ff.kind) {
-           case 220:
-           case 242:
-           case 180:
-           case 270:
-           case 300:
-           case 176:
-           case 195:
-           case 177:
-           case 186:
-           case 181:
-           case 249:
-           case 250:
-           case 251:
- ... (21 more removed lines; see GitHub link above)
+       get tree() {
+         return null
```

#### 600. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11623-L11625` → after: `L14521-L14546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14521-L14546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14521-L14546) · [Before (L11623-L11625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11623-L11625)

```diff
- 
-       function xD(ff) {
-         return 263 === ff || 283 === ff || 264 === ff || 265 === ff || 266 === ff || 267 === ff || 268 === ff || 273 === ff || 272 === ff || 279 === ff || 278 === ff || 271 === ff
+       toTree() {
+         let xx = [],
+           Ex = [],
+           {
+             buffer: Hx
+           } = this.context,
+           Kx = this.index + 4,
+           rx = Hx.buffer[this.index + 3];
+         if (rx > Kx) {
+           let vx = Hx.buffer[this.index + 1];
+           xx.push(Hx.slice(Kx, rx, vx)), Ex.push(0)
+         }
+         return new Zx(this.type, xx, Ex, this.to - this.from)
+       }
+       toString() {
+         return this.context.buffer.childString(this.index)
+ ... (10 more added lines; see GitHub link above)
```

#### 601. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11627-L11629` → after: `L14548-L14554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14548-L14554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14548-L14554) · [Before (L11627-L11629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11627-L11629)

```diff
- 
-       function iD(ff) {
-         return 253 === ff || 252 === ff || 260 === ff || 247 === ff || 245 === ff || 243 === ff || 250 === ff || 251 === ff || 249 === ff || 246 === ff || 257 === ff || 254 === ff || 256 === ff || 258 === ff || 259 === ff || 244 === ff || 248 === ff || 255 === ff || 354 === ff
+       let Kx = Hx instanceof ux && Hx.index < 0 ? null : Hx.parent,
+         rx = xx.slice();
+       return Kx ? rx[Ex] = Kx : rx.splice(Ex, 1), new Qx(rx, Hx)
+     }
+     class Qx {
+       constructor(xx, Ex) {
+         this.heads = xx, this.node = Ex
```

#### 602. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11631-L11634` → after: `L14556-L14557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14556-L14557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14556-L14557) · [Before (L11631-L11634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11631-L11634)

```diff
- 
-       function MD(ff) {
-         return 169 === ff.kind ? ff.parent && 346 !== ff.parent.kind || TC(ff) : 220 === (tf = ff.kind) || 209 === tf || 264 === tf || 232 === tf || 176 === tf || 177 === tf || 267 === tf || 307 === tf || 282 === tf || 263 === tf || 219 === tf || 178 === tf || 274 === tf || 272 = … [truncated]
-         var tf
+       get next() {
+         return bx(this.heads)
```

#### 603. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11636-L11638` → after: `L14559-L14562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14559-L14562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14559-L14562) · [Before (L11636-L11638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11636-L11638)

```diff
- 
-       function WD(ff) {
-         return xD(ff.kind)
+     }
+     class nx {
+       get name() {
+         return this.type.name
```

#### 604. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11640-L11642` → after: `L14564-L14571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14564-L14571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14564-L14571) · [Before (L11640-L11642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11640-L11642)

```diff
- 
-       function qD(ff) {
-         return iD(ff.kind)
+       constructor(xx) {
+         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         if (this.buffer = null, this.stack = [], this.index = 0, this.bufferNode = null, this.mode = Ex & ~Px.EnterBracketed, xx instanceof ux) this.yieldNode(xx);
+         else {
+           this._tree = xx.context.parent, this.buffer = xx.context;
+           for (let Ex = xx._parent; Ex; Ex = Ex._parent) this.stack.unshift(Ex.index);
+           this.bufferNode = xx, this.yieldBuf(xx.index)
+         }
```

#### 605. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11644-L11651` → after: `L14573-L14574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14573-L14574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14573-L14574) · [Before (L11644-L11651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11644-L11651)

```diff
- 
-       function gD(ff) {
-         const tf = ff.kind;
-         return iD(tf) || xD(tf) || function(ff) {
-           if (242 !== ff.kind) return !1;
-           if (void 0 !== ff.parent && (259 === ff.parent.kind || 300 === ff.parent.kind)) return !1;
-           return !Yo(ff)
-         }(ff)
+       yieldNode(xx) {
+         return !!xx && (this._tree = xx, this.type = xx.type, this.from = xx.from, this.to = xx.to, !0)
```

#### 606. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11653-L11656` → after: `L14576-L14582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14576-L14582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14576-L14582) · [Before (L11653-L11656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11653-L11656)

```diff
- 
-       function pD(ff) {
-         const tf = ff.kind;
-         return iD(tf) || xD(tf) || 242 === tf
+       yieldBuf(xx, Ex) {
+         this.index = xx;
+         let {
+           start: Hx,
+           buffer: Kx
+         } = this.buffer;
+         return this.type = Ex || Kx.set.types[Kx.buffer[xx]], this.from = Hx + Kx.buffer[xx + 1], this.to = Hx + Kx.buffer[xx + 2], !0
```

#### 607. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11658-L11661` → after: `L14584-L14585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14584-L14585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14584-L14585) · [Before (L11658-L11661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11658-L11661)

```diff
- 
-       function FD(ff) {
-         const tf = ff.kind;
-         return 284 === tf || 167 === tf || 80 === tf
+       yield(xx) {
+         return !!xx && (xx instanceof ux ? (this.buffer = null, this.yieldNode(xx)) : (this.buffer = xx.context, this.yieldBuf(xx.index, xx.type)))
```

#### 608. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11663-L11666` → after: `L14587-L14588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14587-L14588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14587-L14588) · [Before (L11663-L11666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11663-L11666)

```diff
- 
-       function HD(ff) {
-         const tf = ff.kind;
-         return 110 === tf || 80 === tf || 212 === tf || 296 === tf
+       toString() {
+         return this.buffer ? this.buffer.buffer.childString(this.index) : this._tree.toString()
```

#### 609. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11668-L11671` → after: `L14590-L14595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14590-L14595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14590-L14595) · [Before (L11668-L11671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11668-L11671)

```diff
- 
-       function fz(ff) {
-         const tf = ff.kind;
-         return 285 === tf || 295 === tf || 286 === tf || 12 === tf || 289 === tf
+       enterChild(xx, Ex, Hx) {
+         if (!this.buffer) return this.yield(this._tree.nextChild(xx < 0 ? this._tree._tree.children.length - 1 : 0, xx, Ex, Hx, this.mode));
+         let {
+           buffer: Kx
+         } = this.buffer, rx = Kx.findChild(this.index + 4, Kx.buffer[this.index + 3], xx, Ex - this.buffer.start, Hx);
+         return !(rx < 0) && (this.stack.push(this.index), this.yieldBuf(rx))
```

#### 610. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11673-L11676` → after: `L14597-L14598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14597-L14598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14597-L14598) · [Before (L11673-L11676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11673-L11676)

```diff
- 
-       function tz(ff) {
-         const tf = ff.kind;
-         return 292 === tf || 294 === tf
+       firstChild() {
+         return this.enterChild(1, 0, 4)
```

#### 611. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11678-L11681` → after: `L14600-L14601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14600-L14601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14600-L14601) · [Before (L11678-L11681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11678-L11681)

```diff
- 
-       function Iz(ff) {
-         const tf = ff.kind;
-         return 11 === tf || 295 === tf
+       lastChild() {
+         return this.enterChild(-1, 0, 4)
```

#### 612. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11683-L11686` → after: `L14603-L14604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14603-L14604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14603-L14604) · [Before (L11683-L11686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11683-L11686)

```diff
- 
-       function bz(ff) {
-         const tf = ff.kind;
-         return 287 === tf || 286 === tf
+       childAfter(xx) {
+         return this.enterChild(1, xx, 2)
```

#### 613. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11688-L11691` → after: `L14606-L14607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14606-L14607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14606-L14607) · [Before (L11688-L11691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11688-L11691)

```diff
- 
-       function ez(ff) {
-         const tf = ff.kind;
-         return 287 === tf || 286 === tf || 290 === tf
+       childBefore(xx) {
+         return this.enterChild(-1, xx, -2)
```

#### 614. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11693-L11696` → after: `L14609-L14611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14609-L14611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14609-L14611) · [Before (L11693-L11696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11693-L11696)

```diff
- 
-       function Lz(ff) {
-         const tf = ff.kind;
-         return 297 === tf || 298 === tf
+       enter(xx, Ex) {
+         let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.mode;
+         return this.buffer ? !(Hx & Px.ExcludeBuffers) && this.enterChild(1, xx, Ex) : this.yield(this._tree.enter(xx, Ex, Hx))
```

#### 615. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11698-L11700` → after: `L14613-L14617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14613-L14617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14613-L14617) · [Before (L11698-L11700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11698-L11700)

```diff
- 
-       function nz(ff) {
-         return ff.kind >= 310 && ff.kind <= 352
+       parent() {
+         if (!this.buffer) return this.yieldNode(this.mode & Px.IncludeAnonymous ? this._tree._parent : this._tree.parent);
+         if (this.stack.length) return this.yieldBuf(this.stack.pop());
+         let xx = this.mode & Px.IncludeAnonymous ? this.buffer.parent : this.buffer.parent.nextSignificantParent();
+         return this.buffer = null, this.yieldNode(xx)
```

#### 616. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11702-L11704` → after: `L14619-L14631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14619-L14631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14619-L14631) · [Before (L11702-L11704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11702-L11704)

```diff
- 
-       function Ez(ff) {
-         return 321 === ff.kind || 320 === ff.kind || 322 === ff.kind || Jz(ff) || az(ff) || Hj(ff) || fR(ff)
+       sibling(xx) {
+         if (!this.buffer) return !!this._tree._parent && this.yield(this._tree.index < 0 ? null : this._tree._parent.nextChild(this._tree.index + xx, xx, 0, 4, this.mode));
+         let {
+           buffer: Ex
+         } = this.buffer, Hx = this.stack.length - 1;
+         if (xx < 0) {
+           let xx = Hx < 0 ? 0 : this.stack[Hx] + 4;
+           if (this.index != xx) return this.yieldBuf(Ex.findChild(xx, this.index, -1, 0, 4))
+         } else {
+           let xx = Ex.buffer[this.index + 3];
+           if (xx < (Hx < 0 ? Ex.buffer.length : Ex.buffer[this.stack[Hx] + 3])) return this.yieldBuf(xx)
+         }
+         return Hx < 0 && this.yield(this.buffer.parent.nextChild(this.buffer.index + xx, xx, 0, 4, this.mode))
```

#### 617. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11706-L11708` → after: `L14633-L14634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14633-L14634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14633-L14634) · [Before (L11706-L11708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11706-L11708)

```diff
- 
-       function az(ff) {
-         return ff.kind >= 328 && ff.kind <= 352
+       nextSibling() {
+         return this.sibling(1)
```

#### 618. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11710-L11712` → after: `L14636-L14637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14636-L14637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14636-L14637) · [Before (L11710-L11712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11710-L11712)

```diff
- 
-       function dz(ff) {
-         return 179 === ff.kind
+       prevSibling() {
+         return this.sibling(-1)
```

#### 619. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11714-L11716` → after: `L14639-L14667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14639-L14667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14639-L14667) · [Before (L11714-L11716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11714-L11716)

```diff
- 
-       function cz(ff) {
-         return 178 === ff.kind
+       atLastNode(xx) {
+         let Ex, Hx, {
+           buffer: Kx
+         } = this;
+         if (Kx) {
+           if (xx > 0) {
+             if (this.index < Kx.buffer.buffer.length) return !1
+           } else
+             for (let xx = 0; xx < this.index; xx++)
+               if (Kx.buffer.buffer[xx + 3] < this.index) return !1;
+           ({
+             index: Ex,
+             parent: Hx
+           } = Kx)
+         } else({
+           index: Ex,
+ ... (13 more added lines; see GitHub link above)
```

#### 620. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11718-L11724` → after: `L14669-L14674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14669-L14674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14669-L14674) · [Before (L11718-L11724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11718-L11724)

```diff
- 
-       function sz(ff) {
-         if (!Aw(ff)) return !1;
-         const {
-           jsDoc: tf
-         } = ff;
-         return !!tf && tf.length > 0
+       move(xx, Ex) {
+         if (Ex && this.enterChild(xx, 0, 4)) return !0;
+         for (;;) {
+           if (this.sibling(xx)) return !0;
+           if (this.atLastNode(xx) || !this.parent()) return !1
+         }
```

#### 621. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11726-L11728` → after: `L14676-L14678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14676-L14678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14676-L14678) · [Before (L11726-L11728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11726-L11728)

```diff
- 
-       function Dz(ff) {
-         return !!ff.type
+       next() {
+         let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+         return this.move(1, xx)
```

#### 622. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11730-L11732` → after: `L14680-L14682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14680-L14682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14680-L14682) · [Before (L11730-L11732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11730-L11732)

```diff
- 
-       function zz(ff) {
-         return !!ff.initializer
+       prev() {
+         let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+         return this.move(-1, xx)
```

#### 623. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11734-L11745` → after: `L14684-L14702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14684-L14702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14684-L14702) · [Before (L11734-L11745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11734-L11745)

```diff
- 
-       function uz(ff) {
-         switch (ff.kind) {
-           case 261:
-           case 170:
-           case 209:
-           case 173:
-           case 304:
-           case 307:
-             return !0;
-           default:
-             return !1
+       moveTo(xx) {
+         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         for (;
+           (this.from == this.to || (Ex < 1 ? this.from >= xx : this.from > xx) || (Ex > -1 ? this.to <= xx : this.to < xx)) && this.parent(););
+         for (; this.enterChild(1, xx, Ex););
+         return this
+       }
+       get node() {
+         if (!this.buffer) return this._tree;
+         let xx = this.bufferNode,
+           Ex = null,
+           Hx = 0;
+         if (xx && xx.context == this.buffer) xx: for (let Kx = this.index, rx = this.stack.length; rx >= 0;) {
+           for (let vx = xx; vx; vx = vx._parent)
+             if (vx.index == Kx) {
+               if (Kx == this.index) return vx;
+ ... (3 more added lines; see GitHub link above)
```

#### 624. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11748-L11750` → after: `L14707-L14708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14707-L14708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14707-L14708) · [Before (L11748-L11750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11748-L11750)

```diff
- 
-       function Xz(ff) {
-         return 292 === ff.kind || 294 === ff.kind || fD(ff)
+       get tree() {
+         return this.buffer ? null : this._tree._tree
```

#### 625. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11752-L11754` → after: `L14710-L14725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14710-L14725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14710-L14725) · [Before (L11752-L11754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11752-L11754)

```diff
- 
-       function oz(ff) {
-         return 184 === ff.kind || 234 === ff.kind
+       iterate(xx, Ex) {
+         for (let Hx = 0;;) {
+           let Kx = !1;
+           if (this.type.isAnonymous || !1 !== xx(this)) {
+             if (this.firstChild()) {
+               Hx++;
+               continue
+             }
+             this.type.isAnonymous || (Kx = !0)
+           }
+           for (;;) {
+             if (Kx && Ex && Ex(this), Kx = this.type.isAnonymous, !Hx) return;
+             if (this.nextSibling()) break;
+             this.parent(), Hx--, Kx = !0
+           }
+         }
```

#### 626. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11756-L11764` → after: `L14727-L14740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14727-L14740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14727-L14740) · [Before (L11756-L11764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11756-L11764)

```diff
-       var Cz = 1073741823;
- 
-       function wz(ff) {
-         let tf = Cz;
-         for (const If of ff) {
-           if (!If.length) continue;
-           let ff = 0;
-           for (; ff < If.length && ff < tf && sa(If.charCodeAt(ff)); ff++);
-           if (ff < tf && (tf = ff), 0 === tf) return 0
+       matchContext(xx) {
+         if (!this.buffer) return Rx(this.node.parent, xx);
+         let {
+           buffer: Ex
+         } = this.buffer, {
+           types: Hx
+         } = Ex.set;
+         for (let Kx = xx.length - 1, rx = this.stack.length - 1; Kx >= 0; rx--) {
+           if (rx < 0) return Rx(this._tree, xx, Kx);
+           let vx = Hx[Ex.buffer[this.stack[rx]]];
+           if (!vx.isAnonymous) {
+             if (xx[Kx] && xx[Kx] != vx.name) return !1;
+             Kx--
+           }
```

#### 627. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11766` → after: `L14742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14742) · [Before (L11766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11766)

```diff
-         return tf === Cz ? void 0 : tf
+         return !0
```

#### 628. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11769-L11771` → after: `L14746-L14749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14746-L14749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14746-L14749) · [Before (L11769-L11771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11769-L11771)

```diff
-       function Uz(ff) {
-         return 11 === ff.kind || 15 === ff.kind
-       }
+     function wx(xx) {
+       return xx.children.some((xx => xx instanceof Yx || !xx.type.isAnonymous || wx(xx)))
+     }
+     const Dx = new WeakMap;
```

#### 629. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11773-L11774` → after: `L14751-L14763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14751-L14763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14751-L14763) · [Before (L11773-L11774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11773-L11774)

```diff
-       function Jz(ff) {
-         return 325 === ff.kind || 326 === ff.kind || 327 === ff.kind
+     function Fx(xx, Ex) {
+       if (!xx.isAnonymous || Ex instanceof Yx || Ex.type != xx) return 1;
+       let Hx = Dx.get(Ex);
+       if (null == Hx) {
+         Hx = 1;
+         for (let Kx of Ex.children) {
+           if (Kx.type != xx || !(Kx instanceof Zx)) {
+             Hx = 1;
+             break
+           }
+           Hx += Fx(xx, Kx)
+         }
+         Dx.set(Ex, Hx)
```

#### 630. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11777-L11779` → after: `L14768-L14801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14768-L14801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14768-L14801) · [Before (L11777-L11779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11777-L11779)

```diff
-       function rz(ff) {
-         const tf = kt(ff.parameters);
-         return !!tf && Tz(tf)
+     function Xx(xx, Ex, Hx, Kx, rx, vx, Bx, ox, fx) {
+       let cx = 0;
+       for (let Px = Kx; Px < rx; Px++) cx += Fx(xx, Ex[Px]);
+       let Tx = Math.ceil(1.5 * cx / 8),
+         px = [],
+         hx = [];
+       return function Ex(Hx, Kx, rx, Bx, ox) {
+         for (let cx = rx; cx < Bx;) {
+           let rx = cx,
+             Px = Kx[cx],
+             Zx = Fx(xx, Hx[cx]);
+           for (cx++; cx < Bx; cx++) {
+             let Ex = Fx(xx, Hx[cx]);
+             if (Zx + Ex >= Tx) break;
+             Zx += Ex
+           }
+ ... (18 more added lines; see GitHub link above)
```

#### 631. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11781-L11784` → after: `L14803-L14805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14803-L14805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14803-L14805) · [Before (L11781-L11784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11781-L11784)

```diff
- 
-       function Tz(ff) {
-         const tf = uR(ff) ? ff.typeExpression && ff.typeExpression.type : ff.type;
-         return void 0 !== ff.dotDotDotToken || !!tf && 319 === tf.kind
+       setBuffer(xx, Ex, Hx) {
+         let Kx = this.map.get(xx);
+         Kx || this.map.set(xx, Kx = new Map), Kx.set(Ex, Hx)
```

#### 632. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11786-L11788` → after: `L14807-L14809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14807-L14809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14807-L14809) · [Before (L11786-L11788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11786-L11788)

```diff
- 
-       function Oz(ff, tf) {
-         return tf.text.substring(ff.pos, ff.end).includes("@internal")
+       getBuffer(xx, Ex) {
+         let Hx = this.map.get(xx);
+         return Hx && Hx.get(Ex)
```

#### 633. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11790-L11801` → after: `L14811-L14812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14811-L14812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14811-L14812) · [Before (L11790-L11801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11790-L11801)

```diff
- 
-       function kz(ff, tf) {
-         tf ?? (tf = eu(ff));
-         const If = vd(ff);
-         if (If && 170 === If.kind) {
-           const bf = If.parent.parameters.indexOf(If),
-             ef = bf > 0 ? If.parent.parameters[bf - 1] : void 0,
-             Lf = tf.text,
-             nf = ef ? Ff(Ra(Lf, Ja(Lf, ef.end + 1, !1, !0)), ja(Lf, ff.pos)) : Ra(Lf, Ja(Lf, ff.pos, !1, !0));
-           return gf(nf) && Oz(Kt(nf), tf)
-         }
-         return !!zf(If && no(If, tf), (ff => Oz(ff, tf)))
+       set(xx, Ex) {
+         xx instanceof Ax ? this.setBuffer(xx.context.buffer, xx.index, Ex) : xx instanceof ux && this.map.set(xx.tree, Ex)
```

#### 634. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11803-L11813` → after: `L14814-L14815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14814-L14815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14814-L14815) · [Before (L11803-L11813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11803-L11813)

```diff
-       var Kz = [],
-         lz = "tslib",
-         Bz = 160,
-         Qz = 1e6,
-         Yz = 500;
- 
-       function Az(ff, tf) {
-         const If = ff.declarations;
-         if (If)
-           for (const bf of If)
-             if (bf.kind === tf) return bf
+       get(xx) {
+         return xx instanceof Ax ? this.getBuffer(xx.context.buffer, xx.index) : xx instanceof ux ? this.map.get(xx.tree) : void 0
```

#### 635. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11815-L11817` → after: `L14817-L14818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14817-L14818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14817-L14818) · [Before (L11815-L11817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11815-L11817)

```diff
- 
-       function Sz(ff, tf) {
-         return Qf(ff.declarations || df, (ff => ff.kind === tf))
+       cursorSet(xx, Ex) {
+         xx.buffer ? this.setBuffer(xx.buffer.buffer, xx.index, Ex) : this.map.set(xx.tree, Ex)
```

#### 636. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11819-L11824` → after: `L14820-L14821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14820-L14821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14820-L14821) · [Before (L11819-L11824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11819-L11824)

```diff
- 
-       function Vz(ff) {
-         const tf = new Map;
-         if (ff)
-           for (const If of ff) tf.set(If.escapedName, If);
-         return tf
+       cursorGet(xx) {
+         return xx.buffer ? this.getBuffer(xx.buffer.buffer, xx.index) : this.map.get(xx.tree)
```

#### 637. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11826-L11828` → after: `L14823-L14828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14823-L14828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14823-L14828) · [Before (L11826-L11828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11826-L11828)

```diff
- 
-       function jz(ff) {
-         return 0 !== (33554432 & ff.flags)
+     }
+     class gx {
+       constructor(xx, Ex, Hx, Kx) {
+         let rx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           vx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+         this.from = xx, this.to = Ex, this.tree = Hx, this.offset = Kx, this.open = (rx ? 1 : 0) | (vx ? 2 : 0)
```

#### 638. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11830-L11832` → after: `L14830-L14831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14830-L14831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14830-L14831) · [Before (L11830-L11832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11830-L11832)

```diff
- 
-       function Rz(ff) {
-         return !!(1536 & ff.flags) && 34 === ff.escapedName.charCodeAt(0)
+       get openStart() {
+         return (1 & this.open) > 0
```

#### 639. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11834-L11869` → after: `L14833-L14834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14833-L14834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14833-L14834) · [Before (L11834-L11869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11834-L11869)

```diff
-       var Pz = function() {
-         var ff = "";
-         const tf = tf => ff += tf;
-         return {
-           getText: () => ff,
-           write: tf,
-           rawWrite: tf,
-           writeKeyword: tf,
-           writeOperator: tf,
-           writePunctuation: tf,
-           writeSpace: tf,
-           writeStringLiteral: tf,
-           writeLiteral: tf,
-           writeParameter: tf,
-           writeProperty: tf,
-           writeSymbol: (ff, If) => tf(ff),
- ... (20 more removed lines; see GitHub link above)
+       get openEnd() {
+         return (2 & this.open) > 0
```

#### 640. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11871-L11877` → after: `L14836-L14841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14836-L14841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14836-L14841) · [Before (L11871-L11877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11871-L11877)

```diff
- 
-       function mz(ff, tf) {
-         return hz(ff, tf, Om)
-       }
- 
-       function hz(ff, tf, If) {
-         return ff !== tf && If.some((If => !Bl(bK(ff, If), bK(tf, If))))
+       static addTree(xx) {
+         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
+           Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           Kx = [new gx(0, xx.length, xx, 0, !1, Hx)];
+         for (let rx of Ex) rx.to > xx.length && Kx.push(rx);
+         return Kx
```

#### 641. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11879-L11886` → after: `L14843-L14864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14843-L14864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14843-L14864) · [Before (L11879-L11886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11879-L11886)

```diff
- 
-       function vz(ff, tf) {
-         for (;;) {
-           const If = tf(ff);
-           if ("quit" === If) return;
-           if (void 0 !== If) return If;
-           if (Rj(ff)) return;
-           ff = ff.parent
+       static applyChanges(xx, Ex) {
+         let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 128;
+         if (!Ex.length) return xx;
+         let Kx = [],
+           rx = 1,
+           vx = xx.length ? xx[0] : null;
+         for (let Bx = 0, ox = 0, fx = 0;; Bx++) {
+           let cx = Bx < Ex.length ? Ex[Bx] : null,
+             Tx = cx ? cx.fromA : 1e9;
+           if (Tx - ox >= Hx)
+             for (; vx && vx.from < Tx;) {
+               let Ex = vx;
+               if (ox >= Ex.from || Tx <= Ex.to || fx) {
+                 let xx = Math.max(Ex.from, ox) - fx,
+                   Hx = Math.min(Ex.to, Tx) - fx;
+                 Ex = xx >= Hx ? null : new gx(xx, Hx, Ex.tree, Ex.offset + fx, Bx > 0, !!cx)
+ ... (6 more added lines; see GitHub link above)
```

#### 642. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11889-L11895` → after: `L14868-L14871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14868-L14871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14868-L14871) · [Before (L11889-L11895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11889-L11895)

```diff
- 
-       function Nz(ff, tf) {
-         const If = ff.entries();
-         for (const [bf, ef] of If) {
-           const ff = tf(ef, bf);
-           if (ff) return ff
-         }
+     }
+     class Vx {
+       startParse(xx, Ex, Hx) {
+         return "string" == typeof xx && (xx = new Ix(xx)), Hx = Hx ? Hx.length ? Hx.map((xx => new vx(xx.from, xx.to))) : [new vx(0, 0)] : [new vx(0, xx.length)], this.createParse(xx, Ex || [], Hx)
```

#### 643. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11897-L11901` → after: `L14873-L14876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14873-L14876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14873-L14876) · [Before (L11897-L11901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11897-L11901)

```diff
- 
-       function Gz(ff, tf) {
-         const If = ff.keys();
-         for (const bf of If) {
-           const ff = tf(bf);
+       parse(xx, Ex, Hx) {
+         let Kx = this.startParse(xx, Ex, Hx);
+         for (;;) {
+           let xx = Kx.advance();
```

#### 644. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11905-L11931` → after: `L14880-L14883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14880-L14883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14880-L14883) · [Before (L11905-L11931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11905-L11931)

```diff
- 
-       function Zz(ff, tf) {
-         ff.forEach(((ff, If) => {
-           tf.set(If, ff)
-         }))
-       }
- 
-       function xz(ff) {
-         const tf = Pz.getText();
-         try {
-           return ff(Pz), Pz.getText()
-         } finally {
-           Pz.clear(), Pz.writeKeyword(tf)
-         }
-       }
- 
- ... (11 more removed lines; see GitHub link above)
+     }
+     class Ix {
+       constructor(xx) {
+         this.string = xx
```

#### 645. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11933-L11935` → after: `L14885-L14886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14885-L14886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14885-L14886) · [Before (L11933-L11935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11933-L11935)

```diff
- 
-       function qz(ff) {
-         return ff.resolvedModule
+       get length() {
+         return this.string.length
```

#### 646. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11937-L11939` → after: `L14888-L14889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14888-L14889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14888-L14889) · [Before (L11937-L11939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11937-L11939)

```diff
- 
-       function gz(ff) {
-         return ff.resolvedTypeReferenceDirective
+       chunk(xx) {
+         return this.string.slice(xx)
```

#### 647. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11941-L11951` → after: `L14891-L14892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14891-L14892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14891-L14892) · [Before (L11941-L11951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11941-L11951)

```diff
- 
-       function pz(ff, tf, If, bf, ef) {
-         var Lf;
-         const nf = null == (Lf = tf.getResolvedModule(ff, If, bf)) ? void 0 : Lf.alternateResult,
-           Ef = nf && (2 === Yk(tf.getCompilerOptions()) ? [SE.There_are_types_at_0_but_this_result_could_not_be_resolved_under_your_current_moduleResolution_setting_Consider_updating_to_node16_nodenext_or_bundler, [nf]] : [SE.There_are_types_at_0_but_this_result_could_not_be_reso … [truncated]
-           af = Ef ? Ek(void 0, Ef[0], ...Ef[1]) : tf.typesPackageExists(ef) ? Ek(void 0, SE.If_the_0_package_actually_exposes_this_module_consider_sending_a_pull_request_to_amend_https_Colon_Slash_Slashgithub_com_SlashDefinitelyTyped_SlashDefinitelyTyped_Slashtree_Slashmaster_Sla … [truncated]
-         return af && (af.repopulateInfo = () => ({
-           moduleReference: If,
-           mode: bf,
-           packageName: ef === If ? void 0 : ef
-         })), af
+       get lineChunks() {
+         return !1
```

#### 648. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11953-L11959` → after: `L14894-L14895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14894-L14895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14894-L14895) · [Before (L11953-L11959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11953-L11959)

```diff
- 
-       function Fz(ff) {
-         const tf = ul(ff.fileName),
-           If = ff.packageJsonScope,
-           bf = ".ts" === tf ? ".mts" : ".js" === tf ? ".mjs" : void 0,
-           ef = If && !If.contents.packageJsonContent.type ? bf ? Ek(void 0, SE.To_convert_this_file_to_an_ECMAScript_module_change_its_file_extension_to_0_or_add_the_field_type_Colon_module_to_1, bf, bE(If.packageDirectory, "package.json")) : Ek(void 0, SE.To_convert_this_file_to … [truncated]
-         return ef.repopulateInfo = () => !0, ef
+       read(xx, Ex) {
+         return this.string.slice(xx, Ex)
```

#### 649. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11961-L11962` → after: `L14897-L14915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14897-L14915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14897-L14915) · [Before (L11961-L11962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11961-L11962)

```diff
- 
-       function Hz(ff) {
+     }
+     new Bx({
+       perNode: !0
+     })
+   },
+   53455: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => hx,
+       e: () => fx,
+       g: () => px,
+       k: () => Dx
+     });
+     var Kx = Hx(53449);
+     let rx = 0;
+     class vx {
+       constructor(xx, Ex, Hx, Kx) {
+ ... (3 more added lines; see GitHub link above)
```

#### 650. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11964-L11967` → after: `L14917-L14920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14917-L14920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14917-L14920) · [Before (L11964-L11967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11964-L11967)

```diff
-           name: tf,
-           subModuleName: If
-         } = ff;
-         return If ? `${tf}/${If}` : tf
+           name: xx
+         } = this;
+         for (let Ex of this.modified) Ex.name && (xx = `${Ex.name}(${xx})`);
+         return xx
```

#### 651. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11969-L11971` → after: `L14922-L14928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14922-L14928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14922-L14928) · [Before (L11969-L11971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11969-L11971)

```diff
- 
-       function fu(ff) {
-         return `${Hz(ff)}@${ff.version}${ff.peerDependencies??""}`
+       static define(xx, Ex) {
+         let Hx = "string" == typeof xx ? xx : "?";
+         if (xx instanceof vx && (Ex = xx), null === Ex || void 0 === Ex ? void 0 : Ex.base) throw new Error("Can not derive from a modified tag");
+         let Kx = new vx(Hx, [], null, []);
+         if (Kx.set.push(Kx), Ex)
+           for (let rx of Ex.set) Kx.set.push(rx);
+         return Kx
```

#### 652. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11973-L11975` → after: `L14930-L14932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14930-L14932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14930-L14932) · [Before (L11973-L11975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11973-L11975)

```diff
- 
-       function tu(ff, tf) {
-         return ff === tf || ff.resolvedTypeReferenceDirective === tf.resolvedTypeReferenceDirective || !!ff.resolvedTypeReferenceDirective && !!tf.resolvedTypeReferenceDirective && ff.resolvedTypeReferenceDirective.resolvedFileName === tf.resolvedTypeReferenceDirective.resolvedFi … [truncated]
+       static defineModifier(xx) {
+         let Ex = new ox(xx);
+         return xx => xx.modified.indexOf(Ex) > -1 ? xx : ox.get(xx.base || xx, xx.modified.concat(Ex).sort(((xx, Ex) => xx.id - Ex.id)))
```

#### 653. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11977-L11985` → after: `L14934-L14961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14934-L14961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14934-L14961) · [Before (L11977-L11985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11977-L11985)

```diff
- 
-       function Iu(ff, tf, If, bf) {
-         Jb.assert(ff.length === tf.length);
-         for (let ef = 0; ef < ff.length; ef++) {
-           const Lf = tf[ef],
-             nf = If(ff[ef]);
-           if (nf ? !Lf || !bf(nf, Lf) : Lf) return !0
-         }
-         return !1
+     }
+     let Bx = 0;
+     class ox {
+       constructor(xx) {
+         this.name = xx, this.instances = [], this.id = Bx++
+       }
+       static get(xx, Ex) {
+         if (!Ex.length) return xx;
+         let Hx = Ex[0].instances.find((Hx => {
+           return Hx.base == xx && (Kx = Ex, rx = Hx.modified, Kx.length == rx.length && Kx.every(((xx, Ex) => xx == rx[Ex])));
+           var Kx, rx
+         }));
+         if (Hx) return Hx;
+         let Kx = [],
+           rx = new vx(xx.name, Kx, xx, Ex);
+         for (let vx of Ex) vx.instances.push(rx);
+ ... (12 more added lines; see GitHub link above)
```

#### 654. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11988-L11991` → after: `L14965-L14995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14965-L14995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14965-L14995) · [Before (L11988-L11991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11988-L11991)

```diff
-       function bu(ff) {
-         return function(ff) {
-           if (!(2097152 & ff.flags)) {
-             (0 !== (262144 & ff.flags) || Vy(ff, bu)) && (ff.flags |= 1048576), ff.flags |= 2097152
+     function fx(xx) {
+       let Ex = Object.create(null);
+       for (let Hx in xx) {
+         let Kx = xx[Hx];
+         Array.isArray(Kx) || (Kx = [Kx]);
+         for (let xx of Hx.split(" "))
+           if (xx) {
+             let Hx = [],
+               rx = 2,
+               vx = xx;
+             for (let Ex = 0;;) {
+               if ("..." == vx && Ex > 0 && Ex + 3 == xx.length) {
+                 rx = 1;
+                 break
+               }
+               let Kx = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(vx);
+ ... (15 more added lines; see GitHub link above)
```

#### 655. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11995-L11997` → after: `L14998-L15007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R14998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L14998-L15007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L14998-L15007) · [Before (L11995-L11997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L11995-L11997)

```diff
- 
-       function eu(ff) {
-         for (; ff && 308 !== ff.kind;) ff = ff.parent;
+       return cx.add(Ex)
+     }
+     const cx = new Kx.i({
+       combine(xx, Ex) {
+         let Hx, Kx, rx;
+         for (; xx || Ex;) {
+           if (!xx || Ex && xx.depth >= Ex.depth ? (rx = Ex, Ex = Ex.next) : (rx = xx, xx = xx.next), Hx && Hx.mode == rx.mode && !rx.context && !Hx.context) continue;
+           let vx = new Tx(rx.tags, rx.mode, rx.context);
+           Hx ? Hx.next = vx : Kx = vx, Hx = vx
+         }
```

#### 656. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L12000-L12002` → after: `L15010-L15052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R15010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L15010-L15052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L15010-L15052) · [Before (L12000-L12002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L12000-L12002)

```diff
- 
-       function Lu(ff) {
-         return eu(ff.valueDeclaration || bX(ff))
+     });
+     class Tx {
+       constructor(xx, Ex, Hx, Kx) {
+         this.tags = xx, this.mode = Ex, this.context = Hx, this.next = Kx
+       }
+       get opaque() {
+         return 0 == this.mode
+       }
+       get inherit() {
+         return 1 == this.mode
+       }
+       sort(xx) {
+         return !xx || xx.depth < this.depth ? (this.next = xx, this) : (xx.next = this.sort(xx.next), xx)
+       }
+       get depth() {
+         return this.context ? this.context.length : 0
+ ... (27 more added lines; see GitHub link above)
```

#### 657. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L12005-L12006` → after: `L15056-L15065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R15056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L15056-L15065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L15056-L15065) · [Before (L12005-L12006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L12005-L12006)

```diff
-       function nu(ff, tf) {
-         return !!ff && (1 === ff.scriptKind || 2 === ff.scriptKind) && !ff.checkJsDirective && void 0 === tf
+     function hx(xx, Ex, Hx) {
+       let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+         rx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : xx.length,
+         vx = new Px(Kx, Array.isArray(Ex) ? Ex : [Ex], Hx);
+       vx.highlightRange(xx.cursor(), Kx, rx, "", vx.highlighters), vx.flush(rx)
+     }
+     Tx.empty = new Tx([], 2, null);
+     class Px {
+       constructor(xx, Ex, Hx) {
+         this.at = xx, this.highlighters = Ex, this.span = Hx, this.class = ""
```

#### 658. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L12008-L12018` → after: `L15067-L15068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R15067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L15067-L15068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L15067-L15068) · [Before (L12008-L12018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L12008-L12018)

```diff
- 
-       function Eu(ff) {
-         switch (ff.kind) {
-           case 242:
-           case 270:
-           case 249:
-           case 250:
-           case 251:
-             return !0
-         }
-         return !1
+       startSpan(xx, Ex) {
+         Ex != this.class && (this.flush(xx), xx > this.at && (this.at = xx), this.class = Ex)
```

#### 659. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L12020-L12022` → after: `L15070-L15071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R15070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L15070-L15071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L15070-L15071) · [Before (L12020-L12022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L12020-L12022)

```diff
- 
-       function au(ff, tf) {
-         return Jb.assert(ff >= 0), na(tf)[ff]
+       flush(xx) {
+         xx > this.at && this.class && this.span(this.at, xx, this.class)
```

#### 660. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L12024-L12028` → after: `L15073-L15348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R15073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L15073-L15348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L15073-L15348) · [Before (L12024-L12028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L12024-L12028)

```diff
- 
-       function du(ff) {
-         const tf = eu(ff),
-           If = ca(tf, ff.pos);
-         return `${tf.fileName}(${If.line+1},${If.character+1})`
+       highlightRange(xx, Ex, Hx, rx, vx) {
+         let {
+           type: Bx,
+           from: ox,
+           to: fx
+         } = xx;
+         if (ox >= Hx || fx <= Ex) return;
+         Bx.isTop && (vx = this.highlighters.filter((xx => !xx.scope || xx.scope(Bx))));
+         let px = rx,
+           hx = function(xx) {
+             let Ex = xx.type.prop(cx);
+             for (; Ex && Ex.context && !xx.matchContext(Ex.context);) Ex = Ex.next;
+             return Ex || null
+           }(xx) || Tx.empty,
+           Px = function(xx, Ex) {
+             let Hx = null;
+ ... (260 more added lines; see GitHub link above)
```

#### 661. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L12030-L12041` → after: `L15350-L15439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R15350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L15350-L15439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L15350-L15439) · [Before (L12030-L12041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L12030-L12041)

```diff
- 
-       function cu(ff, tf) {
-         Jb.assert(ff >= 0);
-         const If = na(tf),
-           bf = ff,
-           ef = tf.text;
-         if (bf + 1 === If.length) return ef.length - 1;
-         {
-           const ff = If[bf];
-           let tf = If[bf + 1] - 1;
-           for (Jb.assert(za(ef.charCodeAt(tf))); ff <= tf && za(ef.charCodeAt(tf));) tf--;
-           return tf
+     }
+     const px = Tx(Sx, 0),
+       hx = Tx(Yx, 0),
+       Px = Tx(((xx, Ex) => Yx(xx, Ex, function(xx) {
+         let Ex = [];
+         for (let Hx of xx.selection.Ph) {
+           let Kx = xx.doc.lineAt(Hx.from),
+             rx = Hx.to <= Kx.to ? Kx : xx.doc.lineAt(Hx.to);
+           rx.from > Kx.from && rx.from == Hx.to && (rx = Hx.to == Kx.to + 1 ? Kx : xx.doc.lineAt(Hx.to - 1));
+           let vx = Ex.length - 1;
+           vx >= 0 && Ex[vx].to > Kx.from ? Ex[vx].to = rx.to : Ex.push({
+             from: Kx.from + /^\s*/.exec(Kx.text)[0].length,
+             to: rx.to
+           })
+         }
+         return Ex
+ ... (74 more added lines; see GitHub link above)
```

#### 662. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L12045-L12046` → after: `L15445-L15477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R15445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L15445-L15477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L15445-L15477) · [Before (L12045-L12046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L12045-L12046)

```diff
-       function su(ff, tf, If) {
-         return !(If && If(tf)) && !ff.identifiers.has(tf)
+     function Sx(xx, Ex) {
+       let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ex.selection.Ph,
+         Kx = [],
+         rx = -1;
+       xx: for (let {
+           from: vx,
+           to: Bx
+         }
+         of Hx) {
+         let xx, Hx = Kx.length,
+           ox = 1e9;
+         for (let fx = vx; fx <= Bx;) {
+           let Hx = Ex.doc.lineAt(fx);
+           if (void 0 == xx && (xx = Zx(Ex, Hx.from).line, !xx)) continue xx;
+           if (Hx.from > rx && (vx == Bx || Bx > Hx.from)) {
+             rx = Hx.from;
+ ... (17 more added lines; see GitHub link above)
```

#### 663. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L12048-L12050` → after: `L15479-L15496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R15479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L15479-L15496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L15479-L15496) · [Before (L12048-L12050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L12048-L12050)

```diff
- 
-       function Du(ff) {
-         return void 0 === ff || ff.pos === ff.end && ff.pos >= 0 && 1 !== ff.kind
+       if (2 != xx && Kx.some((xx => xx.comment < 0 && (!xx.empty || xx.single)))) {
+         let xx = [];
+         for (let {
+             line: Ex,
+             token: rx,
+             indent: vx,
+             empty: Bx,
+             single: ox
+           }
+           of Kx) !ox && Bx || xx.push({
+           from: Ex.from + vx,
+           insert: rx + " "
+         });
+         let Hx = Ex.changes(xx);
+         return {
+           changes: Hx,
+ ... (2 more added lines; see GitHub link above)
```

#### 664. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L12053-L12054` → after: `L15558-L15589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R15558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L15558-L15589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L15558-L15589) · [Before (L12053-L12054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L12053-L12054)

```diff
-       function zu(ff) {
-         return !Du(ff)
+     function tx(xx, Ex) {
+       return function(Hx) {
+         let {
+           state: Kx,
+           dispatch: rx
+         } = Hx;
+         if (!Ex && Kx.readOnly) return !1;
+         let vx = Kx.field(Rx, !1);
+         if (!vx) return !1;
+         let Bx = vx.pop(xx, Kx, Ex);
+         return !!Bx && (rx(Bx), !0)
+       }
+     }
+     const Ax = tx(0, !1),
+       bx = tx(1, !1),
+       Qx = tx(0, !0),
+ ... (16 more added lines; see GitHub link above)
```

#### 665. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L12056-L12058` → after: `L15591-L15592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R15591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L15591-L15592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L15591-L15592) · [Before (L12056-L12058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L12056-L12058)

```diff
- 
-       function uu(ff, tf) {
-         return iA(ff) ? tf === ff.expression : HA(ff) ? tf === ff.modifiers : qA(ff) ? tf === ff.initializer : gA(ff) ? tf === ff.questionToken && Ws(ff) : Aj(ff) ? tf === ff.modifiers || tf === ff.questionToken || tf === ff.exclamationToken || Xu(ff.modifiers, tf, ps) : Sj(ff) ? … [truncated]
+       static fromJSON(xx) {
+         return new wx(xx.changes && Bx.ChangeSet.fromJSON(xx.changes), [], xx.mapped && Bx.h.fromJSON(xx.mapped), xx.startSelection && Bx.o.fromJSON(xx.startSelection), xx.selectionsAfter.map(Bx.o.fromJSON))
```

#### 666. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L12060-L12062` → after: `L15594-L15600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R15594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L15594-L15600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L15594-L15600) · [Before (L12060-L12062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L12060-L12062)

```diff
- 
-       function Xu(ff, tf, If) {
-         return !(!ff || LI(tf) || !If(tf)) && Kf(ff, tf)
+       static fromTransaction(xx, Ex) {
+         let Hx = Xx;
+         for (let Kx of xx.startState.facet(ux)) {
+           let Ex = Kx(xx);
+           Ex.length && (Hx = Hx.concat(Ex))
+         }
+         return !Hx.length && xx.changes.empty ? null : new wx(xx.changes.invert(xx.startState.doc), Hx, void 0, Ex || xx.startState.selection, Xx)
```

#### 667. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L12064-L12069` → after: `L15602-L15603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R15602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L15602-L15603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L15602-L15603) · [Before (L12064-L12069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L12064-L12069)

```diff
- 
-       function ou(ff, tf, If) {
-         if (void 0 === tf || 0 === tf.length) return ff;
-         let bf = 0;
-         for (; bf < ff.length && If(ff[bf]); ++bf);
-         return ff.splice(bf, 0, ...tf), ff
+       static selection(xx) {
+         return new wx(void 0, Xx, void 0, void 0, xx)
```

#### 668. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L12072-L12077` → after: `L15607-L15611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R15607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L15607-L15611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L15607-L15611) · [Before (L12072-L12077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L12072-L12077)

```diff
-       function Cu(ff, tf, If) {
-         if (void 0 === tf) return ff;
-         let bf = 0;
-         for (; bf < ff.length && If(ff[bf]); ++bf);
-         return ff.splice(bf, 0, tf), ff
-       }
+     function Dx(xx, Ex, Hx, Kx) {
+       let rx = Ex + 1 > Hx + 20 ? Ex - Hx - 1 : 0,
+         vx = xx.slice(rx, Ex);
+       return vx.push(Kx), vx
+     }
```

#### 669. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L12079-L12081` → after: `L15613-L15617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R15613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L15613-L15617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L15613-L15617) · [Before (L12079-L12081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L12079-L12081)

```diff
-       function wu(ff) {
-         return to(ff) || !!(2097152 & hu(ff))
-       }
+     function Fx(xx, Ex) {
+       return xx.length ? Ex.length ? xx.concat(Ex) : xx : Ex
+     }
+     const Xx = [],
+       qx = 200;
```

#### 670. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L12083-L12084` → after: `L15619-L15623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R15619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L15619-L15623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L15619-L15623) · [Before (L12083-L12084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L12083-L12084)

```diff
-       function Uu(ff, tf) {
-         return ou(ff, tf, to)
+     function gx(xx, Ex) {
+       if (xx.length) {
+         let Hx = xx[xx.length - 1],
+           Kx = Hx.selectionsAfter.slice(Math.max(0, Hx.selectionsAfter.length - qx));
+         return Kx.length && Kx[Kx.length - 1].eq(Ex) ? xx : (Kx.push(Ex), Dx(xx, xx.length - 1, 1e9, Hx.setSelAfter(Kx)))
```

#### 671. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L12087-L12089` → after: `L15628-L15632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R15628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L15628-L15632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L15628-L15632) · [Before (L12087-L12089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L12087-L12089)

```diff
-       function Ju(ff, tf) {
-         return ou(ff, tf, wu)
-       }
+     function Vx(xx) {
+       let Ex = xx[xx.length - 1],
+         Hx = xx.slice();
+       return Hx[xx.length - 1] = Ex.setSelAfter(Ex.selectionsAfter.slice(0, Ex.selectionsAfter.length - 1)), Hx
+     }
```

#### 672. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L12091-L12092` → after: `L15634-L15662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R15634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L15634-L15662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L15634-L15662) · [Before (L12091-L12092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L12091-L12092)

```diff
-       function ru(ff, tf) {
-         return Cu(ff, tf, to)
+     function Ix(xx, Ex) {
+       if (!xx.length) return xx;
+       let Hx = xx.length,
+         Kx = Xx;
+       for (; Hx;) {
+         let rx = lx(xx[Hx - 1], Ex, Kx);
+         if (rx.changes && !rx.changes.empty || rx.effects.length) {
+           let Ex = xx.slice(0, Hx);
+           return Ex[Hx - 1] = rx, Ex
+         }
+         Ex = rx.mapped, Hx--, Kx = rx.selectionsAfter
+       }
+       return Kx.length ? [wx.selection(Kx)] : Xx
+     }
+ 
+     function lx(xx, Ex, Hx) {
+ ... (13 more added lines; see GitHub link above)
```

#### 673. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L12094-L12096` → after: `L15664-L15665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R15664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L15664-L15665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L15664-L15665) · [Before (L12094-L12096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L12094-L12096)

```diff
- 
-       function Tu(ff, tf) {
-         return Cu(ff, tf, wu)
+       isolate() {
+         return this.prevTime ? new Ux(this.done, this.undone) : this
```

#### 674. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L12098-L12104` → after: `L15667-L15680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R15667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L15667-L15680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L15667-L15680) · [Before (L12098-L12104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L12098-L12104)

```diff
- 
-       function Ou(ff, tf, If) {
-         if (47 === ff.charCodeAt(tf + 1) && tf + 2 < If && 47 === ff.charCodeAt(tf + 2)) {
-           const bf = ff.substring(tf, If);
-           return !!(ao.test(bf) || Do.test(bf) || zo.test(bf) || co.test(bf) || so.test(bf) || uo.test(bf))
-         }
-         return !1
+       addChanges(xx, Ex, Hx, Kx, rx) {
+         let vx = this.done,
+           ox = vx[vx.length - 1];
+         return vx = ox && ox.changes && !ox.changes.empty && xx.changes && (!Hx || yx.test(Hx)) && (!ox.selectionsAfter.length && Ex - this.prevTime < Kx.newGroupDelay && Kx.joinToEvent(rx, function(xx, Ex) {
+           let Hx = [],
+             Kx = !1;
+           return xx.iterChangedRanges(((xx, Ex) => Hx.push(xx, Ex))), Ex.iterChangedRanges(((xx, Ex, rx, vx) => {
+             for (let Bx = 0; Bx < Hx.length;) {
+               let xx = Hx[Bx++],
+                 Ex = Hx[Bx++];
+               vx >= xx && rx <= Ex && (Kx = !0)
+             }
+           })), Kx
+         }(ox.changes, xx.changes)) || "input.type.compose" == Hx) ? Dx(vx, vx.length - 1, Kx.minDepth, new wx(xx.changes.compose(ox.changes), Fx(Bx.L.mapEffects(xx.effects, ox.changes), ox.effects), ox.mapped, ox.startSelection, Xx)) : Dx(vx, vx.length, Kx.minDepth, xx), new Ux(v … [truncated]
```

#### 675. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L12106-L12108` → after: `L15682-L15685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R15682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L15682-L15685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L15682-L15685) · [Before (L12106-L12108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L12106-L12108)

```diff
- 
-       function ku(ff, tf) {
-         return 42 === ff.charCodeAt(tf + 1) && 33 === ff.charCodeAt(tf + 2)
+       addSelection(xx, Ex, Hx, Kx) {
+         let rx = this.done.length ? this.done[this.done.length - 1].selectionsAfter : Xx;
+         return rx.length > 0 && Ex - this.prevTime < Kx && Hx == this.prevUserEvent && Hx && /^select($|\.)/.test(Hx) && (vx = rx[rx.length - 1], Bx = xx, vx.Ph.length == Bx.Ph.length && 0 === vx.Ph.filter(((xx, Ex) => xx.empty != Bx.Ph[Ex].empty)).length) ? this : new Ux(gx(this … [truncated]
+         var vx, Bx
```

#### 676. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L12110-L12127` → after: `L15687-L15719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R15687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L15687-L15719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L15687-L15719) · [Before (L12110-L12127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L12110-L12127)

```diff
- 
-       function Ku(ff, tf) {
-         const If = new Map(tf.map((tf => [`${ca(ff,tf.range.end).line}`, tf]))),
-           bf = new Map;
-         return {
-           getUnusedExpectations: function() {
-             return Nt(If.entries()).filter((ff => {
-               let [tf, If] = ff;
-               return 0 === If.type && !bf.get(tf)
-             })).map((ff => {
-               let [tf, If] = ff;
-               return If
-             }))
-           },
-           markUsed: function(ff) {
-             if (!If.has(`${ff}`)) return !1;
- ... (2 more removed lines; see GitHub link above)
+       addMapping(xx) {
+         return new Ux(Ix(this.done, xx), Ix(this.undone, xx), this.prevTime, this.prevUserEvent)
+       }
+       pop(xx, Ex, Hx) {
+         let Kx = 0 == xx ? this.done : this.undone;
+         if (0 == Kx.length) return null;
+         let rx = Kx[Kx.length - 1],
+           vx = rx.selectionsAfter[0] || (rx.startSelection ? rx.startSelection.map(rx.changes.invertedDesc, 1) : Ex.selection);
+         if (Hx && rx.selectionsAfter.length) return Ex.update({
+           selection: rx.selectionsAfter[rx.selectionsAfter.length - 1],
+           annotations: dx.of({
+             side: xx,
+             rest: Vx(Kx),
+             selection: vx
+           }),
+           userEvent: 0 == xx ? "select.undo" : "select.redo",
+ ... (17 more added lines; see GitHub link above)
```

#### 677. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L12129-L12138` → after: `L15721-L15822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R15721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L15721-L15822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L15721-L15822) · [Before (L12129-L12138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L12129-L12138)

```diff
-       }
- 
-       function lu(ff, tf, If) {
-         if (Du(ff)) return ff.pos;
-         if (nz(ff) || 12 === ff.kind) return Ja((tf ?? eu(ff)).text, ff.pos, !1, !0);
-         if (If && sz(ff)) return lu(ff.jsDoc[0], tf);
-         if (353 === ff.kind) {
-           tf ?? (tf = eu(ff));
-           const bf = Jt(YR(ff, tf));
-           if (bf) return lu(bf, tf, If)
+         return null
+       }
+     }
+     Ux.empty = new Ux(Xx, Xx);
+     const kx = [{
+       key: "Mod-z",
+       run: Ax,
+       preventDefault: !0
+     }, {
+       key: "Mod-y",
+       mac: "Mod-Shift-z",
+       run: bx,
+       preventDefault: !0
+     }, {
+       linux: "Ctrl-Shift-z",
+       run: bx,
+ ... (86 more added lines; see GitHub link above)
```

#### 678. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L12140-L12159` → after: `L15824-L15830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R15824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L15824-L15830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L15824-L15830) · [Before (L12140-L12159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L12140-L12159)

```diff
-         return Ja((tf ?? eu(ff)).text, ff.pos, !1, !1, KC(ff))
-       }
- 
-       function Bu(ff, tf) {
-         const If = !Du(ff) && ey(ff) ? Tf(ff.modifiers, WA) : void 0;
-         return If ? Ja((tf || eu(ff)).text, If.end) : lu(ff, tf)
-       }
- 
-       function Qu(ff, tf) {
-         const If = !Du(ff) && ey(ff) && ff.modifiers ? Kt(ff.modifiers) : void 0;
-         return If ? Ja((tf || eu(ff)).text, If.end) : lu(ff, tf)
-       }
- 
-       function Yu(ff, tf) {
-         let If = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         return Ru(ff.text, tf, If)
- ... (4 more removed lines; see GitHub link above)
+         Ex = xx.scrollDOM.clientHeight - Kx - rx
+       } else Ex = (xx.dom.ownerDocument.defaultView || window).innerHeight;
+       return {
+         marginTop: Kx,
+         marginBottom: rx,
+         selfScroll: Hx,
+         height: Math.max(xx.defaultLineHeight, Ex - 5)
```

#### 679. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L12162-L12167` → after: `L15834-L15849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R15834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L15834-L15849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L15834-L15849) · [Before (L12162-L12167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L12162-L12167)

```diff
-       function Su(ff) {
-         return 11 === ff.kind ? ff.text : Gd(ff.escapedText)
-       }
- 
-       function Vu(ff) {
-         return 11 === ff.kind ? Nd(ff.text) : ff.escapedText
+     function KE(xx, Ex) {
+       let Hx, Kx = HE(xx),
+         {
+           state: rx
+         } = xx,
+         vx = Mx(rx.selection, (Hx => Hx.empty ? xx.moveVertically(Hx, Ex, Kx.height) : mx(Hx, Ex)));
+       if (vx.eq(rx.selection)) return !1;
+       if (Kx.selfScroll) {
+         let Ex = xx.coordsAtPos(rx.selection.main.head),
+           Bx = xx.scrollDOM.getBoundingClientRect(),
+           fx = Bx.top + Kx.marginTop,
+           cx = Bx.bottom - Kx.marginBottom;
+         Ex && Ex.top > fx && Ex.bottom < cx && (Hx = ox.h.scrollIntoView(vx.main.head, {
+           y: "start",
+           yMargin: Ex.top - fx
+         }))
```

#### 680. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L12170-L12194` → after: `L15880-L15946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R15880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L15880-L15946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L15880-L15946) · [Before (L12170-L12194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L12170-L12194)

```diff
-       function ju(ff) {
-         return "default" === (11 === ff.kind ? ff.text : ff.escapedText)
-       }
- 
-       function Ru(ff, tf) {
-         let If = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         if (Du(tf)) return "";
-         let bf = ff.substring(If ? tf.pos : Ja(ff, tf.pos), tf.end);
-         return function(ff) {
-           return !!md(ff, yj)
-         }(tf) && (bf = bf.split(/\r\n|\n|\r/).map((ff => ff.replace(/^\s*\*/, "").trimStart())).join("\n")), bf
-       }
- 
-       function Pu(ff) {
-         let tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         return Yu(eu(ff), ff, tf)
- ... (9 more removed lines; see GitHub link above)
+     function fE(xx, Ex) {
+       let Hx = Mx(xx.state.selection, (xx => {
+         let Hx = Ex(xx);
+         return Bx.o.range(xx.anchor, Hx.head, Hx.goalColumn, Hx.bidiLevel || void 0, Hx.assoc)
+       }));
+       return !Hx.eq(xx.state.selection) && (xx.dispatch(Jx(xx.state, Hx)), !0)
+     }
+ 
+     function cE(xx, Ex) {
+       return fE(xx, (Hx => xx.moveByChar(Hx, Ex)))
+     }
+     const TE = xx => cE(xx, !Ox(xx)),
+       pE = xx => cE(xx, Ox(xx));
+ 
+     function hE(xx, Ex) {
+       return fE(xx, (Hx => xx.moveByGroup(Hx, Ex)))
+ ... (51 more added lines; see GitHub link above)
```

#### 681. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L12196-L12198` → after: `L15948-L15963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R15948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L15948-L15963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L15948-L15963) · [Before (L12196-L12198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L12196-L12198)

```diff
-       function hu(ff) {
-         const tf = ff.emitNode;
-         return tf && tf.flags || 0
+     function tE(xx, Ex) {
+       let {
+         state: Hx
+       } = xx, Kx = Hx.selection, rx = Hx.selection.Ph.slice();
+       for (let vx of Hx.selection.Ph) {
+         let Kx = Hx.doc.lineAt(vx.head);
+         if (Ex ? Kx.to < xx.state.doc.length : Kx.from > 0)
+           for (let Hx = vx;;) {
+             let vx = xx.moveVertically(Hx, Ex);
+             if (vx.head < Kx.from || vx.head > Kx.to) {
+               rx.some((xx => xx.head == vx.head)) || rx.push(vx);
+               break
+             }
+             if (vx.head == Hx.head) break;
+             Hx = vx
+           }
```

#### 682. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L12201-L12407` → after: `L15968-L15990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R15968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L15968-L15990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L15968-L15990) · [Before (L12201-L12407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L12201-L12407)

```diff
-       function vu(ff) {
-         const tf = ff.emitNode;
-         return tf && tf.internalFlags || 0
-       }
-       var Nu = JI((() => new Map(Object.entries({
-           Array: new Map(Object.entries({
-             es2015: ["find", "findIndex", "fill", "copyWithin", "entries", "keys", "values"],
-             es2016: ["includes"],
-             es2019: ["flat", "flatMap"],
-             es2022: ["at"],
-             es2023: ["findLastIndex", "findLast", "toReversed", "toSorted", "toSpliced", "with"]
-           })),
-           Iterator: new Map(Object.entries({
-             es2015: df
-           })),
-           AsyncIterator: new Map(Object.entries({
- ... (191 more removed lines; see GitHub link above)
+     function AE(xx, Ex) {
+       if (xx.state.readOnly) return !1;
+       let Hx = "delete.selection",
+         {
+           state: Kx
+         } = xx,
+         rx = Kx.changeByRange((Kx => {
+           let {
+             from: rx,
+             to: vx
+           } = Kx;
+           if (rx == vx) {
+             let Bx = Ex(Kx);
+             Bx < rx ? (Hx = "delete.backward", Bx = bE(xx, Bx, !1)) : Bx > rx && (Hx = "delete.forward", Bx = bE(xx, Bx, !0)), rx = Math.min(rx, Bx), vx = Math.max(vx, Bx)
+           } else rx = bE(xx, rx, !1), vx = bE(xx, vx, !0);
+           return rx == vx ? {
+ ... (7 more added lines; see GitHub link above)
```

#### 683. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L12409-L12424` → after: `L15992-L16032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R15992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L15992-L16032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L15992-L16032) · [Before (L12409-L12424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L12409-L12424)

```diff
-           case 15:
-           case 16:
-           case 17:
-           case 18: {
-             const tf = 1 & If || 16777216 & hu(ff) ? JJ : TJ,
-               bf = ff.rawText ?? sJ(tf(ff.text, 96));
-             switch (ff.kind) {
-               case 15:
-                 return "`" + bf + "`";
-               case 16:
-                 return "`" + bf + "${";
-               case 17:
-                 return "}" + bf + "${";
-               case 18:
-                 return "}" + bf + "`"
-             }
+         }));
+       return !rx.changes.empty && (xx.dispatch(Kx.update(rx, {
+         scrollIntoView: !0,
+         userEvent: Hx,
+         effects: "delete.selection" == Hx ? ox.h.announce.of(Kx.phrase("Selection deleted")) : void 0
+       })), !0)
+     }
+ 
+     function bE(xx, Ex, Hx) {
+       if (xx instanceof ox.h)
+         for (let Kx of xx.state.facet(ox.h.atomicRanges).map((Ex => Ex(xx)))) Kx.between(Ex, Ex, ((xx, Kx) => {
+           xx < Ex && Kx > Ex && (Ex = Hx ? Kx : xx)
+         }));
+       return Ex
+     }
+     const QE = (xx, Ex, Hx) => AE(xx, (Kx => {
+ ... (25 more added lines; see GitHub link above)
```

#### 684. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L12427-L12431` → after: `L16035-L16039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R16035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L16035-L16039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L16035-L16039) · [Before (L12427-L12431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L12427-L12431)

```diff
-           case 9:
-           case 10:
-             return ff.text;
-           case 14:
-             return 4 & If && ff.isUnterminated ? ff.text + (92 === ff.text.charCodeAt(ff.text.length - 1) ? " /" : "/") : ff.text
+           let fx = (0, Bx.ib)(vx.text, Kx - vx.from, Ex) + vx.from,
+             cx = vx.text.slice(Math.min(Kx, fx) - vx.from, Math.max(Kx, fx) - vx.from),
+             Tx = ox(cx);
+           if (null != xx && Tx != xx) break;
+           " " == cx && Kx == Hx.head || (xx = Tx), Kx = fx
```

#### 685. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L12433-L12445` → after: `L16041-L16059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R16041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L16041-L16059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L16041-L16059) · [Before (L12433-L12445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L12433-L12445)

```diff
-         return Jb.fail(`Literal kind '${ff.kind}' not accounted for.`)
-       }
- 
-       function xu(ff) {
-         return EI(ff) ? `"${JJ(ff)}"` : "" + ff
-       }
- 
-       function iu(ff) {
-         return gn(ff).replace(/^(\d)/, "_$1").replace(/\W/g, "_")
-       }
- 
-       function Mu(ff) {
-         return 0 !== (7 & Vd(ff)) || Wu(ff)
+         return Kx
+       })),
+       FE = xx => DE(xx, !1);
+ 
+     function XE(xx) {
+       let Ex = [],
+         Hx = -1;
+       for (let Kx of xx.selection.Ph) {
+         let rx = xx.doc.lineAt(Kx.from),
+           vx = xx.doc.lineAt(Kx.to);
+         if (Kx.empty || Kx.to != vx.from || (vx = xx.doc.lineAt(Kx.to - 1)), Hx >= rx.number) {
+           let xx = Ex[Ex.length - 1];
+           xx.to = vx.to, xx.Ph.push(Kx)
+         } else Ex.push({
+           from: rx.from,
+           to: vx.to,
+ ... (3 more added lines; see GitHub link above)
```

#### 686. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L12448-L12450` → after: `L16064-L16168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R16064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L16064-L16168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L16064-L16168) · [Before (L12448-L12450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L12448-L12450)

```diff
-       function Wu(ff) {
-         const tf = pU(ff);
-         return 261 === tf.kind && 300 === tf.parent.kind
+     function qE(xx, Ex, Hx) {
+       if (xx.readOnly) return !1;
+       let Kx = [],
+         rx = [];
+       for (let vx of XE(xx)) {
+         if (Hx ? vx.to == xx.doc.length : 0 == vx.from) continue;
+         let Ex = xx.doc.lineAt(Hx ? vx.to + 1 : vx.from - 1),
+           ox = Ex.length + 1;
+         if (Hx) {
+           Kx.push({
+             from: vx.to,
+             to: Ex.to
+           }, {
+             from: vx.from,
+             insert: Ex.text + xx.lineBreak
+           });
+ ... (89 more added lines; see GitHub link above)
```

#### 687. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L12453-L12454` → after: `L16172-L16848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R16172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L16172-L16848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L16172-L16848) · [Before (L12453-L12454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L12453-L12454)

```diff
-       function qu(ff) {
-         return GV(ff) && (11 === ff.name.kind || fX(ff))
+     function lE(xx, Ex) {
+       let Hx = -1;
+       return xx.changeByRange((Kx => {
+         let rx = [];
+         for (let Bx = Kx.from; Bx <= Kx.to;) {
+           let vx = xx.doc.lineAt(Bx);
+           vx.number > Hx && (Kx.empty || Kx.to > vx.from) && (Ex(vx, rx, Kx), Hx = vx.number), Bx = vx.to + 1
+         }
+         let vx = xx.changes(rx);
+         return {
+           changes: rx,
+           range: Bx.o.range(vx.mapPos(Kx.anchor, 1), vx.mapPos(Kx.head, 1))
+         }
+       }))
+     }
+     const yE = xx => {
+ ... (661 more added lines; see GitHub link above)
```

#### 688. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L12456-L12458` → after: `L16850-L16851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R16850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L16850-L16851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L16850-L16851) · [Before (L12456-L12458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L12456-L12458)

```diff
- 
-       function gu(ff) {
-         return GV(ff) && 11 === ff.name.kind
+       cancel() {
+         this.isCancelled = !0, this.callbacks.length = 0
```

#### 689. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L12460-L12462` → after: `L16853-L16854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R16853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L16853-L16854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L16853-L16854) · [Before (L12460-L12462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L12460-L12462)

```diff
- 
-       function pu(ff) {
-         return GV(ff) && cA(ff.name)
+       reset() {
+         this.timeLeftMS = this.timeoutMS, this.isCancelled = !1, this.isTimeExhausted = !1
```

#### 690. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L12464-L12467` → after: `L16856-L16857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R16856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L16856-L16857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L16856-L16857) · [Before (L12464-L12467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L12464-L12467)

```diff
- 
-       function Fu(ff) {
-         return !!(tf = ff.valueDeclaration) && 268 === tf.kind && !tf.body;
-         var tf
+       get isDone() {
+         return this.isCancelled || this.isTimeExhausted
```

#### 691. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L12469-L12471` → after: `L16859-L16862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R16859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L16859-L16862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L16859-L16862) · [Before (L12469-L12471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L12469-L12471)

```diff
- 
-       function Hu(ff) {
-         return 308 === ff.kind || 268 === ff.kind || ms(ff)
+     }
+     class jH {
+       constructor() {
+         this.interval = null, this.latches = new Set
```

#### 692. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L12473-L12475` → after: `L16864-L16865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R16864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L16864-L16865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L16864-L16865) · [Before (L12473-L12475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L12473-L12475)

```diff
- 
-       function fX(ff) {
-         return !!(2048 & ff.flags)
+       add(xx) {
+         this.latches.add(xx), this.start()
```

#### 693. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L12477-L12479` → after: `L16867-L16868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R16867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L16867-L16868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L16867-L16868) · [Before (L12477-L12479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L12477-L12479)

```diff
- 
-       function tX(ff) {
-         return qu(ff) && IX(ff)
+       remove(xx) {
+         this.latches.delete(xx), 0 === this.latches.size && this.stop()
```

#### 694. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L12481-L12487` → after: `L16870-L16935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R16870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L16870-L16935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L16870-L16935) · [Before (L12481-L12487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L12481-L12487)

```diff
- 
-       function IX(ff) {
-         switch (ff.parent.kind) {
-           case 308:
-             return vy(ff.parent);
-           case 269:
-             return qu(ff.parent.parent) && Rj(ff.parent.parent.parent) && !vy(ff.parent.parent.parent)
+       start() {
+         null === this.interval && (this.interval = setInterval((() => {
+           this.latches.forEach((xx => {
+             xx.zp(), xx.isDone && this.remove(xx)
+           }))
+         }), 1))
+       }
+       stop() {
+         null !== this.interval && (clearInterval(this.interval), this.interval = null)
+       }
+     }
+     var YH = null,
+       SH = Bx.d.define(),
+       dH = [];
+ 
+     function GH(xx) {
+ ... (50 more added lines; see GitHub link above)
```

#### 695. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L12489-L12507` → after: `L16937-L16968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R16937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L16937-L16968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L16937-L16968) · [Before (L12489-L12507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L12489-L12507)

```diff
-         return !1
-       }
- 
-       function bX(ff) {
-         var tf;
-         return null == (tf = ff.declarations) ? void 0 : tf.find((ff => !tX(ff) && !(GV(ff) && fX(ff))))
-       }
- 
-       function eX(ff, tf) {
-         return vy(ff) || (1 === (If = Qk(tf)) || 100 <= If && If <= 199) && !!ff.commonJsModuleIndicator;
-         var If
-       }
- 
-       function LX(ff, tf) {
-         switch (ff.scriptKind) {
-           case 1:
- ... (3 more removed lines; see GitHub link above)
+         rx && rx((xx => ({
+           line: xx.state.doc.lineAt(xx.state.selection.main.from),
+           lineCount: xx.state.doc.lines,
+           lineBreak: xx.state.lineBreak,
+           length: xx.state.doc.length,
+           readOnly: xx.state.readOnly,
+           tabSize: xx.state.tabSize,
+           selection: xx.state.selection,
+           selectionAsSingle: xx.state.selection.asSingle().main,
+           Ph: xx.state.selection.Ph,
+           selectionCode: xx.state.sliceDoc(xx.state.selection.main.from, xx.state.selection.main.to),
+           selections: xx.state.selection.Ph.map((Ex => xx.state.sliceDoc(Ex.from, Ex.to))),
+           selectedText: xx.state.selection.Ph.some((xx => !xx.empty))
+         }))(xx))
+       })), lx = function(xx) {
+         void 0 === xx && (xx = {});
+ ... (16 more added lines; see GitHub link above)
```

#### 696. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L12510-L12775` → after: `L16971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R16971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L16971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L16971) · [Before (L12510-L12775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L12510-L12775)

```diff
-             return !1
-         }
-         return !ff.isDeclarationFile && (!!pk(tf, "alwaysStrict") || (!!FR(ff.statements) || !(!vy(ff) && !Sk(tf))))
-       }
- 
-       function nX(ff) {
-         return !!(33554432 & ff.flags) || Yr(ff, 128)
-       }
- 
-       function EX(ff, tf) {
-         switch (ff.kind) {
-           case 308:
-           case 270:
-           case 300:
-           case 268:
-           case 249:
- ... (250 more removed lines; see GitHub link above)
+             cx.push(rx)
```

#### 697. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L12777-L12845` → after: `L16973-L16996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R16973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L16973-L16996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L16973-L16996) · [Before (L12777-L12845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L12777-L12845)

```diff
-       }
- 
-       function yX(ff, tf) {
-         const If = va(ff.languageVersion, !0, ff.languageVariant, ff.text, void 0, tf);
-         If.scan();
-         return wd(If.getTokenStart(), If.getTokenEnd())
-       }
- 
-       function mX(ff, tf) {
-         const If = va(ff.languageVersion, !0, ff.languageVariant, ff.text, void 0, tf);
-         return If.scan(), If.getToken()
-       }
- 
-       function hX(ff, tf) {
-         let If = tf;
-         switch (tf.kind) {
- ... (53 more removed lines; see GitHub link above)
+         return !1 === Hx && cx.push(ox.h.editable.of(!1)), Kx && cx.push(Bx.p.readOnly.of(!0)), [...cx]
+       }({
+         theme: hx,
+         editable: ux,
+         readOnly: ax,
+         placeholder: Gx,
+         indentWithTab: Rx,
+         basicSetup: tx
+       }), yx = [Ix, Vx, ...lx];
+       return cx && "function" === typeof cx && yx.push(ox.h.updateListener.of(cx)), yx = yx.concat(Tx), (0, vx.useLayoutEffect)((() => {
+         if (Qx && !Fx) {
+           var xx = {
+               doc: Ex,
+               selection: Hx,
+               extensions: yx
+             },
+ ... (8 more added lines; see GitHub link above)
```

#### 698. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L12848-L13008` → after: `L16999-L17000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R16999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L16999-L17000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L16999-L17000) · [Before (L12848-L13008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L12848-L13008)

```diff
-         if (void 0 === If) return yX(ff, tf.pos);
-         Jb.assert(!Fj(If));
-         const bf = Du(If),
-           ef = bf || sA(tf) ? If.pos : Ja(ff.text, If.pos);
-         return bf ? (Jb.assert(ef === If.pos, "This failure could trigger https://github.com/Microsoft/TypeScript/issues/20809"), Jb.assert(ef === If.end, "This failure could trigger https://github.com/Microsoft/TypeScript/issues/20809")) : (Jb.assert(ef >= If.pos, "This failure  … [truncated]
-       }
- 
-       function vX(ff) {
-         return 308 === ff.kind && !NX(ff)
-       }
- 
-       function NX(ff) {
-         return void 0 !== (ff.externalModuleIndicator || ff.commonJsModuleIndicator)
-       }
- 
-       function GX(ff) {
- ... (145 more removed lines; see GitHub link above)
+         return () => {
+           wx && (Xx(void 0), Dx(void 0))
```

#### 699. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L13010-L13011` → after: `L17002-L17154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R17002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L17002-L17154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L17002-L17154) · [Before (L13010-L13011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L13010-L13011)

```diff
-         return !1
-       }
+       }), [Qx, Fx]), (0, vx.useEffect)((() => {
+         xx.container && nx(xx.container)
+       }), [xx.container]), (0, vx.useEffect)((() => () => {
+         wx && (wx.destroy(), Dx(void 0)), qx.current && (qx.current.cancel(), qx.current = null)
+       }), [wx]), (0, vx.useEffect)((() => {
+         px && wx && wx.focus()
+       }), [px, wx]), (0, vx.useEffect)((() => {
+         wx && wx.dispatch({
+           effects: Bx.L.reconfigure.of(yx)
+         })
+       }), [hx, Tx, Px, Zx, jx, Yx, Sx, dx, Gx, ux, ax, Rx, tx, Kx, cx]), (0, vx.useEffect)((() => {
+         if (void 0 !== Ex) {
+           var xx = wx ? wx.state.doc.toString() : "";
+           if (wx && Ex !== xx) {
+             var Hx = () => {
+               wx && Ex !== wx.state.doc.toString() && wx.dispatch({
+ ... (137 more added lines; see GitHub link above)
```

#### 700. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L13013-L13015` → after: `L17156-L17158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R17156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L17156-L17158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L17156-L17158) · [Before (L13013-L13015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L13013-L13015)

```diff
-       function oo(ff) {
-         return TR(ff.parent) || tR(ff.parent) || Qj(ff.parent) && !dT(ff)
-       }
+         function Kx(xx) {
+           return /^@/.test(xx) ? [xx] : xx.split(/,\s*/)
+         }
```

#### 701. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L13017-L13039` → after: `L17160-L17199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R17160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L17160-L17199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L17160-L17199) · [Before (L13017-L13039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L13017-L13039)

```diff
-       function Co(ff, tf) {
-         return function ff(If) {
-           switch (If.kind) {
-             case 254:
-               return tf(If);
-             case 270:
-             case 242:
-             case 246:
-             case 247:
-             case 248:
-             case 249:
-             case 250:
-             case 251:
-             case 255:
-             case 256:
-             case 297:
- ... (7 more removed lines; see GitHub link above)
+         function rx(xx, Ex, vx, Bx) {
+           let ox = [],
+             fx = /^@(\w+)\b/.exec(xx[0]),
+             cx = fx && "keyframes" == fx[1];
+           if (fx && null == Ex) return vx.push(xx[0] + ";");
+           for (let Hx in Ex) {
+             let Bx = Ex[Hx];
+             if (/&/.test(Hx)) rx(Hx.split(/,\s*/).map((Ex => xx.map((xx => Ex.replace(/&/, xx))))).reduce(((xx, Ex) => xx.concat(Ex))), Bx, vx);
+             else if (Bx && "object" == typeof Bx) {
+               if (!fx) throw new RangeError("The value of a property (" + Hx + ") should be a primitive value.");
+               rx(Kx(Hx), Bx, ox, cx)
+             } else null != Bx && ox.push(Hx.replace(/_.*/, "").replace(/[A-Z]/g, (xx => "-" + xx.toLowerCase())) + ": " + Bx + ";")
+           }(ox.length || cx) && vx.push((!Hx || fx || Bx ? xx : xx.map(Hx)).join(", ") + " {" + ox.join(" ") + "}")
+         }
+         for (let vx in xx) rx(Kx(vx), xx[vx], this.rules)
+       }
+ ... (24 more added lines; see GitHub link above)
```

#### 702. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L13041-L13057` → after: `L17201-L17213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R17201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L17201-L17213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L17201-L17213) · [Before (L13041-L13057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L13041-L13057)

```diff
- 
-       function wo(ff, tf) {
-         return function ff(If) {
-           switch (If.kind) {
-             case 230:
-               tf(If);
-               const bf = If.expression;
-               return void(bf && ff(bf));
-             case 267:
-             case 265:
-             case 268:
-             case 266:
-               return;
-             default:
-               if (ys(If)) {
-                 if (If.name && 168 === If.name.kind) return void ff(If.name.expression)
- ... (1 more removed lines; see GitHub link above)
+       mount(xx, Ex) {
+         let Hx = this.sheet,
+           Kx = 0,
+           rx = 0;
+         for (let vx = 0; vx < xx.length; vx++) {
+           let Ex = xx[vx],
+             Bx = this.modules.indexOf(Ex);
+           if (Bx < rx && Bx > -1 && (this.modules.splice(Bx, 1), rx--, Bx = -1), -1 == Bx) {
+             if (this.modules.splice(rx++, 0, Ex), Hx)
+               for (let xx = 0; xx < Ex.rules.length; xx++) Hx.insertRule(Ex.rules[xx], Kx++)
+           } else {
+             for (; rx < Bx;) Kx += this.modules[rx++].rules.length;
+             Kx += Ex.rules.length, rx++
```

#### 703. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L13076-L13088` → after: `L17216-L17222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R17216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L17216-L17222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L17216-L17222) · [Before (L13076-L13088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L13076-L13088)

```diff
-       }
- 
-       function ro(ff) {
-         if (ff) switch (ff.kind) {
-           case 209:
-           case 307:
-           case 170:
-           case 304:
-           case 173:
-           case 172:
-           case 305:
-           case 261:
-             return !0
+         if (Hx) Ex.adoptedStyleSheets.indexOf(this.sheet) < 0 && (Ex.adoptedStyleSheets = [this.sheet, ...Ex.adoptedStyleSheets]);
+         else {
+           let xx = "";
+           for (let Ex = 0; Ex < this.modules.length; Ex++) xx += this.modules[Ex].getRules() + "\n";
+           this.styleTag.textContent = xx;
+           let Hx = Ex.head || Ex;
+           this.styleTag.parentNode != Hx && Hx.insertBefore(this.styleTag, Hx.firstChild)
```

#### 704. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L13092-L13094` → after: `L17225-L17226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R17225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L17225-L17226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L17225-L17226) · [Before (L13092-L13094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L13092-L13094)

```diff
- 
-       function To(ff) {
-         return 262 === ff.parent.kind && 244 === ff.parent.parent.kind
+       setNonce(xx) {
+         this.styleTag && this.styleTag.getAttribute("nonce") != xx && this.styleTag.setAttribute("nonce", xx)
```

#### 705. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L13096-L125539` → after: `L17228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R17228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L17228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L17228) · [Before (L13096-L125539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L13096-L125539)

```diff
- 
-       function Oo(ff) {
-         return !!TC(ff) && (RS(ff.parent) && FS(ff.parent.parent) && 2 === qC(ff.parent.parent) || ko(ff.parent))
-       }
- 
-       function ko(ff) {
-         return !!TC(ff) && (FS(ff) && 1 === qC(ff))
-       }
- 
-       function Ko(ff) {
-         return (RV(ff) ? WX(ff) && BA(ff.name) && To(ff) : gA(ff) ? yr(ff) && Sr(ff) : qA(ff) && yr(ff)) || ko(ff)
-       }
- 
-       function Bo(ff) {
-         switch (ff.kind) {
-           case 175:
- ... (112428 more removed lines; see GitHub link above)
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/328.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/328.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81)

#### 1. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/328.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/328.js#L4)

```diff
-   53623: (ff, tf, If) => {
+   53421: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L6` → after: `L6-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L6-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/328.js#L6-L28) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/328.js#L6)

```diff
-       collectImportedWorldCodePluginNames: () => df
+       d: () => dE,
+       h: () => Xx,
+       ChangeSet: () => qx,
+       k: () => DE,
+       o: () => Mx,
+       p: () => gE,
+       s: () => mx,
+       v: () => Fx,
+       w: () => rE,
+       D: () => ME,
+       A: () => JE,
+       H: () => IE,
+       L: () => aE,
+       P: () => Cx,
+       R: () => jx,
+       V: () => RE,
+ ... (7 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L8-L11` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/328.js#L30-L31) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/328.js#L8-L11)

```diff
-     var bf = If(3950),
-       ef = If(40671),
-       Lf = If(53353),
-       nf = If.n(Lf);
+     let Kx = [],
+       rx = [];
```

#### 4. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L14-L22` → after: `L34-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L34-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/328.js#L34-L55) · [Before (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/328.js#L14-L22)

```diff
-       return nf().isImportDeclaration(ff) && nf().isStringLiteral(ff.moduleSpecifier) && function(ff) {
-         const tf = ff.importClause;
-         if (!tf) return !0;
-         if (tf.isTypeOnly) return !1;
-         const If = tf.namedBindings;
-         return !(If && !nf().isNamespaceImport(If)) || !!tf.name || If.elements.some((ff => !ff.isTypeOnly))
-       }(ff) || nf().isExportDeclaration(ff) && ff.moduleSpecifier && nf().isStringLiteral(ff.moduleSpecifier) && function(ff) {
-         return !ff.isTypeOnly && (!ff.exportClause || !nf().isNamedExports(ff.exportClause) || 0 === ff.exportClause.elements.length || ff.exportClause.elements.some((ff => !ff.isTypeOnly)))
-       }(ff) ? ff.moduleSpecifier.text : nf().isImportEqualsDeclaration(ff) && !ff.isTypeOnly && nf().isExternalModuleReference(ff.moduleReference) && ff.moduleReference.expression && nf().isStringLiteral(ff.moduleReference.expression) ? ff.moduleReference.expression.text : nf().i … [truncated]
+       if (xx < 768) return !1;
+       for (let Ex = 0, Hx = Kx.length;;) {
+         let vx = Ex + Hx >> 1;
+         if (xx < Kx[vx]) Hx = vx;
+         else {
+           if (!(xx >= rx[vx])) return !0;
+           Ex = vx + 1
+         }
+         if (Ex == Hx) return !1
+       }
+     }
+ 
+     function Bx(xx) {
+       return xx >= 127462 && xx <= 127487
+     }(() => {
+       let xx = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7, … [truncated]
+ ... (6 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L26-L31` → after: `L59-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L59-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/328.js#L59-L199) · [Before (L26-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/328.js#L26-L31)

```diff
-       if (!tf.startsWith("./") && !tf.startsWith("../")) return;
-       const ef = ((ff.includes("/") ? ff.slice(0, ff.lastIndexOf("/") + 1) : "") + tf).split("/"),
-         Lf = [];
-       for (const bf of ef)
-         if ("" !== bf && "." !== bf)
-           if (".." !== bf) Lf.push(bf);
+       if (Ex == xx.length) return Ex;
+       Ex && hx(xx.charCodeAt(Ex)) && Px(xx.charCodeAt(Ex - 1)) && Ex--;
+       let Kx = px(xx, Ex);
+       for (Ex += Zx(Kx); Ex < xx.length;) {
+         let rx = px(xx, Ex);
+         if (Kx == ox || rx == ox || Hx && vx(rx)) Ex += Zx(rx), Kx = rx;
+         else {
+           if (!Bx(rx)) break;
+           {
+             let Hx = 0,
+               Kx = Ex - 2;
+             for (; Kx >= 0 && Bx(px(xx, Kx));) Hx++, Kx -= 2;
+             if (Hx % 2 == 0) break;
+             Ex += 2
+           }
+         }
+ ... (125 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L33-L37` → after: `L201-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L201-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/328.js#L201-L456) · [Before (L33-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/328.js#L33-L37)

```diff
-             if (0 === Lf.length) return;
-             Lf.pop()
-           } const nf = Lf.join("/");
-       for (const Ef of [nf, `${nf}.ts`, `${nf}.js`])
-         if (Ef in If && !(0, bf.m)(Ef)) return Ef
+             let xx = Ex.length >> 1;
+             Hx.push(new Yx(Ex.slice(0, xx)), new Yx(Ex.slice(xx)))
+           }
+         } else Hx.push(rx)
+       }
+       replace(xx, Ex, Hx) {
+         if (!(Hx instanceof Yx)) return super.replace(xx, Ex, Hx);
+         [xx, Ex] = Ax(this, xx, Ex);
+         let Kx = dx(this.text, dx(Hx.text, Gx(this.text, 0, xx)), Ex),
+           rx = this.length + Hx.length - (Ex - xx);
+         return Kx.length <= 32 ? new Yx(Kx, rx) : Sx.from(Yx.split(Kx, []), rx)
+       }
+       sliceString(xx) {
+         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
+           Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
+         [xx, Ex] = Ax(this, xx, Ex);
+ ... (240 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L41-L57` → after: `L460-L689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L460-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/328.js#L460-L689) · [Before (L41-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/328.js#L41-L57)

```diff
-       const tf = new Set,
-         If = (0, ef.c)(ff);
-       if (!If) return [];
-       const bf = [If],
-         Lf = new Set;
-       for (; bf.length > 0;) {
-         const If = bf.pop();
-         if (!If || Lf.has(If)) continue;
-         Lf.add(If);
-         const df = nf().createSourceFile(If, ff[If], nf().ScriptTarget.Latest, !1),
-           sf = df => {
-             const Df = Ef(df),
-               zf = Df ? (0, ef.v)(Df) : null;
-             if (zf) tf.add(zf);
-             else if (Df) {
-               const tf = af(If, Df, ff);
- ... (1 more removed lines; see GitHub link above)
+       return xx <= 65535 ? String.fromCharCode(xx) : (xx -= 65536, String.fromCharCode(55296 + (xx >> 10), 56320 + (1023 & xx)))
+     }
+ 
+     function wx(xx) {
+       return xx < 65536 ? 1 : 2
+     }
+     const Dx = /\r\n?|\n/;
+     var Fx = function(xx) {
+       return xx[xx.Simple = 0] = "Simple", xx[xx.TrackDel = 1] = "TrackDel", xx[xx.TrackBefore = 2] = "TrackBefore", xx[xx.TrackAfter = 3] = "TrackAfter", xx
+     }(Fx || (Fx = {}));
+     class Xx {
+       constructor(xx) {
+         this.sections = xx
+       }
+       get length() {
+         let xx = 0;
+ ... (214 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L59-L61` → after: `L691-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L691-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/328.js#L691-L693) · [Before (L59-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/328.js#L59-L61)

```diff
-             nf().forEachChild(df, sf)
-           };
-         sf(df)
+           }
+         }
+         return new qx(Ex, Hx)
```

#### 9. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L63` → after: `L695-L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L695-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/328.js#L695-L704) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/328.js#L63)

```diff
-       return [...tf].sort()
+       static createSet(xx, Ex) {
+         return new qx(xx, Ex)
+       }
+     }
+ 
+     function gx(xx, Ex, Hx) {
+       let Kx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       if (0 == Ex && Hx <= 0) return;
+       let rx = xx.length - 2;
+       rx >= 0 && Hx <= 0 && Hx == xx[rx + 1] ? xx[rx] += Ex : rx >= 0 && 0 == Ex && 0 == xx[rx] ? xx[rx + 1] += Hx : Kx ? (xx[rx] += Ex, xx[rx + 1] += Hx) : xx.push(Ex, Hx)
```

#### 10. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L65-L66` → after: `L706-L1134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L706-L1134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/328.js#L706-L1134) · [Before (L65-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/328.js#L65-L66)

```diff
-   },
-   53397: ff => {
+ 
+     function Vx(xx, Ex, Hx) {
+       if (0 == Hx.length) return;
+       let Kx = Ex.length - 2 >> 1;
+       if (Kx < xx.length) xx[xx.length - 1] = xx[xx.length - 1].append(Hx);
+       else {
+         for (; xx.length < Kx;) xx.push(jx.empty);
+         xx.push(Hx)
+       }
+     }
+ 
+     function Ix(xx, Ex, Hx) {
+       let Kx = xx.inserted;
+       for (let rx = 0, vx = 0, Bx = 0; Bx < xx.sections.length;) {
+         let ox = xx.sections[Bx++],
+           fx = xx.sections[Bx++];
+ ... (413 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L68-L79` → after: `L1136-L2147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R1136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L1136-L2147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/328.js#L1136-L2147) · [Before (L68-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/328.js#L68-L79)

```diff
-       var tf = new Error("Cannot find module '" + ff + "'");
-       throw tf.code = "MODULE_NOT_FOUND", tf
-     }
-     tf.keys = () => [], tf.resolve = tf, tf.id = 53397, ff.exports = tf
-   },
-   53387: () => {},
-   53369: () => {},
-   53406: () => {},
-   53384: () => {},
-   53377: () => {},
-   53360: () => {},
-   53393: () => {}
+       return Ex => new vE(Ex, xx)
+     }
+     const rE = {
+       highest: KE(0),
+       high: KE(HE),
+       default: KE(EE),
+       low: KE(xE),
+       lowest: KE(sx)
+     };
+     class vE {
+       constructor(xx, Ex) {
+         this.inner = xx, this.prec = Ex
+       }
+     }
+     class BE {
+       of(xx) {
+ ... (996 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/329.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/329.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab)

#### 1. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L4-L19` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/329.js#L4) · [Before (L4-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/329.js#L4-L19)

```diff
-   53423: (ff, tf, If) => {
-     If.r(tf), If.d(tf, {
-       default: () => Of
-     });
-     var bf = If(77),
-       ef = If(6908),
-       Lf = If(2061),
-       nf = If(1293),
-       Ef = If.n(nf),
-       af = If(1768),
-       df = If(1379),
-       sf = If(6892),
-       Df = If(6896),
-       zf = If(6904),
-       uf = If(1474);
- 
+   53509: xx => {
```

#### 2. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L21` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/329.js#L6-L7) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/329.js#L21)

```diff
-       return ff.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
+       var Ex = new Error("Cannot find module '" + xx + "'");
+       throw Ex.code = "MODULE_NOT_FOUND", Ex
```

#### 3. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L23` → after: `L9-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L9-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/329.js#L9-L35) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/329.js#L23)

```diff
-     sf.e.registerLanguage("javascript", Df.c), sf.e.registerLanguage("typescript", zf.c);
+     Ex.keys = () => [], Ex.resolve = Ex, Ex.id = 53509, xx.exports = Ex
+   },
+   53575: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       b: () => Kx,
+       f: () => rx
+     });
+     const Kx = "Sends one question to the AI",
+       rx = {
+         title: Kx,
+         "data-asks-ai": !0
+       }
+   },
+   53482: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => Kx
+ ... (11 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L25-L28` → after: `L37-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L37-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/329.js#L37-L41) · [Before (L25-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/329.js#L25-L28)

```diff
-     function of(ff, tf) {
-       const If = Xf(ff).replace(/"/g, "&quot;");
-       return `<button type="button" class="DocsCopyButton ${tf}" title="${If}" aria-label="${If}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" vi … [truncated]
-     }
+ 	interface Console {
+ 		/** Log a message to chat. */
+ 		log(message: any): void
+ 	}
+ 	declare const console: Console
```

#### 5. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L30-L46` → after: `L43-L4337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L43-L4337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/329.js#L43-L4337) · [Before (L30-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/329.js#L30-L46)

```diff
-     function Cf(ff, tf) {
-       const If = [],
-         bf = ff.toLowerCase(),
-         ef = tf.toLowerCase();
-       let Lf = 0;
-       for (; Lf < ff.length;) {
-         const nf = bf.indexOf(ef, Lf);
-         if (-1 === nf) {
-           If.push(ff.slice(Lf));
-           break
-         }
-         nf > Lf && If.push(ff.slice(Lf, nf)), If.push((0, uf.jsx)("mark", {
-           className: "DocsHighlight",
-           children: ff.slice(nf, nf + tf.length)
-         }, nf)), Lf = nf + tf.length
-       }
- ... (1 more removed lines; see GitHub link above)
+ 	interface GameApi {
+ 		/** The ID of the player running the code.
+ 		 *
+ 		 * Lobby code usually has nobody running it, so this is null.
+ 		 */
+ 		myId: string | null
+ 		/** The position of the code block or press to code board */
+ 		thisPos: [number, number, number]
+ 		/** The owner of the current custom lobby */
+ 		lobbyOwnerId: string | null
+ 		/**
+  * Get position of a player / entity.
+  * @param entityId
+  */
+ getPosition(entityId: EntityId): Pos
+ /**
+ ... (4279 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L48-L424` → after: `L4339-L4348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR4339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L4339-L4348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/329.js#L4339-L4348) · [Before (L48-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/329.js#L48-L424)

```diff
-     var wf = If(1686),
-       Uf = If(1651),
-       Jf = If(40724),
-       rf = If(40728);
-     const Tf = {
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
+     Ex.keys = () => [], Ex.resolve = Ex, Ex.id = 53561, xx.exports = Ex
+   },
+   53504: () => {},
+   53548: () => {},
+   53534: () => {},
+   53569: () => {},
+   53545: () => {},
+   53541: () => {},
+   53525: () => {},
+   53556: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/330.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/330.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2)

#### 1. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/330.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/330.js#L4-L6)

```diff
-   53609: (ff, tf, If) => {
-     If.r(tf), If.d(tf, {
-       openSeasonPassRewardsCreditedPopup: () => nf
+   53494: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       c: () => Kx
```

#### 2. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L8-L37` → after: `L8-L7378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L8-L7378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/330.js#L8-L7378) · [Before (L8-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/330.js#L8-L37)

```diff
-     var bf = If(1641),
-       ef = If(1645),
-       Lf = If(1474);
- 
-     function nf(ff) {
-       bf.NotificationProvider.showCustomPopup({
-         body: tf => (0, Lf.jsx)(ef.j, {
-           className: "SeasonPassRewardsCreditedPopup",
-           title: "seasonPass:rewardsCreditedTitle",
-           subtitle: "seasonPass:rewardsCreditedText",
-           confirm: {
-             text: "general:ok",
-             onClick: tf
-           },
-           children: (0, Lf.jsx)("ul", {
-             className: "SeasonPassRewardsCreditedList",
- ... (14 more removed lines; see GitHub link above)
+     const Kx = String.raw`interface Map<K, V> {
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
+ ... (7355 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/331.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/331.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430)

#### 1. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L4` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/331.js#L4-L13) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/331.js#L4)

```diff
-   53627: (ff, tf, If) => {
+   53501: (xx, Ex, Hx) => {
+     function Kx() {
+       return Kx = Object.assign ? Object.assign.bind() : function(xx) {
+         for (var Ex = 1; Ex < arguments.length; Ex++) {
+           var Hx = arguments[Ex];
+           for (var Kx in Hx)({}).hasOwnProperty.call(Hx, Kx) && (xx[Kx] = Hx[Kx])
+         }
+         return xx
+       }, Kx.apply(null, arguments)
+     }
```

#### 2. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L6` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/331.js#L15-L16) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/331.js#L6)

```diff
-       ensureLocalBloxdTypes: () => wf
+       b: () => hx,
+       e: () => ox
```

#### 3. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L8-L17` → after: `L18-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L18-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/331.js#L18-L117) · [Before (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/331.js#L8-L17)

```diff
-     var bf = If(6929),
-       ef = If(53332),
-       Lf = If(53323),
-       nf = If(40662),
-       Ef = If(40671),
-       af = If(40676);
-     const df = JSON.stringify({
-       name: "@bloxd",
-       types: "index.d.ts"
-     }, null, "\t") + "\n";
+     var rx = !1;
+     try {
+       rx = "undefined" !== typeof localStorage
+     } catch (Zx) {}
+     var vx = "undefined" !== typeof process,
+       Bx = rx && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || vx && {
+         NODE_ENV: "production",
+         PUBLIC_URL: "",
+         WDS_SOCKET_HOST: void 0,
+         WDS_SOCKET_PATH: void 0,
+         WDS_SOCKET_PORT: void 0,
+         FAST_REFRESH: !0,
+         REACT_APP_DEV_URLS: "false"
+       }.DEBUG ? console.log : function(xx) {
+         return ""
+       };
+ ... (84 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L20-L21` → after: `L120-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L120-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/331.js#L120-L148) · [Before (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/331.js#L20-L21)

```diff
-       return ff.replace(/^\//, "")
-     }
+       throw new Error("Method '" + xx + "' is not implemented.")
+     }
+ 
+     function cx(xx, Ex) {
+       return function() {
+         for (var Hx = arguments.length, Kx = new Array(Hx), rx = 0; rx < Hx; rx++) Kx[rx] = arguments[rx];
+         var vx = Ex.apply(void 0, Kx),
+           ox = "string" === typeof vx ? vx.slice(0, 80) + "..." : vx;
+         return Bx.apply(void 0, ["> " + xx].concat(Kx)), Bx("< " + ox), vx
+       }
+     }
+     var Tx = function(xx) {
+         return Kx({}, xx.getDefaultCompilerOptions(), {
+           jsx: xx.JsxEmit.React,
+           strict: !0,
+           esModuleInterop: !0,
+ ... (13 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L24-L107` → after: `L151-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L151-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/331.js#L151-L229) · [Before (L24-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/331.js#L24-L107)

```diff
-       return sf((0, Ef.z)(ff.name, "")).replace(/\/$/, "")
-     }
- 
-     function zf(ff) {
-       return ff.typesVfsPath.slice(ff.typesVfsPath.lastIndexOf("/") + 1)
-     }
- 
-     function uf(ff) {
-       return JSON.stringify({
-         name: ff.specifier,
-         types: zf(ff)
-       }, null, "\t") + "\n"
-     }
-     async function Xf(ff) {
-       let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
-       const If = [];
- ... (68 more removed lines; see GitHub link above)
+       return {
+         args: [],
+         createDirectory: function() {
+           return fx("createDirectory")
+         },
+         directoryExists: cx("directoryExists", (function(Ex) {
+           return Array.from(xx.keys()).some((function(xx) {
+             return xx.startsWith(Ex)
+           }))
+         })),
+         exit: function() {
+           return fx("exit")
+         },
+         fileExists: cx("fileExists", (function(Ex) {
+           return xx.has(Ex) || xx.has(px(Ex))
+         })),
+ ... (63 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/332.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/332.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1)

#### 1. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L4-L61` → after: `L4-L2269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L4-L2269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/332.js#L4-L2269) · [Before (L4-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/332.js#L4-L61)

```diff
-   53772: (ff, tf, If) => {
-     If.d(tf, {
-       c: () => df
-     });
-     var bf = If(41332),
-       ef = If(41350),
-       Lf = If(41327),
-       nf = If(41339),
-       Ef = If(41393);
-     class af {
-       constructor(ff, tf, If, bf) {
-         this.name = ff, this.worldAxisForNormal = tf, this.worldAxisForFileX = If, this.worldAxisForFileY = bf
-       }
-     }
-     class df {
-       static _NearestPow2Floor(ff) {
- ... (42 more removed lines; see GitHub link above)
+   53517: (xx, Ex, Hx) => {
+     var Kx = "/index.js",
+       rx = {};
+     (xx => {
+       var Ex = Object.defineProperty,
+         rx = (Object.getOwnPropertyDescriptor, Object.getOwnPropertyNames, Object.prototype.hasOwnProperty, (xx, Hx) => {
+           for (var Kx in Hx) Ex(xx, Kx, {
+             get: Hx[Kx],
+             enumerable: !0
+           })
+         }),
+         vx = {};
+       rx(vx, {
+         ANONYMOUS: () => i2,
+         AccessFlags: () => Bv,
+         AssertionLevel: () => GH,
+ ... (2250 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L63-L64` → after: `L2271-L2277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R2271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L2271-L2277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/332.js#L2271-L2277) · [Before (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/332.js#L63-L64)

```diff
-       static _AreaElement(ff, tf) {
-         return Math.atan2(ff * tf, Math.sqrt(ff * ff + tf * tf + 1))
+ 
+       function hx(xx, Ex) {
+         if (void 0 !== xx)
+           for (let Hx = 0; Hx < xx.length; Hx++) {
+             const Kx = Ex(xx[Hx], Hx);
+             if (Kx) return Kx
+           }
```

#### 3. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L66-L84` → after: `L2279-L2284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R2279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L2279-L2284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/332.js#L2279-L2284) · [Before (L66-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/332.js#L66-L84)

```diff
-       static _DownsampleFace(ff, tf, If, bf) {
-         const ef = ff instanceof Float32Array ? ff : Float32Array.from(ff),
-           Lf = If * If * bf,
-           nf = new Float32Array(Lf),
-           Ef = tf / If,
-           af = 1 / (Ef * Ef);
-         for (let sf = 0; sf < If; sf++) {
-           const ff = Math.floor(sf * Ef),
-             Lf = Math.floor((sf + 1) * Ef);
-           for (let df = 0; df < If; df++) {
-             const Df = Math.floor(df * Ef),
-               zf = Math.floor((df + 1) * Ef),
-               uf = (sf * If + df) * bf;
-             for (let If = 0; If < bf; If++) {
-               let Ef = 0;
-               for (let nf = ff; nf < Lf; nf++)
- ... (3 more removed lines; see GitHub link above)
+ 
+       function Px(xx, Ex) {
+         if (void 0 !== xx)
+           for (let Hx = xx.length - 1; Hx >= 0; Hx--) {
+             const Kx = Ex(xx[Hx], Hx);
+             if (Kx) return Kx
```

#### 4. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L92-L103` → after: `L2287-L2292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R2287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L2287-L2292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/332.js#L2287-L2292) · [Before (L92-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/332.js#L92-L103)

```diff
-       static ConvertCubeMapToSphericalPolynomial(ff) {
-         let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         const If = tf > 0 ? this._NearestPow2Floor(tf) : 0;
-         if (If > 0 && ff.size > If) {
-           const tf = 5 === ff.format ? 4 : 3,
-             bf = ["right", "left", "up", "down", "front", "back"],
-             ef = {};
-           for (const Lf of bf) ef[Lf] = this._DownsampleFace(ff[Lf], ff.size, If, tf);
-           ff = {
-             ...ff,
-             ...ef,
-             size: If
+ 
+       function Zx(xx, Ex) {
+         if (void 0 !== xx)
+           for (let Hx = 0; Hx < xx.length; Hx++) {
+             const Kx = Ex(xx[Hx], Hx);
+             if (void 0 !== Kx) return Kx
```

#### 5. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L106-L201` → after: `L2301-L2307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R2301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L2301-L2307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/332.js#L2301-L2307) · [Before (L106-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/332.js#L106-L201)

```diff
-         const bf = new Lf.c;
-         let af = 0;
-         const df = 2 / ff.size,
-           sf = df,
-           Df = .5 * df,
-           zf = Df - 1;
-         for (let Lf = 0; Lf < 6; Lf++) {
-           const tf = this._FileFaces[Lf],
-             If = ff[tf.name];
-           let uf = zf;
-           const Xf = 5 === ff.format ? 4 : 3;
-           for (let Lf = 0; Lf < ff.size; Lf++) {
-             let of = zf;
-             for (let sf = 0; sf < ff.size; sf++) {
-               const zf = tf.worldAxisForFileX.scale(of).add(tf.worldAxisForFileY.scale(uf)).add(tf.worldAxisForNormal);
-               zf.normalize();
- ... (80 more removed lines; see GitHub link above)
+       }
+ 
+       function Yx(xx, Ex, Hx) {
+         let Kx = Hx;
+         if (xx) {
+           let Hx = 0;
+           for (const rx of xx) Kx = Ex(Kx, rx, Hx), Hx++
```
