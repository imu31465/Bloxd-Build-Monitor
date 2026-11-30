# Changed — Bundle Modifications Report (Part 016 / 076)

- **Updated at**: `2026-12-01T00:53 JST`
- **Part**: `16 / 76` (**294** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 015](part-015.md) · [Part 017 →](part-017.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/290.js` (1yqdn.8419f1e1 → u1vbvt.471173eb · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/290.js` (101 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1)

#### 32. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L199-L203` → after: `L725-L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L725-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L725-L735) · [Before (L199-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L199-L203)

```diff
-       static SmoothAngleChange(WW, iW) {
-         let OW = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .9;
-         const mW = this.ToRadians(WW),
-           EW = this.ToRadians(iW);
-         return this.ToDegrees(Math.atan2((1 - OW) * Math.sin(EW) + OW * Math.sin(mW), (1 - OW) * Math.cos(EW) + OW * Math.cos(mW)))
+       parseStacktrace(CC, DC) {
+         var lC;
+         let oC, aC;
+         if (null != CC.cause && (oC = this.parseStacktrace(CC.cause, DC)), "" != CC.stack && null != CC.stack) try {
+           aC = this.applyChunkIds(this.stackParser(CC.stack, CC.synthetic ? DC.skipFirstLines : 0), DC.chunkIdMap)
+         } catch (CC) {}
+         return Ea(Ea({}, CC), {}, {
+           cause: oC,
+           stack: aC,
+           errors: null === (lC = CC.errors) || void 0 === lC ? void 0 : lC.map((CC => this.parseStacktrace(CC, DC)))
+         })
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L205-L206` → after: `L737-L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L737-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L737-L738) · [Before (L205-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L205-L206)

```diff
-       static MakeArray(WW, iW) {
-         return !0 === iW || void 0 !== WW && null != WW ? Array.isArray(WW) ? WW : [WW] : null
+       applyChunkIds(CC, DC) {
+         return CC.map((CC => (CC.filename && DC && (CC.chunk_id = DC[CC.filename]), CC)))
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L208-L209` → after: `L740-L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L740-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L740-L743) · [Before (L208-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L208-L209)

```diff
-       static GetPointerPrefix(WW) {
-         return (0, NW.j)() && !window.PointerEvent ? "mouse" : "pointer"
+       applyCoercers(CC, DC) {
+         for (const lC of this.coercers)
+           if (lC.match(CC)) return lC.coerce(CC, DC);
+         return this.coerceFallback(DC)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L211-L212` → after: `L745-L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L745-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L745-L751) · [Before (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L211-L212)

```diff
-       static SetCorsBehavior(WW, iW) {
-         (0, xW.H)(WW, iW)
+       applyModifiers(CC) {
+         var DC = this;
+         return Hl((function*() {
+           let lC = CC;
+           for (const CC of DC.modifiers) lC = yield CC(lC);
+           return lC
+         }))()
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L214-L215` → after: `L753-L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L753-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L753-L785) · [Before (L214-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L214-L215)

```diff
-       static SetReferrerPolicyBehavior(WW, iW) {
-         iW.referrerPolicy = WW
+       convertToExceptionList(CC, DC) {
+         const lC = [],
+           oC = (CC, aC, PC) => {
+             var AC;
+             const KC = lC.length,
+               LC = void 0 === aC ? Ea(Ea({
+                 type: "string" == typeof DC.type && DC.type.length > 0 ? DC.type : "generic"
+               }, "boolean" == typeof DC.handled ? {
+                 handled: DC.handled
+               } : void 0 === DC.handled ? {
+                 handled: !0
+               } : {}), {}, {
+                 synthetic: "boolean" == typeof DC.synthetic ? DC.synthetic : CC.synthetic,
+                 exception_id: KC
+               }) : {
+                 type: "chained",
+ ... (17 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L217-L218` → after: `L787-L792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L787-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L787-L792) · [Before (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L217-L218)

```diff
-       static get PreprocessUrl() {
-         return xW.f.PreprocessUrl
+       buildParsingContext(CC) {
+         var DC;
+         return {
+           chunkIdMap: ja(this.stackParser),
+           skipFirstLines: null !== (DC = CC.skipFirstLines) && void 0 !== DC ? DC : 1
+         }
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L220-L221` → after: `L794-L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L794-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L794-L808) · [Before (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L220-L221)

```diff
-       static set PreprocessUrl(WW) {
-         xW.f.PreprocessUrl = WW
+       getAggregateErrors(CC) {
+         try {
+           if (el(CC)) {
+             let lC = Object.getPrototypeOf(CC);
+             for (let oC = 0; lC && 100 > oC; oC++) {
+               var DC;
+               const oC = null === (DC = Object.getOwnPropertyDescriptor(lC, "constructor")) || void 0 === DC ? void 0 : DC.value;
+               if ("function" == typeof oC && "AggregateError" === oC.name) {
+                 const DC = CC.errors;
+                 return Rl(DC) ? DC : void 0
+               }
+               lC = Object.getPrototypeOf(lC)
+             }
+           }
+         } catch (CC) {}
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L223-L224` → after: `L810-L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L810-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L810-L885) · [Before (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L223-L224)

```diff
-       static LoadImage(WW, iW, OW, mW, EW, NW) {
-         return (0, xW.s)(WW, iW, OW, mW, EW, NW)
+       buildCoercingContext(CC, DC) {
+         var lC = this;
+         let oC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
+           aC = 0,
+           PC = 0,
+           AC = !1;
+         const KC = new Set,
+           LC = [],
+           vC = {},
+           bC = function(CC, DC) {
+             let oC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+             const bC = cC(DC, oC),
+               hC = bC.apply;
+             if (bC.apply = DC => {
+                 LC.push(CC);
+                 try {
+ ... (60 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L226-L227` → after: `L887-L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L887-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L887-L965) · [Before (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L226-L227)

```diff
-       static LoadFile(WW, iW, OW, mW, EW, NW) {
-         return (0, xW.o)(WW, iW, OW, mW, EW, NW)
+     };
+     const sa = /^([a-z][a-z0-9.+-]+):/i,
+       Za = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];
+ 
+     function Ua(CC) {
+       if (!CC || "<anonymous>" === CC) return !1;
+       const DC = sa.exec(CC);
+       return !DC || Za.includes(DC[1].toLowerCase())
+     }
+ 
+     function Ta(CC, DC, lC, oC, aC) {
+       const PC = {
+         platform: CC,
+         filename: DC,
+         function: "<anonymous>" === lC ? "?" : lC,
+         in_app: Ua(DC)
+ ... (63 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L229-L237` → after: `L967-L999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L967-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L967-L999) · [Before (L229-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L229-L237)

```diff
-       static async LoadFileAsync(WW) {
-         let iW = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         return await new Promise(((OW, mW) => {
-           (0, xW.o)(WW, (WW => {
-             OW(WW)
-           }), void 0, void 0, iW, ((WW, iW) => {
-             mW(iW)
-           }))
-         }))
+     }
+ 
+     function Wa(CC, DC) {
+       const lC = DC.start + DC.length,
+         oC = fa(CC, DC);
+       oC && CC.splice(lC + oC === CC.length ? lC : DC.start, oC)
+     }
+ 
+     function ma(CC, DC) {
+       let lC = DC.start;
+       for (; lC > 0 && Va(CC[lC - 1], CC[lC - 1 + DC.length]);) lC--;
+       return DC.start - lC
+     }
+ 
+     function fa(CC, DC) {
+       const lC = DC.start + DC.length;
+ ... (17 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L239-L243` → after: `L1001-L1005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1001-L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L1001-L1005) · [Before (L239-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L239-L243)

```diff
-       static GetAssetUrl(WW) {
-         if (!WW) return "";
-         if (mW.AssetBaseUrl && WW.startsWith(mW._DefaultAssetsUrl)) {
-           const iW = mW.AssetBaseUrl.endsWith("/") ? mW.AssetBaseUrl.slice(0, -1) : mW.AssetBaseUrl;
-           return WW.replace(mW._DefaultAssetsUrl, iW)
+       return !1
+     }
+     var za = class {
+         match(CC) {
+           return this.isDOMException(CC) || this.isDOMError(CC)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L245` → after: `L1007-L1093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1007-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L1007-L1093) · [Before (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L245)

```diff
-         return WW
+         coerce(CC, DC) {
+           const lC = ul(CC.stack);
+           return {
+             type: this.getType(CC),
+             value: this.getValue(CC),
+             stack: lC ? CC.stack : void 0,
+             cause: CC.cause ? DC.next(CC.cause) : void 0,
+             synthetic: !1
+           }
+         }
+         getType(CC) {
+           return this.isDOMError(CC) ? "DOMError" : "DOMException"
+         }
+         getValue(CC) {
+           const DC = CC.name || (this.isDOMError(CC) ? "DOMError" : "DOMException");
+           return CC.message ? `${DC}: ${CC.message}` : DC
+ ... (71 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L247-L255` → after: `L1095-L1102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1095-L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L1095-L1102) · [Before (L247-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L247-L255)

```diff
-       static GetBabylonScriptURL(WW, iW) {
-         if (!WW) return "";
-         if (WW.startsWith(mW._DefaultCdnUrl))
-           if (mW.ScriptBaseUrl) {
-             const iW = mW.ScriptBaseUrl.endsWith("/") ? mW.ScriptBaseUrl.slice(0, -1) : mW.ScriptBaseUrl;
-             WW = WW.replace(mW._DefaultCdnUrl, iW)
-           } else if (mW._CdnVersion) {
-           const iW = `${mW._DefaultCdnUrl}/v${mW._CdnVersion}`;
-           WW.startsWith(iW) || (WW = WW.replace(mW._DefaultCdnUrl, iW))
+       coerce(CC, DC) {
+         var lC;
+         const [oC, aC] = this.getInfos(CC);
+         return {
+           type: null != oC ? oC : "Error",
+           value: null != aC ? aC : CC,
+           stack: null === (lC = DC.syntheticException) || void 0 === lC ? void 0 : lC.stack,
+           synthetic: !0
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L259-L260` → after: `L1105-L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1105-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L1105-L1109) · [Before (L259-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L259-L260)

```diff
-       static LoadBabylonScript(WW, iW, OW, EW) {
-         WW = mW.GetBabylonScriptURL(WW), mW.LoadScript(WW, iW, OW)
+       getInfos(CC) {
+         let DC = "Error",
+           lC = CC;
+         const oC = CC.match(pa);
+         return oC && (DC = oC[1], lC = oC[2]), [DC, lC]
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L262-L263` → after: `L1111-L1120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1111-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L1111-L1120) · [Before (L262-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L262-L263)

```diff
-       static async LoadBabylonScriptAsync(WW) {
-         return WW = mW.GetBabylonScriptURL(WW), await mW.LoadScriptAsync(WW)
+     };
+     const DP = ["fatal", "error", "warning", "log", "info", "debug"];
+ 
+     function lP(CC) {
+       let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
+       const lC = Object.keys(CC);
+       if (lC.sort(), !lC.length) return "[object has no keys]";
+       for (let oC = lC.length; oC > 0; oC--) {
+         const CC = lC.slice(0, oC).join(", ");
+         if (DC >= CC.length) return oC === lC.length ? CC : CC.length > DC ? `${CC.slice(0,DC)}...` : CC
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L265-L269` → after: `L1122-L1136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1122-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L1122-L1136) · [Before (L265-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L265-L269)

```diff
-       static _LoadScriptNative(WW, iW, OW, EW) {
-         if (_native) {
-           if (arguments.length > 4 && void 0 !== arguments[4] && arguments[4]) {
-             const WW = "Loading a script as an ES module is not supported in Babylon Native";
-             return void OW?.(WW, new Error(WW))
+       return ""
+     }
+     var oP = class {
+         match(CC) {
+           return "object" == typeof CC && null !== CC
+         }
+         coerce(CC, DC) {
+           var lC, oC;
+           const aC = this.getErrorPropertyFromObject(CC);
+           return aC ? DC.apply(aC) : {
+             type: this.getType(CC),
+             value: this.getValue(CC),
+             stack: null !== (lC = this.getStack(CC)) && void 0 !== lC ? lC : null === (oC = DC.syntheticException) || void 0 === oC ? void 0 : oC.stack,
+             level: this.isSeverityLevel(CC.level) ? CC.level : "error",
+             synthetic: !0
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L271-L275` → after: `L1138-L1167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1138-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L1138-L1167) · [Before (L271-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L271-L275)

```diff
-           mW.LoadFile(WW, (WW => {
-             try {
-               Function(WW).apply(null), iW && iW()
-             } catch (mW) {
-               OW && OW("LoadScript Error", mW)
+         }
+         getType(CC) {
+           if (ql(CC)) return CC.constructor.name;
+           const DC = "name" in CC ? CC.name : void 0;
+           return ul(DC) && !jl(DC) ? DC : "Error"
+         }
+         getValue(CC) {
+           if ("name" in CC && "string" == typeof CC.name) {
+             let DC = `'${CC.name}' captured as exception`;
+             return "message" in CC && "string" == typeof CC.message && (DC += ` with message: '${CC.message}'`), DC
+           }
+           if ("message" in CC && "string" == typeof CC.message) return CC.message;
+           const DC = this.getObjectClassName(CC);
+           return `${DC&&"Object"!==DC?`'${DC}'`:"Object"} captured as exception with keys: ${lP(CC)}`
+         }
+         isSeverityLevel(CC) {
+ ... (14 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L281-L284` → after: `L1170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L1170) · [Before (L281-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L281-L284)

```diff
-       }
-       static _LoadScriptWeb(WW, iW, OW, mW) {
-         let EW = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         if ("function" === typeof importScripts) {
+         getObjectClassName(CC) {
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L286` → after: `L1172-L1173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1172-L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L1172-L1173) · [Before (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L286)

```diff
-             importScripts(WW), iW && iW()
+             const DC = Object.getPrototypeOf(CC);
+             return DC ? DC.constructor.name : void 0
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L288` → after: `L1175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L1175) · [Before (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L288)

```diff
-             OW?.(`Unable to load script '${WW}' in worker`, cW)
+             return
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L292-L344` → after: `L1178-L1213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1178-L1213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L1178-L1213) · [Before (L292-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L292-L344)

```diff
-         if (!(0, NW.j)()) return void OW?.(`Cannot load script '${WW}' outside of a window or a worker`);
-         const PW = document.getElementsByTagName("head")[0],
-           LW = document.createElement("script");
-         EW ? (LW.setAttribute("type", "module"), LW.innerText = WW) : (LW.setAttribute("type", "text/javascript"), LW.setAttribute("src", WW)), mW && (LW.id = mW), LW.onload = () => {
-           iW && iW()
-         }, LW.onerror = iW => {
-           OW && OW(`Unable to load script '${WW}'`, iW)
-         }, PW.appendChild(LW)
-       }
-       static async LoadScriptAsync(WW, iW) {
-         return await new Promise(((OW, mW) => {
-           this.LoadScript(WW, (() => {
-             OW()
-           }), ((WW, iW) => {
-             mW(iW || new Error(WW))
-           }), iW)
- ... (37 more removed lines; see GitHub link above)
+       },
+       aP = class {
+         match(CC) {
+           return ql(CC)
+         }
+         coerce(CC, DC) {
+           var lC;
+           const oC = CC.constructor.name;
+           return {
+             type: oC,
+             value: `${oC} captured as exception with keys: ${lP(CC)}`,
+             stack: null === (lC = DC.syntheticException) || void 0 === lC ? void 0 : lC.stack,
+             synthetic: !0
+           }
+         }
+       },
+ ... (20 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L346-L347` → after: `L1215-L1219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1215-L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L1215-L1219) · [Before (L346-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L346-L347)

```diff
-             window.parent && window.parent.addEventListener(EW.name, EW.handler, !1)
-           } catch (OW) {}
+             const DC = CC.detail;
+             return null != DC && "object" == typeof DC && "reason" in DC
+           } catch (CC) {
+             return !1
+           }
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L349-L353` → after: `L1221-L1231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1221-L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L1221-L1231) · [Before (L349-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L349-L353)

```diff
-       }
-       static UnregisterTopRootEvents(WW, iW) {
-         for (let mW = 0; mW < iW.length; mW++) {
-           const EW = iW[mW];
-           WW.removeEventListener(EW.name, EW.handler);
+         coerce(CC, DC) {
+           var lC;
+           const oC = this.getUnhandledRejectionReason(CC);
+           return Ml(oC) ? {
+             type: "UnhandledRejection",
+             value: `Non-Error promise rejection captured with value: ${String(oC)}`,
+             stack: null === (lC = DC.syntheticException) || void 0 === lC ? void 0 : lC.stack,
+             synthetic: !0
+           } : DC.apply(oC)
+         }
+         getUnhandledRejectionReason(CC) {
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L355` → after: `L1233-L1234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1233-L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L1233-L1234) · [Before (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L355)

```diff
-             WW.parent && WW.parent.removeEventListener(EW.name, EW.handler)
+             if ("reason" in CC) return CC.reason;
+             if ("detail" in CC && null != CC.detail && "object" == typeof CC.detail && "reason" in CC.detail) return CC.detail.reason
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L359-L360` → after: `L1258-L1259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1258-L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L1258-L1259) · [Before (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L359-L360)

```diff
-       static async DumpFramebuffer(WW, iW, OW, mW) {
-         throw (0, wW.o)("DumpTools")
+       setConfig(CC) {
+         this._config = cP(CC), this._trimToMaxBytes()
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L362-L363` → after: `L1261-L1296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1261-L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L1261-L1296) · [Before (L362-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L362-L363)

```diff
-       static DumpData(WW, iW, OW, mW) {
-         throw (0, wW.o)("DumpTools")
+       add(CC) {
+         const DC = function(CC) {
+           let DC;
+           try {
+             DC = rl(CC)
+           } catch (CC) {
+             return
+           }
+           try {
+             const CC = JSON.parse(DC);
+             if (!xl(CC)) return;
+             const lC = CC,
+               oC = lC[KP],
+               aC = lC[LP];
+             if (!ul(oC) || 0 === oC.trim().length) return;
+             if (!ul(aC) && !sl(aC)) return;
+ ... (20 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L365-L366` → after: `L1298-L1299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1298-L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L1298-L1299) · [Before (L365-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L365-L366)

```diff
-       static async DumpDataAsync(WW, iW, OW) {
-         throw (0, wW.o)("DumpTools")
+       getAttachable() {
+         return this._entries.map((CC => CC.step))
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L368-L369` → after: `L1301-L1302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1301-L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L1301-L1302) · [Before (L368-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L368-L369)

```diff
-       static _IsOffScreenCanvas(WW) {
-         return void 0 !== WW.convertToBlob
+       clear() {
+         this._entries = [], this._totalBytes = 0
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L371-L387` → after: `L1304-L1305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1304-L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L1304-L1305) · [Before (L371-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L371-L387)

```diff
-       static ToBlob(WW, iW) {
-         let OW = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
-           EW = arguments.length > 3 ? arguments[3] : void 0;
-         mW._IsOffScreenCanvas(WW) || WW.toBlob || (WW.toBlob = function(WW, iW, OW) {
-           setTimeout((() => {
-             const mW = atob(this.toDataURL(iW, OW).split(",")[1]),
-               EW = mW.length,
-               NW = new Uint8Array(EW);
-             for (let WW = 0; WW < EW; WW++) NW[WW] = mW.charCodeAt(WW);
-             WW(new Blob([NW]))
-           }))
-         }), mW._IsOffScreenCanvas(WW) ? WW.convertToBlob({
-           type: OW,
-           quality: EW
-         }).then((WW => iW(WW))) : WW.toBlob((function(WW) {
-           iW(WW)
- ... (1 more removed lines; see GitHub link above)
+       size() {
+         return this._entries.length
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L389-L403` → after: `L1307-L1310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1307-L1310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L1307-L1310) · [Before (L389-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L389-L403)

```diff
-       static DownloadBlob(WW, iW) {
-         if ("download" in document.createElement("a")) {
-           if (!iW) {
-             const WW = new Date;
-             iW = "screenshot_" + ((WW.getFullYear() + "-" + (WW.getMonth() + 1)).slice(2) + "-" + WW.getDate() + "_" + WW.getHours() + "-" + ("0" + WW.getMinutes()).slice(-2)) + ".png"
-           }
-           mW.Download(WW, iW)
-         } else if (WW && "undefined" !== typeof URL) {
-           const iW = URL.createObjectURL(WW),
-             OW = window.open("");
-           if (!OW) return;
-           const mW = OW.document.createElement("img");
-           mW.onload = function() {
-             URL.revokeObjectURL(iW)
-           }, mW.src = iW, OW.document.body.appendChild(mW)
+       _trimToMaxBytes() {
+         for (; this._totalBytes > this._config.max_bytes && this._entries.length > 0;) {
+           const CC = this._entries.shift();
+           CC && (this._totalBytes -= CC.bytes)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L406-L423` → after: `L1313-L1535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1313-L1535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L1313-L1535) · [Before (L406-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L406-L423)

```diff
-       static EncodeScreenshotCanvasData(WW, iW) {
-         let OW = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
-           EW = arguments.length > 3 ? arguments[3] : void 0,
-           NW = arguments.length > 4 ? arguments[4] : void 0;
-         if ("string" !== typeof EW && iW) {
-           if (iW) {
-             if (mW._IsOffScreenCanvas(WW)) return void WW.convertToBlob({
-               type: OW,
-               quality: NW
-             }).then((WW => {
-               const OW = new FileReader;
-               OW.readAsDataURL(WW), OW.onloadend = () => {
-                 const WW = OW.result;
-                 iW(WW)
-               }
-             }));
- ... (2 more removed lines; see GitHub link above)
+     };
+ 
+     function kP(CC, DC) {
+       if (!sl(CC) || 1 / 0 === CC || -1 / 0 === CC) return DC;
+       const lC = Math.floor(CC);
+       return 0 > lC ? DC : lC
+     }
+     const QP = CC => {
+       if ("string" != typeof CC) return CC;
+       try {
+         return JSON.parse(CC)
+       } catch (aC) {
+         return CC
+       }
+     };
+ 
+ ... (207 more added lines; see GitHub link above)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L425-L427` → after: `L1537-L1630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1537-L1630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L1537-L1630) · [Before (L425-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L425-L427)

```diff
-         } else this.ToBlob(WW, (function(WW) {
-           WW && mW.DownloadBlob(WW, EW), iW && iW("")
-         }), OW, NW)
+         }(PC.hash);
+       if (lA(AC) || lA(LC.head) || lA(null !== (lC = LC.tail) && void 0 !== lC ? lC : "")) return sP + aC;
+       let vC = !1;
+       (PC.username || PC.password) && (PC.username = sP, PC.password = "", vC = !0);
+       const bC = aA(AC, DC.allowNestedUrls);
+       bC.changed && (PC.search = bC.serialized, vC = !0);
+       const cC = PA(LC.head, DC.allowNestedUrls),
+         hC = null === LC.tail ? null : (kC = LC.tail, cC.lastFieldSensitive ? {
+           value: "" === kC ? "" : sP,
+           lastFieldSensitive: !0
+         } : PA(kC, DC.allowNestedUrls));
+       var kC;
+       const QC = null === hC ? cC.value : `${cC.value}?${hC.value}`;
+       QC !== PC.hash.slice(1) && (PC.hash = QC, vC = !0);
+       const rC = KC ? null != hC ? hC : cC : bC;
+       return (vC ? bA(PC.toString()) : oC) + (rC.lastFieldSensitive ? "" : aC)
+ ... (78 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L429-L435` → after: `L1632-L1670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1632-L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L1632-L1670) · [Before (L429-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L429-L435)

```diff
-       static Download(WW, iW) {
-         if ("undefined" === typeof URL) return;
-         const OW = window.URL.createObjectURL(WW),
-           mW = document.createElement("a");
-         document.body.appendChild(mW), mW.style.display = "none", mW.href = OW, mW.download = iW, mW.addEventListener("click", (() => {
-           mW.parentElement && mW.parentElement.removeChild(mW)
-         })), mW.click(), window.URL.revokeObjectURL(OW)
+     }
+ 
+     function rA(CC, DC, lC, oC) {
+       if (0 >= lC.remainingNodes) return {
+         stringValue: oa
+       };
+       if (lC.remainingNodes--, Ul(CC)) return {
+         boolValue: CC
+       };
+       if ("bigint" == typeof CC) return function(CC, DC) {
+         const lC = CC.toString(),
+           oC = BigInt("9223372036854775808");
+         return CC >= oC || -oC > CC ? (null == DC || DC.debug(`Attribute ${lC} is outside the int64 range; encoding it as a string`), {
+           stringValue: lC
+         }) : {
+           intValue: lC
+ ... (23 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L437-L438` → after: `L1672-L1712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1672-L1712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L1672-L1712) · [Before (L437-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L437-L438)

```diff
-       static BackCompatCameraNoPreventDefault(WW) {
-         return "boolean" === typeof WW[0] ? WW[0] : "boolean" === typeof WW[1] && WW[1]
+       if ("string" == typeof CC) return {
+         stringValue: Pa(CC)
+       };
+       if ("function" == typeof CC) return {
+         stringValue: "[Function]"
+       };
+       if ("symbol" == typeof CC) return {
+         stringValue: String(CC)
+       };
+       if ("object" == typeof CC && null !== CC) {
+         if (lC.ancestors.has(CC)) return {
+           stringValue: "[Circular]"
+         };
+         if (oC >= 20) return {
+           stringValue: oa
+         };
+ ... (25 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L440-L441` → after: `L1714-L1715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1714-L1715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L1714-L1715) · [Before (L440-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L440-L441)

```diff
-       static CreateScreenshot(WW, iW, OW, mW) {
-         throw (0, wW.o)("ScreenshotTools")
+       return {
+         stringValue: Pa(String(CC))
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L443-L444` → after: `L1717-L1730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1717-L1730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L1717-L1730) · [Before (L443-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L443-L444)

```diff
-       static async CreateScreenshotAsync(WW, iW, OW) {
-         throw (0, wW.o)("ScreenshotTools")
+     }
+ 
+     function yA(CC, DC, lC, oC) {
+       const aC = [],
+         PC = Math.min(CC.length, 1e3);
+       let AC = 0;
+       for (; PC > AC && lC.remainingNodes > 0; AC++) try {
+         const PC = AC in CC ? CC[AC] : void 0;
+         if (Bl(PC)) continue;
+         aC.push(rA(PC, DC, lC, oC))
+       } catch (CC) {
+         aC.push({
+           stringValue: aa
+         })
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L446-L447` → after: `L1732-L1833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1732-L1833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L1732-L1833) · [Before (L446-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L446-L447)

```diff
-       static CreateScreenshotUsingRenderTarget(WW, iW, OW, mW) {
-         throw (0, wW.o)("ScreenshotTools")
+       return CC.length > AC && aC.push({
+         stringValue: oa
+       }), aC
+     }
+ 
+     function iA(CC, DC, lC, oC) {
+       const aC = [];
+       for (const PC in CC)
+         if (kA.call(CC, PC)) {
+           if (!PC) {
+             null == DC || DC.debug("Dropping an attribute with an empty key");
+             continue
+           }
+           if (aC.length >= 1e3 || 0 >= lC.remainingNodes) {
+             null == DC || DC.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
+             break
+ ... (86 more added lines; see GitHub link above)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L449-L450` → after: `L1835-L1871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1835-L1871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L1835-L1871) · [Before (L449-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L449-L450)

```diff
-       static async CreateScreenshotUsingRenderTargetAsync(WW, iW, OW) {
-         throw (0, wW.o)("ScreenshotTools")
+     }
+ 
+     function jA(CC, DC, lC, oC) {
+       const aC = CC.level || "info",
+         {
+           text: PC,
+           number: AC
+         } = nA[aC] || wA,
+         KC = function() {
+           let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
+           return String(CC) + "000000"
+         }(sl(oC) ? oC : void 0),
+         LC = {};
+       DC.distinctId && (LC.posthogDistinctId = DC.distinctId), DC.sessionId && (LC.sessionId = DC.sessionId), DC.windowId && (LC["window.id"] = DC.windowId), Bl(DC.sessionStartTimestamp) || (LC.sessionStartTimestamp = String(DC.sessionStartTimestamp)), Bl(DC.lastActivityTimestamp … [truncated]
+       const vC = Ea({}, LC),
+         bC = CC.attributes;
+ ... (21 more added lines; see GitHub link above)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L452-L453` → after: `L1873-L1903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1873-L1903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L1873-L1903) · [Before (L452-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L452-L453)

```diff
-       static RandomId() {
-         return (0, bW.b)()
+       const cC = {
+         timeUnixNano: KC,
+         observedTimeUnixNano: KC,
+         severityNumber: AC,
+         severityText: PC,
+         body: {
+           stringValue: uA(CC.body)
+         },
+         attributes: QA(vC, lC)
+       };
+       return CC.trace_id && (cC.traceId = CC.trace_id), CC.span_id && (cC.spanId = CC.span_id), wl(CC.trace_flags) || (cC.flags = CC.trace_flags), cC
+     }
+ 
+     function SA(CC, DC, lC) {
+       return XA(CC, DC, lC)
+     }
+ ... (15 more added lines; see GitHub link above)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L455-L456` → after: `L1905-L1908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1905-L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L1905-L1908) · [Before (L455-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L455-L456)

```diff
-       static IsBase64(WW) {
-         return (0, xW.l)(WW)
+     }
+     var sA = class {
+       constructor(CC) {
+         this._onFire = CC, this._firesAt = 0
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L458-L459` → after: `L1910-L1911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1910-L1911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L1910-L1911) · [Before (L458-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L458-L459)

```diff
-       static DecodeBase64(WW) {
-         return (0, xW.d)(WW)
+       get pending() {
+         return !!this._timer
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L461-L462` → after: `L1913-L1916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1913-L1916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L1913-L1916) · [Before (L461-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L461-L462)

```diff
-       static get errorsCount() {
-         return PW.b.errorsCount
+       arm(CC) {
+         this.clear(), this._firesAt = Date.now() + CC, this._timer = Qa((() => {
+           this._timer = void 0, this._onFire()
+         }), CC)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L464-L465` → after: `L1918-L1919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1918-L1919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L1918-L1919) · [Before (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L464-L465)

```diff
-       static Log(WW) {
-         PW.b.Log(WW)
+       armNoEarlierThan(CC) {
+         this._timer && Date.now() + CC <= this._firesAt || this.arm(CC)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L467-L468` → after: `L1921-L1922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1921-L1922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L1921-L1922) · [Before (L467-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L467-L468)

```diff
-       static Warn(WW) {
-         PW.b.Warn(WW)
+       clear() {
+         this._timer && (clearTimeout(this._timer), this._timer = void 0)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L470-L471` → after: `L1924-L1940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1924-L1940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L1924-L1940) · [Before (L470-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L470-L471)

```diff
-       static Error(WW) {
-         PW.b.Error(WW)
+     };
+ 
+     function ZA() {
+       return .75 + .5 * Math.random()
+     }
+ 
+     function UA(CC, DC, lC, oC) {
+       const aC = Math.min(Math.max(0, DC - 1), 6),
+         PC = CC * Math.pow(2, aC);
+       return Math.round((void 0 === oC ? PC : Math.min(PC, Math.max(oC, CC))) * lC)
+     }
+     var TA = class {
+       constructor(CC, DC, lC, oC, aC) {
+         let PC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
+           AC = arguments.length > 6 ? arguments[6] : void 0;
+         var KC;
+ ... (1 more added lines; see GitHub link above)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L473-L474` → after: `L1942-L1943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1942-L1943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L1942-L1943) · [Before (L473-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L473-L474)

```diff
-       static get LogCache() {
-         return PW.b.LogCache
+       clearQueue() {
+         this._queueGeneration++, this._instance.setPersistedProperty(Ll.LogsQueue, [])
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L476-L477` → after: `L1945-L1946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1945-L1946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L1945-L1946) · [Before (L476-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L476-L477)

```diff
-       static ClearLogCache() {
-         PW.b.ClearLogCache()
+       reset() {
+         this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L479-L480` → after: `L1948-L1949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1948-L1949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L1948-L1949) · [Before (L479-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L479-L480)

```diff
-       static set LogLevels(WW) {
-         PW.b.LogLevels = WW
+       onReconnect() {
+         this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground()
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L482-L483` → after: `L1951-L1963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1951-L1963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L1951-L1963) · [Before (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L482-L483)

```diff
-       static set PerformanceLogLevel(WW) {
-         (WW & mW.PerformanceUserMarkLogLevel) !== mW.PerformanceUserMarkLogLevel ? (WW & mW.PerformanceConsoleLogLevel) !== mW.PerformanceConsoleLogLevel ? (mW.StartPerformanceCounter = mW._StartPerformanceCounterDisabled, mW.EndPerformanceCounter = mW._EndPerformanceCounterDisab … [truncated]
+       captureLog(CC, DC) {
+         var lC;
+         if (this._instance.isDisabled) return;
+         if (this._instance.optedOut) return;
+         if (!(null == CC ? void 0 : CC.body)) return;
+         const oC = this._runBeforeSend(CC);
+         if (null === oC) return;
+         if (!oC.body) return void this._logger.info("Log was rejected in beforeSend function");
+         if (!this._checkRateLimit()) return;
+         const aC = {
+           record: jA(oC, null !== (lC = null == DC ? void 0 : DC.context) && void 0 !== lC ? lC : this._getContext(), this._logger, null == DC ? void 0 : DC.occurredAtMs)
+         };
+         this._onReady((() => this._enqueue(aC)))
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L485-L491` → after: `L1965-L1975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1965-L1975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L1965-L1975) · [Before (L485-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L485-L491)

```diff
-       static _StartPerformanceCounterDisabled(WW, iW) {}
-       static _EndPerformanceCounterDisabled(WW, iW) {}
-       static _StartUserMark(WW) {
-         let iW = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         if (!mW._Performance) {
-           if (!(0, NW.j)()) return;
-           mW._Performance = window.performance
+       _runBeforeSend(CC) {
+         const DC = this._config.beforeSend;
+         if (!DC) return CC;
+         const lC = Rl(DC) ? DC : [DC];
+         let oC = CC;
+         for (const aC of lC) try {
+           const CC = aC(oC);
+           if (!CC) return this._logger.info("Log was rejected in beforeSend function"), null;
+           oC = CC
+         } catch (CC) {
+           return this._logger.error("Error in beforeSend function for log:", CC), null
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L493-L496` → after: `L1977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L1977) · [Before (L493-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L493-L496)

```diff
-         iW && mW._Performance.mark && mW._Performance.mark(WW + "-Begin")
-       }
-       static _EndUserMark(WW) {
-         (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && mW._Performance.mark && (mW._Performance.mark(WW + "-End"), mW._Performance.measure(WW, WW + "-Begin", WW + "-End"))
+         return oC
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L498-L500` → after: `L1979-L1983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1979-L1983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L1979-L1983) · [Before (L498-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L498-L500)

```diff
-       static _StartPerformanceConsole(WW) {
-         let iW = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         iW && (mW._StartUserMark(WW, iW), console.time && console.time(WW))
+       _checkRateLimit() {
+         if (void 0 === this._maxLogsPerInterval) return !0;
+         const CC = Date.now(),
+           DC = CC - this._intervalWindowStart;
+         return this._rateCapWindowMs > DC && DC >= 0 || (this._intervalWindowStart = CC, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned || (this._logger.warn(`capture … [truncated]
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L502-L504` → after: `L1985-L1991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1985-L1991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L1985-L1991) · [Before (L502-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L502-L504)

```diff
-       static _EndPerformanceConsole(WW) {
-         let iW = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         iW && (mW._EndUserMark(WW, iW), console.timeEnd(WW))
+       flush() {
+         var CC = this;
+         return Hl((function*() {
+           if (!CC._instance.isDisabled) return CC._flushPromise || (CC._flushPromise = CC._flushInner().finally((() => {
+             CC._flushPromise = null
+           }))), CC._flushPromise
+         }))()
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L506-L511` → after: `L1993-L2015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1993-L2015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L1993-L2015) · [Before (L506-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L506-L511)

```diff
-       static _StartMarkNative(WW) {
-         if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.startPerformanceCounter)
-           if (mW._NativePerformanceCounterHandles.has(WW)) mW.Warn(`Performance counter with name ${WW} is already started.`);
-           else {
-             const iW = _native.startPerformanceCounter(WW);
-             mW._NativePerformanceCounterHandles.set(WW, iW)
+       _flushInner() {
+         var CC = this;
+         return Hl((function*() {
+           var DC;
+           CC._flushTimer.clear();
+           let lC = null !== (DC = CC._instance.getPersistedProperty(Ll.LogsQueue)) && void 0 !== DC ? DC : [];
+           if (0 === lC.length) return;
+           const oC = lC.length;
+           let aC = 0;
+           for (; lC.length > 0 && oC > aC;) {
+             var PC, AC;
+             const DC = CC._queueGeneration;
+             CC._evictedSinceAdvance = 0;
+             const oC = Math.min(lC.length, CC._maxBatchRecordsPerPost),
+               KC = lC.slice(0, oC),
+               LC = BA(KC.map((CC => CC.record)), CC._buildResourceAttributes(), null !== (PC = CC._scopeName) && void 0 !== PC ? PC : CC._instance.getLibraryId(), CC._instance.getLibraryVersion()),
+ ... (7 more added lines; see GitHub link above)
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L514-L517` → after: `L2142-L2153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2142-L2153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L2142-L2153) · [Before (L514-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L514-L517)

```diff
-       static _EndMarkNative(WW) {
-         if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.endPerformanceCounter) {
-           const iW = mW._NativePerformanceCounterHandles.get(WW);
-           iW ? (_native.endPerformanceCounter(iW), mW._NativePerformanceCounterHandles.delete(WW)) : mW.Warn(`Performance counter with name ${WW} was not started.`)
+       _capture(CC) {
+         if (this._instance.isDisabled || this._instance.optedOut) return;
+         const DC = this._runBeforeSend(CC);
+         if (null === DC) return;
+         if (!DC.name || "string" != typeof DC.name) return void this._logger.warn("Dropping metric with empty name");
+         if ("number" != typeof DC.value || !Number.isFinite(DC.value)) return void this._logger.warn(`Dropping metric '${DC.name}': value must be a finite number`);
+         if ("count" === DC.type && 0 > DC.value) return void this._logger.warn(`Dropping count '${DC.name}': counters are monotonic, value must be >= 0`);
+         let lC, oC;
+         try {
+           lC = DC.attributes ? Ea({}, DC.attributes) : void 0, oC = IA(DC.type, DC.name, DC.unit, lC)
+         } catch (CC) {
+           return void this._logger.warn(`Dropping metric '${DC.name}': attributes could not be serialized`, CC)
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L520-L521` → after: `L2169-L2170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2169-L2170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L2169-L2170) · [Before (L520-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L520-L521)

```diff
-       static get Now() {
-         return cW.d.Now
+       _admitNewSeries() {
+         return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribut … [truncated]
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L523-L529` → after: `L2172-L2195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2172-L2195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L2172-L2195) · [Before (L523-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L523-L529)

```diff
-       static GetClassName(WW) {
-         let iW = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           OW = null;
-         if (!iW && WW.getClassName) OW = WW.getClassName();
-         else {
-           if (WW instanceof Object) {
-             OW = (iW ? WW : Object.getPrototypeOf(WW)).constructor.__bjsclassName__
+       _fold(CC, DC) {
+         switch (CC.type) {
+           case "count":
+             var lC;
+             CC.total = (null !== (lC = CC.total) && void 0 !== lC ? lC : 0) + DC;
+             break;
+           case "gauge":
+             CC.last = DC;
+             break;
+           case "histogram": {
+             CC.hist || (CC.hist = {
+               count: 0,
+               sum: 0,
+               min: DC,
+               max: DC,
+               bucketCounts: new Array(dA.length + 1).fill(0)
+ ... (8 more added lines; see GitHub link above)
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L531` → after: `L2197-L2209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2197-L2209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L2197-L2209) · [Before (L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L531)

```diff
-           OW || (OW = typeof WW)
+         }
+       }
+       _runBeforeSend(CC) {
+         const DC = this._config.beforeSend;
+         if (!DC) return CC;
+         const lC = Rl(DC) ? DC : [DC];
+         let oC = CC;
+         for (const aC of lC) try {
+           const CC = aC(oC);
+           if (!CC) return this._logger.info("Metric was rejected in beforeSend function"), null;
+           oC = CC
+         } catch (CC) {
+           return this._logger.error("Error in beforeSend function for metric:", CC), null
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L535-L538` → after: `L2213-L2214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2213-L2214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L2213-L2214) · [Before (L535-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L535-L538)

```diff
-       static First(WW, iW) {
-         for (const OW of WW)
-           if (iW(OW)) return OW;
-         return null
+       _armFlushTimer() {
+         this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L540-L548` → after: `L2216-L2235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2216-L2235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L2216-L2235) · [Before (L540-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L540-L548)

```diff
-       static getFullClassName(WW) {
-         let iW = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           OW = null,
-           mW = null;
-         if (!iW && WW.getClassName) OW = WW.getClassName();
-         else {
-           if (WW instanceof Object) {
-             const EW = iW ? WW : Object.getPrototypeOf(WW);
-             OW = EW.constructor.__bjsclassName__, mW = EW.constructor.__bjsmoduleName__
+       _nextFlushDelay() {
+         return Math.max(UA(this._config.flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
+       }
+       _doFlush() {
+         var CC = this;
+         return Hl((function*() {
+           if (CC._flushTimer.clear(), 0 === CC._series.size) return;
+           const DC = CC._series;
+           CC._series = new Map, CC._seriesCapWarned = !1, CC._typeByName = new Map, CC._typeCollisionWarned = new Set;
+           const lC = CC._generation,
+             oC = yield CC._instance._sendMetricsBatch(CC._buildPayload(DC));
+           if (lC === CC._generation) switch (CC._retryAfter.record(oC), "retry-later" === oC.kind ? (CC._consecutiveFlushFailures++, CC._flushJitter = ZA()) : (CC._consecutiveFlushFailures = 0, CC._flushJitter = 1), CC._flushTimer.pending && CC._flushTimer.arm(CC._nextFlushDelay( … [truncated]
+             case "ok":
+               return;
+             case "retry-later":
+               return CC._mergeWindowBack(DC), void CC._flushTimer.armNoEarlierThan(CC._nextFlushDelay());
+ ... (4 more added lines; see GitHub link above)
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L550-L552` → after: `L2237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L2237) · [Before (L550-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L550-L552)

```diff
-           OW || (OW = typeof WW)
-         }
-         return OW ? (null != mW ? mW + "." : "") + OW : null
+         }))()
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L554-L559` → after: `L2239-L2310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2239-L2310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L2239-L2310) · [Before (L554-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L554-L559)

```diff
-       static async DelayAsync(WW) {
-         await new Promise((iW => {
-           setTimeout((() => {
-             iW()
-           }), WW)
-         }))
+       _buildPayload(CC) {
+         return DC = this._buildMetrics(CC), lC = function(CC, DC, lC) {
+           return XA(CC, DC, lC)
+         }(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion()), oC = this._instance.getLibraryId(), aC = this._instance.getLibraryVersion(), {
+           resourceMetrics: [{
+             resource: {
+               attributes: EA(lC)
+             },
+             scopeMetrics: [{
+               scope: {
+                 name: oC,
+                 version: aC
+               },
+               metrics: DC
+             }]
+           }]
+ ... (56 more added lines; see GitHub link above)
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L561-L562` → after: `L2312-L2329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2312-L2329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L2312-L2329) · [Before (L561-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L561-L562)

```diff
-       static IsSafari() {
-         return !!(0, NW.i)() && /^((?!chrome|android).)*safari/i.test(navigator.userAgent)
+       _mergeWindowBack(CC) {
+         for (const [oC, aC] of CC) {
+           const CC = this._series.get(oC);
+           if (CC) switch (CC.windowStartMs = Math.min(CC.windowStartMs, aC.windowStartMs), CC.type) {
+             case "count":
+               var DC, lC;
+               CC.total = (null !== (DC = CC.total) && void 0 !== DC ? DC : 0) + (null !== (lC = aC.total) && void 0 !== lC ? lC : 0);
+               break;
+             case "gauge":
+               break;
+             case "histogram":
+               if (aC.hist)
+                 if (CC.hist) {
+                   CC.hist.count += aC.hist.count, CC.hist.sum += aC.hist.sum, CC.hist.min = Math.min(CC.hist.min, aC.hist.min), CC.hist.max = Math.max(CC.hist.max, aC.hist.max);
+                   for (let DC = 0; CC.hist.bucketCounts.length > DC; DC++) CC.hist.bucketCounts[DC] += aC.hist.bucketCounts[DC]
+                 } else CC.hist = aC.hist
+ ... (2 more added lines; see GitHub link above)
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L567-L569` → after: `L2382-L2386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2382-L2386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L2382-L2386) · [Before (L567-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L567-L569)

```diff
-       return OW => {
-         OW.__bjsclassName__ = WW, OW.__bjsmoduleName__ = null != iW ? iW : null
-       }
+       if (!Bl(CC))
+         if (Rl(CC)) CC.forEach(DC);
+         else if ((CC => CC instanceof FormData)(CC)) CC.forEach(((CC, lC) => DC(CC, lC)));
+       else
+         for (const lC in CC) il.call(CC, lC) && DC(CC[lC], lC)
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L571-L583` → after: `L2388-L2463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2388-L2463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L2388-L2463) · [Before (L571-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L571-L583)

```diff
-     mW = UW, UW.AssetBaseUrl = "", UW.UseCustomRequestHeaders = !1, UW.CustomRequestHeaders = tW.c.CustomRequestHeaders, UW.GetDOMTextContent = NW.c, UW._DefaultCdnUrl = "https://cdn.babylonjs.com", UW._CdnVersion = "9.28.0", UW._DefaultAssetsUrl = "https://assets.babylonjs.com/c … [truncated]
-       const iW = document.createElement("a");
-       return iW.href = WW, iW.href
-     } : "function" === typeof URL && "object" === typeof location ? WW => new URL(WW, location.origin).href : () => {
-       throw new Error("Unable to get absolute URL. Override BABYLON.Tools.GetAbsoluteUrl to a custom implementation for the current context.")
-     }, UW.NoneLogLevel = PW.b.NoneLogLevel, UW.MessageLogLevel = PW.b.MessageLogLevel, UW.WarningLogLevel = PW.b.WarningLogLevel, UW.ErrorLogLevel = PW.b.ErrorLogLevel, UW.AllLogLevel = PW.b.AllLogLevel, UW.IsWindowObjectExist = NW.j, UW.PerformanceNoneLogLevel = 0, UW.Performanc … [truncated]
-     class sW {
-       constructor(WW, iW, OW) {
-         let mW = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-         this.iterations = WW, this.index = mW - 1, this._done = !1, this._fn = iW, this._successCallback = OW
-       }
-       executeNext() {
-         this._done || (this.index + 1 < this.iterations ? (++this.index, this._fn(this)) : this.breakLoop())
+     const VA = function(CC) {
+       for (var DC = arguments.length, lC = new Array(DC > 1 ? DC - 1 : 0), oC = 1; oC < DC; oC++) lC[oC - 1] = arguments[oC];
+       for (const aC of lC)
+         for (const DC in aC) void 0 !== aC[DC] && (CC[DC] = aC[DC]);
+       return CC
+     };
+ 
+     function HA(CC) {
+       const DC = Object.keys(CC);
+       let lC = DC.length;
+       const oC = new Array(lC);
+       for (; lC--;) oC[lC] = [DC[lC], CC[DC[lC]]];
+       return oC
+     }
+     const WA = function(CC) {
+         return function() {
+ ... (60 more added lines; see GitHub link above)
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L585-L586` → after: `L2465-L2538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2465-L2538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L2465-L2538) · [Before (L585-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L585-L586)

```diff
-       breakLoop() {
-         this._done = !0, this._successCallback()
+     };
+     Math.trunc || (Math.trunc = function(CC) {
+       return 0 > CC ? Math.ceil(CC) : Math.floor(CC)
+     }), Number.isInteger || (Number.isInteger = function(CC) {
+       return sl(CC) && isFinite(CC) && Math.floor(CC) === CC
+     });
+     var pA = class CC {
+         constructor(CC) {
+           if (this.bytes = CC, 16 !== CC.length) throw new TypeError("not 128-bit length")
+         }
+         static fromFieldsV7(DC, lC, oC, aC) {
+           if (!Number.isInteger(DC) || !Number.isInteger(lC) || !Number.isInteger(oC) || !Number.isInteger(aC) || 0 > DC || 0 > lC || 0 > oC || 0 > aC || DC > 0xffffffffffff || lC > 4095 || oC > 1073741823 || aC > 4294967295) throw new RangeError("invalid field value");
+           const PC = new Uint8Array(16);
+           return PC[0] = DC / Math.pow(2, 40), PC[1] = DC / Math.pow(2, 32), PC[2] = DC / Math.pow(2, 24), PC[3] = DC / Math.pow(2, 16), PC[4] = DC / 256, PC[5] = DC, PC[6] = 112 | lC >>> 8, PC[7] = lC, PC[8] = 128 | oC >>> 24, PC[9] = oC >>> 16, PC[10] = oC >>> 8, PC[11] = oC, P … [truncated]
+         }
+         toString() {
+ ... (58 more added lines; see GitHub link above)
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L588-L590` → after: `L2540-L2541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2540-L2541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L2540-L2541) · [Before (L588-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L588-L590)

```diff
-       static Run(WW, iW, OW) {
-         const mW = new sW(WW, iW, OW, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0);
-         return mW.executeNext(), mW
+       constructor() {
+         this._buffer = new Uint32Array(8), this._cursor = 1 / 0
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L592-L601` → after: `L2543-L2599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2543-L2599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L2543-L2599) · [Before (L592-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L592-L601)

```diff
-       static SyncAsyncForLoop(WW, iW, OW, mW, EW) {
-         let NW = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
-         return sW.Run(Math.ceil(WW / iW), (mW => {
-           EW && EW() ? mW.breakLoop() : setTimeout((() => {
-             for (let NW = 0; NW < iW; ++NW) {
-               const PW = mW.index * iW + NW;
-               if (PW >= WW) break;
-               if (OW(PW), EW && EW()) {
-                 mW.breakLoop();
-                 break
+     };
+     let oK;
+     const aK = () => PK().toString(),
+       PK = () => (oK || (oK = new CK)).generate();
+     let AK = "";
+     const KK = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
+     let LK = null;
+     const vK = {
+       _is_supported() {
+         if (!Sl(LK)) return LK;
+         if (LK = !1, pD) try {
+           const CC = `__ph_cookie_support_${aK()}`;
+           vK._set(CC, "xyz"), LK = '"xyz"' === NA(CC), vK._remove(CC)
+         } catch (oC) {
+           LK = !1
+         }
+ ... (41 more added lines; see GitHub link above)
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L604-L606` → after: `L2603-L2621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2603-L2621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L2603-L2621) · [Before (L604-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L604-L606)

```diff
-             mW.executeNext()
-           }), NW)
-         }), mW)
+             return ""
+           }(pD.location.hostname, oC);
+           if (lC) {
+             const CC = new Date;
+             CC.setTime(CC.getTime() + 864e5 * lC), PC = "; expires=" + CC.toUTCString()
+           }
+           aC && (AC = "; secure");
+           const LC = CC + "=" + encodeURIComponent(JSON.stringify(DC)) + PC + "; SameSite=Lax; path=/" + KC + AC;
+           return LC.length > 3686.4 && tA.warn("cookieStore warning: large cookie, len=" + LC.length), pD.cookie = LC, !0
+         } catch (CC) {
+           return !1
+         }
+       },
+       _remove(CC, DC) {
+         if ((null == pD ? void 0 : pD.cookie) && (!DC || !Sl(NA(CC)))) try {
+           vK._set(CC, "", -1, DC)
+ ... (3 more added lines; see GitHub link above)
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L608-L613` → after: `L2623-L12783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2623-L12783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L2623-L12783) · [Before (L608-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L608-L613)

```diff
-     }
-     let MW = !1;
- 
-     function KW() {
-       MW || (MW = !0, UW.Mix = jW.j, UW.IsExponentOfTwo = jW.i, ZW.d.FallbackTexture = "data:image/jpg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/4QBmRXhpZgAATU0AKgAAAAgABAEaAAUAAAABAAAAPgEbAAUAAAABAAAARgEoAAMAAAABAAIAAAExAAIAAAAQAAAATgAAAAAAAABgAAAAAQAAAGAAAAABcGFpbnQubmV0IDQuMC41AP/bAE … [truncated]
-     }
+     };
+     let bK = null;
+     const cK = {
+         _is_supported() {
+           if (!Sl(bK)) return bK;
+           let CC = !0;
+           if (wl(zD)) CC = !1;
+           else try {
+             const DC = "__mplssupport__";
+             cK._set(DC, "xyz"), '"xyz"' !== cK._get(DC) && (CC = !1), cK._remove(DC)
+           } catch (aC) {
+             CC = !1
+           }
+           return CC || tA.error("localStorage unsupported; falling back to cookie store"), bK = CC, CC
+         },
+         _error(CC) {
+ ... (10145 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/291.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/291.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade)

#### 1. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/291.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/291.js#L4-L6)

```diff
-   41940: (WW, iW, OW) => {
-     OW.d(iW, {
-       b: () => mW
+   42337: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       playDocsSound: () => LC
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L8-L711` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/291.js#L8-L12) · [Before (L8-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/291.js#L8-L711)

```diff
-     let mW = !1
-   },
-   41511: (WW, iW, OW) => {
-     OW.d(iW, {
-       c: () => AW
-     });
-     var mW = OW(41516),
-       EW = OW(41519),
-       NW = OW(38276),
-       PW = OW(38241),
-       LW = OW(38270),
-       cW = OW(39088),
-       wW = OW(41531);
-     class tW {
-       get wrapU() {
-         return this._wrapU
- ... (688 more removed lines; see GitHub link above)
+     var oC = lC(5990),
+       aC = lC(38480),
+       PC = lC(1321),
+       AC = lC(38488);
+     const KC = new Map;
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L713-L722` → after: `L14-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L14-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/291.js#L14-L71) · [Before (L713-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/291.js#L713-L722)

```diff
-     function AW(WW, iW) {
-       let OW = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       const mW = iW.width,
-         EW = iW.height;
-       if (WW instanceof Float32Array) {
-         let iW = WW.byteLength / WW.BYTES_PER_ELEMENT;
-         const OW = new Uint8Array(iW);
-         for (; --iW >= 0;) {
-           let mW = WW[iW];
-           mW < 0 ? mW = 0 : mW > 1 && (mW = 1), OW[iW] = 255 * mW
+     function LC(CC, DC, lC, LC, vC) {
+       let bC, cC = 0;
+       if (DC) bC = new oC.Howl({
+         src: [`${PC.clientSideServerUrls.staticUrl}/sounds/music/${CC}.mp3`],
+         html5: !0,
+         volume: lC
+       });
+       else {
+         const DC = (0, aC.y)(CC);
+         cC = DC.ms / 1e3, bC = KC.get(CC), bC || (bC = new oC.Howl({
+           src: [...DC.src],
+           volume: 1
+         }), KC.set(CC, bC))
+       }
+       const hC = DC ? bC.play() : bC.play(AC.c);
+       bC.volume(lC, hC), LC > 0 && bC.seek(LC, hC);
+ ... (42 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/292.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/292.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93)

#### 1. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/292.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/292.js#L4-L7)

```diff
-   41753: (WW, iW, OW) => {
-     OW.d(iW, {
-       d: () => PW,
-       f: () => LW
+   42347: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       default: () => GC
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L9-L90` → after: `L8-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L8-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/292.js#L8-L101) · [Before (L9-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/292.js#L9-L90)

```diff
-     var mW = OW(39911),
-       EW = OW(41538),
-       NW = OW(41723),
-       PW = {};
-     class LW {
-       constructor(WW) {
-         this.attachedToElement = !1, this.attached = {}, this.camera = WW, this.checkInputs = () => {}
-       }
-       add(WW) {
-         const iW = WW.getSimpleName();
-         this.attached[iW] ? mW.b.Warn("camera input of type " + iW + " already exists on camera") : (this.attached[iW] = WW, WW.camera = this.camera, WW.checkInputs && (this.checkInputs = this._addCheckInputs(WW.checkInputs.bind(WW))), this.attachedToElement && WW.attachControl(t … [truncated]
-       }
-       remove(WW) {
-         for (const iW in this.attached) {
-           const OW = this.attached[iW];
-           if (OW === WW) return OW.detachControl(), OW.camera = null, delete this.attached[iW], void this.rebuildInputCheck()
- ... (66 more removed lines; see GitHub link above)
+     lC(7655);
+     var oC = lC(81),
+       aC = lC(42352),
+       PC = lC(42639),
+       AC = lC(42747),
+       KC = lC(42788),
+       LC = lC(42810),
+       vC = lC(39266),
+       bC = lC(39136),
+       cC = lC(42937),
+       hC = lC(42983),
+       kC = (lC(43008), lC(1355)),
+       QC = lC(226),
+       rC = lC(1312),
+       yC = lC(22),
+       iC = lC(4038),
+ ... (78 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L93-L142` → after: `L104-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L104-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/292.js#L104-L107) · [Before (L93-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/292.js#L93-L142)

```diff
-       }
-     }
-   },
-   42612: (WW, iW, OW) => {
-     OW.d(iW, {
-       b: () => sW
-     });
-     var mW = OW(41516),
-       EW = OW(41519),
-       NW = OW(41420),
-       PW = OW(38241),
-       LW = OW(41511),
-       cW = OW(41992),
-       wW = OW(38299),
-       tW = OW(38276),
-       ZW = OW(41538),
- ... (34 more removed lines; see GitHub link above)
+           return {
+             positions: Int32Array.from(lC),
+             values: Float64Array.from(oC),
+             count: oC.length
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L144-L145` → after: `L109-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L109-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/292.js#L109-L115) · [Before (L144-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/292.js#L144-L145)

```diff
-           set rotationY(WW) {
-             this._rotationY = WW, this.setReflectionTextureMatrix(PW.d.RotationY(this._rotationY))
+         }(DC, sD)), [DC, sD]),
+         MD = uC * PD.cameraFOV / 100,
+         ID = cD.height > 0 ? cD.width / cD.height : 1,
+         eD = (0, oC.useMemo)((() => function(CC, DC) {
+           return {
+             min: [CC.min[0] - DC[0], CC.min[1] - DC[1], CC.min[2] - DC[2]],
+             max: [CC.max[0] - DC[0] + 1, CC.max[1] - DC[1] + 1, CC.max[2] - DC[2] + 1]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L147-L238` → after: `L117-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L117-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/292.js#L117-L148) · [Before (L147-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/292.js#L147-L238)

```diff
-           get rotationY() {
-             return this._rotationY
-           }
-           get noMipmap() {
-             return this._noMipmap
-           }
-           get forcedExtension() {
-             return this._forcedExtension
-           }
-           constructor(WW, iW) {
-             let OW, EW = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-               NW = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-               LW = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-               wW = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
-               ZW = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
-               sW = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 5,
- ... (76 more removed lines; see GitHub link above)
+         }(FC, sD)), [FC, sD]),
+         qD = lD(eD, ID, MD),
+         tD = null !== SD && void 0 !== SD ? SD : qD,
+         FD = (0, oC.useRef)({
+           fittedView: qD,
+           fieldOfView: MD,
+           mouseSensitivity: PD.mouseSensitivity,
+           canLock: yD
+         });
+       FD.current = {
+         fittedView: qD,
+         fieldOfView: MD,
+         mouseSensitivity: PD.mouseSensitivity,
+         canLock: yD
+       };
+       const JD = (0, oC.useMemo)((() => {
+ ... (16 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L240-L246` → after: `L150-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L150-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/292.js#L150-L172) · [Before (L240-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/292.js#L240-L246)

```diff
-               return this._internalTexturesCache.push(sW), sW
-             }), this.name = WW, this.url = WW, this._noMipmap = NW, this.hasAlpha = !1, this.isCube = !0, this._textureMatrix = PW.d.Identity(), this.coordinatesMode = cW.h.CUBIC_MODE;
-             let BW = null;
-             null === EW || Array.isArray(EW) ? (this._noMipmap = NW, this._format = sW, this._createPolynomials = SW, OW = EW, this._loaderOptions = TW, this._useSRGBBuffer = XW, this._lodScale = YW, this._lodOffset = yW) : (OW = EW.extensions ?? null, this._noMipmap = EW.noMipma … [truncated]
-           }
-           getClassName() {
-             return "CubeTexture"
+               if (aC > PC) return null;
+               const AC = [0, 1, 2].map((oC => Math.min(lC[oC] - 1, Math.max(0, Math.floor(CC[oC] + DC[oC] * aC))))),
+                 KC = [0, 1, 2].map((CC => Math.sign(DC[CC]))),
+                 LC = [0, 1, 2].map((lC => {
+                   if (0 === KC[lC]) return 1 / 0;
+                   return ((KC[lC] > 0 ? AC[lC] + 1 : AC[lC]) - CC[lC]) / DC[lC]
+                 })),
+                 vC = [0, 1, 2].map((CC => 0 === KC[CC] ? 1 / 0 : Math.abs(1 / DC[CC])));
+               let bC = null;
+               for (;;) {
+                 const CC = oC(AC[0], AC[1], AC[2]);
+                 if (CC >= 1) return AC;
+                 CC > 0 && (bC = [AC[0], AC[1], AC[2]]);
+                 const DC = LC[0] < LC[1] ? LC[0] < LC[2] ? 0 : 2 : LC[1] < LC[2] ? 1 : 2;
+                 if (LC[DC] > PC) return bC;
+                 if (AC[DC] += KC[DC], LC[DC] += vC[DC], AC[DC] < 0 || AC[DC] >= lC[DC]) return bC
+ ... (7 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L248-L266` → after: `L174-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L174-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/292.js#L174-L245) · [Before (L248-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/292.js#L248-L266)

```diff
-           updateURL(WW) {
-             let iW = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-               OW = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-               mW = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-               EW = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-               NW = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
-               PW = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-               LW = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
-               cW = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null;
-             this.name && !this.name.startsWith("data:") || (this.name = WW), this.url = WW, iW && (this._forcedExtension = iW);
-             const wW = WW.lastIndexOf("."),
-               tW = iW || (wW > -1 ? WW.substring(wW).toLowerCase() : ""),
-               ZW = 0 === tW.indexOf(".dds"),
-               xW = 0 === tW.indexOf(".env"),
-               lW = 0 === tW.indexOf(".basis");
-             if (xW ? (this.gammaSpace = !1, this._prefiltered = !1, this.anisotropicFilteringLevel = 1) : (this._prefiltered = mW, mW && (this.gammaSpace = !1, this.anisotropicFilteringLevel = 1)), LW) this._files = LW;
- ... (3 more removed lines; see GitHub link above)
+         }), [xD, DC, sD, tD, TD, lC, dC]),
+         {
+           keyHandlers: OD
+         } = (0, xC.e)({
+           isEnabled: xD,
+           claimedKeyCodes: UC,
+           eh: CC => {
+             BD((DC => function(CC, DC) {
+               const lC = [Math.sin(CC.heading), 0, Math.cos(CC.heading)],
+                 oC = AD(AD(KD(lC, DC.forward), KD(DD(CC.heading), DC.right)), [0, DC.up, 0]);
+               return {
+                 ...CC,
+                 position: AD(CC.position, oC)
+               }
+             }(null !== DC && void 0 !== DC ? DC : FD.current.fittedView, CC)))
+           },
+ ... (56 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L268-L274` → after: `L247-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L247-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/292.js#L247-L300) · [Before (L268-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/292.js#L268-L274)

```diff
-             this._buffer = cW, PW ? (this.delayLoadState = 4, this._delayedOnLoad = OW, this._delayedOnError = EW) : this._loadTexture(OW, EW)
-           }
-           delayLoad(WW) {
-             4 === this.delayLoadState && (WW && (this._forcedExtension = WW), this.delayLoadState = 1, this._loadTexture(this._delayedOnLoad, this._delayedOnError))
-           }
-           getReflectionTextureMatrix() {
-             return this._textureMatrix
+           }(CC, FD.current.fieldOfView)
+         } catch (lC) {
+           return console.error("Failed to start the 3D heatmap", lC), void kD(!0)
+         }
+         return bD.current = DC, DC.engine.runRenderLoop((() => {
+           const CC = DC.camera;
+           CC.fov !== DC.targetFieldOfView && (CC.fov += (DC.targetFieldOfView - CC.fov) * (CC.fov > DC.targetFieldOfView ? .3 : .2), Math.abs(DC.targetFieldOfView - CC.fov) < 5e-4 && (CC.fov = DC.targetFieldOfView), DC.needsRender = !0), DC.needsRender && (DC.mr.render(), DC.need … [truncated]
+         })), () => {
+           bD.current = null, DC.engine.dispose()
+         }
+       }), []), (0, oC.useEffect)((() => {
+         const CC = vD.current;
+         if (!CC) return;
+         const DC = () => {
+             XD.current = !1, rD(document.pointerLockElement === CC)
+           },
+ ... (38 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L276-L282` → after: `L302-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L302-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/292.js#L302-L327) · [Before (L276-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/292.js#L276-L282)

```diff
-           setReflectionTextureMatrix(WW) {
-             if (WW.updateFlag === this._textureMatrix.updateFlag) return;
-             if (WW.isIdentity() !== this._textureMatrix.isIdentity() && this.bD()?.markAllMaterialsAsDirty(1, (WW => -1 !== WW.getActiveTextures().indexOf(this))), this._textureMatrix = WW, !this.bD()?.useRightHandedSystem) return;
-             const iW = PW.l.fA[0],
-               OW = PW.l.Quaternion[0],
-               mW = PW.l.fA[1];
-             this._textureMatrix.decompose(iW, OW, mW), OW.z *= -1, OW.w *= -1, PW.d.ComposeToRef(iW, OW, mW, this._textureMatrixRefraction)
+           YC(CC.cells, Float32Array.from(aC), Float32Array.from(PC), PC.length / 4), CC.translucent = {
+             hy: Float32Array.from(AC),
+             colours: Float32Array.from(KC),
+             count: KC.length / 4
+           }, CC.translucentSortedFrom = null, NC(CC), CC.needsRender = !0
+         }(CC, dD, lC, dC)
+       }), [dD, lC, dC]), (0, oC.useEffect)((() => {
+         const CC = bD.current;
+         null !== CC && function(CC, DC) {
+           CC.chunkGridOrigin = DC, CC.chunkGridCentre = null, zC(CC)
+         }(CC, tC.min)
+       }), [tC]), (0, oC.useEffect)((() => {
+         const CC = bD.current;
+         null !== CC && function(CC, DC, lC) {
+           const oC = [],
+             aC = [];
+ ... (10 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L284-L285` → after: `L329-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L329-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/292.js#L329-L387) · [Before (L284-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/292.js#L284-L285)

```diff
-           getRefractionTextureMatrix() {
-             return this.bD()?.useRightHandedSystem ? this._textureMatrixRefraction : this._textureMatrix
+           YC(CC.schematicBlocks, Float32Array.from(oC), Float32Array.from(aC), aC.length / 4), CC.needsRender = !0
+         }(CC, JC, tC)
+       }), [JC, tC]), (0, oC.useEffect)((() => {
+         const CC = bD.current;
+         null !== CC && null !== CC.chunkGrid && (CC.chunkGrid.isVisible = uD, CC.needsRender = !0)
+       }), [uD, tC]), (0, oC.useEffect)((() => {
+         const CC = bD.current;
+         null !== CC && function(CC, DC, lC) {
+           const {
+             camera: oC
+           } = CC;
+           oC.position.set(DC.position[0], DC.position[1], DC.position[2]), oC.rotation.set(DC.pitch, DC.heading, 0);
+           const aC = (MC + 1) * QC.c.kc * Math.sqrt(3);
+           oC.maxZ = Math.max(aC, Math.hypot(...AD(DC.position, KD(aD({
+             min: [0, 0, 0],
+             max: lC
+ ... (43 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L287-L300` → after: `L389-L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L389-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/292.js#L389-L407) · [Before (L287-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/292.js#L287-L300)

```diff
-           _loadTexture() {
-             let WW = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
-               iW = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-             const OW = this.bD(),
-               mW = this._texture;
-             this._texture = this._getFromCache(this.url, this._noMipmap, void 0, void 0, this._useSRGBBuffer, this.isCube);
-             const EW = () => {
-                 this.onLoadObservable.notifyObservers(this), mW && (mW.dispose(), this.bD()?.markAllMaterialsAsDirty(1)), WW && WW()
-               },
-               PW = (WW, OW) => {
-                 this._loadingError = !0, this._errorObject = {
-                   message: WW,
-                   exception: OW
-                 }, iW && iW(WW, OW), cW.h.OnTextureLoadErrorObservable.notifyObservers(this)
+         }), hD && (0, wC.jsx)("div", {
+           className: "StudioHeatmap3DUnavailable SmallTextLight",
+           children: GC("3D view isn't available in this browser.")
+         }), xD && (0, wC.jsx)("div", {
+           className: "StudioHeatmap3DCrosshair"
+         }), (0, wC.jsx)("div", {
+           className: "StudioHeatmap3DCoordinates SmallTextLight",
+           children: tD.position.map(((CC, DC) => (CC + sD[DC]).toFixed(2))).join(" ")
+         }), uD && (0, wC.jsx)(gC, {
+           heading: tD.heading,
+           pitch: tD.pitch,
+           onViewFrom: CC => {
+             const DC = KD(CC, -1),
+               lC = 0 === DC[1] ? {
+                 heading: Math.atan2(DC[0], DC[2]),
+                 pitch: 0
+ ... (3 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L302-L311` → after: `L409-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L409-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/292.js#L409-L425) · [Before (L302-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/292.js#L302-L311)

```diff
-             this._texture ? this._texture.isReady ? NW.d.SetImmediate((() => EW())) : this._texture.onLoadedObservable.add((() => EW())) : (this._prefiltered ? this._texture = this._getEngine().createPrefilteredCubeTexture(this.url, OW, this._lodScale, this._lodOffset, WW, PW, th … [truncated]
-           }
-           clone() {
-             let iW = 0;
-             const OW = this.irradianceTexture,
-               mW = ZW.d.Clone((() => {
-                 const OW = new WW(this.url, this.bD() || this._getEngine(), this._extensions, this._noMipmap, this._files);
-                 return iW = OW.uniqueId, OW
-               }), this);
-             return mW.uniqueId = iW, OW && !this.irradianceTexture && (this.irradianceTexture = OW), mW
+             BD(lD(eD, ID, MD, lC))
+           },
+           onTurn: (CC, DC) => {
+             BD((lC => function(CC, DC, lC, oC) {
+               return oD(CC, DC, {
+                 heading: CC.heading + lC * mC,
+                 pitch: Math.max(-qC, Math.min(qC, CC.pitch + oC * mC))
+               })
+             }(null !== lC && void 0 !== lC ? lC : FD.current.fittedView, aD(eD), CC, DC)))
+           },
+           onFlip: () => {
+             BD((CC => function(CC, DC) {
+               return oD(CC, DC, {
+                 heading: CC.heading + Math.PI,
+                 pitch: -CC.pitch
+               })
+ ... (1 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L313-L347` → after: `L427-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L427-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/292.js#L427-L440) · [Before (L313-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/292.js#L313-L347)

```diff
-         }, (() => {
-           const NW = "function" === typeof Symbol && Symbol.metadata ? Object.create(TW[Symbol.metadata] ?? null) : void 0;
-           iW = [(0, EW.M)()], OW = [(0, EW.K)()], wW = [(0, EW.K)()], sW = [(0, EW.M)("rotationY")], MW = [(0, EW.M)("files")], KW = [(0, EW.M)("forcedExtension")], SW = [(0, EW.M)("extensions")], YW = [(0, EW.x)("textureMatrix")], yW = [(0, EW.x)("textureMatrixRefraction")], (0, … [truncated]
-             kind: "getter",
-             name: "boundingBoxSize",
-             static: !1,
-             private: !1,
-             access: {
-               has: WW => "boundingBoxSize" in WW,
-               get: WW => WW.boundingBoxSize
-             },
-             metadata: NW
-           }, null, JW), (0, mW.e)(WW, null, sW, {
-             kind: "setter",
-             name: "rotationY",
-             static: !1,
- ... (19 more removed lines; see GitHub link above)
+         }), null !== JD && (0, wC.jsx)("div", {
+           className: "StudioHeatmapMapReadout SmallTextLight",
+           children: null === fC ? GC("studio:heatmapBlockReadout", {
+             x: JD.x,
+             y: JD.y,
+             z: JD.z,
+             count: (0, kC.I)(JD.value)
+           }) : fC(JD.x, JD.y, JD.z, JD.value)
+         }), (0, wC.jsxs)("div", {
+           className: "StudioHeatmapMapControls",
+           children: [OC, (0, wC.jsx)(XC.P, {
+             active: null === SD,
+             onClick: () => {
+               BD(null)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L349-L436` → after: `L442-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L442-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/292.js#L442-L448) · [Before (L349-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/292.js#L349-L436)

```diff
-             metadata: NW
-           }, hW, HW), (0, mW.e)(null, null, OW, {
-             kind: "field",
-             name: "boundingBoxPosition",
-             static: !1,
-             private: !1,
-             access: {
-               has: WW => "boundingBoxPosition" in WW,
-               get: WW => WW.boundingBoxPosition,
-               set: (WW, iW) => {
-                 WW.boundingBoxPosition = iW
-               }
-             },
-             metadata: NW
-           }, nW, uW), (0, mW.e)(null, null, MW, {
-             kind: "field",
- ... (72 more removed lines; see GitHub link above)
+             children: (0, wC.jsx)(RC.b, {
+               name: "eye"
+             })
+           })]
+         })]
+       })
+     }
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L438-L441` → after: `L450-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L450-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/292.js#L450-L556) · [Before (L438-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/292.js#L438-L441)

```diff
-     function KW(WW, iW, OW) {
-       let mW = "";
-       for (const EW of WW) mW += EW;
-       return new sW(mW, iW, null, OW, WW)
+     function gC(CC) {
+       let {
+         heading: DC,
+         pitch: lC,
+         onViewFrom: aC,
+         onTurn: PC,
+         onFlip: AC
+       } = CC;
+       const {
+         t: KC
+       } = (0, rC.E)(), LC = (0, oC.useRef)(null), vC = CD({
+         heading: DC,
+         pitch: lC
+       }), bC = DD(DC), cC = vD(vC, bC), hC = VC + HC + 2, kC = OC.flatMap((CC => [1, -1].map((DC => {
+         const lC = KD(CC.direction, DC);
+         return {
+ ... (91 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L444-L450` → after: `L559-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L559-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/292.js#L559-L582) · [Before (L444-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/292.js#L444-L450)

```diff
-     function SW(WW, iW) {
-       let OW = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-         mW = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
-       const EW = iW.useDelayedTextureLoading;
-       iW.useDelayedTextureLoading = !1;
-       const NW = new sW(WW, iW, null, !1, null, null, null, void 0, !0, OW, mW);
-       return iW.useDelayedTextureLoading = EW, NW
+     function zC(CC) {
+       var DC, lC, oC;
+       const {
+         chunkGridOrigin: aC,
+         camera: PC
+       } = CC;
+       if (null === aC) return;
+       const AC = [PC.position.x, PC.position.y, PC.position.z],
+         KC = [0, 2].map((CC => Math.floor((AC[CC] + aC[CC]) / QC.c.kc))),
+         LC = CC.chunkGridCentre;
+       if (null !== LC && LC.every(((CC, DC) => CC === KC[DC]))) return;
+       const cC = null === (DC = null === (lC = CC.chunkGrid) || void 0 === lC ? void 0 : lC.isVisible) || void 0 === DC || DC;
+       null === (oC = CC.chunkGrid) || void 0 === oC || oC.dispose();
+       const [kC, rC] = [0, 2].map(((CC, DC) => {
+         const lC = [];
+         for (let oC = KC[DC] - MC; oC <= KC[DC] + MC + 1; oC++) lC.push(oC * QC.c.kc - aC[CC]);
+ ... (8 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L453-L462` → after: `L585-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L585-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/292.js#L585-L590) · [Before (L453-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/292.js#L453-L462)

```diff
-     function YW(WW, iW, OW) {
-       const mW = ZW.d.Parse((() => {
-         let mW = !1;
-         return WW.prefiltered && (mW = WW.prefiltered), new sW(OW + (WW.url ?? WW.name), iW, WW.extensions, !1, WW.files || null, null, null, void 0, mW, WW.forcedExtension)
-       }), WW, iW);
-       if (WW.boundingBoxPosition && (mW.boundingBoxPosition = PW.q.FromArray(WW.boundingBoxPosition)), WW.boundingBoxSize && (mW.boundingBoxSize = PW.q.FromArray(WW.boundingBoxSize)), WW.animations)
-         for (let EW = 0; EW < WW.animations.length; EW++) {
-           const iW = WW.animations[EW],
-             OW = (0, wW.d)("BABYLON.Animation");
-           OW && mW.animations.push(OW.Parse(iW))
+     function YC(CC, DC, lC, oC) {
+       CC.wDC("matrix", function(CC, DC) {
+         const lC = new Float32Array(16 * DC);
+         for (let oC = 0; oC < DC; oC++) {
+           const DC = 16 * oC;
+           lC[DC] = 1, lC[DC + 5] = 1, lC[DC + 10] = 1, lC[DC + 12] = CC[3 * oC], lC[DC + 13] = CC[3 * oC + 1], lC[DC + 14] = CC[3 * oC + 2], lC[DC + 15] = 1
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L466-L576` → after: `L626-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L626-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/292.js#L626-L628) · [Before (L466-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/292.js#L466-L576)

```diff
-     MW || (MW = !0, sW.CreateFromImages = KW, sW.CreateFromPrefilteredData = SW, sW.Parse = YW, cW.h._CubeTextureParser = YW, (0, wW.h)("BABYLON.CubeTexture", sW))
-   },
-   42652: (WW, iW, OW) => {
-     OW.d(iW, {
-       d: () => wW
-     });
-     var mW = OW(39911),
-       EW = OW(41992),
-       NW = OW(41458),
-       PW = OW(41384),
-       LW = OW(41371);
-     let cW = !1;
-     class wW extends EW.h {
-       constructor(WW, iW, OW) {
-         let mW = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-           wW = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
- ... (95 more removed lines; see GitHub link above)
+ 
+     function CD(CC) {
+       return [Math.sin(CC.heading) * Math.cos(CC.pitch), -Math.sin(CC.pitch), Math.cos(CC.heading) * Math.cos(CC.pitch)]
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L578-L601` → after: `L630-L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L630-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/292.js#L630-L657) · [Before (L578-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/292.js#L578-L601)

```diff
-   },
-   42630: (WW, iW, OW) => {
-     OW.d(iW, {
-       b: () => EW
-     });
-     var mW = OW(41992);
-     class EW extends mW.h {
-       get depth() {
-         return this._depth
-       }
-       constructor(WW, iW, OW, EW, NW, PW) {
-         let LW = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
-           cW = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
-           wW = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : mW.h.TRILINEAR_SAMPLINGMODE,
-           tW = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
-           ZW = arguments.length > 10 ? arguments[10] : void 0,
- ... (8 more removed lines; see GitHub link above)
+ 
+     function DD(CC) {
+       return [Math.cos(CC), 0, -Math.sin(CC)]
+     }
+ 
+     function lD(CC, DC, lC) {
+       let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
+         heading: tC,
+         pitch: FC
+       };
+       const aC = [CC.max[0] - CC.min[0], CC.max[1] - CC.min[1], CC.max[2] - CC.min[2]],
+         PC = CD(oC),
+         AC = DD(oC.heading),
+         KC = vD(PC, AC),
+         LC = Math.tan(lC / 2),
+         vC = LC * DC;
+ ... (12 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L603-L604` → after: `L659-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L659-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/292.js#L659-L669) · [Before (L603-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/292.js#L603-L604)

```diff
-       static CreateRGBATexture(WW, iW, OW, mW, NW) {
-         return new EW(WW, iW, OW, mW, 5, NW, !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5], arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3, arguments.length > 8 && void 0 !== … [truncated]
+     }
+ 
+     function oD(CC, DC, lC) {
+       const oC = PD(CC),
+         aC = PD(lC),
+         PC = AD(CC.position, KD(DC, -1)),
+         AC = [0, 1, 2].reduce(((CC, DC) => AD(CC, KD(aC[DC], LD(PC, oC[DC])))), [0, 0, 0]);
+       return {
+         position: AD(DC, AC),
+         heading: lC.heading,
+         pitch: lC.pitch
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L607-L620` → after: `L672-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L672-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/292.js#L672-L697) · [Before (L607-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/292.js#L607-L620)

```diff
-   },
-   42623: (WW, iW, OW) => {
-     OW.d(iW, {
-       e: () => mW.e
-     });
-     var mW = OW(41877);
-     (0, mW.f)()
-   },
-   41604: (WW, iW, OW) => {
-     OW.d(iW, {
-       c: () => mW.i
-     });
-     var mW = OW(41612);
-     (0, mW.e)()
+ 
+     function aD(CC) {
+       return KD(AD(CC.min, CC.max), .5)
+     }
+ 
+     function PD(CC) {
+       const DC = CD(CC),
+         lC = DD(CC.heading);
+       return [DC, lC, vD(DC, lC)]
+     }
+ 
+     function AD(CC, DC) {
+       return [CC[0] + DC[0], CC[1] + DC[1], CC[2] + DC[2]]
+     }
+ 
+     function KD(CC, DC) {
+ ... (10 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/293.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/293.js` (115 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22)

#### 1. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L4)

```diff
-   41715: (WW, iW, OW) => {
+   42756: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L6)

```diff
-       b: () => JW
+       d: () => yC,
+       g: () => RC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L8-L14` → after: `L9-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L9-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L9-L21) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L8-L14)

```diff
-     var mW = OW(41516),
-       EW = OW(41519),
-       NW = OW(38241),
-       PW = OW(41719),
-       LW = OW(41753),
-       cW = OW(41700),
-       wW = OW(41620);
+     var oC = lC(42530),
+       aC = lC(42534),
+       PC = lC(42669),
+       AC = lC(39174),
+       KC = lC(39144),
+       LC = lC(42763),
+       vC = lC(40814),
+       bC = lC(39182),
+       cC = lC(42405),
+       hC = lC(40182),
+       kC = lC(39847),
+       QC = lC(42484),
+       rC = lC(42557);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L17` → after: `L24-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L24-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L24-L28) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L17)

```diff
-       let iW, OW, PW, LW, tW, ZW, xW, lW, AW, bW, jW, UW = [],
+       let DC, lC, bC, yC, iC, XC, RC, EC, xC, nC, wC, uC, jC, SC, BC, sC, ZC, UC, TC = LC.c,
+         dC = [],
+         MC = [],
+         IC = [],
+         eC = [],
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L39-L55` → after: `L50-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L50-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L50-L297) · [Before (L39-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L39-L55)

```diff
-       return WW = class {
-         constructor() {
-           this.keysUp = (0, mW.g)(this, UW, [38]), this.keysUpward = ((0, mW.g)(this, kW), (0, mW.g)(this, sW, [33])), this.keysDown = ((0, mW.g)(this, MW), (0, mW.g)(this, KW, [40])), this.keysDownward = ((0, mW.g)(this, SW), (0, mW.g)(this, YW, [34])), this.keysLeft = ((0, mW.g … [truncated]
-         }
-         attachControl(WW) {
-           WW = wW.f.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.bD(), this._engine = this._scene.VA(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
-             this._keys.length = 0
-           })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((iW => {
-             const OW = iW.event;
-             if (!OW.metaKey)
-               if (iW.type === cW.c.KEYDOWN) {
-                 if (-1 !== this.keysUp.indexOf(OW.keyCode) || -1 !== this.keysDown.indexOf(OW.keyCode) || -1 !== this.keysLeft.indexOf(OW.keyCode) || -1 !== this.keysRight.indexOf(OW.keyCode) || -1 !== this.keysUpward.indexOf(OW.keyCode) || -1 !== this.keysDownward.indexOf(OW.key … [truncated]
-                   -1 === this._keys.indexOf(OW.keyCode) && this._keys.push(OW.keyCode), WW || OW.preventDefault()
-                 }
-               } else if (-1 !== this.keysUp.indexOf(OW.keyCode) || -1 !== this.keysDown.indexOf(OW.keyCode) || -1 !== this.keysLeft.indexOf(OW.keyCode) || -1 !== this.keysRight.indexOf(OW.keyCode) || -1 !== this.keysUpward.indexOf(OW.keyCode) || -1 !== this.keysDownward.indexOf(O … [truncated]
-               const iW = this._keys.indexOf(OW.keyCode);
- ... (1 more removed lines; see GitHub link above)
+       return CC = class extends TC {
+         get position() {
+           return this._position
+         }
+         set position(CC) {
+           this._position = CC
+         }
+         set upVector(CC) {
+           this._upVector = CC
+         }
+         get upVector() {
+           return this._upVector
+         }
+         get screenArea() {
+           let DC, lC;
+           if (this.mode === CC.PERSPECTIVE_CAMERA) this.fovMode === CC.FOVMODE_VERTICAL_FIXED ? (lC = 2 * this.minZ * Math.tan(this.fov / 2), DC = this.eQ().getAspectRatio(this) * lC) : (DC = 2 * this.minZ * Math.tan(this.fov / 2), lC = DC / this.eQ().getAspectRatio(this));
+ ... (232 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L57` → after: `L299-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L299-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L299-L311) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L57)

```diff
-           })))
+           }
+           let oC = this.customRenderTargets.length;
+           for (; --oC >= 0;) this.customRenderTargets[oC].dispose();
+           this.customRenderTargets.length = 0, this._activeMeshes.dispose(), this.YV().eQ().releaseRenderPassId(this.renderPassId), super.dispose(DC, lC)
+         }
+         get isLeftCamera() {
+           return this._isLeftCamera
+         }
+         get isRightCamera() {
+           return this._isRightCamera
+         }
+         get leftCamera() {
+           return this._rigCameras.length < 1 ? null : this._rigCameras[0]
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L59-L60` → after: `L313-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L313-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L313-L314) · [Before (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L59-L60)

```diff
-         detachControl() {
-           this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserv … [truncated]
+         get rightCamera() {
+           return this._rigCameras.length < 2 ? null : this._rigCameras[1]
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L62-L71` → after: `L316-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L316-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L316-L326) · [Before (L62-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L62-L71)

```diff
-         checkInputs() {
-           if (this._onKeyboardObserver) {
-             const WW = this.camera,
-               iW = WW.movement.input,
-               OW = iW.getEntry("keyboard", "translate"),
-               mW = iW.getEntry("keyboard", "rotate"),
-               EW = mW?.sensitivity ?? 1,
-               PW = WW._localDirection.yWW(0, 0, 0);
-             for (let NW = 0; NW < this._keys.length; NW++) {
-               const iW = this._keys[NW]; - 1 !== this.keysLeft.indexOf(iW) ? PW.x -= 1 : -1 !== this.keysUp.indexOf(iW) ? PW.z += 1 : -1 !== this.keysRight.indexOf(iW) ? PW.x += 1 : -1 !== this.keysDown.indexOf(iW) ? PW.z -= 1 : -1 !== this.keysUpward.indexOf(iW) ? PW.y += 1 : -1 … [truncated]
+         getLeftTarget() {
+           return this._rigCameras.length < 1 ? null : this._rigCameras[0].getTarget()
+         }
+         getRightTarget() {
+           return this._rigCameras.length < 2 ? null : this._rigCameras[1].getTarget()
+         }
+         setCameraRigMode(DC, lC) {
+           if (this.cameraRigMode !== DC) {
+             for (; this._rigCameras.length > 0;) {
+               const CC = this._rigCameras.pop();
+               CC && CC.dispose()
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L73-L75` → after: `L328-L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L328-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L328-L332) · [Before (L73-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L73-L75)

```diff
-             if (OW && (0 !== PW.x || 0 !== PW.y || 0 !== PW.z)) {
-               const iW = WW._computeLocalCameraSpeed() * (OW.sensitivity ?? 1);
-               PW.normalize().scaleInPlace(iW), WW.bD().useRightHandedSystem && (PW.z *= -1), WW.getViewMatrix().invertToRef(WW._cameraTransformMatrix), NW.q.TransformNormalToRef(PW, WW._cameraTransformMatrix, WW._transformedDirection), WW.cameraDirection.addInPlace(WW._transforme … [truncated]
+             if (this.cameraRigMode = DC, this._cameraRigParams = {}, this._cameraRigParams.interaxialDistance = lC.interaxialDistance || .0637, this._cameraRigParams.stereoHalfAngle = this._cameraRigParams.interaxialDistance / .0637 * (Math.PI / 180), this.cameraRigMode !== CC.RI … [truncated]
+               const CC = this.createRigCamera(this.name + "_L", 0);
+               CC && (CC._isLeftCamera = !0);
+               const DC = this.createRigCamera(this.name + "_R", 1);
+               DC && (DC._isRightCamera = !0), CC && DC && (this._rigCameras.push(CC), this._rigCameras.push(DC))
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L79-L80` → after: `L337-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L337-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L337-L359) · [Before (L79-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L79-L80)

```diff
-         getClassName() {
-           return "FreeCameraKeyboardMoveInput"
+         _setRigMode(CC) {}
+         _getVRProjectionMatrix() {
+           return KC.d.PerspectiveFovLHToRef(this._cameraRigParams.vrMetrics.aspectRatioFov, this._cameraRigParams.vrMetrics.aspectRatio, this.minZ, this.ignoreCameraMaxZ ? 0 : this.maxZ, this._cameraRigParams.vrWorkMatrix, !0, this.eQ().isNDCHalfZRange), this._cameraRigParams.vrW … [truncated]
+         }
+         setCameraRigParameter(CC, DC) {
+           this._cameraRigParams || (this._cameraRigParams = {}), this._cameraRigParams[CC] = DC, "interaxialDistance" === CC && (this._cameraRigParams.stereoHalfAngle = DC / .0637 * (Math.PI / 180))
+         }
+         createRigCamera(CC, DC) {
+           return null
+         }
+         _updateRigCameras() {
+           for (let CC = 0; CC < this._rigCameras.length; CC++) this._rigCameras[CC].minZ = this.minZ, this._rigCameras[CC].maxZ = this.ignoreCameraMaxZ ? 0 : this.maxZ, this._rigCameras[CC].fov = this.fov, this._rigCameras[CC].upVector.mF(this.upVector);
+           this.cameraRigMode === CC.RIG_MODE_STEREOSCOPIC_ANAGLYPH && (this._rigCameras[0].viewport = this._rigCameras[1].viewport = this.viewport)
+         }
+         _setupInputs() {}
+         serialize() {
+ ... (7 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L82-L83` → after: `L361-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L361-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L361-L363) · [Before (L82-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L82-L83)

```diff
-         _onLostFocus() {
-           this._keys.length = 0
+         Z5(CC) {
+           const DC = KC.k.Zero();
+           return this.getDirectionToRef(CC, DC), DC
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L85-L86` → after: `L365-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L365-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L365-L366) · [Before (L85-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L85-L86)

```diff
-         getSimpleName() {
-           return "keyboard"
+         get absoluteRotation() {
+           return this.getWorldMatrix().decompose(void 0, this._absoluteRotation), this._absoluteRotation
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L88-L90` → after: `L368-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L368-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L368-L385) · [Before (L88-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L88-L90)

```diff
-         _getLocalRotation() {
-           const WW = this.camera._calculateHandednessMultiplier();
-           return this.rotationSpeed * this._engine.getDeltaTime() / 1e3 * WW
+         getDirectionToRef(CC, DC) {
+           KC.k.TransformNormalToRef(CC, this.getWorldMatrix(), DC)
+         }
+         static GetConstructorFromName(DC, lC, oC) {
+           let aC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+             PC = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
+           const AC = LC.c.Construct(DC, lC, oC, {
+             interaxial_distance: aC,
+             isStereoscopicSideBySide: PC
+           });
+           return AC || (() => CC._CreateDefaultParsedCamera(lC, oC))
+         }
+         computeWorldMatrix() {
+           return this.getWorldMatrix()
+         }
+         _calculateHandednessMultiplier() {
+ ... (2 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L93-L96` → after: `L388-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L388-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L388-L391) · [Before (L93-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L93-L96)

```diff
-         const NW = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         iW = [(0, EW.M)()], OW = [(0, EW.M)()], PW = [(0, EW.M)()], LW = [(0, EW.M)()], tW = [(0, EW.M)()], ZW = [(0, EW.M)()], xW = [(0, EW.M)()], lW = [(0, EW.M)()], AW = [(0, EW.M)()], bW = [(0, EW.M)()], jW = [(0, EW.M)()], (0, mW.e)(null, null, iW, {
-           kind: "field",
-           name: "keysUp",
+         const PC = "function" === typeof Symbol && Symbol.metadata ? Object.create(TC[Symbol.metadata] ?? null) : void 0;
+         DC = [(0, aC.F)("position")], lC = [(0, aC.F)("upVector")], bC = [(0, aC.J)()], yC = [(0, aC.J)()], iC = [(0, aC.J)()], XC = [(0, aC.J)()], RC = [(0, aC.J)()], EC = [(0, aC.J)()], xC = [(0, aC.J)()], nC = [(0, aC.J)()], wC = [(0, aC.J)()], uC = [(0, aC.J)()], jC = [(0, aC … [truncated]
+           kind: "getter",
+           name: "orthoLeft",
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L100-L104` → after: `L395-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L395-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L395-L396) · [Before (L100-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L100-L104)

```diff
-             has: WW => "keysUp" in WW,
-             get: WW => WW.keysUp,
-             set: (WW, iW) => {
-               WW.keysUp = iW
-             }
+             has: CC => "orthoLeft" in CC,
+             get: CC => CC.orthoLeft
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L107-L109` → after: `L399-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L399-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L399-L401) · [Before (L107-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L107-L109)

```diff
-         }, UW, kW), (0, mW.e)(null, null, OW, {
-           kind: "field",
-           name: "keysUpward",
+         }, null, dC), (0, oC.g)(CC, null, yC, {
+           kind: "getter",
+           name: "orthoRight",
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L113-L117` → after: `L405-L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L405-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L405-L406) · [Before (L113-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L113-L117)

```diff
-             has: WW => "keysUpward" in WW,
-             get: WW => WW.keysUpward,
-             set: (WW, iW) => {
-               WW.keysUpward = iW
-             }
+             has: CC => "orthoRight" in CC,
+             get: CC => CC.orthoRight
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L120-L122` → after: `L409-L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L409-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L409-L411) · [Before (L120-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L120-L122)

```diff
-         }, sW, MW), (0, mW.e)(null, null, PW, {
-           kind: "field",
-           name: "keysDown",
+         }, null, dC), (0, oC.g)(CC, null, iC, {
+           kind: "getter",
+           name: "orthoBottom",
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L126-L130` → after: `L415-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L415-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L415-L416) · [Before (L126-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L126-L130)

```diff
-             has: WW => "keysDown" in WW,
-             get: WW => WW.keysDown,
-             set: (WW, iW) => {
-               WW.keysDown = iW
-             }
+             has: CC => "orthoBottom" in CC,
+             get: CC => CC.orthoBottom
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L133-L135` → after: `L419-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L419-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L419-L421) · [Before (L133-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L133-L135)

```diff
-         }, KW, SW), (0, mW.e)(null, null, LW, {
-           kind: "field",
-           name: "keysDownward",
+         }, null, dC), (0, oC.g)(CC, null, XC, {
+           kind: "getter",
+           name: "orthoTop",
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L139-L143` → after: `L425-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L425-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L425-L446) · [Before (L139-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L139-L143)

```diff
-             has: WW => "keysDownward" in WW,
-             get: WW => WW.keysDownward,
-             set: (WW, iW) => {
-               WW.keysDownward = iW
-             }
+             has: CC => "orthoTop" in CC,
+             get: CC => CC.orthoTop
+           },
+           metadata: PC
+         }, null, dC), (0, oC.g)(CC, null, wC, {
+           kind: "getter",
+           name: "inertia",
+           static: !1,
+           private: !1,
+           access: {
+             has: CC => "inertia" in CC,
+             get: CC => CC.inertia
+           },
+           metadata: PC
+         }, null, dC), (0, oC.g)(CC, null, uC, {
+           kind: "getter",
+ ... (6 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L146` → after: `L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L449) · [Before (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L146)

```diff
-         }, YW, yW), (0, mW.e)(null, null, tW, {
+         }, null, dC), (0, oC.g)(null, null, DC, {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L148` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L451) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L148)

```diff
-           name: "keysLeft",
+           name: "_position",
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L152-L153` → after: `L455-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L455-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L455-L456) · [Before (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L152-L153)

```diff
-             has: WW => "keysLeft" in WW,
-             get: WW => WW.keysLeft,
+             has: CC => "_position" in CC,
+             get: CC => CC._position,
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L155` → after: `L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L458) · [Before (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L155)

```diff
-               WW.keysLeft = iW
+               CC._position = DC
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L159` → after: `L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L462) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L159)

```diff
-         }, TW, JW), (0, mW.e)(null, null, ZW, {
+         }, MC, IC), (0, oC.g)(null, null, lC, {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L161` → after: `L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L464) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L161)

```diff
-           name: "keysRight",
+           name: "_upVector",
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L165-L166` → after: `L468-L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L468-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L468-L469) · [Before (L165-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L165-L166)

```diff
-             has: WW => "keysRight" in WW,
-             get: WW => WW.keysRight,
+             has: CC => "_upVector" in CC,
+             get: CC => CC._upVector,
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L168` → after: `L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L471) · [Before (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L168)

```diff
-               WW.keysRight = iW
+               CC._upVector = DC
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L172` → after: `L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L475) · [Before (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L172)

```diff
-         }, hW, HW), (0, mW.e)(null, null, xW, {
+         }, eC, qC), (0, oC.g)(null, null, RC, {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L174` → after: `L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L477) · [Before (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L174)

```diff
-           name: "rotationSpeed",
+           name: "fov",
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L178-L179` → after: `L481-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L481-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L481-L482) · [Before (L178-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L178-L179)

```diff
-             has: WW => "rotationSpeed" in WW,
-             get: WW => WW.rotationSpeed,
+             has: CC => "fov" in CC,
+             get: CC => CC.fov,
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L181` → after: `L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L484) · [Before (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L181)

```diff
-               WW.rotationSpeed = iW
+               CC.fov = DC
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L185` → after: `L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L488) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L185)

```diff
-         }, nW, uW), (0, mW.e)(null, null, lW, {
+         }, tC, FC), (0, oC.g)(null, null, EC, {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L187` → after: `L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L490) · [Before (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L187)

```diff
-           name: "keysRotateLeft",
+           name: "projectionPlaneTilt",
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L191-L192` → after: `L494-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L494-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L494-L495) · [Before (L191-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L191-L192)

```diff
-             has: WW => "keysRotateLeft" in WW,
-             get: WW => WW.keysRotateLeft,
+             has: CC => "projectionPlaneTilt" in CC,
+             get: CC => CC.projectionPlaneTilt,
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L194` → after: `L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L497) · [Before (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L194)

```diff
-               WW.keysRotateLeft = iW
+               CC.projectionPlaneTilt = DC
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L198` → after: `L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L501) · [Before (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L198)

```diff
-         }, oW, dW), (0, mW.e)(null, null, AW, {
+         }, JC, OC), (0, oC.g)(null, null, xC, {
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L200` → after: `L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L503) · [Before (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L200)

```diff
-           name: "keysRotateRight",
+           name: "minZ",
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L204-L205` → after: `L507-L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L507-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L507-L508) · [Before (L204-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L204-L205)

```diff
-             has: WW => "keysRotateRight" in WW,
-             get: WW => WW.keysRotateRight,
+             has: CC => "minZ" in CC,
+             get: CC => CC.minZ,
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L207` → after: `L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L510) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L207)

```diff
-               WW.keysRotateRight = iW
+               CC.minZ = DC
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L211` → after: `L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L514) · [Before (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L211)

```diff
-         }, eW, vW), (0, mW.e)(null, null, bW, {
+         }, VC, HC), (0, oC.g)(null, null, nC, {
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L213` → after: `L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L516) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L213)

```diff
-           name: "keysRotateUp",
+           name: "maxZ",
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L217-L218` → after: `L520-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L520-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L520-L521) · [Before (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L217-L218)

```diff
-             has: WW => "keysRotateUp" in WW,
-             get: WW => WW.keysRotateUp,
+             has: CC => "maxZ" in CC,
+             get: CC => CC.maxZ,
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L220` → after: `L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L523) · [Before (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L220)

```diff
-               WW.keysRotateUp = iW
+               CC.maxZ = DC
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L224` → after: `L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L527) · [Before (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L224)

```diff
-         }, gW, DW), (0, mW.e)(null, null, jW, {
+         }, WC, mC), (0, oC.g)(null, null, jC, {
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L226` → after: `L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L529) · [Before (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L226)

```diff
-           name: "keysRotateDown",
+           name: "layerMask",
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L230-L231` → after: `L533-L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L533-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L533-L534) · [Before (L230-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L230-L231)

```diff
-             has: WW => "keysRotateDown" in WW,
-             get: WW => WW.keysRotateDown,
+             has: CC => "layerMask" in CC,
+             get: CC => CC.layerMask,
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L233` → after: `L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L536) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L233)

```diff
-               WW.keysRotateDown = iW
+               CC.layerMask = DC
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L237-L333` → after: `L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L540) · [Before (L237-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L237-L333)

```diff
-         }, VW, pW), NW && Object.defineProperty(WW, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: NW
-         })
-       })(), WW
-     })();
-     LW.d.FreeCameraKeyboardMoveInput = tW;
-     var ZW = OW(38276),
-       xW = OW(41695);
-     let lW = (() => {
-       var WW;
-       let iW, OW, NW = [],
-         PW = [],
-         LW = [],
- ... (81 more removed lines; see GitHub link above)
+         }, fC, GC), (0, oC.g)(null, null, SC, {
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L335` → after: `L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L542) · [Before (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L335)

```diff
-           name: "buttons",
+           name: "fovMode",
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L339-L340` → after: `L546-L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L546-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L546-L547) · [Before (L339-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L339-L340)

```diff
-             has: WW => "buttons" in WW,
-             get: WW => WW.buttons,
+             has: CC => "fovMode" in CC,
+             get: CC => CC.fovMode,
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L342` → after: `L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L549) · [Before (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L342)

```diff
-               WW.buttons = iW
+               CC.fovMode = DC
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L346` → after: `L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L553) · [Before (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L346)

```diff
-         }, NW, PW), (0, mW.e)(null, null, OW, {
+         }, gC, zC), (0, oC.g)(null, null, BC, {
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L348` → after: `L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L555) · [Before (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L348)

```diff
-           name: "angularSensibility",
+           name: "cameraRigMode",
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L352-L353` → after: `L559-L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L559-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L559-L560) · [Before (L352-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L352-L353)

```diff
-             has: WW => "angularSensibility" in WW,
-             get: WW => WW.angularSensibility,
+             has: CC => "cameraRigMode" in CC,
+             get: CC => CC.cameraRigMode,
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L355` → after: `L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L562) · [Before (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L355)

```diff
-               WW.angularSensibility = iW
+               CC.cameraRigMode = DC
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L359-L407` → after: `L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L566) · [Before (L359-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L359-L407)

```diff
-         }, LW, cW), wW && Object.defineProperty(WW, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: wW
-         })
-       })(), WW
-     })();
-     LW.d.FreeCameraMouseInput = lW;
-     var AW = OW(41703);
-     let bW = (() => {
-       var WW;
-       let iW, OW, NW, PW = [],
-         LW = [],
-         cW = [],
-         tW = [],
- ... (33 more removed lines; see GitHub link above)
+         }, YC, NC), (0, oC.g)(null, null, sC, {
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L409` → after: `L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L568) · [Before (L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L409)

```diff
-           name: "wheelPrecisionX",
+           name: "interaxialDistance",
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L413-L414` → after: `L572-L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L572-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L572-L573) · [Before (L413-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L413-L414)

```diff
-             has: WW => "wheelPrecisionX" in WW,
-             get: WW => WW.wheelPrecisionX,
+             has: CC => "interaxialDistance" in CC,
+             get: CC => CC.interaxialDistance,
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L416` → after: `L575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L575) · [Before (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L416)

```diff
-               WW.wheelPrecisionX = iW
+               CC.interaxialDistance = DC
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L420` → after: `L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L579) · [Before (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L420)

```diff
-         }, PW, LW), (0, mW.e)(null, null, OW, {
+         }, pC, CD), (0, oC.g)(null, null, ZC, {
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L422` → after: `L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L581) · [Before (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L422)

```diff
-           name: "wheelPrecisionY",
+           name: "isStereoscopicSideBySide",
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L426-L427` → after: `L585-L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L585-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L585-L586) · [Before (L426-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L426-L427)

```diff
-             has: WW => "wheelPrecisionY" in WW,
-             get: WW => WW.wheelPrecisionY,
+             has: CC => "isStereoscopicSideBySide" in CC,
+             get: CC => CC.isStereoscopicSideBySide,
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L429` → after: `L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L588) · [Before (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L429)

```diff
-               WW.wheelPrecisionY = iW
+               CC.isStereoscopicSideBySide = DC
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L433` → after: `L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L592) · [Before (L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L433)

```diff
-         }, cW, tW), (0, mW.e)(null, null, NW, {
+         }, DD, lD), (0, oC.g)(null, null, UC, {
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L435` → after: `L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L594) · [Before (L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L435)

```diff
-           name: "wheelPrecisionZ",
+           name: "ignoreCameraMaxZ",
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L439-L440` → after: `L598-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L598-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L598-L599) · [Before (L439-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L439-L440)

```diff
-             has: WW => "wheelPrecisionZ" in WW,
-             get: WW => WW.wheelPrecisionZ,
+             has: CC => "ignoreCameraMaxZ" in CC,
+             get: CC => CC.ignoreCameraMaxZ,
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L442` → after: `L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L601) · [Before (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L442)

```diff
-               WW.wheelPrecisionZ = iW
+               CC.ignoreCameraMaxZ = DC
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L452` → after: `L611-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L611-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L611-L613) · [Before (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L452)

```diff
-       })(), WW
+       })(), CC._CreateDefaultParsedCamera = (CC, DC) => {
+         throw (0, cC.l)("UniversalCamera")
+       }, CC.PERSPECTIVE_CAMERA = 0, CC.ORTHOGRAPHIC_CAMERA = 1, CC.FOVMODE_VERTICAL_FIXED = 0, CC.FOVMODE_HORIZONTAL_FIXED = 1, CC.RIG_MODE_NONE = 0, CC.RIG_MODE_STEREOSCOPIC_ANAGLYPH = 10, CC.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL = 11, CC.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CRO … [truncated]
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L454-L509` → after: `L615-L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L615-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L615-L630) · [Before (L454-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L454-L509)

```diff
-     var jW;
-     ! function(WW) {
-       WW[WW.MoveRelative = 0] = "MoveRelative", WW[WW.RotateRelative = 1] = "RotateRelative", WW[WW.MoveScene = 2] = "MoveScene"
-     }(jW || (jW = {}));
-     let UW = (() => {
-       var WW;
-       let iW, OW, PW, LW, cW, wW, tW, ZW, xW, lW = bW,
-         AW = [];
-       return WW = class extends lW {
-         constructor() {
-           super(...arguments), this.camera = (0, mW.g)(this, AW), this._moveRelative = NW.q.Zero(), this._rotateRelative = NW.q.Zero(), this._moveScene = NW.q.Zero(), this._wheelXAction = jW.MoveRelative, this._wheelXActionCoordinate = 0, this._wheelYAction = jW.MoveRelative, thi … [truncated]
-         }
-         getClassName() {
-           return "FreeCameraMouseWheelInput"
-         }
-         set wheelXMoveRelative(WW) {
- ... (40 more removed lines; see GitHub link above)
+ 
+     function iC(CC, DC) {
+       const lC = CC.type,
+         oC = yC.GetConstructorFromName(lC, CC.name, DC, CC.interaxial_distance, CC.isStereoscopicSideBySide),
+         aC = rC.e.Parse(oC, CC, DC);
+       if (void 0 !== CC.parentId && (aC._waitingParentId = CC.parentId), void 0 !== CC.parentInstanceIndex && (aC._waitingParentInstanceIndex = CC.parentInstanceIndex), aC.inputs && (aC.inputs.parse(CC), aC._setupInputs()), CC.upVector && (aC.upVector = KC.k.FromArray(CC.upVector … [truncated]
+         const DC = CC.interaxial_distance ? {
+           interaxialDistance: CC.interaxial_distance
+         } : {};
+         aC.setCameraRigMode(CC.cameraRigMode, DC)
+       }
+       if (CC.animations) {
+         for (let DC = 0; DC < CC.animations.length; DC++) {
+           const lC = CC.animations[DC],
+             oC = (0, bC.e)("BABYLON.Animation");
+           oC && aC.animations.push(oC.Parse(lC))
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L511-L512` → after: `L632-L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L632-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L632-L718) · [Before (L511-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L511-L512)

```diff
-         set wheelYMoveScene(WW) {
-           null === WW && this._wheelYAction !== jW.MoveScene || (this._wheelYAction = jW.MoveScene, this._wheelYActionCoordinate = WW)
+         LC.c.ParseAnimationRanges(aC, CC, DC)
+       }
+       return CC.autoAnimate && DC.beginAnimation(aC, CC.autoAnimateFrom, CC.autoAnimateTo, CC.autoAnimateLoop, CC.autoAnimateSpeed || 1), void 0 !== CC.isEnabled && aC.fn(CC.isEnabled), aC
+     }
+     let XC = !1;
+ 
+     function RC() {
+       XC || (XC = !0, yC.Parse = iC)
+     }
+   },
+   42774: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => aC
+     });
+     var oC = lC(39144);
+     class aC {
+ ... (71 more added lines; see GitHub link above)
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L514-L515` → after: `L720-L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L720-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L720-L726) · [Before (L514-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L514-L515)

```diff
-         get wheelYMoveScene() {
-           return this._wheelYAction !== jW.MoveScene ? null : this._wheelYActionCoordinate
+       }
+       getEntries(CC, DC, lC) {
+         const oC = [],
+           aC = this.inputMap;
+         for (let PC = 0; PC < aC.length; PC++) {
+           const AC = aC[PC];
+           AC.source === CC && AC.interaction === DC && this._entryConditionsMatch(AC, lC) && oC.push(AC)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L517-L518` → after: `L728-L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L728-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L728-L757) · [Before (L517-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L517-L518)

```diff
-         set wheelZMoveScene(WW) {
-           null === WW && this._wheelZAction !== jW.MoveScene || (this._wheelZAction = jW.MoveScene, this._wheelZActionCoordinate = WW)
+         return oC
+       }
+       addEntry(CC) {
+         const DC = this._entrySpecificity(CC);
+         let lC = this.inputMap.length;
+         for (let oC = 0; oC < this.inputMap.length; oC++)
+           if (this._entrySpecificity(this.inputMap[oC]) < DC) {
+             lC = oC;
+             break
+           } this.inputMap.splice(lC, 0, CC)
+       }
+       setInteraction(CC, DC, lC) {
+         const oC = this.resolveInteraction(CC, DC);
+         return oC && this._entryCoversAllConditionsOf(oC, DC) ? (oC.interaction = lC, !0) : (this.addEntry({
+           source: CC,
+           ...DC ?? {},
+ ... (14 more added lines; see GitHub link above)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L520-L521` → after: `L759-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L759-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L759-L766) · [Before (L520-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L520-L521)

```diff
-         get wheelZMoveScene() {
-           return this._wheelZAction !== jW.MoveScene ? null : this._wheelZActionCoordinate
+         return !0
+       }
+       setInteractions(CC, DC, lC) {
+         let oC = 0;
+         const aC = this.inputMap;
+         for (let PC = 0; PC < aC.length; PC++) {
+           const AC = aC[PC];
+           AC.source === CC && this._entryMatches(AC, DC) && (AC.interaction = lC, oC++)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L523-L529` → after: `L768-L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L768-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L768-L779) · [Before (L523-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L523-L529)

```diff
-         checkInputs() {
-           if (0 === this._wheelDeltaX && 0 === this._wheelDeltaY && 0 == this._wheelDeltaZ) return;
-           this._moveRelative.Z5(0), this._rotateRelative.Z5(0), this._moveScene.Z5(0), this._updateCamera(), this.camera.bD().useRightHandedSystem && (this._moveRelative.z *= -1);
-           const WW = NW.d.Zero();
-           this.camera.getViewMatrix().invertToRef(WW);
-           const iW = NW.q.Zero();
-           NW.q.TransformNormalToRef(this._moveRelative, WW, iW), this.camera.cameraRotation.x += this._rotateRelative.x / 200, this.camera.cameraRotation.y += this._rotateRelative.y / 200, this.camera.cameraDirection.addInPlace(iW), this.camera.cameraDirection.addInPlace(this._mo … [truncated]
+         return oC
+       }
+       _entryMatches(CC, DC) {
+         switch (CC.source) {
+           case "pointer":
+             return (void 0 === CC.button || CC.button === DC?.button) && this._matchModifiers(CC.modifiers, DC?.modifiers);
+           case "wheel":
+             return this._matchModifiers(CC.modifiers, DC?.modifiers);
+           case "touch":
+             return void 0 === CC.touchCount || CC.touchCount === DC?.touchCount;
+           case "keyboard":
+             return (void 0 === CC.key || (Array.isArray(CC.key) ? -1 !== CC.key.indexOf(DC?.key ?? -1) : CC.key === DC?.key)) && this._matchModifiers(CC.modifiers, DC?.modifiers)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L531-L532` → after: `L781-L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L781-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L781-L796) · [Before (L531-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L531-L532)

```diff
-         _updateCamera() {
-           this._updateCameraProperty(this._wheelDeltaX, this._wheelXAction, this._wheelXActionCoordinate), this._updateCameraProperty(this._wheelDeltaY, this._wheelYAction, this._wheelYActionCoordinate), this._updateCameraProperty(this._wheelDeltaZ, this._wheelZAction, this._whee … [truncated]
+       }
+       _entryConditionsMatch(CC, DC) {
+         if (!DC) return !0;
+         switch (CC.source) {
+           case "pointer":
+             return (!("button" in DC) || CC.button === DC.button) && (!("modifiers" in DC) || this._entryModifiersMatch(CC.modifiers, DC.modifiers));
+           case "wheel":
+             return !("modifiers" in DC) || this._entryModifiersMatch(CC.modifiers, DC.modifiers);
+           case "touch":
+             return !("touchCount" in DC) || CC.touchCount === DC.touchCount;
+           case "keyboard":
+             if ("key" in DC) {
+               if (void 0 === CC.key) return void 0 === DC.key;
+               if (void 0 === DC.key || (Array.isArray(CC.key) ? -1 === CC.key.indexOf(DC.key) : CC.key !== DC.key)) return !1
+             }
+             return !("modifiers" in DC) || this._entryModifiersMatch(CC.modifiers, DC.modifiers)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L534-L546` → after: `L798-L833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L798-L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L798-L833) · [Before (L534-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L534-L546)

```diff
-         _updateCameraProperty(WW, iW, OW) {
-           if (0 === WW) return;
-           if (null === iW || null === OW) return;
-           let mW = null;
-           switch (iW) {
-             case jW.MoveRelative:
-               mW = this._moveRelative;
-               break;
-             case jW.RotateRelative:
-               mW = this._rotateRelative;
-               break;
-             case jW.MoveScene:
-               mW = this._moveScene
+       }
+       _entrySpecificity(CC) {
+         let DC = 0;
+         return "button" in CC && void 0 !== CC.button && DC++, "key" in CC && void 0 !== CC.key && DC++, "touchCount" in CC && void 0 !== CC.touchCount && DC++, "modifiers" in CC && CC.modifiers && DC++, DC
+       }
+       _matchModifiers(CC, DC) {
+         return !CC || (void 0 === CC.ctrl || CC.ctrl === (DC?.ctrl ?? !1)) && ((void 0 === CC.shift || CC.shift === (DC?.shift ?? !1)) && (void 0 === CC.alt || CC.alt === (DC?.alt ?? !1)))
+       }
+       _entryModifiersMatch(CC, DC) {
+         if (!DC) return !CC;
+         return void 0 !== DC.ctrl || void 0 !== DC.shift || void 0 !== DC.alt ? (void 0 === DC.ctrl || CC?.ctrl === DC.ctrl) && ((void 0 === DC.shift || CC?.shift === DC.shift) && (void 0 === DC.alt || CC?.alt === DC.alt)) : !CC || void 0 === CC.ctrl && void 0 === CC.shift && voi … [truncated]
+       }
+     }
+   },
+   42752: (CC, DC, lC) => {
+     lC.d(DC, {
+ ... (20 more added lines; see GitHub link above)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L548-L556` → after: `L835-L871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L835-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L835-L871) · [Before (L548-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L548-L556)

```diff
-           switch (OW) {
-             case 0:
-               mW.set(WW, 0, 0);
-               break;
-             case 1:
-               mW.set(0, WW, 0);
-               break;
-             case 2:
-               mW.set(0, 0, WW)
+         }, (() => this._createDefaultInputMap()))
+       }
+       _createDefaultInputMap() {
+         return [{
+           source: "pointer",
+           interaction: "rotate"
+         }, {
+           source: "keyboard",
+           interaction: "translate"
+         }, {
+           source: "keyboard",
+           interaction: "rotate"
+         }, {
+           source: "touch",
+           interaction: "rotate"
+         }, {
+ ... (21 more added lines; see GitHub link above)
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L558-L581` → after: `L873-L889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L873-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L873-L889) · [Before (L558-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L558-L581)

```diff
-         }
-       }, (() => {
-         const NW = "function" === typeof Symbol && Symbol.metadata ? Object.create(lW[Symbol.metadata] ?? null) : void 0;
-         iW = [(0, EW.M)()], OW = [(0, EW.M)()], PW = [(0, EW.M)()], LW = [(0, EW.M)()], cW = [(0, EW.M)()], wW = [(0, EW.M)()], tW = [(0, EW.M)()], ZW = [(0, EW.M)()], xW = [(0, EW.M)()], (0, mW.e)(WW, null, iW, {
-           kind: "setter",
-           name: "wheelXMoveRelative",
-           static: !1,
-           private: !1,
-           access: {
-             has: WW => "wheelXMoveRelative" in WW,
-             set: (WW, iW) => {
-               WW.wheelXMoveRelative = iW
-             }
-           },
-           metadata: NW
-         }, null, AW), (0, mW.e)(WW, null, OW, {
- ... (8 more removed lines; see GitHub link above)
+           set inertia(CC) {
+             this._targetInertia = CC, this.movement && (this.movement.panInertia = CC, this.movement.rotationInertia = CC)
+           }
+           constructor(CC, DC, lC) {
+             super(CC, DC, lC, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), this.cameraDirection = new AC.k(0, 0, 0), this.cameraRotation = new AC.i(0, 0), this._targetInertia = .9, this.updateUpVectorFromRotation = (0, oC.k)(this, rC, !1), this.rotation =  … [truncated]
+           }
+           getFrontPosition(CC) {
+             this.getWorldMatrix();
+             const DC = AC.g.tQ[0],
+               lC = AC.g.tQ[1];
+             return lC.set(0, 0, this._scene.useRightHandedSystem ? -1 : 1), this.getDirectionToRef(lC, DC), DC.scaleInPlace(CC), this.globalPosition.add(DC)
+           }
+           _getLockedTargetPosition() {
+             if (!this.lockedTarget) return null;
+             if (this.lockedTarget.absolutePosition) {
+               const CC = this.lockedTarget;
+ ... (1 more added lines; see GitHub link above)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L583-L589` → after: `L891-L7552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L891-L7552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L891-L7552) · [Before (L583-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L583-L589)

```diff
-           },
-           metadata: NW
-         }, null, AW), (0, mW.e)(WW, null, PW, {
-           kind: "setter",
-           name: "wheelZMoveRelative",
-           static: !1,
-           private: !1,
+             return this.lockedTarget.absolutePosition || this.lockedTarget
+           }
+           storeState() {
+             return this._storedPosition = this.position.clone(), this._storedRotation = this.rotation.clone(), this.rotationQuaternion && (this._storedRotationQuaternion = this.rotationQuaternion.clone()), super.storeState()
+           }
+           _restoreStateValues() {
+             return !!super._restoreStateValues() && (this.position = this._storedPosition.clone(), this.rotation = this._storedRotation.clone(), this.rotationQuaternion && this._storedRotationQuaternion && (this.rotationQuaternion = this._storedRotationQuaternion.clone()), this.c … [truncated]
+           }
+           _initCache() {
+             super._initCache(), this._cache.lockedTarget = new AC.k(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotation = new AC.k(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotationQuaternion = new AC.e(Number.MAX_VALUE, Number.MAX … [truncated]
+           }
+           _updateCache(CC) {
+             CC || super._updateCache();
+             const DC = this._getLockedTargetPosition();
+             DC ? this._cache.lockedTarget ? this._cache.lockedTarget.mF(DC) : this._cache.lockedTarget = DC.clone() : this._cache.lockedTarget = null, this._cache.rotation.mF(this.rotation), this.rotationQuaternion && this._cache.rotationQuaternion.mF(this.rotationQuaternion)
+           }
+ ... (6646 more added lines; see GitHub link above)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L591` → after: `L7554-L7555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R7554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L7554-L7555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L7554-L7555) · [Before (L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L591)

```diff
-             has: WW => "wheelZMoveRelative" in WW,
+             has: CC => "_position" in CC,
+             get: CC => CC._position,
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L593` → after: `L7557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R7557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L7557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L7557) · [Before (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L593)

```diff
-               WW.wheelZMoveRelative = iW
+               CC._position = DC
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L597-L599` → after: `L7561-L7563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R7561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L7561-L7563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L7561-L7563) · [Before (L597-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L597-L599)

```diff
-         }, null, AW), (0, mW.e)(WW, null, LW, {
-           kind: "setter",
-           name: "wheelXRotateRelative",
+         }, iC, XC), (0, KC.g)(null, null, lC, {
+           kind: "field",
+           name: "_rotation",
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L603` → after: `L7567-L7568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R7567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L7567-L7568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L7567-L7568) · [Before (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L603)

```diff
-             has: WW => "wheelXRotateRelative" in WW,
+             has: CC => "_rotation" in CC,
+             get: CC => CC._rotation,
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L605` → after: `L7570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R7570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L7570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L7570) · [Before (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L605)

```diff
-               WW.wheelXRotateRelative = iW
+               CC._rotation = DC
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L609-L611` → after: `L7574-L7576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R7574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L7574-L7576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L7574-L7576) · [Before (L609-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L609-L611)

```diff
-         }, null, AW), (0, mW.e)(WW, null, cW, {
-           kind: "setter",
-           name: "wheelYRotateRelative",
+         }, RC, EC), (0, KC.g)(null, null, oC, {
+           kind: "field",
+           name: "_rotationQuaternion",
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L615` → after: `L7580-L7581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R7580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L7580-L7581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L7580-L7581) · [Before (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L615)

```diff
-             has: WW => "wheelYRotateRelative" in WW,
+             has: CC => "_rotationQuaternion" in CC,
+             get: CC => CC._rotationQuaternion,
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L617` → after: `L7583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R7583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L7583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L7583) · [Before (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L617)

```diff
-               WW.wheelYRotateRelative = iW
+               CC._rotationQuaternion = DC
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L621-L623` → after: `L7587-L7589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R7587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L7587-L7589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L7587-L7589) · [Before (L621-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L621-L623)

```diff
-         }, null, AW), (0, mW.e)(WW, null, wW, {
-           kind: "setter",
-           name: "wheelZRotateRelative",
+         }, xC, nC), (0, KC.g)(null, null, aC, {
+           kind: "field",
+           name: "_scaling",
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L627` → after: `L7593-L7594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R7593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L7593-L7594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L7593-L7594) · [Before (L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L627)

```diff
-             has: WW => "wheelZRotateRelative" in WW,
+             has: CC => "_scaling" in CC,
+             get: CC => CC._scaling,
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L629` → after: `L7596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R7596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L7596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L7596) · [Before (L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L629)

```diff
-               WW.wheelZRotateRelative = iW
+               CC._scaling = DC
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L633-L635` → after: `L7600-L7602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R7600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L7600-L7602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L7600-L7602) · [Before (L633-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L633-L635)

```diff
-         }, null, AW), (0, mW.e)(WW, null, tW, {
-           kind: "setter",
-           name: "wheelXMoveScene",
+         }, wC, uC), (0, KC.g)(null, null, PC, {
+           kind: "field",
+           name: "_billboardMode",
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L639` → after: `L7606-L7607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R7606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L7606-L7607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L7606-L7607) · [Before (L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L639)

```diff
-             has: WW => "wheelXMoveScene" in WW,
+             has: CC => "_billboardMode" in CC,
+             get: CC => CC._billboardMode,
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L641` → after: `L7609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R7609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L7609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L7609) · [Before (L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L641)

```diff
-               WW.wheelXMoveScene = iW
+               CC._billboardMode = DC
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L645-L647` → after: `L7613-L7615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R7613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L7613-L7615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L7613-L7615) · [Before (L645-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L645-L647)

```diff
-         }, null, AW), (0, mW.e)(WW, null, ZW, {
-           kind: "setter",
-           name: "wheelYMoveScene",
+         }, jC, SC), (0, KC.g)(null, null, AC, {
+           kind: "field",
+           name: "scalingDeterminant",
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L651` → after: `L7619-L7620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R7619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L7619-L7620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L7619-L7620) · [Before (L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L651)

```diff
-             has: WW => "wheelYMoveScene" in WW,
+             has: CC => "scalingDeterminant" in CC,
+             get: CC => CC.scalingDeterminant,
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L653` → after: `L7622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R7622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L7622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L7622) · [Before (L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L653)

```diff
-               WW.wheelYMoveScene = iW
+               CC.scalingDeterminant = DC
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L657-L659` → after: `L7626-L7628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R7626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L7626-L7628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L7626-L7628) · [Before (L657-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L657-L659)

```diff
-         }, null, AW), (0, mW.e)(WW, null, xW, {
-           kind: "setter",
-           name: "wheelZMoveScene",
+         }, BC, sC), (0, KC.g)(null, null, kC, {
+           kind: "field",
+           name: "_infiniteDistance",
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L663` → after: `L7632-L7633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R7632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L7632-L7633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L7632-L7633) · [Before (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L663)

```diff
-             has: WW => "wheelZMoveScene" in WW,
+             has: CC => "_infiniteDistance" in CC,
+             get: CC => CC._infiniteDistance,
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L665` → after: `L7635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R7635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L7635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L7635) · [Before (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L665)

```diff
-               WW.wheelZMoveScene = iW
+               CC._infiniteDistance = DC
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L669-L757` → after: `L7639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R7639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L7639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L7639) · [Before (L669-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L669-L757)

```diff
-         }, null, AW), NW && Object.defineProperty(WW, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: NW
-         })
-       })(), WW
-     })();
-     LW.d.FreeCameraMouseWheelInput = UW;
-     let kW = (() => {
-       var WW;
-       let iW, OW, PW = [],
-         LW = [],
-         cW = [],
-         tW = [];
-       return WW = class {
- ... (73 more removed lines; see GitHub link above)
+         }, ZC, UC), (0, KC.g)(null, null, QC, {
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L759` → after: `L7641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R7641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L7641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L7641) · [Before (L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L759)

```diff
-           name: "touchAngularSensibility",
+           name: "ignoreNonUniformScaling",
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L763-L764` → after: `L7645-L7646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R7645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L7645-L7646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L7645-L7646) · [Before (L763-L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L763-L764)

```diff
-             has: WW => "touchAngularSensibility" in WW,
-             get: WW => WW.touchAngularSensibility,
+             has: CC => "ignoreNonUniformScaling" in CC,
+             get: CC => CC.ignoreNonUniformScaling,
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L766` → after: `L7648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R7648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L7648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L7648) · [Before (L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L766)

```diff
-               WW.touchAngularSensibility = iW
+               CC.ignoreNonUniformScaling = DC
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L770` → after: `L7652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R7652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L7652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L7652) · [Before (L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L770)

```diff
-         }, PW, LW), (0, mW.e)(null, null, OW, {
+         }, TC, dC), (0, KC.g)(null, null, rC, {
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L772` → after: `L7654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R7654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L7654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L7654) · [Before (L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L772)

```diff
-           name: "touchMoveSensibility",
+           name: "reIntegrateRotationIntoRotationQuaternion",
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L776-L777` → after: `L7658-L7659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R7658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L7658-L7659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L7658-L7659) · [Before (L776-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L776-L777)

```diff
-             has: WW => "touchMoveSensibility" in WW,
-             get: WW => WW.touchMoveSensibility,
+             has: CC => "reIntegrateRotationIntoRotationQuaternion" in CC,
+             get: CC => CC.reIntegrateRotationIntoRotationQuaternion,
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L779` → after: `L7661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R7661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L7661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L7661) · [Before (L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L779)

```diff
-               WW.touchMoveSensibility = iW
+               CC.reIntegrateRotationIntoRotationQuaternion = DC
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L789` → after: `L7671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R7671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L7671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L7671) · [Before (L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L789)

```diff
-       })(), WW
+       })(), CC.BILLBOARDMODE_NONE = 0, CC.BILLBOARDMODE_X = 1, CC.BILLBOARDMODE_Y = 2, CC.BILLBOARDMODE_Z = 4, CC.BILLBOARDMODE_ALL = 7, CC.BILLBOARDMODE_USE_POSITION = 128, CC.BillboardUseParentOrientation = !1, CC._TmpRotation = cC.e.Zero(), CC._TmpScaling = cC.k.Zero(), CC._Tm … [truncated]
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L791-L808` → after: `L7673-L7682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R7673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L7673-L7682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L7673-L7682) · [Before (L791-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L791-L808)

```diff
-     LW.d.FreeCameraTouchInput = kW;
-     var sW, MW, KW, SW = OW(41415);
-     class YW extends LW.f {
-       constructor(WW) {
-         super(WW), this._mouseInput = null, this._mouseWheelInput = null
-       }
-       addKeyboard() {
-         return this.add(new tW), this
-       }
-       addMouse() {
-         let WW = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-         return this._mouseInput || (this._mouseInput = new lW(WW), this.add(this._mouseInput)), this
-       }
-       removeMouse() {
-         return this._mouseInput && this.remove(this._mouseInput), this
-       }
- ... (2 more removed lines; see GitHub link above)
+ 
+     function yC(CC, DC, lC) {
+       const oC = vC.e.Parse((() => new rC(CC.name, DC)), CC, DC, lC);
+       if (CC.localMatrix ? oC.setPreTransformMatrix(cC.d.FromArray(CC.localMatrix)) : CC.pivotMatrix && oC.setPivotMatrix(cC.d.FromArray(CC.pivotMatrix)), oC.fn(CC.isEnabled), oC._waitingParsedUniqueId = CC.uniqueId, void 0 !== CC.parentId && (oC._waitingParentId = CC.parentId),  … [truncated]
+         for (let DC = 0; DC < CC.animations.length; DC++) {
+           const lC = CC.animations[DC],
+             aC = (0, kC.e)("BABYLON.Animation");
+           aC && oC.animations.push(aC.Parse(lC))
+         }
+         hC.c.ParseAnimationRanges(oC, CC, DC)
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L810-L811` → after: `L7684-L7700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R7684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L7684-L7700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L7684-L7700) · [Before (L810-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L810-L811)

```diff
-       removeMouseWheel() {
-         return this._mouseWheelInput && this.remove(this._mouseWheelInput), this
+       return CC.autoAnimate && DC.beginAnimation(oC, CC.autoAnimateFrom, CC.autoAnimateTo, CC.autoAnimateLoop, CC.autoAnimateSpeed || 1), oC
+     }
+     let iC = !1;
+ 
+     function XC() {
+       iC || (iC = !0, rC.Parse = yC)
+     }(oC = rC.prototype).RY ?? (oC.RY = (0, QC.i)("TransformNode", "RY")), (aC = rC.prototype).applyImpulse ?? (aC.applyImpulse = (0, QC.i)("TransformNode", "applyImpulse")), (PC = rC.prototype).applyAngularImpulse ?? (PC.applyAngularImpulse = (0, QC.i)("TransformNode", "applyAng … [truncated]
+   },
+   42947: (CC, DC, lC) => {
+     function oC(CC, DC, lC) {
+       try {
+         const oC = CC.next();
+         oC.done ? DC(oC) : oC.value ? oC.value.then((() => {
+           oC.value = void 0, DC(oC)
+         }), lC) : DC(oC)
+       } catch (oC) {
+ ... (1 more added lines; see GitHub link above)
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L813-L814` → after: `L7702-L7710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R7702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L7702-L7710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L7702-L7710) · [Before (L813-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L813-L814)

```diff
-       addTouch() {
-         return this.add(new kW), this
+     }
+ 
+     function aC() {
+       let CC, DC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 25;
+       return (lC, aC, PC) => {
+         const AC = performance.now();
+         void 0 === CC || AC - CC > DC ? (CC = AC, setTimeout((() => {
+           oC(lC, aC, PC)
+         }), 0)) : oC(lC, aC, PC)
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L816-L817` → after: `L7712-L7741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R7712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L7712-L7741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L7712-L7741) · [Before (L816-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L816-L817)

```diff
-       clear() {
-         super.clear(), this._mouseInput = null
+     }
+ 
+     function PC(CC, DC, lC, oC, aC) {
+       const PC = () => {
+         let AC;
+         const KC = CC => {
+           CC.done ? lC(CC.value) : void 0 === AC ? AC = !0 : PC()
+         };
+         do {
+           AC = void 0, aC && aC.aborted ? oC(new Error("Aborted")) : DC(CC, KC, oC), void 0 === AC && (AC = !1)
+         } while (AC)
+       };
+       PC()
+     }
+ 
+     function AC(CC, DC) {
+ ... (14 more added lines; see GitHub link above)
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L819-L1033` → after: `L7743-L7749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R7743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L7743-L7749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/293.js#L7743-L7749) · [Before (L819-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/293.js#L819-L1033)

```diff
-     }(sW = YW.prototype).addDeviceOrientation ?? (sW.addDeviceOrientation = (0, SW.k)("FreeCameraInputsManager", "addDeviceOrientation")), (MW = YW.prototype).addVirtualJoystick ?? (MW.addVirtualJoystick = (0, SW.k)("FreeCameraInputsManager", "addVirtualJoystick")), (KW = YW.prot … [truncated]
-     var yW = OW(41423),
-       TW = OW(38299);
-     let JW = (() => {
-         var WW;
-         let iW, OW, LW, cW, tW = PW.d,
-           ZW = [],
-           xW = [],
-           lW = [],
-           AW = [],
-           bW = [],
-           jW = [],
-           UW = [],
-           kW = [];
-         return WW = class extends tW {
-           get angularSensibility() {
- ... (199 more removed lines; see GitHub link above)
+     }
+     lC.d(DC, {
+       b: () => aC,
+       d: () => LC,
+       e: () => KC,
+       h: () => AC
+     })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/294.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/294.js` (112 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79)

#### 1. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L4` → after: `L4-L3469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L4-L3469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L4-L3469) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L4)

```diff
-   41773: (WW, iW, OW) => {
+   42704: (CC, DC, lC) => {
+     lC.d(DC, {
+       b: () => KC,
+       e: () => rC,
+       i: () => vC,
+       l: () => LC
+     });
+     var oC = lC(42452),
+       aC = lC(40814),
+       PC = lC(42614),
+       AC = lC(42496);
+     class KC {
+       get jT() {
+         return this._isDisposed
+       }
+       constructor(CC, DC, lC) {
+ ... (3450 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L8-L16` → after: `L3473-L4595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R3473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L3473-L4595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L3473-L4595) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L8-L16)

```diff
-     var mW = OW(41516),
-       EW = OW(41519),
-       NW = OW(38241),
-       PW = OW(38372),
-       LW = OW(41732),
-       cW = OW(41649),
-       wW = OW(38299),
-       tW = OW(41710),
-       ZW = OW(41538);
+     var oC = lC(42417);
+     class aC {
+       static GetEffect(CC) {
+         return void 0 === CC.getPipelineContext ? CC.effect : CC
+       }
+       constructor(CC) {
+         let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         this._wasPreviouslyReady = !1, this._forceRebindOnNextCall = !0, this._wasPreviouslyUsingInstances = null, this.effect = null, this.defines = null, this.drawContext = CC.createDrawContext(), DC && (this.materialContext = CC.createMaterialContext())
+       }
+       setEffect(CC, DC) {
+         let lC = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+         lC || this.effect === CC || this.drawContext?._releaseUniformBufferSlots?.(), this.effect = CC, void 0 !== DC && (this.defines = DC), lC && this.drawContext?.reset()
+       }
+       dispose() {
+         let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         if (this.effect) {
+ ... (1107 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L18-L39` → after: `L4597-L5737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R4597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L4597-L5737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L4597-L5737) · [Before (L18-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L18-L39)

```diff
-       var WW, iW;
-       let OW, xW, lW, AW, bW, jW, UW, kW, sW, MW, KW, SW, YW, yW = LW.d,
-         TW = [],
-         JW = [],
-         hW = [],
-         HW = [],
-         nW = [],
-         uW = [],
-         oW = [],
-         dW = [],
-         eW = [],
-         vW = [],
-         gW = [],
-         DW = [],
-         VW = [],
-         pW = [],
- ... (6 more removed lines; see GitHub link above)
+         var CC;
+         let DC, lC, vC, kC, QC, rC, iC, nC, BC, sC, ZC, UC, TC, dC, MC, IC, eC, qC, tC, FC, JC, OC, VC, HC, WC, mC, fC, GC, gC = [],
+           zC = [],
+           YC = [],
+           NC = [],
+           pC = [],
+           CD = [],
+           DD = [],
+           lD = [],
+           oD = [],
+           aD = [],
+           PD = [],
+           AD = [],
+           KD = [],
+           LD = [],
+           vD = [],
+ ... (1125 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L41-L43` → after: `L5739-L5872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R5739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L5739-L5872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L5739-L5872) · [Before (L41-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L41-L43)

```diff
-       return WW = class extends yW {
-         get range() {
-           return this._range
+       let cC = lC;
+       for (; cC;) bC.push(cC), cC = Object.getPrototypeOf(cC);
+       for (const aC of bC)
+         if (PC(aC, oC)) {
+           const CC = aC[oC];
+           for (const DC in CC) vC[DC] = CC[DC]
+         } return aC.set(lC, vC), vC
+     }
+   },
+   42534: (CC, DC, lC) => {
+     lC.d(DC, {
+       B: () => bC,
+       F: () => cC,
+       J: () => AC,
+       b: () => RC,
+       e: () => PC,
+ ... (118 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L45-L46` → after: `L5874-L5966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R5874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L5874-L5966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L5874-L5966) · [Before (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L45-L46)

```diff
-         set range(WW) {
-           this._range = WW, this._inverseSquaredRange = 1 / (this.range * this.range)
+       }
+     }
+     XC.filter = function(CC) {
+       return (DC, lC) => iC(DC, lC, ((DC, lC) => function() {
+         for (var oC = arguments.length, aC = new Array(oC), PC = 0; PC < oC; PC++) aC[PC] = arguments[PC];
+         return CC(...aC) ? DC(...aC) : lC.apply(this, aC)
+       }))
+     }
+   },
+   42557: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => vC
+     });
+     var oC = lC(42405),
+       aC = lC(42562),
+       PC = lC(39268),
+ ... (77 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L48-L49` → after: `L5968-L6022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R5968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L5968-L6022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L5968-L6022) · [Before (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L48-L49)

```diff
-         get intensityMode() {
-           return this._intensityMode
+         return DC
+       }
+       static ParseProperties(CC, DC, lC, oC) {
+         oC || (oC = "");
+         const aC = (0, KC.f)(DC);
+         for (const KC in aC) {
+           const LC = aC[KC],
+             bC = CC[LC.sourceName || KC],
+             cC = LC.type;
+           if (void 0 !== bC && null !== bC && ("uniqueId" !== KC || vC.AllowLoadingUniqueId)) {
+             const CC = DC;
+             switch (cC) {
+               case 0:
+                 CC[KC] = bC;
+                 break;
+               case 1:
+ ... (39 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L51-L52` → after: `L6024-L6132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R6024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L6024-L6132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L6024-L6132) · [Before (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L51-L52)

```diff
-         set intensityMode(WW) {
-           this._intensityMode = WW, this._computePhotometricScale()
+       }
+       static Parse(CC, DC, lC) {
+         let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+         const PC = CC();
+         return aC.d && aC.d.AddTagsTo(PC, DC.tags), vC.ParseProperties(DC, PC, lC, oC), PC
+       }
+       static Clone(CC, DC) {
+         return LC(CC, DC, !1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {})
+       }
+       static Instanciate(CC, DC) {
+         return LC(CC, DC, !0)
+       }
+     }
+     vC.AllowLoadingUniqueId = !1, vC._ImageProcessingConfigurationParser = CC => {
+       throw (0, oC.l)("ImageProcessingConfiguration")
+     }, vC._FresnelParametersParser = CC => {
+ ... (93 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L54-L55` → after: `L6134-L6163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R6134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L6134-L6163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L6134-L6163) · [Before (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L54-L55)

```diff
-         get radius() {
-           return this._radius
+       }
+       indexOf(CC) {
+         const DC = this.data.indexOf(CC);
+         return DC >= this.length ? -1 : DC
+       }
+       contains(CC) {
+         return -1 !== this.indexOf(CC)
+       }
+     }
+     oC._GlobalId = 0;
+     class aC extends oC {
+       constructor() {
+         super(...arguments), this._duplicateId = 0
+       }
+       push(CC) {
+         super.push(CC), CC.__smartArrayFlags || (CC.__smartArrayFlags = {}), CC.__smartArrayFlags[this._id] = this._duplicateId
+ ... (14 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L57-L58` → after: `L6165-L6223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R6165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L6165-L6223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L6165-L6223) · [Before (L57-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L57-L58)

```diff
-         set radius(WW) {
-           this._radius = WW, this._computePhotometricScale()
+       }
+     }
+   },
+   42562: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => aC
+     });
+     class oC {
+       static Eval(CC, DC) {
+         return "true" === (CC = CC.match(/\([^()]*\)/g) ? CC.replace(/\([^()]*\)/g, (CC => (CC = CC.slice(1, CC.length - 1), oC._HandleParenthesisContent(CC, DC)))) : oC._HandleParenthesisContent(CC, DC)) || "false" !== CC && oC.Eval(CC, DC)
+       }
+       static _HandleParenthesisContent(CC, DC) {
+         let lC;
+         DC = DC || (CC => "true" === CC);
+         const aC = CC.split("||");
+         for (const PC in aC)
+ ... (43 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L60-L61` → after: `L6225-L6273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R6225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L6225-L6273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L6225-L6273) · [Before (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L60-L61)

```diff
-         get renderPriority() {
-           return (0, mW.b)(this, iW, "f")
+         return CC._tags
+       }
+       static AddTagsTo(CC, DC) {
+         if (!DC) return;
+         if ("string" !== typeof DC) return;
+         const lC = DC.split(" ");
+         for (const oC of lC) aC._AddTagTo(CC, oC)
+       }
+       static _AddTagTo(CC, DC) {
+         "" !== (DC = DC.trim()) && "true" !== DC && "false" !== DC && (DC.match(/[\s]/) || DC.match(/^([!]|([|]|[&]){2})/) || (aC.EnableFor(CC), CC._tags[DC] = !0))
+       }
+       static RemoveTagsFrom(CC, DC) {
+         if (!aC.HasTags(CC)) return;
+         const lC = DC.split(" ");
+         for (const oC in lC) aC._RemoveTagFrom(CC, lC[oC])
+       }
+ ... (33 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L63-L64` → after: `L6275-L6299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R6275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L6275-L6299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L6275-L6299) · [Before (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L63-L64)

```diff
-         set renderPriority(WW) {
-           (0, mW.d)(this, iW, WW, "f")
+         return DC
+       }
+       _rebuild() {
+         const CC = this._vertexBuffers[oC.l.PositionKind];
+         CC && (CC._rebuild(), this._buildIndexBuffer())
+       }
+       _prepareFrame() {
+         let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
+           DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+         const lC = this._scene.activeCamera;
+         return !!lC && (DC = DC || this._getActivePostProcesses(lC._postProcesses), !(!DC || 0 === DC.length || !this._scene.postProcessesEnabled) && (DC[0].activate(lC, CC, null !== DC && void 0 !== DC), !0))
+       }
+       directRender(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+ ... (9 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L66-L67` → after: `L6301-L6313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R6301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L6301-L6313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L6301-L6313) · [Before (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L66-L67)

```diff
-         get shadowEnabled() {
-           return this._shadowEnabled
+         KC.setDepthBuffer(!0), KC.setDepthWrite(!0)
+       }
+       _finalizeFrame(CC, DC, lC, oC) {
+         let aC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         const PC = this._scene.activeCamera;
+         if (!PC) return;
+         if (this.onBeforeRenderObservable.notifyObservers(this), 0 === (oC = oC || this._getActivePostProcesses(PC._postProcesses)).length || !this._scene.postProcessesEnabled) return;
+         const AC = this._scene.eQ();
+         for (let KC = 0, LC = oC.length; KC < LC; KC++) {
+           const vC = oC[KC];
+           if (KC < LC - 1 ? vC._outputTexture = oC[KC + 1].activate(PC, DC?.texture) : (DC ? (AC.bindFramebuffer(DC, lC, void 0, void 0, aC), vC._outputTexture = DC) : (AC.restoreDefaultFramebuffer(), vC._outputTexture = null), AC._debugInsertMarker?.(`post process ${oC[KC].name} … [truncated]
+           const bC = vC.apply();
+           bC && (vC.onBeforeRenderObservable.notifyObservers(bC), this._prepareBuffers(), AC.bindBuffers(this._vertexBuffers, this._indexBuffer, bC), AC.drawElementsType(0, 0, 6), vC.onAfterRenderObservable.notifyObservers(bC))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L69-L70` → after: `L6315-L6368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R6315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L6315-L6368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L6315-L6368) · [Before (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L69-L70)

```diff
-         set shadowEnabled(WW) {
-           this._shadowEnabled !== WW && (this._shadowEnabled = WW, this._markMeshesAsLightDirty())
+         AC.setDepthBuffer(!0), AC.setDepthWrite(!0), AC.setAlphaMode(0)
+       }
+       dispose() {
+         const CC = this._vertexBuffers[oC.l.PositionKind];
+         CC && (CC.dispose(), this._vertexBuffers[oC.l.PositionKind] = null), this._indexBuffer && (this._scene.eQ()._releaseBuffer(this._indexBuffer), this._indexBuffer = null)
+       }
+     }
+   },
+   42718: (CC, DC, lC) => {
+     lC.d(DC, {
+       b: () => vC
+     });
+     var oC = lC(42669),
+       aC = lC(39144);
+     const PC = [],
+       AC = [];
+ ... (38 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L72-L73` → after: `L6370-L6372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R6370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L6370-L6372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L6370-L6372) · [Before (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L72-L73)

```diff
-         get includedOnlyMeshes() {
-           return this._includedOnlyMeshes
+         if (vC.setStencilBuffer(!1), PC && this._edgesRenderers.length) {
+           for (let CC = 0; CC < this._edgesRenderers.length; CC++) this._edgesRenderers.data[CC].render();
+           vC.setAlphaMode(0)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L75-L76` → after: `L6374-L6400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R6374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L6374-L6400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L6374-L6400) · [Before (L75-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L75-L76)

```diff
-         set includedOnlyMeshes(WW) {
-           this._includedOnlyMeshes = WW, this._hookArrayForIncludedOnly(WW)
+         vC.setStencilBuffer(bC)
+       }
+       _renderOpaqueSorted(CC) {
+         vC._RenderSorted(CC, this._opaqueSortCompareFn, this._scene.activeCamera, !1, this.disableDepthPrePass)
+       }
+       _renderAlphaTestSorted(CC) {
+         vC._RenderSorted(CC, this._alphaTestSortCompareFn, this._scene.activeCamera, !1, this.disableDepthPrePass)
+       }
+       _renderTransparentSorted(CC) {
+         vC._RenderSorted(CC, this._transparentSortCompareFn, this._scene.activeCamera, !0, this.disableDepthPrePass)
+       }
+       static _RenderSorted(CC, DC, lC, oC, PC) {
+         let bC, cC = 0;
+         const hC = lC ? lC.globalPosition : vC._ZeroVector;
+         if (oC && DC !== vC.PainterSortCompare)
+           for (; cC < CC.length; cC++) bC = CC.data[cC], bC._alphaIndex = bC.getMesh().alphaIndex, bC._distanceToCamera = aC.k.Distance(bC.cW().YKC.centerWorld, hC);
+ ... (11 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L78-L79` → after: `L6402-L6418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R6402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L6402-L6418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L6402-L6418) · [Before (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L78-L79)

```diff
-         get excludedMeshes() {
-           return this._excludedMeshes
+       }
+       static _DrawSorted(CC, DC, lC, oC) {
+         let aC;
+         const PC = CC[0].getMesh().YV();
+         for (let AC = 0; AC < DC; AC++) {
+           if (aC = CC[AC], PC._activeMeshesFrozenButKeepClipping && !aC.isInFrustum(PC._frustumPlanes)) continue;
+           let DC = !1;
+           if (lC) {
+             const CC = aC.OQ();
+             if (CC && CC.needDepthPrePass && !oC) {
+               DC = !0;
+               const lC = CC.YV().eQ();
+               lC.setColorWrite(!1), lC.setAlphaMode(0), aC.render(!1), lC.setColorWrite(!0)
+             }
+           }
+           const KC = aC._renderingMesh;
+ ... (1 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L81-L82` → after: `L6420-L6434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R6420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L6420-L6434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L6420-L6434) · [Before (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L81-L82)

```diff
-         set excludedMeshes(WW) {
-           this._excludedMeshes = WW, this._hookArrayForExcluded(WW)
+       }
+       static _StableSort(CC, DC, lC) {
+         for (let oC = 0; oC < DC; oC += 16) {
+           const aC = Math.min(oC + 16, DC);
+           for (let DC = oC + 1; DC < aC; DC++) {
+             const aC = CC[DC];
+             let PC = oC,
+               AC = DC;
+             for (; PC < AC;) {
+               const DC = PC + AC >>> 1;
+               lC(aC, CC[DC]) < 0 ? AC = DC : PC = DC + 1
+             }
+             for (let lC = DC; lC > PC; lC--) CC[lC] = CC[lC - 1];
+             CC[PC] = aC
+           }
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L84-L85` → after: `L6436-L6460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R6436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L6436-L6460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L6436-L6460) · [Before (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L84-L85)

```diff
-         get excludeWithLayerMask() {
-           return this._excludeWithLayerMask
+         if (!(DC <= 16)) {
+           LC(PC, DC);
+           try {
+             let oC = CC,
+               aC = PC;
+             for (let CC = 16; CC < DC; CC *= 2) {
+               for (let AC = 0; AC < DC; AC += 2 * CC) {
+                 const PC = Math.min(AC + CC, DC),
+                   KC = Math.min(AC + 2 * CC, DC);
+                 let LC = AC,
+                   vC = PC,
+                   bC = AC;
+                 if (PC < KC && lC(oC[PC], oC[PC - 1]) < 0)
+                   for (; LC < PC && vC < KC;) aC[bC++] = lC(oC[vC], oC[LC]) < 0 ? oC[vC++] : oC[LC++];
+                 for (; LC < PC;) aC[bC++] = oC[LC++];
+                 for (; vC < KC;) aC[bC++] = oC[vC++]
+ ... (9 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L87-L88` → after: `L6462-L6503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R6462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L6462-L6503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L6462-L6503) · [Before (L87-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L87-L88)

```diff
-         set excludeWithLayerMask(WW) {
-           this._excludeWithLayerMask = WW, this._resyncMeshes()
+       }
+       static defaultTransparentSortCompare(CC, DC) {
+         return CC._alphaIndex > DC._alphaIndex ? 1 : CC._alphaIndex < DC._alphaIndex ? -1 : vC.backToFrontSortCompare(CC, DC)
+       }
+       static backToFrontSortCompare(CC, DC) {
+         return CC._distanceToCamera < DC._distanceToCamera ? 1 : CC._distanceToCamera > DC._distanceToCamera ? -1 : 0
+       }
+       static frontToBackSortCompare(CC, DC) {
+         return CC._distanceToCamera < DC._distanceToCamera ? -1 : CC._distanceToCamera > DC._distanceToCamera ? 1 : 0
+       }
+       static PainterSortCompare(CC, DC) {
+         const lC = CC.getMesh(),
+           oC = DC.getMesh();
+         return lC.material && oC.material ? lC.material.uniqueId - oC.material.uniqueId : lC.uniqueId - oC.uniqueId
+       }
+       prepare() {
+ ... (26 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L90-L91` → after: `L6505-L6513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R6505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L6505-L6513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L6505-L6513) · [Before (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L90-L91)

```diff
-         get includeOnlyWithLayerMask() {
-           return this._includeOnlyWithLayerMask
+         this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
+       }
+       _renderSprites() {
+         if (!this._scene.spritesEnabled || 0 === this._spriteManagers.length) return;
+         const CC = this._scene.activeCamera;
+         this._scene.onBeforeSpritesRenderingObservable.notifyObservers(this._scene);
+         for (let DC = 0; DC < this._spriteManagers.length; DC++) {
+           const lC = this._spriteManagers.data[DC];
+           0 !== (CC && CC.layerMask & lC.layerMask) && lC.render()
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L93-L94` → after: `L6515-L6553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R6515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L6515-L6553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L6515-L6553) · [Before (L93-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L93-L94)

```diff
-         set includeOnlyWithLayerMask(WW) {
-           this._includeOnlyWithLayerMask = WW, this._resyncMeshes()
+         this._scene.onAfterSpritesRenderingObservable.notifyObservers(this._scene)
+       }
+     }
+     vC._ZeroVector = aC.k.Zero()
+   },
+   42715: (CC, DC, lC) => {
+     lC.d(DC, {
+       b: () => PC
+     });
+     var oC = lC(42718);
+     class aC {}
+     class PC {
+       get disableDepthPrePass() {
+         return this._disableDepthPrePass
+       }
+       set disableDepthPrePass(CC) {
+ ... (23 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L96-L97` → after: `L6555-L6599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R6555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L6555-L6599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L6555-L6599) · [Before (L96-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L96-L97)

```diff
-         get lightmapMode() {
-           return this._lightmapMode
+       }
+       get renderingGroups() {
+         return this._renderingGroups
+       }
+       getRenderingGroup(CC) {
+         const DC = CC || 0;
+         return this._prepareRenderingGroup(DC), this._renderingGroups[DC]
+       }
+       _clearDepthStencilBuffer() {
+         let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
+           DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         this._depthStencilBufferAlreadyCleaned || (this._scene.eQ().clear(null, !1, CC, DC), this._depthStencilBufferAlreadyCleaned = !0)
+       }
+       render(CC, DC, lC, oC) {
+         let aC = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
+           AC = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
+ ... (29 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L99-L100` → after: `L6601-L6622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R6601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L6601-L6622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L6601-L6622) · [Before (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L99-L100)

```diff
-         set lightmapMode(WW) {
-           this._lightmapMode !== WW && (this._lightmapMode = WW, this._markMeshesAsLightDirty())
+       }
+       reset() {
+         if (!this.maintainStateBetweenFrames)
+           for (let CC = PC.MIN_RENDERINGGROUPS; CC < PC.MAX_RENDERINGGROUPS; CC++) {
+             const DC = this._renderingGroups[CC];
+             DC && DC.prepare()
+           }
+       }
+       resetSprites() {
+         if (!this.maintainStateBetweenFrames)
+           for (let CC = PC.MIN_RENDERINGGROUPS; CC < PC.MAX_RENDERINGGROUPS; CC++) {
+             const DC = this._renderingGroups[CC];
+             DC && DC.prepareSprites()
+           }
+       }
+       dispose() {
+ ... (6 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L102-L103` → after: `L6624-L6643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R6624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L6624-L6643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L6624-L6643) · [Before (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L102-L103)

```diff
-         getViewMatrix(WW) {
-           return null
+       }
+       _prepareRenderingGroup(CC) {
+         void 0 === this._renderingGroups[CC] && (this._renderingGroups[CC] = new oC.b(CC, this._scene, this._customOpaqueSortCompareFn[CC], this._customAlphaTestSortCompareFn[CC], this._customTransparentSortCompareFn[CC]), this._renderingGroups[CC].disableDepthPrePass = this._dis … [truncated]
+       }
+       dispatchSprites(CC) {
+         this.maintainStateBetweenFrames && CC._wasDispatched || (CC._wasDispatched = !0, this.getRenderingGroup(CC.renderingGroupId).dispatchSprites(CC))
+       }
+       dispatchParticles(CC) {
+         this.maintainStateBetweenFrames && CC._wasDispatched || (CC._wasDispatched = !0, this.getRenderingGroup(CC.renderingGroupId).dispatchParticles(CC))
+       }
+       dispatch(CC, DC, lC) {
+         void 0 === DC && (DC = CC.getMesh()), this.maintainStateBetweenFrames && CC._wasDispatched || (CC._wasDispatched = !0, this.getRenderingGroup(DC.renderingGroupId).dispatch(CC, DC, lC))
+       }
+       setRenderingOrder(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+ ... (4 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L105-L106` → after: `L6645-L6652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R6645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L6645-L6652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L6645-L6652) · [Before (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L105-L106)

```diff
-         getProjectionMatrix(WW, iW) {
-           return null
+       }
+       setRenderingAutoClearDepthStencil(CC, DC) {
+         let lC = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
+           oC = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+         this._autoClearDepthStencil[CC] = {
+           autoClear: DC,
+           depth: lC,
+           stencil: oC
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L108-L109` → after: `L6654-L6705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R6654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L6654-L6705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L6654-L6705) · [Before (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L108-L109)

```diff
-         constructor(OW, EW, NW) {
-           super(OW, EW, !1), this.diffuse = ((0, mW.g)(this, TW), (0, mW.g)(this, JW, new PW.b(1, 1, 1))), this.specular = ((0, mW.g)(this, hW), (0, mW.g)(this, HW, new PW.b(1, 1, 1))), this.falloffType = ((0, mW.g)(this, nW), (0, mW.g)(this, uW, WW.FALLOFF_DEFAULT)), this.intens … [truncated]
+       }
+       getAutoClearDepthStencilSetup(CC) {
+         return this._autoClearDepthStencil[CC]
+       }
+     }
+     PC.MAX_RENDERINGGROUPS = 4, PC.MIN_RENDERINGGROUPS = 0, PC.AUTOCLEAR = !0
+   },
+   42436: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => oC
+     });
+     class oC {
+       constructor(CC) {
+         this._supportBlendParametersPerTarget = CC, this._blendFunctionParameters = new Array(32), this._blendEquationParameters = new Array(16), this._blendConstants = new Array(4), this._isBlendConstantsDirty = !1, this._alphaBlend = Array(8).fill(!1), this._numTargetEnabled =  … [truncated]
+       }
+       get isDirty() {
+ ... (36 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L111-L112` → after: `L6707-L6713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R6707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L6707-L6713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L6707-L6713) · [Before (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L111-L112)

```diff
-         transferTexturesToEffect(WW, iW) {
-           return this
+         const oC = CC;
+         if (this._isAlphaBlendDirty) {
+           for (let aC = 0; aC < DC; aC++) {
+             const DC = aC < this._numTargetEnabled ? aC : 0;
+             this._alphaBlend[DC] && 0 === (lC & 1 << aC) ? oC.enableIndexed(CC.BLEND, aC) : oC.disableIndexed(CC.BLEND, aC)
+           }
+           this._isAlphaBlendDirty = !1
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L114-L121` → after: `L6715-L6718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R6715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L6715-L6718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L6715-L6718) · [Before (L114-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L114-L121)

```diff
-         _bindLight(WW, iW, OW, mW) {
-           let EW = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
-           const NW = WW.toString();
-           let LW = !1;
-           if (this._uniformBuffer.bindToEffect(OW, "Light" + NW), this._renderId !== iW.getRenderId() || this._lastUseSpecular !== mW || !this._uniformBuffer.useUbo) {
-             this._renderId = iW.getRenderId(), this._lastUseSpecular = mW;
-             const WW = this.getScaledIntensity();
-             this.transferToEffect(OW, NW), this.diffuse.scaleToRef(WW, PW.j.Color3[0]), this._uniformBuffer.updateColor4("vLightDiffuse", PW.j.Color3[0], this.range, NW), mW && (this.specular.scaleToRef(WW, PW.j.Color3[1]), this._uniformBuffer.updateColor4("vLightSpecular", PW.j. … [truncated]
+         if (this._isBlendFunctionParametersDirty) {
+           for (let CC = 0; CC < DC; CC++) {
+             const DC = CC < this._numTargetEnabled ? 4 * CC : 0;
+             oC.blendFuncSeparateIndexed(CC, this._blendFunctionParameters[DC + 0], this._blendFunctionParameters[DC + 1], this._blendFunctionParameters[DC + 2], this._blendFunctionParameters[DC + 3])
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L123-L125` → after: `L6720-L6725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R6720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L6720-L6725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L6720-L6725) · [Before (L123-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L123-L125)

```diff
-           if (this.transferTexturesToEffect(OW, NW), iW.shadowsEnabled && this.shadowEnabled && EW) {
-             const WW = this.getShadowGenerator(iW.activeCamera) ?? this.getShadowGenerator();
-             WW && (WW.bindShadowLight(NW, OW), LW = !0)
+           this._isBlendFunctionParametersDirty = !1
+         }
+         if (this._isBlendEquationParametersDirty) {
+           for (let CC = 0; CC < DC; CC++) {
+             const DC = CC < this._numTargetEnabled ? 2 * CC : 0;
+             oC.blendEquationSeparateIndexed(CC, this._blendEquationParameters[DC + 0], this._blendEquationParameters[DC + 1])
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L127` → after: `L6727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R6727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L6727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L6727) · [Before (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L127)

```diff
-           LW ? this._uniformBuffer.update() : this._uniformBuffer.bindUniformBuffer()
+           this._isBlendEquationParametersDirty = !1
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L129-L130` → after: `L6729-L6794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R6729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L6729-L6794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L6729-L6794) · [Before (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L129-L130)

```diff
-         getClassName() {
-           return "Light"
+       }
+       setAlphaMode(CC, DC) {
+         let lC = 32774;
+         switch (CC) {
+           case 0:
+             break;
+           case 7:
+             this.setAlphaBlendFunctionParameters(1, 771, 1, 1, DC);
+             break;
+           case 8:
+           case 14:
+             this.setAlphaBlendFunctionParameters(1, 771, 1, 771, DC);
+             break;
+           case 2:
+             this.setAlphaBlendFunctionParameters(770, 771, 1, 1, DC);
+             break;
+ ... (50 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L132-L136` → after: `L6796-L6866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R6796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L6796-L6866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L6796-L6866) · [Before (L132-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L132-L136)

```diff
-         toString(WW) {
-           let iW = "Name: " + this.name;
-           if (iW += ", type: " + ["Point", "Directional", "Spot", "Hemispheric", "Clustered"][this.getTypeID()], this.animations)
-             for (let OW = 0; OW < this.animations.length; OW++) iW += ", animation[0]: " + this.animations[OW].toString(WW);
-           return iW
+         this.setAlphaEquationParameters(lC, lC, DC)
+       }
+     }
+   },
+   42736: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => oC
+     });
+     class oC {}
+     oC._IsPickingAvailable = !1
+   },
+   42644: (CC, DC, lC) => {
+     lC.d(DC, {
+       b: () => Kl,
+       e: () => Pl
+     });
+ ... (55 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L138-L139` → after: `L6868-L6959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R6868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L6868-L6959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L6868-L6959) · [Before (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L138-L139)

```diff
-         _syncParentEnabledState() {
-           super._syncParentEnabledState(), this.Ay() || this._resyncMeshes()
+         return null
+       }
+     }
+     var vC = lC(42562),
+       bC = lC(39144),
+       cC = lC(42676),
+       hC = lC(42694),
+       kC = lC(42701);
+     class QC {
+       constructor(CC, DC, lC, oC, aC, PC) {
+         this.source = CC, this.pointerX = DC, this.pointerY = lC, this.meshUnderPointer = oC, this.sourceEvent = aC, this.additionalData = PC
+       }
+       static CreateNew(CC, DC, lC) {
+         const oC = CC.YV();
+         return new QC(CC, oC.pointerX, oC.pointerY, oC.meshUnderPointer || CC, DC, lC)
+       }
+ ... (76 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L141-L142` → after: `L6961-L6978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R6961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L6961-L6978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L6961-L6978) · [Before (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L141-L142)

```diff
-         WK(WW) {
-           super.WK(WW), this._resyncMeshes()
+       }
+       static _CreatePointerEvent(CC, DC, lC, oC, aC, PC, AC) {
+         const KC = this._CreateMouseEvent(CC, DC, lC, oC, aC, PC);
+         CC === uC.Mouse ? (KC.deviceType = uC.Mouse, KC.pointerId = 1, KC.pointerType = "mouse") : (KC.deviceType = uC.Touch, KC.pointerId = AC ?? DC, KC.pointerType = "touch");
+         let LC = 0;
+         return LC += aC.pollInput(CC, DC, jC.LeftClick), LC += 2 * aC.pollInput(CC, DC, jC.RightClick), LC += 4 * aC.pollInput(CC, DC, jC.MiddleClick), KC.buttons = LC, lC === jC.Move ? KC.type = "pointermove" : lC >= jC.LeftClick && lC <= jC.RightClick && (KC.type = 1 === oC ? " … [truncated]
+       }
+       static _CreateWheelEvent(CC, DC, lC, oC, aC, PC) {
+         const AC = this._CreateMouseEvent(CC, DC, lC, oC, aC, PC);
+         switch (AC.pointerId = 1, AC.type = "wheel", AC.deltaMode = dC.d.DOM_DELTA_PIXEL, AC.deltaX = 0, AC.deltaY = 0, AC.deltaZ = 0, lC) {
+           case jC.MouseWheelX:
+             AC.deltaX = oC;
+             break;
+           case jC.MouseWheelY:
+             AC.deltaY = oC;
+             break;
+ ... (2 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L144-L146` → after: `L6980-L7027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R6980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L6980-L7027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L6980-L7027) · [Before (L144-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L144-L146)

```diff
-         getShadowGenerator() {
-           let WW = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
-           return null === this._shadowGenerators ? null : this._shadowGenerators.get(WW) ?? null
+         return AC
+       }
+       static _CreateMouseEvent(CC, DC, lC, oC, aC, PC) {
+         const AC = this._CreateEvent(PC),
+           KC = aC.pollInput(CC, DC, jC.Horizontal),
+           LC = aC.pollInput(CC, DC, jC.Vertical);
+         return PC ? (AC.movementX = 0, AC.movementY = 0, AC.offsetX = AC.movementX - PC.getBoundingClientRect().x, AC.offsetY = AC.movementY - PC.getBoundingClientRect().y) : (AC.movementX = aC.pollInput(CC, DC, 10), AC.movementY = aC.pollInput(CC, DC, 11), AC.offsetX = 0, AC.off … [truncated]
+       }
+       static _CreateKeyboardEvent(CC, DC, lC, oC) {
+         const aC = this._CreateEvent(oC);
+         return this._CheckNonCharacterKeys(aC, lC), aC.deviceType = uC.Keyboard, aC.deviceSlot = 0, aC.inputIndex = CC, aC.type = 1 === DC ? "keydown" : "keyup", aC.key = String.fromCharCode(CC), aC.keyCode = CC, aC
+       }
+       static _CheckNonCharacterKeys(CC, DC) {
+         const lC = DC.isDeviceAvailable(uC.Keyboard),
+           oC = lC && 1 === DC.pollInput(uC.Keyboard, 0, 18),
+           aC = lC && 1 === DC.pollInput(uC.Keyboard, 0, 17),
+ ... (32 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L148-L149` → after: `L7029-L7063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R7029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L7029-L7063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L7029-L7063) · [Before (L148-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L148-L149)

```diff
-         getShadowGenerators() {
-           return this._shadowGenerators
+       }
+     }
+     const eC = Object.keys(jC).length / 2;
+     class qC {
+       constructor(CC, DC, lC, aC) {
+         this._inputs = [], this._keyboardActive = !1, this._pointerActive = !1, this._usingSafari = oC.j.IsSafari(), this._usingMacOs = (0, RC.i)() && /(Mac|iPhone|iPod|iPad)/i.test(navigator.platform), this._keyboardDownEvent = CC => {}, this._keyboardUpEvent = CC => {}, this._k … [truncated]
+           this._enableEvents()
+         })
+       }
+       pollInput(CC, DC, lC) {
+         const aC = this._inputs[CC][DC];
+         if (!aC) throw `Unable to find device ${uC[CC]}`;
+         CC >= uC.DualShock && CC <= uC.DualSense && this._updateDevice(CC, DC, lC);
+         const PC = aC[lC];
+         if (void 0 === PC) throw `Unable to find input ${lC} for device ${uC[CC]} in slot ${DC}`;
+         return lC === jC.Move && oC.j.Warn("Unable to provide information for PointerInput.Move.  Try using PointerInput.Horizontal or PointerInput.Vertical for move data."), PC
+ ... (19 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L151-L152` → after: `L7065-L7072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R7065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L7065-L7072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L7065-L7072) · [Before (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L151-L152)

```diff
-         getAbsolutePosition() {
-           return NW.q.Zero()
+       }
+       _disableEvents() {
+         this._elementToAttachTo && (this._elementToAttachTo.removeEventListener("blur", this._keyboardBlurEvent), this._elementToAttachTo.removeEventListener("blur", this._pointerBlurEvent), this._elementToAttachTo.removeEventListener("keydown", this._keyboardDownEvent), this._el … [truncated]
+       }
+       _checkForConnectedDevices() {
+         if (navigator.getGamepads) {
+           const CC = navigator.getGamepads();
+           for (const DC of CC) DC && this._addGamePad(DC)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L154-L155` → after: `L7074-L7090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R7074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L7074-L7090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L7074-L7090) · [Before (L154-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L154-L155)

```diff
-         canAffectMesh(WW) {
-           return !WW || !(this.includedOnlyMeshes && this.includedOnlyMeshes.length > 0 && -1 === this.includedOnlyMeshes.indexOf(WW)) && (!(this.excludedMeshes && this.excludedMeshes.length > 0 && -1 !== this.excludedMeshes.indexOf(WW)) && ((0 === this.includeOnlyWithLayerMask | … [truncated]
+         "function" === typeof matchMedia && matchMedia("(pointer:fine)").matches && this._addPointerDevice(uC.Mouse, 0, 0, 0)
+       }
+       _addGamePad(CC) {
+         const DC = this._getGamepadDeviceType(CC.id),
+           lC = CC.index;
+         this._gamepads = this._gamepads || new Array(CC.index + 1), this._registerDevice(DC, lC, CC.buttons.length + CC.axes.length), this._gamepads[lC] = DC
+       }
+       _addPointerDevice(CC, DC, lC, oC) {
+         this._pointerActive || (this._pointerActive = !0), this._registerDevice(CC, DC, eC);
+         const aC = this._inputs[CC][DC];
+         aC[0] = lC, aC[1] = oC
+       }
+       _registerDevice(CC, DC, lC) {
+         if (void 0 === DC) throw `Unable to register device ${uC[CC]} to undefined slot.`;
+         if (this._inputs[CC] || (this._inputs[CC] = {}), !this._inputs[CC][DC]) {
+           const oC = new Array(lC);
+ ... (1 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L157-L162` → after: `L7092-L7116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R7092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L7092-L7116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L7092-L7116) · [Before (L157-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L157-L162)

```diff
-         dispose(WW) {
-           let iW = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-           if (this._shadowGenerators) {
-             const WW = this._shadowGenerators.values();
-             for (let iW = WW.next(); !0 !== iW.done; iW = WW.next()) {
-               iW.value.dispose()
+       }
+       _unregisterDevice(CC, DC) {
+         this._inputs[CC][DC] && (delete this._inputs[CC][DC], this._onDeviceDisconnected(CC, DC))
+       }
+       _handleKeyActions() {
+         this._keyboardDownEvent = CC => {
+           this._keyboardActive || (this._keyboardActive = !0, this._registerDevice(uC.Keyboard, 0, 255));
+           const DC = this._inputs[uC.Keyboard][0];
+           if (DC) {
+             DC[CC.keyCode] = 1;
+             const lC = CC;
+             lC.inputIndex = CC.keyCode, this._usingMacOs && CC.metaKey && "Meta" !== CC.key && (this._metaKeys.includes(CC.keyCode) || this._metaKeys.push(CC.keyCode)), this._onInputChanged(uC.Keyboard, 0, lC)
+           }
+         }, this._keyboardUpEvent = CC => {
+           this._keyboardActive || (this._keyboardActive = !0, this._registerDevice(uC.Keyboard, 0, 255));
+           const DC = this._inputs[uC.Keyboard][0];
+ ... (9 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L164` → after: `L7118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R7118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L7118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L7118) · [Before (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L164)

```diff
-             this._shadowGenerators = null
+             this._onInputChanged(uC.Keyboard, 0, lC)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L166-L168` → after: `L7120-L7128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R7120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L7120-L7128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L7120-L7128) · [Before (L166-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L166-L168)

```diff
-           if (this.bD().stopAnimation(this), this._parentContainer) {
-             const WW = this._parentContainer.lights.indexOf(this);
-             WW > -1 && this._parentContainer.lights.splice(WW, 1), this._parentContainer = null
+         }, this._keyboardBlurEvent = () => {
+           if (this._keyboardActive) {
+             const CC = this._inputs[uC.Keyboard][0];
+             for (let DC = 0; DC < CC.length; DC++)
+               if (0 !== CC[DC]) {
+                 CC[DC] = 0;
+                 const lC = MC.CreateDeviceEvent(uC.Keyboard, 0, DC, 0, this, this._elementToAttachTo);
+                 this._onInputChanged(uC.Keyboard, 0, lC)
+               } this._usingMacOs && this._metaKeys.splice(0, this._metaKeys.length)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L170-L275` → after: `L7130-L7205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R7130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L7130-L7205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L7130-L7205) · [Before (L170-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L170-L275)

```diff
-           for (const OW of this.bD().meshes) OW._removeLightSource(this, !0);
-           this._uniformBuffer.dispose(), this.bD().removeLight(this), super.dispose(WW, iW)
-         }
-         getTypeID() {
-           return 0
-         }
-         getScaledIntensity() {
-           return this._photometricScale * this.intensity
-         }
-         clone(iW) {
-           let OW = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-           const mW = WW.GetConstructorFromName(this.getTypeID(), iW, this.bD());
-           if (!mW) return null;
-           const EW = ZW.d.Clone(mW, this);
-           return iW && (EW.name = iW), OW && (EW.parent = OW), EW.WK(this.isEnabled()), this.onClonedObservable.notifyObservers(EW), EW
-         }
- ... (90 more removed lines; see GitHub link above)
+         }, this._elementToAttachTo.addEventListener("keydown", this._keyboardDownEvent), this._elementToAttachTo.addEventListener("keyup", this._keyboardUpEvent), this._elementToAttachTo.addEventListener("blur", this._keyboardBlurEvent)
+       }
+       _handlePointerActions() {
+         this._maxTouchPoints = (0, RC.i)() && navigator.maxTouchPoints || 2, this._activeTouchIds || (this._activeTouchIds = new Array(this._maxTouchPoints));
+         for (let oC = 0; oC < this._maxTouchPoints; oC++) this._activeTouchIds[oC] = -1;
+         this._pointerMoveEvent = CC => {
+           const DC = this._getPointerType(CC);
+           let lC = DC === uC.Mouse ? 0 : this._activeTouchIds.indexOf(CC.pointerId);
+           if (DC === uC.Touch && -1 === lC) {
+             if (0 === CC.buttons) return;
+             const aC = this._activeTouchIds.indexOf(-1);
+             if (!(aC >= 0)) return void oC.j.Warn(`Max number of touches exceeded.  Ignoring touches in excess of ${this._maxTouchPoints}`);
+             lC = aC, this._activeTouchIds[aC] = CC.pointerId, this._onDeviceConnected(DC, lC)
+           }
+           this._inputs[DC] || (this._inputs[DC] = {}), this._inputs[DC][lC] || this._addPointerDevice(DC, lC, CC.clientX, CC.clientY);
+           const aC = this._inputs[DC][lC];
+ ... (60 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L277-L288` → after: `L7207-L7229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R7207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L7207-L7229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L7207-L7229) · [Before (L277-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L277-L288)

```diff
-               break;
-             case WW.LIGHTTYPEID_DIRECTIONALLIGHT:
-               switch (mW) {
-                 case WW.INTENSITYMODE_ILLUMINANCE:
-                   iW = 1;
-                   break;
-                 case WW.INTENSITYMODE_LUMINANCE: {
-                   let WW = this.radius;
-                   WW = Math.max(WW, .001);
-                   iW = 2 * Math.PI * (1 - Math.cos(WW));
-                   break
-                 }
+           } else this._pointerCancelTouch(CC.pointerId)
+         }, this._pointerLeaveEvent = CC => {
+           "pen" === CC.pointerType && this._pointerCancelTouch(CC.pointerId)
+         }, this._wheelEventName = "onwheel" in document.createElement("div") ? "wheel" : void 0 !== document.onmousewheel ? "mousewheel" : "DOMMouseScroll";
+         let CC = !1;
+         const DC = function() {};
+         try {
+           const lC = Object.defineProperty({}, "passive", {
+             get: function() {
+               CC = !0
+             }
+           });
+           this._elementToAttachTo.addEventListener("test", DC, lC), this._elementToAttachTo.removeEventListener("test", DC, lC)
+         } catch (lC) {}
+         this._pointerBlurEvent = () => {
+           if (this.isDeviceAvailable(uC.Mouse)) {
+ ... (7 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L295-L387` → after: `L7232-L7240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R7232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L7232-L7240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L7232-L7240) · [Before (L295-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L295-L387)

```diff
-           return iW
-         }
-         _reorderLightsInScene() {
-           const WW = this.bD();
-           0 != this._renderPriority && (WW.requireLightSorting = !0), this.bD().sortLightsByPriority()
-         }
-         areLightTexturesReady() {
-           return !0
-         }
-         _isReady() {
-           return !0
-         }
-       }, iW = new WeakMap, (() => {
-         const iW = "function" === typeof Symbol && Symbol.metadata ? Object.create(yW[Symbol.metadata] ?? null) : void 0;
-         OW = [(0, EW.n)()], xW = [(0, EW.n)()], lW = [(0, EW.M)()], AW = [(0, EW.M)()], bW = [(0, EW.M)()], jW = [(0, EW.M)()], UW = [(0, EW.M)()], kW = [(0, EW.M)()], sW = [(0, EW.h)("_reorderLightsInScene")], MW = [(0, EW.M)("shadowEnabled")], KW = [(0, EW.M)("excludeWithLayerM … [truncated]
-           kind: "getter",
- ... (77 more removed lines; see GitHub link above)
+           if (this.isDeviceAvailable(uC.Touch)) {
+             const CC = this._inputs[uC.Touch];
+             for (let DC = 0; DC < this._activeTouchIds.length; DC++) {
+               const lC = this._activeTouchIds[DC];
+               if (this._elementToAttachTo.hasPointerCapture?.(lC) && this._elementToAttachTo.releasePointerCapture(lC), -1 !== lC && 1 === CC[DC]?.[jC.LeftClick]) {
+                 CC[DC][jC.LeftClick] = 0;
+                 const oC = MC.CreateDeviceEvent(uC.Touch, DC, jC.LeftClick, 0, this, this._elementToAttachTo, lC);
+                 this._onInputChanged(uC.Touch, DC, oC), this._activeTouchIds[DC] = -1, this._onDeviceDisconnected(uC.Touch, DC)
+               }
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L389-L400` → after: `L7242-L7305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R7242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L7242-L7305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L7242-L7305) · [Before (L389-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L389-L400)

```diff
-           },
-           metadata: iW
-         }, uW, oW), (0, mW.e)(null, null, AW, {
-           kind: "field",
-           name: "intensity",
-           static: !1,
-           private: !1,
-           access: {
-             has: WW => "intensity" in WW,
-             get: WW => WW.intensity,
-             set: (WW, iW) => {
-               WW.intensity = iW
+           }
+         }, this._pointerWheelEvent = CC => {
+           const DC = uC.Mouse;
+           this._inputs[DC] || (this._inputs[DC] = []), this._inputs[DC][0] || (this._pointerActive = !0, this._registerDevice(DC, 0, eC));
+           const lC = this._inputs[DC][0];
+           if (lC) {
+             lC[jC.MouseWheelX] = CC.deltaX || 0, lC[jC.MouseWheelY] = CC.deltaY || CC.wheelDelta || 0, lC[jC.MouseWheelZ] = CC.deltaZ || 0;
+             const oC = CC;
+             void 0 === CC.pointerId && (CC.pointerId = this._mouseId), 0 !== lC[jC.MouseWheelX] && (oC.inputIndex = jC.MouseWheelX, this._onInputChanged(DC, 0, oC)), 0 !== lC[jC.MouseWheelY] && (oC.inputIndex = jC.MouseWheelY, this._onInputChanged(DC, 0, oC)), 0 !== lC[jC.MouseWh … [truncated]
+           }
+         }, this._usingMacOs && this._isUsingChromium && (this._pointerMacOsChromeOutEvent = CC => {
+           CC.buttons > 1 && this._pointerCancelEvent(CC)
+         }, this._elementToAttachTo.addEventListener("lostpointercapture", this._pointerMacOsChromeOutEvent)), this._elementToAttachTo.addEventListener(this._eventPrefix + "move", this._pointerMoveEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "down", this._p … [truncated]
+           passive: !1
+         }), this._pointerInputClearObserver = this._engine.onEndFrameObservable.add((() => {
+           if (this.isDeviceAvailable(uC.Mouse)) {
+ ... (48 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L402-L413` → after: `L7307-L7319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R7307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L7307-L7319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L7307-L7319) · [Before (L402-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L402-L413)

```diff
-           },
-           metadata: iW
-         }, dW, eW), (0, mW.e)(null, null, kW, {
-           kind: "field",
-           name: "_renderPriority",
-           static: !1,
-           private: !1,
-           access: {
-             has: WW => "_renderPriority" in WW,
-             get: WW => WW._renderPriority,
-             set: (WW, iW) => {
-               WW._renderPriority = iW
+           }
+           this._registeredManagers.push(CC)
+         }, this.unregisterManager = CC => {
+           const DC = this._registeredManagers.indexOf(CC);
+           DC > -1 && this._registeredManagers.splice(DC, 1)
+         };
+         const DC = Object.keys(uC).length / 2;
+         this._devices = new Array(DC);
+         const lC = (CC, DC) => {
+             this._devices[CC] || (this._devices[CC] = new Array), this._devices[CC][DC] || (this._devices[CC][DC] = DC);
+             for (const lC of this._registeredManagers) {
+               const oC = new tC(this._deviceInputSystem, CC, DC);
+               lC._addDevice(oC)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L416-L427` → after: `L7322-L7324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R7322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L7322-L7324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L7322-L7324) · [Before (L416-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L416-L427)

```diff
-           metadata: iW
-         }, vW, gW), (0, mW.e)(null, null, MW, {
-           kind: "field",
-           name: "_shadowEnabled",
-           static: !1,
-           private: !1,
-           access: {
-             has: WW => "_shadowEnabled" in WW,
-             get: WW => WW._shadowEnabled,
-             set: (WW, iW) => {
-               WW._shadowEnabled = iW
-             }
+           oC = (CC, DC) => {
+             this._devices[CC]?.[DC] && delete this._devices[CC][DC];
+             for (const lC of this._registeredManagers) lC._removeDevice(CC, DC)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L429-L439` → after: `L7326-L7536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R7326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L7326-L7536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L7326-L7536) · [Before (L429-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L429-L439)

```diff
-           metadata: iW
-         }, pW, fW), (0, mW.e)(null, null, KW, {
-           kind: "field",
-           name: "_excludeWithLayerMask",
-           static: !1,
-           private: !1,
-           access: {
-             has: WW => "_excludeWithLayerMask" in WW,
-             get: WW => WW._excludeWithLayerMask,
-             set: (WW, iW) => {
-               WW._excludeWithLayerMask = iW
+           aC = (CC, DC, lC) => {
+             if (lC)
+               for (const oC of this._registeredManagers) oC._onInputChanged(CC, DC, lC)
+           };
+         "undefined" !== typeof _native ? this._deviceInputSystem = new IC(lC, oC, aC) : this._deviceInputSystem = new qC(CC, lC, oC, aC)
+       }
+       dispose() {
+         this._deviceInputSystem.dispose()
+       }
+     }
+     class JC {
+       getDeviceSource(CC, DC) {
+         if (void 0 === DC) {
+           if (void 0 === this._firstDevice[CC]) return null;
+           DC = this._firstDevice[CC]
+         }
+ ... (195 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L441-L452` → after: `L7538-L7584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R7538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L7538-L7584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L7538-L7584) · [Before (L441-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L441-L452)

```diff
-           },
-           metadata: iW
-         }, CW, XW), (0, mW.e)(null, null, SW, {
-           kind: "field",
-           name: "_includeOnlyWithLayerMask",
-           static: !1,
-           private: !1,
-           access: {
-             has: WW => "_includeOnlyWithLayerMask" in WW,
-             get: WW => WW._includeOnlyWithLayerMask,
-             set: (WW, iW) => {
-               WW._includeOnlyWithLayerMask = iW
+             oC.hasSpecificTrigger(8) && window.setTimeout((() => {
+               const CC = lC.yk(this._unTranslatedPointerX, this._unTranslatedPointerY, (CC => CC.zr && CC.isVisible && CC.isReady() && CC.actionManager && CC.actionManager.hasSpecificTrigger(8) && CC === this._pickedDownMesh), !1, lC.cameraToUseForPointers);
+               CC?.pickedMesh && oC && 0 !== this._activePointerIdsCount && Date.now() - this._startingPointerTime > HC.LongPressDelay && !this._isPointerSwiping() && (this._startingPointerTime = 0, oC.processTrigger(8, QC.CreateNew(CC.pickedMesh, DC)))
+             }), HC.LongPressDelay)
+           }
+         } else
+           for (const PC of lC._pointerDownStage) CC = PC.action(this._unTranslatedPointerX, this._unTranslatedPointerY, CC, DC, !1);
+         let oC;
+         const aC = nC.c.POINTERDOWN;
+         CC ? (lC.onPointerDown && lC.onPointerDown(DC, CC, aC), oC = new nC.i(aC, DC, CC), this._setRayOnPointerInfo(CC, DC)) : oC = new nC.i(aC, DC, null, this), lC.onPointerObservable.hasObservers() && lC.onPointerObservable.notifyObservers(oC, aC)
+       }
+       _isPointerSwiping() {
+         return this._isSwiping
+       }
+       simulatePointerUp(CC, DC, lC) {
+         const oC = new PointerEvent("pointerup", DC);
+ ... (31 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L454-L465` → after: `L7586-L7634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R7586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L7586-L7634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L7586-L7634) · [Before (L454-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L454-L465)

```diff
-           },
-           metadata: iW
-         }, BW, qW), (0, mW.e)(null, null, YW, {
-           kind: "field",
-           name: "_lightmapMode",
-           static: !1,
-           private: !1,
-           access: {
-             has: WW => "_lightmapMode" in WW,
-             get: WW => WW._lightmapMode,
-             set: (WW, iW) => {
-               WW._lightmapMode = iW
+           }
+         }
+       }
+       isPointerCaptured() {
+         let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+         return this._pointerCaptures[CC]
+       }
+       attachControl() {
+         let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
+           DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           lC = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
+           oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+         const aC = this._scene,
+           PC = aC.eQ();
+         oC || (oC = PC.getInputElement()), this._alreadyAttached && this.detachControl(), oC && (this._alreadyAttachedTo = oC), this._deviceSourceManager = new JC(PC), this._initActionManager = CC => {
+           if (!this._meshPickProceed) {
+ ... (33 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L467-L473` → after: `L7636-L7725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R7636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L7636-L7725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L7636-L7725) · [Before (L467-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L467-L473)

```diff
-           },
-           metadata: iW
-         }, RW, GW), iW && Object.defineProperty(WW, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: iW
+           }
+           KC || oC(aC, this._currentPickResult)
+         }, this._onPointerMove = CC => {
+           if (this._updatePointerPosition(CC), this._latestPointerMoveEvents.set(CC.pointerId, {
+               event: CC,
+               pointerX: this._pointerX,
+               pointerY: this._pointerY,
+               unTranslatedPointerX: this._unTranslatedPointerX,
+               unTranslatedPointerY: this._unTranslatedPointerY
+             }), this._isSwiping || -1 === this._swipeButtonPressed || (this._isSwiping = Math.abs(this._startingPointerPosition.x - this._pointerX) > HC.DragMovementThreshold || Math.abs(this._startingPointerPosition.y - this._pointerY) > HC.DragMovementThreshold), PC.isPointerLo … [truncated]
+           if (!aC.cameraToUseForPointers && !aC.activeCamera) return;
+           if (aC.skipPointerMovePicking) return void this._processPointerMove(new kC.d, CC);
+           this._ensurePointerMovePredicate();
+           const DC = aC._registeredActions > 0 || aC.constantlyUpdateMeshUnderPointer ? this._pickMove(CC) : null;
+           this._processPointerMove(DC, CC)
+         }, this._onPointerDown = CC => {
+ ... (74 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L475-L488` → after: `L7727-L7749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R7727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L7727-L7749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L7727-L7749) · [Before (L475-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L475-L488)

```diff
-       })(), WW.FALLOFF_DEFAULT = tW.e.FALLOFF_DEFAULT, WW.FALLOFF_PHYSICAL = tW.e.FALLOFF_PHYSICAL, WW.FALLOFF_GLTF = tW.e.FALLOFF_GLTF, WW.FALLOFF_STANDARD = tW.e.FALLOFF_STANDARD, WW.LIGHTMAP_DEFAULT = tW.e.LIGHTMAP_DEFAULT, WW.LIGHTMAP_SPECULAR = tW.e.LIGHTMAP_SPECULAR, WW.LIG … [truncated]
-     })()
-   },
-   41732: (WW, iW, OW) => {
-     OW.d(iW, {
-       d: () => ZW
-     });
-     var mW = OW(41516),
-       EW = OW(38241),
-       NW = OW(41519),
-       PW = OW(38276),
-       LW = OW(38270),
-       cW = OW(41415),
-       wW = OW(41538);
+       }
+       getPointerOverMesh() {
+         return this.meshUnderPointer
+       }
+       _invalidateMesh(CC) {
+         this._pointerOverMesh === CC && (this._pointerOverMesh = null), this._pickedDownMesh === CC && (this._pickedDownMesh = null), this._pickedUpMesh === CC && (this._pickedUpMesh = null);
+         for (const DC in this._meshUnderPointerId) this._meshUnderPointerId[DC] === CC && delete this._meshUnderPointerId[DC]
+       }
+     }
+     HC.DragMovementThreshold = 10, HC.LongPressDelay = 500, HC.DoubleClickDelay = 300, HC.ExclusiveDoubleClickMode = !1;
+     var WC = lC(42472),
+       mC = lC(39268),
+       fC = lC(39847);
+     class GC {
+       static get UniqueId() {
+         const CC = this._UniqueIdCounter;
+ ... (7 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L491` → after: `L7752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R7752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L7752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L7752) · [Before (L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L491)

```diff
-         this._doNotSerialize = !1, this._isDisposed = !1, this._sceneRootNodesIndex = -1, this._isEnabled = !0, this._isParentEnabled = !0, this._isReady = !0, this._onEnabledStateChangedObservable = new PW.e, this._onEffectiveEnabledStateChangedObservable = null, this._onClonedO … [truncated]
+         this.pointerDownFastCheck = !1, this.pointerUpFastCheck = !1, this.pointerMoveFastCheck = !1, this.skipPointerMovePicking = !1, this.skipPointerDownPicking = !1, this.skipPointerUpPicking = !1
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L494-L524` → after: `L7755-L7794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R7755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L7755-L7794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L7755-L7794) · [Before (L494-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L494-L524)

```diff
-     let ZW = (() => {
-       var WW;
-       let iW, OW, ZW, xW, lW, AW = [],
-         bW = [],
-         jW = [],
-         UW = [],
-         kW = [],
-         sW = [],
-         MW = [],
-         KW = [],
-         SW = [],
-         YW = [];
-       return WW = class {
-         static AddNodeConstructor(WW, iW) {
-           this._NodeConstructors[WW] = iW
-         }
- ... (15 more removed lines; see GitHub link above)
+     var pC, CD, DD, lD, oD, aD, PD, AD, KD, LD, vD, bD, cD, hD, kD, QD, rD, yD, iD, XD, RD, ED, xD, nD, wD, uD, jD, SD, BD, sD, ZD, UD, TD, dD, MD, ID, eD, qD, tD, FD, JD, OD, VD, HD, WD, mD, fD, GD, gD, zD, YD, ND, pD, Cl = lC(40814),
+       Dl = lC(39182);
+     const ll = new bC.l,
+       ol = new bC.l;
+     var al;
+     ! function(CC) {
+       CC[CC.BackwardCompatible = 0] = "BackwardCompatible", CC[CC.Intermediate = 1] = "Intermediate", CC[CC.Aggressive = 2] = "Aggressive"
+     }(al || (al = {}));
+     class Pl {
+       static DefaultMaterialFactory(CC) {
+         throw (0, xC.l)("StandardMaterial")
+       }
+       static CollisionCoordinatorFactory() {
+         throw (0, xC.l)("DefaultCollisionCoordinator")
+       }
+       get clearColor() {
+ ... (24 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L526-L527` → after: `L7796-L8044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R7796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L7796-L8044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L7796-L8044) · [Before (L526-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L526-L527)

```diff
-         Ay() {
-           return this._nodeDataStorage._isDisposed
+       }
+       set forceWireframe(CC) {
+         this._forceWireframe !== CC && (this._forceWireframe = CC, this.markAllMaterialsAsDirty(16))
+       }
+       get forceWireframe() {
+         return this._forceWireframe
+       }
+       set skipFrustumClipping(CC) {
+         this._skipFrustumClipping !== CC && (this._skipFrustumClipping = CC)
+       }
+       get skipFrustumClipping() {
+         return this._skipFrustumClipping
+       }
+       set forcePointsCloud(CC) {
+         this._forcePointsCloud !== CC && (this._forcePointsCloud = CC, this.markAllMaterialsAsDirty(16))
+       }
+ ... (233 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L529-L533` → after: `L8046-L8198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R8046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L8046-L8198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L8046-L8198) · [Before (L529-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L529-L533)

```diff
-         set parent(WW) {
-           if (this._parentNode === WW) return;
-           const iW = this._parentNode;
-           if (this._parentNode && void 0 !== this._parentNode._children && null !== this._parentNode._children) {
-             const iW = this._parentNode._children.indexOf(this); - 1 !== iW && this._parentNode._children.splice(iW, 1), WW || this._nodeDataStorage._isDisposed || this._addToSceneRootNodes()
+       }
+       saC(CC) {
+         this._components.push(CC), this._transientComponents.push(CC);
+         const DC = CC;
+         DC.addFromContainer && DC.serialize && this._serializableComponents.push(DC)
+       }
+       _getComponent(CC) {
+         for (const DC of this._components)
+           if (DC.name === CC) return DC;
+         return null
+       }
+       get uniqueId() {
+         return this._uniqueId
+       }
+       constructor(CC, DC) {
+         this._inputManager = new HC(this), this.cameraToUseForPointers = null, this._isScene = !0, this._blockEntityCollection = !1, this.autoClear = !0, this.autoClearDepthAndStencil = !0, this._clearColor = new mC.f(.2, .2, .3, 1), this.onClearColorChangedObservable = new AC.c, … [truncated]
+ ... (137 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L535` → after: `L8200-L8211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R8200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L8200-L8211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L8200-L8211) · [Before (L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L535)

```diff
-           this._parentNode = WW, this._isDirty = !0, this._parentNode && (void 0 !== this._parentNode._children && null !== this._parentNode._children || (this._parentNode._children = new Array), this._parentNode._children.push(this), iW || this._removeFromSceneRootNodes()), this … [truncated]
+           const PC = oC.hasThinInstances || "InstancedMesh" === oC.getClassName() || "InstancedLinesMesh" === oC.getClassName() || lC.getCaps().instancedArrays && oC.instances.length > 0;
+           for (let CC = 0, DC = this._isReadyForMeshStage; CC < DC.length; CC++) {
+             DC[CC].action(oC, PC) || (aC = !1)
+           }
+           if (!DC) continue;
+           const AC = oC.material || this.defaultMaterial;
+           if (AC)
+             if (AC._storeEffectOnSubMeshes)
+               for (const CC of oC.PU) {
+                 const DC = CC.OQ();
+                 DC && DC.hasRenderTargetTextures && null != DC.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(DC) && (this._processedMaterials.push(DC), this._materialsRenderTargets.concatWithNoDuplicate(DC.getRenderTargetTextures()))
+               } else AC.hasRenderTargetTextures && null != AC.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(AC) && (this._processedMaterials.push(AC), this._materialsRenderTargets.concatWithNoDuplicate(AC.getRenderTargetTextures()))
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L537-L538` → after: `L8213-L8219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R8213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L8213-L8219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L8213-L8219) · [Before (L537-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L537-L538)

```diff
-         get parent() {
-           return this._parentNode
+         if (DC) {
+           for (CC = 0; CC < this._materialsRenderTargets.length; ++CC) {
+             this._materialsRenderTargets.data[CC].isReadyForRendering() || (aC = !1)
+           }
+           for (CC = 0; CC < this.customRenderTargets.length; ++CC) {
+             this.customRenderTargets[CC].isReadyForRendering() || (aC = !1)
+           }
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L540-L541` → after: `L8221-L8222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R8221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L8221-L8222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L8221-L8222) · [Before (L540-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L540-L541)

```diff
-         get inheritVisibility() {
-           return this._nodeDataStorage._inheritVisibility
+         for (CC = 0; CC < this.geometries.length; CC++) {
+           2 === this.geometries[CC].delayLoadState && (aC = !1)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L543-L544` → after: `L8224-L8355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R8224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L8224-L8355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L8224-L8355) · [Before (L543-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L543-L544)

```diff
-         set inheritVisibility(WW) {
-           this._nodeDataStorage._inheritVisibility = WW
+         if (this.activeCameras && this.activeCameras.length > 0)
+           for (const PC of this.activeCameras) PC.isReady(!0) || (aC = !1);
+         else this.activeCamera && (this.activeCamera.isReady(!0) || (aC = !1));
+         for (const PC of this.KU) PC.isReady() || (aC = !1);
+         if (this.proceduralTexturesEnabled)
+           for (const PC of this.proceduralTextures) PC.isReady() || (aC = !1);
+         if (this.layers)
+           for (const PC of this.layers) PC.isReady() || (aC = !1);
+         if (this.effectLayers)
+           for (const PC of this.effectLayers) PC.isLayerReady() || (aC = !1);
+         for (const PC of this._isReadyChecks) PC.isReady() || (aC = !1);
+         return lC.areAllEffectsReady() || (aC = !1), lC.currentRenderPassId = oC, aC
+       }
+       resetCachedMaterial() {
+         this._cachedMaterial = null, this._cachedEffect = null, this._cachedVisibility = null
+       }
+ ... (116 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L546-L547` → after: `L8357-L8363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R8357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L8357-L8363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L8357-L8363) · [Before (L546-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L546-L547)

```diff
-         get isVisible() {
-           return !(this.inheritVisibility && this._parentNode && !this._parentNode.isVisible) && this._nodeDataStorage._isVisible
+       }
+       jH(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         const lC = this.meshes.indexOf(CC);
+         if (-1 !== lC && (this.meshes.splice(lC, 1), CC.parent || CC._removeFromSceneRootNodes()), this._inputManager._invalidateMesh(CC), this.onMeshRemovedObservable.notifyObservers(CC), DC) {
+           const DC = CC.getChildMeshes();
+           for (const CC of DC) this.jH(CC)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L549-L550` → after: `L8365-L8377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R8365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L8365-L8377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L8365-L8377) · [Before (L549-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L549-L550)

```diff
-         set isVisible(WW) {
-           this._nodeDataStorage._isVisible = WW
+         return lC
+       }
+       addTransformNode(CC) {
+         this._blockEntityCollection || CC.YV() === this && -1 !== CC._indexInSceneTransformNodesArray || (CC._indexInSceneTransformNodesArray = this.transformNodes.length, this.transformNodes.push(CC), CC.parent || CC._addToSceneRootNodes(), this.onNewTransformNodeAddedObservable … [truncated]
+       }
+       removeTransformNode(CC) {
+         const DC = CC._indexInSceneTransformNodesArray;
+         if (-1 !== DC) {
+           if (DC !== this.transformNodes.length - 1) {
+             const CC = this.transformNodes[this.transformNodes.length - 1];
+             this.transformNodes[DC] = CC, CC._indexInSceneTransformNodesArray = DC
+           }
+           CC._indexInSceneTransformNodesArray = -1, this.transformNodes.pop(), CC.parent || CC._removeFromSceneRootNodes()
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L552-L553` → after: `L8379-L8393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R8379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L8379-L8393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L8379-L8393) · [Before (L552-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L552-L553)

```diff
-         _serializeAsParent(WW) {
-           WW.parentId = this.uniqueId
+         return this.onTransformNodeRemovedObservable.notifyObservers(CC), DC
+       }
+       removeSkeleton(CC) {
+         const DC = this.skeletons.indexOf(CC);
+         return -1 !== DC && (this.skeletons.splice(DC, 1), this.onSkeletonRemovedObservable.notifyObservers(CC), this._executeActiveContainerCleanup(this._activeSkeletons)), DC
+       }
+       removeMorphTargetManager(CC) {
+         const DC = this.morphTargetManagers.indexOf(CC);
+         return -1 !== DC && this.morphTargetManagers.splice(DC, 1), DC
+       }
+       removeLight(CC) {
+         const DC = this.lights.indexOf(CC);
+         if (-1 !== DC) {
+           for (const DC of this.meshes) DC._removeLightSource(CC, !1);
+           this.lights.splice(DC, 1), this.sortLightsByPriority(), CC.parent || CC._removeFromSceneRootNodes(), this.onLightRemovedObservable.notifyObservers(CC)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L555-L556` → after: `L8395-L8400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R8395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L8395-L8400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L8395-L8400) · [Before (L555-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L555-L556)

```diff
-         _addToSceneRootNodes() {
-           -1 === this._nodeDataStorage._sceneRootNodesIndex && (this._nodeDataStorage._sceneRootNodesIndex = this._scene.rootNodes.length, this._scene.rootNodes.push(this))
+         return DC
+       }
+       removeCamera(CC) {
+         const DC = this.cameras.indexOf(CC);
+         if (-1 !== DC && (this.cameras.splice(DC, 1), CC.parent || CC._removeFromSceneRootNodes()), this.activeCameras) {
+           const DC = this.activeCameras.indexOf(CC); - 1 !== DC && this.activeCameras.splice(DC, 1)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L558-L562` → after: `L8402-L8426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R8402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L8402-L8426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L8402-L8426) · [Before (L558-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L558-L562)

```diff
-         _removeFromSceneRootNodes() {
-           if (-1 !== this._nodeDataStorage._sceneRootNodesIndex) {
-             const WW = this._scene.rootNodes,
-               iW = WW.length - 1;
-             WW[this._nodeDataStorage._sceneRootNodesIndex] = WW[iW], WW[this._nodeDataStorage._sceneRootNodesIndex]._nodeDataStorage._sceneRootNodesIndex = this._nodeDataStorage._sceneRootNodesIndex, this._scene.rootNodes.pop(), this._nodeDataStorage._sceneRootNodesIndex = -1
+         return this.activeCamera === CC && (this.cameras.length > 0 ? this.activeCamera = this.cameras[0] : this.activeCamera = null), this.onCameraRemovedObservable.notifyObservers(CC), DC
+       }
+       removeParticleSystem(CC) {
+         const DC = this.KU.indexOf(CC);
+         return -1 !== DC && (this.KU.splice(DC, 1), this._executeActiveContainerCleanup(this._activeParticleSystems)), this.onParticleSystemRemovedObservable.notifyObservers(CC), DC
+       }
+       removeAnimation(CC) {
+         const DC = this.animations.indexOf(CC);
+         return -1 !== DC && this.animations.splice(DC, 1), DC
+       }
+       stopAnimation(CC, DC, lC) {}
+       removeAnimationGroup(CC) {
+         const DC = this.animationGroups.indexOf(CC);
+         return -1 !== DC && this.animationGroups.splice(DC, 1), this.onAnimationGroupRemovedObservable.notifyObservers(CC), DC
+       }
+       removeMultiMaterial(CC) {
+ ... (9 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L565-L566` → after: `L8430-L8462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R8430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L8430-L8462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L8430-L8462) · [Before (L565-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L565-L566)

```diff
-         get animationPropertiesOverride() {
-           return this._animationPropertiesOverride ? this._animationPropertiesOverride : this._scene.animationPropertiesOverride
+         return this.onMaterialRemovedObservable.notifyObservers(CC), DC
+       }
+       removeActionManager(CC) {
+         const DC = this.actionManagers.indexOf(CC);
+         return -1 !== DC && this.actionManagers.splice(DC, 1), DC
+       }
+       removeTexture(CC) {
+         const DC = this.textures.indexOf(CC);
+         return -1 !== DC && this.textures.splice(DC, 1), this.onTextureRemovedObservable.notifyObservers(CC), DC
+       }
+       removeFrameGraph(CC) {
+         const DC = this.frameGraphs.indexOf(CC);
+         return -1 !== DC && this.frameGraphs.splice(DC, 1), this.onFrameGraphRemovedObservable.notifyObservers(CC), DC
+       }
+       removeObjectRenderer(CC) {
+         const DC = this.objectRenderers.indexOf(CC);
+ ... (17 more added lines; see GitHub link above)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L568-L569` → after: `L8464-L8553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R8464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L8464-L8553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L8464-L8553) · [Before (L568-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L568-L569)

```diff
-         set animationPropertiesOverride(WW) {
-           this._animationPropertiesOverride = WW
+       }
+       sortLightsByPriority() {
+         this.requireLightSorting && this.lights.sort(zC.e.CompareLightsPriority)
+       }
+       addCamera(CC) {
+         this._blockEntityCollection || (this.cameras.push(CC), aC.d.SetImmediate((() => {
+           this.onNewCameraAddedObservable.notifyObservers(CC)
+         })), CC.parent || CC._addToSceneRootNodes())
+       }
+       addSkeleton(CC) {
+         this._blockEntityCollection || (this.skeletons.push(CC), aC.d.SetImmediate((() => {
+           this.onNewSkeletonAddedObservable.notifyObservers(CC)
+         })))
+       }
+       addParticleSystem(CC) {
+         this._blockEntityCollection || (this.KU.push(CC), aC.d.SetImmediate((() => {
+ ... (74 more added lines; see GitHub link above)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L571-L572` → after: `L8555-L8616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R8555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L8555-L8616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L8555-L8616) · [Before (L571-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L571-L572)

```diff
-         getClassName() {
-           return "Node"
+         if (CC)
+           for (let lC = 0; lC < this.multiMaterials.length; lC++) {
+             const CC = this.multiMaterials[lC];
+             if (DC(CC)) return CC
+           }
+         return null
+       }
+       getMaterialByUniqueID(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         return this.getMaterialByUniqueId(CC, DC)
+       }
+       getMaterialByUniqueId(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         return this._getMaterial(DC, (DC => DC.uniqueId === CC))
+       }
+       getMaterialById(CC) {
+ ... (46 more added lines; see GitHub link above)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L574-L575` → after: `L8618-L8624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R8618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L8618-L8624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L8618-L8624) · [Before (L574-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L574-L575)

```diff
-         set onDispose(WW) {
-           this._onDisposeObserver && this.jD.remove(this._onDisposeObserver), this._onDisposeObserver = this.jD.add(WW)
+         return null
+       }
+       getBoneByName(CC) {
+         for (let DC = 0; DC < this.skeletons.length; DC++) {
+           const lC = this.skeletons[DC];
+           for (let DC = 0; DC < lC.bones.length; DC++)
+             if (lC.bones[DC].name === CC) return lC.bones[DC]
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L577-L578` → after: `L8626-L8679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R8626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L8626-L8679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L8626-L8679) · [Before (L577-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L577-L578)

```diff
-         get onEnabledStateChangedObservable() {
-           return this._nodeDataStorage._onEnabledStateChangedObservable
+         return null
+       }
+       getLightByName(CC) {
+         for (let DC = 0; DC < this.lights.length; DC++)
+           if (this.lights[DC].name === CC) return this.lights[DC];
+         return null
+       }
+       getLightById(CC) {
+         for (let DC = 0; DC < this.lights.length; DC++)
+           if (this.lights[DC].id === CC) return this.lights[DC];
+         return null
+       }
+       getLightByUniqueId(CC) {
+         for (let DC = 0; DC < this.lights.length; DC++)
+           if (this.lights[DC].uniqueId === CC) return this.lights[DC];
+         return null
+ ... (38 more added lines; see GitHub link above)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L580-L582` → after: `L8681-L8739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R8681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L8681-L8739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L8681-L8739) · [Before (L580-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L580-L582)

```diff
-         get onEffectiveEnabledStateChangedObservable() {
-           var WW;
-           return (WW = this._nodeDataStorage)._onEffectiveEnabledStateChangedObservable ?? (WW._onEffectiveEnabledStateChangedObservable = new PW.e)
+         return this._geometriesByUniqueId && (this._geometriesByUniqueId[CC.uniqueId] = void 0), this.geometries.pop(), this.onGeometryRemovedObservable.notifyObservers(CC), !0
+       }
+       getGeometries() {
+         return this.geometries
+       }
+       getMeshById(CC) {
+         for (let DC = 0; DC < this.meshes.length; DC++)
+           if (this.meshes[DC].id === CC) return this.meshes[DC];
+         return null
+       }
+       getMeshesById(CC) {
+         return this.meshes.filter((function(DC) {
+           return DC.id === CC
+         }))
+       }
+       getTransformNodeById(CC) {
+ ... (43 more added lines; see GitHub link above)
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L584-L585` → after: `L8741-L8808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R8741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L8741-L8808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L8741-L8808) · [Before (L584-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L584-L585)

```diff
-         get onClonedObservable() {
-           return this._nodeDataStorage._onClonedObservable
+         return null
+       }
+       getNodeById(CC) {
+         const DC = this.getMeshById(CC);
+         if (DC) return DC;
+         const lC = this.getTransformNodeById(CC);
+         if (lC) return lC;
+         const oC = this.getLightById(CC);
+         if (oC) return oC;
+         const aC = this.getCameraById(CC);
+         if (aC) return aC;
+         const PC = this.getBoneById(CC);
+         return PC || null
+       }
+       getNodeByName(CC) {
+         const DC = this.getMeshByName(CC);
+ ... (52 more added lines; see GitHub link above)
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L587-L590` → after: `L8810-L8818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R8810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L8810-L8818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L8810-L8818) · [Before (L587-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L587-L590)

```diff
-         constructor(WW) {
-           let iW = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-             OW = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-           this._isDirty = !1, this._nodeDataStorage = new tW, this.name = (0, mW.g)(this, AW, void 0), this.id = ((0, mW.g)(this, bW), (0, mW.g)(this, jW, void 0)), this.uniqueId = ((0, mW.g)(this, UW), (0, mW.g)(this, kW, void 0)), this.state = ((0, mW.g)(this, sW), (0, mW.g)(th … [truncated]
+         return null
+       }
+       getMorphTargetByName(CC) {
+         for (let DC = 0; DC < this.morphTargetManagers.length; ++DC) {
+           const lC = this.morphTargetManagers[DC];
+           for (let DC = 0; DC < lC.numTargets; ++DC) {
+             const oC = lC.getTarget(DC);
+             if (oC.name === CC) return oC
+           }
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L592-L593` → after: `L8820-L8825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R8820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L8820-L8825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L8820-L8825) · [Before (L592-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L592-L593)

```diff
-         bD() {
-           return this._scene
+         return null
+       }
+       getPostProcessByName(CC) {
+         for (let DC = 0; DC < this.postProcesses.length; ++DC) {
+           const lC = this.postProcesses[DC];
+           if (lC.name === CC) return lC
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L595-L596` → after: `L8827-L8853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R8827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L8827-L8853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L8827-L8853) · [Before (L595-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L595-L596)

```diff
-         VA() {
-           return this._scene.VA()
+         return null
+       }
+       isActiveMesh(CC) {
+         return -1 !== this._activeMeshes.indexOf(CC)
+       }
+       get uid() {
+         return this._uid || (this._uid = oC.j.RandomId()), this._uid
+       }
+       addExternalData(CC, DC) {
+         return this._externalData || (this._externalData = new LC), this._externalData.add(CC, DC)
+       }
+       getExternalData(CC) {
+         return this._externalData ? this._externalData.get(CC) : null
+       }
+       getOrAddExternalDataWithFactory(CC, DC) {
+         return this._externalData || (this._externalData = new LC), this._externalData.getOrAddWithFactory(CC, DC)
+ ... (11 more added lines; see GitHub link above)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L598-L602` → after: `L8855-L8912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R8855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L8855-L8912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L8855-L8912) · [Before (L598-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L598-L602)

```diff
-         addBehavior(WW) {
-           let iW = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-           return -1 !== this._behaviors.indexOf(WW) || (WW.init(), this._scene.isLoading && !iW ? this._scene.onDataLoadedObservable.addOnce((() => {
-             this._behaviors.includes(WW) && WW.attach(this)
-           })) : WW.attach(this), this._behaviors.push(WW)), this
+       }
+       freeProcessedMaterials() {
+         this._processedMaterials.dispose()
+       }
+       get blockfreeActiveMeshesAndRenderingGroups() {
+         return this._preventFreeActiveMeshesAndRenderingGroups
+       }
+       set blockfreeActiveMeshesAndRenderingGroups(CC) {
+         this._preventFreeActiveMeshesAndRenderingGroups !== CC && (CC && (this.freeActiveMeshes(), this.freeRenderingGroups()), this._preventFreeActiveMeshesAndRenderingGroups = CC)
+       }
+       freeActiveMeshes() {
+         if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._activeMeshes.dispose(), this.activeCamera && this.activeCamera._activeMeshes && this.activeCamera._activeMeshes.dispose(), this.activeCameras))
+           for (let CC = 0; CC < this.activeCameras.length; CC++) {
+             const DC = this.activeCameras[CC];
+             DC && DC._activeMeshes && DC._activeMeshes.dispose()
+           }
+ ... (42 more added lines; see GitHub link above)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L604-L606` → after: `L8914-L8925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R8914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L8914-L8925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L8914-L8925) · [Before (L604-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L604-L606)

```diff
-         removeBehavior(WW) {
-           const iW = this._behaviors.indexOf(WW);
-           return -1 === iW || (this._behaviors.splice(iW, 1), WW.detach()), this
+         return this.executeWhenReady((() => {
+           if (this.activeCamera) {
+             if (this._frustumPlanes || this.updateTransformMatrix(), this._evaluateActiveMeshes(), this._activeMeshesFrozen = !0, this._activeMeshesFrozenButKeepClipping = PC, this._skipEvaluateActiveMeshesCompletely = CC, oC)
+               for (let CC = 0; CC < this._activeMeshes.length; CC++) this._activeMeshes.data[CC]._freeze();
+             DC && DC()
+           } else lC && lC("No active camera found")
+         })), this
+       }
+       unfreezeActiveMeshes() {
+         for (let CC = 0; CC < this.meshes.length; CC++) {
+           const DC = this.meshes[CC];
+           DC._internalAbstractMeshDataInfo && (DC._internalAbstractMeshDataInfo._isActive = !1)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L608-L609` → after: `L8927-L8950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R8927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L8927-L8950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L8927-L8950) · [Before (L608-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L608-L609)

```diff
-         get behaviors() {
-           return this._behaviors
+         if (this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null, this.frameGraph) {
+           const CC = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
+           for (const DC of CC) DC.objectRenderer._unfreezeActiveMeshes()
+         } else
+           for (let CC = 0; CC < this._activeMeshes.length; CC++) this._activeMeshes.data[CC]._unFreeze();
+         return this._activeMeshesFrozen = !1, this
+       }
+       _executeActiveContainerCleanup(CC) {
+         (!this._engine.snapshotRendering || 1 !== this._engine.snapshotRenderingMode) && this._activeMeshesFrozen && this._activeMeshes.length || this.onBeforeRenderObservable.addOnce((() => CC.dispose()))
+       }
+       _evaluateActiveMeshes() {
+         if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) return void(this._activeMeshes.length > 0 && (this.activeCamera?._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._acti … [truncated]
+         if (this._activeMeshesFrozen && this._activeMeshes.length) {
+           if (!this._skipEvaluateActiveMeshesCompletely) {
+             const CC = this._activeMeshes.length;
+             for (let DC = 0; DC < CC; DC++) {
+ ... (8 more added lines; see GitHub link above)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L611-L614` → after: `L8952-L8955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R8952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L8952-L8955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L8952-L8955) · [Before (L611-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L611-L614)

```diff
-         getBehaviorByName(WW) {
-           for (const iW of this._behaviors)
-             if (iW.name === WW) return iW;
-           return null
+         if (!this.activeCamera) return;
+         this.onBeforeActiveMeshesEvaluationObservable.notifyObservers(this), this.activeCamera._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._activeParticleSystems.reset(), this._activeSkeletons.reset(),  … [truncated]
+         for (let aC = 0, PC = this._beforeEvaluateActiveMeshStage; aC < PC.length; aC++) {
+           PC[aC].action()
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L616-L617` → after: `L8957-L8975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R8957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L8957-L8975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L8957-L8975) · [Before (L616-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L616-L617)

```diff
-         getWorldMatrix() {
-           return this._currentRenderId !== this._scene.getRenderId() && this.computeWorldMatrix(), this._worldMatrix
+         const CC = this.getActiveMeshCandidates(),
+           DC = CC.length,
+           lC = WC.d.Enabled,
+           oC = this.customLODSelector;
+         for (let aC = 0; aC < DC; aC++) {
+           const DC = CC.data[aC],
+             PC = !oC && !DC.lH && !DC._internalMeshDataInfo?._LODLevels.length;
+           let AC, KC;
+           if ((PC || (AC = DC._internalAbstractMeshDataInfo._currentLOD.get(this.activeCamera), AC ? AC[1] = -1 : (AC = [DC, -1], DC._internalAbstractMeshDataInfo._currentLOD.set(this.activeCamera, AC))), !DC.isBlocked) && (lC && this._totalVertices.addCount(DC.getTotalVertices() … [truncated]
+             if (DC.computeWorldMatrix(), DC.actionManager && DC.actionManager.hasSpecificTriggers2(12, 13) && this._meshesForIntersections.pushNoDuplicate(DC), PC) KC = DC;
+             else if (KC = oC ? oC(DC, this.activeCamera) : DC.getLOD(this.activeCamera), AC[0] = KC, AC[1] = this._frameId, void 0 === KC || null === KC) continue;
+             if (KC !== DC && 0 !== KC.billboardMode && KC.computeWorldMatrix(), DC._preActivate(), DC.isVisible && DC.visibility > 0 && 0 !== (DC.layerMask & this.activeCamera.layerMask) && (this._skipFrustumClipping || DC.qQ || DC.isInFrustum(this._frustumPlanes))) {
+               this._activeMeshes.push(DC), this.activeCamera._activeMeshes.push(DC), KC !== DC && KC._activate(this._renderId, !1);
+               for (let CC = 0, lC = this._preActiveMeshStage; CC < lC.length; CC++) {
+                 lC[CC].action(DC)
+               }
+ ... (3 more added lines; see GitHub link above)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L619-L620` → after: `L8977-L8985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R8977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L8977-L8985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L8977-L8985) · [Before (L619-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L619-L620)

```diff
-         _getWorldMatrixDeterminant() {
-           return this._worldMatrixDeterminantIsDirty && (this._worldMatrixDeterminantIsDirty = !1, this._worldMatrixDeterminant = this._worldMatrix.determinant()), this._worldMatrixDeterminant
+         if (this.onAfterActiveMeshesEvaluationObservable.notifyObservers(this), this.particlesEnabled) {
+           this.onBeforeParticlesRenderingObservable.notifyObservers(this);
+           for (let CC = 0; CC < this.KU.length; CC++) {
+             const DC = this.KU[CC];
+             if (!DC.isStarted() || !DC.emitter) continue;
+             const lC = DC.emitter;
+             lC.position && !lC.isEnabled() || (this._activeParticleSystems.push(DC), DC.animate(), this._renderingManager.dispatchParticles(DC))
+           }
+           this.onAfterParticlesRenderingObservable.notifyObservers(this)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L622-L623` → after: `L8987-L9001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R8987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L8987-L9001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L8987-L9001) · [Before (L622-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L622-L623)

```diff
-         get worldMatrixFromCache() {
-           return this._worldMatrix
+       }
+       _prepareSkeleton(CC) {
+         this._skeletonsEnabled && CC.skeleton && (this._activeSkeletons.pushNoDuplicate(CC.skeleton) && (CC.skeleton.prepare(), this._activeBones.addCount(CC.skeleton.bones.length, !1)), CC.computeBonesUsingShaders || this._softwareSkinnedMeshes.pushNoDuplicate(CC) && this.frameG … [truncated]
+       }
+       _activeMesh(CC, DC) {
+         this._prepareSkeleton(DC);
+         let lC = CC.ELC || CC.lH || this.dispatchAllSubMeshesOfActiveMeshes || this._skipFrustumClipping || DC.qQ;
+         if (DC && DC.PU && DC.PU.length > 0) {
+           const oC = this.getActiveSubMeshCandidates(DC),
+             aC = oC.length;
+           lC = lC || 1 === aC;
+           for (let PC = 0; PC < aC; PC++) {
+             const aC = oC.data[PC];
+             this._evaluateSubMesh(aC, DC, CC, lC)
+           }
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L625-L626` → after: `L9003-L9031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R9003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L9003-L9031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L9003-L9031) · [Before (L625-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L625-L626)

```diff
-         _initCache() {
-           this._cache = {}
+       }
+       updateTransformMatrix(CC) {
+         const DC = this.activeCamera;
+         if (DC)
+           if (DC._renderingMultiview) {
+             const lC = DC._rigCameras[0],
+               oC = DC._rigCameras[1];
+             this.setTransformMatrix(lC.getViewMatrix(), lC.getProjectionMatrix(CC), oC.getViewMatrix(), oC.getProjectionMatrix(CC))
+           } else this.setTransformMatrix(DC.getViewMatrix(), DC.getProjectionMatrix(CC))
+       }
+       _bindFrameBuffer(CC) {
+         let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         this._useCurrentFrameBuffer || (CC && CC._multiviewTexture ? CC._multiviewTexture._bindFrameBuffer() : CC && CC.outputRenderTarget ? CC.outputRenderTarget._bindFrameBuffer() : this._engine._currentFrameBufferIsDefaultFrameBuffer() || this._engine.restoreDefaultFramebuffer … [truncated]
+       }
+       _clearFrameBuffer(CC) {
+         if (CC && CC._multiviewTexture);
+ ... (13 more added lines; see GitHub link above)
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L628-L629` → after: `L9033-L9036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R9033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L9033-L9036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L9033-L9036) · [Before (L628-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L628-L629)

```diff
-         updateCache(WW) {
-           !WW && this.isSynchronized() || this._updateCache()
+         this.updateTransformMatrix(), this.onBeforeCameraRenderObservable.notifyObservers(this.activeCamera), this._engine.currentRenderPassId = CC.outputRenderTarget?.renderPassId ?? CC.renderPassId ?? 0, this._evaluateActiveMeshes();
+         for (let oC = 0; oC < this._softwareSkinnedMeshes.length; oC++) {
+           const CC = this._softwareSkinnedMeshes.data[oC];
+           CC.applySkeleton(CC.skeleton)
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L631-L632` → after: `L9038-L9040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R9038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L9038-L9040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L9038-L9040) · [Before (L631-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L631-L632)

```diff
-         _getActionManagerForTrigger(WW) {
-           return this.parent ? this.parent._getActionManagerForTrigger(WW, !1) : null
+         this.onBeforeRenderTargetsRenderObservable.notifyObservers(this), this._renderTargets.concatWithNoDuplicate(this._materialsRenderTargets), CC.customRenderTargets && CC.customRenderTargets.length > 0 && this._renderTargets.concatWithNoDuplicate(CC.customRenderTargets), DC  … [truncated]
+         for (let oC = 0, KC = this._gatherActiveCameraRenderTargetsStage; oC < KC.length; oC++) {
+           KC[oC].action(this._renderTargets)
```
