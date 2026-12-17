# Changed — Bundle Modifications Report (Part 037 / 102)

- **Updated at**: `2026-12-18T01:20 JST`
- **Part**: `37 / 102` (**291** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 036](part-036.md) · [Part 038 →](part-038.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/336.js` (awn0ps.888c7eee → kq0h7.48001e13 · continued)

- **File**: `bundles/bloxd.io/chunks/js/336.js` (76 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028)

#### 44. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L745-L751` → after: `L452-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L452-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L452-L454) · [Before (L745-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L745-L751)

```diff
-       applyModifiers(ww) {
-         var Pw = this;
-         return cU((function*() {
-           let Uw = ww;
-           for (const ww of Pw.modifiers) Uw = yield ww(Uw);
-           return Uw
-         }))()
+       signal(OO) {
+         const DO = (0, SO.A)(OO);
+         return void 0 === this.deadline ? DO : (0, SO.n)([this.deadline, DO])
```

#### 45. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L753-L785` → after: `L456-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L456-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L456-L462) · [Before (L753-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L753-L785)

```diff
-       convertToExceptionList(ww, Pw) {
-         const Uw = [],
-           Fw = (ww, Dw, uw) => {
-             var jw;
-             const pw = Uw.length,
-               ow = void 0 === Dw ? nD(nD({
-                 type: "string" == typeof Pw.type && Pw.type.length > 0 ? Pw.type : "generic"
-               }, "boolean" == typeof Pw.handled ? {
-                 handled: Pw.handled
-               } : void 0 === Pw.handled ? {
-                 handled: !0
-               } : {}), {}, {
-                 synthetic: "boolean" == typeof Pw.synthetic ? Pw.synthetic : ww.synthetic,
-                 exception_id: pw
-               }) : {
-                 type: "chained",
- ... (17 more removed lines; see GitHub link above)
+     }
+     class EO {
+       async requestPutUrl(OO) {
+         return {
+           uploadUrl: "",
+           ifNoneMatch: !1
+         }
```

#### 46. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L787-L788` → after: `L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L464) · [Before (L787-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L787-L788)

```diff
-       buildParsingContext(ww) {
-         var Pw;
+       async requestPostTargets(OO) {
```

#### 47. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L790-L791` → after: `L466-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L466-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L466-L472) · [Before (L790-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L790-L791)

```diff
-           chunkIdMap: dD(this.stackParser),
-           skipFirstLines: null !== (Pw = ww.skipFirstLines) && void 0 !== Pw ? Pw : 1
+           targets: Array.from({
+             length: OO.parts.count
+           }, (() => ({
+             url: "",
+             fields: {}
+           }))),
+           expiresInSecs: 900
```

#### 48. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L794-L808` → after: `L475-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L475-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L475-L476) · [Before (L794-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L794-L808)

```diff
-       getAggregateErrors(ww) {
-         try {
-           if (xU(ww)) {
-             let Uw = Object.getPrototypeOf(ww);
-             for (let Fw = 0; Uw && 100 > Fw; Fw++) {
-               var Pw;
-               const Fw = null === (Pw = Object.getOwnPropertyDescriptor(Uw, "constructor")) || void 0 === Pw ? void 0 : Pw.value;
-               if ("function" == typeof Fw && "AggregateError" === Fw.name) {
-                 const Pw = ww.errors;
-                 return sU(Pw) ? Pw : void 0
-               }
-               Uw = Object.getPrototypeOf(Uw)
-             }
-           }
-         } catch (ww) {}
+       put() {
+         return Promise.resolve()
```

#### 49. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L810-L885` → after: `L478-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L478-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L478-L479) · [Before (L810-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L810-L885)

```diff
-       buildCoercingContext(ww, Pw) {
-         var Uw = this;
-         let Fw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-           Dw = 0,
-           uw = 0,
-           jw = !1;
-         const pw = new Set,
-           ow = [],
-           Lw = {},
-           Kw = function(ww, Pw) {
-             let Fw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-             const Kw = tw(Pw, Fw),
-               ew = Kw.apply;
-             if (Kw.apply = Pw => {
-                 ow.push(ww);
-                 try {
- ... (60 more removed lines; see GitHub link above)
+       post() {
+         return Promise.resolve()
```

#### 50. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L897-L904` → after: `L490-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L490-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L490-L491) · [Before (L897-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L897-L904)

```diff
-     function BD(ww, Pw, Uw, Fw, Dw) {
-       const uw = {
-         platform: ww,
-         filename: Pw,
-         function: "<anonymous>" === Uw ? "?" : Uw,
-         in_app: fD(Pw)
-       };
-       return dU(Fw) || (uw.lineno = Fw), dU(Dw) || (uw.colno = Dw), uw
+     function HO() {
+       return SO()('(()=>{var OO={10:(OO,DO,MO)=>{function TO(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function SO(OO){return OO instanceof Uint8Array&&(!TO()||!Buffer.isBuffer(OO))}function HO(OO){return OO  … [truncated]
```

#### 51. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L906-L927` → after: `L493-L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L493-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L493-L526) · [Before (L906-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L906-L927)

```diff
-     const zD = (ww, Pw) => {
-         const Uw = -1 !== ww.indexOf("safari-extension"),
-           Fw = -1 !== ww.indexOf("safari-web-extension");
-         return Uw || Fw ? [-1 !== ww.indexOf("@") ? ww.split("@")[0] : "?", Uw ? `safari-extension:${Pw}` : `safari-web-extension:${Pw}`] : [ww, Pw]
-       },
-       YD = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
-       SD = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
-       iD = /\((\S*)(?::(\d+))(?::(\d+))\)/,
-       kD = (ww, Pw) => {
-         const Uw = YD.exec(ww);
-         if (Uw) {
-           const [, ww, Fw, Dw] = Uw;
-           return BD(Pw, ww, "?", +Fw, +Dw)
-         }
-         const Fw = SD.exec(ww);
-         if (Fw) {
- ... (6 more removed lines; see GitHub link above)
+     class IO {
+       constructor() {
+         let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
+         this.quietMs = OO, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
+       }
+       pack(OO) {
+         return new Promise(((DO, MO) => {
+           var TO;
+           const SO = null !== (TO = this.worker) && void 0 !== TO ? TO : this.start();
+           if (null === SO) return void MO(this.failure);
+           const HO = this.nextId++;
+           this.waiting.set(HO, {
+             resolve: DO,
+             reject: MO
+           });
+           const IO = {
+ ... (18 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L929-L937` → after: `L528-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L528-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L528-L561) · [Before (L929-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L929-L937)

```diff
-       },
-       xD = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
-       GD = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
-       vD = (ww, Pw) => {
-         const Uw = xD.exec(ww);
-         if (Uw) {
-           if (Uw[3] && Uw[3].indexOf(" > eval") > -1) {
-             const ww = GD.exec(Uw[3]);
-             ww && (Uw[1] = Uw[1] || "eval", Uw[3] = ww[1], Uw[4] = ww[2], Uw[5] = "")
+         return this.worker.onmessage = OO => {
+           const {
+             id: DO,
+             bytes: MO,
+             inflatedBytes: TO
+           } = OO.data, SO = this.waiting.get(DO);
+           this.waiting.delete(DO), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === SO || void 0 === SO || SO.resolve({
+             bytes: MO,
+             inflatedBytes: TO
+           })
+         }, this.worker.onerror = OO => {
+           this.broke(OO.message || "it didn't load")
+         }, this.worker.onmessageerror = () => {
+           this.broke("a reply couldn't be read")
+         }, this.worker
+       }
+ ... (18 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L939-L947` → after: `L563-L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L563-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L563-L565) · [Before (L939-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L939-L947)

```diff
-           let ww = Uw[3],
-             Fw = Uw[1] || "?";
-           return [Fw, ww] = zD(Fw, ww), BD(Pw, ww, Fw, Uw[4] ? +Uw[4] : void 0, Uw[5] ? +Uw[5] : void 0)
-         }
-       },
-       CD = /\(error: (.*)\)/;
- 
-     function yD(ww, Pw) {
-       return ww.filename === Pw.filename && ww.function === Pw.function && ww.module === Pw.module && ww.lineno === Pw.lineno && ww.colno === Pw.colno
+           of this.waiting.values()) MO(OO);
+         this.waiting.clear()
+       }
```

#### 54. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L951-L965` → after: `L575-L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L575-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L575-L578) · [Before (L951-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L951-L965)

```diff
-       for (let Pw = 1; 10 >= Pw; Pw++) {
-         const Uw = ww.length - 2 * Pw;
-         if (0 > Uw) break;
-         let Fw = !0;
-         for (let Dw = 0; Pw > Dw; Dw++)
-           if (!yD(ww[Uw + Dw], ww[Uw + Pw + Dw])) {
-             Fw = !1;
-             break
-           } if (Fw) {
-           for (let Fw = 0; Pw > Fw; Fw++) ww[Uw + Fw] = ww[Uw + Pw + Fw];
-           return ww.length = Uw + Pw, {
-             start: Uw,
-             length: Pw
-           }
-         }
+       const DO = (new TextEncoder).encode(OO);
+       return {
+         bytes: (0, TO.e)(DO),
+         inflatedBytes: DO.byteLength
```

#### 55. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L969-L992` → after: `L589-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L589-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L589-L592) · [Before (L969-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L969-L992)

```diff
-     function OD(ww, Pw) {
-       const Uw = Pw.start + Pw.length,
-         Fw = TD(ww, Pw);
-       Fw && ww.splice(Uw + Fw === ww.length ? Uw : Pw.start, Fw)
-     }
- 
-     function cD(ww, Pw) {
-       let Uw = Pw.start;
-       for (; Uw > 0 && yD(ww[Uw - 1], ww[Uw - 1 + Pw.length]);) Uw--;
-       return Pw.start - Uw
-     }
- 
-     function TD(ww, Pw) {
-       const Uw = Pw.start + Pw.length;
-       let Fw = Uw;
-       for (; ww.length > Fw && yD(ww[Fw], ww[Fw - Pw.length]);) Fw++;
- ... (8 more removed lines; see GitHub link above)
+     function HO() {
+       const OO = performance.now(),
+         DO = Date.now();
+       return Math.abs(DO - (OO + SO)) > TO && (SO = DO - OO), OO + SO
```

#### 56. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L995-L1102` → after: `L603-L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L603-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L603-L610) · [Before (L995-L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L995-L1102)

```diff
-     function VD(ww, Pw, Uw) {
-       for (let Fw = 0; ww.length > Fw; Fw++) {
-         const Dw = ww[(Pw + Fw) % ww.length],
-           uw = ww[(Uw + Fw) % ww.length];
-         if (Dw !== uw) return uw > Dw
-       }
-       return !1
-     }
-     var rD = class {
-         match(ww) {
-           return this.isDOMException(ww) || this.isDOMError(ww)
-         }
-         coerce(ww, Pw) {
-           const Uw = HU(ww.stack);
-           return {
-             type: this.getType(ww),
- ... (92 more removed lines; see GitHub link above)
+     function IO() {
+       return {
+         segmentUploadUrl: `${HO.clientSideServerUrls.indexUrl}${TO.k}`,
+         manifestUrl: `${HO.clientSideServerUrls.indexUrl}${TO.g}`,
+         timeline: {
+           url: `${HO.clientSideServerUrls.indexUrl}${SO.j}`,
+           maxEvents: SO.e,
+           maxBodyBytes: SO.c
```

#### 57. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1124-L1245` → after: `L614-L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L614-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L614-L622) · [Before (L1124-L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L1124-L1245)

```diff
-     var Uu = class {
-         match(ww) {
-           return "object" == typeof ww && null !== ww
-         }
-         coerce(ww, Pw) {
-           var Uw, Fw;
-           const Dw = this.getErrorPropertyFromObject(ww);
-           return Dw ? Pw.apply(Dw) : {
-             type: this.getType(ww),
-             value: this.getValue(ww),
-             stack: null !== (Uw = this.getStack(ww)) && void 0 !== Uw ? Uw : null === (Fw = Pw.syntheticException) || void 0 === Fw ? void 0 : Fw.stack,
-             level: this.isSeverityLevel(ww.level) ? ww.level : "error",
-             synthetic: !0
-           }
-         }
-         getType(ww) {
- ... (106 more removed lines; see GitHub link above)
+   },
+   42509: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => SO,
+       f: () => IO,
+       i: () => HO
+     });
+     var TO = MO(2198);
+     const SO = 32768;
```

#### 58. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1248-L1318` → after: `L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L625) · [Before (L1248-L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L1248-L1318)

```diff
-       var Pw;
-       return ww ? {
-         enabled: null !== (Pw = ww.enabled) && void 0 !== Pw ? Pw : Lu.enabled,
-         max_bytes: eu(ww.max_bytes, Lu.max_bytes)
-       } : nD({}, Lu)
-     }
-     var tu = class {
-       constructor(ww) {
-         this._entries = [], this._totalBytes = 0, this._config = Ku(ww)
-       }
-       setConfig(ww) {
-         this._config = Ku(ww), this._trimToMaxBytes()
-       }
-       add(ww) {
-         const Pw = function(ww) {
-           let Pw;
- ... (55 more removed lines; see GitHub link above)
+       return (new TextEncoder).encode(OO).byteLength
```

#### 59. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1320-L1325` → after: `L627-L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L627-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L627-L629) · [Before (L1320-L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L1320-L1325)

```diff
-     const Qu = ww => {
-       if ("string" != typeof ww) return ww;
-       try {
-         return JSON.parse(ww)
-       } catch (Dw) {
-         return ww
+     const IO = new class {
+       constructor() {
+         this.inFlightBytes = 0, this.inFlightLabels = new Map
```

#### 60. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1327-L1375` → after: `L631-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L631-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L631-L637) · [Before (L1327-L1375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L1327-L1375)

```diff
-     };
- 
-     function hu(ww) {
-       return "string" == typeof ww || ww
-     }
- 
-     function Eu(ww) {
-       return "string" == typeof ww ? ww : void 0
-     }
-     const Zu = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$proce … [truncated]
-       gu = "NativeGzipValidationError",
-       Wu = ww => ww.length >= 2 && 31 === ww[0] && 139 === ww[1],
-       nu = (ww, Pw) => ww === KU.GZipJS || Pw === KU.GZipJS || "gzip" === Pw,
-       su = ww => !(!ww || "object" != typeof ww) && "NotReadableError" === ("name" in ww ? String(ww.name) : "");
-     let au;
-     const Au = ww => {
- ... (33 more removed lines; see GitHub link above)
+       async fetch(OO, DO, MO, SO, HO) {
+         if (this.inFlightBytes + MO > 49152) return await fetch(OO, DO);
+         this.inFlightBytes += MO, this.countLabel(SO, 1), null === HO || void 0 === HO || HO(!0);
+         const IO = () => {
+           this.inFlightBytes -= MO, this.countLabel(SO, -1)
+         };
+         let uO;
```

#### 61. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1377-L1390` → after: `L639-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L639-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L639-L642) · [Before (L1377-L1390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L1377-L1390)

```diff
-           const Pw = (new TextEncoder).encode(ww),
-             Uw = new globalThis.CompressionStream("gzip"),
-             Dw = Uw.writable.getWriter(),
-             uw = Dw.write(Pw).then((() => Dw.close())).catch((Fw = cU((function*(ww) {
-               try {
-                 yield Dw.abort(ww)
-               } catch (ww) {}
-               throw ww
-             })), function(ww) {
-               return Fw.apply(this, arguments)
-             })),
-             jw = new Response(Uw.readable).blob(),
-             [pw] = yield Promise.all([jw, uw]);
-           return yield lu(pw, Pw), pw
+           uO = await fetch(OO, {
+             ...DO,
+             keepalive: !0
+           })
```

#### 62. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1392-L1393` → after: `L644-L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L644-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L644-L646) · [Before (L1392-L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L1392-L1393)

```diff
-           if (null == Uw ? void 0 : Uw.rethrow) throw ww;
-           return Pw && console.error("Failed to gzip compress data", ww), null
+           var kO;
+           if (IO(), null !== (kO = DO.signal) && void 0 !== kO && kO.aborted || (0, TO.d)()) throw aO;
+           return console.info("Session replay keepalive request failed; retrying without keepalive.", aO), null === HO || void 0 === HO || HO(!1), await fetch(OO, DO)
```

#### 63. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1395-L1470` → after: `L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L648) · [Before (L1395-L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L1395-L1470)

```diff
-         var Fw
-       })), Hu.apply(this, arguments)
-     }
- 
-     function qu(ww, Pw) {
-       if (null == ww) return {};
-       var Uw, Fw, Dw = function(ww, Pw) {
-         if (null == ww) return {};
-         var Uw = {};
-         for (var Fw in ww)
-           if ({}.hasOwnProperty.call(ww, Fw)) {
-             if (Pw.includes(Fw)) continue;
-             Uw[Fw] = ww[Fw]
-           } return Uw
-       }(ww, Pw);
-       if (Object.getOwnPropertySymbols) {
- ... (60 more removed lines; see GitHub link above)
+         return IO(), uO
```

#### 64. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1472-L1475` → after: `L650-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L650-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L650-L652) · [Before (L1472-L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L1472-L1475)

```diff
-       return {
-         changed: Fw,
-         lastFieldSensitive: Dw,
-         serialized: Uw.toString()
+       isInFlight(OO) {
+         var DO;
+         return (null !== (DO = this.inFlightLabels.get(OO)) && void 0 !== DO ? DO : 0) > 0
```

#### 65. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1477-L1487` → after: `L654-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L654-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L654-L658) · [Before (L1477-L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L1477-L1487)

```diff
-     }
- 
-     function Dj(ww, Pw) {
-       if (!ww.includes("=")) return {
-         value: uj(ww, Pw),
-         lastFieldSensitive: !1
-       };
-       const Uw = Fj(ww, Pw);
-       return {
-         value: Uw.changed ? Uw.serialized : ww,
-         lastFieldSensitive: Uw.lastFieldSensitive
+       sendBeacon(OO, DO) {
+         const MO = HO(DO);
+         return !(this.inFlightBytes + MO > 57344) && this.beaconSent(navigator.sendBeacon(OO, new Blob([DO], {
+           type: "text/plain"
+         })), MO)
```

#### 66. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1489-L1523` → after: `L660-L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L660-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L660-L661) · [Before (L1489-L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L1489-L1523)

```diff
-     }
- 
-     function uj(ww, Pw) {
-       return Pw ? oj(ww, {
-         allowNestedUrls: !1,
-         stripPunctuation: !0
-       }) : Gu.test(ww) ? Mu : ww
-     }
- 
-     function jj(ww, Pw, Uw) {
-       return "#" === ww ? !Pw.fragment && (Pw.fragment = !0) : "?" === ww && (Pw.fragment ? "=" !== Uw && !Pw.fragmentQuery && (Pw.fragmentQuery = !0) : !Pw.query && (Pw.query = !0))
-     }
- 
-     function pj(ww, Pw) {
-       var Uw;
-       if (ww.length > 8192 && Cu.test(ww)) return Mu;
- ... (19 more removed lines; see GitHub link above)
+       sendUploadBeacon(OO, DO, MO) {
+         return !(this.inFlightBytes + MO > 40960) && this.beaconSent(navigator.sendBeacon(OO, DO), MO)
```

#### 67. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1525-L1598` → after: `L663-L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L663-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L663-L665) · [Before (L1525-L1598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L1525-L1598)

```diff
-       const jw = uw.search.slice(1),
-         pw = "" !== uw.hash,
-         ow = function(ww) {
-           const Pw = ww.slice(1),
-             Uw = Pw.indexOf("?");
-           return 0 > Uw ? {
-             head: Pw,
-             tail: null
-           } : {
-             head: Pw.slice(0, Uw),
-             tail: Pw.slice(Uw + 1)
-           }
-         }(uw.hash);
-       if (Pj(jw) || Pj(ow.head) || Pj(null !== (Uw = ow.tail) && void 0 !== Uw ? Uw : "")) return Mu + Dw;
-       let Lw = !1;
-       (uw.username || uw.password) && (uw.username = Mu, uw.password = "", Lw = !0);
- ... (58 more removed lines; see GitHub link above)
+       countLabel(OO, DO) {
+         var MO;
+         void 0 !== OO && this.inFlightLabels.set(OO, (null !== (MO = this.inFlightLabels.get(OO)) && void 0 !== MO ? MO : 0) + DO)
```

#### 68. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1600-L1617` → after: `L667-L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L667-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L667-L670) · [Before (L1600-L1617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L1600-L1617)

```diff
-       return Pw % 10 == 0
-     }
- 
-     function tj(ww) {
-       const Pw = [];
-       for (let uw = Xu.exec(ww); null !== uw; uw = Xu.exec(ww)) Pw.push({
-         digits: uw[0],
-         start: uw.index,
-         end: uw.index + uw[0].length
-       });
-       let Uw = "",
-         Fw = 0,
-         Dw = 0;
-       for (; Pw.length > Dw;) {
-         let uw = "",
-           jw = -1;
- ... (2 more removed lines; see GitHub link above)
+       beaconSent(OO, DO) {
+         return OO && (this.inFlightBytes += DO, setTimeout((() => {
+           this.inFlightBytes -= DO
+         }), 1e4)), OO
```

#### 69. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1621-L1623` → after: `L673-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L673-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L673-L682) · [Before (L1621-L1623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L1621-L1623)

```diff
-     const ej = {}.propertyIsEnumerable;
- 
-     function Qj(ww, Pw) {
+   },
+   42514: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => IO
+     });
+     var TO = MO(42509),
+       SO = MO(1520);
+     const HO = 6e4;
+     async function IO(OO, DO) {
+       const MO = JSON.stringify(DO);
```

#### 70. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1625-L1628` → after: `L684-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L684-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L684-L696) · [Before (L1625-L1628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L1625-L1628)

```diff
-         return Zj(ww, Pw, {
-           ancestors: new WeakSet,
-           remainingNodes: 1e4
-         }, 0)
+         const DO = await TO.f.fetch(OO, {
+           method: "POST",
+           headers: {
+             "Content-Type": "text/plain"
+           },
+           body: MO,
+           signal: (0, SO.A)(HO)
+         }, (0, TO.i)(MO));
+         return await async function(OO) {
+           if (!OO.ok) return 413 === OO.status ? "refused" : "retryLater";
+           const DO = await OO.json();
+           return "rejected" in DO ? (console.warn(`Session replay manifest refused: ${DO.reason}`), DO.retryable ? "retryLater" : "refused") : "uploaded"
+         }(DO)
```

#### 71. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1630` → after: `L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L698) · [Before (L1630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L1630)

```diff
-         return []
+         return console.warn("Session replay manifest upload failed.", IO), "retryLater"
```

#### 72. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1634-L1716` → after: `L712-L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L712-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L712-L773) · [Before (L1634-L1716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L1634-L1716)

```diff
-     function hj(ww, Pw, Uw, Fw) {
-       if (0 >= Uw.remainingNodes) return {
-         stringValue: UD
-       };
-       if (Uw.remainingNodes--, zU(ww)) return {
-         boolValue: ww
-       };
-       if ("bigint" == typeof ww) return function(ww, Pw) {
-         const Uw = ww.toString(),
-           Fw = BigInt("9223372036854775808");
-         return ww >= Fw || -Fw > ww ? (null == Pw || Pw.debug(`Attribute ${Uw} is outside the int64 range; encoding it as a string`), {
-           stringValue: Uw
-         }) : {
-           intValue: Uw
-         }
-       }(ww, Pw);
- ... (67 more removed lines; see GitHub link above)
+     function uO(OO, DO) {
+       let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : SO;
+       const {
+         domSegments: uO,
+         ...kO
+       } = OO.manifest, aO = () => ({
+         ...OO,
+         manifest: {
+           ...kO,
+           videoSegments: [],
+           telemetrySegments: [],
+           games: []
+         },
+         creatorGrants: []
+       }), QO = (0, TO.i)(JSON.stringify(aO())), LO = [];
+       let gO = {
+ ... (46 more added lines; see GitHub link above)
```

#### 73. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1718-L1730` → after: `L775-L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L775-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L775-L783) · [Before (L1718-L1730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L1718-L1730)

```diff
- 
-     function Ej(ww, Pw, Uw, Fw) {
-       const Dw = [],
-         uw = Math.min(ww.length, 1e3);
-       let jw = 0;
-       for (; uw > jw && Uw.remainingNodes > 0; jw++) try {
-         const uw = jw in ww ? ww[jw] : void 0;
-         if (mU(uw)) continue;
-         Dw.push(hj(uw, Pw, Uw, Fw))
-       } catch (ww) {
-         Dw.push({
-           stringValue: FD
-         })
+   },
+   42527: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => TO
+     });
+     class TO extends Error {
+       constructor(OO, DO) {
+         let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+         super(OO), this.status = DO, this.storageCode = MO
```

#### 74. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1787-L1827` → after: `L786-L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L786-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L786-L812) · [Before (L1787-L1827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L1787-L1827)

```diff
-     const sj = {
-         darwin: "macOS",
-         win32: "Windows",
-         cygwin: "Windows",
-         linux: "Linux",
-         android: "Android",
-         freebsd: "FreeBSD",
-         openbsd: "OpenBSD",
-         netbsd: "NetBSD",
-         sunos: "SunOS",
-         aix: "AIX",
-         haiku: "Haiku",
-         "Mac OS X": "macOS"
-       },
-       aj = {
-         trace: {
- ... (25 more removed lines; see GitHub link above)
+   },
+   42505: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => SO,
+       e: () => HO,
+       f: () => IO,
+       h: () => uO,
+       j: () => TO
+     });
+     const TO = "/index/replay/timeline",
+       SO = 102400,
+       HO = 100,
+       IO = 64,
+       uO = 32768
+   },
+   42501: (OO, DO, MO) => {
+ ... (11 more added lines; see GitHub link above)
```

#### 75. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1830-L1833` → after: `L815-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L815-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L815-L817) · [Before (L1830-L1833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L1830-L1833)

```diff
-       try {
-         return DD(String(ww))
-       } catch (ww) {
-         return FD
+       return {
+         count: Math.ceil(OO.segmentDurationMs / OO.partDurationMs) + 1,
+         maxBytes: Math.ceil(1.5 * OO.bitrate / 8 * (OO.partDurationMs / 1e3)) + 32768
```

#### 76. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1836-L12783` → after: `L820-L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L820-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L820-L821) · [Before (L1836-L12783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L1836-L12783)

```diff
- 
-     function dj(ww, Pw, Uw, Fw) {
-       const Dw = ww.level || "info",
-         {
-           text: uw,
-           number: jw
-         } = aj[Dw] || Aj,
-         pw = function() {
-           let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
-           return String(ww) + "000000"
-         }(fU(Fw) ? Fw : void 0),
-         ow = {};
-       Pw.distinctId && (ow.posthogDistinctId = Pw.distinctId), Pw.sessionId && (ow.sessionId = Pw.sessionId), Pw.windowId && (ow["window.id"] = Pw.windowId), mU(Pw.sessionStartTimestamp) || (ow.sessionStartTimestamp = String(Pw.sessionStartTimestamp)), mU(Pw.lastActivityTimestamp … [truncated]
-       const Lw = nD({}, ow),
-         Kw = ww.attributes;
-       if (Kw) {
- ... (10932 more removed lines; see GitHub link above)
+     const uO = 24576,
+       kO = (Math.ceil(uO / 3), 432e5)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/337.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/337.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557)

#### 1. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L4-L11` → after: `L4-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L4-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/337.js#L4-L25) · [Before (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/337.js#L4-L11)

```diff
-   42589: (ww, Pw, Uw) => {
-     Uw.r(Pw), Uw.d(Pw, {
-       getBlockFaces: () => ew,
-       getBlockTextureUrl: () => Qw,
-       getIngameIconUrl: () => Zw,
-       getItemIconUrl: () => Ew,
-       getItemTextureUrl: () => hw,
-       getParticleTextureUrl: () => gw
+   43962: (OO, DO, MO) => {
+     MO.d(DO, {
+       C: () => cO,
+       F: () => WO,
+       I: () => lO,
+       L: () => NO,
+       O: () => nO,
+       S: () => rO,
+       U: () => YO,
+       X: () => qO,
+       Y: () => dO,
+       ab: () => iO,
+       bb: () => oO,
+       e: () => vO,
+       eb: () => tO,
+       gb: () => fO,
+ ... (6 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L13-L16` → after: `L27-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L27-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/337.js#L27-L47) · [Before (L13-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/337.js#L13-L16)

```diff
-     var Fw = Uw(12889),
-       Dw = Uw(42591),
-       uw = Uw(12811),
-       jw = Uw(6063);
+     var TO = MO(1856),
+       SO = MO(18),
+       HO = MO(1609),
+       IO = MO(4205),
+       uO = MO(7615),
+       kO = MO(7725),
+       aO = MO(6378);
+     let QO, LO = !1,
+       gO = !1,
+       zO = !1,
+       EO = !1;
+     const PO = 1300,
+       xO = 3e3;
+     let XO = 0,
+       pO = !1,
+       wO = !1,
+ ... (5 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L19-L25` → after: `L50-L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L50-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/337.js#L50-L291) · [Before (L19-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/337.js#L19-L25)

```diff
-     let Lw = null;
- 
-     function Kw(ww) {
-       pw.has(ww) || (pw.add(ww), ow.add(ww), Lw ??= setTimeout((() => {
-         console.warn(`Docs gallery: no default texture for ${ow.size} names`, [...ow]), ow.clear(), Lw = null
-       }), 1e3))
-     }
+ 
+     function jO() {
+       return LO
+     }
+ 
+     function eO() {
+       return wO
+     }
+ 
+     function yO() {
+       return sO
+     }
+ 
+     function iO() {
+       return (0, HO.t)() && !sO
+     }
+ ... (226 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L28-L31` → after: `L294-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L294-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/337.js#L294-L301) · [Before (L28-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/337.js#L28-L31)

```diff
-       try {
-         return (0, uw.getDefaultTexture)(ww, Pw).url
-       } catch {
-         return Kw(ww), null
+       return !ArrayBuffer.isView(OO) || OO instanceof DataView ? Array.isArray(OO) ? OO.map((OO => DO(OO))) : OO : Array.from(OO, (OO => DO(OO)))
+     }
+ 
+     function IO(OO) {
+       if ("string" !== typeof OO) return OO;
+       for (let DO = 0; DO < OO.length; DO++) {
+         const MO = OO.charCodeAt(DO);
+         if (MO >= 55296 && MO <= 57343) return kO.decode(uO.encode(OO))
```

#### 5. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L33-L43` → after: `L303-L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L303-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/337.js#L303-L411) · [Before (L33-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/337.js#L33-L43)

```diff
-     }
- 
-     function ew(ww) {
-       var Pw, Uw;
-       const uw = Dw.h[ww];
-       if (!uw || uw.itemTexture || !uw.textureInfo) return null;
-       const {
-         textureInfo: pw,
-         texturePerSide: ow
-       } = uw, Lw = ww => {
-         return "string" === typeof(Pw = ow && Array.isArray(pw) ? pw[ow[ww]] : pw) ? tw(Pw, jw.g.BLOCK) : Pw && "object" === typeof Pw && "animTextures" in Pw ? tw((0, Fw.k)(Pw), jw.g.BLOCK) : null;
+       return OO
+     }
+     const uO = new TextEncoder,
+       kO = new TextDecoder;
+ 
+     function aO(OO) {
+       return OO
+     }
+     let QO;
+ 
+     function LO(OO) {
+       return null === OO || "object" !== typeof OO ? OO : [IO(OO.policy), IO(OO.Ku)]
+     }
+ 
+     function gO(OO) {
+       return null === OO || "object" !== typeof OO ? OO : [HO(OO.WM, aO), HO(OO.AI, aO)]
+ ... (93 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L45-L241` → after: `L413-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L413-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/337.js#L413-L432) · [Before (L45-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/337.js#L45-L241)

```diff
-       }, Kw = Lw(2);
-       return Kw ? {
-         top: Kw,
-         left: null !== (Pw = Lw(4)) && void 0 !== Pw ? Pw : Kw,
-         right: null !== (Uw = Lw(0)) && void 0 !== Uw ? Uw : Kw
-       } : null
-     }
- 
-     function Qw(ww) {
-       return tw(ww.replace(/\.png$/, ""), jw.g.BLOCK)
-     }
- 
-     function hw(ww) {
-       var Pw;
-       const Uw = Dw.h[ww];
-       return tw(null !== (Pw = null === Uw || void 0 === Uw ? void 0 : Uw.itemTexture) && void 0 !== Pw ? Pw : "string" === typeof(null === Uw || void 0 === Uw ? void 0 : Uw.textureInfo) ? Uw.textureInfo : ww, jw.g.ITEM)
- ... (181 more removed lines; see GitHub link above)
+       }))
+     }
+ 
+     function fO(OO) {
+       return IO(OO)
+     }
+ 
+     function NO(OO) {
+       return null === (DO = OO) || "object" !== typeof DO ? DO : [IO(DO.gQ), IO(DO.zQ)];
+       var DO
+     }
+ 
+     function lO(OO) {
+       return null === (DO = OO) || "object" !== typeof DO ? DO : [IO(DO.rI), DO.accepted, DO.cI];
+       var DO
+     }
+ ... (4 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/338.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/338.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07)

#### 1. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/338.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/338.js#L4-L6)

```diff
-   42637: (ww, Pw, Uw) => {
-     Uw.r(Pw), Uw.d(Pw, {
-       playDocsSound: () => ow
+   42589: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => xa,
+       d: () => Jz
```

#### 2. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8-L12` → after: `L9-L895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9-L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/338.js#L9-L895) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/338.js#L8-L12)

```diff
-     var Fw = Uw(7858),
-       Dw = Uw(12782),
-       uw = Uw(1538),
-       jw = Uw(12773);
-     const pw = new Map;
+     const TO = "0.9.4",
+       SO = {
+         DEBUG: !1,
+         LIB_VERSION: "1.438.7",
+         LIB_NAME: "web",
+         JS_SDK_VERSION: TO
+       };
+     var HO = SO;
+     const IO = "$early_access_features",
+       uO = "$active_feature_flags",
+       kO = "$feature_flag_details",
+       aO = "$feature_flag_errors",
+       QO = "$feature_flag_evaluated_at",
+       LO = "$feature_flag_request_id",
+       gO = "$minimal_flag_called_events",
+       zO = "$enabled_feature_flags",
+ ... (871 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L15-L19` → after: `L898-L1368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L898-L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/338.js#L898-L1368) · [Before (L15-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/338.js#L15-L19)

```diff
-       let Kw, tw = 0;
-       if (Pw) Kw = new Fw.Howl({
-         src: [`${uw.clientSideServerUrls.staticUrl}/sounds/music/${ww}.mp3`],
-         html5: !0,
-         volume: Uw
+       const HO = {
+         platform: OO,
+         filename: DO,
+         function: "<anonymous>" === MO ? "?" : MO,
+         in_app: eS(DO)
+       };
+       return UM(TO) || (HO.lineno = TO), UM(SO) || (HO.colno = SO), HO
+     }
+     const iS = (OO, DO) => {
+         const MO = -1 !== OO.indexOf("safari-extension"),
+           TO = -1 !== OO.indexOf("safari-web-extension");
+         return MO || TO ? [-1 !== OO.indexOf("@") ? OO.split("@")[0] : "?", MO ? `safari-extension:${DO}` : `safari-web-extension:${DO}`] : [OO, DO]
+       },
+       YS = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
+       WS = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
+       fS = /\((\S*)(?::(\d+))(?::(\d+))\)/,
+ ... (455 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L21-L32` → after: `L1370-L1517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1370-L1517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/338.js#L1370-L1517) · [Before (L21-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/338.js#L21-L32)

```diff
-       else {
-         const Pw = (0, Dw.r)(ww);
-         tw = Pw.ms / 1e3, Kw = pw.get(ww), Kw || (Kw = new Fw.Howl({
-           src: [...Pw.src],
-           volume: 1
-         }), pw.set(ww, Kw))
-       }
-       const ew = Pw ? Kw.play() : Kw.play(jw.c);
-       (0, jw.g)(Kw, Uw, ew), ow > 0 && Kw.seek(ow, ew);
-       const Qw = () => {
-         const ww = Kw.duration();
-         return Pw || ww > 0 ? ww : tw
+     var UH;
+ 
+     function sH() {
+       return sH = BM((function*(OO) {
+         let DO = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           MO = arguments.length > 2 ? arguments[2] : void 0;
+         try {
+           const DO = (new TextEncoder).encode(OO),
+             MO = new globalThis.CompressionStream("gzip"),
+             SO = MO.writable.getWriter(),
+             HO = SO.write(DO).then((() => SO.close())).catch((TO = BM((function*(OO) {
+               try {
+                 yield SO.abort(OO)
+               } catch (OO) {}
+               throw OO
+             })), function(OO) {
+ ... (132 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L35-L48` → after: `L1540-L1686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1540-L1686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/338.js#L1540-L1686) · [Before (L35-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/338.js#L35-L48)

```diff
-       const Ew = ww => {
-           hw || (hw = !0, Kw.off("play", Zw, ew), Kw.off("end", gw, ew), Kw.off("loaderror", nw), Kw.off("playerror", Ww, ew), Pw && Kw.unload(), Lw.onEnd(ww))
-         },
-         Zw = () => {
-           Lw.onPlay(Qw())
-         },
-         gw = () => {
-           Ew(!1)
-         },
-         Ww = (Pw, Uw) => {
-           console.error(`Could not play docs sound ${ww}`, Uw), Ew(!0)
-         },
-         nw = (Uw, Fw) => {
-           Pw || pw.get(ww) !== Kw || (pw.delete(ww), Kw.unload()), Ww(Uw, Fw)
+       (HO.username || HO.password) && (HO.username = RH, HO.password = "", aO = !0);
+       const QO = MI(IO, DO.allowNestedUrls);
+       QO.changed && (HO.search = QO.serialized, aO = !0);
+       const LO = TI(kO.head, DO.allowNestedUrls),
+         gO = null === kO.tail ? null : (zO = kO.tail, LO.lastFieldSensitive ? {
+           value: "" === zO ? "" : RH,
+           lastFieldSensitive: !0
+         } : TI(zO, DO.allowNestedUrls));
+       var zO;
+       const EO = null === gO ? LO.value : `${LO.value}?${gO.value}`;
+       EO !== HO.hash.slice(1) && (HO.hash = EO, aO = !0);
+       const PO = uO ? null != gO ? gO : LO : QO;
+       return (aO ? kI(HO.toString()) : TO) + (PO.lastFieldSensitive ? "" : SO)
+     }
+ 
+     function uI(OO, DO) {
+ ... (131 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L50-L52` → after: `L1688-L1804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1688-L1804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/338.js#L1688-L1804) · [Before (L50-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/338.js#L50-L52)

```diff
-       return Kw.on("play", Zw, ew), Kw.once("end", gw, ew), Kw.once("loaderror", nw), Kw.once("playerror", Ww, ew), {
-         pause: () => {
-           Kw.pause(ew)
+         if (OO instanceof Date) {
+           const DO = OO.getTime(),
+             MO = Number.isFinite(DO) ? OO.toISOString() : String(OO);
+           return {
+             stringValue: "string" == typeof MO ? TS(MO) : String(MO)
+           }
+         }
+         MO.ancestors.add(OO);
+         try {
+           try {
+             const SO = OO.toJSON;
+             if ("function" == typeof SO) return zI(SO.call(OO), DO, MO, TO + 1)
+           } catch (OO) {}
+           return wM(OO) ? {
+             arrayValue: {
+               values: EI(OO, DO, MO, TO + 1)
+ ... (101 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L54-L55` → after: `L1806-L1808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1806-L1808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/338.js#L1806-L1808) · [Before (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/338.js#L54-L55)

```diff
-         resume: () => {
-           Kw.play(ew)
+         debug: {
+           text: "DEBUG",
+           number: 5
```

#### 8. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L57-L60` → after: `L1810-L1812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1810-L1812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/338.js#L1810-L1812) · [Before (L57-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/338.js#L57-L60)

```diff
-         seek: ww => {
-           const Pw = Qw(),
-             Uw = Math.max(ww, 0);
-           Kw.seek(Pw > 0 ? Math.min(Uw, Pw) : Uw, ew)
+         info: {
+           text: "INFO",
+           number: 9
```

#### 9. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L62-L64` → after: `L1814-L1816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1814-L1816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/338.js#L1814-L1816) · [Before (L62-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/338.js#L62-L64)

```diff
-         pH: () => {
-           const ww = Kw.seek(ew);
-           return "number" === typeof ww ? Math.max(0, ww) : 0
+         warn: {
+           text: "WARN",
+           number: 13
```

#### 10. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L66-L68` → after: `L1818-L1820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1818-L1820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/338.js#L1818-L1820) · [Before (L66-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/338.js#L66-L68)

```diff
-         getDuration: Qw,
-         setVolume: ww => {
-           (0, jw.g)(Kw, ww, ew)
+         error: {
+           text: "ERROR",
+           number: 17
```

#### 11. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L70-L71` → after: `L1822-L1824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1822-L1824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/338.js#L1822-L1824) · [Before (L70-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/338.js#L70-L71)

```diff
-         stop: () => {
-           hw || (Kw.stop(ew), Ew(!1))
+         fatal: {
+           text: "FATAL",
+           number: 21
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/339.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/339.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2)

#### 1. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L5-L25` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/339.js#L4-L6) · [Before (L5-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/339.js#L5-L25)

```diff
-   45429: ww => {
-     ww.exports = function(ww) {
-       return null != ww && null != ww.constructor && "function" === typeof ww.constructor.isBuffer && ww.constructor.isBuffer(ww)
-     }
-   },
-   45415: (ww, Pw, Uw) => {
-     var Fw = Uw(45418),
-       Dw = Uw(45426),
-       uw = Uw(45429);
-     Uw.g.__TYPEDARRAY_POOL || (Uw.g.__TYPEDARRAY_POOL = {
-       UINT8: Dw([32, 0]),
-       UINT16: Dw([32, 0]),
-       UINT32: Dw([32, 0]),
-       INT8: Dw([32, 0]),
-       INT16: Dw([32, 0]),
-       INT32: Dw([32, 0]),
- ... (5 more removed lines; see GitHub link above)
+   42715: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       playDocsSound: () => kO
```

#### 2. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L27-L541` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/339.js#L8-L12) · [Before (L27-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/339.js#L27-L541)

```diff
-     var jw = "undefined" !== typeof Uint8ClampedArray,
-       pw = Uw.g.__TYPEDARRAY_POOL;
-     pw.UINT8C || (pw.UINT8C = Dw([32, 0])), pw.BUFFER || (pw.BUFFER = Dw([32, 0]));
-     var ow = pw.DATA,
-       Lw = pw.BUFFER;
- 
-     function Kw(ww) {
-       if (ww) {
-         var Pw = ww.length || ww.byteLength,
-           Uw = Fw.log2(Pw);
-         ow[Uw].push(ww)
-       }
-     }
- 
-     function tw(ww) {
-       ww = Fw.nextPow2(ww);
- ... (499 more removed lines; see GitHub link above)
+     var TO = MO(7799),
+       SO = MO(13260),
+       HO = MO(1501),
+       IO = MO(13258);
+     const uO = new Map;
```

#### 3. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L544-L1675` → after: `L15-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L15-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/339.js#L15-L20) · [Before (L544-L1675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/339.js#L544-L1675)

```diff
-       Pw *= 2, Dw[ww *= 2] = Dw[Pw], Dw[Pw] = Uw, Dw[ww + 1] = Dw[Pw + 1], Dw[Pw + 1] = Fw
-     }
- 
-     function pw(ww, Pw, Uw) {
-       Pw *= 2;
-       var Fw = Uw[ww *= 2],
-         Dw = Uw[Pw];
-       return !(Fw < Dw) && (Fw !== Dw || Uw[ww + 1] > Uw[Pw + 1])
-     }
- 
-     function ow(ww, Pw, Uw, Fw) {
-       var Dw = Fw[ww *= 2];
-       return Dw < Pw || Dw === Pw && Fw[ww + 1] < Uw
-     }
- 
-     function Lw(ww, Kw, tw) {
- ... (1116 more removed lines; see GitHub link above)
+       let QO, LO = 0;
+       if (DO) QO = new TO.Howl({
+         src: [`${HO.clientSideServerUrls.staticUrl}/sounds/music/${OO}.mp3`],
+         html5: !0,
+         volume: MO
+       });
```

#### 4. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1677-L1801` → after: `L22-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L22-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/339.js#L22-L32) · [Before (L1677-L1801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/339.js#L1677-L1801)

```diff
-         ww = ww || [];
-         for (var jw = 0; jw < Uw.length; jw++) ww[jw] = Uw[jw] + Fw[jw] * uw
-       }
-       return ww
-     }, ww.exports.distance = Pw
-   },
-   42870: (ww, Pw, Uw) => {
-     var Fw = Uw(42874);
- 
-     function Dw(ww) {
-       for (var Pw, Uw, Dw = 0, uw = ww.length, jw = 0; jw < ww.length;) {
-         for (Pw = ww[jw], Uw = 0; jw < uw && ww[jw] === Pw;) ++jw, ++Uw;
-         Dw += Fw.log2(Uw) / 7 | 0, Dw += Fw.log2(Pw >>> 0) / 7 | 0, Dw += 2
-       }
-       return Dw
-     }
- ... (109 more removed lines; see GitHub link above)
+         const DO = (0, SO.x)(OO);
+         LO = DO.ms / 1e3, QO = uO.get(OO), QO || (QO = new TO.Howl({
+           src: [...DO.src],
+           volume: 1
+         }), uO.set(OO, QO))
+       }
+       const gO = DO ? QO.play() : QO.play(IO.e);
+       (0, IO.h)(QO, MO, gO), kO > 0 && QO.seek(kO, gO);
+       const zO = () => {
+         const OO = QO.duration();
+         return DO || OO > 0 ? OO : LO
```

#### 5. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1803-L2089` → after: `L34-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L34-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/339.js#L34-L48) · [Before (L1803-L2089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/339.js#L1803-L2089)

```diff
-     class Ew {
-       static _PrepareAnimation(ww, Pw, Uw, uw, jw, ow, Lw, Kw) {
-         let tw;
-         if (!isNaN(parseFloat(jw)) && isFinite(jw) ? tw = Ew.ANIMATIONTYPE_FLOAT : jw instanceof Fw.f ? tw = Ew.ANIMATIONTYPE_QUATERNION : jw instanceof Fw.o ? tw = Ew.ANIMATIONTYPE_VECTOR3 : jw instanceof Fw.n ? tw = Ew.ANIMATIONTYPE_VECTOR2 : jw instanceof Dw.e ? tw = Ew.ANIMAT … [truncated]
-         const ew = new Ew(ww, Pw, Uw, tw, Lw),
-           Qw = [{
-             frame: 0,
-             value: jw
-           }, {
-             frame: uw,
-             value: ow
-           }];
-         return ew.setKeys(Qw), void 0 !== Kw && ew.setEasingFunction(Kw), ew
-       }
-       get runtimeAnimations() {
-         return this._runtimeAnimations
- ... (271 more removed lines; see GitHub link above)
+       let EO = !1;
+       const PO = OO => {
+           EO || (EO = !0, QO.off("play", xO, gO), QO.off("end", XO, gO), QO.off("loaderror", wO), QO.off("playerror", pO, gO), DO && QO.unload(), aO.onEnd(OO))
+         },
+         xO = () => {
+           aO.onPlay(zO())
+         },
+         XO = () => {
+           PO(!1)
+         },
+         pO = (DO, MO) => {
+           console.error(`Could not play docs sound ${OO}`, MO), PO(!0)
+         },
+         wO = (MO, TO) => {
+           DO || uO.get(OO) !== QO || (uO.delete(OO), QO.unload()), pO(MO, TO)
```

#### 6. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L2091-L3186` → after: `L50-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L50-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/339.js#L50-L71) · [Before (L2091-L3186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/339.js#L2091-L3186)

```diff
-         return this._keys.splice(hw.key + 1, 0, Uw), hw.key + 1
-       }
-       serialize() {
-         const ww = {};
-         ww.name = this.name, ww.property = this.targetProperty, ww.framePerSecond = this.framePerSecond, ww.dataType = this.dataType, ww.loopBehavior = this.aU, ww.enableBlending = this.enableBlending, ww.blendingSpeed = this.blendingSpeed;
-         const Pw = this.dataType;
-         ww.keys = [];
-         const Uw = this.getKeys();
-         for (let Fw = 0; Fw < Uw.length; Fw++) {
-           const Dw = Uw[Fw],
-             uw = {};
-           switch (uw.frame = Dw.frame, Pw) {
-             case Ew.ANIMATIONTYPE_FLOAT:
-               uw.values = [Dw.value], void 0 !== Dw.inTangent && uw.values.push(Dw.inTangent), void 0 !== Dw.outTangent && (void 0 === Dw.inTangent && uw.values.push(void 0), uw.values.push(Dw.outTangent)), void 0 !== Dw.interpolation && (void 0 === Dw.inTangent && uw.values.push … [truncated]
-               break;
-             case Ew.ANIMATIONTYPE_QUATERNION:
- ... (1080 more removed lines; see GitHub link above)
+       return QO.on("play", xO, gO), QO.once("end", XO, gO), QO.once("loaderror", wO), QO.once("playerror", pO, gO), {
+         pause: () => {
+           QO.pause(gO)
+         },
+         resume: () => {
+           QO.play(gO)
+         },
+         seek: OO => {
+           const DO = zO(),
+             MO = Math.max(OO, 0);
+           QO.seek(DO > 0 ? Math.min(MO, DO) : MO, gO)
+         },
+         gC: () => {
+           const OO = QO.seek(gO);
+           return "number" === typeof OO ? Math.max(0, OO) : 0
+         },
+ ... (6 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/340.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/340.js` (307 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f)

#### 1. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4-L9` → after: `L5-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L5-L25) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L4-L9)

```diff
-   43259: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       d: () => pw,
-       f: () => Ew,
-       j: () => Lw,
-       l: () => ow
+   45497: OO => {
+     OO.exports = function(OO) {
+       return null != OO && null != OO.constructor && "function" === typeof OO.constructor.isBuffer && OO.constructor.isBuffer(OO)
+     }
+   },
+   45479: (OO, DO, MO) => {
+     var TO = MO(45481),
+       SO = MO(45490),
+       HO = MO(45497);
+     MO.g.__TYPEDARRAY_POOL || (MO.g.__TYPEDARRAY_POOL = {
+       UINT8: SO([32, 0]),
+       UINT16: SO([32, 0]),
+       UINT32: SO([32, 0]),
+       INT8: SO([32, 0]),
+       INT16: SO([32, 0]),
+       INT32: SO([32, 0]),
+ ... (5 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L11-L70` → after: `L27-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L27-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L27-L37) · [Before (L11-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L11-L70)

```diff
-     var Fw = Uw(43022),
-       Dw = Uw(42929),
-       uw = Uw(43171),
-       jw = Uw(43066);
-     class pw {
-       get xI() {
-         return this._isDisposed
-       }
-       constructor(ww, Pw, Uw) {
-         let Dw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           uw = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           pw = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-           ow = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-           Lw = arguments.length > 7 ? arguments[7] : void 0,
-           Kw = arguments.length > 8 ? arguments[8] : void 0;
-         this._isAlreadyOwned = !1, this._isDisposed = !1, (0, jw.b)(), ww && ww.K4 ? this._engine = ww.K4().jW() : this._engine = ww, this._updatable = Uw, this._instanced = pw, this._divisor = Lw || 1, this._label = Kw, Pw instanceof Fw.c ? (this._data = null, this._buffer = Pw) … [truncated]
- ... (44 more removed lines; see GitHub link above)
+     var IO = "undefined" !== typeof Uint8ClampedArray,
+       uO = MO.g.__TYPEDARRAY_POOL;
+     uO.UINT8C || (uO.UINT8C = SO([32, 0])), uO.BUFFER || (uO.BUFFER = SO([32, 0]));
+     var kO = uO.DATA,
+       aO = uO.BUFFER;
+ 
+     function QO(OO) {
+       if (OO) {
+         var DO = OO.length || OO.byteLength,
+           MO = TO.log2(DO);
+         kO[MO].push(OO)
```

#### 3. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L73-L180` → after: `L40-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L40-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L40-L45) · [Before (L73-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L73-L180)

```diff
-     class ow {
-       get xI() {
-         return this._isDisposed
-       }
-       get instanceDivisor() {
-         return this._instanceDivisor
-       }
-       set instanceDivisor(ww) {
-         const Pw = 0 != ww;
-         this._instanceDivisor = ww, Pw !== this._instanced && (this._instanced = Pw, this._computeHashCode())
-       }
-       get _maxVerticesCount() {
-         const ww = this.getData();
-         return ww ? Array.isArray(ww) ? ww.length / (this.byteStride / 4) - this.byteOffset / 4 : (ww.byteLength - this.byteOffset) / this.byteStride : 0
-       }
-       constructor(ww, Pw, Uw, Fw, Dw, jw, tw, ew, Qw, hw) {
- ... (92 more removed lines; see GitHub link above)
+ 
+     function LO(OO) {
+       OO = TO.nextPow2(OO);
+       var DO = TO.log2(OO),
+         MO = kO[DO];
+       return MO.length > 0 ? MO.pop() : new ArrayBuffer(OO)
```

#### 4. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L184-L205` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L49) · [Before (L184-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L184-L205)

```diff
-       switch (ww) {
-         case ow.UVKind:
-         case ow.UV2Kind:
-         case ow.UV3Kind:
-         case ow.UV4Kind:
-         case ow.UV5Kind:
-         case ow.UV6Kind:
-           return 2;
-         case ow.NormalKind:
-         case ow.PositionKind:
-           return 3;
-         case ow.ColorKind:
-         case ow.ColorInstanceKind:
-         case ow.MatricesIndicesKind:
-         case ow.MatricesIndicesExtraKind:
-         case ow.MatricesWeightsKind:
- ... (6 more removed lines; see GitHub link above)
+       return new Uint8Array(LO(OO), 0, OO)
```

#### 5. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L209` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L53) · [Before (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L209)

```diff
-       return ww instanceof Int8Array ? ow.BYTE : ww instanceof Uint8Array ? ow.UNSIGNED_BYTE : ww instanceof Int16Array ? ow.SHORT : ww instanceof Uint16Array ? ow.UNSIGNED_SHORT : ww instanceof Int32Array ? ow.INT : ww instanceof Uint32Array ? ow.UNSIGNED_INT : ow.FLOAT
+       return new Uint16Array(LO(2 * OO), 0, OO)
```

#### 6. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L213` → after: `L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L57) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L213)

```diff
-       return (0, uw.o)(ww)
+       return new Uint32Array(LO(4 * OO), 0, OO)
```

#### 7. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L216-L219` → after: `L60-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L60-L61) · [Before (L216-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L216-L219)

```diff
-     function ew(ww, Pw, Uw, Fw, Dw, jw, pw, ow) {
-       (0, uw.i)(ww, Pw, Uw, Fw, Dw, jw, pw, ((ww, Pw) => {
-         for (let Uw = 0; Uw < Fw; Uw++) ow(ww[Uw], Pw + Uw)
-       }))
+     function PO(OO) {
+       return new Int8Array(LO(OO), 0, OO)
```

#### 8. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L222-L223` → after: `L64-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L64-L65) · [Before (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L222-L223)

```diff
-     function Qw(ww, Pw, Uw, Fw, Dw, jw, pw, ow) {
-       return (0, uw.m)(ww, Pw, Uw, Fw, Dw, jw, pw, ow)
+     function xO(OO) {
+       return new Int16Array(LO(2 * OO), 0, OO)
```

#### 9. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L228-L229` → after: `L68-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L68-L69) · [Before (L228-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L228-L229)

```diff
-     function Ew() {
-       hw || (hw = !0, ow.DeduceStride = Lw, ow.GetDataType = Kw, ow.GetTypeByteLength = tw, ow.ForEach = ew, ow.GetFloatData = Qw)
+     function XO(OO) {
+       return new Int32Array(LO(4 * OO), 0, OO)
```

#### 10. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L244-L272` → after: `L72-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L72-L73) · [Before (L244-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L244-L272)

```diff
-     function uw(ww, Pw, Uw, Fw) {
-       switch (Pw) {
-         case 5120: {
-           let Pw = ww.getInt8(Uw);
-           return Fw && (Pw = Math.max(Pw / 127, -1)), Pw
-         }
-         case 5121: {
-           let Pw = ww.getUint8(Uw);
-           return Fw && (Pw /= 255), Pw
-         }
-         case 5122: {
-           let Pw = ww.getInt16(Uw, !0);
-           return Fw && (Pw = Math.max(Pw / 32767, -1)), Pw
-         }
-         case 5123: {
-           let Pw = ww.getUint16(Uw, !0);
- ... (13 more removed lines; see GitHub link above)
+     function pO(OO) {
+       return new Float32Array(LO(4 * OO), 0, OO)
```

#### 11. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L275-L303` → after: `L76-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L76-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L76-L77) · [Before (L275-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L275-L303)

```diff
-     function jw(ww, Pw, Uw, Fw, uw) {
-       switch (Pw) {
-         case 5120:
-           Fw && (uw = Math.round(127 * uw)), ww.setInt8(Uw, uw);
-           break;
-         case 5121:
-           Fw && (uw = Math.round(255 * uw)), ww.setUint8(Uw, uw);
-           break;
-         case 5122:
-           Fw && (uw = Math.round(32767 * uw)), ww.setInt16(Uw, uw, !0);
-           break;
-         case 5123:
-           Fw && (uw = Math.round(65535 * uw)), ww.setUint16(Uw, uw, !0);
-           break;
-         case 5131:
-           ww.setUint16(Uw, (0, Dw.h)(uw), !0);
- ... (13 more removed lines; see GitHub link above)
+     function wO(OO) {
+       return new Float64Array(LO(8 * OO), 0, OO)
```

#### 12. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L308-L318` → after: `L102-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L102-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L102-L126) · [Before (L308-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L308-L318)

```diff
-         case 5120:
-         case 5121:
-           return 1;
-         case 5122:
-         case 5123:
-         case 5131:
-           return 2;
-         case 5124:
-         case 5125:
-         case 5126:
-           return 4;
+         case "uint8":
+           return gO(OO);
+         case "uint16":
+           return zO(OO);
+         case "uint32":
+           return EO(OO);
+         case "int8":
+           return PO(OO);
+         case "int16":
+           return xO(OO);
+         case "int32":
+           return XO(OO);
+         case "float":
+         case "float32":
+           return pO(OO);
+         case "double":
+ ... (9 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L320` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L128) · [Before (L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L320)

```diff
-           throw new Error(`Invalid type '${ww}'`)
+           return null
```

#### 14. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L323-L344` → after: `L134-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L134-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L134-L201) · [Before (L323-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L323-L344)

```diff
- 
-     function ow(ww, Pw, Uw, Fw, Dw, ow, Lw, Kw) {
-       const tw = new Array(Fw),
-         ew = new Array(Fw);
-       if (ww instanceof Array) {
-         let Dw = Pw / 4;
-         const uw = Uw / 4;
-         for (let Pw = 0; Pw < ow; Pw += Fw) {
-           for (let Pw = 0; Pw < Fw; Pw++) tw[Pw] = ew[Pw] = ww[Dw + Pw];
-           Kw(ew, Pw);
-           for (let Pw = 0; Pw < Fw; Pw++) tw[Pw] !== ew[Pw] && (ww[Dw + Pw] = ew[Pw]);
-           Dw += uw
-         }
-       } else {
-         const Qw = ArrayBuffer.isView(ww) ? new DataView(ww.buffer, ww.byteOffset, ww.byteLength) : new DataView(ww),
-           hw = pw(Dw);
- ... (6 more removed lines; see GitHub link above)
+   },
+   45481: (OO, DO) => {
+     function MO(OO) {
+       var DO = 32;
+       return (OO &= -OO) && DO--, 65535 & OO && (DO -= 16), 16711935 & OO && (DO -= 8), 252645135 & OO && (DO -= 4), 858993459 & OO && (DO -= 2), 1431655765 & OO && (DO -= 1), DO
+     }
+     DO.INT_BITS = 32, DO.INT_MAX = 2147483647, DO.INT_MIN = -1 << 31, DO.sign = function(OO) {
+       return (OO > 0) - (OO < 0)
+     }, DO.abs = function(OO) {
+       var DO = OO >> 31;
+       return (OO ^ DO) - DO
+     }, DO.min = function(OO, DO) {
+       return DO ^ (OO ^ DO) & -(OO < DO)
+     }, DO.max = function(OO, DO) {
+       return OO ^ (OO ^ DO) & -(OO < DO)
+     }, DO.isPow2 = function(OO) {
+ ... (52 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L348-L364` → after: `L215-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L215-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L215-L220) · [Before (L348-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L348-L364)

```diff
-     function Lw(ww, Pw, Uw, Dw, uw, jw, Lw, Kw) {
-       const tw = Pw * pw(Uw),
-         ew = Lw * Pw;
-       if (5126 !== Uw || uw !== tw) {
-         const Fw = new Float32Array(ew);
-         return ow(ww, Dw, uw, Pw, Uw, ew, jw, ((ww, Uw) => {
-           for (let Dw = 0; Dw < Pw; Dw++) Fw[Uw + Dw] = ww[Dw]
-         })), Fw
-       }
-       if (!(ww instanceof Array || ww instanceof Float32Array) || 0 !== Dw || ww.length !== ew) {
-         if (ww instanceof Array) {
-           const Pw = Dw / 4;
-           return ww.slice(Pw, Pw + ew)
-         }
-         if (ArrayBuffer.isView(ww)) {
-           const Pw = ww.byteOffset + Dw;
- ... (1 more removed lines; see GitHub link above)
+     function kO(OO, DO, MO, TO) {
+       for (var SO = 0, HO = 0, IO = 0, kO = OO.length; IO < kO; ++IO) {
+         var aO = OO[IO];
+         if (!uO(DO, aO)) {
+           for (var QO = 0; QO < 2 * DO; ++QO) MO[SO++] = aO[QO];
+           TO[HO++] = IO
```

#### 16. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L368` → after: `L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L223) · [Before (L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L368)

```diff
-       return Kw ? ww.slice() : ww
+       return HO
```

#### 17. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L371-L391` → after: `L226-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L226-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L226-L241) · [Before (L371-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L371-L391)

```diff
-     function Kw(ww, Pw, Uw, Dw, uw, jw, Lw) {
-       const Kw = pw(Uw),
-         tw = function(ww) {
-           switch (ww) {
-             case 5120:
-               return Int8Array;
-             case 5121:
-               return Uint8Array;
-             case 5122:
-               return Int16Array;
-             case 5123:
-             case 5131:
-               return Uint16Array;
-             case 5124:
-               return Int32Array;
-             case 5125:
- ... (5 more removed lines; see GitHub link above)
+     function aO(OO, DO, MO, TO) {
+       var uO = OO.length,
+         aO = DO.length;
+       if (!(uO <= 0 || aO <= 0)) {
+         var QO = OO[0].length >>> 1;
+         if (!(QO <= 0)) {
+           var LO, gO = SO.mallocDouble(2 * QO * uO),
+             zO = SO.mallocInt32(uO);
+           if ((uO = kO(OO, QO, gO, zO)) > 0) {
+             if (1 === QO && TO) HO.init(uO), LO = HO.sweepComplete(QO, MO, 0, uO, gO, zO, 0, uO, gO, zO);
+             else {
+               var EO = SO.mallocDouble(2 * QO * aO),
+                 PO = SO.mallocInt32(aO);
+               (aO = kO(DO, QO, EO, PO)) > 0 && (HO.init(uO + aO), LO = 1 === QO ? HO.sweepBipartite(QO, MO, 0, uO, gO, zO, 0, aO, EO, PO) : IO(QO, MO, TO, uO, gO, zO, aO, EO, PO), SO.free(EO), SO.free(PO))
+             }
+             SO.free(gO), SO.free(zO)
```

#### 18. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L393-L405` → after: `L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L243) · [Before (L393-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L393-L405)

```diff
-         }(Uw),
-         ew = jw * Pw;
-       if (Array.isArray(ww)) {
-         if (0 !== (3 & Dw) || 0 !== (3 & uw)) throw new Error("byteOffset and byteStride must be a multiple of 4 for number[] data.");
-         const Fw = Dw / 4,
-           pw = uw / 4;
-         if (Fw + (jw - 1) * pw + Pw > ww.length) throw new Error("Last accessed index is out of bounds.");
-         if (pw < Pw) throw new Error("Data stride cannot be smaller than the component size.");
-         if (pw !== Pw) {
-           const Fw = new tw(ew);
-           return ow(ww, Dw, uw, Pw, Uw, ew, !1, ((ww, Uw) => {
-             for (let Dw = 0; Dw < Pw; Dw++) Fw[Uw + Dw] = ww[Dw]
-           })), Fw
+           return LO
```

#### 19. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L425-L443` → after: `L248-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L248-L249) · [Before (L425-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L425-L443)

```diff
-     function tw(ww, Pw, Uw, Dw, uw, jw, Lw, Kw) {
-       const tw = Pw * pw(Uw),
-         ew = Lw * Pw;
-       if (Kw.length !== ew) throw new Error("Output length is not valid");
-       if (5126 === Uw && uw === tw)
-         if (ww instanceof Array) {
-           const Pw = Dw / 4;
-           Kw.set(ww, Pw)
-         } else if (ArrayBuffer.isView(ww)) {
-         const Pw = ww.byteOffset + Dw;
-         if (0 !== (3 & Pw)) return Fw.b.Warn("Float array must be aligned to 4-bytes border"), void Kw.set(new Float32Array(ww.buffer.slice(Pw, Pw + ew * Float32Array.BYTES_PER_ELEMENT)));
-         const Uw = new Float32Array(ww.buffer, Pw, ew);
-         Kw.set(Uw)
-       } else {
-         const Pw = new Float32Array(ww, Dw, ew);
-         Kw.set(Pw)
- ... (3 more removed lines; see GitHub link above)
+     function QO(OO, DO) {
+       TO.push([OO, DO])
```

#### 20. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L447-L450` → after: `L266-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L266-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L266-L287) · [Before (L447-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L447-L450)

```diff
-       const Pw = ww.buffer;
-       if (Pw instanceof ArrayBuffer) return ww;
-       const Uw = new ArrayBuffer(ww.byteLength);
-       return new Uint8Array(Uw).set(new Uint8Array(Pw, ww.byteOffset, ww.byteLength)), Uw
+       var DO = "bruteForce" + (OO ? "Full" : "Partial"),
+         TO = [],
+         IO = gO.slice();
+       OO || IO.splice(3, 0, SO);
+       var uO = ["function " + DO + "(" + IO.join() + "){"];
+ 
+       function kO(DO, SO) {
+         var IO = function(OO, DO, TO) {
+           var SO = "bruteForce" + (OO ? "Red" : "Blue") + (DO ? "Flip" : "") + (TO ? "Full" : ""),
+             IO = ["function ", SO, "(", gO.join(), "){", "var ", HO, "=2*", MO, ";"],
+             uO = "for(var i=rs,rp=es*rs;i<re;++i,rp+=es){var x0=rb[ax+rp],x1=rb[ax+rp+d],xi=ri[i];",
+             kO = "for(var j=bs,bp=es*bs;j<be;++j,bp+=es){var y0=bb[ax+bp]," + (TO ? "y1=bb[ax+bp+d]," : "") + "yi=bi[j];";
+           return OO ? IO.push(uO, "Q", ":", kO) : IO.push(kO, "Q", ":", uO), TO ? IO.push("if(y1<x0||x1<y0)continue;") : DO ? IO.push("if(y0<=x0||x1<y0)continue;") : IO.push("if(y0<x0||x1<y0)continue;"), IO.push("for(var k=ax+1;k<d;++k){var r0=rb[k+rp],r1=rb[k+d+rp],b0=bb[k+bp],b … [truncated]
+             name: SO,
+             code: IO.join("")
+           }
+ ... (6 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L453-L459` → after: `L291-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L291-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L291-L364) · [Before (L453-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L453-L459)

```diff
-   43022: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       c: () => Fw
-     });
-     class Fw {
-       get underlyingResource() {
-         return null
+   45515: (OO, DO, MO) => {
+     OO.exports = function(OO, DO, MO, HO, QO, jO, eO, yO, iO) {
+       ! function(OO, DO) {
+         var MO = 8 * SO.log2(DO + 1) * (OO + 1) | 0,
+           HO = SO.nextPow2(CO * MO);
+         KO.length < HO && (TO.free(KO), KO = TO.mallocInt32(HO));
+         var IO = SO.nextPow2(ZO * MO);
+         UO.length < IO && (TO.free(UO), UO = TO.mallocDouble(IO))
+       }(OO, HO + eO);
+       var YO, WO = 0,
+         fO = 2 * OO;
+       sO(WO++, 0, 0, HO, 0, eO, MO ? 16 : 0, -1 / 0, 1 / 0), MO || sO(WO++, 0, 0, eO, 0, HO, 1, -1 / 0, 1 / 0);
+       for (; WO > 0;) {
+         var NO = (WO -= 1) * CO,
+           lO = KO[NO],
+           dO = KO[NO + 1],
+ ... (58 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L461-L462` → after: `L366-L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L366-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L366-L411) · [Before (L461-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L461-L462)

```diff
-       constructor() {
-         this.references = 0, this.capacity = 0, this.is32Bits = !1, this.uniqueId = Fw._Counter++
+     };
+     var TO = MO(45479),
+       SO = MO(45481),
+       HO = MO(45519),
+       IO = HO.partial,
+       uO = HO.full,
+       kO = MO(45505),
+       aO = MO(45526),
+       QO = MO(45531),
+       LO = 128,
+       gO = 1 << 22,
+       zO = 1 << 22,
+       EO = QO("!(lo>=p0)&&!(p1>=hi)", ["p0", "p1"]),
+       PO = QO("lo===p0", ["p0"]),
+       xO = QO("lo<p0", ["p0"]),
+       XO = QO("hi<=p0", ["p0"]),
+ ... (30 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L465-L513` → after: `L414-L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L414-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L414-L433) · [Before (L465-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L465-L513)

```diff
-     Fw._Counter = 0
-   },
-   43340: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       c: () => Ew
-     });
-     var Fw = Uw(43112),
-       Dw = Uw(43117),
-       uw = Uw(43224),
-       jw = Uw(42913),
-       pw = Uw(43082),
-       ow = Uw(43349),
-       Lw = Uw(42929),
-       Kw = Uw(42965),
-       tw = Uw(43357),
-       ew = Uw(43308),
- ... (33 more removed lines; see GitHub link above)
+ 
+     function RO(OO, DO, MO, TO, SO, HO, IO, uO, kO, aO) {
+       var QO = 2 * OO,
+         LO = uO * QO,
+         gO = kO[LO + DO];
+       OO: for (var zO = TO, EO = TO * QO; zO < SO; ++zO, EO += QO) {
+         var PO = IO[zO];
+         if (PO !== aO) {
+           var xO = HO[EO + DO],
+             XO = HO[EO + DO + OO];
+           if (!(gO < xO || XO < gO)) {
+             for (var pO = DO + 1; pO < OO; ++pO) {
+               xO = HO[EO + pO], XO = HO[EO + pO + OO];
+               var wO = kO[LO + pO],
+                 CO = kO[LO + pO + OO];
+               if (XO < wO || CO < xO) continue OO
+ ... (4 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L515-L516` → after: `L435-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L435-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L435-L476) · [Before (L515-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L515-L516)

```diff
-         set position(ww) {
-           this._position = ww
+       }
+     }
+   },
+   45526: (OO, DO, MO) => {
+     OO.exports = function(OO, DO, MO, IO, uO, kO) {
+       if (IO <= MO + 1) return MO;
+       var aO = MO,
+         QO = IO,
+         LO = IO + MO >>> 1,
+         gO = 2 * OO,
+         zO = LO,
+         EO = uO[gO * LO + DO];
+       for (; aO < QO;) {
+         if (QO - aO < SO) {
+           HO(OO, DO, aO, QO, uO, kO), EO = uO[gO * LO + DO];
+           break
+ ... (26 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L518-L519` → after: `L478-L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L478-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L478-L492) · [Before (L518-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L518-L519)

```diff
-         set upVector(ww) {
-           this._upVector = ww
+       }
+       return TO(OO, DO, MO, LO, uO, kO, uO[gO * LO + DO])
+     };
+     var TO = MO(45531)("lo<p0", ["p0"]),
+       SO = 8;
+ 
+     function HO(OO, DO, MO, TO, SO, HO) {
+       for (var IO = 2 * OO, uO = IO * (MO + 1) + DO, kO = MO + 1; kO < TO; ++kO, uO += IO)
+         for (var aO = SO[uO], QO = kO, LO = IO * (kO - 1); QO > MO && SO[LO + DO] > aO; --QO, LO -= IO) {
+           for (var gO = LO, zO = LO + IO, EO = 0; EO < IO; ++EO, ++gO, ++zO) {
+             var PO = SO[gO];
+             SO[gO] = SO[zO], SO[zO] = PO
+           }
+           var xO = HO[QO];
+           HO[QO] = HO[QO - 1], HO[QO - 1] = xO
```

#### 26. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L521-L522` → after: `L494-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L494-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L494-L519) · [Before (L521-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L521-L522)

```diff
-         get upVector() {
-           return this._upVector
+     }
+   },
+   45531: OO => {
+     OO.exports = function(OO, MO) {
+       var TO = "abcdef".split("").concat(MO),
+         SO = [];
+       OO.indexOf("lo") >= 0 && SO.push("lo=e[k+n]");
+       OO.indexOf("hi") >= 0 && SO.push("hi=e[k+o]");
+       return TO.push(DO.replace("_", SO.join()).replace("$", OO)), Function.apply(void 0, TO)
+     };
+     var DO = "for(var j=2*a,k=j*c,l=k,m=c,n=b,o=a+b,p=c;d>p;++p,k+=j){var _;if($)if(m===p)m+=1,l+=j;else{for(var s=0;j>s;++s){var t=e[k+s];e[k+s]=e[l],e[l++]=t}var u=f[p];f[p]=f[m],f[m++]=u}}return m"
+   },
+   45511: OO => {
+     OO.exports = function(OO, TO) {
+       TO <= 4 * DO ? MO(0, TO - 1, OO) : aO(0, TO - 1, OO)
+     };
+ ... (10 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L524-L530` → after: `L521-L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L521-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L521-L588) · [Before (L524-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L524-L530)

```diff
-         get screenArea() {
-           let Pw, Uw;
-           if (this.mode === ww.PERSPECTIVE_CAMERA) this.fovMode === ww.FOVMODE_VERTICAL_FIXED ? (Uw = 2 * this.minZ * Math.tan(this.fov / 2), Pw = this.jW().getAspectRatio(this) * Uw) : (Pw = 2 * this.minZ * Math.tan(this.fov / 2), Uw = Pw / this.jW().getAspectRatio(this));
-           else {
-             const ww = this.jW().getRenderWidth() / 2,
-               Fw = this.jW().getRenderHeight() / 2;
-             Pw = (this.orthoRight ?? ww) - (this.orthoLeft ?? -ww), Uw = (this.orthoTop ?? Fw) - (this.orthoBottom ?? -Fw)
+         MO[kO] = HO, MO[kO + 1] = IO
+       }
+     }
+ 
+     function TO(OO, DO, MO) {
+       DO *= 2;
+       var TO = MO[OO *= 2],
+         SO = MO[OO + 1];
+       MO[OO] = MO[DO], MO[OO + 1] = MO[DO + 1], MO[DO] = TO, MO[DO + 1] = SO
+     }
+ 
+     function SO(OO, DO, MO) {
+       DO *= 2, MO[OO *= 2] = MO[DO], MO[OO + 1] = MO[DO + 1]
+     }
+ 
+     function HO(OO, DO, MO, TO) {
+ ... (52 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L532-L536` → after: `L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L590) · [Before (L532-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L532-L536)

```diff
-           return Pw * Uw
-         }
-         set orthoLeft(ww) {
-           this._orthoLeft = ww;
-           for (const Pw of this._rigCameras) Pw.orthoLeft = ww
+           if (--sO < cO) break
```

#### 29. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L538-L539` → after: `L592-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L592-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L592-L612) · [Before (L538-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L538-L539)

```diff
-         get orthoLeft() {
-           return this._orthoLeft
+       IO(OO, UO - 1, RO, jO, LO), IO(QO, sO + 1, eO, yO, LO), UO - 2 - OO <= DO ? MO(OO, UO - 2, LO) : aO(OO, UO - 2, LO), QO - (sO + 2) <= DO ? MO(sO + 2, QO, LO) : aO(sO + 2, QO, LO), sO - UO <= DO ? MO(UO, sO, LO) : aO(UO, sO, LO)
+     }
+   },
+   45505: (OO, DO, MO) => {
+     OO.exports = {
+       init: function(OO) {
+         var DO = SO.nextPow2(OO);
+         kO.length < DO && (TO.free(kO), kO = TO.mallocInt32(DO));
+         aO.length < DO && (TO.free(aO), aO = TO.mallocInt32(DO));
+         QO.length < DO && (TO.free(QO), QO = TO.mallocInt32(DO));
+         LO.length < DO && (TO.free(LO), LO = TO.mallocInt32(DO));
+         gO.length < DO && (TO.free(gO), gO = TO.mallocInt32(DO));
+         zO.length < DO && (TO.free(zO), zO = TO.mallocInt32(DO));
+         var MO = 8 * DO;
+         EO.length < MO && (TO.free(EO), EO = TO.mallocDouble(MO))
+       },
+ ... (5 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L541-L543` → after: `L614-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L614-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L614-L617) · [Before (L541-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L541-L543)

```diff
-         set orthoRight(ww) {
-           this._orthoRight = ww;
-           for (const Pw of this._rigCameras) Pw.orthoRight = ww
+         for (UO = gO; UO < zO; ++UO) {
+           sO = pO[UO] + IO;
+           var RO = CO * UO;
+           EO[wO++] = XO[RO + ZO], EO[wO++] = -sO, EO[wO++] = XO[RO + KO], EO[wO++] = sO
```

#### 31. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L545-L673` → after: `L619-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L619-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L619-L639) · [Before (L545-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L545-L673)

```diff
-         get orthoRight() {
-           return this._orthoRight
-         }
-         set orthoBottom(ww) {
-           this._orthoBottom = ww;
-           for (const Pw of this._rigCameras) Pw.orthoBottom = ww
-         }
-         get orthoBottom() {
-           return this._orthoBottom
-         }
-         set orthoTop(ww) {
-           this._orthoTop = ww;
-           for (const Pw of this._rigCameras) Pw.orthoTop = ww
-         }
-         get orthoTop() {
-           return this._orthoTop
- ... (113 more removed lines; see GitHub link above)
+         var jO = wO >>> 1;
+         HO(EO, jO);
+         var eO = 0,
+           yO = 0;
+         for (UO = 0; UO < jO; ++UO) {
+           var iO = 0 | EO[2 * UO + 1];
+           if (iO >= IO) PO(QO, LO, yO--, iO = iO - IO | 0);
+           else if (iO >= 0) PO(kO, aO, eO--, iO);
+           else if (iO <= -IO) {
+             iO = -iO - IO | 0;
+             for (var YO = 0; YO < eO; ++YO) {
+               if (void 0 !== (WO = DO(kO[YO], iO))) return WO
+             }
+             xO(QO, LO, yO++, iO)
+           } else {
+             iO = -iO - 1 | 0;
+ ... (5 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L676-L693` → after: `L642-L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L642-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L642-L647) · [Before (L676-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L676-L693)

```diff
-         attachPostProcess(ww) {
-           let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-           return !ww.isReusable() && this._postProcesses.indexOf(ww) > -1 ? (Lw.b.Error("You're trying to reuse a post process not defined as reusable."), 0) : (null == Pw || Pw < 0 ? this._postProcesses.push(ww) : null === this._postProcesses[Pw] ? this._postProcesses[Pw] = ww : … [truncated]
-         }
-         detachPostProcess(ww) {
-           const Pw = this._postProcesses.indexOf(ww); - 1 !== Pw && (this._postProcesses[Pw] = null), this._scene.prePassRenderer && this._scene.prePassRenderer.GFw(), this._cascadePostProcessesToRigCams()
-         }
-         getWorldMatrix() {
-           return this._isSynchronizedViewMatrix() || this.getViewMatrix(), this._worldMatrix
-         }
-         _getViewMatrix() {
-           return pw.d.Identity()
-         }
-         getViewMatrix(ww) {
-           return !ww && this._isSynchronizedViewMatrix() || (this._hasMoved = !0, this.updateCache(), this._computedViewMatrix = this._getViewMatrix(), this._currentRenderId = this.K4().getRenderId(), this._childUpdateId++, this._refreshFrustumPlanes = !0, this._cameraRigParams & … [truncated]
-         }
- ... (2 more removed lines; see GitHub link above)
+       },
+       sweepComplete: function(OO, DO, MO, TO, SO, IO, uO, XO, pO, wO) {
+         for (var CO = 0, ZO = 2 * OO, KO = OO - 1, UO = ZO - 1, sO = MO; sO < TO; ++sO) {
+           var AO = IO[sO] + 1 << 1,
+             RO = ZO * sO;
+           EO[CO++] = SO[RO + KO], EO[CO++] = -AO, EO[CO++] = SO[RO + UO], EO[CO++] = AO
```

#### 33. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L695-L696` → after: `L649-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L649-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L649-L652) · [Before (L695-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L695-L696)

```diff
-         unfreezeProjectionMatrix() {
-           this._doNotComputeProjectionMatrix = !1
+         for (sO = uO; sO < XO; ++sO) {
+           AO = wO[sO] + 1 << 1;
+           var jO = ZO * sO;
+           EO[CO++] = pO[jO + KO], EO[CO++] = 1 | -AO, EO[CO++] = pO[jO + UO], EO[CO++] = 1 | AO
```

#### 34. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L698-L707` → after: `L654-L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L654-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L654-L675) · [Before (L698-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L698-L707)

```diff
-         getProjectionMatrix(Pw) {
-           if (this._doNotComputeProjectionMatrix || !Pw && this._isSynchronizedProjectionMatrix()) return this._projectionMatrix;
-           const Uw = this.ignoreCameraMaxZ ? 0 : this.maxZ;
-           this._cache.mode = this.mode, this._cache.minZ = this.minZ, this._cache.maxZ = Uw, this._refreshFrustumPlanes = !0;
-           const Fw = this.jW(),
-             Dw = this.K4(),
-             uw = Fw.RV;
-           if (this.mode === ww.PERSPECTIVE_CAMERA) {
-             let Pw;
-             this._cache.fov = this.fov, this._cache.fovMode = this.fovMode, this._cache.aspectRatio = Fw.getAspectRatio(this), this._cache.projectionPlaneTilt = this.projectionPlaneTilt, this.minZ <= 0 && (this.minZ = .1), Pw = Dw.useRightHandedSystem ? pw.d.PerspectiveFovRHToRef … [truncated]
+         var eO = CO >>> 1;
+         HO(EO, eO);
+         var yO = 0,
+           iO = 0,
+           YO = 0;
+         for (sO = 0; sO < eO; ++sO) {
+           var WO = 0 | EO[2 * sO + 1],
+             fO = 1 & WO;
+           if (sO < eO - 1 && WO >> 1 === EO[2 * sO + 3] >> 1 && (fO = 2, sO += 1), WO < 0) {
+             for (var NO = -(WO >> 1) - 1, lO = 0; lO < YO; ++lO) {
+               if (void 0 !== (dO = DO(gO[lO], NO))) return dO
+             }
+             if (0 !== fO)
+               for (lO = 0; lO < yO; ++lO) {
+                 if (void 0 !== (dO = DO(kO[lO], NO))) return dO
+               }
+ ... (6 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L709-L711` → after: `L677-L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L677-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L677-L678) · [Before (L709-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L709-L711)

```diff
-             const ww = Fw.getRenderWidth() / 2,
-               Pw = Fw.getRenderHeight() / 2;
-             Dw.useRightHandedSystem ? this.oblique ? pw.d.ObliqueOffCenterRHToRef(this.orthoLeft ?? -ww, this.orthoRight ?? ww, this.orthoBottom ?? -Pw, this.orthoTop ?? Pw, uw ? Uw : this.minZ, uw ? this.minZ : Uw, this.oblique.length, this.oblique.angle, this._computeObliqueDis … [truncated]
+             NO = (WO >> 1) - 1;
+             0 === fO ? PO(kO, aO, yO--, NO) : 1 === fO ? PO(QO, LO, iO--, NO) : 2 === fO && PO(gO, zO, YO--, NO)
```

#### 36. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L715-L722` → after: `L681-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L681-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L681-L693) · [Before (L715-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L715-L722)

```diff
-         getTransformationMatrix() {
-           return this._computedViewMatrix.multiplyToRef(this._projectionMatrix, this._transformMatrix), this._transformMatrix
-         }
-         _computeObliqueDistance(ww) {
-           return (this.radius || (this.target ? pw.o.Distance(this.position, this.target) : this.position.length())) + ww
-         }
-         _updateFrustumPlanes() {
-           this._refreshFrustumPlanes && (this.getTransformationMatrix(), this._frustumPlanes ? ew.e.GetPlanesToRef(this._transformMatrix, this._frustumPlanes) : this._frustumPlanes = ew.e.GetPlanes(this._transformMatrix), this._refreshFrustumPlanes = !1)
+       },
+       scanBipartite: function(OO, DO, MO, TO, SO, uO, QO, LO, gO, zO, XO, pO) {
+         var wO = 0,
+           CO = 2 * OO,
+           ZO = DO,
+           KO = DO + OO,
+           UO = 1,
+           sO = 1;
+         TO ? sO = IO : UO = IO;
+         for (var AO = SO; AO < uO; ++AO) {
+           var RO = AO + UO,
+             jO = CO * AO;
+           EO[wO++] = QO[jO + ZO], EO[wO++] = -RO, EO[wO++] = QO[jO + KO], EO[wO++] = RO
```

#### 37. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L724-L731` → after: `L695-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L695-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L695-L698) · [Before (L724-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L724-L731)

```diff
-         isInFrustum(ww) {
-           let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-           if (this._updateFrustumPlanes(), Pw && this.rigCameras.length > 0) {
-             let Pw = !1;
-             for (const Uw of this.rigCameras) Uw._updateFrustumPlanes(), Pw = Pw || ww.isInFrustum(Uw._frustumPlanes);
-             return Pw
-           }
-           return ww.isInFrustum(this._frustumPlanes)
+         for (AO = gO; AO < zO; ++AO) {
+           RO = AO + sO;
+           var eO = CO * AO;
+           EO[wO++] = XO[eO + ZO], EO[wO++] = -RO
```

#### 38. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L733-L734` → after: `L700-L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L700-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L700-L724) · [Before (L733-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L733-L734)

```diff
-         isCompletelyInFrustum(ww) {
-           return this._updateFrustumPlanes(), ww.isCompletelyInFrustum(this._frustumPlanes)
+         var yO = wO >>> 1;
+         HO(EO, yO);
+         var iO = 0;
+         for (AO = 0; AO < yO; ++AO) {
+           var YO = 0 | EO[2 * AO + 1];
+           if (YO < 0) {
+             var WO = !1;
+             if ((RO = -YO) >= IO ? (WO = !TO, RO -= IO) : (WO = !!TO, RO -= 1), WO) xO(kO, aO, iO++, RO);
+             else {
+               var fO = pO[RO],
+                 NO = CO * RO,
+                 lO = XO[NO + DO + 1],
+                 dO = XO[NO + DO + 1 + OO];
+               OO: for (var qO = 0; qO < iO; ++qO) {
+                 var hO = kO[qO],
+                   rO = CO * hO;
+ ... (9 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L736-L737` → after: `L726-L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L726-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L726-L731) · [Before (L736-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L736-L737)

```diff
-         getForwardRay() {
-           throw (0, Kw.k)("Ray")
+       },
+       scanComplete: function(OO, DO, MO, TO, SO, uO, aO, QO, LO, gO, zO) {
+         for (var PO = 0, xO = 2 * OO, XO = DO, pO = DO + OO, wO = TO; wO < SO; ++wO) {
+           var CO = wO + IO,
+             ZO = xO * wO;
+           EO[PO++] = uO[ZO + XO], EO[PO++] = -CO, EO[PO++] = uO[ZO + pO], EO[PO++] = CO
```

#### 40. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L739-L740` → after: `L733-L736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L733-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L733-L736) · [Before (L739-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L739-L740)

```diff
-         getForwardRayToRef(ww) {
-           throw (0, Kw.k)("Ray")
+         for (wO = QO; wO < LO; ++wO) {
+           CO = wO + 1;
+           var KO = xO * wO;
+           EO[PO++] = gO[KO + XO], EO[PO++] = -CO
```

#### 41. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L742-L758` → after: `L738-L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L738-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L738-L761) · [Before (L742-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L742-L758)

```diff
-         dispose(Pw) {
-           let Uw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-           for (this.onViewMatrixChangedObservable.clear(), this.onProjectionMatrixChangedObservable.clear(), this.onAfterCheckInputsObservable.clear(), this.onRestoreStateObservable.clear(), this.inputs && this.inputs.clear(), this.K4().stopAnimation(this), this.K4().removeCamera … [truncated]
-             const ww = this._rigCameras.pop();
-             ww && ww.dispose()
-           }
-           if (this._parentContainer) {
-             const ww = this._parentContainer.cameras.indexOf(this);
-             ww > -1 && this._parentContainer.cameras.splice(ww, 1), this._parentContainer = null
-           }
-           if (this._rigPostProcess) this._rigPostProcess.dispose(this), this._rigPostProcess = null, this._postProcesses.length = 0;
-           else if (this.cameraRigMode !== ww.RIG_MODE_NONE) this._rigPostProcess = null, this._postProcesses.length = 0;
-           else {
-             let ww = this._postProcesses.length;
-             for (; --ww >= 0;) {
-               const Pw = this._postProcesses[ww];
- ... (1 more removed lines; see GitHub link above)
+         var UO = PO >>> 1;
+         HO(EO, UO);
+         var sO = 0;
+         for (wO = 0; wO < UO; ++wO) {
+           var AO = 0 | EO[2 * wO + 1];
+           if (AO < 0) {
+             if ((CO = -AO) >= IO) kO[sO++] = CO - IO;
+             else {
+               var RO = zO[CO -= 1],
+                 jO = xO * CO,
+                 eO = gO[jO + DO + 1],
+                 yO = gO[jO + DO + 1 + OO];
+               OO: for (var iO = 0; iO < sO; ++iO) {
+                 var YO = kO[iO],
+                   WO = aO[YO];
+                 if (WO === RO) break;
+ ... (8 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L768-L793` → after: `L771-L863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L771-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L771-L863) · [Before (L768-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L768-L793)

```diff
-         get isRightCamera() {
-           return this._isRightCamera
-         }
-         get leftCamera() {
-           return this._rigCameras.length < 1 ? null : this._rigCameras[0]
-         }
-         get rightCamera() {
-           return this._rigCameras.length < 2 ? null : this._rigCameras[1]
-         }
-         getLeftTarget() {
-           return this._rigCameras.length < 1 ? null : this._rigCameras[0].getTarget()
-         }
-         getRightTarget() {
-           return this._rigCameras.length < 2 ? null : this._rigCameras[1].getTarget()
-         }
-         setCameraRigMode(Pw, Uw) {
- ... (10 more removed lines; see GitHub link above)
+       }
+     };
+     var TO = MO(45479),
+       SO = MO(45481),
+       HO = MO(45511),
+       IO = 1 << 28,
+       uO = 1024,
+       kO = TO.mallocInt32(uO),
+       aO = TO.mallocInt32(uO),
+       QO = TO.mallocInt32(uO),
+       LO = TO.mallocInt32(uO),
+       gO = TO.mallocInt32(uO),
+       zO = TO.mallocInt32(uO),
+       EO = TO.mallocDouble(8192);
+ 
+     function PO(OO, DO, MO, TO) {
+ ... (77 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L798-L842` → after: `L964-L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L964-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L964-L971) · [Before (L798-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L798-L842)

```diff
-         _setRigMode(ww) {}
-         _getVRProjectionMatrix() {
-           return pw.d.PerspectiveFovLHToRef(this._cameraRigParams.vrMetrics.aspectRatioFov, this._cameraRigParams.vrMetrics.aspectRatio, this.minZ, this.ignoreCameraMaxZ ? 0 : this.maxZ, this._cameraRigParams.vrWorkMatrix, !0, this.jW().isNDCHalfZRange), this._cameraRigParams.vrW … [truncated]
-         }
-         setCameraRigParameter(ww, Pw) {
-           this._cameraRigParams || (this._cameraRigParams = {}), this._cameraRigParams[ww] = Pw, "interaxialDistance" === ww && (this._cameraRigParams.stereoHalfAngle = Pw / .0637 * (Math.PI / 180))
-         }
-         createRigCamera(ww, Pw) {
-           return null
-         }
-         _updateRigCameras() {
-           for (let ww = 0; ww < this._rigCameras.length; ww++) this._rigCameras[ww].minZ = this.minZ, this._rigCameras[ww].maxZ = this.ignoreCameraMaxZ ? 0 : this.maxZ, this._rigCameras[ww].fov = this.fov, this._rigCameras[ww].upVector.cV(this.upVector);
-           this.cameraRigMode === ww.RIG_MODE_STEREOSCOPIC_ANAGLYPH && (this._rigCameras[0].viewport = this._rigCameras[1].viewport = this.viewport)
-         }
-         _setupInputs() {}
-         serialize() {
- ... (29 more removed lines; see GitHub link above)
+         return OO
+       }, this.render = function(MO) {
+         LO();
+         for (var TO = 0; TO < IO.length; TO++) {
+           var HO = IO[TO],
+             uO = DO[HO],
+             kO = SO[HO];
+           uO.KU(MO, kO.list), LO()
```

#### 44. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L844-L846` → after: `L973-L1024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L973-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L973-L1024) · [Before (L844-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L844-L846)

```diff
-         _calculateHandednessMultiplier() {
-           let ww = this.K4().useRightHandedSystem ? -1 : 1;
-           return this.parent && this.parent._getWorldMatrixDeterminant() < 0 && (ww *= -1), ww
+         return OO
+       }, this.removeMultiComponent = function(MO, TO, HO) {
+         var IO = DO[TO],
+           kO = SO[TO];
+         if (!kO) throw new Error(`Unknown component: ${TO}.`);
+         if (!IO.multi) throw new Error("removeMultiComponent called on non-multi component");
+         return function(OO, DO, MO, TO) {
+           var SO = MO.hash[OO];
+           if (SO) {
+             var HO = SO[TO];
+             HO && (SO[TO] = null, DO.pY && DO.pY(OO, HO), uO.multiComps.push({
+               entID: OO,
+               data: MO
+             }), aO())
+           }
+         }(MO, IO, kO, HO), OO
+ ... (36 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L848-L1075` → after: `L1026-L1028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1026-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L1026-L1028) · [Before (L848-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L848-L1075)

```diff
-       }, (() => {
-         const uw = "function" === typeof Symbol && Symbol.metadata ? Object.create(zw[Symbol.metadata] ?? null) : void 0;
-         Pw = [(0, Dw.A)("position")], Uw = [(0, Dw.A)("upVector")], Ew = [(0, Dw.D)()], Zw = [(0, Dw.D)()], gw = [(0, Dw.D)()], Ww = [(0, Dw.D)()], nw = [(0, Dw.D)()], sw = [(0, Dw.D)()], aw = [(0, Dw.D)()], Aw = [(0, Dw.D)()], lw = [(0, Dw.D)()], dw = [(0, Dw.D)()], Hw = [(0, Dw … [truncated]
-           kind: "getter",
-           name: "orthoLeft",
-           static: !1,
-           private: !1,
-           access: {
-             has: ww => "orthoLeft" in ww,
-             get: ww => ww.orthoLeft
-           },
-           metadata: uw
-         }, null, Yw), (0, Fw.g)(ww, null, Zw, {
-           kind: "getter",
-           name: "orthoRight",
-           static: !1,
- ... (212 more removed lines; see GitHub link above)
+         this._pendingRemovals.length = 0
+       }
+     }
```

#### 46. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1077-L1084` → after: `L1030-L1077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1030-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L1030-L1077) · [Before (L1077-L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1077-L1084)

```diff
-   43379: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       c: () => jw,
-       g: () => pw
-     });
-     var Fw = Uw(42929),
-       Dw = Uw(43140),
-       uw = Uw(43340),
+   45389: OO => {
+     OO.exports = function(OO) {
+       for (var DO = new Array(OO), MO = 0; MO < OO; ++MO) DO[MO] = MO;
+       return DO
+     }
+   },
+   45397: OO => {
+     function DO(OO) {
+       return !!OO.constructor && "function" === typeof OO.constructor.isBuffer && OO.constructor.isBuffer(OO)
+     }
+     OO.exports = function(OO) {
+       return null != OO && (DO(OO) || function(OO) {
+         return "function" === typeof OO.readFloatLE && "function" === typeof OO.slice && DO(OO.slice(0, 0))
+       }(OO) || !!OO._isBuffer)
+     }
+   },
+ ... (32 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1086-L1088` → after: `L1079-L1120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1079-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L1079-L1120) · [Before (L1086-L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1086-L1088)

```diff
-     class pw {
-       constructor(ww) {
-         this.attachedToElement = !1, this.attached = {}, this.camera = ww, this.checkInputs = () => {}
+     fO[HO] = fO["[object Array]"] = fO[wO] = fO[CO] = fO[IO] = fO[uO] = fO[ZO] = fO[KO] = fO[UO] = fO[sO] = fO[AO] = fO[QO] = fO[LO] = fO[gO] = fO[EO] = fO[PO] = fO[xO] = fO[XO] = fO[RO] = fO[jO] = fO[eO] = fO[yO] = !0, fO["[object Error]"] = fO[kO] = fO[pO] = !1;
+     var NO = "object" == typeof MO.g && MO.g && MO.g.Object === Object && MO.g,
+       lO = "object" == typeof self && self && self.Object === Object && self,
+       dO = NO || lO || Function("return this")(),
+       qO = DO && !DO.nodeType && DO,
+       hO = qO && OO && !OO.nodeType && OO,
+       rO = hO && hO.exports === qO;
+ 
+     function cO(OO, DO) {
+       return OO.set(DO[0], DO[1]), OO
+     }
+ 
+     function JO(OO, DO) {
+       return OO.add(DO), OO
+     }
+ 
+ ... (26 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1090-L1092` → after: `L1122-L1172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1122-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L1122-L1172) · [Before (L1090-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1090-L1092)

```diff
-       add(ww) {
-         const Pw = ww.getSimpleName();
-         this.attached[Pw] ? Fw.b.Warn("camera input of type " + Pw + " already exists on camera") : (this.attached[Pw] = ww, ww.camera = this.camera, ww.checkInputs && (this.checkInputs = this._addCheckInputs(ww.checkInputs.bind(ww))), this.attachedToElement && ww.attachControl(t … [truncated]
+     }
+ 
+     function oO(OO) {
+       var DO = -1,
+         MO = Array(OO.size);
+       return OO.forEach((function(OO) {
+         MO[++DO] = OO
+       })), MO
+     }
+     var vO = Array.prototype,
+       VO = Function.prototype,
+       bO = Object.prototype,
+       GO = dO["__core-js_shared__"],
+       nO = function() {
+         var OO = /[^.]+$/.exec(GO && GO.keys && GO.keys.IE_PROTO || "");
+         return OO ? "Symbol(src)_1." + OO : ""
+ ... (35 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1094-L1098` → after: `L1174-L1181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1174-L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L1174-L1181) · [Before (L1094-L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1094-L1098)

```diff
-       remove(ww) {
-         for (const Pw in this.attached) {
-           const Uw = this.attached[Pw];
-           if (Uw === ww) return Uw.detachControl(), Uw.camera = null, delete this.attached[Pw], void this.rebuildInputCheck()
-         }
+     }
+ 
+     function eD(OO) {
+       var DO = -1,
+         MO = OO ? OO.length : 0;
+       for (this.clear(); ++DO < MO;) {
+         var TO = OO[DO];
+         this.set(TO[0], TO[1])
```

#### 50. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1100-L1104` → after: `L1183-L1190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1183-L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L1183-L1190) · [Before (L1100-L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1100-L1104)

```diff
-       removeByType(ww) {
-         for (const Pw in this.attached) {
-           const Uw = this.attached[Pw];
-           Uw.getClassName() === ww && (Uw.detachControl(), Uw.camera = null, delete this.attached[Pw], this.rebuildInputCheck())
-         }
+     }
+ 
+     function yD(OO) {
+       var DO = -1,
+         MO = OO ? OO.length : 0;
+       for (this.clear(); ++DO < MO;) {
+         var TO = OO[DO];
+         this.set(TO[0], TO[1])
```

#### 51. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1106-L1110` → after: `L1192-L1349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1192-L1349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L1192-L1349) · [Before (L1106-L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1106-L1110)

```diff
-       _addCheckInputs(ww) {
-         const Pw = this.checkInputs;
-         return () => {
-           Pw(), ww()
-         }
+     }
+ 
+     function iD(OO) {
+       this.__data__ = new eD(OO)
+     }
+ 
+     function YD(OO, DO) {
+       var MO = oD(OO) || function(OO) {
+           return function(OO) {
+             return function(OO) {
+               return !!OO && "object" == typeof OO
+             }(OO) && vD(OO)
+           }(OO) && DD.call(OO, "callee") && (!aD.call(OO, "callee") || MD.call(OO) == HO)
+         }(OO) ? function(OO, DO) {
+           for (var MO = -1, TO = Array(OO); ++MO < OO;) TO[MO] = DO(MO);
+           return TO
+ ... (142 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1112-L1113` → after: `L1351-L1454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1351-L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L1351-L1454) · [Before (L1112-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1112-L1113)

```diff
-       attachInput(ww) {
-         this.attachedToElement && ww.attachControl(this.noPreventDefault)
+       return MO
+     }
+ 
+     function hD(OO, DO) {
+       var MO = OO.__data__;
+       return function(OO) {
+         var DO = typeof OO;
+         return "string" == DO || "number" == DO || "symbol" == DO || "boolean" == DO ? "__proto__" !== OO : null === OO
+       }(DO) ? MO["string" == typeof DO ? "string" : "hash"] : MO.map
+     }
+ 
+     function rD(OO, DO) {
+       var MO = function(OO, DO) {
+         return null == OO ? void 0 : OO[DO]
+       }(OO, DO);
+       return lD(MO) ? MO : void 0
+ ... (88 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1115-L1120` → after: `L1456-L1475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1456-L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L1456-L1475) · [Before (L1115-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1115-L1120)

```diff
-       attachElement() {
-         let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         if (!this.attachedToElement) {
-           ww = !uw.c.ForceAttachControlToAlwaysPreventDefault && ww, this.attachedToElement = !0, this.noPreventDefault = ww;
-           for (const Pw in this.attached) this.attached[Pw].attachControl(ww)
-         }
+       return ""
+     }
+ 
+     function tD(OO, DO) {
+       return OO === DO || OO !== OO && DO !== DO
+     }(ED && JD(new ED(new ArrayBuffer(1))) != CO || PD && JD(new PD) != QO || xD && JD(xD.resolve()) != zO || XD && JD(new XD) != PO || pD && JD(new pD) != pO) && (JD = function(OO) {
+       var DO = MD.call(OO),
+         MO = DO == gO ? OO.constructor : void 0,
+         TO = MO ? FD(MO) : void 0;
+       if (TO) switch (TO) {
+         case CD:
+           return CO;
+         case ZD:
+           return QO;
+         case KD:
+           return zO;
+ ... (4 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1122-L1125` → after: `L1477-L1622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1477-L1622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L1477-L1622) · [Before (L1122-L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1122-L1125)

```diff
-       detachElement() {
-         let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         for (const Pw in this.attached) this.attached[Pw].detachControl(), ww && (this.attached[Pw].camera = null);
-         this.attachedToElement = !1
+       return DO
+     });
+     var oD = Array.isArray;
+ 
+     function vD(OO) {
+       return null != OO && function(OO) {
+         return "number" == typeof OO && OO > -1 && OO % 1 == 0 && OO <= SO
+       }(OO.length) && !bD(OO)
+     }
+     var VD = gD || function() {
+       return !1
+     };
+ 
+     function bD(OO) {
+       var DO = GD(OO) ? MD.call(OO) : "";
+       return DO == kO || DO == aO
+ ... (130 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1127-L1131` → after: `L1624-L1666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1624-L1666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L1624-L1666) · [Before (L1127-L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1127-L1131)

```diff
-       rebuildInputCheck() {
-         this.checkInputs = () => {};
-         for (const ww in this.attached) {
-           const Pw = this.attached[ww];
-           Pw.checkInputs && (this.checkInputs = this._addCheckInputs(Pw.checkInputs.bind(Pw)))
+       if (void 0 === TO) {
+         TO = 0;
+         for (uO = 0; uO < IO; ++uO) MO[uO] < 0 && (TO -= (DO[uO] - 1) * MO[uO])
+       }
+       for (var LO = function(OO) {
+           if (SO(OO)) return "buffer";
+           if (HO) switch (Object.prototype.toString.call(OO)) {
+             case "[object Float64Array]":
+               return "float64";
+             case "[object Float32Array]":
+               return "float32";
+             case "[object Int8Array]":
+               return "int8";
+             case "[object Int16Array]":
+               return "int16";
+             case "[object Int32Array]":
+ ... (27 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1134-L1135` → after: `L1671-L1678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1671-L1678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L1671-L1678) · [Before (L1134-L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1134-L1135)

```diff
-       clear() {
-         this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
+       return SO > HO ? 1 / 0 : SO
+     }
+     OO.exports = function(OO, MO, TO, SO) {
+       var HO = DO(MO, TO, SO);
+       if (HO === 1 / 0) OO = null;
+       else {
+         OO = OO || [];
+         for (var IO = 0; IO < MO.length; IO++) OO[IO] = MO[IO] + TO[IO] * HO
```

#### 57. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1137-L1144` → after: `L1680-L1689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1680-L1689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L1680-L1689) · [Before (L1137-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1137-L1144)

```diff
-       serialize(ww) {
-         const Pw = {};
-         for (const Uw in this.attached) {
-           const ww = this.attached[Uw],
-             Fw = Dw.c.Serialize(ww);
-           Pw[ww.getClassName()] = Fw
-         }
-         ww.inputsmgr = Pw
+       return OO
+     }, OO.exports.distance = DO
+   },
+   42989: (OO, DO, MO) => {
+     var TO = MO(42991);
+ 
+     function SO(OO) {
+       for (var DO, MO, SO = 0, HO = OO.length, IO = 0; IO < OO.length;) {
+         for (DO = OO[IO], MO = 0; IO < HO && OO[IO] === DO;) ++IO, ++MO;
+         SO += TO.log2(MO) / 7 | 0, SO += TO.log2(DO >>> 0) / 7 | 0, SO += 2
```

#### 58. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1146-L1165` → after: `L1691-L1711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1691-L1711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L1691-L1711) · [Before (L1146-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1146-L1165)

```diff
-       parse(ww) {
-         const Pw = ww.inputsmgr;
-         if (Pw) {
-           this.clear();
-           for (const ww in Pw) {
-             const Uw = jw[ww];
-             if (Uw) {
-               const Fw = Pw[ww],
-                 uw = Dw.c.Parse((() => new Uw), Fw, null);
-               this.add(uw)
-             }
-           }
-         } else
-           for (const Uw in this.attached) {
-             const Pw = jw[this.attached[Uw].getClassName()];
-             if (Pw) {
- ... (4 more removed lines; see GitHub link above)
+       return SO
+     }
+     DO.size = SO, DO.encode = function(OO, DO) {
+       DO || (DO = new Uint8Array(SO(OO)));
+       for (var MO, TO, HO = 0, IO = DO.length, uO = 0; uO < OO.length;) {
+         for (MO = OO[uO], TO = 0; uO < OO.length && OO[uO] === MO;) ++uO, ++TO;
+         for (; HO < IO && TO >= 128;) DO[HO++] = 128 + (127 & TO), TO >>>= 7;
+         if (HO >= IO) throw new Error("RLE buffer overflow");
+         for (DO[HO++] = TO, MO >>>= 0; HO < IO && MO >= 128;) DO[HO++] = 128 + (127 & MO), MO >>>= 7;
+         if (HO >= IO) throw new Error("RLE buffer overflow");
+         DO[HO++] = MO
+       }
+       return DO
+     }, DO.decode = function(OO, DO) {
+       for (var MO, TO, SO, HO, IO = DO.length, uO = OO.length, kO = 0, aO = 0; aO < uO;) {
+         for (MO = 0, TO = 0; aO < uO && OO[aO] >= 128;) MO += (127 & OO[aO++]) << TO, TO += 7;
+ ... (5 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1169` → after: `L1770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L1770) · [Before (L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1169)

```diff
-   43371: (ww, Pw, Uw) => {
+   44731: (OO, DO, MO) => {
```

#### 60. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1171` → after: `L1772-L1778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1772-L1778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L1772-L1778) · [Before (L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1171)

```diff
-       c: () => Dw
+       b: () => PO,
+       f: () => gO,
+       h: () => zO,
+       j: () => kO,
+       n: () => LO,
+       o: () => QO,
+       s: () => aO
```

#### 61. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1173` → after: `L1780-L1782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1780-L1782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L1780-L1782) · [Before (L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1173)

```diff
-     var Fw = Uw(43082);
+     var TO = MO(43183),
+       SO = MO(43256),
+       HO = MO(43201);
```

#### 62. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1176` → after: `L1785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L1785) · [Before (L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1176)

```diff
-         this._cameraPosition = Pw, this._behavior = Uw, this.activeInput = !1, this.speed = 1, this.RFw = 1, this.panSpeed = 1, this.rotationXSpeed = 1, this.rotationYSpeed = 1, this._zoomSpeedMultiplier = 1, this._panSpeedMultiplier = 1, this.zoomInertia = .9, this.panInertia =  … [truncated]
+         this.name = OO, this.from = DO, this.to = MO
```

#### 63. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1178-L1183` → after: `L1787-L1788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1787-L1788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L1787-L1788) · [Before (L1178-L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1178-L1183)

```diff
-       computeCurrentFrameDeltas() {
-         const ww = this._scene.jW().getDeltaTime(),
-           Pw = this._getEffectiveDeltaMs(ww);
-         if (0 === this._zoomVelocity && 0 === this.zoomAccumulatedPixels && 0 === this._panVelocity.x && 0 === this._panVelocity.y && 0 === this._panVelocity.z && 0 === this.panAccumulatedPixels.x && 0 === this.panAccumulatedPixels.y && 0 === this.panAccumulatedPixels.z && 0 ===  … [truncated]
-         this.panDeltaCurrentFrame.BX(0), this.rotationDeltaCurrentFrame.BX(0), this.zoomDeltaCurrentFrame = 0;
-         (this.panAccumulatedPixels.lengthSquared() > 0 || this.rotationAccumulatedPixels.lengthSquared() > 0 || 0 !== this.zoomAccumulatedPixels) && this._behavior?.isInterpolating && this._behavior.stopAllAnimations(), this._panVelocity.dUw(this._calculateCurrentVelocity(this._p … [truncated]
+       clone() {
+         return new IO(this.name, this.from, this.to)
```

#### 64. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1185-L1186` → after: `L1790-L1815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1790-L1815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L1790-L1815) · [Before (L1185-L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1185-L1186)

```diff
-       resetRotationVelocity() {
-         this._rotationVelocity.BX(0), this.rotationAccumulatedPixels.BX(0)
+     }
+     var uO = MO(43240);
+     const kO = Object.freeze(new TO.g(0, 0, 0, 0)),
+       aO = Object.freeze(TO.p.Zero()),
+       QO = Object.freeze(TO.m.Zero()),
+       LO = Object.freeze(uO.b.Zero()),
+       gO = Object.freeze(SO.c.Black()),
+       zO = Object.freeze(new SO.e(0, 0, 0, 0)),
+       EO = {
+         key: 0,
+         repeatCount: 0,
+         kT: 2
+       };
+     class PO {
+       static _PrepareAnimation(OO, DO, MO, HO, IO, kO, aO, QO) {
+         let LO;
+ ... (10 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1188-L1189` → after: `L1817-L1818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1817-L1818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L1817-L1818) · [Before (L1188-L1189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1188-L1189)

```diff
-       resetPanVelocity() {
-         this._panVelocity.BX(0), this.panAccumulatedPixels.BX(0)
+       get runtimeAnimations() {
+         return this._runtimeAnimations
```

#### 66. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1191-L1192` → after: `L1820-L1823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1820-L1823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L1820-L1823) · [Before (L1191-L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1191-L1192)

```diff
-       resetZoomVelocity() {
-         this._zoomVelocity = 0, this.zoomAccumulatedPixels = 0
+       get hasRunningRuntimeAnimations() {
+         for (const OO of this._runtimeAnimations)
+           if (!OO.isStopped()) return !0;
+         return !1
```

#### 67. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1194-L1195` → after: `L1825-L1826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1825-L1826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L1825-L1826) · [Before (L1194-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1194-L1195)

```diff
-       get isInterpolating() {
-         return !!this._behavior?.isInterpolating
+       constructor(OO, DO, MO, TO, SO, HO) {
+         this.name = OO, this.targetProperty = DO, this.framePerSecond = MO, this.dataType = TO, this.kT = SO, this.enableBlending = HO, this._easingFunction = null, this._runtimeAnimations = new Array, this._events = new Array, this.blendingSpeed = .01, this._ranges = {}, this._c … [truncated]
```

#### 68. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1197-L1201` → after: `L1828-L1836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1828-L1836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L1828-L1836) · [Before (L1197-L1201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1197-L1201)

```diff
-       getFrameIndependentDecay(ww) {
-         const Pw = this._scene.jW().getDeltaTime(),
-           Uw = this._getEffectiveDeltaMs(Pw),
-           Fw = 1e3 / this.referenceFrameRate;
-         return Math.pow(ww, Uw / Fw)
+       toString(OO) {
+         let DO = "Name: " + this.name + ", property: " + this.targetProperty;
+         if (DO += ", datatype: " + ["Float", "rK", "Quaternion", "Matrix", "Color3", "Vector2"][this.dataType], DO += ", nKeys: " + (this._keys ? this._keys.length : "none"), DO += ", nRanges: " + (this._ranges ? Object.keys(this._ranges).length : "none"), OO) {
+           DO += ", Ranges: {";
+           let OO = !0;
+           for (const MO in this._ranges) OO || (DO += ", "), OO = !1, DO += MO;
+           DO += "}"
+         }
+         return DO
```

#### 69. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1203-L1206` → after: `L1838-L1839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1838-L1839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L1838-L1839) · [Before (L1203-L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1203-L1206)

```diff
-       getFrameIndependentInputScale(ww) {
-         const Pw = 1 - ww;
-         if (Pw <= 0) return 1;
-         return (1 - this.getFrameIndependentDecay(ww)) / Pw
+       addEvent(OO) {
+         this._events.push(OO), this._events.sort(((OO, DO) => OO.frame - DO.frame))
```

#### 70. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1208-L1209` → after: `L1841-L1842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1841-L1842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L1841-L1842) · [Before (L1208-L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1208-L1209)

```diff
-       _getEffectiveDeltaMs(ww) {
-         return ww > 0 ? ww : this._prevFrameTimeMs > 0 ? this._prevFrameTimeMs : 1e3 / this.referenceFrameRate
+       removeEvents(OO) {
+         for (let DO = 0; DO < this._events.length; DO++) this._events[DO].frame === OO && (this._events.splice(DO, 1), DO--)
```

#### 71. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1211-L1221` → after: `L1844-L1845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1844-L1845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L1844-L1845) · [Before (L1211-L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1211-L1221)

```diff
-       _calculateCurrentVelocity(ww, Pw, Uw) {
-         let Fw = ww;
-         const Dw = this._scene.jW().getDeltaTime(),
-           uw = this._getEffectiveDeltaMs(Dw);
-         if (0 === uw) return Fw;
-         const jw = this.getFrameIndependentDecay(Uw);
-         if (Fw *= jw, 0 !== Pw || this.activeInput) {
-           const ww = 1 - Uw;
-           Fw += Pw / uw * (ww > 0 ? (1 - jw) / ww : 1)
-         } else Math.abs(Fw) < 1e-6 && (Fw = 0);
-         return Fw
+       getEvents() {
+         return this._events
```

#### 72. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1223-L1231` → after: `L1847-L1848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1847-L1848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L1847-L1848) · [Before (L1223-L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1223-L1231)

```diff
-     }
-   },
-   43377: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       d: () => Fw
-     });
-     class Fw {
-       constructor(ww, Pw) {
-         this.inputMap = [], this.handlers = ww, this._createDefaultEntries = Pw, this.resetInputMap()
+       createRange(OO, DO, MO) {
+         this._ranges[OO] || (this._ranges[OO] = new IO(OO, DO, MO))
```

#### 73. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1233-L1236` → after: `L1850-L1860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1850-L1860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L1850-L1860) · [Before (L1233-L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1233-L1236)

```diff
-       resolveInteraction(ww, Pw) {
-         for (const Uw of this.inputMap)
-           if (Uw.source === ww && this._entryMatches(Uw, Pw)) return Uw;
-         return null
+       deleteRange(OO) {
+         let DO = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         const MO = this._ranges[OO];
+         if (MO) {
+           if (DO) {
+             const OO = MO.from,
+               DO = MO.to;
+             for (let MO = this._keys.length - 1; MO >= 0; MO--) this._keys[MO].frame >= OO && this._keys[MO].frame <= DO && this._keys.splice(MO, 1)
+           }
+           this._ranges[OO] = null
+         }
```

#### 74. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1238-L1239` → after: `L1862-L1863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1862-L1863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L1862-L1863) · [Before (L1238-L1239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1238-L1239)

```diff
-       resetInputMap() {
-         this.inputMap = this._createDefaultEntries?.() ?? []
+       getRange(OO) {
+         return this._ranges[OO]
```

#### 75. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1241-L1246` → after: `L1865-L1866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1865-L1866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L1865-L1866) · [Before (L1241-L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1241-L1246)

```diff
-       getEntry(ww, Pw, Uw) {
-         const Fw = this.inputMap;
-         for (let Dw = 0; Dw < Fw.length; Dw++) {
-           const uw = Fw[Dw];
-           if (uw.source === ww && uw.interaction === Pw && this._entryConditionsMatch(uw, Uw)) return uw
-         }
+       getKeys() {
+         return this._keys
```

#### 76. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1248-L1254` → after: `L1868-L1870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1868-L1870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L1868-L1870) · [Before (L1248-L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1248-L1254)

```diff
-       getEntries(ww, Pw, Uw) {
-         const Fw = [],
-           Dw = this.inputMap;
-         for (let uw = 0; uw < Dw.length; uw++) {
-           const jw = Dw[uw];
-           jw.source === ww && jw.interaction === Pw && this._entryConditionsMatch(jw, Uw) && Fw.push(jw)
-         }
+       getHighestFrame() {
+         let OO = 0;
+         for (let DO = 0, MO = this._keys.length; DO < MO; DO++) OO < this._keys[DO].frame && (OO = this._keys[DO].frame);
```

#### 77. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1257-L1264` → after: `L1873-L1874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1873-L1874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L1873-L1874) · [Before (L1257-L1264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1257-L1264)

```diff
-       addEntry(ww) {
-         const Pw = this._entrySpecificity(ww);
-         let Uw = this.inputMap.length;
-         for (let Fw = 0; Fw < this.inputMap.length; Fw++)
-           if (this._entrySpecificity(this.inputMap[Fw]) < Pw) {
-             Uw = Fw;
-             break
-           } this.inputMap.splice(Uw, 0, ww)
+       getEasingFunction() {
+         return this._easingFunction
```

#### 78. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1266-L1272` → after: `L1876-L1877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1876-L1877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L1876-L1877) · [Before (L1266-L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1266-L1272)

```diff
-       setInteraction(ww, Pw, Uw) {
-         const Fw = this.resolveInteraction(ww, Pw);
-         return Fw && this._entryCoversAllConditionsOf(Fw, Pw) ? (Fw.interaction = Uw, !0) : (this.addEntry({
-           source: ww,
-           ...Pw ?? {},
-           interaction: Uw
-         }), !0)
+       setEasingFunction(OO) {
+         this._easingFunction = OO
```

#### 79. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1274-L1286` → after: `L1879-L1880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1879-L1880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L1879-L1880) · [Before (L1274-L1286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1274-L1286)

```diff
-       _entryCoversAllConditionsOf(ww, Pw) {
-         if (!Pw) return !0;
-         const Uw = ww;
-         for (const Fw of Object.keys(Pw)) {
-           const ww = Pw[Fw];
-           if (void 0 !== ww)
-             if ("modifiers" === Fw) {
-               const Pw = Uw.modifiers ?? {};
-               for (const Uw of Object.keys(ww))
-                 if (void 0 !== ww[Uw] && void 0 === Pw[Uw]) return !1
-             } else if (void 0 === Uw[Fw]) return !1
-         }
-         return !0
+       floatInterpolateFunction(OO, DO, MO) {
+         return (0, HO.l)(OO, DO, MO)
```

#### 80. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1288-L1295` → after: `L1882-L1883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1882-L1883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L1882-L1883) · [Before (L1288-L1295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1288-L1295)

```diff
-       setInteractions(ww, Pw, Uw) {
-         let Fw = 0;
-         const Dw = this.inputMap;
-         for (let uw = 0; uw < Dw.length; uw++) {
-           const jw = Dw[uw];
-           jw.source === ww && this._entryMatches(jw, Pw) && (jw.interaction = Uw, Fw++)
-         }
-         return Fw
+       floatInterpolateFunctionWithTangents(OO, DO, MO, TO, SO) {
+         return (0, HO.f)(OO, DO, MO, TO, SO)
```

#### 81. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1297-L1307` → after: `L1885-L1886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1885-L1886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L1885-L1886) · [Before (L1297-L1307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1297-L1307)

```diff
-       _entryMatches(ww, Pw) {
-         switch (ww.source) {
-           case "pointer":
-             return (void 0 === ww.button || ww.button === Pw?.button) && this._matchModifiers(ww.modifiers, Pw?.modifiers);
-           case "wheel":
-             return this._matchModifiers(ww.modifiers, Pw?.modifiers);
-           case "touch":
-             return void 0 === ww.touchCount || ww.touchCount === Pw?.touchCount;
-           case "keyboard":
-             return (void 0 === ww.key || (Array.isArray(ww.key) ? -1 !== ww.key.indexOf(Pw?.key ?? -1) : ww.key === Pw?.key)) && this._matchModifiers(ww.modifiers, Pw?.modifiers)
-         }
+       quaternionInterpolateFunction(OO, DO, MO) {
+         return TO.g.Slerp(OO, DO, MO)
```

#### 82. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1309-L1324` → after: `L1888-L1889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1888-L1889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L1888-L1889) · [Before (L1309-L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1309-L1324)

```diff
-       _entryConditionsMatch(ww, Pw) {
-         if (!Pw) return !0;
-         switch (ww.source) {
-           case "pointer":
-             return (!("button" in Pw) || ww.button === Pw.button) && (!("modifiers" in Pw) || this._entryModifiersMatch(ww.modifiers, Pw.modifiers));
-           case "wheel":
-             return !("modifiers" in Pw) || this._entryModifiersMatch(ww.modifiers, Pw.modifiers);
-           case "touch":
-             return !("touchCount" in Pw) || ww.touchCount === Pw.touchCount;
-           case "keyboard":
-             if ("key" in Pw) {
-               if (void 0 === ww.key) return void 0 === Pw.key;
-               if (void 0 === Pw.key || (Array.isArray(ww.key) ? -1 === ww.key.indexOf(Pw.key) : ww.key !== Pw.key)) return !1
-             }
-             return !("modifiers" in Pw) || this._entryModifiersMatch(ww.modifiers, Pw.modifiers)
-         }
+       quaternionInterpolateFunctionWithTangents(OO, DO, MO, SO, HO) {
+         return TO.g.Hermite(OO, DO, MO, SO, HO).normalize()
```

#### 83. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1326-L1328` → after: `L1891-L1892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1891-L1892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L1891-L1892) · [Before (L1326-L1328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1326-L1328)

```diff
-       _entrySpecificity(ww) {
-         let Pw = 0;
-         return "button" in ww && void 0 !== ww.button && Pw++, "key" in ww && void 0 !== ww.key && Pw++, "touchCount" in ww && void 0 !== ww.touchCount && Pw++, "modifiers" in ww && ww.modifiers && Pw++, Pw
+       vector3InterpolateFunction(OO, DO, MO) {
+         return TO.p.Lerp(OO, DO, MO)
```

#### 84. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1330-L1331` → after: `L1894-L1895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1894-L1895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L1894-L1895) · [Before (L1330-L1331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1330-L1331)

```diff
-       _matchModifiers(ww, Pw) {
-         return !ww || (void 0 === ww.ctrl || ww.ctrl === (Pw?.ctrl ?? !1)) && ((void 0 === ww.shift || ww.shift === (Pw?.shift ?? !1)) && (void 0 === ww.alt || ww.alt === (Pw?.alt ?? !1)))
+       vector3InterpolateFunctionWithTangents(OO, DO, MO, SO, HO) {
+         return TO.p.Hermite(OO, DO, MO, SO, HO)
```

#### 85. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1333-L1335` → after: `L1897-L1898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1897-L1898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L1897-L1898) · [Before (L1333-L1335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1333-L1335)

```diff
-       _entryModifiersMatch(ww, Pw) {
-         if (!Pw) return !ww;
-         return void 0 !== Pw.ctrl || void 0 !== Pw.shift || void 0 !== Pw.alt ? (void 0 === Pw.ctrl || ww?.ctrl === Pw.ctrl) && ((void 0 === Pw.shift || ww?.shift === Pw.shift) && (void 0 === Pw.alt || ww?.alt === Pw.alt)) : !ww || void 0 === ww.ctrl && void 0 === ww.shift && voi … [truncated]
+       vector2InterpolateFunction(OO, DO, MO) {
+         return TO.m.Lerp(OO, DO, MO)
```

#### 86. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1337-L1360` → after: `L1900-L1901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1900-L1901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L1900-L1901) · [Before (L1337-L1360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1337-L1360)

```diff
-     }
-   },
-   43331: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       b: () => hw
-     });
-     var Fw = Uw(43112),
-       Dw = Uw(43117),
-       uw = Uw(43340),
-       jw = Uw(43082),
-       pw = Uw(43085),
-       ow = Uw(43364),
-       Lw = Uw(43371),
-       Kw = Uw(43377);
-     class tw extends Lw.c {
-       constructor(ww, Pw, Uw) {
- ... (8 more removed lines; see GitHub link above)
+       vector2InterpolateFunctionWithTangents(OO, DO, MO, SO, HO) {
+         return TO.m.Hermite(OO, DO, MO, SO, HO)
```

#### 87. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1362-L1378` → after: `L1903-L1904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1903-L1904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L1903-L1904) · [Before (L1362-L1378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1362-L1378)

```diff
-       _createDefaultInputMap() {
-         return [{
-           source: "pointer",
-           interaction: "rotate"
-         }, {
-           source: "keyboard",
-           interaction: "translate"
-         }, {
-           source: "keyboard",
-           interaction: "rotate"
-         }, {
-           source: "touch",
-           interaction: "rotate"
-         }, {
-           source: "touch",
-           interaction: "translate"
- ... (1 more removed lines; see GitHub link above)
+       sizeInterpolateFunction(OO, DO, MO) {
+         return uO.b.Lerp(OO, DO, MO)
```

#### 88. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1380-L1460` → after: `L1906-L1936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1906-L1936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L1906-L1936) · [Before (L1380-L1460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1380-L1460)

```diff
-     }
-     const ew = jw.d.Zero(),
-       Qw = jw.f.Identity();
-     let hw = (() => {
-       var ww;
-       let Pw, Uw, Lw, Kw, hw = uw.c,
-         Ew = [],
-         Zw = [],
-         gw = [],
-         Ww = [],
-         nw = [],
-         sw = [],
-         aw = [],
-         Aw = [];
-       return ww = class extends hw {
-         get inertia() {
- ... (65 more removed lines; see GitHub link above)
+       color3InterpolateFunction(OO, DO, MO) {
+         return SO.c.Lerp(OO, DO, MO)
+       }
+       color3InterpolateFunctionWithTangents(OO, DO, MO, TO, HO) {
+         return SO.c.Hermite(OO, DO, MO, TO, HO)
+       }
+       color4InterpolateFunction(OO, DO, MO) {
+         return SO.e.Lerp(OO, DO, MO)
+       }
+       color4InterpolateFunctionWithTangents(OO, DO, MO, TO, HO) {
+         return SO.e.Hermite(OO, DO, MO, TO, HO)
+       }
+       _getKeyValue(OO) {
+         return "function" === typeof OO ? OO() : OO
+       }
+       evaluate(OO) {
+ ... (15 more added lines; see GitHub link above)
```

#### 89. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1462-L1477` → after: `L1938-L1958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1938-L1958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L1938-L1958) · [Before (L1462-L1477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1462-L1477)

```diff
-         _checkInputs() {
-           const ww = this.movement,
-             Pw = 0 !== this.cameraDirection.x || 0 !== this.cameraDirection.y || 0 !== this.cameraDirection.z;
-           ww.panAccumulatedPixels.addInPlace(this.cameraDirection), ww.rotationAccumulatedPixels.x += this.cameraRotation.x, ww.rotationAccumulatedPixels.y += this.cameraRotation.y, ww.computeCurrentFrameDeltas(), this.cameraDirection.cV(ww.panDeltaCurrentFrame), this.cameraRotat … [truncated]
-           const Uw = this.speed * this._panningEpsilon;
-           !Pw && Math.abs(this.cameraDirection.x) < Uw && Math.abs(this.cameraDirection.y) < Uw && Math.abs(this.cameraDirection.z) < Uw && (this.cameraDirection.BX(0), ww.resetPanVelocity());
-           const Fw = this.invertRotation ? -this.inverseRotationSpeed : 1,
-             Dw = this._decideIfNeedsToMove(),
-             uw = !(!this.cameraRotation.x && !this.cameraRotation.y);
-           if (this._deferredUpdated = !1, this._deferredRotationUpdate.cV(this.rotation), this._deferredPositionUpdate.cV(this.position), this.rotationQuaternion && this._deferredRotationQuaternionUpdate.cV(this.rotationQuaternion), Dw && this._updatePosition(), uw) {
-             if (this.rotationQuaternion && this.rotationQuaternion.toEulerAnglesToRef(this._deferredRotationUpdate), this._deferredRotationUpdate.x += this.cameraRotation.x * Fw, this._deferredRotationUpdate.y += this.cameraRotation.y * Fw, !this.noRotationConstraint) {
-               const ww = 1.570796;
-               this._deferredRotationUpdate.x > ww && (this._deferredRotationUpdate.x = ww), this._deferredRotationUpdate.x < -ww && (this._deferredRotationUpdate.x = -ww)
-             }
-             if (this._deferOnly ? this._deferredUpdated = !0 : this.rotation.cV(this._deferredRotationUpdate), this.rotationQuaternion) {
-               this._deferredRotationUpdate.lengthSquared() && (jw.f.RotationYawPitchRollToRef(this._deferredRotationUpdate.y, this._deferredRotationUpdate.x, this._deferredRotationUpdate.z, this._deferredRotationQuaternionUpdate), this._deferOnly ? this._deferredUpdated = !0 : th … [truncated]
+         const HO = TO[SO],
+           IO = TO[SO + 1];
+         if (MO && (OO === HO.frame || OO === IO.frame)) return;
+         const uO = this._getKeyValue(HO.value),
+           EO = this._getKeyValue(IO.value);
+         if (1 === HO.interpolation) return IO.frame > OO ? uO : EO;
+         const xO = void 0 !== HO.outTangent && void 0 !== IO.inTangent,
+           XO = IO.frame - HO.frame;
+         let pO = (OO - HO.frame) / XO;
+         const wO = HO.easingFunction || this.getEasingFunction();
+         switch (wO && (pO = wO.ease(pO)), this.dataType) {
+           case PO.ANIMATIONTYPE_FLOAT: {
+             const OO = xO ? this.floatInterpolateFunctionWithTangents(uO, HO.outTangent * XO, EO, IO.inTangent * XO, pO) : this.floatInterpolateFunction(uO, EO, pO);
+             switch (DO.kT) {
+               case PO.ANIMATIONLOOPMODE_CYCLE:
+               case PO.ANIMATIONLOOPMODE_CONSTANT:
+ ... (5 more added lines; see GitHub link above)
```

#### 90. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1480-L1494` → after: `L1962-L1973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1962-L1973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L1962-L1973) · [Before (L1480-L1494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1480-L1494)

```diff
-           this.cameraDirection.BX(0), this.cameraRotation.set(0, 0), super._checkInputs()
-         }
-         _updateCameraRotationMatrix() {
-           this.rotationQuaternion ? this.rotationQuaternion.toRotationMatrix(this._cameraRotationMatrix) : jw.d.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, this._cameraRotationMatrix)
-         }
-         _rotateUpVectorWithCameraRotationMatrix() {
-           return jw.o.TransformNormalToRef(jw.o.UpReadOnly, this._cameraRotationMatrix, this.upVector), this
-         }
-         _getViewMatrix() {
-           return this.lockedTarget && this.setTarget(this._getLockedTargetPosition()), this._updateCameraRotationMatrix(), this.rotationQuaternion && this._cachedQuaternionRotationZ != this.rotationQuaternion.z ? (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedQuater … [truncated]
-         }
-         _computeViewMatrix(ww, Pw, Uw) {
-           if (this.K4().useRightHandedSystem ? jw.d.LookAtRHToRef(ww, Pw, Uw, this._viewMatrix) : jw.d.LookAtLHToRef(ww, Pw, Uw, this._viewMatrix), this.parent) {
-             const ww = this.parent.getWorldMatrix();
-             this._viewMatrix.invert(), this._viewMatrix.multiplyToRef(ww, this._viewMatrix), this._viewMatrix.invert(), this._markSyncedWithParent()
+           case PO.ANIMATIONTYPE_QUATERNION: {
+             const OO = xO ? this.quaternionInterpolateFunctionWithTangents(uO, HO.outTangent.scale(XO), EO, IO.inTangent.scale(XO), pO) : this.quaternionInterpolateFunction(uO, EO, pO);
+             switch (DO.kT) {
+               case PO.ANIMATIONLOOPMODE_CYCLE:
+               case PO.ANIMATIONLOOPMODE_CONSTANT:
+               case PO.ANIMATIONLOOPMODE_YOYO:
+                 return OO;
+               case PO.ANIMATIONLOOPMODE_RELATIVE:
+               case PO.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
+                 return OO.addInPlace((DO.offsetValue || kO).scale(DO.repeatCount))
+             }
+             return OO
```

#### 91. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1496-L1500` → after: `L1975-L1986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1975-L1986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L1975-L1986) · [Before (L1496-L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1496-L1500)

```diff
-         }
-         createRigCamera(Pw, Uw) {
-           if (this.cameraRigMode !== uw.c.RIG_MODE_NONE) {
-             const Uw = new ww(Pw, this.position.clone(), this.K4());
-             return Uw.isRigCamera = !0, Uw.rigParent = this, this.cameraRigMode === uw.c.RIG_MODE_VR && (this.rotationQuaternion || (this.rotationQuaternion = new jw.f), Uw._cameraRigParams = {}, Uw.rotationQuaternion = new jw.f), Uw.mode = this.mode, Uw.orthoLeft = this.orthoLef … [truncated]
+           case PO.ANIMATIONTYPE_VECTOR3: {
+             const OO = xO ? this.vector3InterpolateFunctionWithTangents(uO, HO.outTangent.scale(XO), EO, IO.inTangent.scale(XO), pO) : this.vector3InterpolateFunction(uO, EO, pO);
+             switch (DO.kT) {
+               case PO.ANIMATIONLOOPMODE_CYCLE:
+               case PO.ANIMATIONLOOPMODE_CONSTANT:
+               case PO.ANIMATIONLOOPMODE_YOYO:
+                 return OO;
+               case PO.ANIMATIONLOOPMODE_RELATIVE:
+               case PO.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
+                 return OO.add((DO.offsetValue || aO).scale(DO.repeatCount))
+             }
+             break
```

#### 92. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1502-L1516` → after: `L1988-L1997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1988-L1997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L1988-L1997) · [Before (L1502-L1516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1502-L1516)

```diff
-           return null
-         }
-         _updateRigCameras() {
-           const ww = this._rigCameras[0],
-             Pw = this._rigCameras[1];
-           switch (this.computeWorldMatrix(), this.cameraRigMode) {
-             case uw.c.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
-             case uw.c.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
-             case uw.c.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
-             case uw.c.RIG_MODE_STEREOSCOPIC_OVERUNDER:
-             case uw.c.RIG_MODE_STEREOSCOPIC_INTERLACED: {
-               const Uw = this.cameraRigMode === uw.c.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? 1 : -1,
-                 Fw = this.cameraRigMode === uw.c.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? -1 : 1;
-               this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * Uw, ww), this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * Fw, Pw);
-               break
+           case PO.ANIMATIONTYPE_VECTOR2: {
+             const OO = xO ? this.vector2InterpolateFunctionWithTangents(uO, HO.outTangent.scale(XO), EO, IO.inTangent.scale(XO), pO) : this.vector2InterpolateFunction(uO, EO, pO);
+             switch (DO.kT) {
+               case PO.ANIMATIONLOOPMODE_CYCLE:
+               case PO.ANIMATIONLOOPMODE_CONSTANT:
+               case PO.ANIMATIONLOOPMODE_YOYO:
+                 return OO;
+               case PO.ANIMATIONLOOPMODE_RELATIVE:
+               case PO.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
+                 return OO.add((DO.offsetValue || QO).scale(DO.repeatCount))
```

#### 93. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1518-L1519` → after: `L1999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L1999) · [Before (L1518-L1519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1518-L1519)

```diff
-             case uw.c.RIG_MODE_VR:
-               ww.rotationQuaternion && Pw.rotationQuaternion && this.rotationQuaternion ? (ww.rotationQuaternion.cV(this.rotationQuaternion), Pw.rotationQuaternion.cV(this.rotationQuaternion)) : (ww.rotation.cV(this.rotation), Pw.rotation.cV(this.rotation)), ww.position.cV(this.p … [truncated]
+             break
```

#### 94. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1521-L1542` → after: `L2001-L2009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2001-L2009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2001-L2009) · [Before (L1521-L1542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1521-L1542)

```diff
-           super._updateRigCameras()
-         }
-         _getRigCamPositionAndTarget(Pw, Uw) {
-           this.getTarget().subtractToRef(this.position, ww._TargetFocalPoint), ww._TargetFocalPoint.normalize().scaleInPlace(this._initialFocalDistance);
-           const Fw = ww._TargetFocalPoint.addInPlace(this.position);
-           jw.d.TranslationToRef(-Fw.x, -Fw.y, -Fw.z, ww._TargetTransformMatrix), ww._TargetTransformMatrix.multiplyToRef(jw.d.RotationAxis(Uw.upVector, Pw), ww._RigCamTransformMatrix), jw.d.TranslationToRef(Fw.x, Fw.y, Fw.z, ww._TargetTransformMatrix), ww._RigCamTransformMatrix.m … [truncated]
-         }
-         getClassName() {
-           return "TargetCamera"
-         }
-       }, (() => {
-         const uw = "function" === typeof Symbol && Symbol.metadata ? Object.create(hw[Symbol.metadata] ?? null) : void 0;
-         Pw = [(0, Dw.D)()], Uw = [(0, Dw.A)()], Lw = [(0, Dw.D)()], Kw = [(0, Dw.r)("lockedTargetId")], (0, Fw.g)(null, null, Pw, {
-           kind: "field",
-           name: "updateUpVectorFromRotation",
-           static: !1,
- ... (6 more removed lines; see GitHub link above)
+           case PO.ANIMATIONTYPE_SIZE:
+             switch (DO.kT) {
+               case PO.ANIMATIONLOOPMODE_CYCLE:
+               case PO.ANIMATIONLOOPMODE_CONSTANT:
+               case PO.ANIMATIONLOOPMODE_YOYO:
+                 return this.sizeInterpolateFunction(uO, EO, pO);
+               case PO.ANIMATIONLOOPMODE_RELATIVE:
+               case PO.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
+                 return this.sizeInterpolateFunction(uO, EO, pO).add((DO.offsetValue || LO).scale(DO.repeatCount))
```

#### 95. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1544-L1555` → after: `L2011-L2021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2011-L2021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2011-L2021) · [Before (L1544-L1555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1544-L1555)

```diff
-           },
-           metadata: uw
-         }, Ew, Zw), (0, Fw.g)(null, null, Uw, {
-           kind: "field",
-           name: "rotation",
-           static: !1,
-           private: !1,
-           access: {
-             has: ww => "rotation" in ww,
-             get: ww => ww.rotation,
-             set: (ww, Pw) => {
-               ww.rotation = Pw
+             break;
+           case PO.ANIMATIONTYPE_COLOR3: {
+             const OO = xO ? this.color3InterpolateFunctionWithTangents(uO, HO.outTangent.scale(XO), EO, IO.inTangent.scale(XO), pO) : this.color3InterpolateFunction(uO, EO, pO);
+             switch (DO.kT) {
+               case PO.ANIMATIONLOOPMODE_CYCLE:
+               case PO.ANIMATIONLOOPMODE_CONSTANT:
+               case PO.ANIMATIONLOOPMODE_YOYO:
+                 return OO;
+               case PO.ANIMATIONLOOPMODE_RELATIVE:
+               case PO.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
+                 return OO.add((DO.offsetValue || gO).scale(DO.repeatCount))
```

#### 96. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1557-L1568` → after: `L2023-L2034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2023-L2034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2023-L2034) · [Before (L1557-L1568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1557-L1568)

```diff
-           },
-           metadata: uw
-         }, gw, Ww), (0, Fw.g)(null, null, Lw, {
-           kind: "field",
-           name: "speed",
-           static: !1,
-           private: !1,
-           access: {
-             has: ww => "speed" in ww,
-             get: ww => ww.speed,
-             set: (ww, Pw) => {
-               ww.speed = Pw
+             break
+           }
+           case PO.ANIMATIONTYPE_COLOR4: {
+             const OO = xO ? this.color4InterpolateFunctionWithTangents(uO, HO.outTangent.scale(XO), EO, IO.inTangent.scale(XO), pO) : this.color4InterpolateFunction(uO, EO, pO);
+             switch (DO.kT) {
+               case PO.ANIMATIONLOOPMODE_CYCLE:
+               case PO.ANIMATIONLOOPMODE_CONSTANT:
+               case PO.ANIMATIONLOOPMODE_YOYO:
+                 return OO;
+               case PO.ANIMATIONLOOPMODE_RELATIVE:
+               case PO.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
+                 return OO.add((DO.offsetValue || zO).scale(DO.repeatCount))
```

#### 97. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1570-L1581` → after: `L2036-L2046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2036-L2046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2036-L2046) · [Before (L1570-L1581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1570-L1581)

```diff
-           },
-           metadata: uw
-         }, nw, sw), (0, Fw.g)(null, null, Kw, {
-           kind: "field",
-           name: "lockedTarget",
-           static: !1,
-           private: !1,
-           access: {
-             has: ww => "lockedTarget" in ww,
-             get: ww => ww.lockedTarget,
-             set: (ww, Pw) => {
-               ww.lockedTarget = Pw
+             break
+           }
+           case PO.ANIMATIONTYPE_MATRIX:
+             switch (DO.kT) {
+               case PO.ANIMATIONLOOPMODE_CYCLE:
+               case PO.ANIMATIONLOOPMODE_CONSTANT:
+               case PO.ANIMATIONLOOPMODE_YOYO:
+                 return PO.AllowMatricesInterpolation ? this.matrixInterpolateFunction(uO, EO, pO, DO.workValue) : uO;
+               case PO.ANIMATIONLOOPMODE_RELATIVE:
+               case PO.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
+                 return uO
```

#### 98. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1583-L1600` → after: `L2048-L2049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2048-L2049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2048-L2049) · [Before (L1583-L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1583-L1600)

```diff
-           },
-           metadata: uw
-         }, aw, Aw), uw && Object.defineProperty(ww, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: uw
-         })
-       })(), ww._RigCamTransformMatrix = new jw.d, ww._TargetTransformMatrix = new jw.d, ww._TargetFocalPoint = new jw.o, ww
-     })()
-   },
-   43414: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       c: () => Fw
-     });
-     class Fw {
- ... (2 more removed lines; see GitHub link above)
+         }
+         return 0
```

#### 99. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1602-L1612` → after: `L2051-L2052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2051-L2052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2051-L2052) · [Before (L1602-L1612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1602-L1612)

```diff
-     }
-   },
-   43255: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       e: () => uw
-     });
-     var Fw = Uw(43082),
-       Dw = Uw(43259);
-     class uw {
-       constructor() {
-         this.hit = !1, this.distance = 0, this.pickedPoint = null, this.pickedMesh = null, this.bu = 0, this.bv = 0, this.faceId = -1, this.subMeshFaceId = -1, this.subMeshId = 0, this.pickedSprite = null, this.thinInstanceIndex = -1, this.ray = null, this.originMesh = null, this … [truncated]
+       matrixInterpolateFunction(OO, DO, MO, SO) {
+         return PO.AllowMatrixDecomposeForInterpolation ? SO ? (TO.d.DecomposeLerpToRef(OO, DO, MO, SO), SO) : TO.d.DecomposeLerp(OO, DO, MO) : SO ? (TO.d.LerpToRef(OO, DO, MO, SO), SO) : TO.d.Lerp(OO, DO, MO)
```

#### 100. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1614-L1645` → after: `L2054-L2061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2054-L2061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2054-L2061) · [Before (L1614-L1645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1614-L1645)

```diff
-       getNormal() {
-         let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
-           Pw = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         if (!this.pickedMesh || Pw && !this.pickedMesh.isVerticesDataPresent(Dw.l.NormalKind)) return null;
-         let Uw, uw = this.pickedMesh.OFw();
-         0 === uw?.length && (uw = null);
-         const jw = Fw.m.FY[0],
-           pw = Fw.m.FY[1],
-           ow = Fw.m.FY[2];
-         if (Pw) {
-           const ww = this.pickedMesh.getVerticesData(Dw.l.NormalKind);
-           let Pw = uw ? Fw.o.FromArrayToRef(ww, 3 * uw[3 * this.faceId], jw) : jw.dUw(ww[3 * this.faceId * 3], ww[3 * this.faceId * 3 + 1], ww[3 * this.faceId * 3 + 2]),
-             Lw = uw ? Fw.o.FromArrayToRef(ww, 3 * uw[3 * this.faceId + 1], pw) : pw.dUw(ww[3 * (3 * this.faceId + 1)], ww[3 * (3 * this.faceId + 1) + 1], ww[3 * (3 * this.faceId + 1) + 2]),
-             Kw = uw ? Fw.o.FromArrayToRef(ww, 3 * uw[3 * this.faceId + 2], ow) : ow.dUw(ww[3 * (3 * this.faceId + 2)], ww[3 * (3 * this.faceId + 2) + 1], ww[3 * (3 * this.faceId + 2) + 2]);
-           Pw = Pw.scale(this.bu), Lw = Lw.scale(this.bv), Kw = Kw.scale(1 - this.bu - this.bv), Uw = new Fw.o(Pw.x + Lw.x + Kw.x, Pw.y + Lw.y + Kw.y, Pw.z + Lw.z + Kw.z)
-         } else {
- ... (16 more removed lines; see GitHub link above)
+       clone() {
+         let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         const DO = new PO(this.name, this.targetPropertyPath.join("."), this.framePerSecond, this.dataType, this.kT);
+         if (DO.enableBlending = this.enableBlending, DO.blendingSpeed = this.blendingSpeed, this._keys && DO.setKeys(this._keys, !1, OO), this._ranges) {
+           DO._ranges = {};
+           for (const OO in this._ranges) {
+             const MO = this._ranges[OO];
+             MO && (DO._ranges[OO] = MO.clone())
```

#### 101. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1647-L1648` → after: `L2063-L2089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2063-L2089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2063-L2089) · [Before (L1647-L1648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1647-L1648)

```diff
-           let Uw = ww.getWorldMatrix();
-           ww.nonUniformScaling && (Fw.m.Matrix[0].cV(Uw), Uw = Fw.m.Matrix[0], Uw.setTranslationFromFloats(0, 0, 0), Uw.invert(), Uw.transposeToRef(Fw.m.Matrix[1]), Uw = Fw.m.Matrix[1]), Fw.o.TransformNormalToRef(Pw, Uw, Pw)
+         }
+         return DO
+       }
+       setKeys(OO) {
+         let DO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) this._keys = OO;
+         else if (this._keys = OO.slice(0), DO)
+           for (let MO = 0; MO < this._keys.length; MO++) {
+             const OO = this._keys[MO];
+             this._keys[MO] = {
+               frame: OO.frame,
+               value: OO.value.clone ? OO.value.clone() : OO.value,
+               inTangent: OO.inTangent && OO.inTangent.clone ? OO.inTangent.clone() : OO.inTangent,
+               outTangent: OO.outTangent && OO.outTangent.clone ? OO.outTangent.clone() : OO.outTangent,
+               interpolation: OO.interpolation,
+               lockedTangent: OO.lockedTangent,
+ ... (11 more added lines; see GitHub link above)
```

#### 102. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1650-L1652` → after: `L2091-L2120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2091-L2120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2091-L2120) · [Before (L1650-L1652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1650-L1652)

```diff
-         if (ww && Lw(this.pickedMesh, Uw), this.ray) {
-           const Pw = Fw.m.FY[0].cV(Uw);
-           ww || Lw(this.pickedMesh, Pw), Fw.o.Dot(Pw, this.ray.direction) > 0 && Uw.negateInPlace()
+         return this._keys.splice(EO.key + 1, 0, MO), EO.key + 1
+       }
+       serialize() {
+         const OO = {};
+         OO.name = this.name, OO.property = this.targetProperty, OO.framePerSecond = this.framePerSecond, OO.dataType = this.dataType, OO.loopBehavior = this.kT, OO.enableBlending = this.enableBlending, OO.blendingSpeed = this.blendingSpeed;
+         const DO = this.dataType;
+         OO.keys = [];
+         const MO = this.getKeys();
+         for (let TO = 0; TO < MO.length; TO++) {
+           const SO = MO[TO],
+             HO = {};
+           switch (HO.frame = SO.frame, DO) {
+             case PO.ANIMATIONTYPE_FLOAT:
+               HO.values = [SO.value], void 0 !== SO.inTangent && HO.values.push(SO.inTangent), void 0 !== SO.outTangent && (void 0 === SO.inTangent && HO.values.push(void 0), HO.values.push(SO.outTangent)), void 0 !== SO.interpolation && (void 0 === SO.inTangent && HO.values.push … [truncated]
+               break;
+             case PO.ANIMATIONTYPE_QUATERNION:
+ ... (14 more added lines; see GitHub link above)
```

#### 103. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1654` → after: `L2122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2122) · [Before (L1654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1654)

```diff
-         return Uw.normalize(), Uw
+         return OO
```

#### 104. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1656-L1666` → after: `L2124-L2126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2124-L2126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2124-L2126) · [Before (L1656-L1666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1656-L1666)

```diff
-       getTextureCoordinates() {
-         let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Dw.l.UVKind;
-         if (!this.pickedMesh || !this.pickedMesh.isVerticesDataPresent(ww)) return null;
-         const Pw = this.pickedMesh.OFw();
-         if (!Pw) return null;
-         const Uw = this.pickedMesh.getVerticesData(ww);
-         if (!Uw) return null;
-         let uw = Fw.n.FromArray(Uw, 2 * Pw[3 * this.faceId]),
-           jw = Fw.n.FromArray(Uw, 2 * Pw[3 * this.faceId + 1]),
-           pw = Fw.n.FromArray(Uw, 2 * Pw[3 * this.faceId + 2]);
-         return uw = uw.scale(this.bu), jw = jw.scale(this.bv), pw = pw.scale(1 - this.bu - this.bv), new Fw.n(uw.x + jw.x + pw.x, uw.y + jw.y + pw.y)
+       static _UniversalLerp(OO, DO, MO) {
+         const TO = OO.constructor;
+         return TO.Lerp ? TO.Lerp(OO, DO, MO) : TO.Slerp ? TO.Slerp(OO, DO, MO) : OO.toFixed ? OO * (1 - MO) + MO * DO : DO
```

#### 105. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1670` → after: `L2131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2131) · [Before (L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1670)

```diff
-   43547: (ww, Pw, Uw) => {
+   45701: (OO, DO, MO) => {
```

#### 106. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1672` → after: `L2133-L2134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2133-L2134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2133-L2134) · [Before (L1672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1672)

```diff
-       d: () => Fw
+       e: () => TO.e,
+       f: () => TO.l
```

#### 107. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1674` → after: `L2136-L2137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2136-L2137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2136-L2137) · [Before (L1674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1674)

```diff
-     let Fw = !1
+     var TO = MO(43360);
+     (0, TO.g)()
```

#### 108. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1676` → after: `L2139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2139) · [Before (L1676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1676)

```diff
-   43424: (ww, Pw, Uw) => {
+   44728: (OO, DO, MO) => {
```

#### 109. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1678` → after: `L2141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2141) · [Before (L1678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1678)

```diff
-       e: () => jw
+       d: () => cO
```

#### 110. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1680-L1682` → after: `L2143-L2152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2143-L2152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2143-L2152) · [Before (L1680-L1682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1680-L1682)

```diff
-     var Fw = Uw(43087),
-       Dw = Uw(43082),
-       uw = Uw(43085);
+     var TO, SO = MO(43223),
+       HO = MO(43227),
+       IO = MO(43027),
+       uO = MO(43183),
+       kO = MO(43201),
+       aO = MO(43467),
+       QO = MO(43635),
+       LO = MO(43405),
+       gO = MO(43093),
+       zO = MO(43192);
```

#### 111. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1684-L1685` → after: `L2154-L2155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2154-L2155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2154-L2155) · [Before (L1684-L1685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1684-L1685)

```diff
-       constructor(ww, Pw, Uw) {
-         this.vectors = (0, Fw.e)(8, Dw.o.Zero), this.center = Dw.o.Zero(), this.centerWorld = Dw.o.Zero(), this.extendSize = Dw.o.Zero(), this.extendSizeWorld = Dw.o.Zero(), this.directions = (0, Fw.e)(3, Dw.o.Zero), this.vectorsWorld = (0, Fw.e)(8, Dw.o.Zero), this.minimumWorld  … [truncated]
+       constructor() {
+         this._zoomStopsAnimation = !1, this._idleRotationSpeed = .05, this._idleRotationWaitTime = 2e3, this._idleRotationSpinupTime = 2e3, this.targetAlpha = null, this._attachedCamera = null, this._isPointerDown = !1, this._lastFrameTime = null, this._lastInteractionTime = -1 / … [truncated]
```

#### 112. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1687-L1695` → after: `L2157-L2158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2157-L2158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2157-L2158) · [Before (L1687-L1695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1687-L1695)

```diff
-       reConstruct(ww, Pw, Uw) {
-         const Fw = ww.x,
-           uw = ww.y,
-           jw = ww.z,
-           pw = Pw.x,
-           ow = Pw.y,
-           Lw = Pw.z,
-           Kw = this.vectors;
-         this.minimum.dUw(Fw, uw, jw), this.maximum.dUw(pw, ow, Lw), Kw[0].dUw(Fw, uw, jw), Kw[1].dUw(pw, ow, Lw), Kw[2].dUw(pw, uw, jw), Kw[3].dUw(Fw, ow, jw), Kw[4].dUw(Fw, uw, Lw), Kw[5].dUw(pw, ow, jw), Kw[6].dUw(Fw, ow, Lw), Kw[7].dUw(pw, uw, Lw), Pw.addToRef(ww, this.center) … [truncated]
+       get name() {
+         return "AutoRotation"
```

#### 113. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1697-L1706` → after: `L2160-L2161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2160-L2161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2160-L2161) · [Before (L1697-L1706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1697-L1706)

```diff
-       scale(ww) {
-         const Pw = jw._TmpVector3,
-           Uw = this.maximum.subtractToRef(this.minimum, Pw[0]),
-           Fw = Uw.length();
-         Uw.normalizeFromLength(Fw);
-         const Dw = Fw * ww,
-           uw = Uw.scaleInPlace(.5 * Dw),
-           pw = this.center.subtractToRef(uw, Pw[1]),
-           ow = this.center.addToRef(uw, Pw[2]);
-         return this.reConstruct(pw, ow, this._worldMatrix), this
+       set zoomStopsAnimation(OO) {
+         this._zoomStopsAnimation = OO
```

#### 114. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1708-L1709` → after: `L2163-L2164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2163-L2164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2163-L2164) · [Before (L1708-L1709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1708-L1709)

```diff
-       getWorldMatrix() {
-         return this._worldMatrix
+       get zoomStopsAnimation() {
+         return this._zoomStopsAnimation
```

#### 115. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1711-L1729` → after: `L2166-L2167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2166-L2167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2166-L2167) · [Before (L1711-L1729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1711-L1729)

```diff
-       _update(ww) {
-         const Pw = this.minimumWorld,
-           Uw = this.maximumWorld,
-           Fw = this.directions,
-           uw = this.vectorsWorld,
-           jw = this.vectors;
-         if (ww.isIdentity()) {
-           Pw.cV(this.minimum), Uw.cV(this.maximum);
-           for (let ww = 0; ww < 8; ++ww) uw[ww].cV(jw[ww]);
-           this.extendSizeWorld.cV(this.extendSize), this.centerWorld.cV(this.center)
-         } else {
-           Pw.BX(Number.MAX_VALUE), Uw.BX(-Number.MAX_VALUE);
-           for (let Fw = 0; Fw < 8; ++Fw) {
-             const pw = uw[Fw];
-             Dw.o.TransformCoordinatesToRef(jw[Fw], ww, pw), Pw.minimizeInPlace(pw), Uw.maximizeInPlace(pw)
-           }
- ... (3 more removed lines; see GitHub link above)
+       set idleRotationSpeed(OO) {
+         this._idleRotationSpeed = OO
```

#### 116. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1731-L1732` → after: `L2169-L2170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2169-L2170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2169-L2170) · [Before (L1731-L1732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1731-L1732)

```diff
-       isInFrustum(ww) {
-         return jw.IsInFrustum(this.vectorsWorld, ww)
+       get idleRotationSpeed() {
+         return this._idleRotationSpeed
```

#### 117. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1734-L1735` → after: `L2172-L2173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2172-L2173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2172-L2173) · [Before (L1734-L1735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1734-L1735)

```diff
-       isCompletelyInFrustum(ww) {
-         return jw.IsCompletelyInFrustum(this.vectorsWorld, ww)
+       set idleRotationWaitTime(OO) {
+         this._idleRotationWaitTime = OO
```

#### 118. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1737-L1750` → after: `L2175-L2176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2175-L2176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2175-L2176) · [Before (L1737-L1750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1737-L1750)

```diff
-       intersectsPoint(ww) {
-         const Pw = this.minimumWorld,
-           Uw = this.maximumWorld,
-           Fw = Pw.x,
-           Dw = Pw.y,
-           jw = Pw.z,
-           pw = Uw.x,
-           ow = Uw.y,
-           Lw = Uw.z,
-           Kw = ww.x,
-           tw = ww.y,
-           ew = ww.z,
-           Qw = -uw.b;
-         return !(pw - Kw < Qw || Qw > Kw - Fw) && (!(ow - tw < Qw || Qw > tw - Dw) && !(Lw - ew < Qw || Qw > ew - jw))
+       get idleRotationWaitTime() {
+         return this._idleRotationWaitTime
```

#### 119. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1752-L1753` → after: `L2178-L2179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2178-L2179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2178-L2179) · [Before (L1752-L1753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1752-L1753)

```diff
-       intersectsSphere(ww) {
-         return jw.IntersectsSphere(this.minimumWorld, this.maximumWorld, ww.centerWorld, ww.radiusWorld)
+       set idleRotationSpinupTime(OO) {
+         this._idleRotationSpinupTime = OO
```

#### 120. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1755-L1770` → after: `L2181-L2182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2181-L2182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2181-L2182) · [Before (L1755-L1770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1755-L1770)

```diff
-       intersectsMinMax(ww, Pw) {
-         const Uw = this.minimumWorld,
-           Fw = this.maximumWorld,
-           Dw = Uw.x,
-           uw = Uw.y,
-           jw = Uw.z,
-           pw = Fw.x,
-           ow = Fw.y,
-           Lw = Fw.z,
-           Kw = ww.x,
-           tw = ww.y,
-           ew = ww.z,
-           Qw = Pw.x,
-           hw = Pw.y,
-           Ew = Pw.z;
-         return !(pw < Kw || Dw > Qw) && (!(ow < tw || uw > hw) && !(Lw < ew || jw > Ew))
+       get idleRotationSpinupTime() {
+         return this._idleRotationSpinupTime
```

#### 121. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1772-L1773` → after: `L2184-L2185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2184-L2185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2184-L2185) · [Before (L1772-L1773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1772-L1773)

```diff
-       dispose() {
-         this._drawWrapperFront?.dispose(), this._drawWrapperBack?.dispose()
+       get rotationInProgress() {
+         return Math.abs(this._cameraRotationSpeed) > 0
```

#### 122. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1775-L1776` → after: `L2187-L2188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2187-L2188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2187-L2188) · [Before (L1775-L1776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1775-L1776)

```diff
-       static Intersects(ww, Pw) {
-         return ww.intersectsMinMax(Pw.minimumWorld, Pw.maximumWorld)
+       get attachedNode() {
+         return this._attachedCamera
```

#### 123. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1778-L1781` → after: `L2190-L2204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2190-L2204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2190-L2204) · [Before (L1778-L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1778-L1781)

```diff
-       static IntersectsSphere(ww, Pw, Uw, Fw) {
-         const uw = jw._TmpVector3[0];
-         Dw.o.ClampToRef(Uw, ww, Pw, uw);
-         return Dw.o.DistanceSquared(Uw, uw) <= Fw * Fw
+       init() {}
+       attach(OO) {
+         this._attachedCamera = OO;
+         const DO = this._attachedCamera.iG();
+         this._onPrePointerObservableObserver = DO.onPrePointerObservable.add((OO => {
+           OO.type !== LO.e.POINTERDOWN ? OO.type === LO.e.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
+         })), this._onAfterCheckInputsObserver = OO.onAfterCheckInputsObservable.add((() => {
+           if (this._reachTargetAlpha()) return;
+           const OO = gO.d.Now;
+           let DO = 0;
+           null != this._lastFrameTime && (DO = OO - this._lastFrameTime), this._lastFrameTime = OO, this._applyUserInteraction();
+           const MO = OO - this._lastInteractionTime - this._idleRotationWaitTime,
+             TO = Math.max(Math.min(MO / this._idleRotationSpinupTime, 1), 0);
+           this._cameraRotationSpeed = this._idleRotationSpeed * TO, this._attachedCamera && (this._attachedCamera.alpha -= this._cameraRotationSpeed * (DO / 1e3))
+         }))
```

#### 124. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1783-L1789` → after: `L2206-L2209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2206-L2209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2206-L2209) · [Before (L1783-L1789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1783-L1789)

```diff
-       static IsCompletelyInFrustum(ww, Pw) {
-         for (let Uw = 0; Uw < 6; ++Uw) {
-           const Fw = Pw[Uw];
-           for (let Pw = 0; Pw < 8; ++Pw)
-             if (Fw.dotCoordinate(ww[Pw]) < 0) return !1
-         }
-         return !0
+       detach() {
+         if (!this._attachedCamera) return;
+         const OO = this._attachedCamera.iG();
+         this._onPrePointerObservableObserver && OO.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._attachedCamera = null, this._lastFrameTime = null
```

#### 125. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1791-L1799` → after: `L2211-L2253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2211-L2253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2211-L2253) · [Before (L1791-L1799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1791-L1799)

```diff
-       static IsInFrustum(ww, Pw) {
-         for (let Uw = 0; Uw < 6; ++Uw) {
-           let Fw = !0;
-           const Dw = Pw[Uw];
-           for (let Pw = 0; Pw < 8; ++Pw)
-             if (Dw.dotCoordinate(ww[Pw]) >= 0) {
-               Fw = !1;
-               break
-             } if (Fw) return !1
+       resetLastInteractionTime(OO) {
+         this._lastInteractionTime = OO ?? gO.d.Now
+       }
+       _reachTargetAlpha() {
+         return !(!this._attachedCamera || null === this.targetAlpha) && Math.abs(this._attachedCamera.alpha - this.targetAlpha) < zO.b
+       }
+       _userIsZooming() {
+         return !!this._attachedCamera && 0 !== this._attachedCamera.inertialRadiusOffset
+       }
+       _shouldAnimationStopForInteraction() {
+         if (!this._attachedCamera) return !1;
+         let OO = !1;
+         return this._lastFrameRadius === this._attachedCamera.radius && 0 !== this._attachedCamera.inertialRadiusOffset && (OO = !0), this._lastFrameRadius = this._attachedCamera.radius, this._zoomStopsAnimation ? OO : this._userIsZooming()
+       }
+       _applyUserInteraction() {
+         this._userIsMoving() && !this._shouldAnimationStopForInteraction() && (this._lastInteractionTime = gO.d.Now)
+ ... (27 more added lines; see GitHub link above)
```

#### 126. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1801` → after: `L2255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2255) · [Before (L1801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1801)

```diff
-         return !0
+         return OO >= .5 ? .5 * (1 - this.easeInCore(2 * (1 - OO))) + .5 : .5 * this.easeInCore(2 * OO)
```

#### 127. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1804-L1812` → after: `L2258-L2259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2258-L2259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2258-L2259) · [Before (L1804-L1812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1804-L1812)

```diff
-     jw._TmpVector3 = (0, Fw.e)(3, Dw.o.Zero)
-   },
-   43422: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       b: () => tw
-     });
-     var Fw = Uw(43087),
-       Dw = Uw(43082),
-       uw = Uw(43424);
+     PO.EASINGMODE_EASEIN = 0, PO.EASINGMODE_EASEOUT = 1, PO.EASINGMODE_EASEINOUT = 2;
+     var xO = MO(44731);
```

#### 128. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1814-L1815` → after: `L2261-L2262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2261-L2262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2261-L2262) · [Before (L1814-L1815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1814-L1815)

```diff
-       constructor(ww, Pw, Uw) {
-         this.center = Dw.o.Zero(), this.centerWorld = Dw.o.Zero(), this.minimum = Dw.o.Zero(), this.maximum = Dw.o.Zero(), this.reConstruct(ww, Pw, Uw)
+       constructor() {
+         this.transitionDuration = 450, this.lowerRadiusTransitionRange = 2, this.upperRadiusTransitionRange = -2, this._autoTransitionRange = !1, this._attachedCamera = null, this._radiusIsAnimating = !1, this._radiusBounceTransition = null, this._animatables = new Array
```

#### 129. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1817-L1820` → after: `L2264-L2265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2264-L2265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2264-L2265) · [Before (L1817-L1820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1817-L1820)

```diff
-       reConstruct(ww, Pw, Uw) {
-         this.minimum.cV(ww), this.maximum.cV(Pw);
-         const Fw = Dw.o.Distance(ww, Pw);
-         Pw.addToRef(ww, this.center).scaleInPlace(.5), this.radius = .5 * Fw, this._update(Uw || Dw.d.IdentityReadOnly)
+       get name() {
+         return "Bouncing"
```

#### 130. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1822-L1831` → after: `L2267-L2268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2267-L2268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2267-L2268) · [Before (L1822-L1831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1822-L1831)

```diff
-       scale(ww) {
-         const Pw = jw._TmpVector3,
-           Uw = this.maximum.subtractToRef(this.minimum, Pw[0]),
-           Fw = Uw.length();
-         Uw.normalizeFromLength(Fw);
-         const Dw = Fw * ww,
-           uw = Uw.scaleInPlace(.5 * Dw),
-           pw = this.center.subtractToRef(uw, Pw[1]),
-           ow = this.center.addToRef(uw, Pw[2]);
-         return this.reConstruct(pw, ow, this._worldMatrix), this
+       get autoTransitionRange() {
+         return this._autoTransitionRange
```

#### 131. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1833-L1834` → after: `L2270-L2279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2270-L2279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2270-L2279) · [Before (L1833-L1834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1833-L1834)

```diff
-       getWorldMatrix() {
-         return this._worldMatrix
+       set autoTransitionRange(OO) {
+         if (this._autoTransitionRange === OO) return;
+         this._autoTransitionRange = OO;
+         const DO = this._attachedCamera;
+         DO && (OO ? this._onMeshTargetChangedObserver = DO.onMeshTargetChangedObservable.add((OO => {
+           if (OO && (OO.computeWorldMatrix(!0), OO.YG)) {
+             const DO = OO.YG().diagonalLength;
+             this.lowerRadiusTransitionRange = .05 * DO, this.upperRadiusTransitionRange = .05 * DO
+           }
+         })) : this._onMeshTargetChangedObserver && DO.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver))
```

#### 132. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1836-L1842` → after: `L2281-L2282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2281-L2282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2281-L2282) · [Before (L1836-L1842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1836-L1842)

```diff
-       _update(ww) {
-         if (ww.isIdentity()) this.centerWorld.cV(this.center), this.radiusWorld = this.radius;
-         else {
-           Dw.o.TransformCoordinatesToRef(this.center, ww, this.centerWorld);
-           const Pw = jw._TmpVector3[0];
-           Dw.o.TransformNormalFromFloatsToRef(1, 1, 1, ww, Pw), this.radiusWorld = Math.max(Math.abs(Pw.x), Math.abs(Pw.y), Math.abs(Pw.z)) * this.radius
-         }
+       get attachedNode() {
+         return this._attachedCamera
```

#### 133. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1844-L1849` → after: `L2284-L2288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2284-L2288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2284-L2288) · [Before (L1844-L1849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1844-L1849)

```diff
-       isInFrustum(ww) {
-         const Pw = this.centerWorld,
-           Uw = this.radiusWorld;
-         for (let Fw = 0; Fw < 6; Fw++)
-           if (ww[Fw].dotCoordinate(Pw) <= -Uw) return !1;
-         return !0
+       init() {}
+       attach(OO) {
+         this._attachedCamera = OO, this._onAfterCheckInputsObserver = OO.onAfterCheckInputsObservable.add((() => {
+           this._attachedCamera && (this._isRadiusAtLimit(this._attachedCamera.lowerRadiusLimit) && this._applyBoundRadiusAnimation(this.lowerRadiusTransitionRange), this._isRadiusAtLimit(this._attachedCamera.upperRadiusLimit) && this._applyBoundRadiusAnimation(this.upperRadiusTra … [truncated]
+         }))
```

#### 134. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1851-L1855` → after: `L2290-L2291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2290-L2291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2290-L2291) · [Before (L1851-L1855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1851-L1855)

```diff
-       isCenterInFrustum(ww) {
-         const Pw = this.centerWorld;
-         for (let Uw = 0; Uw < 6; Uw++)
-           if (ww[Uw].dotCoordinate(Pw) < 0) return !1;
-         return !0
+       detach() {
+         this._attachedCamera && (this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserver && this._attachedCamera.onMeshTargetChangedObservable.remove(this._onMeshTargetChange … [truncated]
```

#### 135. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1857-L1859` → after: `L2293-L2294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2293-L2294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2293-L2294) · [Before (L1857-L1859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1857-L1859)

```diff
-       intersectsPoint(ww) {
-         const Pw = Dw.o.DistanceSquared(this.centerWorld, ww);
-         return !(this.radiusWorld * this.radiusWorld < Pw)
+       _isRadiusAtLimit(OO) {
+         return !!this._attachedCamera && (this._attachedCamera.radius === OO && !this._radiusIsAnimating)
```

#### 136. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1861-L1864` → after: `L2296-L2300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2296-L2300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2296-L2300) · [Before (L1861-L1864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1861-L1864)

```diff
-       static Intersects(ww, Pw) {
-         const Uw = Dw.o.DistanceSquared(ww.centerWorld, Pw.centerWorld),
-           Fw = ww.radiusWorld + Pw.radiusWorld;
-         return !(Fw * Fw < Uw)
+       _applyBoundRadiusAnimation(OO) {
+         if (!this._attachedCamera) return;
+         this._radiusBounceTransition || (XO.EasingFunction.setEasingMode(XO.EasingMode), this._radiusBounceTransition = xO.b.CreateAnimation("radius", xO.b.ANIMATIONTYPE_FLOAT, 60, XO.EasingFunction)), this._cachedWheelPrecision = this._attachedCamera.wheelPrecision, this._attach … [truncated]
+         const DO = xO.b.TransitionTo("radius", this._attachedCamera.radius + OO, this._attachedCamera, this._attachedCamera.iG(), 60, this._radiusBounceTransition, this.transitionDuration, (() => this._clearAnimationLocks()));
+         DO && this._animatables.push(DO)
```

#### 137. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1866-L1869` → after: `L2302-L2306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2302-L2306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2302-L2306) · [Before (L1866-L1869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1866-L1869)

```diff
-       static CreateFromCenterAndRadius(ww, Pw, Uw) {
-         this._TmpVector3[0].cV(ww), this._TmpVector3[1].dUw(0, 0, Pw), this._TmpVector3[2].cV(ww), this._TmpVector3[0].addInPlace(this._TmpVector3[1]), this._TmpVector3[2].oFw(this._TmpVector3[1]);
-         const Fw = new jw(this._TmpVector3[0], this._TmpVector3[2]);
-         return Fw._worldMatrix = Uw || Dw.d.Identity(), Fw
+       _clearAnimationLocks() {
+         this._radiusIsAnimating = !1, this._attachedCamera && (this._attachedCamera.wheelPrecision = this._cachedWheelPrecision)
+       }
+       stopAllAnimations() {
+         for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0].onAnimationEnd = null, this._animatables[0].stop(), this._animatables.shift()
```

#### 138. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1872-L1886` → after: `L2309-L2318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2309-L2318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2309-L2318) · [Before (L1872-L1886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1872-L1886)

```diff
-     jw._TmpVector3 = (0, Fw.e)(3, Dw.o.Zero);
-     const pw = {
-         min: 0,
-         max: 0
-       },
-       ow = {
-         min: 0,
-         max: 0
-       },
-       Lw = (ww, Pw, Uw) => {
-         const Fw = Dw.o.Dot(Pw.centerWorld, ww),
-           uw = Math.abs(Dw.o.Dot(Pw.directions[0], ww)) * Pw.extendSize.x + Math.abs(Dw.o.Dot(Pw.directions[1], ww)) * Pw.extendSize.y + Math.abs(Dw.o.Dot(Pw.directions[2], ww)) * Pw.extendSize.z;
-         Uw.min = Fw - uw, Uw.max = Fw + uw
-       },
-       Kw = (ww, Pw, Uw) => (Lw(ww, Pw, pw), Lw(ww, Uw, ow), !(pw.min > ow.max || ow.min > pw.max));
+     XO.EasingFunction = new class extends PO {
+       constructor() {
+         let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
+         super(), this.amplitude = OO
+       }
+       easeInCore(OO) {
+         const DO = Math.max(0, this.amplitude);
+         return Math.pow(OO, 3) - OO * DO * Math.sin(3.141592653589793 * OO)
+       }
+     }(.3), XO.EasingMode = PO.EASINGMODE_EASEOUT;
```

#### 139. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1888-L1889` → after: `L2320-L2321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2320-L2321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2320-L2321) · [Before (L1888-L1889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1888-L1889)

```diff
-       constructor(ww, Pw, Uw) {
-         this._isLocked = !1, this.boundingBox = new uw.e(ww, Pw, Uw), this.hFw = new jw(ww, Pw, Uw)
+       constructor() {
+         this.onTargetFramingAnimationEndObservable = new IO.b, this._mode = pO.FitFrustumSidesMode, this._radiusScale = 1, this._positionScale = .5, this._defaultElevation = .3, this._elevationReturnTime = 1500, this._elevationReturnWaitTime = 1e3, this._zoomStopsAnimation = !1,  … [truncated]
```

#### 140. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1891-L1892` → after: `L2323-L2324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2323-L2324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2323-L2324) · [Before (L1891-L1892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1891-L1892)

```diff
-       reConstruct(ww, Pw, Uw) {
-         this.boundingBox.reConstruct(ww, Pw, Uw), this.hFw.reConstruct(ww, Pw, Uw)
+       get name() {
+         return "Framing"
```

#### 141. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1894-L1895` → after: `L2326-L2327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2326-L2327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2326-L2327) · [Before (L1894-L1895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1894-L1895)

```diff
-       get minimum() {
-         return this.boundingBox.minimum
+       set mode(OO) {
+         this._mode = OO
```

#### 142. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1897-L1898` → after: `L2329-L2330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2329-L2330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2329-L2330) · [Before (L1897-L1898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1897-L1898)

```diff
-       get maximum() {
-         return this.boundingBox.maximum
+       get mode() {
+         return this._mode
```

#### 143. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1900-L1901` → after: `L2332-L2333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2332-L2333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2332-L2333) · [Before (L1900-L1901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1900-L1901)

```diff
-       get isLocked() {
-         return this._isLocked
+       set radiusScale(OO) {
+         this._radiusScale = OO
```

#### 144. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1903-L1904` → after: `L2335-L2336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2335-L2336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2335-L2336) · [Before (L1903-L1904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1903-L1904)

```diff
-       set isLocked(ww) {
-         this._isLocked = ww
+       get radiusScale() {
+         return this._radiusScale
```

#### 145. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1906-L1907` → after: `L2338-L2339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2338-L2339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2338-L2339) · [Before (L1906-L1907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1906-L1907)

```diff
-       update(ww) {
-         this._isLocked || (this.boundingBox._update(ww), this.hFw._update(ww))
+       set positionScale(OO) {
+         this._positionScale = OO
```

#### 146. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1909-L1912` → after: `L2341-L2342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2341-L2342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2341-L2342) · [Before (L1909-L1912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1909-L1912)

```diff
-       centerOn(ww, Pw) {
-         const Uw = tw._TmpVector3[0].cV(ww).oFw(Pw),
-           Fw = tw._TmpVector3[1].cV(ww).addInPlace(Pw);
-         return this.boundingBox.reConstruct(Uw, Fw, this.boundingBox.getWorldMatrix()), this.hFw.reConstruct(Uw, Fw, this.boundingBox.getWorldMatrix()), this
+       get positionScale() {
+         return this._positionScale
```

#### 147. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1914-L1917` → after: `L2344-L2345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2344-L2345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2344-L2345) · [Before (L1914-L1917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1914-L1917)

```diff
-       encapsulate(ww) {
-         const Pw = Dw.o.Minimize(this.minimum, ww),
-           Uw = Dw.o.Maximize(this.maximum, ww);
-         return this.reConstruct(Pw, Uw, this.boundingBox.getWorldMatrix()), this
+       set defaultElevation(OO) {
+         this._defaultElevation = OO
```

#### 148. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1919-L1923` → after: `L2347-L2348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2347-L2348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2347-L2348) · [Before (L1919-L1923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1919-L1923)

```diff
-       encapsulateBoundingInfo(ww) {
-         const Pw = Dw.m.Matrix[0];
-         this.boundingBox.getWorldMatrix().invertToRef(Pw);
-         const Uw = Dw.m.FY[0];
-         return Dw.o.TransformCoordinatesToRef(ww.boundingBox.minimumWorld, Pw, Uw), this.encapsulate(Uw), Dw.o.TransformCoordinatesToRef(ww.boundingBox.maximumWorld, Pw, Uw), this.encapsulate(Uw), this
+       get defaultElevation() {
+         return this._defaultElevation
```

#### 149. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1925-L1926` → after: `L2350-L2351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2350-L2351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2350-L2351) · [Before (L1925-L1926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1925-L1926)

```diff
-       scale(ww) {
-         return this.boundingBox.scale(ww), this.hFw.scale(ww), this
+       set elevationReturnTime(OO) {
+         this._elevationReturnTime = OO
```

#### 150. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1928-L1932` → after: `L2353-L2354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2353-L2354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2353-L2354) · [Before (L1928-L1932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1928-L1932)

```diff
-       isInFrustum(ww) {
-         let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         if ((2 === Pw || 3 === Pw) && this.hFw.isCenterInFrustum(ww)) return !0;
-         if (!this.hFw.isInFrustum(ww)) return !1;
-         return !(1 !== Pw && 3 !== Pw) || this.boundingBox.isInFrustum(ww)
+       get elevationReturnTime() {
+         return this._elevationReturnTime
```

#### 151. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1934-L1936` → after: `L2356-L2357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2356-L2357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2356-L2357) · [Before (L1934-L1936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1934-L1936)

```diff
-       get diagonalLength() {
-         const ww = this.boundingBox;
-         return ww.maximumWorld.subtractToRef(ww.minimumWorld, tw._TmpVector3[0]).length()
+       set elevationReturnWaitTime(OO) {
+         this._elevationReturnWaitTime = OO
```

#### 152. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1938-L1939` → after: `L2359-L2360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2359-L2360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2359-L2360) · [Before (L1938-L1939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1938-L1939)

```diff
-       isCompletelyInFrustum(ww) {
-         return this.boundingBox.isCompletelyInFrustum(ww)
+       get elevationReturnWaitTime() {
+         return this._elevationReturnWaitTime
```

#### 153. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1941-L1942` → after: `L2362-L2363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2362-L2363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2362-L2363) · [Before (L1941-L1942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1941-L1942)

```diff
-       _checkCollision(ww) {
-         return ww._canDoCollision(this.hFw.centerWorld, this.hFw.radiusWorld, this.boundingBox.minimumWorld, this.boundingBox.maximumWorld)
+       set zoomStopsAnimation(OO) {
+         this._zoomStopsAnimation = OO
```

#### 154. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1944-L1945` → after: `L2365-L2366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2365-L2366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2365-L2366) · [Before (L1944-L1945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1944-L1945)

```diff
-       intersectsPoint(ww) {
-         return !!this.hFw.centerWorld && (!!this.hFw.intersectsPoint(ww) && !!this.boundingBox.intersectsPoint(ww))
+       get zoomStopsAnimation() {
+         return this._zoomStopsAnimation
```

#### 155. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1947-L1953` → after: `L2368-L2369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2368-L2369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2368-L2369) · [Before (L1947-L1953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1947-L1953)

```diff
-       intersects(ww, Pw) {
-         if (!jw.Intersects(this.hFw, ww.hFw)) return !1;
-         if (!uw.e.Intersects(this.boundingBox, ww.boundingBox)) return !1;
-         if (!Pw) return !0;
-         const Uw = this.boundingBox,
-           Fw = ww.boundingBox;
-         return !!Kw(Uw.directions[0], Uw, Fw) && (!!Kw(Uw.directions[1], Uw, Fw) && (!!Kw(Uw.directions[2], Uw, Fw) && (!!Kw(Fw.directions[0], Uw, Fw) && (!!Kw(Fw.directions[1], Uw, Fw) && (!!Kw(Fw.directions[2], Uw, Fw) && (!!Kw(Dw.o.Cross(Uw.directions[0], Fw.directions[0]), Uw … [truncated]
+       set framingTime(OO) {
+         this._framingTime = OO
```

#### 156. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1955-L2234` → after: `L2371-L2372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2371-L2372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2371-L2372) · [Before (L1955-L2234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L1955-L2234)

```diff
-     }
-     tw._TmpVector3 = (0, Fw.e)(2, Dw.o.Zero)
-   },
-   43051: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       c: () => uw
-     });
-     var Fw = Uw(42981);
-     let Dw = !1;
- 
-     function uw() {
-       Dw || (Dw = !0, Fw.c.prototype.getRenderPassNames = function() {
-         return this._renderPassNames
-       }, Fw.c.prototype.getCurrentRenderPassName = function() {
-         return this._renderPassNames[this.currentRenderPassId]
-       }, Fw.c.prototype.createRenderPassId = function(ww) {
- ... (264 more removed lines; see GitHub link above)
+       get framingTime() {
+         return this._framingTime
```

#### 157. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2236-L2239` → after: `L2374-L2375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2374-L2375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2374-L2375) · [Before (L2236-L2239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L2236-L2239)

```diff
-       releaseTextures() {
-         if (this._textures)
-           for (let ww = 0; ww < this._textures.length; ++ww) this._textures[ww].dispose();
-         this._textures = null
+       get attachedNode() {
+         return this._attachedCamera
```

#### 158. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2241-L2280` → after: `L2377-L2389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2377-L2389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2377-L2389) · [Before (L2241-L2280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L2241-L2280)

```diff
-       dispose() {
-         arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (this._depthStencilTexture?.dispose(), this._depthStencilTexture = null, this.releaseTextures()), this._engine._releaseRenderTargetWrapper(this)
-       }
-     }
-     class ow extends pw {
-       setDepthStencilTexture(ww) {
-         let Pw = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         if (super.setDepthStencilTexture(ww, Pw), !ww) return;
-         const Uw = this._engine,
-           Fw = this._context,
-           Dw = ww._hardwareTexture;
-         if (Dw && ww._autoMSAAManagement && this._MSAAFramebuffer) {
-           const Pw = Uw._currentFramebuffer;
-           Uw._bindUnboundFramebuffer(this._MSAAFramebuffer), Fw.framebufferRenderbuffer(Fw.FRAMEBUFFER, (0, jw.d)(ww.format) ? Fw.DEPTH_STENCIL_ATTACHMENT : Fw.DEPTH_ATTACHMENT, Fw.RENDERBUFFER, Dw.getMSAARenderBuffer()), Uw._bindUnboundFramebuffer(Pw)
-         }
-       }
- ... (24 more removed lines; see GitHub link above)
+       init() {}
+       attach(OO) {
+         this._attachedCamera = OO;
+         const DO = this._attachedCamera.iG();
+         pO.EasingFunction.setEasingMode(pO.EasingMode), this._onPrePointerObservableObserver = DO.onPrePointerObservable.add((OO => {
+           OO.type !== LO.e.POINTERDOWN ? OO.type === LO.e.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
+         })), this._onMeshTargetChangedObserver = OO.onMeshTargetChangedObservable.add((OO => {
+           OO && OO.YG && this.zoomOnMesh(OO, void 0, (() => {
+             this.onTargetFramingAnimationEndObservable.notifyObservers()
+           }))
+         })), this._onAfterCheckInputsObserver = OO.onAfterCheckInputsObservable.add((() => {
+           this._applyUserInteraction(), this._maintainCameraAboveGround()
+         }))
```

#### 159. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2282-L2290` → after: `L2391-L2394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2391-L2394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2391-L2394) · [Before (L2282-L2290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L2282-L2290)

```diff
-       shareDepth(ww) {
-         super.shareDepth(ww);
-         const Pw = this._context,
-           Uw = this._depthStencilBuffer,
-           Fw = ww._MSAAFramebuffer || ww._framebuffer,
-           Dw = this._engine;
-         ww._depthStencilBuffer && ww._depthStencilBuffer !== Uw && Pw.deleteRenderbuffer(ww._depthStencilBuffer), ww._depthStencilBuffer = Uw;
-         const uw = ww._generateStencilBuffer ? Pw.DEPTH_STENCIL_ATTACHMENT : Pw.DEPTH_ATTACHMENT;
-         Dw._bindUnboundFramebuffer(Fw), Pw.framebufferRenderbuffer(Pw.FRAMEBUFFER, uw, Pw.RENDERBUFFER, Uw), Dw._bindUnboundFramebuffer(null)
+       detach() {
+         if (!this._attachedCamera) return;
+         const OO = this._attachedCamera.iG();
+         this._onPrePointerObservableObserver && OO.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserve … [truncated]
```

#### 160. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2292-L2315` → after: `L2396-L2401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2396-L2401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2396-L2401) · [Before (L2292-L2315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L2292-L2315)

```diff
-       _bindTextureRenderTarget(ww) {
-         let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           Uw = arguments.length > 2 ? arguments[2] : void 0,
-           Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-         const Dw = ww._hardwareTexture;
-         if (!Dw) return;
-         const uw = this._framebuffer,
-           jw = this._engine,
-           pw = jw._currentFramebuffer;
-         let ow;
-         if (jw._bindUnboundFramebuffer(uw), jw.fY > 1) {
-           const uw = this._context;
-           ow = uw["COLOR_ATTACHMENT" + Pw], ww.is2DArray || ww.is3D ? (Uw = Uw ?? this.layerIndices?.[Pw] ?? 0, uw.framebufferTextureLayer(uw.FRAMEBUFFER, ow, Dw.underlyingResource, Fw, Uw)) : ww.isCube ? (Uw = Uw ?? this.faceIndices?.[Pw] ?? 0, uw.framebufferTexture2D(uw.FRAMEBU … [truncated]
-         } else {
-           const ww = this._context;
-           ow = ww["COLOR_ATTACHMENT" + Pw + "_WEBGL"];
- ... (8 more removed lines; see GitHub link above)
+       zoomOnMesh(OO) {
+         let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+         OO.computeWorldMatrix(!0);
+         const TO = OO.YG().boundingBox;
+         this.zoomOnBoundingInfo(TO.minimumWorld, TO.maximumWorld, DO, MO)
```

#### 161. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2317-L2320` → after: `L2403-L2408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2403-L2408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2403-L2408) · [Before (L2317-L2320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L2317-L2320)

```diff
-       setTexture(ww) {
-         let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           Uw = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-         super.setTexture(ww, Pw, Uw), this._bindTextureRenderTarget(ww, Pw)
+       zoomOnMeshHierarchy(OO) {
+         let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+         OO.computeWorldMatrix(!0);
+         const TO = OO.getHierarchyBoundingVectors(!0);
+         this.zoomOnBoundingInfo(TO.min, TO.max, DO, MO)
```

#### 162. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2322-L2327` → after: `L2410-L2417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2410-L2417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2410-L2417) · [Before (L2322-L2327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L2322-L2327)

```diff
-       setLayerAndFaceIndices(ww, Pw) {
-         if (super.setLayerAndFaceIndices(ww, Pw), !this.textures || !this.layerIndices || !this.faceIndices) return;
-         const Uw = this._attachments?.length ?? this.textures.length;
-         for (let Fw = 0; Fw < Uw; Fw++) {
-           const ww = this.textures[Fw];
-           ww && (ww.is2DArray || ww.is3D ? this._bindTextureRenderTarget(ww, Fw, this.layerIndices[Fw]) : ww.isCube ? this._bindTextureRenderTarget(ww, Fw, this.faceIndices[Fw]) : this._bindTextureRenderTarget(ww, Fw))
+       zoomOnMeshesHierarchy(OO) {
+         let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+         const TO = new uO.p(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
+           SO = new uO.p(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
+         for (let HO = 0; HO < OO.length; HO++) {
+           const DO = OO[HO].getHierarchyBoundingVectors(!0);
+           uO.p.CheckExtends(DO.min, TO, SO), uO.p.CheckExtends(DO.max, TO, SO)
```

#### 163. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2330-L2369` → after: `L2421-L2432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2421-L2432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2421-L2432) · [Before (L2330-L2369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L2330-L2369)

```diff
-       setLayerAndFaceIndex() {
-         let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           Pw = arguments.length > 1 ? arguments[1] : void 0,
-           Uw = arguments.length > 2 ? arguments[2] : void 0;
-         if (super.setLayerAndFaceIndex(ww, Pw, Uw), !this.textures || !this.layerIndices || !this.faceIndices) return;
-         const Fw = this.textures[ww];
-         Fw.is2DArray || Fw.is3D ? this._bindTextureRenderTarget(this.textures[ww], ww, this.layerIndices[ww]) : Fw.isCube && this._bindTextureRenderTarget(this.textures[ww], ww, this.faceIndices[ww])
-       }
-       resolveMSAATextures() {
-         const ww = this._engine,
-           Pw = ww._currentFramebuffer;
-         ww._bindUnboundFramebuffer(this._MSAAFramebuffer), super.resolveMSAATextures(), ww._bindUnboundFramebuffer(Pw)
-       }
-       dispose() {
-         let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._disposeOnlyFramebuffers;
-         const Pw = this._context;
- ... (24 more removed lines; see GitHub link above)
+       zoomOnBoundingInfo(OO, DO) {
+         let MO, TO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           SO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+         if (!this._attachedCamera) return !1;
+         const HO = OO.y,
+           IO = HO + (DO.y - HO) * this._positionScale,
+           kO = DO.subtract(OO).scale(.5);
+         if (!isFinite(IO)) return !1;
+         if (TO) MO = new uO.p(0, IO, 0);
+         else {
+           const DO = OO.add(kO);
+           MO = new uO.p(DO.x, IO, DO.z)
```

#### 164. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2371-L2434` → after: `L2434-L2482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2434-L2482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2434-L2482) · [Before (L2371-L2434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L2371-L2434)

```diff
-       } else this.updateRenderTargetTextureSampleCount(Uw, ow);
-       return Uw
-     }, uw.ThinEngine.prototype._createDepthStencilTexture = function(ww, Pw, Uw) {
-       const uw = this._gl,
-         pw = ww.layers || 0,
-         ow = ww.depth || 0;
-       let Lw = uw.TEXTURE_2D;
-       0 !== pw ? Lw = uw.TEXTURE_2D_ARRAY : 0 !== ow && (Lw = uw.TEXTURE_3D);
-       const Kw = new Fw.e(this, 12);
-       if (Kw.label = Pw.label, !this._caps.depthTextureExtension) return Dw.b.Error("Depth texture is not supported by your browser or hardware."), Kw;
-       const tw = {
-         bilinearFiltering: !1,
-         comparisonFunction: 0,
-         generateStencil: !1,
-         ...Pw
-       };
- ... (48 more removed lines; see GitHub link above)
+         this._vectorTransition || (this._vectorTransition = xO.b.CreateAnimation("target", xO.b.ANIMATIONTYPE_VECTOR3, 60, pO.EasingFunction)), this._betaIsAnimating = !0;
+         let aO = xO.b.TransitionTo("target", MO, this._attachedCamera, this._attachedCamera.iG(), 60, this._vectorTransition, this._framingTime);
+         aO && this._animatables.push(aO);
+         let QO = 0;
+         if (this._mode === pO.FitFrustumSidesMode) {
+           const MO = this._calculateLowerRadiusFromModelBoundingSphere(OO, DO);
+           this.autoCorrectCameraLimitsAndSensibility && (this._attachedCamera.lowerRadiusLimit = kO.length() + this._attachedCamera.minZ), QO = MO
+         } else this._mode === pO.IgnoreBoundsSizeMode && (QO = this._calculateLowerRadiusFromModelBoundingSphere(OO, DO), this.autoCorrectCameraLimitsAndSensibility && null === this._attachedCamera.lowerRadiusLimit && (this._attachedCamera.lowerRadiusLimit = this._attachedCamera. … [truncated]
+         if (this.autoCorrectCameraLimitsAndSensibility) {
+           const MO = DO.subtract(OO).length();
+           this._attachedCamera.panningSensibility = 5e3 / MO, this._attachedCamera.wheelPrecision = 100 / QO
+         }
+         return this._radiusTransition || (this._radiusTransition = xO.b.CreateAnimation("radius", xO.b.ANIMATIONTYPE_FLOAT, 60, pO.EasingFunction)), aO = xO.b.TransitionTo("radius", QO, this._attachedCamera, this._attachedCamera.iG(), 60, this._radiusTransition, this._framingTime … [truncated]
+           this.stopAllAnimations(), SO && SO(), this._attachedCamera && this._attachedCamera.useInputToRestoreState && this._attachedCamera.storeState()
+         })), aO && this._animatables.push(aO), !0
+       }
+ ... (33 more added lines; see GitHub link above)
```

#### 165. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2436` → after: `L2484-L2485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2484-L2485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2484-L2485) · [Before (L2436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L2436)

```diff
-         this.children = []
+         let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 2;
+         super(), this.exponent = OO
```

#### 166. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2438-L2439` → after: `L2487-L2488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2487-L2488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2487-L2488) · [Before (L2438-L2439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L2438-L2439)

```diff
-       isValid(ww) {
-         return !0
+       easeInCore(OO) {
+         return this.exponent <= 0 ? OO : (Math.exp(this.exponent * OO) - 1) / (Math.exp(this.exponent) - 1)
```

#### 167. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2441-L2456` → after: `L2490-L2585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2490-L2585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2490-L2585) · [Before (L2441-L2456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L2441-L2456)

```diff
-       process(ww, Pw, Uw) {
-         let Fw = "";
-         if (this.line) {
-           let Uw = this.line;
-           const Dw = Pw.processor;
-           if (Dw) {
-             Dw.lineProcessor && (Uw = Dw.lineProcessor(Uw, Pw.isFragment, Pw.processingContext));
-             const Fw = Pw.processor?.attributeKeywordName ?? "attribute",
-               uw = Pw.isFragment && Pw.processor?.varyingFragmentKeywordName ? Pw.processor?.varyingFragmentKeywordName : !Pw.isFragment && Pw.processor?.varyingVertexKeywordName ? Pw.processor?.varyingVertexKeywordName : "varying";
-             if (!Pw.isFragment && Dw.attributeProcessor && this.line.startsWith(Fw)) Uw = Dw.attributeProcessor(this.line, ww, Pw.processingContext);
-             else if (Dw.varyingProcessor && (Dw.varyingCheck?.(this.line, Pw.isFragment) || !Dw.varyingCheck && this.line.startsWith(uw))) Uw = Dw.varyingProcessor(this.line, Pw.isFragment, ww, Pw.processingContext);
-             else if (Dw.uniformProcessor && Dw.uniformRegexp && Dw.uniformRegexp.test(this.line)) Pw.lookForClosingBracketForUniformBuffer || (Uw = Dw.uniformProcessor(this.line, Pw.isFragment, ww, Pw.processingContext));
-             else if (Dw.uniformBufferProcessor && Dw.uniformBufferRegexp && Dw.uniformBufferRegexp.test(this.line)) Pw.lookForClosingBracketForUniformBuffer || (Uw = Dw.uniformBufferProcessor(this.line, Pw.isFragment, Pw.processingContext), Pw.lookForClosingBracketForUniformBuffe … [truncated]
-             else if (Dw.textureProcessor && Dw.textureRegexp && Dw.textureRegexp.test(this.line)) Uw = Dw.textureProcessor(this.line, Pw.isFragment, ww, Pw.processingContext);
-             else if ((Dw.uniformProcessor || Dw.uniformBufferProcessor) && this.line.startsWith("uniform") && !Pw.lookForClosingBracketForUniformBuffer) {
-               /uniform\s+(?:(?:highp)?|(?:lowp)?)\s*(\S+)\s+(\S+)\s*;/.test(this.line) ? Dw.uniformProcessor && (Uw = Dw.uniformProcessor(this.line, Pw.isFragment, ww, Pw.processingContext)) : Dw.uniformBufferProcessor && (Uw = Dw.uniformBufferProcessor(this.line, Pw.isFragment,  … [truncated]
+     }, pO.EasingMode = PO.EASINGMODE_EASEINOUT, pO.IgnoreBoundsSizeMode = 0, pO.FitFrustumSidesMode = 1;
+     var wO = MO(43461),
+       CO = MO(43452),
+       ZO = MO(43493),
+       KO = MO(43320);
+     let UO = (() => {
+         var OO;
+         let DO, MO = [],
+           TO = [];
+         return OO = class {
+           constructor() {
+             this._currentMousePointerIdDown = -1, this.buttons = (0, SO.m)(this, MO, [0, 1, 2]), this._pointerInput = (0, SO.m)(this, TO)
+           }
+           attachControl(OO) {
+             OO = KO.f.BackCompatCameraNoPreventDefault(arguments);
+             const DO = this.camera.Dp(),
+ ... (80 more added lines; see GitHub link above)
```

#### 168. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2458` → after: `L2587-L2594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2587-L2594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2587-L2594) · [Before (L2458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L2458)

```diff
-             Pw.lookForClosingBracketForUniformBuffer && -1 !== this.line.indexOf("}") && (Pw.lookForClosingBracketForUniformBuffer = !1, Dw.endOfUniformBufferProcessor && (Uw = Dw.endOfUniformBufferProcessor(this.line, Pw.isFragment, Pw.processingContext)))
+             if (this._observer) {
+               if (this.camera.iG()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._contextMenuBind) {
+                 const OO = this.camera.iG().Dp().getInputElement();
+                 OO && OO.removeEventListener("contextmenu", this._contextMenuBind)
+               }
+               this._onLostFocus = null
+             }
+             this._altKey = !1, this._ctrlKey = !1, this._metaKey = !1, this._shiftKey = !1, this._buttonsPressed = 0, this._currentMousePointerIdDown = -1
```

#### 169. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2460-L2482` → after: `L2596-L2597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2596-L2597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2596-L2597) · [Before (L2460-L2482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L2460-L2482)

```diff
-           Fw += Uw + "\n"
-         }
-         for (const Dw of this.children) Fw += Dw.process(ww, Pw, Uw);
-         return this.additionalDefineKey && (ww[this.additionalDefineKey] = this.additionalDefineValue || "true", Uw[this.additionalDefineKey] = ww[this.additionalDefineKey]), Fw
-       }
-     }
-     class Dw {
-       constructor() {
-         this._lines = []
-       }
-       get currentLine() {
-         return this._lines[this.lineIndex]
-       }
-       get canRead() {
-         return this.lineIndex < this._lines.length - 1
-       }
- ... (7 more removed lines; see GitHub link above)
+           getClassName() {
+             return "BaseCameraPointersInput"
```

#### 170. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2484-L2488` → after: `L2599-L2600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2599-L2600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2599-L2600) · [Before (L2484-L2488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L2484-L2488)

```diff
-           const ww = Pw.trim();
-           if (!ww) continue;
-           if (ww.startsWith("//")) {
-             this._lines.push(Pw);
-             continue
+           getSimpleName() {
+             return "pointers"
```

#### 171. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2490-L2498` → after: `L2602-L2606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2602-L2606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2602-L2606) · [Before (L2490-L2498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L2490-L2498)

```diff
-           const Uw = ww.indexOf(";");
-           if (-1 === Uw) this._lines.push(ww);
-           else if (Uw === ww.length - 1) ww.length > 1 && this._lines.push(ww);
-           else {
-             const ww = Pw.split(";");
-             for (let Pw = 0; Pw < ww.length; Pw++) {
-               let Uw = ww[Pw];
-               Uw && (Uw = Uw.trim(), Uw && this._lines.push(Uw + (Pw !== ww.length - 1 ? ";" : "")))
-             }
+           onDoubleTap(OO, DO) {}
+           onTouch(OO, DO, MO) {}
+           onMultiTouch(OO, DO, MO, TO, SO, HO) {}
+           onContextMenu(OO) {
+             OO.preventDefault()
```

#### 172. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2500-L2761` → after: `L2608-L2622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2608-L2622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2608-L2622) · [Before (L2500-L2761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L2500-L2761)

```diff
-         }
-       }
-     }
-     class uw extends Fw {
-       process(ww, Pw, Uw) {
-         for (let Fw = 0; Fw < this.children.length; Fw++) {
-           const Dw = this.children[Fw];
-           if (Dw.isValid(ww)) return Dw.process(ww, Pw, Uw)
-         }
-         return ""
-       }
-     }
-     class jw extends Fw {
-       isValid(ww) {
-         return this.testExpression.isTrue(ww)
-       }
- ... (246 more removed lines; see GitHub link above)
+           onButtonDown(OO) {}
+           onButtonUp(OO) {}
+           onLostFocus() {}
+         }, (() => {
+           const IO = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+           DO = [(0, HO.J)()], (0, SO.j)(null, null, DO, {
+             kind: "field",
+             name: "buttons",
+             static: !1,
+             private: !1,
+             access: {
+               has: OO => "buttons" in OO,
+               get: OO => OO.buttons,
+               set: (OO, DO) => {
+                 OO.buttons = DO
```

#### 173. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2763-L2764` → after: `L2624-L2645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2624-L2645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2624-L2645) · [Before (L2763-L2764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L2763-L2764)

```diff
-             }
-             continue
+             },
+             metadata: IO
+           }, MO, TO), IO && Object.defineProperty(OO, Symbol.metadata, {
+             enumerable: !0,
+             configurable: !0,
+             writable: !0,
+             value: IO
+           })
+         })(), OO
+       })(),
+       sO = (() => {
+         var OO;
+         let DO, MO, TO, IO = UO,
+           uO = [],
+           kO = [],
+           aO = [],
+ ... (6 more added lines; see GitHub link above)
```

#### 174. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2766-L2812` → after: `L2647-L2650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2647-L2650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2647-L2650) · [Before (L2766-L2812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L2766-L2812)

```diff
-         }
-         const jw = new Fw;
-         if (jw.line = Dw, Pw.children.push(jw), "#" === Dw[0] && "d" === Dw[1]) {
-           const ww = Dw.replace(";", "").split(" ");
-           jw.additionalDefineKey = ww[1], 3 === ww.length && (jw.additionalDefineValue = ww[2])
-         }
-       }
-       return !1
-     }
- 
-     function fw(ww, Pw, Uw, uw) {
-       const jw = new Fw,
-         pw = new Dw;
-       return pw.lineIndex = -1, pw.lines = ww.split("\n"), mw(pw, jw, uw), jw.process(Pw, Uw, uw)
-     }
- 
- ... (31 more removed lines; see GitHub link above)
+           _computePinchZoom(OO, DO) {}
+           _computeMultiTouchPanning(OO, DO) {}
+           onMultiTouch(OO, DO, MO, TO, SO, HO) {
+             0 === MO && null === SO || 0 === TO && null === HO || (this.multiTouchPanAndZoom ? (this._computePinchZoom(MO, TO), this._computeMultiTouchPanning(SO, HO)) : this.multiTouchPanning && this.pinchZoom ? (this._twoFingerActivityCount++, this._isPinching || this._shouldSt … [truncated]
```

#### 175. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2814-L2823` → after: `L2652-L2653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2652-L2653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2652-L2653) · [Before (L2814-L2823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L2814-L2823)

```diff
-           if (pw[4]) {
-             const ww = pw[5];
-             if (-1 !== ww.indexOf("..")) {
-               const Fw = ww.split(".."),
-                 Dw = parseInt(Fw[0]);
-               let uw = parseInt(Fw[1]),
-                 jw = Uw.slice(0);
-               Uw = "", isNaN(uw) && (uw = Pw.indexParameters[Fw[1]]);
-               for (let ww = Dw; ww < uw; ww++) Pw.supportsUniformBuffers || (jw = jw.replace(Ww, ((ww, Pw) => Pw + "{X}"))), Uw += jw.replace(nw, ww.toString()) + "\n"
-             } else Pw.supportsUniformBuffers || (Uw = Uw.replace(Ww, ((ww, Pw) => Pw + "{X}"))), Uw = Uw.replace(nw, ww)
+           onButtonUp(OO) {
+             this._twoFingerActivityCount = 0, this._isPinching = !1
```

#### 176. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2825-L2829` → after: `L2655-L2656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2655-L2656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2655-L2656) · [Before (L2825-L2829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L2825-L2829)

```diff
-           const Fw = [];
-           for (const ww of Dw) {
-             const Pw = ww.split(pw[0]);
-             for (let ww = 0; ww < Pw.length - 1; ww++) Fw.push(Pw[ww]), Fw.push(Uw);
-             Fw.push(Pw[Pw.length - 1])
+           onLostFocus() {
+             this._twoFingerActivityCount = 0, this._isPinching = !1
```

#### 177. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2831-L26390` → after: `L2658-L2669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2658-L2669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2658-L2669) · [Before (L2831-L26390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L2831-L26390)

```diff
-           Dw = Fw, uw = uw || Uw.indexOf("#include<") >= 0 || Uw.indexOf("#include <") >= 0
-         }
-       }
-       sw.length = 0;
-       const jw = Dw.join("");
-       uw ? zw(jw.toString(), Pw, Uw) : Uw(jw)
-     }
-     const Yw = {
-       loadFile: (ww, Pw, Uw, Fw, Dw, uw) => {
-         throw (0, ew.k)("FileTools")
-       }
-     }
-   },
-   43032: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       d: () => Fw
- ... (23544 more removed lines; see GitHub link above)
+         }, (() => {
+           const zO = "function" === typeof Symbol && Symbol.metadata ? Object.create(IO[Symbol.metadata] ?? null) : void 0;
+           DO = [(0, HO.J)()], MO = [(0, HO.J)()], TO = [(0, HO.J)()], (0, SO.j)(null, null, DO, {
+             kind: "field",
+             name: "pinchZoom",
+             static: !1,
+             private: !1,
+             access: {
+               has: OO => "pinchZoom" in OO,
+               get: OO => OO.pinchZoom,
+               set: (OO, DO) => {
+                 OO.pinchZoom = DO
```

#### 178. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26392-L26766` → after: `L2671-L2682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2671-L2682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2671-L2682) · [Before (L26392-L26766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L26392-L26766)

```diff
-             }
-             Fw.executeNext()
-           }), uw)
-         }), Fw)
-       }
-     }
-   },
-   43099: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       b: () => uw,
-       e: () => Dw
-     });
-     const Fw = {};
- 
-     function Dw(ww, Pw) {
-       Fw[ww] = Pw
- ... (359 more removed lines; see GitHub link above)
+             },
+             metadata: zO
+           }, uO, kO), (0, SO.j)(null, null, MO, {
+             kind: "field",
+             name: "multiTouchPanning",
+             static: !1,
+             private: !1,
+             access: {
+               has: OO => "multiTouchPanning" in OO,
+               get: OO => OO.multiTouchPanning,
+               set: (OO, DO) => {
+                 OO.multiTouchPanning = DO
```

#### 179. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26768-L27018` → after: `L2684-L2735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2684-L2735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2684-L2735) · [Before (L26768-L27018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L26768-L27018)

```diff
-               const uw = Dw;
-               Dw = Fw, Fw = uw
-             }
-             if (Fw !== ww)
-               for (let Uw = 0; Uw < Pw; Uw++) ww[Uw] = Fw[Uw]
-           } finally {
-             uw.fill(void 0, 0, Pw)
-           }
-         }
-       }
-       static defaultTransparentSortCompare(ww, Pw) {
-         return ww._alphaIndex > Pw._alphaIndex ? 1 : ww._alphaIndex < Pw._alphaIndex ? -1 : Lw.backToFrontSortCompare(ww, Pw)
-       }
-       static backToFrontSortCompare(ww, Pw) {
-         return ww._distanceToCamera < Pw._distanceToCamera ? 1 : ww._distanceToCamera > Pw._distanceToCamera ? -1 : 0
-       }
- ... (235 more removed lines; see GitHub link above)
+             },
+             metadata: zO
+           }, aO, QO), (0, SO.j)(null, null, TO, {
+             kind: "field",
+             name: "multiTouchPanAndZoom",
+             static: !1,
+             private: !1,
+             access: {
+               has: OO => "multiTouchPanAndZoom" in OO,
+               get: OO => OO.multiTouchPanAndZoom,
+               set: (OO, DO) => {
+                 OO.multiTouchPanAndZoom = DO
+               }
+             },
+             metadata: zO
+           }, LO, gO), zO && Object.defineProperty(OO, Symbol.metadata, {
+ ... (36 more added lines; see GitHub link above)
```

#### 180. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27020-L27026` → after: `L2737-L2758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2737-L2758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2737-L2758) · [Before (L27020-L27026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L27020-L27026)

```diff
-           return this._isBlendFunctionParametersDirty && (ww.blendFuncSeparate(this._blendFunctionParameters[0], this._blendFunctionParameters[1], this._blendFunctionParameters[2], this._blendFunctionParameters[3]), this._isBlendFunctionParametersDirty = !1), void(this._isBlendEq … [truncated]
-         }
-         const Fw = ww;
-         if (this._isAlphaBlendDirty) {
-           for (let Dw = 0; Dw < Pw; Dw++) {
-             const Pw = Dw < this._numTargetEnabled ? Dw : 0;
-             this._alphaBlend[Pw] && 0 === (Uw & 1 << Dw) ? Fw.enableIndexed(ww.BLEND, Dw) : Fw.disableIndexed(ww.BLEND, Dw)
+           getClassName() {
+             return "ArcRotateCameraPointersInput"
+           }
+           _computeMultiTouchPanning(OO, DO) {
+             if (OO && DO) {
+               const MO = DO.x - OO.x,
+                 TO = DO.y - OO.y,
+                 SO = this.camera.movement.input.getEntry("pointer", "pan"),
+                 HO = SO?.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
+               0 !== HO && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -MO * HO, this.camera.movement.panAccumulatedPixels.y += TO * HO)
+             }
+           }
+           _computePinchZoom(DO, MO) {
+             const TO = this.camera.radius || OO.MinimumRadiusForPinch;
+             if (this.useNaturalPinchZoom) this.camera.radius = TO * Math.sqrt(DO) / Math.sqrt(MO);
+             else if (this.pinchDeltaPercentage) {
+ ... (6 more added lines; see GitHub link above)
```

#### 181. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27028-L27033` → after: `L2760-L2770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2760-L2770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2760-L2770) · [Before (L27028-L27033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L27028-L27033)

```diff
-           this._isAlphaBlendDirty = !1
-         }
-         if (this._isBlendFunctionParametersDirty) {
-           for (let ww = 0; ww < Pw; ww++) {
-             const Pw = ww < this._numTargetEnabled ? 4 * ww : 0;
-             Fw.blendFuncSeparateIndexed(ww, this._blendFunctionParameters[Pw + 0], this._blendFunctionParameters[Pw + 1], this._blendFunctionParameters[Pw + 2], this._blendFunctionParameters[Pw + 3])
+           onTouch(OO, DO, MO) {
+             const TO = this._activeEntry ?? (this.camera.Dp().isPointerLock ? this.camera.movement.input.resolveInteraction("pointer", this._pointerLockConditions) : null);
+             if (TO)
+               if ("pan" === TO.interaction) {
+                 const OO = TO.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
+                 0 !== OO && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -DO * OO, this.camera.movement.panAccumulatedPixels.y += MO * OO)
+               } else if ("rotate" === TO.interaction) {
+               const OO = TO.mq ?? TO.sensitivity ?? 1 / this.angularSensibilityX,
+                 SO = TO.Fq ?? TO.sensitivity ?? 1 / this.angularSensibilityY;
+               this.camera.movement.activeInput = !0, this.camera.movement.rotationAccumulatedPixels.x += -DO * OO, this.camera.movement.rotationAccumulatedPixels.y += -MO * SO
+             }
```

#### 182. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27035-L27040` → after: `L2772-L2773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2772-L2773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2772-L2773) · [Before (L27035-L27040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L27035-L27040)

```diff
-           this._isBlendFunctionParametersDirty = !1
-         }
-         if (this._isBlendEquationParametersDirty) {
-           for (let ww = 0; ww < Pw; ww++) {
-             const Pw = ww < this._numTargetEnabled ? 2 * ww : 0;
-             Fw.blendEquationSeparateIndexed(ww, this._blendEquationParameters[Pw + 0], this._blendEquationParameters[Pw + 1])
+           onDoubleTap() {
+             this.camera.useInputToRestoreState && this.camera.restoreState()
```

#### 183. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27042-L27137` → after: `L2775-L2889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2775-L2889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2775-L2889) · [Before (L27042-L27137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L27042-L27137)

```diff
-           this._isBlendEquationParametersDirty = !1
-         }
-       }
-       setAlphaMode(ww, Pw) {
-         let Uw = 32774;
-         switch (ww) {
-           case 0:
-             break;
-           case 7:
-             this.setAlphaBlendFunctionParameters(1, 771, 1, 1, Pw);
-             break;
-           case 8:
-           case 14:
-             this.setAlphaBlendFunctionParameters(1, 771, 1, 771, Pw);
-             break;
-           case 2:
- ... (80 more removed lines; see GitHub link above)
+           onMultiTouch(OO, DO, MO, TO, SO, HO) {
+             this._shouldStartPinchZoom = this._twoFingerActivityCount < 20 && Math.abs(Math.sqrt(TO) - Math.sqrt(MO)) > this.camera.pinchToPanMaxDistance, super.onMultiTouch(OO, DO, MO, TO, SO, HO)
+           }
+           onButtonDown(OO) {
+             this._pointerConditions.button = OO.button, this._pointerModifiers.ctrl = OO.ctrlKey, this._pointerModifiers.alt = OO.altKey, this._pointerModifiers.shift = OO.shiftKey, this._activeEntry = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditio … [truncated]
+           }
+           onButtonUp(OO) {
+             this._activeEntry = null, super.onButtonUp(OO)
+           }
+           onLostFocus() {
+             this._activeEntry = null, super.onLostFocus()
+           }
+         }, (() => {
+           const sO = "function" === typeof Symbol && Symbol.metadata ? Object.create(QO[Symbol.metadata] ?? null) : void 0;
+           DO = [(0, HO.J)()], MO = [(0, HO.J)()], TO = [(0, HO.J)()], IO = [(0, HO.J)()], uO = [(0, HO.J)()], kO = [(0, HO.J)()], aO = [(0, HO.J)()], (0, SO.j)(null, null, DO, {
+             kind: "field",
+ ... (99 more added lines; see GitHub link above)
```

#### 184. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27140` → after: `L2892-L2903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2892-L2903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2892-L2903) · [Before (L27140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L27140)

```diff
-       let Pw, Uw, tw, ew, Qw, hw = [],
+       let DO, MO, TO, IO, kO, aO, QO, LO, gO, zO, EO, PO = [],
+         xO = [],
+         XO = [],
+         pO = [],
+         wO = [],
+         CO = [],
+         ZO = [],
+         UO = [],
+         sO = [],
+         AO = [],
+         jO = [],
+         eO = [],
```

#### 185. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27151-L27197` → after: `L2914-L2942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2914-L2942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2914-L2942) · [Before (L27151-L27197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L27151-L27197)

```diff
-         static AddNodeConstructor(ww, Pw) {
-           this._NodeConstructors[ww] = Pw
-         }
-         static Construct(ww, Pw, Uw, Fw) {
-           const Dw = this._NodeConstructors[ww];
-           return Dw ? Dw(Pw, Uw, Fw) : null
-         }
-         set accessibilityTag(ww) {
-           this._accessibilityTag = ww, this.onAccessibilityTagChangedObservable.notifyObservers(ww)
-         }
-         get accessibilityTag() {
-           return this._accessibilityTag
-         }
-         get doNotSerialize() {
-           return !!this._nodeDataStorage._doNotSerialize || !!this._parentNode && this._parentNode.doNotSerialize
-         }
- ... (31 more removed lines; see GitHub link above)
+         constructor() {
+           this.camera = (0, SO.m)(this, PO), this.keysUp = (0, SO.m)(this, xO, [38]), this.keysDown = ((0, SO.m)(this, XO), (0, SO.m)(this, pO, [40])), this.keysLeft = ((0, SO.m)(this, wO), (0, SO.m)(this, CO, [37])), this.keysRight = ((0, SO.m)(this, ZO), (0, SO.m)(this, UO, [39 … [truncated]
+             ctrl: !1,
+             alt: !1
+           }, this._keyboardConditions = {
+             modifiers: this._keyboardModifiers
+           }, this._rotateDirection = new uO.m, this._panDirection = new uO.m
+         }
+         get useAltToZoom() {
+           return this._useAltToZoom
+         }
+         set useAltToZoom(OO) {
+           this._useAltToZoom = OO, this._applyUseAltToZoomToInputMap()
+         }
+         _applyUseAltToZoomToInputMap() {
+           if (!this.camera?.movement) return;
+ ... (13 more added lines; see GitHub link above)
```

#### 186. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27199-L27200` → after: `L2944-L2958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2944-L2958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2944-L2958) · [Before (L27199-L27200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L27199-L27200)

```diff
-         _addToSceneRootNodes() {
-           -1 === this._nodeDataStorage._sceneRootNodesIndex && (this._nodeDataStorage._sceneRootNodesIndex = this._scene.rootNodes.length, this._scene.rootNodes.push(this))
+         attachControl(OO) {
+           OO = KO.f.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.iG(), this._engine = this._scene.Dp(), this._applyUseAltToZoomToInputMap(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
+             this._keys.length = 0
+           })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((DO => {
+             const MO = DO.event;
+             if (!MO.metaKey)
+               if (DO.type === RO.d.KEYDOWN) {
+                 if (this._ctrlPressed = MO.ctrlKey, this._altPressed = MO.altKey, -1 !== this.keysUp.indexOf(MO.keyCode) || -1 !== this.keysDown.indexOf(MO.keyCode) || -1 !== this.keysLeft.indexOf(MO.keyCode) || -1 !== this.keysRight.indexOf(MO.keyCode) || -1 !== this.keysReset.i … [truncated]
+                   -1 === this._keys.indexOf(MO.keyCode) && this._keys.push(MO.keyCode), MO.preventDefault && (OO || MO.preventDefault())
+                 }
+               } else if (-1 !== this.keysUp.indexOf(MO.keyCode) || -1 !== this.keysDown.indexOf(MO.keyCode) || -1 !== this.keysLeft.indexOf(MO.keyCode) || -1 !== this.keysRight.indexOf(MO.keyCode) || -1 !== this.keysReset.indexOf(MO.keyCode) || -1 !== this.keysZoomIn.indexOf(MO.k … [truncated]
+               const DO = this._keys.indexOf(MO.keyCode);
+               DO >= 0 && this._keys.splice(DO, 1), MO.preventDefault && (OO || MO.preventDefault())
+             }
+           })))
```

#### 187. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27202-L27206` → after: `L2960-L2983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2960-L2983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2960-L2983) · [Before (L27202-L27206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L27202-L27206)

```diff
-         _removeFromSceneRootNodes() {
-           if (-1 !== this._nodeDataStorage._sceneRootNodesIndex) {
-             const ww = this._scene.rootNodes,
-               Pw = ww.length - 1;
-             ww[this._nodeDataStorage._sceneRootNodesIndex] = ww[Pw], ww[this._nodeDataStorage._sceneRootNodesIndex]._nodeDataStorage._sceneRootNodesIndex = this._nodeDataStorage._sceneRootNodesIndex, this._scene.rootNodes.pop(), this._nodeDataStorage._sceneRootNodesIndex = -1
+         detachControl() {
+           this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserv … [truncated]
+         }
+         checkInputs() {
+           if (this._onKeyboardObserver) {
+             const OO = this.camera,
+               DO = OO.movement.input;
+             this._keyboardModifiers.ctrl = this._ctrlPressed, this._keyboardModifiers.alt = this._altPressed;
+             const MO = this._rotateDirection.set(0, 0),
+               TO = this._panDirection.set(0, 0);
+             let SO = 0,
+               HO = 0;
+             for (let IO = 0; IO < this._keys.length; IO++) {
+               const uO = this._keys[IO];
+               if (this._keyboardConditions.key = uO, -1 === this.keysReset.indexOf(uO)) {
+                 const OO = DO.resolveInteraction("keyboard", this._keyboardConditions);
+ ... (8 more added lines; see GitHub link above)
```

#### 188. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27216-L27222` → after: `L2987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2987) · [Before (L27216-L27222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L27216-L27222)

```diff
-           return "Node"
-         }
-         set onDispose(ww) {
-           this._onDisposeObserver && this.u6.remove(this._onDisposeObserver), this._onDisposeObserver = this.u6.add(ww)
-         }
-         get onEnabledStateChangedObservable() {
-           return this._nodeDataStorage._onEnabledStateChangedObservable
+           return "ArcRotateCameraKeyboardMoveInput"
```

#### 189. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27224-L27226` → after: `L2989-L2990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2989-L2990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2989-L2990) · [Before (L27224-L27226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L27224-L27226)

```diff
-         get onEffectiveEnabledStateChangedObservable() {
-           var ww;
-           return (ww = this._nodeDataStorage)._onEffectiveEnabledStateChangedObservable ?? (ww._onEffectiveEnabledStateChangedObservable = new jw.c)
+         getSimpleName() {
+           return "keyboard"
```

#### 190. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27228-L27332` → after: `L2992-L3013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2992-L3013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L2992-L3013) · [Before (L27228-L27332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L27228-L27332)

```diff
-         get onClonedObservable() {
-           return this._nodeDataStorage._onClonedObservable
-         }
-         constructor(ww) {
-           let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-             Uw = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-           this._isDirty = !1, this._nodeDataStorage = new Kw, this.name = (0, Fw.h)(this, hw, void 0), this.id = ((0, Fw.h)(this, Ew), (0, Fw.h)(this, Zw, void 0)), this.uniqueId = ((0, Fw.h)(this, gw), (0, Fw.h)(this, Ww, void 0)), this.state = ((0, Fw.h)(this, nw), (0, Fw.h)(th … [truncated]
-         }
-         K4() {
-           return this._scene
-         }
-         jW() {
-           return this._scene.jW()
-         }
-         addBehavior(ww) {
-           let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
- ... (89 more removed lines; see GitHub link above)
+       }, (() => {
+         const uO = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+         DO = [(0, HO.J)()], MO = [(0, HO.J)()], TO = [(0, HO.J)()], IO = [(0, HO.J)()], kO = [(0, HO.J)()], aO = [(0, HO.J)()], QO = [(0, HO.J)()], LO = [(0, HO.J)()], gO = [(0, HO.J)()], zO = [(0, HO.J)()], EO = [(0, HO.J)()], (0, SO.j)(OO, null, EO, {
+           kind: "getter",
+           name: "useAltToZoom",
+           static: !1,
+           private: !1,
+           access: {
+             has: OO => "useAltToZoom" in OO,
+             get: OO => OO.useAltToZoom
+           },
+           metadata: uO
+         }, null, PO), (0, SO.j)(null, null, DO, {
+           kind: "field",
+           name: "keysUp",
+           static: !1,
+ ... (6 more added lines; see GitHub link above)
```

#### 191. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27334-L27377` → after: `L3015-L3026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3015-L3026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3015-L3026) · [Before (L27334-L27377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L27334-L27377)

```diff
-         }
-         getDescendants(ww, Pw) {
-           const Uw = [];
-           return this._getDescendants(Uw, ww, Pw), Uw
-         }
-         getChildMeshes(ww, Pw) {
-           const Uw = [];
-           return this._getDescendants(Uw, ww, (ww => (!Pw || Pw(ww)) && void 0 !== ww.cullingStrategy)), Uw
-         }
-         getChildren(ww) {
-           let Pw = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-           return this.getDescendants(Pw, ww)
-         }
-         _setReady(ww) {
-           ww !== this._nodeDataStorage._isReady && (ww ? (this.onReady && this.onReady(this), this._nodeDataStorage._isReady = !0) : this._nodeDataStorage._isReady = !1)
-         }
- ... (28 more removed lines; see GitHub link above)
+           },
+           metadata: uO
+         }, xO, XO), (0, SO.j)(null, null, MO, {
+           kind: "field",
+           name: "keysDown",
+           static: !1,
+           private: !1,
+           access: {
+             has: OO => "keysDown" in OO,
+             get: OO => OO.keysDown,
+             set: (OO, DO) => {
+               OO.keysDown = DO
```

#### 192. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27379-L27419` → after: `L3028-L3039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3028-L3039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3028-L3039) · [Before (L27379-L27419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L27379-L27419)

```diff
-           }
-           return Dw
-         }
-         getAnimationRanges() {
-           const ww = [];
-           let Pw;
-           for (Pw in this._ranges) ww.push(this._ranges[Pw]);
-           return ww
-         }
-         beginAnimation(ww, Pw, Uw, Fw) {
-           const Dw = this.getAnimationRange(ww);
-           return Dw ? this._scene.beginAnimation(this, Dw.from, Dw.to, Pw, Uw, Fw) : null
-         }
-         serializeAnimationRanges() {
-           const ww = [];
-           for (const Pw in this._ranges) {
- ... (25 more removed lines; see GitHub link above)
+           },
+           metadata: uO
+         }, pO, wO), (0, SO.j)(null, null, TO, {
+           kind: "field",
+           name: "keysLeft",
+           static: !1,
+           private: !1,
+           access: {
+             has: OO => "keysLeft" in OO,
+             get: OO => OO.keysLeft,
+             set: (OO, DO) => {
+               OO.keysLeft = DO
```

#### 193. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27421-L27440` → after: `L3041-L3065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3041-L3065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3041-L3065) · [Before (L27421-L27440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L27421-L27440)

```diff
-         }
-         getHierarchyBoundingVectors() {
-           let ww, Pw, Uw = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
-             Fw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-           this.K4().incrementRenderId(), this.computeWorldMatrix(!0);
-           const uw = this;
-           if (uw.W4 && uw.ZY) {
-             const Uw = uw.W4();
-             ww = Uw.boundingBox.minimumWorld.clone(), Pw = Uw.boundingBox.maximumWorld.clone()
-           } else ww = new Dw.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), Pw = new Dw.o(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
-           if (Uw) {
-             const Uw = this.getDescendants(!1);
-             for (const uw of Uw) {
-               const Uw = uw;
-               if (Uw.computeWorldMatrix(!0), Fw && !Fw(Uw)) continue;
-               if (!Uw.W4 || 0 === Uw.getTotalVertices()) continue;
- ... (4 more removed lines; see GitHub link above)
+           },
+           metadata: uO
+         }, CO, ZO), (0, SO.j)(null, null, IO, {
+           kind: "field",
+           name: "keysRight",
+           static: !1,
+           private: !1,
+           access: {
+             has: OO => "keysRight" in OO,
+             get: OO => OO.keysRight,
+             set: (OO, DO) => {
+               OO.keysRight = DO
+             }
+           },
+           metadata: uO
+         }, UO, sO), (0, SO.j)(null, null, kO, {
+ ... (9 more added lines; see GitHub link above)
```

#### 194. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27442-L27450` → after: `L3067-L3069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3067-L3069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3067-L3069) · [Before (L27442-L27450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L27442-L27450)

```diff
-           }
-           return {
-             min: ww,
-             max: Pw
-           }
-         }
-       }, (() => {
-         const Dw = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         Pw = [(0, uw.D)()], Uw = [(0, uw.D)()], tw = [(0, uw.D)()], ew = [(0, uw.D)()], Qw = [(0, uw.D)()], (0, Fw.g)(null, null, Pw, {
+           },
+           metadata: uO
+         }, AO, jO), (0, SO.j)(null, null, aO, {
```

#### 195. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27452` → after: `L3071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3071) · [Before (L27452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L27452)

```diff
-           name: "name",
+           name: "keysZoomIn",
```

#### 196. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27456-L27457` → after: `L3075-L3076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3075-L3076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3075-L3076) · [Before (L27456-L27457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L27456-L27457)

```diff
-             has: ww => "name" in ww,
-             get: ww => ww.name,
+             has: OO => "keysZoomIn" in OO,
+             get: OO => OO.keysZoomIn,
```

#### 197. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27459` → after: `L3078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3078) · [Before (L27459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L27459)

```diff
-               ww.name = Pw
+               OO.keysZoomIn = DO
```

#### 198. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27463` → after: `L3082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3082) · [Before (L27463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L27463)

```diff
-         }, hw, Ew), (0, Fw.g)(null, null, Uw, {
+         }, eO, yO), (0, SO.j)(null, null, QO, {
```

#### 199. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27465` → after: `L3084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3084) · [Before (L27465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L27465)

```diff
-           name: "id",
+           name: "keysZoomOut",
```

#### 200. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27469-L27470` → after: `L3088-L3089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3088-L3089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3088-L3089) · [Before (L27469-L27470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L27469-L27470)

```diff
-             has: ww => "id" in ww,
-             get: ww => ww.id,
+             has: OO => "keysZoomOut" in OO,
+             get: OO => OO.keysZoomOut,
```

#### 201. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27472` → after: `L3091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3091) · [Before (L27472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L27472)

```diff
-               ww.id = Pw
+               OO.keysZoomOut = DO
```

#### 202. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27476` → after: `L3095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3095) · [Before (L27476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L27476)

```diff
-         }, Zw, gw), (0, Fw.g)(null, null, tw, {
+         }, iO, YO), (0, SO.j)(null, null, LO, {
```

#### 203. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27478` → after: `L3097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3097) · [Before (L27478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L27478)

```diff
-           name: "uniqueId",
+           name: "panningSensibility",
```

#### 204. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27482-L27483` → after: `L3101-L3102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3101-L3102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3101-L3102) · [Before (L27482-L27483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L27482-L27483)

```diff
-             has: ww => "uniqueId" in ww,
-             get: ww => ww.uniqueId,
+             has: OO => "panningSensibility" in OO,
+             get: OO => OO.panningSensibility,
```

#### 205. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27485` → after: `L3104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3104) · [Before (L27485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L27485)

```diff
-               ww.uniqueId = Pw
+               OO.panningSensibility = DO
```

#### 206. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27489` → after: `L3108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3108) · [Before (L27489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L27489)

```diff
-         }, Ww, nw), (0, Fw.g)(null, null, ew, {
+         }, WO, fO), (0, SO.j)(null, null, gO, {
```

#### 207. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27491` → after: `L3110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3110) · [Before (L27491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L27491)

```diff
-           name: "state",
+           name: "zoomingSensibility",
```

#### 208. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27495-L27496` → after: `L3114-L3115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3114-L3115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3114-L3115) · [Before (L27495-L27496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L27495-L27496)

```diff
-             has: ww => "state" in ww,
-             get: ww => ww.state,
+             has: OO => "zoomingSensibility" in OO,
+             get: OO => OO.zoomingSensibility,
```

#### 209. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27498` → after: `L3117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3117) · [Before (L27498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L27498)

```diff
-               ww.state = Pw
+               OO.zoomingSensibility = DO
```

#### 210. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27502` → after: `L3121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3121) · [Before (L27502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L27502)

```diff
-         }, sw, aw), (0, Fw.g)(null, null, Qw, {
+         }, NO, lO), (0, SO.j)(null, null, zO, {
```

#### 211. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27504` → after: `L3123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3123) · [Before (L27504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L27504)

```diff
-           name: "metadata",
+           name: "angularSpeed",
```

#### 212. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27508-L27509` → after: `L3127-L3128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3127-L3128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3127-L3128) · [Before (L27508-L27509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L27508-L27509)

```diff
-             has: ww => "metadata" in ww,
-             get: ww => ww.metadata,
+             has: OO => "angularSpeed" in OO,
+             get: OO => OO.angularSpeed,
```

#### 213. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27511` → after: `L3130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3130) · [Before (L27511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L27511)

```diff
-               ww.metadata = Pw
+               OO.angularSpeed = DO
```

#### 214. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27521-L27586` → after: `L3140-L3155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3140-L3155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3140-L3155) · [Before (L27521-L27586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L27521-L27586)

```diff
-       })(), ww._AnimationRangeFactory = (ww, Pw, Uw) => {
-         throw (0, ow.k)("AnimationRange")
-       }, ww._NodeConstructors = {}, ww
-     })()
-   },
-   43190: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       c: () => Fw.f
-     });
-     var Fw = Uw(43197);
-     (0, Fw.d)()
-   },
-   43197: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       d: () => oU,
-       f: () => jU
- ... (50 more removed lines; see GitHub link above)
+       })(), OO
+     })();
+     ZO.b.ArcRotateCameraKeyboardMoveInput = jO;
+     var eO = MO(43434),
+       yO = MO(43414);
+     let iO = (() => {
+       var OO;
+       let DO, MO, TO, IO = [],
+         aO = [],
+         QO = [],
+         gO = [],
+         EO = [],
+         PO = [];
+       return OO = class {
+         constructor() {
+           this.wheelPrecision = (0, SO.m)(this, IO, 3), this.zoomToMouseLocation = ((0, SO.m)(this, aO), (0, SO.m)(this, QO, !1)), this.wheelDeltaPercentage = ((0, SO.m)(this, gO), (0, SO.m)(this, EO, 0)), this.customComputeDeltaFromMouseWheel = ((0, SO.m)(this, PO), null), this. … [truncated]
```

#### 215. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27588-L27592` → after: `L3157-L3160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3157-L3160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3157-L3160) · [Before (L27588-L27592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L27588-L27592)

```diff
-       }
-       first(ww) {
-         for (const Pw in this._data) {
-           const Uw = ww(Pw, this._data[Pw]);
-           if (Uw) return Uw
+         _computeDeltaFromMouseWheelLegacyEvent(OO, DO) {
+           let MO;
+           const TO = .01 * OO * this.wheelDeltaPercentage * DO;
+           return MO = OO > 0 ? TO / (1 + this.wheelDeltaPercentage) : TO * (1 + this.wheelDeltaPercentage), MO
```

#### 216. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27594-L27685` → after: `L3162-L3183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3162-L3183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3162-L3183) · [Before (L27594-L27685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L27594-L27685)

```diff
-         return null
-       }
-     }
-     var Lw = Uw(43142),
-       Kw = Uw(43082),
-       tw = Uw(43229),
-       ew = Uw(43246),
-       Qw = Uw(43255);
-     class hw {
-       constructor(ww, Pw, Uw, Fw, Dw, uw) {
-         this.source = ww, this.pointerX = Pw, this.pointerY = Uw, this.meshUnderPointer = Fw, this.sourceEvent = Dw, this.additionalData = uw
-       }
-       static CreateNew(ww, Pw, Uw) {
-         const Fw = ww.K4();
-         return new hw(ww, Fw.pointerX, Fw.pointerY, Fw.meshUnderPointer || ww, Pw, Uw)
-       }
- ... (76 more removed lines; see GitHub link above)
+         attachControl(OO) {
+           OO = KO.f.BackCompatCameraNoPreventDefault(arguments), this._wheel = DO => {
+             if (DO.type !== LO.e.POINTERWHEEL) return;
+             const MO = DO.event;
+             let TO;
+             const SO = MO.deltaMode === yO.b.DOM_DELTA_LINE ? 40 : 1,
+               HO = -MO.deltaY * SO;
+             if (this.customComputeDeltaFromMouseWheel) TO = this.customComputeDeltaFromMouseWheel(HO, this, MO);
+             else if (this.wheelDeltaPercentage) {
+               if (TO = this._computeDeltaFromMouseWheelLegacyEvent(HO, this.camera.radius), TO > 0) {
+                 const OO = this.zoomToMouseLocation ? this._zoomToMouseRadiusOffset : this.camera.inertialRadiusOffset;
+                 let DO = this.camera.radius,
+                   MO = OO + TO;
+                 for (let TO = 0; TO < 20 && !(DO <= MO) && !(Math.abs(MO * this.camera.inertia) < .001); TO++) DO -= MO, MO *= this.camera.inertia;
+                 DO = (0, kO.e)(DO, 0, Number.MAX_VALUE), TO = this._computeDeltaFromMouseWheelLegacyEvent(HO, DO)
+               }
+ ... (6 more added lines; see GitHub link above)
```

#### 217. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27687-L27704` → after: `L3185-L3186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3185-L3186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3185-L3186) · [Before (L27687-L27704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L27687-L27704)

```diff
-       }
-       static _CreatePointerEvent(ww, Pw, Uw, Fw, Dw, uw, jw) {
-         const pw = this._CreateMouseEvent(ww, Pw, Uw, Fw, Dw, uw);
-         ww === dw.Mouse ? (pw.deviceType = dw.Mouse, pw.pointerId = 1, pw.pointerType = "mouse") : (pw.deviceType = dw.Touch, pw.pointerId = jw ?? Pw, pw.pointerType = "touch");
-         let ow = 0;
-         return ow += Dw.pollInput(ww, Pw, Hw.LeftClick), ow += 2 * Dw.pollInput(ww, Pw, Hw.RightClick), ow += 4 * Dw.pollInput(ww, Pw, Hw.MiddleClick), pw.buttons = ow, Uw === Hw.Move ? pw.type = "pointermove" : Uw >= Hw.LeftClick && Uw <= Hw.RightClick && (pw.type = 1 === Fw ? " … [truncated]
-       }
-       static _CreateWheelEvent(ww, Pw, Uw, Fw, Dw, uw) {
-         const jw = this._CreateMouseEvent(ww, Pw, Uw, Fw, Dw, uw);
-         switch (jw.pointerId = 1, jw.type = "wheel", jw.deltaMode = Yw.b.DOM_DELTA_PIXEL, jw.deltaX = 0, jw.deltaY = 0, jw.deltaZ = 0, Uw) {
-           case Hw.MouseWheelX:
-             jw.deltaX = Fw;
-             break;
-           case Hw.MouseWheelY:
-             jw.deltaY = Fw;
-             break;
- ... (2 more removed lines; see GitHub link above)
+         detachControl() {
+           this._observer && (this.camera.iG()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null)
```

#### 218. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27706-L27753` → after: `L3188-L3195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3188-L3195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3188-L3195) · [Before (L27706-L27753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L27706-L27753)

```diff
-         return jw
-       }
-       static _CreateMouseEvent(ww, Pw, Uw, Fw, Dw, uw) {
-         const jw = this._CreateEvent(uw),
-           pw = Dw.pollInput(ww, Pw, Hw.Horizontal),
-           ow = Dw.pollInput(ww, Pw, Hw.Vertical);
-         return uw ? (jw.movementX = 0, jw.movementY = 0, jw.offsetX = jw.movementX - uw.getBoundingClientRect().x, jw.offsetY = jw.movementY - uw.getBoundingClientRect().y) : (jw.movementX = Dw.pollInput(ww, Pw, 10), jw.movementY = Dw.pollInput(ww, Pw, 11), jw.offsetX = 0, jw.off … [truncated]
-       }
-       static _CreateKeyboardEvent(ww, Pw, Uw, Fw) {
-         const Dw = this._CreateEvent(Fw);
-         return this._CheckNonCharacterKeys(Dw, Uw), Dw.deviceType = dw.Keyboard, Dw.deviceSlot = 0, Dw.inputIndex = ww, Dw.type = 1 === Pw ? "keydown" : "keyup", Dw.key = String.fromCharCode(ww), Dw.keyCode = ww, Dw
-       }
-       static _CheckNonCharacterKeys(ww, Pw) {
-         const Uw = Pw.isDeviceAvailable(dw.Keyboard),
-           Fw = Uw && 1 === Pw.pollInput(dw.Keyboard, 0, 18),
-           Dw = Uw && 1 === Pw.pollInput(dw.Keyboard, 0, 17),
- ... (32 more removed lines; see GitHub link above)
+         checkInputs() {
+           if (!this.zoomToMouseLocation) return;
+           const OO = this.camera;
+           if (Math.abs(this._zoomToMouseRadiusOffset) + this._inertialPanning.lengthSquared() + Math.abs(OO.inertialAlphaOffset) + Math.abs(OO.inertialBetaOffset) + Math.abs(OO.inertialRadiusOffset)) {
+             this._updateHitPlane(), OO.target.addInPlace(this._inertialPanning), OO.radius -= this._zoomToMouseRadiusOffset;
+             const DO = OO.movement.getFrameIndependentDecay(OO.inertia);
+             this._inertialPanning.scaleInPlace(DO), this._zoomToMouseRadiusOffset *= DO, this._zeroIfClose(this._inertialPanning), Math.abs(this._zoomToMouseRadiusOffset) < zO.b && (this._zoomToMouseRadiusOffset = 0)
+           }
```

#### 219. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27755-L27789` → after: `L3197-L3198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3197-L3198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3197-L3198) · [Before (L27755-L27789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L27755-L27789)

```diff
-       }
-     }
-     const kw = Object.keys(Hw).length / 2;
-     class xw {
-       constructor(ww, Pw, Uw, Dw) {
-         this._inputs = [], this._keyboardActive = !1, this._pointerActive = !1, this._usingSafari = Fw.f.IsSafari(), this._usingMacOs = (0, nw.g)() && /(Mac|iPhone|iPod|iPad)/i.test(navigator.platform), this._keyboardDownEvent = ww => {}, this._keyboardUpEvent = ww => {}, this._k … [truncated]
-           this._enableEvents()
-         })
-       }
-       pollInput(ww, Pw, Uw) {
-         const Dw = this._inputs[ww][Pw];
-         if (!Dw) throw `Unable to find device ${dw[ww]}`;
-         ww >= dw.DualShock && ww <= dw.DualSense && this._updateDevice(ww, Pw, Uw);
-         const uw = Dw[Uw];
-         if (void 0 === uw) throw `Unable to find input ${Uw} for device ${dw[ww]} in slot ${Pw}`;
-         return Uw === Hw.Move && Fw.f.Warn("Unable to provide information for PointerInput.Move.  Try using PointerInput.Horizontal or PointerInput.Vertical for move data."), uw
- ... (19 more removed lines; see GitHub link above)
+         getClassName() {
+           return "ArcRotateCameraMouseWheelInput"
```

#### 220. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27791-L27798` → after: `L3200-L3231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3200-L3231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3200-L3231) · [Before (L27791-L27798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L27791-L27798)

```diff
-       }
-       _disableEvents() {
-         this._elementToAttachTo && (this._elementToAttachTo.removeEventListener("blur", this._keyboardBlurEvent), this._elementToAttachTo.removeEventListener("blur", this._pointerBlurEvent), this._elementToAttachTo.removeEventListener("keydown", this._keyboardDownEvent), this._el … [truncated]
-       }
-       _checkForConnectedDevices() {
-         if (navigator.getGamepads) {
-           const ww = navigator.getGamepads();
-           for (const Pw of ww) Pw && this._addGamePad(Pw)
+         getSimpleName() {
+           return "mousewheel"
+         }
+         _updateHitPlane() {
+           const OO = this.camera,
+             DO = OO.target.subtract(OO.position);
+           this._hitPlane = eO.b.FromPositionAndNormal(OO.target, DO)
+         }
+         _getPosition() {
+           const OO = this.camera,
+             DO = OO.iG(),
+             MO = DO.createPickingRay(DO.pointerX, DO.pointerY, uO.d.Identity(), OO, !1);
+           0 === OO.targetScreenOffset.x && 0 === OO.targetScreenOffset.y || (this._viewOffset.set(OO.targetScreenOffset.x, OO.targetScreenOffset.y, 0), OO.getViewMatrix().invertToRef(OO._cameraTransformMatrix), this._globalOffset = uO.p.TransformNormal(this._viewOffset, OO._camer … [truncated]
+           let TO = 0;
+           return this._hitPlane && (TO = MO.intersectsPlane(this._hitPlane) ?? 0), MO.origin.addInPlace(MO.direction.scaleInPlace(TO))
+         }
+ ... (16 more added lines; see GitHub link above)
```

#### 221. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27800` → after: `L3233-L3289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3233-L3289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3233-L3289) · [Before (L27800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L27800)

```diff
-         "function" === typeof matchMedia && matchMedia("(pointer:fine)").matches && this._addPointerDevice(dw.Mouse, 0, 0, 0)
+         _zeroIfClose(OO) {
+           Math.abs(OO.x) < zO.b && (OO.x = 0), Math.abs(OO.y) < zO.b && (OO.y = 0), Math.abs(OO.z) < zO.b && (OO.z = 0)
+         }
+       }, (() => {
+         const uO = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+         DO = [(0, HO.J)()], MO = [(0, HO.J)()], TO = [(0, HO.J)()], (0, SO.j)(null, null, DO, {
+           kind: "field",
+           name: "wheelPrecision",
+           static: !1,
+           private: !1,
+           access: {
+             has: OO => "wheelPrecision" in OO,
+             get: OO => OO.wheelPrecision,
+             set: (OO, DO) => {
+               OO.wheelPrecision = DO
+             }
+ ... (41 more added lines; see GitHub link above)
```

#### 222. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27802-L27805` → after: `L3291-L3292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3291-L3292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3291-L3292) · [Before (L27802-L27805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L27802-L27805)

```diff
-       _addGamePad(ww) {
-         const Pw = this._getGamepadDeviceType(ww.id),
-           Uw = ww.index;
-         this._gamepads = this._gamepads || new Array(ww.index + 1), this._registerDevice(Pw, Uw, ww.buttons.length + ww.axes.length), this._gamepads[Uw] = Pw
+       addMouseWheel() {
+         return this.add(new iO), this
```

#### 223. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27807-L27810` → after: `L3294-L3295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3294-L3295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3294-L3295) · [Before (L27807-L27810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L27807-L27810)

```diff
-       _addPointerDevice(ww, Pw, Uw, Fw) {
-         this._pointerActive || (this._pointerActive = !0), this._registerDevice(ww, Pw, kw);
-         const Dw = this._inputs[ww][Pw];
-         Dw[0] = Uw, Dw[1] = Fw
+       addPointers() {
+         return this.add(new AO), this
```

#### 224. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27812-L27817` → after: `L3297-L3316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3297-L3316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3297-L3316) · [Before (L27812-L27817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L27812-L27817)

```diff
-       _registerDevice(ww, Pw, Uw) {
-         if (void 0 === Pw) throw `Unable to register device ${dw[ww]} to undefined slot.`;
-         if (this._inputs[ww] || (this._inputs[ww] = {}), !this._inputs[ww][Pw]) {
-           const Fw = new Array(Uw);
-           Fw.fill(0), this._inputs[ww][Pw] = Fw, this._onDeviceConnected(ww, Pw)
-         }
+       addKeyboard() {
+         return this.add(new jO), this
+       }
+     }(YO = NO.prototype).addVRDeviceOrientation ?? (YO.addVRDeviceOrientation = (0, fO.h)("ArcRotateCameraInputsManager", "addVRDeviceOrientation")), (WO = NO.prototype).addGamepad ?? (WO.addGamepad = (0, fO.h)("ArcRotateCameraInputsManager", "addGamepad"));
+     var lO = MO(43214),
+       dO = MO(43486),
+       qO = MO(43491);
+     class hO extends dO.c {
+       constructor(OO, DO, MO) {
+         super(OO, DO, MO), this.input = new qO.b({
+           pan: (OO, DO) => {
+             this.panAccumulatedPixels.x += OO, this.panAccumulatedPixels.y += DO
+           },
+           rotate: (OO, DO) => {
+             this.rotationAccumulatedPixels.x += OO, this.rotationAccumulatedPixels.y += DO
+           },
+ ... (4 more added lines; see GitHub link above)
```

#### 225. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27819-L27820` → after: `L3318-L3356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3318-L3356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3318-L3356) · [Before (L27819-L27820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L27819-L27820)

```diff
-       _unregisterDevice(ww, Pw) {
-         this._inputs[ww][Pw] && (delete this._inputs[ww][Pw], this._onDeviceDisconnected(ww, Pw))
+       _createDefaultInputMap() {
+         return [{
+           source: "pointer",
+           button: 0,
+           modifiers: {
+             ctrl: !0
+           },
+           interaction: "pan"
+         }, {
+           source: "pointer",
+           button: 0,
+           interaction: "rotate"
+         }, {
+           source: "pointer",
+           button: 2,
+           interaction: "pan"
+ ... (23 more added lines; see GitHub link above)
```

#### 226. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27822-L27829` → after: `L3358-L3415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3358-L3415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3358-L3415) · [Before (L27822-L27829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L27822-L27829)

```diff
-       _handleKeyActions() {
-         this._keyboardDownEvent = ww => {
-           this._keyboardActive || (this._keyboardActive = !0, this._registerDevice(dw.Keyboard, 0, 255));
-           const Pw = this._inputs[dw.Keyboard][0];
-           if (Pw) {
-             Pw[ww.keyCode] = 1;
-             const Uw = ww;
-             Uw.inputIndex = ww.keyCode, this._usingMacOs && ww.metaKey && "Meta" !== ww.key && (this._metaKeys.includes(ww.keyCode) || this._metaKeys.push(ww.keyCode)), this._onInputChanged(dw.Keyboard, 0, Uw)
+     }
+ 
+     function rO(OO, DO) {
+       return isNaN(OO) ? DO : OO
+     }
+     let cO = (() => {
+         var OO;
+         let DO, MO, TO, aO, LO, gO, PO, xO, ZO, UO, sO, AO, RO, jO, eO, yO, iO, YO, WO, fO, lO, dO, qO, cO, JO, BO, mO, FO, tO = CO.d,
+           oO = [],
+           vO = [],
+           VO = [],
+           bO = [],
+           GO = [],
+           nO = [],
+           OD = [],
+           DD = [],
+ ... (42 more added lines; see GitHub link above)
```

#### 227. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27831-L27844` → after: `L3417-L3418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3417-L3418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3417-L3418) · [Before (L27831-L27844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L27831-L27844)

```diff
-         }, this._keyboardUpEvent = ww => {
-           this._keyboardActive || (this._keyboardActive = !0, this._registerDevice(dw.Keyboard, 0, 255));
-           const Pw = this._inputs[dw.Keyboard][0];
-           if (Pw) {
-             Pw[ww.keyCode] = 0;
-             const Uw = ww;
-             if (Uw.inputIndex = ww.keyCode, this._usingMacOs && "Meta" === ww.key && this._metaKeys.length > 0) {
-               for (const ww of this._metaKeys) {
-                 const Uw = Sw.CreateDeviceEvent(dw.Keyboard, 0, ww, 0, this, this._elementToAttachTo);
-                 Pw[ww] = 0, this._onInputChanged(dw.Keyboard, 0, Uw)
-               }
-               this._metaKeys.splice(0, this._metaKeys.length)
-             }
-             this._onInputChanged(dw.Keyboard, 0, Uw)
+           set target(OO) {
+             this.setTarget(OO)
```

#### 228. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27846-L27854` → after: `L3420-L3421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3420-L3421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3420-L3421) · [Before (L27846-L27854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L27846-L27854)

```diff
-         }, this._keyboardBlurEvent = () => {
-           if (this._keyboardActive) {
-             const ww = this._inputs[dw.Keyboard][0];
-             for (let Pw = 0; Pw < ww.length; Pw++)
-               if (0 !== ww[Pw]) {
-                 ww[Pw] = 0;
-                 const Uw = Sw.CreateDeviceEvent(dw.Keyboard, 0, Pw, 0, this, this._elementToAttachTo);
-                 this._onInputChanged(dw.Keyboard, 0, Uw)
-               } this._usingMacOs && this._metaKeys.splice(0, this._metaKeys.length)
+           get targetHost() {
+             return this._targetHost
```

#### 229. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27856-L27868` → after: `L3423-L3424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3423-L3424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3423-L3424) · [Before (L27856-L27868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L27856-L27868)

```diff
-         }, this._elementToAttachTo.addEventListener("keydown", this._keyboardDownEvent), this._elementToAttachTo.addEventListener("keyup", this._keyboardUpEvent), this._elementToAttachTo.addEventListener("blur", this._keyboardBlurEvent)
-       }
-       _handlePointerActions() {
-         this._maxTouchPoints = (0, nw.g)() && navigator.maxTouchPoints || 2, this._activeTouchIds || (this._activeTouchIds = new Array(this._maxTouchPoints));
-         for (let Fw = 0; Fw < this._maxTouchPoints; Fw++) this._activeTouchIds[Fw] = -1;
-         this._pointerMoveEvent = ww => {
-           const Pw = this._getPointerType(ww);
-           let Uw = Pw === dw.Mouse ? 0 : this._activeTouchIds.indexOf(ww.pointerId);
-           if (Pw === dw.Touch && -1 === Uw) {
-             if (0 === ww.buttons) return;
-             const Dw = this._activeTouchIds.indexOf(-1);
-             if (!(Dw >= 0)) return void Fw.f.Warn(`Max number of touches exceeded.  Ignoring touches in excess of ${this._maxTouchPoints}`);
-             Uw = Dw, this._activeTouchIds[Dw] = ww.pointerId, this._onDeviceConnected(Pw, Uw)
+           set targetHost(OO) {
+             OO && this.setTarget(OO)
```

#### 230. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27870-L27874` → after: `L3426-L3427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3426-L3427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3426-L3427) · [Before (L27870-L27874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L27870-L27874)

```diff
-           this._inputs[Pw] || (this._inputs[Pw] = {}), this._inputs[Pw][Uw] || this._addPointerDevice(Pw, Uw, ww.clientX, ww.clientY);
-           const Dw = this._inputs[Pw][Uw];
-           if (Dw) {
-             const Fw = ww;
-             Fw.inputIndex = Hw.Move, Dw[Hw.Horizontal] = ww.clientX, Dw[Hw.Vertical] = ww.clientY, Pw === dw.Touch && 0 === Dw[Hw.LeftClick] && (Dw[Hw.LeftClick] = 1), void 0 === ww.pointerId && (ww.pointerId = this._mouseId), this._onInputChanged(Pw, Uw, Fw), this._usingSafari | … [truncated]
+           getTarget() {
+             return this.target
```

#### 231. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27876-L27882` → after: `L3429-L3430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3429-L3430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3429-L3430) · [Before (L27876-L27882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L27876-L27882)

```diff
-         }, this._pointerDownEvent = ww => {
-           const Pw = this._getPointerType(ww);
-           let Uw = Pw === dw.Mouse ? 0 : ww.pointerId;
-           if (Pw === dw.Touch) {
-             let Pw = this._activeTouchIds.indexOf(ww.pointerId);
-             if (-1 === Pw && (Pw = this._activeTouchIds.indexOf(-1)), !(Pw >= 0)) return void Fw.f.Warn(`Max number of touches exceeded.  Ignoring touches in excess of ${this._maxTouchPoints}`);
-             Uw = Pw, this._activeTouchIds[Pw] = ww.pointerId
+           get position() {
+             return this._position
```

#### 232. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27884-L27898` → after: `L3432-L3433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3432-L3433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3432-L3433) · [Before (L27884-L27898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L27884-L27898)

```diff
-           this._inputs[Pw] || (this._inputs[Pw] = {}), this._inputs[Pw][Uw] ? Pw === dw.Touch && this._onDeviceConnected(Pw, Uw) : this._addPointerDevice(Pw, Uw, ww.clientX, ww.clientY);
-           const Dw = this._inputs[Pw][Uw];
-           if (Dw) {
-             const Fw = Dw[Hw.Horizontal],
-               jw = Dw[Hw.Vertical];
-             if (Pw === dw.Mouse) {
-               if (void 0 === ww.pointerId && (ww.pointerId = this._mouseId), !document.pointerLockElement) try {
-                 this._elementToAttachTo.setPointerCapture(this._mouseId)
-               } catch (uw) {}
-             } else if (ww.pointerId && !document.pointerLockElement) try {
-               this._elementToAttachTo.setPointerCapture(ww.pointerId)
-             } catch (uw) {}
-             Dw[Hw.Horizontal] = ww.clientX, Dw[Hw.Vertical] = ww.clientY, Dw[ww.button + 2] = 1;
-             const pw = ww;
-             pw.inputIndex = ww.button + 2, this._onInputChanged(Pw, Uw, pw), Fw === ww.clientX && jw === ww.clientY || (pw.inputIndex = Hw.Move, this._onInputChanged(Pw, Uw, pw))
+           set position(OO) {
+             this.setPosition(OO)
```

#### 233. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27900-L27905` → after: `L3435-L3436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3435-L3436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3435-L3436) · [Before (L27900-L27905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L27900-L27905)

```diff
-         }, this._pointerUpEvent = ww => {
-           const Pw = this._getPointerType(ww),
-             Uw = Pw === dw.Mouse ? 0 : this._activeTouchIds.indexOf(ww.pointerId);
-           if (Pw === dw.Touch) {
-             if (-1 === Uw) return;
-             this._activeTouchIds[Uw] = -1
+           set upVector(OO) {
+             this._upToYMatrix || (this._yToUpMatrix = new uO.d, this._upToYMatrix = new uO.d, this._upVector = uO.p.Zero()), OO.normalize(), this._upVector.lF(OO), this.setMatUp()
```

#### 234. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27907-L27915` → after: `L3438-L3439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3438-L3439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3438-L3439) · [Before (L27907-L27915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L27907-L27915)

```diff
-           const Fw = this._inputs[Pw]?.[Uw];
-           let Dw = ww.button,
-             uw = Fw && 0 !== Fw[Dw + 2];
-           if (!uw && this._isUsingFirefox && this._usingMacOs && Fw && (Dw = 2 === Dw ? 0 : 2, uw = 0 !== Fw[Dw + 2]), uw) {
-             const uw = Fw[Hw.Horizontal],
-               jw = Fw[Hw.Vertical];
-             Fw[Hw.Horizontal] = ww.clientX, Fw[Hw.Vertical] = ww.clientY, Fw[Dw + 2] = 0;
-             const pw = ww;
-             void 0 === ww.pointerId && (ww.pointerId = this._mouseId), uw === ww.clientX && jw === ww.clientY || (pw.inputIndex = Hw.Move, this._onInputChanged(Pw, Uw, pw)), pw.inputIndex = Dw + 2, Pw === dw.Mouse && this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture … [truncated]
+           get upVector() {
+             return this._upVector
```

#### 235. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27917-L27956` → after: `L3441-L3469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3441-L3469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3441-L3469) · [Before (L27917-L27956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L27917-L27956)

```diff
-         }, this._pointerCancelTouch = ww => {
-           const Pw = this._activeTouchIds.indexOf(ww);
-           if (-1 === Pw) return;
-           this._elementToAttachTo.hasPointerCapture?.(ww) && this._elementToAttachTo.releasePointerCapture(ww), this._inputs[dw.Touch][Pw][Hw.LeftClick] = 0;
-           const Uw = Sw.CreateDeviceEvent(dw.Touch, Pw, Hw.LeftClick, 0, this, this._elementToAttachTo, ww);
-           this._onInputChanged(dw.Touch, Pw, Uw), this._activeTouchIds[Pw] = -1, this._onDeviceDisconnected(dw.Touch, Pw)
-         }, this._pointerCancelEvent = ww => {
-           if ("mouse" === ww.pointerType) {
-             const ww = this._inputs[dw.Mouse][0];
-             this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) && this._elementToAttachTo.releasePointerCapture(this._mouseId);
-             for (let Pw = Hw.LeftClick; Pw <= Hw.BrowserForward; Pw++)
-               if (1 === ww[Pw]) {
-                 ww[Pw] = 0;
-                 const Uw = Sw.CreateDeviceEvent(dw.Mouse, 0, Pw, 0, this, this._elementToAttachTo);
-                 this._onInputChanged(dw.Mouse, 0, Uw)
-               }
- ... (24 more removed lines; see GitHub link above)
+           setMatUp() {
+             uO.d.RotationAlignToRef(uO.p.UpReadOnly, this._upVector, this._yToUpMatrix), uO.d.RotationAlignToRef(this._upVector, uO.p.UpReadOnly, this._upToYMatrix)
+           }
+           get inertialAlphaOffset() {
+             if (0 !== this._inertialAlphaOffset) return this._inertialAlphaOffset;
+             if (0 !== this.movement.rotationAccumulatedPixels.x) return this.movement.rotationAccumulatedPixels.x;
+             const OO = this.movement.rotationDeltaCurrentFrame.x;
+             return Math.abs(OO) < this._rotationEpsilon ? 0 : OO
+           }
+           set inertialAlphaOffset(OO) {
+             this._inertialAlphaOffset = OO, 0 === OO && this.movement.resetRotationVelocity()
+           }
+           get inertialBetaOffset() {
+             if (0 !== this._inertialBetaOffset) return this._inertialBetaOffset;
+             if (0 !== this.movement.rotationAccumulatedPixels.y) return this.movement.rotationAccumulatedPixels.y;
+             const OO = this.movement.rotationDeltaCurrentFrame.y;
+ ... (13 more added lines; see GitHub link above)
```
