# Changed — Bundle Modifications Report (Part 053 / 133)

- **Updated at**: `2026-12-10T00:50 JST`
- **Part**: `53 / 133` (**324** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 052](part-052.md) · [Part 054 →](part-054.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/161.js` (i61msn.7a9e44af → 8wx45.6e265ffb · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/161.js` (51 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4)

#### 37. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L748-L756` → after: `L358-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L358-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/161.js#L358-L361) · [Before (L748-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/161.js#L748-L756)

```diff
-     function pP(PP, JP) {
-       if (!GP(PP)) return null;
-       const RP = function(PP) {
-         return null !== IP(PP, "quickBuy") ? "quickBuy" : null !== IP(PP, "upgrades") ? "upgrades" : null
-       }(PP);
-       return {
-         opens: RP && IP(PP, RP),
-         goldDot: zP(PP, JP)
-       }
+     function dt(tt) {
+       return ft((async () => {
+         ut(await (0, Gt.d)(!0), tt)
+       }))
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L780-L795` → after: `L365-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L365-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/161.js#L365-L367) · [Before (L780-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/161.js#L780-L795)

```diff
-       return !(0, sP.isMobileApp)() || AP.appBridge.supports("photos")
-     }
-     async function wP(PP) {
-       var JP, RP;
-       if ((0, sP.isMobileApp)()) {
-         const {
-           saved: JP
-         } = await AP.appBridge.request("photos.save", {
-           data: await (0, fP.f)(PP),
-           mimeType: GP.f
-         });
-         return JP ? "saved" : "denied"
-       }
-       return (0, sP.isIOS)() && null !== (JP = (RP = navigator).canShare) && void 0 !== JP && JP.call(RP, {
-         files: [PP]
-       }) ? IP(PP) : ((0, SP.e)(PP, PP.name), "saved")
+       return ft((async () => {
+         At.g.removeItem(bt.e)
+       }))
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L797-L806` → after: `L369-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L369-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/161.js#L369-L371) · [Before (L797-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/161.js#L797-L806)

```diff
-     async function IP(PP) {
-       try {
-         return await navigator.share({
-           files: [PP]
-         }), "shared"
-       } catch (JP) {
-         if (JP instanceof DOMException && "AbortError" === JP.name) return "NR";
-         if (JP instanceof DOMException && "NotAllowedError" === JP.name) return "needsTap";
-         throw JP
-       }
+ 
+     function ut(tt, pt) {
+       null !== tt && Ct(tt, pt) && !(0, Ut.shaderPackPresetTestStopsForcing)(tt) ? At.g.setItem(bt.e, !0) : At.g.removeItem(bt.e)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L809` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/161.js#L374) · [Before (L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/161.js#L809)

```diff
-   36978: (PP, JP, RP) => {
+   9016: (tt, pt, ht) => {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L811-L812` → after: `L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/161.js#L376) · [Before (L811-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/161.js#L811-L812)

```diff
-       b: () => yP,
-       e: () => zP,
+       c: () => kt,
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L816-L856` → after: `L380-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L380-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/161.js#L380-L386) · [Before (L816-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/161.js#L816-L856)

```diff
-     var AP = RP(16),
-       fP = RP(36940),
-       sP = RP(1993),
-       SP = RP(36983);
-     const GP = 64,
-       lP = 8;
-     async function wP(PP) {
-       try {
-         const JP = await createImageBitmap(PP, {
-           resizeWidth: GP,
-           resizeHeight: GP,
-           resizeQuality: "high"
-         });
-         try {
-           const PP = document.createElement("canvas");
-           PP.width = GP, PP.height = GP;
- ... (25 more removed lines; see GitHub link above)
+     var Lt = ht(9023),
+       Rt = ht(9026),
+       At = ht(5227),
+       bt = ht(5461),
+       Ut = ht(766);
+     const Gt = 100,
+       et = ["Not implemented as constant expression", "invalid `switch` case selector value"];
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L858-L941` → after: `L388-L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L388-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/161.js#L388-L399) · [Before (L858-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/161.js#L858-L941)

```diff
-     function zP() {
-       (0, sP.f)(), AP.e.set({
-         screenshotMode: !0
-       })
-     }
- 
-     function pP() {
-       AP.e.set({
-         screenshotMode: !1
-       })
-     }
-     async function xP() {
-       const PP = performance.now(),
-         JP = await async function(PP, JP) {
-           let RP = 0;
-           for (; RP < vP;) {
- ... (68 more removed lines; see GitHub link above)
+     function kt(tt) {
+       var pt;
+       const ht = null !== (pt = tt.warnings) && void 0 !== pt ? pt : [],
+         Lt = tt.errors.length > 0 && 0 === tt.moreErrors && tt.errors.every((tt => null !== tt.file && et.some((pt => tt.message.includes(pt))) && ht.some((pt => pt.file === tt.file && pt.line === tt.line))));
+       return Lt ? {
+         forWarnings: Lt,
+         errors: ht,
+         warnings: []
+       } : {
+         forWarnings: Lt,
+         errors: tt.errors,
+         warnings: ht
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L960-L969` → after: `L404-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L404-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/161.js#L404-L405) · [Before (L960-L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/161.js#L960-L969)

```diff
-       var fP, sP;
-       return (isNaN(RP) || (0, AP.J)(JP.currency) || !(0, AP.J)(PP) && JP.currency in PP && RP <= PP[JP.currency].amount) && (null === (fP = JP.canBuy) || void 0 === fP || fP) && !(null !== (sP = JP.hidden) && void 0 !== sP && sP)
-     }
- 
-     function SP(PP) {
-       return PP ? Object.keys(PP).sort(((JP, RP) => {
-         var AP, fP, sP, SP;
-         const GP = (null !== (AP = null === (fP = PP[RP]) || void 0 === fP ? void 0 : fP.sortPriority) && void 0 !== AP ? AP : 0) - (null !== (sP = null === (SP = PP[JP]) || void 0 === SP ? void 0 : SP.sortPriority) && void 0 !== sP ? sP : 0);
-         return 0 !== GP ? GP : JP.localeCompare(RP)
-       })) : []
+       let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : rt();
+       return Tt(tt, tt.cV(pt, (0, At.shaderPackTextures)()), ht, Lt)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L971-L1042` → after: `L407-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L407-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/161.js#L407-L413) · [Before (L971-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/161.js#L971-L1042)

```diff
-     const GP = 3e3,
-       lP = "openShopOnCategory"
-   },
-   37190: (PP, JP, RP) => {
-     RP.d(JP, {
-       d: () => sP
-     });
-     const AP = {
-         yaw: .61 * Math.PI,
-         pitch: Math.PI / 2.05,
-         radius: 30,
-         target: [0, 0, 0]
-       },
-       fP = {
-         ...AP,
-         radius: 33,
- ... (56 more removed lines; see GitHub link above)
+     async function Tt(tt, pt, ht, Lt) {
+       if (pt.errors.length > 0) return ft(tt, pt.errors, pt);
+       const Rt = await async function(tt) {
+         try {
+           return tt ? await (0, Ut.K)(tt) : null
+         } catch (pt) {
+           return console.error("Couldn't get a WebGPU adapter to validate the shader pack.", pt), null
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L1044-L1057` → after: `L415-L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L415-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/161.js#L415-L422) · [Before (L1044-L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/161.js#L1044-L1057)

```diff
-       },
-       wP = {
-         tools: sP.e,
-         downloadScene: async () => {
-           throw new Error("This client can't download the scene")
-         },
-         setAmbientLightIntensity: async () => {
-           throw new Error("This client can't set the ambient light")
-         },
-         capturePhoto: async () => {
-           throw new Error("No game is drawing yet")
-         },
-         snapshotNextFrame: async () => {
-           throw new Error("No game is drawing yet")
+       }(Lt);
+       if (!Rt) return null;
+       if (ht && "blink" === (0, bt.c)()) return ft(tt, [], pt);
+       const At = await async function(tt) {
+         try {
+           return await tt.requestDevice()
+         } catch (pt) {
+           return console.error("Couldn't get a WebGPU device to validate the shader pack.", pt), null
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L1059-L1104` → after: `L424-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L424-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/161.js#L424-L454) · [Before (L1059-L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/161.js#L1059-L1104)

```diff
-       };
-     AP.B && lP.setHost(wP), (0, fP.M)((() => {
-       lP.setHost(wP)
-     }))
-   },
-   37188: (PP, JP, RP) => {
-     RP.d(JP, {
-       d: () => sP,
-       e: () => wP
-     });
-     var AP = RP(1918),
-       fP = RP(37190);
- 
-     function sP(PP) {
-       var JP;
-       return {
- ... (30 more removed lines; see GitHub link above)
+       }(Rt);
+       if (!At) return null;
+       let Gt = !1;
+       At.lost.then((() => {
+         Gt = !0
+       }));
+       try {
+         const ht = await Promise.all(pt.validationModules.map((pt => async function(tt, pt, ht) {
+           pt.pushErrorScope("validation");
+           const Lt = pt.createShaderModule({
+               code: ht.code
+             }),
+             Rt = pt.popErrorScope(),
+             {
+               messages: At
+             } = await Lt.getCompilationInfo(),
+ ... (15 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L1107-L1114` → after: `L457-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L457-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/161.js#L457-L468) · [Before (L1107-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/161.js#L1107-L1114)

```diff
-     class lP {
-       constructor(PP) {
-         this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(PP).then((PP => PP.ready)), SP(PP, (PP => {
-           if (this.closed) PP.close();
-           else {
-             this.opened = PP, null !== this.size && PP.resize(...this.size);
-             for (const [JP, RP] of this.cosmetics) PP.setCosmetic(JP, RP);
-             null !== this.armour && PP.setArmour(this.armour), this.still && PP.setStill(!0), this.parked && PP.setParked(!0)
+     async function Ot(tt, pt) {
+       var ht, bt;
+       let Ut = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => pt.cV((0, Rt.storedShaderPackFiles)(tt), (0, At.shaderPackTextures)());
+       if (!(0, Rt.shaderPackNeedsCheck)(tt, pt) || (0, Rt.isOtherApiVersion)(tt) || null !== (ht = tt.validation) && void 0 !== ht && ht.failedInGame) return tt;
+       const Gt = await Tt(pt, Ut(), (0, Lt.isShaderPackPreset)(tt.preset), rt());
+       if (!Gt) return tt;
+       const et = !1 === (null === (bt = tt.validation) || void 0 === bt ? void 0 : bt.ok) && !tt.validation.fromRecheck,
+         kt = {
+           ...tt,
+           validation: et ? Gt : {
+             ...Gt,
+             fromRecheck: !0
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L1116-L1221` → after: `L470-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L470-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/161.js#L470-L471) · [Before (L1116-L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/161.js#L1116-L1221)

```diff
-         }))
-       }
-       get dev() {
-         return this.opened.dev
-       }
-       isReady() {
-         var PP, JP;
-         return null !== (PP = null === (JP = this.opened) || void 0 === JP ? void 0 : JP.isReady()) && void 0 !== PP && PP
-       }
-       setCosmetic(PP, JP) {
-         var RP;
-         this.cosmetics.set(PP, JP), null === (RP = this.opened) || void 0 === RP || RP.setCosmetic(PP, JP)
-       }
-       setNametag(PP) {
-         var JP;
-         null === (JP = this.opened) || void 0 === JP || JP.setNametag(PP)
- ... (90 more removed lines; see GitHub link above)
+         };
+       return await (0, Rt.replaceShaderPack)(tt, kt, pt) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), kt
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L1250` → after: `L475-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L475-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/161.js#L475-L476) · [Before (L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/161.js#L1250)

```diff
-       AP = performance.now()
+       var tt;
+       return null !== (tt = navigator.gpu) && void 0 !== tt ? tt : null
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L1253-L1254` → after: `L479-L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L479-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/161.js#L479-L487) · [Before (L1253-L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/161.js#L1253-L1254)

```diff
-     function sP() {
-       return AP
+     function ft(tt, pt, ht) {
+       return {
+         headerVersion: (0, Rt.pageShaderPackValidationVersion)(tt),
+         ok: 0 === pt.length,
+         errors: pt.slice(0, Gt),
+         moreErrors: Math.max(0, pt.length - Gt),
+         offInStrict: ht.offInStrict,
+         warnings: ht.warnings
+       }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/162.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/162.js` (42 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567)

#### 1. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/162.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/162.js#L2)

```diff
- export const ids = [162, 163, 168];
+ export const ids = [162, 167];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/162.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/162.js#L4)

```diff
-   8749: (PP, JP, RP) => {
+   9023: (tt, pt, ht) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L13-L16` → after: `L13-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L13-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/162.js#L13-L16) · [Before (L13-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/162.js#L13-L16)

```diff
-     var AP = RP(8709),
-       fP = RP(8754),
-       sP = RP(5023),
-       SP = RP(1077);
+     var Lt = ht(8985),
+       Rt = ht(9026),
+       At = ht(5215),
+       bt = ht(1042);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L25-L26` → after: `L25-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/162.js#L25-L26) · [Before (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/162.js#L25-L26)

```diff
-       } = await RP.e(236).then((() => RP(36858)));
-       return (0, AP.h)(JP[PP])
+       } = await ht.e(242).then((() => ht(37170)));
+       return (0, Lt.i)(pt[tt])
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L42` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/162.js#L42) · [Before (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/162.js#L42)

```diff
-         return console.error(`Failed to load shader pack preset ${PP.preset}`, gP), PP
+         return console.error(`Failed to load shader pack preset ${tt.preset}`, mt), tt
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L45-L50` → after: `L45-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L45-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/162.js#L45-L50) · [Before (L45-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/162.js#L45-L50)

```diff
-         GP = void 0 !== sP && (!0 === sP || sP.clientBuild !== (0, SP.e)());
-       return vP(PP, AP) && !GP ? PP : await (0, fP.replaceShaderPack)(PP, AP, JP) ? AP : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), PP)
-     }
-     async function jP(PP) {
-       var JP;
-       const RP = await (0, sP.c)(!0);
+         Ut = void 0 !== At && (!0 === At || At.clientBuild !== (0, bt.h)());
+       return Ot(tt, Lt) && !Ut ? tt : await (0, Rt.replaceShaderPack)(tt, Lt, pt) ? Lt : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), tt)
+     }
+     async function Tt(tt) {
+       var pt;
+       const ht = await (0, At.d)(!0);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L57` → after: `L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/162.js#L57) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/162.js#L57)

```diff
-             clientBuild: (0, SP.e)()
+             clientBuild: (0, bt.h)()
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L68` → after: `L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/162.js#L68) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/162.js#L68)

```diff
-   8709: (PP, JP, RP) => {
+   8985: (tt, pt, ht) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L71` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/162.js#L71) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/162.js#L71)

```diff
-       h: () => IP
+       i: () => kt
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L73-L75` → after: `L73-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L73-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/162.js#L73-L75) · [Before (L73-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/162.js#L73-L75)

```diff
-     var AP = RP(5006),
-       fP = RP(5002),
-       sP = RP(5329);
+     var Lt = ht(5210),
+       Rt = ht(5203),
+       At = ht(5549);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L80` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/162.js#L80) · [Before (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/162.js#L80)

```diff
-       const JP = (0, sP.r)(PP);
+       const pt = (0, At.t)(tt);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/162.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/162.js#L82)

```diff
-         if (JP.size > SP) throw new sP.e("shaderPack:loadZipTooBig", {
+         if (pt.size > bt) throw new At.c("shaderPack:loadZipTooBig", {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L86` → after: `L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/162.js#L86) · [Before (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/162.js#L86)

```diff
-           return gP((0, sP.i)(PP, GP).map((JP => ({
+           return mt((0, At.k)(tt, Ut).map((pt => ({
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L88` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/162.js#L88) · [Before (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/162.js#L88)

```diff
-             read: RP => (0, sP.o)(PP, JP, RP)
+             read: ht => (0, At.s)(tt, pt, ht)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L93` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/162.js#L93) · [Before (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/162.js#L93)

```diff
-         path: (0, sP.l)(PP),
+         path: (0, At.o)(tt),
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L118` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/162.js#L118) · [Before (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/162.js#L118)

```diff
-         }(PP.filter((PP => !(0, sP.f)(PP.path)))),
+         }(tt.filter((tt => !(0, At.g)(tt.path)))),
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L120-L121` → after: `L120-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/162.js#L120-L121) · [Before (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/162.js#L120-L121)

```diff
-       if (0 === RP.length) throw new sP.e("shaderPack:loadNoManifest");
-       if (RP.length > 1) throw new sP.e("shaderPack:loadDuplicateManifest");
+       if (0 === ht.length) throw new At.c("shaderPack:loadNoManifest");
+       if (ht.length > 1) throw new At.c("shaderPack:loadDuplicateManifest");
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L124` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/162.js#L124) · [Before (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/162.js#L124)

```diff
-       if (null === GP) throw new sP.e("shaderPack:loadManifestTooBig", {
+       if (null === Ut) throw new At.c("shaderPack:loadManifestTooBig", {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L132` → after: `L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/162.js#L132) · [Before (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/162.js#L132)

```diff
-             throw new sP.e("shaderPack:loadManifestNotJson", {
+             throw new At.c("shaderPack:loadManifestNotJson", {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L138` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/162.js#L138) · [Before (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/162.js#L138)

```diff
-           if ("object" !== typeof JP || null === JP || Array.isArray(JP)) throw new sP.e("shaderPack:loadManifestNotObject");
+           if ("object" !== typeof pt || null === pt || Array.isArray(pt)) throw new At.c("shaderPack:loadManifestNotObject");
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L146` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/162.js#L146) · [Before (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/162.js#L146)

```diff
-           if (void 0 === RP) throw new sP.e("shaderPack:loadNoApiVersion", {
+           if (void 0 === ht) throw new At.c("shaderPack:loadNoApiVersion", {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L149` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/162.js#L149) · [Before (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/162.js#L149)

```diff
-           if (!(0, fP.h)(RP)) throw new sP.e("shaderPack:loadWrongApiVersion", {
+           if (!(0, Rt.h)(ht)) throw new At.c("shaderPack:loadWrongApiVersion", {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L153-L156` → after: `L153-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L153-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/162.js#L153-L156) · [Before (L153-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/162.js#L153-L156)

```diff
-           if ("string" !== typeof AP || "" === AP.trim()) throw new sP.e("shaderPack:loadNoName");
-           if (void 0 !== SP && null !== SP && "string" !== typeof SP) throw new sP.e("shaderPack:loadAuthorNotString");
-           if (void 0 !== GP && null !== GP && "string" !== typeof GP) throw new sP.e("shaderPack:loadDescriptionNotString");
-           if (void 0 !== lP && "boolean" !== typeof lP) throw new sP.e("shaderPack:loadKeepCircleShadowsNotBoolean");
+           if ("string" !== typeof Lt || "" === Lt.trim()) throw new At.c("shaderPack:loadNoName");
+           if (void 0 !== bt && null !== bt && "string" !== typeof bt) throw new At.c("shaderPack:loadAuthorNotString");
+           if (void 0 !== Ut && null !== Ut && "string" !== typeof Ut) throw new At.c("shaderPack:loadDescriptionNotString");
+           if (void 0 !== Gt && "boolean" !== typeof Gt) throw new At.c("shaderPack:loadKeepCircleShadowsNotBoolean");
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L160-L161` → after: `L160-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L160-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/162.js#L160-L161) · [Before (L160-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/162.js#L160-L161)

```diff
-             author: "string" === typeof SP ? SP : null,
-             description: "string" === typeof GP && "" !== GP.trim() ? GP : null,
+             author: "string" === typeof bt ? bt : null,
+             description: "string" === typeof Ut && "" !== Ut.trim() ? Ut : null,
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L165-L168` → after: `L165-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L165-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/162.js#L165-L168) · [Before (L165-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/162.js#L165-L168)

```diff
-         IP = JP.filter((PP => PP.path.toLowerCase().endsWith(".wgsl"))).sort(((PP, JP) => (0, AP.n)(PP.path, JP.path)));
-       if (0 === IP.length) throw new sP.e("shaderPack:loadNoWgsl");
-       if (IP.length > AP.c) throw new sP.e("shaderPack:loadTooManyWgsl", {
-         count: String(AP.c)
+         kt = pt.filter((tt => tt.path.toLowerCase().endsWith(".wgsl"))).sort(((tt, pt) => (0, Lt.p)(tt.path, pt.path)));
+       if (0 === kt.length) throw new At.c("shaderPack:loadNoWgsl");
+       if (kt.length > Lt.e) throw new At.c("shaderPack:loadTooManyWgsl", {
+         count: String(Lt.e)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L171` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/162.js#L171) · [Before (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/162.js#L171)

```diff
-       if (gP) throw new sP.e("shaderPack:loadDuplicatePath", {
+       if (mt) throw new At.c("shaderPack:loadDuplicatePath", {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L175` → after: `L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/162.js#L175) · [Before (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/162.js#L175)

```diff
-       let yP = AP.e;
+       let rt = Lt.h;
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L178-L179` → after: `L178-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L178-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/162.js#L178-L179) · [Before (L178-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/162.js#L178-L179)

```diff
-         if (null === PP) throw new sP.e("shaderPack:loadSourceTooBig", {
-           kilobytes: String(AP.e / 1024)
+         if (null === tt) throw new At.c("shaderPack:loadSourceTooBig", {
+           kilobytes: String(Lt.h / 1024)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L198` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/162.js#L198) · [Before (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/162.js#L198)

```diff
-         throw new sP.e("shaderPack:loadNotUtf8", {
+         throw new At.c("shaderPack:loadNotUtf8", {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L206` → after: `L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/162.js#L206) · [Before (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/162.js#L206)

```diff
-   8754: (PP, JP, RP) => {
+   9026: (tt, pt, ht) => {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L226-L232` → after: `L226-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L226-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/162.js#L226-L232) · [Before (L226-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/162.js#L226-L232)

```diff
-     var AP = RP(5006),
-       fP = RP(5002),
-       sP = RP(36),
-       SP = RP(1170),
-       GP = RP(5030),
-       lP = RP(5023),
-       wP = RP(5037);
+     var Lt = ht(5210),
+       Rt = ht(5203),
+       At = ht(39),
+       bt = ht(1104),
+       Ut = ht(5224),
+       Gt = ht(5215),
+       et = ht(5227);
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L239` → after: `L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/162.js#L239) · [Before (L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/162.js#L239)

```diff
-         files: (0, AP.y)(PP.files),
+         files: (0, Lt.C)(tt.files),
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L263-L270` → after: `L263-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L263-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/162.js#L263-L270) · [Before (L263-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/162.js#L263-L270)

```diff
-         return RP && void 0 === PP.preset && await sP.g.removeItem(IP), RP
-       }))
-     }
- 
-     function xP(PP, JP) {
-       return zP((async () => {
-         const RP = await (0, lP.c)(!0);
-         return !(null !== RP && void 0 === RP.preset && !await sP.g.setItem(IP, RP)) && (null === PP ? (await hP(), !0) : TP(PP, JP))
+         return ht && void 0 === tt.preset && await At.f.removeItem(kt), ht
+       }))
+     }
+ 
+     function it(tt, pt) {
+       return ft((async () => {
+         const ht = await (0, Gt.d)(!0);
+         return !(null !== ht && void 0 === ht.preset && !await At.f.setItem(kt, ht)) && (null === tt ? (await Dt(), !0) : Bt(tt, pt))
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L277-L278` → after: `L277-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L277-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/162.js#L277-L278) · [Before (L277-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/162.js#L277-L278)

```diff
-         const RP = null !== (JP = await sP.g.getItem(IP)) && void 0 !== JP ? JP : null;
-         return null !== RP && await TP(RP, PP) ? (await sP.g.removeItem(IP), RP) : null
+         const ht = null !== (pt = await At.f.getItem(kt)) && void 0 !== pt ? pt : null;
+         return null !== ht && await Bt(ht, tt) ? (await At.f.removeItem(kt), ht) : null
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L283` → after: `L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/162.js#L283) · [Before (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/162.js#L283)

```diff
-       return null !== (PP = await sP.g.getItem(IP)) && void 0 !== PP ? PP : null
+       return null !== (tt = await At.f.getItem(kt)) && void 0 !== tt ? tt : null
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L288-L293` → after: `L288-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L288-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/162.js#L288-L293) · [Before (L288-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/162.js#L288-L293)

```diff
-         await sP.g.removeItem(IP)
-       }))
-     }
- 
-     function nP(PP, JP) {
-       return zP((async () => null === await (0, lP.c)(!0) && TP(PP, JP)))
+         await At.f.removeItem(kt)
+       }))
+     }
+ 
+     function Qt(tt, pt) {
+       return ft((async () => null === await (0, Gt.d)(!0) && Bt(tt, pt)))
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L297` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/162.js#L297) · [Before (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/162.js#L297)

```diff
-       return zP((async () => JSON.stringify(await (0, lP.c)()) === JSON.stringify(PP) && (null === JP ? (await hP(), !0) : TP(JP, RP))))
+       return ft((async () => JSON.stringify(await (0, Gt.d)()) === JSON.stringify(tt) && (null === pt ? (await Dt(), !0) : Bt(pt, ht))))
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L300` → after: `L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/162.js#L300) · [Before (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/162.js#L300)

```diff
-       const RP = await sP.g.setItem(lP.b, PP);
+       const ht = await At.f.setItem(Gt.b, tt);
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L304` → after: `L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/162.js#L304) · [Before (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/162.js#L304)

```diff
-       await sP.g.removeItem(lP.b), sP.h.removeItem(SP.b)
+       await At.f.removeItem(Gt.b), At.g.removeItem(bt.e)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L350` → after: `L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/162.js#L350) · [Before (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/162.js#L350)

```diff
-       return gP ??= PP.pC((0, wP.shaderPackTextures)()), gP
+       return mt ??= tt.TE((0, et.shaderPackTextures)()), mt
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L360` → after: `L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/162.js#L360) · [Before (L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/162.js#L360)

```diff
-         oP(await (0, lP.c)(!0), PP)
+         ut(await (0, Gt.d)(!0), tt)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L366-L487` → after: `L366-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L366-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/162.js#L366-L371) · [Before (L366-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/162.js#L366-L487)

```diff
-         sP.h.removeItem(SP.b)
-       }))
-     }
- 
-     function oP(PP, JP) {
-       null !== PP && YP(PP, JP) && !(0, GP.shaderPackPresetTestStopsForcing)(PP) ? sP.h.setItem(SP.b, !0) : sP.h.removeItem(SP.b)
-     }
-   },
-   8746: (PP, JP, RP) => {
-     RP.d(JP, {
-       c: () => IP,
-       e: () => vP,
-       f: () => gP
-     });
-     var AP = RP(8749),
-       fP = RP(8754),
- ... (106 more removed lines; see GitHub link above)
+         At.g.removeItem(bt.e)
+       }))
+     }
+ 
+     function ut(tt, pt) {
+       null !== tt && Ct(tt, pt) && !(0, Ut.shaderPackPresetTestStopsForcing)(tt) ? At.g.setItem(bt.e, !0) : At.g.removeItem(bt.e)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/163.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/163.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/163.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/163.js#L2)

```diff
- export const ids = [163, 168];
+ export const ids = [163];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/163.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/163.js#L4)

```diff
-   8749: (PP, JP, RP) => {
+   8993: (tt, pt, ht) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L6-L11` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/163.js#L6) · [Before (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/163.js#L6-L11)

```diff
-       SHADER_PACK_PRESETS: () => GP,
-       isShaderPackPreset: () => lP,
-       loadShaderPackPreset: () => wP,
-       toStoredPreset: () => IP,
-       turnOffFailedPreset: () => jP,
-       withCurrentPreset: () => gP
+       loadPageShaderPackCompiler: () => fp
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L13-L20` → after: `L8-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L8-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/163.js#L8-L405) · [Before (L13-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/163.js#L13-L20)

```diff
-     var AP = RP(8709),
-       fP = RP(8754),
-       sP = RP(5023),
-       SP = RP(1077);
-     const GP = ["low", "high", "ultra"];
- 
-     function lP(PP) {
-       return GP.includes(PP)
+     var Lt = {};
+     ht.r(Lt), ht.d(Lt, {
+       wbt: () => Rt,
+       cV: () => At,
+       default: () => Ht,
+       xbt: () => bt,
+       Hbt: () => Ut,
+       initSync: () => xt,
+       Nm: () => Gt,
+       Vbt: () => et,
+       zbt: () => kt,
+       abt: () => mt,
+       iW: () => Tt,
+       Ebt: () => Ot,
+       TE: () => rt,
+       Jbt: () => ft
+ ... (382 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L24-L38` → after: `L415-L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L415-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/163.js#L415-L508) · [Before (L24-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/163.js#L24-L38)

```diff
-         PRESET_SOURCES: JP
-       } = await RP.e(236).then((() => RP(36858)));
-       return (0, AP.h)(JP[PP])
-     }
- 
-     function IP(PP, JP, RP) {
-       return {
-         ...(0, fP.toStoredShaderPack)(PP, JP),
-         preset: RP
-       }
-     }
-     async function gP(PP, JP) {
-       var RP;
-       if (!lP(PP.preset)) return PP;
-       let AP;
+         instance: ht,
+         module: Lt
+       } = await async function(tt, pt) {
+         if ("function" === typeof Response && tt instanceof Response) {
+           if (!tt.ok) throw new Error(`failed to fetch Wasm: ${tt.status} ${tt.statusText} fetching '${tt.url}'`);
+           if ("function" === typeof WebAssembly.instantiateStreaming) try {
+             return await WebAssembly.instantiateStreaming(tt, pt)
+           } catch (ht) {
+             if (! function(tt) {
+                 switch (tt) {
+                   case "basic":
+                   case "cors":
+                   case "default":
+                     return !0
+                 }
+                 return !1
+ ... (78 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L40` → after: `L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/163.js#L510) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/163.js#L40)

```diff
-         AP = IP(await wP(PP.preset), null, PP.preset)
+         return pt()
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L42-L65` → after: `L512-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L512-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/163.js#L512-L606) · [Before (L42-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/163.js#L42-L65)

```diff
-         return console.error(`Failed to load shader pack preset ${PP.preset}`, gP), PP
-       }
-       const sP = null === (RP = PP.validation) || void 0 === RP ? void 0 : RP.failedInGame,
-         GP = void 0 !== sP && (!0 === sP || sP.clientBuild !== (0, SP.e)());
-       return vP(PP, AP) && !GP ? PP : await (0, fP.replaceShaderPack)(PP, AP, JP) ? AP : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), PP)
-     }
-     async function jP(PP) {
-       var JP;
-       const RP = await (0, sP.c)(!0);
-       lP(PP.preset) && (null === RP || void 0 === RP ? void 0 : RP.preset) === PP.preset && !0 === (null === (JP = RP.validation) || void 0 === JP ? void 0 : JP.ok) && vP(RP, PP) && await (0, fP.replaceShaderPack)(RP, {
-         ...RP,
-         validation: {
-           ...RP.validation,
-           ok: !1,
-           failedInGame: {
-             clientBuild: (0, SP.e)()
- ... (8 more removed lines; see GitHub link above)
+         throw ht instanceof WebAssembly.RuntimeError && Up.add(tt), ht
+       }
+     }
+ 
+     function ep(tt) {
+       let pt = bp.get(tt);
+       if (!pt) {
+         let ht, Lt;
+         pt = {
+           cV: (pt, ht) => Gp(tt, (() => function(tt, pt, ht) {
+             const Lt = tt.cV(pt.map((tt => tt.path)), pt.map((tt => tt.source)), ...Rp(ht), ht.aliases.map((tt => tt.name)), ht.aliases.map((tt => tt.texture)), ht.aliases.map((tt => tt.kind)));
+             let Rt = !1;
+             try {
+               const tt = Lt.validationModuleCodes,
+                 pt = Array.from(Lt.validationModuleKeys, ((pt, ht) => ({
+                   key: (0, tp.o)(pt),
+ ... (79 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L68` → after: `L609-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L609-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/163.js#L609-L634) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/163.js#L68)

```diff
-   8709: (PP, JP, RP) => {
+   9e3: (tt, pt, ht) => {
+     tt.exports = ht.p + "static/media/bloxd_wasm_shader_pack_bg.397256a862125f854f58.wasm"
+   },
+   8997: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => bt
+     });
+     var Lt = ht(3050),
+       Rt = ht(6987),
+       At = ht(6975);
+ 
+     function bt(tt, pt) {
+       const ht = Object.prototype.hasOwnProperty.call(Rt.d, tt) ? Rt.d[tt]() : void 0;
+       if (void 0 !== ht) return {
+         sha256: ht,
+         onMismatch: () => {
+ ... (10 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L71` → after: `L637-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L637-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/163.js#L637-L639) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/163.js#L71)

```diff
-       h: () => IP
+       i: () => lt,
+       l: () => Dt,
+       o: () => Bt
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L73-L76` → after: `L641-L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L641-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/163.js#L641-L653) · [Before (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/163.js#L73-L76)

```diff
-     var AP = RP(5006),
-       fP = RP(5002),
-       sP = RP(5329);
-     const SP = 33554432,
+     var Lt = ht(9011);
+     const Rt = 8,
+       At = 3,
+       bt = 1,
+       Ut = 2,
+       Gt = 4,
+       et = 8,
+       kt = 16,
+       mt = 32,
+       Tt = 64,
+       Ot = 128,
+       rt = 256,
+       ft = 512,
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L78-L83` → after: `L655-L777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L655-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/163.js#L655-L777) · [Before (L78-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/163.js#L78-L83)

```diff
-       lP = 65536;
-     async function wP(PP) {
-       const JP = (0, sP.r)(PP);
-       if (JP) {
-         if (JP.size > SP) throw new sP.e("shaderPack:loadZipTooBig", {
-           megabytes: String(SP / 1048576)
+       it = 2048,
+       qt = 16384,
+       ot = 32768,
+       It = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", Lt.j, Lt.g];
+ 
+     function Qt(tt) {
+       if (!tt) return 0;
+       const pt = It.indexOf(tt);
+       if (pt <= 0) throw new Error(`"${tt}" is not a shader pack hook function`);
+       return pt
+     }
+ 
+     function Yt(tt) {
+       if (0 === tt) return null;
+       const pt = It[tt];
+       if (void 0 === pt) throw new Error(`${tt} is not a shader pack hook function id`);
+ ... (107 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L85-L371` → after: `L779-L791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L779-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/163.js#L779-L791) · [Before (L85-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/163.js#L85-L371)

```diff
-         return async function(PP) {
-           return gP((0, sP.i)(PP, GP).map((JP => ({
-             path: JP.path,
-             read: RP => (0, sP.o)(PP, JP, RP)
-           }))))
-         }(new Uint8Array(await JP.arrayBuffer()))
-       }
-       return gP(PP.map((PP => ({
-         path: (0, sP.l)(PP),
-         read: JP => async function(PP, JP) {
-           return PP.size > JP ? null : new Uint8Array(await PP.arrayBuffer())
-         }(PP, JP)
-       }))))
-     }
-     async function IP(PP) {
-       return gP(Object.keys(PP).map((JP => {
- ... (271 more removed lines; see GitHub link above)
+       return tt
+     }
+ 
+     function Gt(tt) {
+       return `${tt.strict?"strict":"allow"}.${tt.program}`
+     }
+ 
+     function et(tt) {
+       return !tt.hooks.vertex && !tt.hooks.surface && !tt.hooks.light
+     }
+ 
+     function kt(tt, pt) {
+       return "off" !== pt && (null === tt || tt.some((tt => tt.key.strict === ("strict" === pt) && !et(tt))))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/164.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/164.js` (67 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L4-L23` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/164.js#L4-L11) · [Before (L4-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/164.js#L4-L23)

```diff
-   8718: (PP, JP, RP) => {
-     RP.r(JP), RP.d(JP, {
-       loadPageShaderPackCompiler: () => yJ
-     });
-     var AP = {};
-     RP.r(AP), RP.d(AP, {
-       KSP: () => fP,
-       gC: () => sP,
-       default: () => CP,
-       BSP: () => SP,
-       QSP: () => GP,
-       initSync: () => QP,
-       BG: () => lP,
-       MSP: () => wP,
-       USP: () => IP,
-       tSP: () => gP,
- ... (4 more removed lines; see GitHub link above)
+   39718: (tt, pt, ht) => {
+     ht.d(pt, {
+       d: () => Jt,
+       g: () => Lp,
+       k: () => zt,
+       l: () => pp,
+       n: () => Et,
+       q: () => St
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L25-L39` → after: `L13-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L13-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/164.js#L13-L29) · [Before (L25-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/164.js#L25-L39)

```diff
-     class fP {
-       static __wrap(PP) {
-         const JP = Object.create(fP.prototype);
-         return JP.__wbg_ptr = PP, xP.register(JP, JP.__wbg_ptr, JP), JP
-       }
-       __destroy_into_raw() {
-         const PP = this.__wbg_ptr;
-         return this.__wbg_ptr = 0, xP.unregister(this), PP
-       }
-       free() {
-         const PP = this.__destroy_into_raw();
-         dP.E0O5(PP, 0)
-       }
-       get ESP() {
-         let PP, JP;
+     var Lt = ht(3042),
+       Rt = ht(3063),
+       At = ht(39684),
+       bt = ht(8997),
+       Ut = ht(6975),
+       Gt = ht(3058),
+       et = ht(3050),
+       kt = ht(39724),
+       mt = ht(39730);
+     const Tt = Reflect.apply,
+       Ot = "undefined" === typeof Worker ? void 0 : Worker,
+       rt = Ot?.prototype.postMessage,
+       ft = Ot?.prototype.terminate,
+       Kt = "undefined" === typeof EventTarget ? void 0 : EventTarget.prototype.addEventListener,
+       it = "undefined" === typeof MessageEvent ? void 0 : Object.getOwnPropertyDescriptor(MessageEvent.prototype, "data")?.get,
+       qt = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), "buffer").get,
+ ... (1 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L41-L44` → after: `L31-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L31-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/164.js#L31-L33) · [Before (L41-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/164.js#L41-L44)

```diff
-           const RP = dP.TEO2(this.__wbg_ptr);
-           return PP = RP[0], JP = RP[1], TP(RP[0], RP[1])
-         } finally {
-           dP.L9PO(PP, JP, 1)
+           return (0, Ut.j)(Ot, "Worker", !0) && (0, Ut.j)(rt, "postMessage") && (0, Ut.j)(ft, "terminate") && (0, Ut.j)(qt, "buffer") && void 0 !== Kt && void 0 !== it
+         } catch {
+           return !1
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L46-L66` → after: `L35-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L35-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/164.js#L35-L50) · [Before (L46-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/164.js#L46-L66)

```diff
-       }
-       get features() {
-         const PP = dP.AFAK(this.__wbg_ptr);
-         var JP = HP(PP[0], PP[1]);
-         return dP.L9PO(PP[0], 4 * PP[1], 4), JP
-       }
-       get hooks() {
-         const PP = dP.AqJP(this.__wbg_ptr);
-         var JP = ZP(PP[0], PP[1]).slice();
-         return dP.L9PO(PP[0], 1 * PP[1], 1), JP
-       }
-       mapValidationMessage(PP, JP, RP, AP, fP) {
-         let sP, SP;
-         try {
-           const wP = dP.jEUS(this.__wbg_ptr, PP, JP, RP, LP(AP), LP(fP));
-           var GP = wP[0],
- ... (5 more removed lines; see GitHub link above)
+       }();
+     let It = !1;
+ 
+     function Qt() {
+       return ot && !It
+     }
+     class Yt {
+       worker = null;
+       failed = !1;
+       constructor() {
+         if (Qt()) try {
+           this.worker = Dt(), Tt(Kt, this.worker, ["error", () => {
+             this.failed = !0
+           }])
+         } catch {
+           this.stop()
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L69-L72` → after: `L53-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L53-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/164.js#L53-L60) · [Before (L69-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/164.js#L69-L72)

```diff
-       get moduleCodes() {
-         const PP = dP.xPCK(this.__wbg_ptr);
-         var JP = HP(PP[0], PP[1]);
-         return dP.L9PO(PP[0], 4 * PP[1], 4), JP
+       take() {
+         const tt = this.worker;
+         if (this.worker = null, null !== tt && this.failed) throw Tt(ft, tt, []), new Error("it did not run");
+         return tt
+       }
+       stop() {
+         const tt = this.worker;
+         this.worker = null, null !== tt && Tt(ft, tt, [])
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L74-L75` → after: `L62-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L62-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/164.js#L62-L67) · [Before (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/164.js#L74-L75)

```diff
-       get uSP() {
-         let PP, JP;
+     }
+     class Bt {
+       decoded;
+       worker;
+       reject;
+       constructor(tt, pt, ht, Lt, At) {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L77-L80` → after: `L69-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L69-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/164.js#L69-L71) · [Before (L77-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/164.js#L77-L80)

```diff
-           const RP = dP.prmd(this.__wbg_ptr);
-           return PP = RP[0], JP = RP[1], TP(RP[0], RP[1])
-         } finally {
-           dP.L9PO(PP, JP, 1)
+           this.worker = At?.take() ?? Dt()
+         } catch (Ut) {
+           throw It = !0, new Error(`The zstd decoder's worker did not start: ${(0,Gt.h)(Ut)}`)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L83-L91` → after: `L100-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/164.js#L100-L101) · [Before (L83-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/164.js#L83-L91)

```diff
-       get reads() {
-         const PP = dP.MNJH(this.__wbg_ptr);
-         var JP = HP(PP[0], PP[1]);
-         return dP.L9PO(PP[0], 4 * PP[1], 4), JP
-       }
-       get validationModuleCodes() {
-         const PP = dP.Z25l(this.__wbg_ptr);
-         var JP = HP(PP[0], PP[1]);
-         return dP.L9PO(PP[0], 4 * PP[1], 4), JP
+       push(tt) {
+         Tt(rt, this.worker, [tt, [Tt(qt, tt, [])]])
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L93-L96` → after: `L103-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L103-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/164.js#L103-L104) · [Before (L93-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/164.js#L93-L96)

```diff
-       get validationModuleKeys() {
-         const PP = dP.KKpE(this.__wbg_ptr);
-         var JP = ZP(PP[0], PP[1]).slice();
-         return dP.L9PO(PP[0], 1 * PP[1], 1), JP
+       end() {
+         Tt(rt, this.worker, [null])
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L98-L101` → after: `L106-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L106-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/164.js#L106-L107) · [Before (L98-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/164.js#L98-L101)

```diff
-       get variantFlags() {
-         const PP = dP.VQRf(this.__wbg_ptr);
-         var JP, RP, AP = (JP = PP[0], RP = PP[1], JP >>>= 0, (null !== hP && 0 !== hP.byteLength || (hP = new Uint16Array(dP.memory.buffer)), hP).subarray(JP / 2, JP / 2 + RP)).slice();
-         return dP.L9PO(PP[0], 2 * PP[1], 2), AP
+       markWorkerFailed() {
+         It = !0
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L103-L110` → after: `L109-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L109-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/164.js#L109-L110) · [Before (L103-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/164.js#L103-L110)

```diff
-       get PGP() {
-         let PP, JP;
-         try {
-           const RP = dP.W8Wp(this.__wbg_ptr);
-           return PP = RP[0], JP = RP[1], TP(RP[0], RP[1])
-         } finally {
-           dP.L9PO(PP, JP, 1)
-         }
+       fail(tt) {
+         this.reject(tt), this.terminate()
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L112-L172` → after: `L112-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L112-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/164.js#L112-L113) · [Before (L112-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/164.js#L112-L172)

```diff
-     }
- 
-     function sP(PP, JP, RP, AP, sP, SP, GP) {
-       const lP = XP(PP, dP.Cf9h),
-         wP = KP,
-         IP = XP(JP, dP.Cf9h),
-         gP = KP,
-         jP = XP(RP, dP.Cf9h),
-         vP = KP,
-         yP = rP(AP, dP.Cf9h),
-         zP = KP,
-         pP = XP(sP, dP.Cf9h),
-         xP = KP,
-         LP = XP(SP, dP.Cf9h),
-         HP = KP,
-         ZP = XP(GP, dP.Cf9h),
- ... (45 more removed lines; see GitHub link above)
+       terminate() {
+         Tt(ft, this.worker, [])
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L179-L182` → after: `L208-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L208-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/164.js#L208-L210) · [Before (L179-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/164.js#L179-L182)

```diff
-         const RP = dP.i9p0();
-         return PP = RP[0], JP = RP[1], TP(RP[0], RP[1])
-       } finally {
-         dP.L9PO(PP, JP, 1)
+         ot = new Bt(tt, pt, qt, Lt, Ut)
+       } catch (st) {
+         throw Kt(st), st
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L184-L187` → after: `L212-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L212-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/164.js#L212-L220) · [Before (L184-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/164.js#L184-L187)

```diff
-     }
- 
-     function gP(PP) {
-       let JP, RP;
+       const Qt = tt => {
+         ot.fail(tt), void 0 !== It && Wt(It)
+       };
+       let Yt = !1;
+       ht.addEventListener("abort", (() => {
+         Yt && ot.markWorkerFailed(), Qt(new Error(`${tt} stalled`))
+       }), {
+         once: !0
+       }), (0, Rt.q)(Tt, (() => {}), Qt);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L189-L195` → after: `L222-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L222-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/164.js#L222-L268) · [Before (L189-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/164.js#L189-L195)

```diff
-         const sP = dP.S10l(PP);
-         var AP = sP[0],
-           fP = sP[1];
-         if (sP[3]) throw AP = 0, fP = 0, oP(sP[2]);
-         return JP = AP, RP = fP, TP(AP, fP)
-       } finally {
-         dP.L9PO(JP, RP, 1)
+         let bt;
+         try {
+           bt = await fetch(tt, {
+             signal: ht
+           })
+         } catch (st) {
+           throw new Error(`Fetching ${tt} failed: ${(0,Gt.h)(st)}`)
+         }
+         const {
+           ok: Ut,
+           status: kt,
+           body: mt
+         } = function(tt, pt) {
+           try {
+             const {
+               ok: tt,
+ ... (31 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L197-L204` → after: `L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/164.js#L270) · [Before (L197-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/164.js#L197-L204)

```diff
-     }
- 
-     function jP() {
-       return dP.Ibp3() >>> 0
-     }
- 
-     function vP() {
-       let PP, JP;
+       ot.terminate();
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L206-L210` → after: `L272-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L272-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/164.js#L272-L278) · [Before (L206-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/164.js#L206-L210)

```diff
-         const RP = dP.Gnj2();
-         return PP = RP[0], JP = RP[1], TP(RP[0], RP[1])
-       } finally {
-         dP.L9PO(PP, JP, 1)
-       }
+         Mt(rt, mt, [])
+       } catch {}
+       const Dt = await Tt;
+       return void 0 !== bt && await (0, et.y)(tt, new et.p(kt), {
+         sha256: bt.sha256,
+         onMismatch: () => {}
+       }), Dt
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L213-L214` → after: `L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/164.js#L281) · [Before (L213-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/164.js#L213-L214)

```diff
-     function yP(PP, JP) {
-       let RP, AP;
+     function Wt(tt) {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L216-L227` → after: `L283-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L283-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/164.js#L283-L284) · [Before (L216-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/164.js#L216-L227)

```diff
-         const SP = XP(PP, dP.Cf9h),
-           GP = KP,
-           lP = rP(JP, dP.Cf9h),
-           wP = KP,
-           IP = dP.TwuQ(SP, GP, lP, wP);
-         var fP = IP[0],
-           sP = IP[1];
-         if (IP[3]) throw fP = 0, sP = 0, oP(IP[2]);
-         return RP = fP, AP = sP, TP(fP, sP)
-       } finally {
-         dP.L9PO(RP, AP, 1)
-       }
+         (0, et.X)(tt.cancel())
+       } catch {}
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L231` → after: `L291-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L291-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/164.js#L291-L306) · [Before (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/164.js#L231)

```diff
-       let JP, RP;
+       return gt ??= function() {
+         const tt = new Map,
+           pt = "bloxd_wasm_webgpu:5800113,bloxd_wasm_webgl:6362095,bloxd_wasm_webgl1:5210713,bloxd_wasm_workers:222024,bloxd_wasm_models:479401,bloxd_wasm_client:3845584";
+         for (const ht of pt?.split(",") ?? []) {
+           const [pt = "", Lt] = ht.split(":"), Rt = Number(Lt);
+           Number.isInteger(Rt) && Rt > 0 && tt.set(pt, Rt)
+         }
+         return tt
+       }(), gt.get(tt)
+     }
+     async function nt(tt, pt) {
+       let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const Lt = Ft(tt.name);
+       if (void 0 === Lt) return vt(await Zt(tt, pt, ht), "cold-wasm");
+       const At = st ? new Yt : null;
+       let bt;
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L233-L237` → after: `L308-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L308-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/164.js#L308-L356) · [Before (L233-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/164.js#L233-L237)

```diff
-         const sP = dP.HTBr(LP(PP));
-         var AP = sP[0],
-           fP = sP[1];
-         if (sP[3]) throw AP = 0, fP = 0, oP(sP[2]);
-         return JP = AP, RP = fP, TP(AP, fP)
+         if ((0, mt.c)(tt.url()) && await async function(tt) {
+             const pt = new AbortController;
+             let ht;
+             const Lt = (0, Rt.f)((tt => {
+               ht = setTimeout((() => {
+                 pt.abort(), tt(null)
+               }), Pt)
+             }));
+             try {
+               const ht = fetch(tt.href, {
+                   cache: "only-if-cached",
+                   mode: "same-origin",
+                   signal: pt.signal
+                 }),
+                 At = await (0, Rt.o)([ht, Lt]);
+               return !!At?.ok && ((0, et.X)(At.body.cancel()), !0)
+ ... (33 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L239` → after: `L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/164.js#L358) · [Before (L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/164.js#L239)

```diff
-         dP.L9PO(JP, RP, 1)
+         At?.stop()
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L243` → after: `L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/164.js#L363) · [Before (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/164.js#L243)

```diff
-     function pP() {
+     function vt(tt, pt) {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L246-L303` → after: `L366-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L366-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/164.js#L366-L367) · [Before (L246-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/164.js#L246-L303)

```diff
-         Qzoj: {
-           __proto__: null,
-           lQfq: function(PP, JP) {
-             return LP(Error(TP(PP, JP)))
-           },
-           GbQL: function(PP) {
-             return null === WP(PP)
-           },
-           V7Vq: function(PP) {
-             return "string" === typeof WP(PP)
-           },
-           J0Ue: function(PP, JP) {
-             const RP = WP(JP),
-               AP = "string" === typeof RP ? RP : void 0;
-             var fP, sP = void 0 === (fP = AP) || null === fP ? 0 : function(PP, JP, RP) {
-                 if (void 0 === RP) {
- ... (42 more removed lines; see GitHub link above)
+         module: tt,
+         path: pt
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L312-L323` → after: `L371-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L371-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/164.js#L371-L378) · [Before (L312-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/164.js#L312-L323)

```diff
-     function LP(PP) {
-       OP === mP.length && mP.push(mP.length + 1);
-       const JP = OP;
-       return OP = mP[JP], mP[JP] = PP, JP
-     }
- 
-     function HP(PP, JP) {
-       PP >>>= 0;
-       const RP = DP(),
-         AP = [];
-       for (let fP = PP; fP < PP + 4 * JP; fP += 4) AP.push(oP(RP.getUint32(fP, !0)));
-       return AP
+     function Zt(tt, pt, ht) {
+       return void 0 === Ft(tt.name) ? (0, et.H)(tt.url(), pt, ht) : (0, et.H)(tt.url(), pt, {
+         ...ht,
+         hideThen: !0,
+         onDownloaded: () => {
+           (0, mt.k)(tt.url()), ht.onDownloaded?.()
+         }
+       })
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L325-L327` → after: `L380-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L380-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/164.js#L380-L388) · [Before (L325-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/164.js#L325-L327)

```diff
- 
-     function ZP(PP, JP) {
-       return PP >>>= 0, iP().subarray(PP / 1, PP / 1 + JP)
+     async function yt(tt, pt, ht, Lt) {
+       if (!st || !Qt()) return null;
+       const Rt = tt.url(),
+         At = `${Rt.href}${ut}`;
+       try {
+         return await (0, et.cb)(At, ((tt, Rt, bt) => dt(At, pt, tt, Rt, bt, ht, Lt)))
+       } catch (bt) {
+         return console.warn(`${(0,Gt.h)(bt)}: loading ${Rt.href} instead`), null
+       }
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L331-L342` → after: `L396-L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L396-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/164.js#L396-L399) · [Before (L331-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/164.js#L331-L342)

```diff
-     function DP() {
-       return null !== nP && nP.buffer === dP.memory.buffer || (nP = new DataView(dP.memory.buffer)), nP
-     }
- 
-     function TP(PP, JP) {
-       return function(PP, JP) {
-         FP += JP, FP >= cP && (NP = new TextDecoder("utf-8", {
-           ignoreBOM: !0,
-           fatal: !0
-         }), NP.decode(), FP = JP);
-         return NP.decode(iP().subarray(PP, PP + JP))
-       }(PP >>> 0, JP)
+     function ct(tt) {
+       const pt = pt => tt.filter((tt => xt.get(tt)?.state === pt)).length,
+         ht = pt("compiled");
+       return ht > 0 && ht === tt.length ? "compiled" : ht + pt("compiling") > 0 ? "compiling" : "none"
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L349` → after: `L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/164.js#L403) · [Before (L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/164.js#L349)

```diff
-       return null !== YP && 0 !== YP.byteLength || (YP = new Uint8Array(dP.memory.buffer)), YP
+       return Vt ?? ct([...xt.keys()])
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L352-L353` → after: `L406-L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L406-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/164.js#L406-L407) · [Before (L352-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/164.js#L352-L353)

```diff
-     function WP(PP) {
-       return mP[PP]
+     function Et(tt, pt, ht) {
+       return null === Nt ? Nt = tp(tt, pt, ht?.memoryMaximumBytes) : tt !== Nt.build ? console.warn(`Bloxd wasm: ${tt.name} was asked for after ${Nt.build.name} started loading, which this thread keeps`) : pt.name !== Nt.workers.name && console.warn(`Bloxd wasm: ${pt.name} was as … [truncated]
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L359-L361` → after: `L410-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L410-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/164.js#L410-L413) · [Before (L359-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/164.js#L359-L361)

```diff
-     function rP(PP, JP) {
-       const RP = JP(4 * PP.length, 4) >>> 0;
-       return (null !== aP && 0 !== aP.byteLength || (aP = new Uint32Array(dP.memory.buffer)), aP).set(PP, RP / 4), KP = PP.length, RP
+     function St(tt) {
+       return null === Nt ? (0, Rt.f)((tt => {
+         tt(!1)
+       })) : ((0, Lt.Y)() && (Nt = tp(Nt.build, Nt.workers, tt ?? Nt.memoryMaximumBytes)), Nt.loaded)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L365-L368` → after: `L417-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L417-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/164.js#L417-L473) · [Before (L365-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/164.js#L365-L368)

```diff
-       const RP = JP(4 * PP.length, 4) >>> 0,
-         AP = DP();
-       for (let fP = 0; fP < PP.length; fP++) AP.setUint32(RP + 4 * fP, LP(PP[fP]), !0);
-       return KP = PP.length, RP
+       if (null !== Nt) return (0, Rt.d)([]);
+       const ht = tt.filter((tt => !xt.has(tt.name))).map((tt => {
+         const ht = new AbortController,
+           Lt = () => {
+             Ut.downloaded = !1, null !== Nt && ht.abort()
+           },
+           Ut = {
+             compiled: (0, At.b)((() => Zt(tt, (0, bt.c)(tt.name, "ahead"), {
+               priority: pt,
+               pA: ht.signal,
+               onDownloaded: () => {
+                 Ut.downloaded = !0
+               },
+               onRefetch: Lt,
+               retries: {
+                 onRetry: Lt
+ ... (41 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L372-L395` → after: `L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/164.js#L477) · [Before (L372-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/164.js#L372-L395)

```diff
-       const JP = WP(PP);
-       return function(PP) {
-         PP < 1028 || (mP[PP] = OP, OP = PP)
-       }(PP), JP
-     }
-     let NP = new TextDecoder("utf-8", {
-       ignoreBOM: !0,
-       fatal: !0
-     });
-     NP.decode();
-     const cP = 2146435072;
-     let FP = 0;
-     const kP = new TextEncoder;
-     "encodeInto" in kP || (kP.encodeInto = function(PP, JP) {
-       const RP = kP.encode(PP);
-       return JP.set(RP), {
- ... (8 more removed lines; see GitHub link above)
+       return Ht.get(tt)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L399-L413` → after: `L481-L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L481-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/164.js#L481-L508) · [Before (L399-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/164.js#L399-L413)

```diff
-       if (void 0 !== dP) return dP;
-       void 0 !== PP && (Object.getPrototypeOf(PP) === Object.prototype ? ({
-         module: PP
-       } = PP) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
-       const JP = pP();
-       PP instanceof WebAssembly.Module || (PP = new WebAssembly.Module(PP));
-       return BP(new WebAssembly.Instance(PP, JP), PP)
-     }
-     async function CP(PP) {
-       if (void 0 !== dP) return dP;
-       void 0 !== PP && (Object.getPrototypeOf(PP) === Object.prototype ? ({
-         module_or_path: PP
-       } = PP) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
-       const JP = pP();
-       ("string" === typeof PP || "function" === typeof Request && PP instanceof Request || "function" === typeof URL && PP instanceof URL) && (PP = fetch(PP));
+       let pt = performance.now();
+       const ht = xt.get(tt.name);
+       xt.delete(tt.name);
+       const Lt = !0 === ht?.downloaded ? ht : void 0;
+       return void 0 !== ht && void 0 === Lt && ht.cancel.abort(), (0, Rt.f)(((ht, bt) => {
+         const Ut = (Lt, Rt) => {
+             Ht.set(tt.name, {
+               path: Rt,
+               ms: performance.now() - pt
+             }), ht(Lt)
+           },
+           Gt = () => {
+             (0, Rt.q)(Rp(tt, "load", {}, (() => {
+               (0, At.f)() && (pt = performance.now())
+             })), (tt => {
+               let {
+ ... (12 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L417-L444` → after: `L511-L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L511-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/164.js#L511-L514) · [Before (L417-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/164.js#L417-L444)

```diff
-       } = await async function(PP, JP) {
-         if ("function" === typeof Response && PP instanceof Response) {
-           if (!PP.ok) throw new Error(`failed to fetch Wasm: ${PP.status} ${PP.statusText} fetching '${PP.url}'`);
-           if ("function" === typeof WebAssembly.instantiateStreaming) try {
-             return await WebAssembly.instantiateStreaming(PP, JP)
-           } catch (RP) {
-             if (! function(PP) {
-                 switch (PP) {
-                   case "basic":
-                   case "cors":
-                   case "default":
-                     return !0
-                 }
-                 return !1
-               }(PP.type) || "application/wasm" === PP.headers.get("Content-Type")) throw RP;
-             console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", RP)
- ... (12 more removed lines; see GitHub link above)
+       } = await Rp(tt, "optional", {
+         retries: pt
+       });
+       return ht
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L446-L454` → after: `L516-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L516-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/164.js#L516-L520) · [Before (L446-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/164.js#L446-L454)

```diff
-     var MP = RP(3042),
-       UP = RP(8724);
-     class tP extends Error {
-       stage;
-       constructor(PP, JP) {
-         super((0, MP.D)(PP, JP), {
-           cause: JP
-         }), this.name = "BloxdShaderPackWasmLoadError", this.stage = PP
-       }
+     async function Rp(tt, pt) {
+       let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
+         Lt = arguments.length > 3 ? arguments[3] : void 0;
+       const Rt = () => (Lt?.(), nt(tt, (0, bt.c)(tt.name, pt), ht));
+       return await ("optional" === pt ? (0, At.d)(Rt) : (0, At.b)(Rt))
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L456-L457` → after: `L522-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L522-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/164.js#L522-L531) · [Before (L456-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/164.js#L456-L457)

```diff
-     let bP = null,
-       VP = null;
+   },
+   39684: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => Gt,
+       d: () => et,
+       f: () => kt,
+       j: () => At
+     });
+     var Lt = ht(3063);
+     let Rt = null;
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L460-L472` → after: `L534-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L534-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/164.js#L534-L540) · [Before (L460-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/164.js#L460-L472)

```diff
-       return bP ? Promise.resolve(bP) : (VP || (VP = async function() {
-         let PP;
-         try {
-           PP = await (0, MP.F)(new RP.U(RP(8728)), (0, UP.e)("bloxd_wasm_shader_pack", "optional"))
-         } catch (JP) {
-           throw new tP((0, MP.H)(JP), JP)
-         }
-         try {
-           await CP({
-             module_or_path: PP
-           })
-         } catch (JP) {
-           throw new tP("instantiate", JP)
+       if (null === Rt) {
+         const tt = (0, Lt.f)((tt => {
+           tt()
+         }));
+         Rt = {
+           core: tt,
+           optional: tt
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L474-L488` → after: `L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/164.js#L542) · [Before (L474-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/164.js#L474-L488)

```diff
-         return bP = AP, bP
-       }(), VP.then(void 0, (() => {
-         VP = null
-       }))), VP)
-     }
-     var uP = RP(8736);
- 
-     function PJ(PP) {
-       let [JP, RP, AP, fP] = PP;
-       const sP = {
-         file: JP,
-         line: RP,
-         message: AP
-       };
-       return fP && (sP.variants = fP.map(uP.j)), sP
+       }
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L492` → after: `L546-L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L546-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/164.js#L546-L551) · [Before (L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/164.js#L492)

```diff
-       return JSON.parse(PP).map(PJ)
+       return (0, Lt.f)((pt => {
+         const ht = () => {
+           pt()
+         };
+         (0, Lt.q)(tt, ht, ht)
+       }))
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L496-L497` → after: `L555-L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L555-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/164.js#L555-L565) · [Before (L496-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/164.js#L496-L497)

```diff
-       if (!Number.isInteger(PP) || PP < 0 || PP > 4294967295) throw new Error(`${JP} ${PP} is not a whole number from 0 to 4294967295`);
-       return PP
+       return (0, Lt.f)(((ht, Rt) => {
+         const At = () => {
+           let tt;
+           try {
+             tt = pt()
+           } catch (At) {
+             return void Rt(At)
+           }(0, Lt.q)(tt, ht, Rt)
+         };
+         (0, Lt.q)(tt, At, At)
+       }))
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L501-L513` → after: `L569-L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L569-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/164.js#L569-L571) · [Before (L501-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/164.js#L501-L513)

```diff
-       return [PP.named.map((PP => PP.name)), Uint32Array.from(PP.named, (PP => RJ(PP.id, "Texture ID")))]
-     }
-     const fJ = new WeakMap;
-     const sJ = new WeakMap,
-       SJ = new WeakSet;
- 
-     function GJ(PP, JP) {
-       if (SJ.has(PP)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
-       try {
-         return JP()
-       } catch (RP) {
-         throw RP instanceof WebAssembly.RuntimeError && SJ.add(PP), RP
-       }
+       if (null === Rt) return tt();
+       const pt = Ut(Rt.core, tt);
+       return Rt.core = bt(pt), pt
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L517-L536` → after: `L575-L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L575-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/164.js#L575-L589) · [Before (L517-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/164.js#L517-L536)

```diff
-       let JP = sJ.get(PP);
-       if (!JP) {
-         let RP, AP;
-         JP = {
-           gC: (JP, RP) => GJ(PP, (() => function(PP, JP, RP) {
-             const AP = PP.gC(JP.map((PP => PP.path)), JP.map((PP => PP.source)), ...AJ(RP), RP.aliases.map((PP => PP.name)), RP.aliases.map((PP => PP.texture)), RP.aliases.map((PP => PP.kind)));
-             let fP = !1;
-             try {
-               const PP = AP.validationModuleCodes,
-                 JP = Array.from(AP.validationModuleKeys, ((JP, RP) => ({
-                   key: (0, uP.j)(JP),
-                   code: PP[RP]
-                 }))),
-                 RP = {
-                   errors: JJ(AP.ESP),
-                   offInStrict: JJ(AP.uSP),
- ... (4 more removed lines; see GitHub link above)
+       if (null === Rt) return tt();
+       const pt = Rt.optional,
+         ht = Ut((0, Lt.f)((tt => {
+           const ht = () => {
+               tt()
+             },
+             At = () => {
+               (0, Lt.q)((0, Lt.f)((tt => {
+                 const pt = () => {
+                   const ht = Rt?.core;
+                   if (void 0 === ht) return void tt();
+                   const At = () => {
+                     Rt?.core === ht ? tt() : pt()
+                   };
+                   (0, Lt.q)(ht, At, At)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L538-L579` → after: `L591-L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L591-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/164.js#L591-L596) · [Before (L538-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/164.js#L538-L579)

```diff
-               return JP.forEach(((PP, JP) => {
-                 fJ.set(PP, {
-                   pack: AP,
-                   index: JP
-                 })
-               })), fP = JP.length > 0, RP
-             } finally {
-               fP || AP.free()
-             }
-           }(PP, JP, RP))),
-           mapValidationMessage: (JP, RP) => {
-             const AP = fJ.get(JP);
-             if (!AP) throw new Error("mapValidationMessage takes a validation module this compiler made");
-             return PJ(JSON.parse(GJ(PP, (() => AP.pack.mapValidationMessage(AP.index, RP.lineNum, RP.linePos, RP.message, RP.type)))))
-           },
-           MSP: JP => GJ(PP, (() => function(PP, JP) {
- ... (26 more removed lines; see GitHub link above)
+                 pt()
+               })), ht, ht)
+             };
+           (0, Lt.q)(pt, At, At)
+         })), tt);
+       return Rt.optional = bt(ht), ht
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L588-L602` → after: `L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/164.js#L600) · [Before (L588-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/164.js#L588-L602)

```diff
-       return vJ ??= async function() {
-         if ("undefined" === typeof WebAssembly) return zJ("unsupported", "This browser has no WebAssembly"), null;
-         const PP = (0, gJ.loadShaderPackTextures)().then((() => !0), (PP => (console.error("Could not load the shader pack textures, so shader packs can't run", PP), !1)));
-         try {
-           await (0, IJ.m)();
-           const JP = await async function() {
-             let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : EP;
-             return lJ(await PP())
-           }();
-           return await PP ? JP : null
-         } catch (JP) {
-           const PP = JP instanceof Error ? JP.message : String(JP);
-           return zJ(wJ.c[JP instanceof tP ? JP.stage : "instantiate"], PP), null
-         }
-       }(), vJ
+       return null !== Rt
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L612` → after: `L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/164.js#L603) · [Before (L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/164.js#L612)

```diff
-   8724: (PP, JP, RP) => {
+   8997: (tt, pt, ht) => {
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L614` → after: `L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/164.js#L605) · [Before (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/164.js#L614)

```diff
-       e: () => SP
+       c: () => bt
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L616-L618` → after: `L607-L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L607-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/164.js#L607-L609) · [Before (L616-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/164.js#L616-L618)

```diff
-     var AP = RP(3042),
-       fP = RP(6697),
-       sP = RP(6693);
+     var Lt = ht(3050),
+       Rt = ht(6987),
+       At = ht(6975);
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L625` → after: `L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/164.js#L616) · [Before (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/164.js#L625)

```diff
-           (0, sP.B)(PP, JP)
+           (0, At.y)(tt, pt)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L628` → after: `L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/164.js#L619) · [Before (L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/164.js#L628)

```diff
-           (0, sP.B)(PP, "reload")
+           (0, At.y)(tt, "reload")
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L631` → after: `L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/164.js#L622) · [Before (L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/164.js#L631)

```diff
-       throw new AP.h(`${PP} has no release digest, so this build refuses it`)
+       throw new Lt.l(`${tt} has no release digest, so this build refuses it`)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L634` → after: `L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/164.js#L625) · [Before (L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/164.js#L634)

```diff
-   8736: (PP, JP, RP) => {
+   39724: (tt, pt, ht) => {
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L636` → after: `L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/164.js#L627) · [Before (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/164.js#L636)

```diff
-       b: () => iP,
+       c: () => kt,
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L638` → after: `L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/164.js#L629) · [Before (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/164.js#L638)

```diff
-       h: () => hP,
+       i: () => et,
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L641-L658` → after: `L632-L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L632-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/164.js#L632-L636) · [Before (L641-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/164.js#L641-L658)

```diff
-     var AP = RP(8741);
-     const fP = 8,
-       sP = 3,
-       SP = 1,
-       GP = 2,
-       lP = 4,
-       wP = 8,
-       IP = 16,
-       gP = 32,
-       jP = 64,
-       vP = 128,
-       yP = 256,
-       zP = 512,
-       pP = 1024,
-       xP = 2048,
-       LP = 16384,
- ... (2 more removed lines; see GitHub link above)
+     var Lt = ht(3058),
+       Rt = ht(3050),
+       At = ht(39730);
+     const bt = new Map;
+     let Ut = null;
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L661-L664` → after: `L639-L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L639-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/164.js#L639-L643) · [Before (L661-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/164.js#L661-L664)

```diff
-       if (!PP) return 0;
-       const JP = ZP.indexOf(PP);
-       if (JP <= 0) throw new Error(`"${PP}" is not a shader pack hook function`);
-       return JP
+       const pt = tt.url();
+       bt.set(pt.href, {
+         url: pt,
+         replace: !0 === bt.get(pt.href)?.replace
+       })
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L668-L671` → after: `L647-L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L647-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/164.js#L647-L651) · [Before (L668-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/164.js#L668-L671)

```diff
-       if (0 === PP) return null;
-       const JP = ZP[PP];
-       if (void 0 === JP) throw new Error(`${PP} is not a shader pack hook function id`);
-       return JP
+       const pt = tt.url();
+       (0, At.h)(pt), bt.set(pt.href, {
+         url: pt,
+         replace: !0
+       })
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L674-L675` → after: `L654-L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L654-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/164.js#L654-L660) · [Before (L674-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/164.js#L674-L675)

```diff
-     function TP(PP) {
-       const JP = AP.c.length;
+     function kt() {
+       let tt = 0;
+       for (const {
+           url: pt,
+           replace: ht
+         }
+         of bt.values())(0, At.d)(pt, ht) && tt++;
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L677-L678` → after: `L662-L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L662-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/164.js#L662-L663) · [Before (L677-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/164.js#L677-L678)

```diff
-         strict: PP >= JP,
-         program: AP.c[PP % JP]
+         due: bt.size - tt,
+         filledBefore: tt
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L682-L683` → after: `L667-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L667-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/164.js#L667-L693) · [Before (L682-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/164.js#L682-L683)

```diff
-     function hP(PP) {
-       return Number(PP.strict) * AP.c.length + AP.c.indexOf(PP.program)
+     function mt() {
+       return Ut ??= async function() {
+         const tt = {
+           downloaded: 0,
+           failed: 0
+         };
+         for (const [ht, {
+             url: Ut,
+             replace: Gt
+           }] of [...bt])
+           if ((0, At.d)(Ut, Gt)) bt.delete(ht);
+           else {
+             try {
+               await (0, Rt.J)(Ut, {
+                 priority: "low",
+                 cache: Gt ? "reload" : "default",
+ ... (11 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L687` → after: `L709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/164.js#L709) · [Before (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/164.js#L687)

```diff
-       return "" === PP ? [] : PP.split(" ")
+       return tt.pathname.slice(tt.pathname.lastIndexOf("/") + 1)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L691-L694` → after: `L713-L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L713-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/164.js#L713-L719) · [Before (L691-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/164.js#L691-L694)

```diff
-       if (null === PP) return 0;
-       if (PP === AP.l) return yP;
-       if (PP === AP.i) return zP;
-       throw new Error(`"${PP}" is not what bloxdSky calls`)
+       try {
+         if ("undefined" === typeof localStorage) return null;
+         const pt = JSON.parse(localStorage.getItem(tt) ?? "[]");
+         return Array.isArray(pt) ? pt.filter((tt => "string" === typeof tt)) : []
+       } catch (pt) {
+         return console.warn(`Bloxd wasm: the record ${tt} could not be read: taking it as empty`, pt), null
+       }
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L697-L712` → after: `L722-L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L722-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/164.js#L722-L726) · [Before (L697-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/164.js#L697-L712)

```diff
-     function iP(PP) {
-       const JP = {
-         variantFlags: new Uint16Array(fP),
-         hooks: new Uint8Array(fP * sP),
-         moduleCodes: Array(fP).fill(""),
-         reads: Array(2 * fP).fill("")
-       };
-       for (const RP of PP) {
-         const PP = hP(RP.key),
-           AP = (PP, JP) => null === RP.hooks.surface || RP.reads.fragment.includes(PP) ? 0 : JP;
-         JP.variantFlags[PP] = (RP.sceneDepth ? SP : 0) | (RP.movesVertices ? GP : 0) | (RP.sunShadow ? lP : 0) | (RP.airShadow ? wP : 0) | (RP.discards ? IP : 0) | AP("localPosition", gP) | AP("enchantSpeed", jP) | AP("enchantTier", vP) | YP(RP.sky) | (RP.noise ? pP : 0) | (RP.st … [truncated]
-       }
-       if (PP.some((PP => void 0 !== PP.retryModuleCode))) {
-         const RP = Array(fP).fill("");
-         for (const JP of PP) RP[hP(JP.key)] = JP.retryModuleCode ?? "";
-         JP.moduleCodes.push(...RP)
+     function Gt(tt, pt, ht) {
+       try {
+         localStorage.setItem(tt, JSON.stringify(pt.slice(-At)))
+       } catch (Lt) {
+         console.warn(`Bloxd wasm: ${ht}`, Lt)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L717-L753` → after: `L730-L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L730-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/164.js#L730-L731) · [Before (L717-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/164.js#L717-L753)

```diff
-     function WP(PP) {
-       const {
-         hooks: JP,
-         moduleCodes: RP,
-         reads: gP
-       } = PP;
-       return Array.from(PP.variantFlags, ((PP, jP) => {
-         const vP = jP * sP,
-           ZP = RP[fP + jP];
-         return {
-           key: TP(jP),
-           hooks: {
-             vertex: DP(JP[vP]),
-             surface: DP(JP[vP + 1]),
-             light: DP(JP[vP + 2])
-           },
- ... (21 more removed lines; see GitHub link above)
+     function et(tt, pt) {
+       return tt.filter((tt => tt !== pt))
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L772-L779` → after: `L734-L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L734-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/164.js#L734-L742) · [Before (L772-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/164.js#L772-L779)

```diff
-     function GP() {
-       const PP = [];
-       for (const JP of [!1, !0])
-         for (const RP of AP) PP.push({
-           strict: JP,
-           program: RP
-         });
-       return PP
+     function kt(tt, pt, ht) {
+       const Lt = Ut(tt);
+       null !== Lt && Gt(tt, [...et(Lt, pt), pt], ht)
+     }
+ 
+     function mt(tt) {
+       return function(tt, pt) {
+         return Ut(tt)?.includes(bt(pt)) ?? !1
+       }(Lt, tt)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L783` → after: `L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/164.js#L746) · [Before (L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/164.js#L783)

```diff
-       return `${PP.strict?"strict":"allow"}.${PP.program}`
+       kt(Lt, bt(tt), `${bt(tt)} could not be recorded as downloaded: a later join asks the HTTP cache nothing for it`)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L787` → after: `L750-L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L750-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/164.js#L750-L760) · [Before (L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/164.js#L787)

```diff
-       return !PP.hooks.vertex && !PP.hooks.surface && !PP.hooks.light
+       const pt = Ut(Lt),
+         ht = bt(tt);
+       !0 === pt?.includes(ht) && Gt(Lt, et(pt, ht), `${ht} could not be dropped from the record of downloads: a later join asks the HTTP cache for it`)
+     }
+ 
+     function rt(tt, pt) {
+       return pt ? `${bt(tt)}#replace` : bt(tt)
+     }
+ 
+     function ft(tt, pt) {
+       return Ut(Rt)?.includes(rt(tt, pt)) ?? !1
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L791` → after: `L764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/164.js#L764) · [Before (L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/164.js#L791)

```diff
-       return "off" !== JP && (null === PP || PP.some((PP => PP.key.strict === ("strict" === JP) && !wP(PP))))
+       kt(Rt, rt(tt, pt), `${bt(tt)} could not be recorded as downloaded for the HTTP cache: a later session may download it again`), Tt(tt)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/165.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/165.js` (79 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4` → after: `L4-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L4-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L4-L57) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L4)

```diff
-   39445: (PP, JP, RP) => {
+   37216: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => Ut,
+       d: () => bt
+     });
+     var Lt = ht(900),
+       Rt = ht(776),
+       At = ht(37222);
+ 
+     function bt() {
+       var tt, pt, ht;
+       return null !== (tt = (0, Lt.k)(null !== (pt = null === (ht = (0, Rt.n)()) || void 0 === ht ? void 0 : ht.renderer) && void 0 !== pt ? pt : null, (0, Rt.k)())) && void 0 !== tt ? tt : "unknown"
+     }
+ 
+     function Ut(tt, pt, ht, Lt, Rt) {
+       const bt = null === pt ? "untimed" : `${Math.round(pt)} ms`;
+ ... (38 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L10-L11` → after: `L64-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L64-L65) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L10-L11)

```diff
-       l: () => bP,
-       m: () => VP
+       m: () => Ot,
+       q: () => Tt
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L13-L36` → after: `L67-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L67-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L67-L82) · [Before (L13-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L13-L36)

```diff
-     var AP = RP(3038),
-       fP = RP(3053),
-       sP = RP(39427),
-       SP = RP(8724),
-       GP = RP(6693),
-       lP = RP(3049),
-       wP = RP(3042),
-       IP = RP(39448),
-       gP = RP(39451);
-     const jP = Reflect.apply,
-       vP = "undefined" === typeof Worker ? void 0 : Worker,
-       yP = vP?.prototype.postMessage,
-       zP = vP?.prototype.terminate,
-       pP = "undefined" === typeof EventTarget ? void 0 : EventTarget.prototype.addEventListener,
-       xP = "undefined" === typeof MessageEvent ? void 0 : Object.getOwnPropertyDescriptor(MessageEvent.prototype, "data")?.get,
-       LP = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), "buffer").get,
- ... (8 more removed lines; see GitHub link above)
+     var Lt = ht(864),
+       Rt = ht(6550);
+ 
+     function At(tt) {
+       return bt(tt) === Lt.c.gameOrPluginOnPlayerAuthRejected.code
+     }
+ 
+     function bt(tt) {
+       return "object" === typeof tt && null !== tt ? tt.code : void 0
+     }
+     const Ut = new Set([Lt.c.failedConnectionArgs.code, Lt.c.failedConnectionArgs2.code, Lt.c.failedConnectionArgs4.code, Lt.c.failedConnectionArgs5.code]);
+ 
+     function Gt(tt) {
+       return "refused" === (null === tt || void 0 === tt ? void 0 : tt.at) && Ut.has(tt.code)
+     }
+     let et = 0;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L39` → after: `L85-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L85-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L85-L105) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L39)

```diff
-       return HP && !ZP
+       return et++, 1 === et ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
+     }
+ 
+     function mt(tt) {
+       var pt;
+       return null !== (pt = Object.keys(Rt.c).find((pt => Rt.c[pt] === tt))) && void 0 !== pt ? pt : null
+     }
+ 
+     function Tt(tt) {
+       return "notWhitelisted" === tt ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
+     }
+     const Ot = {
+       private: "customLobby:cantJoinPrivate",
+       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
+       banned: "customLobby:cantJoinBanned",
+       adminLocked: "customLobby:cantJoinAdminLocked"
+ ... (5 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L42-L50` → after: `L119-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L119-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L119-L122) · [Before (L42-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L42-L50)

```diff
-       worker = null;
-       failed = !1;
-       constructor() {
-         if (nP()) try {
-           this.worker = hP(), jP(pP, this.worker, ["error", () => {
-             this.failed = !0
-           }])
-         } catch {
-           this.stop()
+       constructor(tt, pt) {
+         let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
+         this.gap = tt, this.frames = pt, this.onOver = ht, this.startMs = null, this.step = "boot", this.stepAtMs = 0, this.visibleFromMs = null, this.visibleMs = 0, this.stepVisibleMs = 0, this.hides = 0, this.frameId = null, this.over = !1, this.onFrame = () => {
+           this.frameId = null, this.open && null !== this.visibleFromMs && (this.gap.animationFrame(), this.frameId = this.frames.request(this.onFrame))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L53-L56` → after: `L125-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L125-L126) · [Before (L53-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L53-L56)

```diff
-       take() {
-         const PP = this.worker;
-         if (this.worker = null, null !== PP && this.failed) throw jP(zP, PP, []), new Error("it did not run");
-         return PP
+       get open() {
+         return null !== this.startMs && !this.over
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L58-L60` → after: `L128-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L128-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L128-L130) · [Before (L58-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L58-L60)

```diff
-       stop() {
-         const PP = this.worker;
-         this.worker = null, null !== PP && jP(zP, PP, [])
+       start(tt, pt) {
+         let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "boot";
+         return null === this.startMs && !this.over && (this.startMs = tt, this.step = ht, this.stepAtMs = tt, pt || this.show(tt), !0)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L62-L77` → after: `L132-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L132-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L132-L160) · [Before (L62-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L62-L77)

```diff
-     }
-     class TP {
-       decoded;
-       worker;
-       reject;
-       constructor(PP, JP, RP, AP, sP) {
-         try {
-           this.worker = sP?.take() ?? hP()
-         } catch (GP) {
-           throw ZP = !0, new Error(`The zstd decoder's worker did not start: ${(0,lP.h)(GP)}`)
-         }
-         const SP = this.worker;
-         this.decoded = (0, fP.f)(((JP, fP) => {
-           this.reject = fP;
-           const sP = (PP, JP) => {
-             jP(pP, SP, [PP, JP])
+       reach(tt, pt) {
+         !this.open || Rt.indexOf(tt) <= Rt.indexOf(this.step) || (this.step = tt, this.stepAtMs = pt, this.stepVisibleMs = 0, null !== this.visibleFromMs && (this.visibleMs += Math.max(pt - this.visibleFromMs, 0), this.visibleFromMs = pt, this.gap.restart(pt)))
+       }
+       pageShown(tt) {
+         this.open && null === this.visibleFromMs && this.show(tt)
+       }
+       done() {
+         this.over || (this.over = !0, this.stopFrames(), this.gap.stop(), this.onOver())
+       }
+       end(tt, pt) {
+         var ht, Lt, Rt, At;
+         const bt = this.startMs;
+         if (null === bt || this.over) return null;
+         const Ut = null === this.visibleFromMs ? 0 : Math.max(pt - this.visibleFromMs, 0);
+         if (this.visibleMs + Ut < 2e3) return "hidden" !== tt ? this.done() : null !== this.visibleFromMs && (this.hide(pt), this.hides++), null;
+         const Gt = null === this.visibleFromMs ? null : this.gap.seen(pt),
+ ... (13 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L79-L98` → after: `L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L162) · [Before (L79-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L79-L98)

```diff
-           sP("message", (PP => {
-             AP();
-             try {
-               const AP = jP(xP, PP, []);
-               if (!0 === AP) JP();
-               else {
-                 if ("string" === typeof AP) throw AP.startsWith(lP.e) && (ZP = !0), new Error(AP);
-                 RP(AP, jP(wP.t, AP, []))
-               }
-             } catch (GP) {
-               fP(GP)
-             }
-           })), sP("error", (() => {
-             ZP = !0, fP(new Error("The zstd decoder's worker did not run"))
-           })), sP("messageerror", (() => {
-             fP(new Error(`${PP}'s decoder sent a piece that could not be read`))
- ... (4 more removed lines; see GitHub link above)
+         return this.done(), et
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L100-L101` → after: `L164-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L164-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L164-L165) · [Before (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L100-L101)

```diff
-       push(PP) {
-         jP(yP, this.worker, [PP, [jP(LP, PP, [])]])
+       show(tt) {
+         this.visibleFromMs = tt, this.gap.restart(tt), this.frameId ??= this.frames.request(this.onFrame)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L103-L104` → after: `L167-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L167-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L167-L170) · [Before (L103-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L103-L104)

```diff
-       end() {
-         jP(yP, this.worker, [null])
+       hide(tt) {
+         if (null === this.visibleFromMs) return;
+         const pt = Math.max(tt - this.visibleFromMs, 0);
+         this.visibleMs += pt, this.stepVisibleMs += pt, this.visibleFromMs = null, this.stopFrames(), this.gap.pause()
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L106-L107` → after: `L172-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L172-L173) · [Before (L106-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L106-L107)

```diff
-       markWorkerFailed() {
-         ZP = !0
+       stopFrames() {
+         null !== this.frameId && (this.frames.cancel(this.frameId), this.frameId = null)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L109-L110` → after: `L175-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L175-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L175-L379) · [Before (L109-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L109-L110)

```diff
-       fail(PP) {
-         this.reject(PP), this.terminate()
+     }
+ 
+     function bt(tt, pt) {
+       const ht = [
+         ["", `boot unshown, ${tt.step}, ended ${tt.end}`], ...pt.matchmaking ? [
+           [", ", "matchmaking"]
+         ] : [], ...pt.pack ? [
+           [", ", "pack"]
+         ] : [], ..."none" === pt.videoAd ? [] : [
+           [", ", `ad:${pt.videoAd}`]
+         ],
+         [", ", `step visible ${(0,Lt.k)(tt.stepVisibleMs)}`],
+         [", ", `visible ${(0,Lt.k)(tt.visibleMs)}`], ...tt.page.split(" ").filter((tt => "" !== tt)).map(((tt, pt) => [0 === pt ? ", " : " ", tt])), [", ", `waited ${(0,Lt.k)(tt.waitedMs)}`], ...tt.hides > 0 ? [
+           [", ", "hid"]
+         ] : []
+       ];
+ ... (189 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L112-L113` → after: `L381-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L381-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L381-L387) · [Before (L112-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L112-L113)

```diff
-       terminate() {
-         jP(zP, this.worker, [])
+       if (null === pt) return null;
+       let ht = null;
+       try {
+         const tt = pt.getParameter(pt.MAX_TEXTURE_SIZE);
+         ht = "number" === typeof tt && tt > 0 ? tt : null
+       } catch {
+         ht = null
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L118-L122` → after: `L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L398) · [Before (L118-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L118-L122)

```diff
-       if (globalThis.Worker !== vP) throw new Error("Worker is not the one the page loaded with");
-       return new Worker(new URL(RP.p + RP.u(89), RP.b), {
-         name: "wasmZstdDecoder",
-         type: "module"
-       })
+       return "ios" === (0, Tt.getOperatingSystem)() ? "ios" : "other"
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L124-L149` → after: `L400-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L400-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L400-L421) · [Before (L124-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L124-L149)

```diff
-     const aP = Reflect.apply,
-       YP = ArrayBuffer,
-       iP = "undefined" === typeof Response ? void 0 : Response,
-       WP = "undefined" === typeof ReadableStream ? void 0 : ReadableStream,
-       mP = function() {
-         let PP;
-         void 0 !== WP && new WP({
-           __proto__: null,
-           start(JP) {
-             const {
-               enqueue: RP,
-               close: AP,
-               error: fP
-             } = Object.getPrototypeOf(JP);
-             PP = {
-               enqueue: RP,
- ... (10 more removed lines; see GitHub link above)
+     const wt = "mali_valhall",
+       xt = "mali_bifrost",
+       Ht = "adreno_6",
+       Vt = new Map([
+         ["intel_gen11", "gen11_low_webgl2"],
+         ["intel_xe_lp", "n100_webgl2"]
+       ]);
+     const ct = new Set(["nvidia_pre_turing"]),
+       zt = new Set(["intel_gen7_8"]),
+       Et = new Set(["intel_gen11"]);
+     const St = new Set(["powervr_rogue"]);
+ 
+     function Jt(tt, pt, ht) {
+       if ("android_qualcomm" === tt && pt === Ht && "mobileAndroid" === ht) return "adreno6_webgl2";
+       if (!yt.has(tt)) return null;
+       if ("android_arm" === tt && pt === xt) return "bifrost_webgl2";
+ ... (6 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L151` → after: `L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L423) · [Before (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L151)

```diff
-           return "undefined" !== typeof WebAssembly && "function" === typeof WebAssembly.compileStreaming && void 0 !== mP && (0, GP.m)(iP, "Response", !0) && (0, GP.m)(WP, "ReadableStream", !0) && (0, GP.m)(mP.enqueue, "enqueue") && (0, GP.m)(mP.close, "close") && (0, GP.m)(mP.e … [truncated]
+           return tt()
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L153` → after: `L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L425) · [Before (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L153)

```diff
-           return !1
+           return null
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L155-L161` → after: `L427-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L427-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L427-L442) · [Before (L155-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L155-L161)

```diff
-       }();
-     async function rP(PP, JP, RP, AP, sP, SP, GP) {
-       const IP = new YP(JP),
-         {
-           controller: gP,
-           compiled: jP
-         } = function(PP) {
+       }((() => {
+         var pt, ht, Lt, bt;
+         const Ut = null !== (pt = null === (ht = tt.info) || void 0 === ht ? void 0 : ht.vendor) && void 0 !== pt ? pt : "";
+         return "windows" === (0, Tt.getOperatingSystem)() && "" !== Ut && "intel" !== (0, Tt.normaliseGpuVendor)(Ut) ? null : ((0, Tt.seedGpuVendor)(Ut), (0, ot.e)() ? "webgl_default" : Jt((0, Rt.i)(), function(tt, pt, ht) {
+           return ht !== xt || "" !== tt && !(0, At.l)(tt, xt) ? (0, At.g)(tt, pt) : xt
+         }(Ut, null !== (Lt = null === (bt = tt.info) || void 0 === bt ? void 0 : bt.architecture) && void 0 !== Lt ? Lt : "", (0, At.o)()), Ot.siteUsed))
+       }))
+     }
+ 
+     function pp() {
+       var tt;
+       return {
+         gpu: null !== (tt = navigator.gpu) && void 0 !== tt ? tt : null,
+         webgl2: Wt.d,
+         webgl1: () => function(tt) {
+           let pt, ht = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Mt.b;
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L163-L181` → after: `L444-L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L444-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L444-L455) · [Before (L163-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L163-L181)

```diff
-             let PP;
-             const JP = new WP({
-                 __proto__: null,
-                 start(JP) {
-                   PP = JP
-                 }
-               }, {
-                 __proto__: null
-               }),
-               RP = new iP(JP, {
-                 __proto__: null,
-                 headers: {
-                   __proto__: null,
-                   "Content-Type": "application/wasm"
-                 }
-               });
- ... (3 more removed lines; see GitHub link above)
+             pt = tt.getContext("webgl")
+           } catch {
+             pt = null
+           }
+           if (null === pt) return [gt];
+           const Lt = [];
+           try {
+             for (const Rt of ht.extensions) null === pt.getExtension(Rt) && Lt.push(Rt);
+             for (const [Rt, At] of Object.entries(ht.limits)) {
+               const tt = pt[Rt],
+                 ht = "number" === typeof tt ? pt.getParameter(tt) : null;
+               ("number" !== typeof ht || ht < At) && Lt.push(`limit:${Rt}`)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L183-L184` → after: `L457-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L457-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L457-L460) · [Before (L183-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L183-L184)

```diff
-           } catch (JP) {
-             throw new Error(`${PP} could not be streamed into a compile: ${(0,lP.h)(JP)}`)
+             const tt = pt.getShaderPrecisionFormat(pt.VERTEX_SHADER, pt.HIGH_FLOAT);
+             (null === tt || tt.precision < ht.vertexHighFloatBits) && Lt.push("precision:vertex_high_float")
+           } catch {
+             Lt.push(Ft)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L194` → after: `L463-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L463-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L463-L464) · [Before (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L194)

```diff
-             aP(zP, gP, [PP])
+             var Rt;
+             null === (Rt = pt.getExtension("WEBGL_lose_context")) || void 0 === Rt || Rt.loseContext()
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L196-L200` → after: `L466-L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L466-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L466-L525) · [Before (L196-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L196-L200)

```diff
-         };
-       let xP = 0;
-       const LP = (RP, AP) => {
-         if (xP + AP > JP) throw new Error(`${PP} decoded past its module's ${JP} bytes`);
-         aP(wP.W, new wP.l(IP), [new wP.l(RP), xP]);
+           return Lt
+         }(document.createElement("canvas")),
+         webgl1First: () => Lp((() => function(tt, pt) {
+           if ("chrome_os" !== tt) return !1;
+           const ht = pt();
+           return null !== ht && St.has((0, At.j)(ht.vendor, ht.renderer))
+         }((0, Tt.getOperatingSystem)(), Yt.A))),
+         offAfterLoss: tt => Lp((() => tt ? (0, Kt.C)() : bt.b.isWebGpuOffAfterLoss())),
+         fewWasmMemories: Qt.e,
+         firefox148: It.c,
+         oldIntelDriver: tt => Lp((() => (0, it.m)(tt))),
+         intelGen9: tt => Lp((() => (0, it.C)(tt))),
+         storeIntelGen9Verdict: tt => {
+           ft.g.setItem(it.Z, tt)
+         },
+         gpuClassWebGlArm: tp,
+ ... (44 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L202` → after: `L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L527) · [Before (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L202)

```diff
-           aP(vP, gP, [new wP.l(IP, xP, AP)])
+           tt = Rp(ht())
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L204-L210` → after: `L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L529) · [Before (L204-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L204-L210)

```diff
-         xP += AP
-       };
-       let HP, ZP;
-       try {
-         HP = new TP(PP, JP, LP, AP, GP)
-       } catch (OP) {
-         throw pP(OP), OP
+         if (null !== tt) return tt
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L212-L220` → after: `L531-L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L531-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L531-L534) · [Before (L212-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L212-L220)

```diff
-       const nP = PP => {
-         HP.fail(PP), void 0 !== ZP && XP(ZP)
-       };
-       let DP = !1;
-       RP.addEventListener("abort", (() => {
-         DP && HP.markWorkerFailed(), nP(new Error(`${PP} stalled`))
-       }), {
-         once: !0
-       }), (0, fP.t)(jP, (() => {}), nP);
+       return null
+     }
+ 
+     function Lp(tt) {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L224-L228` → after: `L573-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L573-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L573-L577) · [Before (L224-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L224-L228)

```diff
-           SP = await fetch(PP, {
-             signal: RP
-           })
-         } catch (OP) {
-           throw new Error(`Fetching ${PP} failed: ${(0,lP.h)(OP)}`)
+           Ut = await (0, Ct.l)((0, Bt.l)(pt.gpu, {
+             compatibility: Up(tt, pt)
+           }), Fp, `requestAdapter didn't settle in ${Fp/1e3} s`)
+         } catch {
+           return bt("adapter_error")
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L231-L268` → after: `L581-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L581-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L581-L619) · [Before (L231-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L231-L268)

```diff
-           ok: GP,
-           status: IP,
-           body: gP
-         } = function(PP, JP) {
-           try {
-             const {
-               ok: PP,
-               status: RP
-             } = JP;
-             return {
-               ok: PP,
-               status: RP,
-               body: aP(wP.U, JP, [])
-             }
-           } catch {
-             throw new Error(`${PP} came in a response a page script made`)
- ... (22 more removed lines; see GitHub link above)
+           adapter: Gt,
+           compatibility: et
+         } = Ut, kt = (0, Bt.b)(Gt);
+         if ((0, Bt.e)(Gt)) return bt("software_adapter", kt);
+         const mt = tt.windows() && function(tt) {
+           return ct.has((0, At.g)(tt.vendor, tt.architecture))
+         }(kt);
+         if (tt.storeHoldbackSpared(mt), Rt && !mt) return bt("webgl_holdback");
+         const Tt = tt.intelGen9(Gt);
+         tt.storeIntelGen9Verdict(Tt);
+         const Ot = Tt ? null : tt.gpuClassWebGlArm(Gt);
+         tt.storeGpuClassVerdict(null !== Ot && void 0 !== Ot && Ot);
+         const rt = tt.webGlDefaultFamily(kt);
+         if (tt.storeWebGlDefaultFamilyVerdict(rt), Lt && tt.oldIntelDriver(Gt)) return bt("old_intel_driver", kt);
+         if ("default" === ht && Tt && tt.intelGen9OnWebGl()) return bt("intel_gen9", kt);
+         if ("default" === ht && null !== Ot && tt.gpuClassOnWebGl(Ot)) return bt("gpu_class_webgl", kt);
+ ... (23 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L281-L284` → after: `L623-L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L623-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L623-L627) · [Before (L281-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L281-L284)

```diff
-     function XP(PP) {
-       try {
-         (0, wP.P)(PP.cancel())
-       } catch {}
+     function Up(tt, pt) {
+       let {
+         source: ht
+       } = pt;
+       return "pack" === ht || "claim" === ht ? void 0 : (0, dt.j)(ht, tt.defaultCompatibility)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L291-L299` → after: `L631-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L631-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L631-L669) · [Before (L291-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L291-L299)

```diff
-       return cP ??= function() {
-         const PP = new Map,
-           JP = "bloxd_wasm_webgpu:5779932,bloxd_wasm_webgl:6213972,bloxd_wasm_webgl1:5191237,bloxd_wasm_workers:222024,bloxd_wasm_models:479401,bloxd_wasm_client:3842500";
-         for (const RP of JP?.split(",") ?? []) {
-           const [JP = "", AP] = RP.split(":"), fP = Number(AP);
-           Number.isInteger(fP) && fP > 0 && PP.set(JP, fP)
-         }
-         return PP
-       }(), cP.get(PP)
+       const pt = tt.override(),
+         ht = tt.webGpuSetting(),
+         Lt = null === pt && !0 !== ht && tt.Dr(),
+         Rt = null !== pt || null !== ht || Lt ? null : tt.claimed(),
+         At = null !== pt ? "override" : !0 === ht ? "setting" : Lt ? "pack" : !1 === ht ? "setting" : null !== Rt ? "claim" : "default",
+         bt = function(tt) {
+           return "override" === tt || "setting" === tt
+         }(At);
+       if ("webgl" === pt || "webgl1" === pt || "webgl" === Rt || "setting" === At && !1 === ht) return {
+         source: At,
+         asked: bt,
+         refused: "not_requested"
+       };
+       if (!tt.gpu) return {
+         source: At,
+         asked: bt,
+ ... (23 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L301-L306` → after: `L671-L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L671-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L671-L678) · [Before (L301-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L301-L306)

```diff
-     async function kP(PP, JP) {
-       let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       const AP = FP(PP.name);
-       if (void 0 === AP) return qP(await eP(PP, JP, RP), "cold-wasm");
-       const sP = OP ? new DP : null;
-       let SP;
+ 
+     function ep() {
+       let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
+           ...pp(),
+           override: () => hp(!1)
+         },
+         pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Tt.isWebKit,
+         ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Nt;
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L308-L351` → after: `L680-L3767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L680-L3767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L680-L3767) · [Before (L308-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L308-L351)

```diff
-         if ((0, gP.b)(PP.url()) && await async function(PP) {
-             const JP = new AbortController;
-             let RP;
-             const AP = (0, fP.f)((PP => {
-               RP = setTimeout((() => {
-                 JP.abort(), PP(null)
-               }), NP)
-             }));
-             try {
-               const RP = fetch(PP.href, {
-                   cache: "only-if-cached",
-                   mode: "same-origin",
-                   signal: JP.signal
-                 }),
-                 sP = await (0, fP.p)([RP, AP]);
-               return !!sP?.ok && ((0, wP.P)(sP.body.cancel()), !0)
- ... (28 more removed lines; see GitHub link above)
+         if (!pt()) return !1;
+         const Lt = Gp(tt);
+         if (!("gpu" in Lt) || Lt.heldBack) return !1;
+         const Rt = "default" === Lt.source ? Jt(ht(), "apple", Ot.siteUsed) : null;
+         return null === Rt || !tt.gpuClassOnWebGl(Rt)
+       } catch (Lt) {
+         return console.warn("[bloxd-wasm-client] the WebGPU guess failed: guessing WebGL2", Lt), !1
+       }
+     }
+     let kp = !1;
+     async function mp(tt) {
+       let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pp();
+       if (null === tt) return null;
+       const ht = await bp(pt);
+       return kp = !("missing" in ht) && "webgpu" === ht.backend && "claim" === ht.source, "missing" in ht ? ht : {
+         ...ht,
+ ... (3072 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L355-L358` → after: `L3770-L4055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR3770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L3770-L4055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L3770-L4055) · [Before (L355-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L355-L358)

```diff
-         }(PP, AP, JP, RP);
-         SP = await dP(PP, AP, JP, sP)
-       } finally {
-         sP?.stop()
+           const Rt = Wt(rt, Lt),
+             bt = pt >>> 16;
+           return {
+             words: ` ${ht} ${Rt} program ${(0,At.d)(bt)}`,
+             instance: `${ht} ${Rt} ${bt}`,
+             group: ft(Lt, Rt, ht),
+             gpuDetails: {
+               programFailure: Rt,
+               program: String(bt)
+             }
+           }
+         }
+         case Lt.m.RenderSerialLinks: {
+           if (st(tt, pt)) {
+             const tt = function(tt) {
+               const pt = (pt, ht) => (0, At.d)(tt >>> pt & (1 << ht) - 1),
+ ... (270 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L360` → after: `L4057-L4138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR4057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L4057-L4138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L4057-L4138) · [Before (L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L360)

```diff
-       return null !== SP ? ((0, IP.l)(PP), qP(SP, "cold-worker")) : qP(await eP(PP, JP, RP), "cold-wasm")
+       fail(tt) {
+         const pt = this.replayGame !== this.game;
+         this.leave(), this.deps.failInGame(tt, pt)
+       }
+       notifyFallback(tt) {
+         this.notified.has(tt) || (this.notified.add(tt), this.notify(At.i[tt].notice))
+       }
+       notify(tt, pt) {
+         const ht = this.game;
+         this.deps.notify(tt, (() => ht === this.game && this.joined), pt)
+       }
+       handOver() {
+         var tt;
+         const {
+           core: pt
+         } = this.deps;
+ ... (66 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L362-L367` → after: `L4140-L4154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR4140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L4140-L4154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L4140-L4154) · [Before (L362-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L362-L367)

```diff
- 
-     function qP(PP, JP) {
-       return {
-         __proto__: null,
-         module: PP,
-         path: JP
+     async function Yt() {
+       const [{
+         shaderPackPage: tt,
+         harnessShaderPackMode: pt
+       }, {
+         shaderPackTextures: Lt
+       }] = await Promise.all([Promise.resolve().then((() => ht(5186))), Promise.resolve().then((() => ht(5227)))]), Rt = await tt.load();
+       return "active" !== Rt.status ? Rt : {
+         status: "active",
+         pack: {
+           variants: Rt.pack.variants,
+           layers: Lt().layers,
+           keepCircleShadows: Rt.pack.keepCircleShadows
+         },
+         harnessPolicy: pt()
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L370-L378` → after: `L4157-L4165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR4157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L4157-L4165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L4157-L4165) · [Before (L370-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L370-L378)

```diff
- 
-     function eP(PP, JP, RP) {
-       return void 0 === FP(PP.name) ? (0, wP.F)(PP.url(), JP, RP) : (0, wP.F)(PP.url(), JP, {
-         ...RP,
-         hideThen: !0,
-         onDownloaded: () => {
-           (0, gP.l)(PP.url()), RP.onDownloaded?.()
-         }
-       })
+     async function Bt(tt) {
+       var pt;
+       const [{
+         shaderPackPage: Lt,
+         harnessShaderPackMode: Rt
+       }, {
+         getShaderPackPolicy: At
+       }] = await Promise.all([Promise.resolve().then((() => ht(5186))), ht.e(122).then((() => ht(55343)))]);
+       return await Lt.load(), null !== (pt = Rt()) && void 0 !== pt ? pt : At(tt)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L380-L387` → after: `L4167-L4183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR4167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L4167-L4183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L4167-L4183) · [Before (L380-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L380-L387)

```diff
-     async function dP(PP, JP, RP, AP) {
-       if (!OP || !nP()) return null;
-       const fP = PP.url(),
-         sP = `${fP.href}${oP}`;
-       try {
-         return await (0, wP.X)(sP, ((PP, fP, SP) => rP(sP, JP, PP, fP, SP, RP, AP)))
-       } catch (SP) {
-         return console.warn(`${(0,lP.h)(SP)}: loading ${fP.href} instead`), null
+   },
+   40167: (tt, pt, ht) => {
+     ht.d(pt, {
+       e: () => Ut,
+       g: () => Kt,
+       h: () => Gt,
+       l: () => et,
+       p: () => kt,
+       r: () => Tt
+     });
+     var Lt = ht(39804),
+       Rt = ht(40169);
+     const At = "atlas:",
+       bt = 3e4;
+     class Ut extends Error {
+       constructor(tt, pt) {
+ ... (1 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L397-L399` → after: `L4188-L4190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR4188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L4188-L4190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L4188-L4190) · [Before (L397-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L397-L399)

```diff
-       const JP = JP => PP.filter((PP => QP.get(PP)?.state === JP)).length,
-         RP = JP("compiled");
-       return RP > 0 && RP === PP.length ? "compiled" : RP + JP("compiling") > 0 ? "compiling" : "none"
+       if (!tt.startsWith(At)) return null;
+       const pt = Number(tt.slice(At.length));
+       return Number.isInteger(pt) && pt >= 0 ? pt : null
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L401-L403` → after: `L4192-L4200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR4192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L4192-L4200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L4192-L4200) · [Before (L401-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L401-L403)

```diff
- 
-     function tP() {
-       return MP ?? UP([...QP.keys()])
+     async function et() {
+       const tt = await ht.e(268).then((() => ht(37657)));
+       return {
+         atlasSheets: tt.blockAtlasUrls,
+         texture: pt => {
+           var ht, Lt, At;
+           return null !== (ht = null !== (Lt = null !== (At = tt.animatedBlockTextures[pt]) && void 0 !== At ? At : tt.rotatedBlockTextures[pt]) && void 0 !== Lt ? Lt : Rt.e[pt]) && void 0 !== ht ? ht : null
+         }
+       }
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L405-L407` → after: `L4202-L4225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR4202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L4202-L4225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L4202-L4225) · [Before (L405-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L405-L407)

```diff
- 
-     function bP(PP, JP, RP) {
-       return null === KP ? KP = uP(PP, JP, RP?.memoryMaximumBytes) : PP !== KP.build ? console.warn(`Bloxd wasm: ${PP.name} was asked for after ${KP.build.name} started loading, which this thread keeps`) : JP.name !== KP.workers.name && console.warn(`Bloxd wasm: ${JP.name} was as … [truncated]
+     async function kt(tt) {
+       const pt = new AbortController,
+         ht = setTimeout((() => {
+           pt.abort(new DOMException(`${tt} took over ${bt} ms`, "TimeoutError"))
+         }), bt);
+       let Lt;
+       try {
+         const ht = await fetch(tt, {
+           signal: pt.signal
+         });
+         if (!ht.ok) throw new Ut(tt, ht.status);
+         Lt = await ht.blob()
+       } finally {
+         clearTimeout(ht)
+       }
+       const Rt = await createImageBitmap(Lt, {
+ ... (8 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L411-L413` → after: `L4230-L4247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR4230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L4230-L4247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L4230-L4247) · [Before (L411-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L411-L413)

```diff
-       return null === KP ? (0, fP.f)((PP => {
-         PP(!1)
-       })) : ((0, AP.ab)() && (KP = uP(KP.build, KP.workers, PP ?? KP.memoryMaximumBytes)), KP.loaded)
+       const {
+         width: pt,
+         height: ht
+       } = tt, Rt = Math.max(1, Math.min(ht, mt)), At = (0, Lt.d)(pt, Rt, {
+         willReadFrequently: !0
+       });
+       if (!At) throw new Error("no 2D context to read the texture back");
+       At.globalCompositeOperation = "copy";
+       const bt = new Uint8Array(pt * ht * 4);
+       for (let Lt = 0; Lt < ht; Lt += Rt) {
+         const Ut = Math.min(Rt, ht - Lt);
+         At.drawImage(tt, 0, Lt, pt, Ut, 0, 0, pt, Ut), bt.set(At.getImageData(0, 0, pt, Ut).data, Lt * pt * 4)
+       }
+       return {
+         width: pt,
+         height: ht,
+ ... (2 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L415-L432` → after: `L4249-L4259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR4249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L4249-L4259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L4249-L4259) · [Before (L415-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L415-L432)

```diff
- 
-     function EP(PP, JP) {
-       if (null !== KP) return (0, fP.e)([]);
-       const RP = PP.filter((PP => !QP.has(PP.name))).map((PP => {
-         const RP = new AbortController,
-           AP = () => {
-             GP.downloaded = !1, null !== KP && RP.abort()
-           },
-           GP = {
-             compiled: (0, sP.c)((() => eP(PP, (0, SP.e)(PP.name, "ahead"), {
-               priority: JP,
-               NR: RP.signal,
-               onDownloaded: () => {
-                 GP.downloaded = !0
-               },
-               onRefetch: AP,
- ... (2 more removed lines; see GitHub link above)
+     async function Ot(tt, pt) {
+       let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kt;
+       const Lt = [],
+         Rt = await Promise.all(tt.map((async tt => {
+           var Rt, bt;
+           const Ut = null !== (Rt = null === (bt = pt.decoded) || void 0 === bt ? void 0 : bt.call(pt, tt)) && void 0 !== Rt ? Rt : null,
+             et = null === Ut ? function(tt, pt) {
+               if (tt.startsWith(At)) {
+                 var ht;
+                 const Lt = Gt(tt);
+                 return null === Lt ? null : null !== (ht = pt.atlasSheets[Lt]) && void 0 !== ht ? ht : null
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L434-L457` → after: `L4261-L4281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR4261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L4261-L4281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L4261-L4281) · [Before (L434-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L434-L457)

```diff
-             }))),
-             cancel: RP,
-             downloaded: !1,
-             state: "compiling"
-           };
-         return QP.set(PP.name, GP), (0, fP.f)((JP => {
-           (0, fP.t)(GP.compiled, (() => {
-             GP.downloaded = !0, GP.state = "compiled", JP()
-           }), (AP => {
-             GP.state = "failed", RP.signal.aborted || console.warn(`Bloxd wasm: ${PP.name}'s compile ahead of the load failed: the load compiles it afresh`, AP), JP()
-           }))
-         }))
-       }));
-       return (0, fP.e)(RP)
-     }
- 
- ... (8 more removed lines; see GitHub link above)
+               return pt.texture(tt)
+             }(tt, pt) : null,
+             kt = null !== Ut && void 0 !== Ut ? Ut : null === et ? null : ht(et);
+           if (null === kt) return Lt.push({
+             name: tt,
+             url: et,
+             error: new Error(`no URL for terrain texture ${tt}`)
+           }), null;
+           try {
+             const pt = await kt;
+             if (pt.pixels.byteLength !== pt.width * pt.height * 4) throw new Error(`decoded ${pt.pixels.byteLength} bytes for ${pt.width}x${pt.height} texels`);
+             return {
+               name: tt,
+               texture: pt
+             }
+           } catch (mt) {
+ ... (5 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L459-L467` → after: `L4283-L4291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR4283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L4283-L4291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L4283-L4291) · [Before (L459-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L459-L467)

```diff
-           of QP.values()) PP.abort();
-         QP.clear(), await (0, fP.e)([RP, AP]);
-         const sP = await RP,
-           SP = await AP;
-         return (0, GP.F)(), {
-           module: sP,
-           workerModule: SP
-         }
-       }), PP, RP);
+         }))),
+         bt = Rt.filter((tt => null !== tt)),
+         Ut = new Uint32Array(2 * bt.length);
+       bt.forEach(((tt, pt) => {
+         let {
+           texture: ht
+         } = tt;
+         Ut[2 * pt] = ht.width, Ut[2 * pt + 1] = ht.height
+       }));
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L469-L472` → after: `L4293-L4308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR4293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L4293-L4308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L4293-L4308) · [Before (L469-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L469-L472)

```diff
-         build: PP,
-         workers: JP,
-         memoryMaximumBytes: RP,
-         loaded: sP
+         handOver: {
+           names: bt.map((tt => {
+             let {
+               name: pt
+             } = tt;
+             return pt
+           })),
+           textures: bt.map((tt => {
+             let {
+               texture: pt
+             } = tt;
+             return pt.pixels
+           })),
+           sizes: Ut
+         },
+         failures: Lt
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L476-L501` → after: `L4313-L4326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR4313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L4313-L4326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L4313-L4326) · [Before (L476-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L476-L501)

```diff
-     function PJ(PP) {
-       return CP.get(PP)
-     }
- 
-     function JJ(PP) {
-       let JP = performance.now();
-       const RP = QP.get(PP.name);
-       QP.delete(PP.name);
-       const AP = !0 === RP?.downloaded ? RP : void 0;
-       return void 0 !== RP && void 0 === AP && RP.cancel.abort(), (0, fP.f)(((RP, SP) => {
-         const GP = (AP, fP) => {
-             CP.set(PP.name, {
-               path: fP,
-               ms: performance.now() - JP
-             }), RP(AP)
-           },
- ... (10 more removed lines; see GitHub link above)
+     function ft() {}
+     class Kt {
+       constructor(tt) {
+         let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rt,
+           ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1048576;
+         this.core = tt, this.retryMs = pt, this.keepBelow = ht, this.started = 0, this.landed = 0, this.current = null, this.restoring = null
+       }
+       async swap(tt) {
+         let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : et,
+           ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+         const Lt = ++this.started,
+           Rt = {
+             decode: ht.decode,
+             wholeAtlas: ht.wholeAtlas
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L503-L520` → after: `L4328-L4436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR4328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L4328-L4436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L4328-L4436) · [Before (L503-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L503-L520)

```diff
-         void 0 === AP ? lP() : (0, fP.t)(AP.compiled, (PP => {
-           GP(PP, "ahead")
-         }), lP)
-       }))
-     }
-     async function RJ(PP, JP) {
-       const {
-         module: RP
-       } = await AJ(PP, "optional", {
-         retries: JP
-       });
-       return RP
-     }
-     async function AJ(PP, JP) {
-       let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
-         AP = arguments.length > 3 ? arguments[3] : void 0;
- ... (2 more removed lines; see GitHub link above)
+         return this.loadAndHandOver(pt, Rt, tt, (() => {
+           var tt;
+           return Lt < this.landed || !1 === (null === (tt = ht.wanted) || void 0 === tt ? void 0 : tt.call(ht))
+         }), {
+           onTaken: (tt, ht) => {
+             this.landed = Lt, this.current = {
+               mine: Lt,
+               sources: pt,
+               load: Rt,
+               km: tt,
+               failed: ht
+             }
+           }
+         })
+       }
+       restore(tt) {
+ ... (93 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L523` → after: `L4439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR4439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L4439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L4439) · [Before (L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L523)

```diff
-   39427: (PP, JP, RP) => {
+   37369: (tt, pt, ht) => {
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L527-L528` → after: `L4443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR4443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L4443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L4443) · [Before (L527-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L527-L528)

```diff
-       j: () => IP,
-       l: () => sP
+       j: () => kt
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L530-L531` → after: `L4445-L4449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR4445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L4445-L4449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L4445-L4449) · [Before (L530-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L530-L531)

```diff
-     var AP = RP(3053);
-     let fP = null;
+     var Lt = ht(900),
+       Rt = ht(97),
+       At = ht(768),
+       bt = ht(1015);
+     const Ut = new Set(["mali_bifrost"]);
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L534-L542` → after: `L4452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR4452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L4452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L4452) · [Before (L534-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L534-L542)

```diff
-       if (null === fP) {
-         const PP = (0, AP.f)((PP => {
-           PP()
-         }));
-         fP = {
-           core: PP,
-           optional: PP
-         }
-       }
+       return !1
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L545-L551` → after: `L4455-L4464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR4455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L4455-L4464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L4455-L4464) · [Before (L545-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L545-L551)

```diff
-     function SP(PP) {
-       return (0, AP.f)((JP => {
-         const RP = () => {
-           JP()
-         };
-         (0, AP.t)(PP, RP, RP)
-       }))
+     function et() {
+       if (bt.g) return;
+       const tt = (0, Rt.pageOperatingSystem)();
+       if ("android" !== tt && "windows" !== tt) return;
+       if ("windows" === tt) {
+         if ((0, bt.e)("webgl_default")) return;
+         return tt => "qualcomm" === (0, Rt.normaliseGpuVendor)((0, At.b)(tt).vendor)
+       }
+       const pt = (0, Lt.o)();
+       return null !== pt && Ut.has(pt) ? (0, bt.e)("bifrost_webgl2") ? void 0 : tt => (0, Lt.l)((0, At.b)(tt).vendor, pt) : (0, bt.e)("webgl_default") ? void 0 : Gt
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L555-L565` → after: `L4468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR4468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L4468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L4468) · [Before (L555-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L555-L565)

```diff
-       return (0, AP.f)(((RP, fP) => {
-         const sP = () => {
-           let PP;
-           try {
-             PP = JP()
-           } catch (sP) {
-             return void fP(sP)
-           }(0, AP.t)(PP, RP, fP)
-         };
-         (0, AP.t)(PP, sP, sP)
-       }))
+       return "override" === tt ? () => !0 : "setting" === tt ? mt : pt()
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L569-L571` → after: `L4472-L4490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR4472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L4472-L4490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L4472-L4490) · [Before (L569-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L569-L571)

```diff
-       if (null === fP) return PP();
-       const JP = GP(fP.core, PP);
-       return fP.core = SP(JP), JP
+       const {
+         vendor: pt,
+         architecture: ht
+       } = (0, At.b)(tt);
+       return "powervr_rogue" !== (0, Lt.g)(pt, ht) || "powervr_b_d" === (0, Lt.o)()
+     }
+     async function Tt(tt) {
+       try {
+         const pt = kt(tt ? "setting" : "default", et),
+           ht = navigator.gpu;
+         if (void 0 === pt || pt === Gt || void 0 === ht) return !1;
+         const Lt = await (0, At.l)(ht, {
+           seed: !1,
+           compatibility: pt
+         });
+         return "string" !== typeof Lt && Lt.compatibility && !(0, At.e)(Lt.adapter)
+ ... (3 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L575-L596` → after: `L4503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR4503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L4503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L4503) · [Before (L575-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L575-L596)

```diff
-       if (null === fP) return PP();
-       const JP = fP.optional,
-         RP = GP((0, AP.f)((PP => {
-           const RP = () => {
-               PP()
-             },
-             sP = () => {
-               (0, AP.t)((0, AP.f)((PP => {
-                 const JP = () => {
-                   const RP = fP?.core;
-                   if (void 0 === RP) return void PP();
-                   const sP = () => {
-                     fP?.core === RP ? PP() : JP()
-                   };
-                   (0, AP.t)(RP, sP, sP)
-                 };
- ... (6 more removed lines; see GitHub link above)
+       return tt.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L600` → after: `L4508-L4514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR4508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L4508-L4514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L4508-L4514) · [Before (L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L600)

```diff
-       return null !== fP
+       if (null === Ut) try {
+         tt = (0, Lt.getBrowserName)(), pt = (0, Lt.getBrowserVersion)(), ht = (0, Lt.getOperatingSystem)(), Rt = (0, Lt.getOperatingSystemVersion)(), Ut = `${tt.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===pt?"unknown":bt(pt)}-${ht}${void 0===Rt?"":`_${bt(Rt)}`}`
+       } catch (At) {
+         console.warn("The user agent couldn't be read for its browser code", At), Ut = "unknown"
+       }
+       var tt, pt, ht, Rt;
+       return Ut
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L611-L616` → after: `L4517-L4546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR4517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L4517-L4546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L4517-L4546) · [Before (L611-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L611-L616)

```diff
-     function SP(PP, JP) {
-       const RP = Object.prototype.hasOwnProperty.call(fP.d, PP) ? fP.d[PP]() : void 0;
-       if (void 0 !== RP) return {
-         sha256: RP,
-         onMismatch: () => {
-           (0, sP.B)(PP, JP)
+     function et() {
+       let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
+       const pt = `WGPU-${Gt()}`,
+         Lt = (tt, Lt) => {
+           const {
+             reason: bt,
+             message: Ut
+           } = Lt, Gt = String(Ut);
+           if ((0, Rt.t)(bt, Gt)) return;
+           const et = {
+             pipeline: null !== tt && void 0 !== tt ? tt : "",
+             reason: String(bt),
+             browserMessage: Gt
+           };
+           Promise.resolve().then((() => ht(40017))).then((tt => {
+             let {
+ ... (14 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L618-L620` → after: `L4548-L4552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR4548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L4548-L4552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L4548-L4552) · [Before (L618-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L618-L620)

```diff
-         onReloaded: () => {
-           (0, sP.B)(PP, "reload")
-         }
+         bt = tt.createRenderPipelineAsync;
+       tt.createRenderPipelineAsync = function(tt) {
+         return bt.call(this, tt).catch((pt => {
+           throw Lt(tt.label, pt), pt
+         }))
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L622` → after: `L4554-L4559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR4554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L4554-L4559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L4554-L4559) · [Before (L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L622)

```diff
-       throw new AP.h(`${PP} has no release digest, so this build refuses it`)
+       const Ut = tt.createComputePipelineAsync;
+       tt.createComputePipelineAsync = function(tt) {
+         return Ut.call(this, tt).catch((pt => {
+           throw Lt(tt.label, pt), pt
+         }))
+       }
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L625` → after: `L4562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR4562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L4562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L4562) · [Before (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L625)

```diff
-   39448: (PP, JP, RP) => {
+   39977: (tt, pt, ht) => {
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L628-L630` → after: `L4565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR4565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L4565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L4565) · [Before (L628-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L628-L630)

```diff
-       g: () => gP,
-       k: () => wP,
-       l: () => lP
+       d: () => Gt
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L632-L636` → after: `L4567-L4568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR4567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L4567-L4568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L4567-L4568) · [Before (L632-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L632-L636)

```diff
-     var AP = RP(3049),
-       fP = RP(3042),
-       sP = RP(39451);
-     const SP = new Map;
-     let GP = null;
+     var Lt = ht(776);
+     let Rt = !1;
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L638-L643` → after: `L4570-L4581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR4570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L4570-L4581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L4570-L4581) · [Before (L638-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L638-L643)

```diff
-     function lP(PP) {
-       const JP = PP.url();
-       SP.set(JP.href, {
-         url: JP,
-         replace: !0 === SP.get(JP.href)?.replace
-       })
+     function At() {
+       let tt = null;
+       try {
+         return tt = document.createElement("canvas").getContext("webgl2"), null !== tt
+       } catch {
+         return !1
+       } finally {
+         try {
+           var pt, ht;
+           null === (pt = tt) || void 0 === pt || null === (ht = pt.getExtension("WEBGL_lose_context")) || void 0 === ht || ht.loseContext()
+         } catch {}
+       }
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L646-L651` → after: `L4584-L4585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR4584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L4584-L4585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L4584-L4585) · [Before (L646-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L646-L651)

```diff
-     function wP(PP) {
-       const JP = PP.url();
-       (0, sP.i)(JP), SP.set(JP.href, {
-         url: JP,
-         replace: !0
-       })
+     function bt() {
+       "hidden" === document.visibilityState && (Rt = !1, document.removeEventListener("visibilitychange", bt))
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L655-L664` → after: `L4589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR4589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L4589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L4589) · [Before (L655-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L655-L664)

```diff
-       let PP = 0;
-       for (const {
-           url: JP,
-           replace: RP
-         }
-         of SP.values())(0, sP.e)(JP, RP) && PP++;
-       return {
-         due: SP.size - PP,
-         filledBefore: PP
-       }
+       Rt || "visible" !== document.visibilityState || !(0, Lt.q)() && !At() || (Rt = !0, document.addEventListener("visibilitychange", bt))
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L668-L693` → after: `L4593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR4593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L4593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L4593) · [Before (L668-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L668-L693)

```diff
-       return GP ??= async function() {
-         const PP = {
-           downloaded: 0,
-           failed: 0
-         };
-         for (const [RP, {
-             url: GP,
-             replace: lP
-           }] of [...SP])
-           if ((0, sP.e)(GP, lP)) SP.delete(RP);
-           else {
-             try {
-               await (0, fP.G)(GP, {
-                 priority: "low",
-                 cache: lP ? "reload" : "default",
-                 keep: !1
- ... (10 more removed lines; see GitHub link above)
+       return Rt || At()
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L696` → after: `L4596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR4596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L4596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L4596) · [Before (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L696)

```diff
-   39451: (PP, JP, RP) => {
+   9002: (tt, pt, ht) => {
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L704-L706` → after: `L4603-L4620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR4603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L4603-L4620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L4603-L4620) · [Before (L704-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L704-L706)

```diff
-     const AP = "bloxd-wasmDownloaded",
-       fP = "bloxd-wasmFilled",
-       sP = 12;
+     var Lt = ht(9011);
+     const Rt = 8,
+       At = 3,
+       bt = 1,
+       Ut = 2,
+       Gt = 4,
+       et = 8,
+       kt = 16,
+       mt = 32,
+       Tt = 64,
+       Ot = 128,
+       rt = 256,
+       ft = 512,
+       Kt = 1024,
+       it = 2048,
+       qt = 16384,
+ ... (2 more added lines; see GitHub link above)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L709` → after: `L4623-L4626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR4623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L4623-L4626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L4623-L4626) · [Before (L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L709)

```diff
-       return PP.pathname.slice(PP.pathname.lastIndexOf("/") + 1)
+       if (!tt) return 0;
+       const pt = It.indexOf(tt);
+       if (pt <= 0) throw new Error(`"${tt}" is not a shader pack hook function`);
+       return pt
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L713-L719` → after: `L4630-L4633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR4630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L4630-L4633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L4630-L4633) · [Before (L713-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L713-L719)

```diff
-       try {
-         if ("undefined" === typeof localStorage) return null;
-         const JP = JSON.parse(localStorage.getItem(PP) ?? "[]");
-         return Array.isArray(JP) ? JP.filter((PP => "string" === typeof PP)) : []
-       } catch (JP) {
-         return console.warn(`Bloxd wasm: the record ${PP} could not be read: taking it as empty`, JP), null
-       }
+       if (0 === tt) return null;
+       const pt = It[tt];
+       if (void 0 === pt) throw new Error(`${tt} is not a shader pack hook function id`);
+       return pt
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L722-L726` → after: `L4636-L4640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR4636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L4636-L4640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L4636-L4640) · [Before (L722-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L722-L726)

```diff
-     function lP(PP, JP, RP) {
-       try {
-         localStorage.setItem(PP, JSON.stringify(JP.slice(-sP)))
-       } catch (AP) {
-         console.warn(`Bloxd wasm: ${RP}`, AP)
+     function Bt(tt) {
+       const pt = Lt.e.length;
+       return {
+         strict: tt >= pt,
+         program: Lt.e[tt % pt]
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L730-L731` → after: `L4644-L4645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR4644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L4644-L4645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L4644-L4645) · [Before (L730-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L730-L731)

```diff
-     function wP(PP, JP) {
-       return PP.filter((PP => PP !== JP))
+     function Dt(tt) {
+       return Number(tt.strict) * Lt.e.length + Lt.e.indexOf(tt.program)
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L734-L736` → after: `L4648-L4649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR4648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L4648-L4649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L4648-L4649) · [Before (L734-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L734-L736)

```diff
-     function IP(PP, JP, RP) {
-       const AP = GP(PP);
-       null !== AP && lP(PP, [...wP(AP, JP), JP], RP)
+     function Mt(tt) {
+       return "" === tt ? [] : tt.split(" ")
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L740-L742` → after: `L4653-L4656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR4653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L4653-L4656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L4653-L4656) · [Before (L740-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L740-L742)

```diff
-       return function(PP, JP) {
-         return GP(PP)?.includes(SP(JP)) ?? !1
-       }(AP, PP)
+       if (null === tt) return 0;
+       if (tt === Lt.j) return rt;
+       if (tt === Lt.g) return ft;
+       throw new Error(`"${tt}" is not what bloxdSky calls`)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L746` → after: `L4660-L4676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR4660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L4660-L4676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L4660-L4676) · [Before (L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L746)

```diff
-       IP(AP, SP(PP), `${SP(PP)} could not be recorded as downloaded: a later join asks the HTTP cache nothing for it`)
+       const pt = {
+         variantFlags: new Uint16Array(Rt),
+         hooks: new Uint8Array(Rt * At),
+         moduleCodes: Array(Rt).fill(""),
+         reads: Array(2 * Rt).fill("")
+       };
+       for (const ht of tt) {
+         const tt = Dt(ht.key),
+           Lt = (tt, pt) => null === ht.hooks.surface || ht.reads.fragment.includes(tt) ? 0 : pt;
+         pt.variantFlags[tt] = (ht.sceneDepth ? bt : 0) | (ht.movesVertices ? Ut : 0) | (ht.sunShadow ? Gt : 0) | (ht.airShadow ? et : 0) | (ht.discards ? kt : 0) | Lt("localPosition", mt) | Lt("enchantSpeed", Tt) | Lt("enchantTier", Ot) | Ct(ht.sky) | (ht.noise ? Kt : 0) | (ht.st … [truncated]
+       }
+       if (tt.some((tt => void 0 !== tt.retryModuleCode))) {
+         const ht = Array(Rt).fill("");
+         for (const pt of tt) ht[Dt(pt.key)] = pt.retryModuleCode ?? "";
+         pt.moduleCodes.push(...ht)
+       }
+ ... (1 more added lines; see GitHub link above)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L750-L752` → after: `L4680-L4802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR4680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L4680-L4802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L4680-L4802) · [Before (L750-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L750-L752)

```diff
-       const JP = GP(AP),
-         RP = SP(PP);
-       !0 === JP?.includes(RP) && lP(AP, wP(JP, RP), `${RP} could not be dropped from the record of downloads: a later join asks the HTTP cache for it`)
+       const {
+         hooks: pt,
+         moduleCodes: ht,
+         reads: mt
+       } = tt;
+       return Array.from(tt.variantFlags, ((tt, Tt) => {
+         const Ot = Tt * At,
+           It = ht[Rt + Tt];
+         return {
+           key: Bt(Tt),
+           hooks: {
+             vertex: Yt(pt[Ot]),
+             surface: Yt(pt[Ot + 1]),
+             light: Yt(pt[Ot + 2])
+           },
+           moduleCode: ht[Tt],
+ ... (107 more added lines; see GitHub link above)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L755-L756` → after: `L4805-L4811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR4805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L4805-L4811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L4805-L4811) · [Before (L755-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L755-L756)

```diff
-     function yP(PP, JP) {
-       return JP ? `${SP(PP)}#replace` : SP(PP)
+     function it() {
+       const tt = new Uint8Array(mt * mt * 4);
+       for (let pt = 0; pt < tt.length; pt++) {
+         let ht = pt ^ pt >>> 16;
+         ht = Math.imul(ht, 2146121005), ht ^= ht >>> 15, ht = Math.imul(ht, 2221713035), tt[pt] = (ht ^ ht >>> 16) >>> 24
+       }
+       return tt
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L760` → after: `L4815-L4868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR4815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L4815-L4868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L4815-L4868) · [Before (L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L760)

```diff
-       return GP(fP)?.includes(yP(PP, JP)) ?? !1
+       const ht = new DataView(tt, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, ft),
+         [Lt, Rt, At, bt, Ut, Gt] = rt;
+       ht.setFloat32(Lt.offset, pt.seconds, !0), ht.setUint32(Rt.offset, pt.lit ? 1 : 0, !0);
+       for (let et = 0; et < 3; et++) ht.setInt32(At.offset + 4 * et, pt.renderOffset[et], !0), ht.setFloat32(bt.offset + 4 * et, pt.sunDirection[et], !0), ht.setFloat32(Ut.offset + 4 * et, pt.eyePosition[et], !0), ht.setFloat32(Gt.offset + 4 * et, pt.shadowDirection[et], !0)
+     }
+ 
+     function ot(tt) {
+       const pt = new Uint32Array(Math.max(1, tt.length));
+       return tt.forEach(((tt, ht) => {
+         let {
+           id: Lt,
+           rotation: Rt
+         } = tt;
+         pt[ht] = 65535 & Lt | (3 & Rt) << 16
+       })), pt
+     }
+ ... (38 more added lines; see GitHub link above)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L764` → after: `L4872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR4872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L4872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/165.js#L4872) · [Before (L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/165.js#L764)

```diff
-       IP(fP, yP(PP, JP), `${SP(PP)} could not be recorded as downloaded for the HTTP cache: a later session may download it again`), jP(PP)
+       return "off" !== pt && (null === tt || tt.some((tt => tt.key.strict === ("strict" === pt) && !et(tt))))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/166.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/166.js` (26 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172)

#### 1. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/166.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/166.js#L4)

```diff
-   36886: (PP, JP, RP) => {
+   9002: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L7-L3971` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/166.js#L7) · [Before (L7-L3971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/166.js#L7-L3971)

```diff
-       g: () => SP
-     });
-     var AP = RP(940),
-       fP = RP(825),
-       sP = RP(36888);
- 
-     function SP() {
-       var PP, JP, RP;
-       return null !== (PP = (0, AP.i)(null !== (JP = null === (RP = (0, fP.o)()) || void 0 === RP ? void 0 : RP.renderer) && void 0 !== JP ? JP : null, (0, fP.k)())) && void 0 !== PP ? PP : "unknown"
-     }
- 
-     function GP(PP, JP, RP, AP, fP) {
-       const SP = null === JP ? "untimed" : `${Math.round(JP)} ms`;
-       return `frames stalled, ${RP}, gpu ${(0,sP.e)(fP)}, blocking ${SP}, drawn ${Math.round(PP)} ms apart, timers ${AP.timers}, timer gap ${Math.round(AP.longestGapMs)} ms`
-     }
-   },
- ... (3949 more removed lines; see GitHub link above)
+       i: () => lt,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L3973-L4401` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/166.js#L9) · [Before (L3973-L4401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/166.js#L3973-L4401)

```diff
-       m: () => wP,
-       q: () => IP,
-       t: () => jP
-     });
-     var AP = RP(39530),
-       fP = RP(39830);
-     const sP = "atlas:",
-       SP = 3e4;
-     class GP extends Error {
-       constructor(PP, JP) {
-         super(`fetching ${PP} answered HTTP ${JP}`), this.url = PP, this.status = JP, this.name = "TerrainTextureFetchError"
-       }
-     }
- 
-     function lP(PP) {
-       if (!PP.startsWith(sP)) return null;
- ... (413 more removed lines; see GitHub link above)
+       o: () => Bt
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L4403` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/166.js#L11) · [Before (L4403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/166.js#L4403)

```diff
-     var AP = RP(8741);
+     var Lt = ht(9011);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L4420` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/166.js#L28) · [Before (L4420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/166.js#L4420)

```diff
-       ZP = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", AP.l, AP.i];
+       It = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", Lt.j, Lt.g];
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L4425` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/166.js#L33) · [Before (L4425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/166.js#L4425)

```diff
-       if (JP <= 0) throw new Error(`"${PP}" is not a shader pack hook function`);
+       if (pt <= 0) throw new Error(`"${tt}" is not a shader pack hook function`);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L4432` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/166.js#L40) · [Before (L4432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/166.js#L4432)

```diff
-       if (void 0 === JP) throw new Error(`${PP} is not a shader pack hook function id`);
+       if (void 0 === pt) throw new Error(`${tt} is not a shader pack hook function id`);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L4437` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/166.js#L45) · [Before (L4437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/166.js#L4437)

```diff
-       const JP = AP.c.length;
+       const pt = Lt.e.length;
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L4440` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/166.js#L48) · [Before (L4440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/166.js#L4440)

```diff
-         program: AP.c[PP % JP]
+         program: Lt.e[tt % pt]
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L4445` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/166.js#L53) · [Before (L4445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/166.js#L4445)

```diff
-       return Number(PP.strict) * AP.c.length + AP.c.indexOf(PP.program)
+       return Number(tt.strict) * Lt.e.length + Lt.e.indexOf(tt.program)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L4454-L4456` → after: `L62-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L62-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/166.js#L62-L64) · [Before (L4454-L4456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/166.js#L4454-L4456)

```diff
-       if (PP === AP.l) return yP;
-       if (PP === AP.i) return zP;
-       throw new Error(`"${PP}" is not what bloxdSky calls`)
+       if (tt === Lt.j) return rt;
+       if (tt === Lt.g) return ft;
+       throw new Error(`"${tt}" is not what bloxdSky calls`)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L4469` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/166.js#L77) · [Before (L4469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/166.js#L4469)

```diff
-         JP.variantFlags[PP] = (RP.sceneDepth ? SP : 0) | (RP.movesVertices ? GP : 0) | (RP.sunShadow ? lP : 0) | (RP.airShadow ? wP : 0) | (RP.discards ? IP : 0) | AP("localPosition", gP) | AP("enchantSpeed", jP) | AP("enchantTier", vP) | YP(RP.sky) | (RP.noise ? pP : 0) | (RP.st … [truncated]
+         pt.variantFlags[tt] = (ht.sceneDepth ? bt : 0) | (ht.movesVertices ? Ut : 0) | (ht.sunShadow ? Gt : 0) | (ht.airShadow ? et : 0) | (ht.discards ? kt : 0) | Lt("localPosition", mt) | Lt("enchantSpeed", Tt) | Lt("enchantTier", Ot) | Ct(ht.sky) | (ht.noise ? Kt : 0) | (ht.st … [truncated]
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L4501` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/166.js#L109) · [Before (L4501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/166.js#L4501)

```diff
-           sky: 0 !== (PP & yP) ? AP.l : 0 !== (PP & zP) ? AP.i : null,
+           sky: 0 !== (tt & rt) ? Lt.j : 0 !== (tt & ft) ? Lt.g : null,
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L4518` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/166.js#L126) · [Before (L4518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/166.js#L4518)

```diff
-   39813: (PP, JP, RP) => {
+   40143: (tt, pt, ht) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L4520-L4522` → after: `L128-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L128-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/166.js#L128-L130) · [Before (L4520-L4522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/166.js#L4520-L4522)

```diff
-       C: () => HP,
-       F: () => pP,
-       I: () => xP,
+       A: () => Ut,
+       D: () => Gt,
+       G: () => bt,
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L4525-L4528` → after: `L136-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L136-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/166.js#L136-L137) · [Before (L4525-L4528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/166.js#L4525-L4528)

```diff
-       e: () => AP,
-       f: () => zP,
-       g: () => vP,
-       k: () => ZP,
+       d: () => Lt,
+       h: () => ft,
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L4530-L4531` → after: `L139-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L139-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/166.js#L139-L141) · [Before (L4530-L4531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/166.js#L4530-L4531)

```diff
-       n: () => gP,
-       q: () => sP,
+       p: () => It,
+       s: () => kt,
+       t: () => mt,
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L4533-L4535` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/166.js#L143) · [Before (L4533-L4535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/166.js#L4533-L4535)

```diff
-       w: () => GP,
-       x: () => lP,
-       z: () => SP
+       x: () => et
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L4543` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/166.js#L151) · [Before (L4543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/166.js#L4543)

```diff
-         uj: 4,
+         bO: 4,
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L4598` → after: `L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/166.js#L206) · [Before (L4598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/166.js#L4598)

```diff
-           return `    ${JP}: ${RP},\n`
+           return `    ${pt}: ${ht},\n`
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L4600` → after: `L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/166.js#L208) · [Before (L4600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/166.js#L4600)

```diff
-         JP = `@group(${AP})`,
+         pt = `@group(${Lt})`,
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L4602` → after: `L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/166.js#L210) · [Before (L4602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/166.js#L4602)

```diff
-       return `struct ${jP} {\n${PP}}\n${JP} @binding(${fP}) var<uniform> ${vP}: ${jP};\n${JP} @binding(${RP.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${JP} @binding(${RP.sampler}) var bloxdNoiseSampler: sampler;\n`
+       return `struct ${Tt} {\n${tt}}\n${pt} @binding(${Rt}) var<uniform> ${Ot}: ${Tt};\n${pt} @binding(${ht.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${pt} @binding(${ht.sampler}) var bloxdNoiseSampler: sampler;\n`
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L4637` → after: `L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/166.js#L245) · [Before (L4637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/166.js#L4637)

```diff
-   8741: (PP, JP, RP) => {
+   9011: (tt, pt, ht) => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L4641` → after: `L248-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L248-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/166.js#L248-L250) · [Before (L4641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/166.js#L4641)

```diff
-       i: () => SP,
+       f: () => At,
+       g: () => bt,
+       j: () => Rt,
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L4644-L4646` → after: `L253-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/166.js#L253-L254) · [Before (L4644-L4646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/166.js#L4644-L4646)

```diff
-       s: () => IP,
-       t: () => GP,
-       x: () => lP
+       r: () => Ut,
+       t: () => Gt
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L4664` → after: `L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/166.js#L272) · [Before (L4664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/166.js#L4664)

```diff
-       return `${PP.strict?"strict":"allow"}.${PP.program}`
+       return `${tt.strict?"strict":"allow"}.${tt.program}`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/167.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/167.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73)

#### 1. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L4-L9` → after: `L4-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L4-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/167.js#L4-L22) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/167.js#L4-L9)

```diff
-   8736: (PP, JP, RP) => {
-     RP.d(JP, {
-       b: () => iP,
-       f: () => WP,
-       h: () => hP,
-       j: () => TP
+   9026: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       forgetOwnShaderPack: () => It,
+       forgetShaderPackActiveHint: () => Wt,
+       isOtherApiVersion: () => lt,
+       isShaderPackActive: () => Ct,
+       loadOwnShaderPack: () => ot,
+       pageShaderPackValidationVersion: () => Xt,
+       reconcileStoredShaderPackHint: () => dt,
+       removeShaderPack: () => Mt,
+       replaceShaderPack: () => Yt,
+       restoreOwnShaderPack: () => qt,
+       saveShaderPack: () => Kt,
+       saveShaderPackIfNone: () => Qt,
+       shaderPackNeedsCheck: () => st,
+       storedPackOutcome: () => jt,
+ ... (3 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L11-L28` → after: `L24-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L24-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/167.js#L24-L32) · [Before (L11-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/167.js#L11-L28)

```diff
-     var AP = RP(8741);
-     const fP = 8,
-       sP = 3,
-       SP = 1,
-       GP = 2,
-       lP = 4,
-       wP = 8,
-       IP = 16,
-       gP = 32,
-       jP = 64,
-       vP = 128,
-       yP = 256,
-       zP = 512,
-       pP = 1024,
-       xP = 2048,
-       LP = 16384,
- ... (2 more removed lines; see GitHub link above)
+     var Lt = ht(5210),
+       Rt = ht(5203),
+       At = ht(39),
+       bt = ht(1104),
+       Ut = ht(5224),
+       Gt = ht(5215),
+       et = ht(5227);
+     const kt = "shaderPackOwn";
+     let mt = null;
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L30-L45` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/167.js#L34) · [Before (L30-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/167.js#L30-L45)

```diff
-     function nP(PP) {
-       if (!PP) return 0;
-       const JP = ZP.indexOf(PP);
-       if (JP <= 0) throw new Error(`"${PP}" is not a shader pack hook function`);
-       return JP
-     }
- 
-     function DP(PP) {
-       if (0 === PP) return null;
-       const JP = ZP[PP];
-       if (void 0 === JP) throw new Error(`${PP} is not a shader pack hook function id`);
-       return JP
-     }
- 
-     function TP(PP) {
-       const JP = AP.c.length;
+     function Tt(tt, pt, ht) {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L47-L48` → after: `L36-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L36-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/167.js#L36-L41) · [Before (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/167.js#L47-L48)

```diff
-         strict: PP >= JP,
-         program: AP.c[PP % JP]
+         manifest: tt.manifest,
+         files: (0, Lt.C)(tt.files),
+         validation: pt,
+         ...ht && {
+           listing: ht
+         }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L53` → after: `L46-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L46-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/167.js#L46-L69) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/167.js#L53)

```diff
-       return Number(PP.strict) * AP.c.length + AP.c.indexOf(PP.program)
+       return Object.keys(tt.files).map((pt => ({
+         path: pt,
+         source: tt.files[pt]
+       })))
+     }
+     let rt = Promise.resolve();
+ 
+     function ft(tt) {
+       const pt = rt.then(tt);
+       return rt = pt.catch((() => {})), pt
+     }
+ 
+     function Kt(tt, pt) {
+       return ft((async () => {
+         const ht = await Bt(tt, pt);
+         return ht && void 0 === tt.preset && await At.f.removeItem(kt), ht
+ ... (8 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L57` → after: `L73-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L73-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/167.js#L73-L140) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/167.js#L57)

```diff
-       return "" === PP ? [] : PP.split(" ")
+       return ft((async () => {
+         var pt;
+         const ht = null !== (pt = await At.f.getItem(kt)) && void 0 !== pt ? pt : null;
+         return null !== ht && await Bt(ht, tt) ? (await At.f.removeItem(kt), ht) : null
+       }))
+     }
+     async function ot() {
+       var tt;
+       return null !== (tt = await At.f.getItem(kt)) && void 0 !== tt ? tt : null
+     }
+ 
+     function It() {
+       return ft((async () => {
+         await At.f.removeItem(kt)
+       }))
+     }
+ ... (52 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L61-L64` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/167.js#L144) · [Before (L61-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/167.js#L61-L64)

```diff
-       if (null === PP) return 0;
-       if (PP === AP.l) return yP;
-       if (PP === AP.i) return zP;
-       throw new Error(`"${PP}" is not what bloxdSky calls`)
+       return !(0, Rt.h)(tt.manifest.apiVersion)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L68-L84` → after: `L148-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L148-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/167.js#L148-L153) · [Before (L68-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/167.js#L68-L84)

```diff
-       const JP = {
-         variantFlags: new Uint16Array(fP),
-         hooks: new Uint8Array(fP * sP),
-         moduleCodes: Array(fP).fill(""),
-         reads: Array(2 * fP).fill("")
-       };
-       for (const RP of PP) {
-         const PP = hP(RP.key),
-           AP = (PP, JP) => null === RP.hooks.surface || RP.reads.fragment.includes(PP) ? 0 : JP;
-         JP.variantFlags[PP] = (RP.sceneDepth ? SP : 0) | (RP.movesVertices ? GP : 0) | (RP.sunShadow ? lP : 0) | (RP.airShadow ? wP : 0) | (RP.discards ? IP : 0) | AP("localPosition", gP) | AP("enchantSpeed", jP) | AP("enchantTier", vP) | YP(RP.sky) | (RP.noise ? pP : 0) | (RP.st … [truncated]
-       }
-       if (PP.some((PP => void 0 !== PP.retryModuleCode))) {
-         const RP = Array(fP).fill("");
-         for (const JP of PP) RP[hP(JP.key)] = JP.retryModuleCode ?? "";
-         JP.moduleCodes.push(...RP)
-       }
- ... (1 more removed lines; see GitHub link above)
+       return mt ??= tt.TE((0, et.shaderPackTextures)()), mt
+     }
+ 
+     function st(tt, pt) {
+       var ht;
+       return (null === (ht = tt.validation) || void 0 === ht ? void 0 : ht.headerVersion) !== Xt(pt)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L88-L122` → after: `L157-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L157-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/167.js#L157-L158) · [Before (L88-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/167.js#L88-L122)

```diff
-       const {
-         hooks: JP,
-         moduleCodes: RP,
-         reads: gP
-       } = PP;
-       return Array.from(PP.variantFlags, ((PP, jP) => {
-         const vP = jP * sP,
-           ZP = RP[fP + jP];
-         return {
-           key: TP(jP),
-           hooks: {
-             vertex: DP(JP[vP]),
-             surface: DP(JP[vP + 1]),
-             light: DP(JP[vP + 2])
-           },
-           moduleCode: RP[jP],
- ... (19 more removed lines; see GitHub link above)
+       return ft((async () => {
+         ut(await (0, Gt.d)(!0), tt)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L214-L219` → after: `L163-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L163-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/167.js#L163-L165) · [Before (L214-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/167.js#L214-L219)

```diff
-       const PP = new Uint8Array(gP * gP * 4);
-       for (let JP = 0; JP < PP.length; JP++) {
-         let RP = JP ^ JP >>> 16;
-         RP = Math.imul(RP, 2146121005), RP ^= RP >>> 15, RP = Math.imul(RP, 2221713035), PP[JP] = (RP ^ RP >>> 16) >>> 24
-       }
-       return PP
+       return ft((async () => {
+         At.g.removeItem(bt.e)
+       }))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L223-L226` → after: `L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/167.js#L169) · [Before (L223-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/167.js#L223-L226)

```diff
-       const RP = new DataView(PP, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, zP),
-         [AP, fP, sP, SP, GP, lP] = yP;
-       RP.setFloat32(AP.offset, JP.seconds, !0), RP.setUint32(fP.offset, JP.lit ? 1 : 0, !0);
-       for (let wP = 0; wP < 3; wP++) RP.setInt32(sP.offset + 4 * wP, JP.renderOffset[wP], !0), RP.setFloat32(SP.offset + 4 * wP, JP.sunDirection[wP], !0), RP.setFloat32(GP.offset + 4 * wP, JP.eyePosition[wP], !0), RP.setFloat32(lP.offset + 4 * wP, JP.shadowDirection[wP], !0)
+       null !== tt && Ct(tt, pt) && !(0, Ut.shaderPackPresetTestStopsForcing)(tt) ? At.g.setItem(bt.e, !0) : At.g.removeItem(bt.e)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/168.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/168.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L4-L22` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/168.js#L4-L6) · [Before (L4-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/168.js#L4-L22)

```diff
-   8754: (PP, JP, RP) => {
-     RP.r(JP), RP.d(JP, {
-       forgetOwnShaderPack: () => ZP,
-       forgetShaderPackActiveHint: () => XP,
-       isOtherApiVersion: () => WP,
-       isShaderPackActive: () => YP,
-       loadOwnShaderPack: () => HP,
-       pageShaderPackValidationVersion: () => mP,
-       reconcileStoredShaderPackHint: () => rP,
-       removeShaderPack: () => aP,
-       replaceShaderPack: () => DP,
-       restoreOwnShaderPack: () => LP,
-       saveShaderPack: () => pP,
-       saveShaderPackIfNone: () => nP,
-       shaderPackNeedsCheck: () => OP,
-       storedPackOutcome: () => iP,
- ... (3 more removed lines; see GitHub link above)
+   9037: (tt, pt, ht) => {
+     ht.d(pt, {
+       encodeBinaryMessageWithMetricsCookies: () => Rt
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L24-L43` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/168.js#L8) · [Before (L24-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/168.js#L24-L43)

```diff
-     var AP = RP(5006),
-       fP = RP(5002),
-       sP = RP(36),
-       SP = RP(1170),
-       GP = RP(5030),
-       lP = RP(5023),
-       wP = RP(5037);
-     const IP = "shaderPackOwn";
-     let gP = null;
- 
-     function jP(PP, JP, RP) {
-       return {
-         manifest: PP.manifest,
-         files: (0, AP.y)(PP.files),
-         validation: JP,
-         ...RP && {
- ... (4 more removed lines; see GitHub link above)
+     var Lt = ht(3132);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L46-L169` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/168.js#L11) · [Before (L46-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/168.js#L46-L169)

```diff
-       return Object.keys(PP.files).map((JP => ({
-         path: JP,
-         source: PP.files[JP]
-       })))
-     }
-     let yP = Promise.resolve();
- 
-     function zP(PP) {
-       const JP = yP.then(PP);
-       return yP = JP.catch((() => {})), JP
-     }
- 
-     function pP(PP, JP) {
-       return zP((async () => {
-         const RP = await TP(PP, JP);
-         return RP && void 0 === PP.preset && await sP.g.removeItem(IP), RP
- ... (108 more removed lines; see GitHub link above)
+       return Lt.l.toBuffer(tt)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/169.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/169.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L4-L6` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/169.js#L4-L8) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/169.js#L4-L6)

```diff
-   8772: (PP, JP, RP) => {
-     RP.d(JP, {
-       encodeBinaryMessageWithMetricsCookies: () => fP
+   9055: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       BloxdDiscordSDK: () => Kt,
+       DiscordLoginCancelledError: () => ft,
+       discordPopupTimeoutMs: () => rt
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L8` → after: `L10-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L10-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/169.js#L10-L141) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/169.js#L8)

```diff
-     var AP = RP(3127);
+     var Lt = ht(707),
+       Rt = ht(421),
+       At = ht(1348),
+       bt = ht(1366),
+       Ut = ht.n(bt),
+       Gt = ht(1429),
+       et = ht(39),
+       kt = ht(723),
+       mt = ht(2276),
+       Tt = ht(1631),
+       Ot = ht(1432);
+     const rt = 6e5;
+     class ft extends Error {
+       constructor() {
+         super(...arguments), this.name = At.discordLoginCancelledErrorName
+       }
+ ... (116 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L11` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/169.js#L144) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/169.js#L11)

```diff
-       return AP.h.toBuffer(PP)
+       return tt instanceof Lt.b && 435 === tt.httpCode && !(0, mt.d)(tt)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/170.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/170.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L4` → after: `L4-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L4-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/170.js#L4-L23) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/170.js#L4)

```diff
-   8790: (PP, JP, RP) => {
+   9068: (tt, pt, ht) => {
+     ht.d(pt, {
+       d: () => bt,
+       e: () => Ut
+     });
+     var Lt = ht(97);
+     const Rt = "AW-16469618203",
+       At = !(0, Lt.isMobileApp)();
+ 
+     function bt() {
+       At && window.gtag("config", Rt)
+     }
+ 
+     function Ut() {
+       At && (window.gtag ? window.gtag("event", "conversion", {
+         send_to: `${Rt}/ipUBCJKWoJUZEJvcqa09`
+ ... (4 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L6-L8` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/170.js#L25) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/170.js#L6-L8)

```diff
-       BloxdDiscordSDK: () => pP,
-       DiscordLoginCancelledError: () => zP,
-       discordPopupTimeoutMs: () => yP
+       BloxdFirebaseSdk: () => Ot
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L10-L26` → after: `L27-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L27-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/170.js#L27-L43) · [Before (L10-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/170.js#L10-L26)

```diff
-     var AP = RP(756),
-       fP = RP(436),
-       sP = RP(1364),
-       SP = RP(1377),
-       GP = RP.n(SP),
-       lP = RP(1453),
-       wP = RP(36),
-       IP = RP(766),
-       gP = RP(2292),
-       jP = RP(1658),
-       vP = RP(1462);
-     const yP = 6e5;
-     class zP extends Error {
-       constructor() {
-         super(...arguments), this.name = sP.discordLoginCancelledErrorName
-       }
- ... (1 more removed lines; see GitHub link above)
+     var Lt = ht(1410),
+       Rt = ht(5349),
+       At = ht(9068),
+       bt = ht(111),
+       Ut = ht(97),
+       Gt = ht(2102),
+       et = ht(2538);
+     const kt = {
+       apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
+       authDomain: "bloxd-ee1aa.firebaseapp.com",
+       projectId: "bloxd-ee1aa",
+       storageBucket: "bloxd-ee1aa.appspot.com",
+       messagingSenderId: "758847442742",
+       appId: "1:758847442742:web:7bb74eb261641e30f02d97"
+     };
+     var mt = ht(2215),
+ ... (1 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L28-L112` → after: `L45-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/170.js#L45-L46) · [Before (L28-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/170.js#L28-L112)

```diff
-       constructor() {
-         this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirect … [truncated]
-         const PP = new URL(this.discordRedirectUrl).origin;
-         window.addEventListener("message", (JP => {
-           var RP;
-           if (JP.origin !== PP || "oauth_authentication_discord" !== (null === (RP = JP.data) || void 0 === RP ? void 0 : RP.type)) return;
-           if ("string" !== typeof JP.data.code || !JP.data.code) return void this.failPopup(new zP("Discord authentication was cancelled on Discord"));
-           const AP = this.popupWindowPromiseResolve;
-           this.resetPopupState(), null === AP || void 0 === AP || AP(JP.data.code)
-         }))
-       }
-       resetPopupState() {
-         null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseRe … [truncated]
-       }
-       failPopup(PP) {
-         var JP;
- ... (69 more removed lines; see GitHub link above)
+       constructor() {}
+       static async setup() {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L114-L128` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/170.js#L48) · [Before (L114-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/170.js#L114-L128)

```diff
-           const AP = await GP()((async () => {
-             try {
-               return await (0, sP.postJsonWithMetricsCookiesAndJsonResponse)(`${lP.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
-                 refreshToken: JP
-               }, {
-                 retries: 0
-               }, PP.getMetricsCookies())
-             } catch (RP) {
-               if (xP(RP)) throw new(GP().AbortError)(RP);
-               (0, gP.i)(RP)
-             }
-           }), {
-             retries: 3
-           });
-           RP = AP.accessToken, wP.d.setItem(this.bloxdDiscordRefreshTokenKey, AP.refreshToken)
+           return await Ot.setupInternal()
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L130-L135` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/170.js#L50) · [Before (L130-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/170.js#L130-L135)

```diff
-           if (xP(AP)) return wP.d.removeItem(this.bloxdDiscordRefreshTokenKey), null;
-           if ((0, gP.e)(AP)) throw AP;
-           return console.error("Failed to refresh Discord access token:", AP), null
-         }
-         return {
-           accessToken: RP
+           return console.error("Failed to setup Firebase SDK:", tt), null
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L138-L139` → after: `L53-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L53-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/170.js#L53-L180) · [Before (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/170.js#L138-L139)

```diff
-       signOut() {
-         this.failPopup(new zP("Signed out of Discord during login")), wP.d.removeItem(this.bloxdDiscordRefreshTokenKey)
+       static async setupInternal() {
+         const tt = await Promise.all([ht.e(343), ht.e(342)]).then((() => ht(45352))),
+           pt = await Promise.all([ht.e(343), ht.e(344)]).then((() => ht(45383))),
+           rt = await Promise.all([ht.e(343), ht.e(345)]).then((() => ht(45386))),
+           ft = tt.initializeApp({
+             ...kt,
+             measurementId: Rt.bloxdGa4MeasurementId
+           });
+         (0, Rt.setUpGtag)(), window.gtag("config", Rt.bloxdGa4MeasurementId), (0, Rt.markBloxdGa4Configured)(), (0, At.d)();
+         const Kt = pt.getAnalytics(ft),
+           it = {
+             portal: bt.currentUrl.getSearchParam("portal") || "root",
+             loggedIn: !1
+           };
+         pt.setUserProperties(Kt, it);
+         const qt = rt.initializeAuth(ft, {
+ ... (112 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/171.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/171.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/171.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/171.js#L4-L7)

```diff
-   8801: (PP, JP, RP) => {
-     RP.d(JP, {
-       d: () => SP,
-       f: () => GP
+   9074: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       BloxdDiscordActivitySdk: () => Bt
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L9-L14` → after: `L8-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L8-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/171.js#L8-L90) · [Before (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/171.js#L9-L14)

```diff
-     var AP = RP(115);
-     const fP = "AW-16469618203",
-       sP = !(0, AP.isMobileApp)();
- 
-     function SP() {
-       sP && window.gtag("config", fP)
+     var Lt = ht(9082),
+       Rt = ht(421),
+       At = ht(723),
+       bt = ht(2169),
+       Ut = ht(1613),
+       Gt = ht(22),
+       et = ht(1432),
+       kt = ht(123),
+       mt = ht(1418),
+       Tt = ht(1460),
+       Ot = ht(2767);
+     const rt = {
+         Minigames: "Playing",
+         Puzzle: "Solving",
+         Escape: "Escaping",
+         Parkour: "Parkouring",
+ ... (67 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L16-L20` → after: `L92-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L92-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/171.js#L92-L115) · [Before (L16-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/171.js#L16-L20)

```diff
- 
-     function GP() {
-       sP && (window.gtag ? window.gtag("event", "conversion", {
-         send_to: `${fP}/ipUBCJKWoJUZEJvcqa09`
-       }) : console.error("window.gtag not defined"))
+     var it = ht(243);
+     class qt {
+       constructor(tt, pt, ht) {
+         this.fetchCount = tt, this.subscribeToCount = pt, this.onChange = ht, this.count = null
+       }
+       async start() {
+         this.subscribeToCount((tt => {
+           this.set(tt)
+         })).catch((tt => {
+           console.error("Failed to follow the Discord Activity's participants:", tt)
+         }));
+         try {
+           const tt = await this.fetchCount();
+           null === this.count && (this.count = tt)
+         } catch (tt) {
+           console.error("Failed to get the Discord Activity's participants:", tt)
+ ... (8 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L22-L43` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/171.js#L117) · [Before (L22-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/171.js#L22-L43)

```diff
-   },
-   8796: (PP, JP, RP) => {
-     RP.r(JP), RP.d(JP, {
-       BloxdFirebaseSdk: () => vP
-     });
-     var AP = RP(1426),
-       fP = RP(5129),
-       sP = RP(8801),
-       SP = RP(127),
-       GP = RP(115),
-       lP = RP(2084),
-       wP = RP(2589);
-     const IP = {
-       apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
-       authDomain: "bloxd-ee1aa.firebaseapp.com",
-       projectId: "bloxd-ee1aa",
- ... (6 more removed lines; see GitHub link above)
+     var ot = ht(2280);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L45` → after: `L119-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L119-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/171.js#L119-L180) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/171.js#L45)

```diff
-       constructor() {}
+       constructor(tt) {
+         this.discordSdk = tt
+       }
+       async getSkus() {
+         const {
+           skus: tt
+         } = await (0, ot.f)("getSkus", this.discordSdk.commands.getSkus()), pt = Tt.f.get().getCurrentLanguageCode();
+         return tt.map((tt => {
+           let {
+             id: ht,
+             price: Rt
+           } = tt;
+           return {
+             id: ht,
+             displayPrice: Lt.i.formatPrice(Rt, pt)
+           }
+ ... (46 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L48` → after: `L197-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L197-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/171.js#L197-L200) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/171.js#L48)

```diff
-           return await vP.setupInternal()
+           const {
+             enabled: tt
+           } = await (0, ot.f)("encourageHardwareAcceleration", this.discordSdk.commands.encourageHardwareAcceleration());
+           tt || console.warn("Hardware acceleration not enabled in the Discord client")
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L50-L147` → after: `L202-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L202-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/171.js#L202-L242) · [Before (L50-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/171.js#L50-L147)

```diff
-           return console.error("Failed to setup Firebase SDK:", PP), null
-         }
-       }
-       static async setupInternal() {
-         const PP = await Promise.all([RP.e(339), RP.e(338)]).then((() => RP(45046))),
-           JP = await Promise.all([RP.e(339), RP.e(340)]).then((() => RP(45075))),
-           yP = await Promise.all([RP.e(339), RP.e(341)]).then((() => RP(45080))),
-           zP = PP.initializeApp({
-             ...IP,
-             measurementId: fP.bloxdGa4MeasurementId
-           });
-         (0, fP.setUpGtag)(), window.gtag("config", fP.bloxdGa4MeasurementId), (0, fP.markBloxdGa4Configured)(), (0, sP.d)();
-         const pP = JP.getAnalytics(zP),
-           xP = {
-             portal: SP.currentUrl.getSearchParam("portal") || "root",
-             loggedIn: !1
- ... (82 more removed lines; see GitHub link above)
+           console.error("Failed to encourage hardware acceleration in the Discord client", tt)
+         }
+       }
+       async updateActivityDescription(tt) {
+         const pt = ++this.activityUpdateId,
+           {
+             primary: ht,
+             secondary: Lt
+           } = "homePage" === tt ? {
+             primary: "Chilling in the Main Menu",
+             secondary: void 0
+           } : await Kt();
+         var Rt, At;
+         pt === this.activityUpdateId && (this.presence = {
+           details: ht,
+           state: Lt,
+ ... (25 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L150-L164` → after: `L245-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L245-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/171.js#L245-L386) · [Before (L150-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/171.js#L150-L164)

```diff
-           async getCurrentUser(PP) {
-             const JP = LP.currentUser;
-             if (JP) {
-               const {
-                 signInProvider: RP
-               } = await JP.getIdTokenResult(!1);
-               if (RP === AP.l[PP]) return JP
-             }
-             const RP = (0, wP.d)(PP);
-             if (null === RP) return null;
-             try {
-               return await hP(RP, "getCurrentUser")
-             } catch (fP) {
-               return console.error(`Failed to get the current ${PP} user from the app:`, fP), null
-             }
+         })).catch((pt => {
+           console.error(`Failed to update Discord activity rich presence with description="${tt}":`, pt)
+         }))
+       }
+       async invite(tt, pt) {
+         try {
+           return await (0, ot.f)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
+         } catch (Lt) {
+           console.log("Discord's invite dialog didn't open, so sharing a link instead:", Lt)
+         }
+         const {
+           success: ht
+         } = await (0, ot.f)("shareLink", this.discordSdk.commands.shareLink({
+           message: pt,
+           custom_id: null !== tt && void 0 !== tt ? tt : void 0
+         }));
+ ... (126 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L166-L180` → after: `L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/171.js#L388) · [Before (L166-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/171.js#L166-L180)

```diff
-           async signOut(PP) {
-             const JP = (0, wP.d)(PP);
-             null !== JP && lP.appBridge.request(`${JP}.signOut`, {}).catch((JP => {
-               console.error(`Failed to sign out of ${PP} in the app:`, JP)
-             }));
-             const RP = LP.currentUser;
-             if (RP) {
-               const {
-                 signInProvider: JP
-               } = await RP.getIdTokenResult(!1);
-               JP === AP.l[PP] && await yP.signOut(LP)
-             }
-           }
-         }
-         return (0, GP.isMobileApp)() ? (await lP.appBridge.ready, new aP) : new TP
+         })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/172.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/172.js` (40 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049)

#### 1. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L4` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/172.js#L4-L11) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/172.js#L4)

```diff
-   8805: (PP, JP, RP) => {
+   9082: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => gA,
+       g: () => tL,
+       i: () => ib,
+       j: () => Eh
+     });
+     var Lt = {};
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L6-L69` → after: `L13-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L13-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/172.js#L13-L141) · [Before (L6-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/172.js#L6-L69)

```diff
-       BloxdDiscordActivitySdk: () => TP
-     });
-     var AP = RP(8812),
-       fP = RP(436),
-       sP = RP(766),
-       SP = RP(2160),
-       GP = RP(1637),
-       lP = RP(16),
-       wP = RP(1462),
-       IP = RP(143),
-       gP = RP(1442),
-       jP = RP(1486),
-       vP = RP(3812);
-     const yP = {
-         Minigames: "Playing",
-         Puzzle: "Solving",
- ... (48 more removed lines; see GitHub link above)
+       e: () => vL,
+       m: () => NL,
+       i: () => yL,
+       n: () => lL,
+       p: () => jL,
+       s: () => mR,
+       z: () => WL,
+       w: () => uL,
+       D: () => rR,
+       E: () => AR,
+       I: () => OR,
+       L: () => XL,
+       N: () => sL,
+       O: () => UR,
+       R: () => kR,
+       V: () => TR,
+ ... (113 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L71-L73` → after: `L143-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L143-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/172.js#L143-L242) · [Before (L71-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/172.js#L71-L73)

```diff
-           if (null !== AP) return {
-             verb: null !== (fP = zP[PP]) && void 0 !== fP ? fP : yP[AP.type],
-             title: await (0, gP.y)(jP.d.ENGLISH, AP.title)
+           return tt ? (pt = ht ? ht + tt : tt, this._events[pt] && bt(this, pt)) : (this._events = new Lt, this._eventsCount = 0), this
+         }, Ut.prototype.off = Ut.prototype.removeListener, Ut.prototype.addListener = Ut.prototype.on, Ut.prefixed = ht, Ut.EventEmitter = Ut, tt.exports = Ut
+       }(Ut)), Ut.exports),
+       mt = At(kt);
+     ! function(tt) {
+       tt.assertEqual = tt => tt, tt.assertIs = function(tt) {}, tt.assertNever = function(tt) {
+         throw new Error
+       }, tt.arrayToEnum = tt => {
+         const pt = {};
+         for (const ht of tt) pt[ht] = ht;
+         return pt
+       }, tt.getValidEnumValues = pt => {
+         const ht = tt.objectKeys(pt).filter((tt => "number" !== typeof pt[pt[tt]])),
+           Lt = {};
+         for (const tt of ht) Lt[tt] = pt[tt];
+         return tt.objectValues(Lt)
+ ... (84 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L75-L89` → after: `L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/172.js#L244) · [Before (L75-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/172.js#L75-L89)

```diff
-           const SP = await (0, vP.d)(PP);
-           return {
-             verb: null !== (JP = SP && yP[SP.gameCategory]) && void 0 !== JP ? JP : RP,
-             title: (null === SP || void 0 === SP ? void 0 : SP.name) || "a Custom World"
-           }
-         }(PP.requestedGameNameWithVariation);
-       if ((0, GP.h)(PP)) return {
-         primary: `${JP} in a Discord World`
-       };
-       const AP = `${JP} in ${RP}`;
-       return (0, sP.J)(PP.lobbyName) ? {
-         primary: AP
-       } : {
-         primary: AP,
-         secondary: `Lobby ${PP.lobbyName}`
+         return Lt(this), ht
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L91-L107` → after: `L246-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L246-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/172.js#L246-L265) · [Before (L91-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/172.js#L91-L107)

```diff
-     }
-     var xP = RP(255);
-     class LP {
-       constructor(PP, JP, RP) {
-         this.fetchCount = PP, this.subscribeToCount = JP, this.onChange = RP, this.count = null
-       }
-       async start() {
-         this.subscribeToCount((PP => {
-           this.set(PP)
-         })).catch((PP => {
-           console.error("Failed to follow the Discord Activity's participants:", PP)
-         }));
-         try {
-           const PP = await this.fetchCount();
-           null === this.count && (this.count = PP)
-         } catch (PP) {
- ... (1 more removed lines; see GitHub link above)
+       static assert(tt) {
+         if (!(tt instanceof ft)) throw new Error(`Not a ZodError: ${tt}`)
+       }
+       toString() {
+         return this.message
+       }
+       get message() {
+         return JSON.stringify(this.issues, Gt.jsonStringifyReplacer, 2)
+       }
+       get Cm() {
+         return 0 === this.issues.length
+       }
+       flatten() {
+         let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : tt => tt.message;
+         const pt = {},
+           ht = [];
+ ... (4 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L110-L111` → after: `L268-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L268-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/172.js#L268-L328) · [Before (L110-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/172.js#L110-L111)

```diff
-       getCount() {
-         return this.count
+       get formErrors() {
+         return this.flatten()
+       }
+     }
+     ft.create = tt => new ft(tt);
+     const Kt = (tt, pt) => {
+       let ht;
+       switch (tt.code) {
+         case rt.invalid_type:
+           ht = tt.received === Tt.undefined ? "Required" : `Expected ${tt.expected}, received ${tt.received}`;
+           break;
+         case rt.invalid_literal:
+           ht = `Invalid literal value, expected ${JSON.stringify(tt.expected,Gt.jsonStringifyReplacer)}`;
+           break;
+         case rt.unrecognized_keys:
+           ht = `Unrecognized key(s) in object: ${Gt.joinValues(tt.keys,", ")}`;
+ ... (45 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L113-L114` → after: `L330-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L330-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/172.js#L330-L360) · [Before (L113-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/172.js#L113-L114)

```diff
-       set(PP) {
-         PP !== this.count && (this.count = PP, this.onChange())
+     };
+     let it = Kt;
+ 
+     function qt() {
+       return it
+     }
+     const ot = tt => {
+       const {
+         data: pt,
+         path: ht,
+         errorMaps: Lt,
+         issueData: Rt
+       } = tt, At = [...ht, ...Rt.path || []], bt = {
+         ...Rt,
+         path: At
+       };
+ ... (15 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L119-L120` → after: `L375-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L375-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/172.js#L375-L376) · [Before (L119-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/172.js#L119-L120)

```diff
-       constructor(PP) {
-         this.discordSdk = PP
+       constructor() {
+         this.value = "valid"
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L122-L135` → after: `L378-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L378-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/172.js#L378-L379) · [Before (L122-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/172.js#L122-L135)

```diff
-       async getSkus() {
-         const {
-           skus: PP
-         } = await (0, HP.h)("getSkus", this.discordSdk.commands.getSkus()), JP = jP.g.get().getCurrentLanguageCode();
-         return PP.map((PP => {
-           let {
-             id: RP,
-             price: fP
-           } = PP;
-           return {
-             id: RP,
-             displayPrice: AP.k.formatPrice(fP, JP)
-           }
-         }))
+       pf() {
+         "valid" === this.value && (this.value = "pf")
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L137-L138` → after: `L381-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L381-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/172.js#L381-L382) · [Before (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/172.js#L137-L138)

```diff
-       async getEntitlements() {
-         return (await (0, HP.h)("getEntitlements", this.discordSdk.commands.getEntitlements())).entitlements
+       abort() {
+         "aborted" !== this.value && (this.value = "aborted")
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L140-L143` → after: `L384-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L384-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/172.js#L384-L393) · [Before (L140-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/172.js#L140-L143)

```diff
-       startPurchase(PP) {
-         return (0, HP.h)("startPurchase", this.discordSdk.commands.startPurchase({
-           sku_id: PP
-         }))
+       static mergeArray(tt, pt) {
+         const ht = [];
+         for (const Lt of pt) {
+           if ("aborted" === Lt.status) return Yt;
+           "pf" === Lt.status && tt.pf(), ht.push(Lt.value)
+         }
+         return {
+           status: tt.value,
+           value: ht
+         }
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L145-L148` → after: `L395-L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L395-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/172.js#L395-L412) · [Before (L145-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/172.js#L145-L148)

```diff
-       async onEntitlementCreated(PP) {
-         const JP = JP => {
-           let {
-             entitlement: RP
+       static async mergeObjectAsync(tt, pt) {
+         const ht = [];
+         for (const Lt of pt) {
+           const tt = await Lt.key,
+             pt = await Lt.value;
+           ht.push({
+             key: tt,
+             value: pt
+           })
+         }
+         return Qt.mergeObjectSync(tt, ht)
+       }
+       static mergeObjectSync(tt, pt) {
+         const ht = {};
+         for (const Lt of pt) {
+           const {
+ ... (2 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L150-L155` → after: `L414-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L414-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/172.js#L414-L420) · [Before (L150-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/172.js#L150-L155)

```diff
-           PP(RP)
-         };
-         return await (0, HP.h)("subscribe", this.discordSdk.subscribe("ENTITLEMENT_CREATE", JP)), () => {
-           (0, HP.h)("unsubscribe", this.discordSdk.unsubscribe("ENTITLEMENT_CREATE", JP)).catch((PP => {
-             console.error("Billing: unsubscribing from Discord's ENTITLEMENT_CREATE failed:", PP)
-           }))
+           if ("aborted" === pt.status) return Yt;
+           if ("aborted" === Rt.status) return Yt;
+           "pf" === pt.status && tt.pf(), "pf" === Rt.status && tt.pf(), "__proto__" === pt.value || "undefined" === typeof Rt.value && !Lt.alwaysSet || (ht[pt.value] = Rt.value)
+         }
+         return {
+           status: tt.value,
+           value: ht
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L159-L164` → after: `L424-L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L424-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/172.js#L424-L455) · [Before (L159-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/172.js#L159-L164)

```diff
-     var nP = function(PP) {
-         return PP.APPLICATION_COMMANDS = "applications.commands", PP.IDENTIFY = "identify", PP.GUILDS = "guilds", PP.READ_DM_CHANNELS = "dm_channels.read", PP.WRITE_ACTIVITIES = "rpc.activities.write", PP
-       }(nP || {}),
-       DP = function(PP) {
-         return PP[PP.PLAYING = 0] = "PLAYING", PP
-       }(DP || {});
+     const Yt = Object.freeze({
+         status: "aborted"
+       }),
+       Bt = tt => ({
+         status: "pf",
+         value: tt
+       }),
+       Dt = tt => ({
+         status: "valid",
+         value: tt
+       }),
+       Mt = tt => "aborted" === tt.status,
+       Ct = tt => "pf" === tt.status,
+       jt = tt => "valid" === tt.status,
+       lt = tt => "undefined" !== typeof Promise && tt instanceof Promise;
+ 
+ ... (16 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L166-L167` → after: `L457-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L457-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/172.js#L457-L495) · [Before (L166-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/172.js#L166-L167)

```diff
-       constructor(PP) {
-         this.discordSdk = PP, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0, this.authenticatedAccessToken = null, this.presence = null, this.participants = new LP((async () => {
+       constructor(tt, pt, ht, Lt) {
+         this._cachedPath = [], this.parent = tt, this.data = pt, this._path = ht, this._key = Lt
+       }
+       get path() {
+         return this._cachedPath.length || (this._key instanceof Array ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath
+       }
+     }
+     const gt = (tt, pt) => {
+       if (jt(pt)) return {
+         success: !0,
+         data: pt.value
+       };
+       if (!tt.common.issues.length) throw new Error("Validation failed but no issues detected.");
+       return {
+         success: !1,
+         get error() {
+ ... (23 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L169-L174` → after: `L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/172.js#L497) · [Before (L169-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/172.js#L169-L174)

```diff
-             participants: PP
-           } = await (0, HP.h)("getActivityInstanceConnectedParticipants", this.discordSdk.commands.getActivityInstanceConnectedParticipants());
-           return PP.length
-         }), (PP => (0, HP.h)("subscribe", this.discordSdk.subscribe("ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", (JP => {
-           let {
-             participants: RP
+             message: Ut
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L176-L202` → after: `L499-L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L499-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/172.js#L499-L529) · [Before (L176-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/172.js#L176-L202)

```diff
-           PP(RP.length)
-         })))), (() => {
-           null !== this.presence && null !== this.presence.partyCap && this.sendPresence()
-         })), this.store = void 0, this.store = new ZP(PP)
-       }
-       static async setup() {
-         console.log("Setting up Discord SDK with client id", wP.d.discordClientID);
-         const PP = new AP.d(wP.d.discordClientID, {
-           disableConsoleLogOverride: !0
-         });
-         let JP = !1;
-         setTimeout((() => {
-           JP || (console.warn("Discord SDK took too long to initialize"), (0, SP.reloadBloxd)())
-         }), 15e3), await PP.ready(), JP = !0;
-         const RP = new TP(PP);
-         return RP.isMobilePlatform() ? (RP.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
- ... (11 more removed lines; see GitHub link above)
+           return "invalid_enum_value" === pt.code ? {
+             message: null !== Ut && void 0 !== Ut ? Ut : Rt.defaultError
+           } : "undefined" === typeof Rt.data ? {
+             message: null !== (At = null !== Ut && void 0 !== Ut ? Ut : Lt) && void 0 !== At ? At : Rt.defaultError
+           } : "invalid_type" !== pt.code ? {
+             message: Rt.defaultError
+           } : {
+             message: null !== (bt = null !== Ut && void 0 !== Ut ? Ut : ht) && void 0 !== bt ? bt : Rt.defaultError
+           }
+         },
+         description: Rt
+       }
+     }
+     class nt {
+       constructor(tt) {
+         this.spa = this.safeParseAsync, this._def = tt, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine  … [truncated]
+ ... (15 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L205-L236` → after: `L532-L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L532-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/172.js#L532-L565) · [Before (L205-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/172.js#L205-L236)

```diff
-       async updateActivityDescription(PP) {
-         const JP = ++this.activityUpdateId,
-           {
-             primary: RP,
-             secondary: AP
-           } = "homePage" === PP ? {
-             primary: "Chilling in the Main Menu",
-             secondary: void 0
-           } : await pP();
-         var fP, sP;
-         JP === this.activityUpdateId && (this.presence = {
-           details: RP,
-           state: AP,
-           partyCap: (fP = "homePage" === PP, sP = (0, GP.h)((0, GP.c)()), fP || sP ? xP.d : null)
-         }, await this.sendPresence())
-       }
- ... (16 more removed lines; see GitHub link above)
+       _processInputParams(tt) {
+         return {
+           status: new Qt,
+           ctx: {
+             common: tt.parent.common,
+             data: tt.data,
+             parsedType: Ot(tt.data),
+             schemaErrorMap: this._def.errorMap,
+             path: tt.path,
+             parent: tt.parent
+           }
+         }
+       }
+       _parseSync(tt) {
+         const pt = this._parse(tt);
+         if (lt(pt)) throw new Error("Synchronous parse encountered promise.");
+ ... (18 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L238-L239` → after: `L567-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L567-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/172.js#L567-L590) · [Before (L238-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/172.js#L238-L239)

```diff
-             timestamps: {
-               start: this.startTime
+             path: (null === pt || void 0 === pt ? void 0 : pt.path) || [],
+             schemaErrorMap: this._def.errorMap,
+             parent: null,
+             data: tt,
+             parsedType: Ot(tt)
+           },
+           Rt = this._parseSync({
+             data: tt,
+             path: Lt.path,
+             parent: Lt
+           });
+         return gt(Lt, Rt)
+       }
+       async parseAsync(tt, pt) {
+         const ht = await this.safeParseAsync(tt, pt);
+         if (ht.success) return ht.data;
+ ... (8 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L241-L246` → after: `L592-L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L592-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/172.js#L592-L616) · [Before (L241-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/172.js#L241-L246)

```diff
-             party: null === AP ? void 0 : {
-               size: AP
-             }
-           }
-         })).catch((JP => {
-           console.error(`Failed to update Discord activity rich presence with description="${PP}":`, JP)
+             path: (null === pt || void 0 === pt ? void 0 : pt.path) || [],
+             schemaErrorMap: this._def.errorMap,
+             parent: null,
+             data: tt,
+             parsedType: Ot(tt)
+           },
+           Lt = this._parse({
+             data: tt,
+             path: ht.path,
+             parent: ht
+           }),
+           Rt = await (lt(Lt) ? Lt : Promise.resolve(Lt));
+         return gt(ht, Rt)
+       }
+       refine(tt, pt) {
+         const ht = tt => "string" === typeof pt || "undefined" === typeof pt ? {
+ ... (9 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L249-L251` → after: `L619-L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L619-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/172.js#L619-L822) · [Before (L249-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/172.js#L249-L251)

```diff
-       async invite(PP, JP) {
-         try {
-           return await (0, HP.h)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
+       refinement(tt, pt) {
+         return this._refinement(((ht, Lt) => !!tt(ht) || (Lt.addIssue("function" === typeof pt ? pt(ht, Lt) : pt), !1)))
+       }
+       _refinement(tt) {
+         return new Fp({
+           schema: this,
+           typeName: ap.ZodEffects,
+           effect: {
+             type: "refinement",
+             refinement: tt
+           }
+         })
+       }
+       superRefine(tt) {
+         return this._refinement(tt)
+       }
+ ... (188 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L253` → after: `L824-L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L824-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/172.js#L824-L894) · [Before (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/172.js#L253)

```diff
-           console.log("Discord's invite dialog didn't open, so sharing a link instead:", AP)
+           ht = this._getOrReturnCtx(tt, ht), It(ht, {
+             validation: "url",
+             code: rt.invalid_string,
+             message: Rt.message
+           }), pt.pf()
+         } else if ("regex" === Rt.kind) {
+           Rt.regex.lastIndex = 0;
+           Rt.regex.test(tt.data) || (ht = this._getOrReturnCtx(tt, ht), It(ht, {
+             validation: "regex",
+             code: rt.invalid_string,
+             message: Rt.message
+           }), pt.pf())
+         } else if ("trim" === Rt.kind) tt.data = tt.data.trim();
+         else if ("includes" === Rt.kind) tt.data.includes(Rt.value, Rt.position) || (ht = this._getOrReturnCtx(tt, ht), It(ht, {
+           code: rt.invalid_string,
+           validation: {
+ ... (55 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L263-L264` → after: `L897-L908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L897-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/172.js#L897-L908) · [Before (L263-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/172.js#L263-L264)

```diff
-       getLaunchCustomId() {
-         return this.discordSdk.customId
+       _regex(tt, pt, ht) {
+         return this.refinement((pt => tt.test(pt)), {
+           validation: pt,
+           code: rt.invalid_string,
+           ...dt.errToObj(ht)
+         })
+       }
+       _addCheck(tt) {
+         return new Lp({
+           ...this._def,
+           checks: [...this._def.checks, tt]
+         })
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L266-L282` → after: `L910-L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L910-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/172.js#L910-L914) · [Before (L266-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/172.js#L266-L282)

```diff
-       getCurrentChannelType() {
-         const {
-           channelId: PP,
-           guildId: JP
-         } = this.getCurrentChannelAndGuild();
-         return null !== JP ? fP.b.GUILD : null !== PP ? fP.b.DM : null
-       }
-       getRequiredScopeForCurrentChannel() {
-         const PP = this.getCurrentChannelType(),
-           JP = [nP.APPLICATION_COMMANDS, nP.IDENTIFY, nP.GUILDS, nP.WRITE_ACTIVITIES];
-         switch (PP) {
-           case fP.b.DM:
-           case fP.b.GUILD:
-             return [...JP];
-           default:
-             throw new Error(`Unknown Discord channel type: ${PP}`)
- ... (1 more removed lines; see GitHub link above)
+       email(tt) {
+         return this._addCheck({
+           kind: "email",
+           ...dt.errToObj(tt)
+         })
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L284-L288` → after: `L916-L1203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L916-L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/172.js#L916-L1203) · [Before (L284-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/172.js#L284-L288)

```diff
-       getCurrentChannelAndGuild() {
-         const {
-           channelId: PP,
-           guildId: JP
-         } = this.discordSdk;
+       url(tt) {
+         return this._addCheck({
+           kind: "url",
+           ...dt.errToObj(tt)
+         })
+       }
+       emoji(tt) {
+         return this._addCheck({
+           kind: "emoji",
+           ...dt.errToObj(tt)
+         })
+       }
+       uuid(tt) {
+         return this._addCheck({
+           kind: "uuid",
+           ...dt.errToObj(tt)
+ ... (272 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L290-L291` → after: `L1205-L1206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1205-L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/172.js#L1205-L1206) · [Before (L290-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/172.js#L290-L291)

```diff
-           channelId: null !== PP && void 0 !== PP ? PP : null,
-           guildId: null !== JP && void 0 !== JP ? JP : null
+           status: ht.value,
+           value: tt.data
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L294-L305` → after: `L1209-L1210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1209-L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/172.js#L1209-L1210) · [Before (L294-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/172.js#L294-L305)

```diff
-       async askDiscordUserForAuthorization() {
-         const PP = this.getRequiredScopeForCurrentChannel(),
-           {
-             code: JP
-           } = await (0, HP.h)("authorize", this.discordSdk.commands.authorize({
-             client_id: wP.d.discordClientID,
-             response_type: "code",
-             state: "",
-             prompt: "none",
-             scope: PP
-           }));
-         return JP
+       gte(tt, pt) {
+         return this.setLimit("min", tt, !0, dt.toString(pt))
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L307-L308` → after: `L1212-L1213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1212-L1213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/172.js#L1212-L1213) · [Before (L307-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/172.js#L307-L308)

```diff
-       getCachedAccessToken() {
-         return this.cachedAccessToken
+       gt(tt, pt) {
+         return this.setLimit("min", tt, !1, dt.toString(pt))
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L310-L311` → after: `L1215-L1216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1215-L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/172.js#L1215-L1216) · [Before (L310-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/172.js#L310-L311)

```diff
-       setCachedAccessToken(PP) {
-         this.cachedAccessToken = PP
+       lte(tt, pt) {
+         return this.setLimit("max", tt, !0, dt.toString(pt))
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L313-L314` → after: `L1218-L1219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1218-L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/172.js#L1218-L1219) · [Before (L313-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/172.js#L313-L314)

```diff
-       isAuthenticatedWith(PP) {
-         return this.authenticatedAccessToken === PP
+       lt(tt, pt) {
+         return this.setLimit("max", tt, !1, dt.toString(pt))
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L316-L317` → after: `L1221-L1230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1221-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/172.js#L1221-L1230) · [Before (L316-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/172.js#L316-L317)

```diff
-       registerGuild(PP, JP) {
-         this.guildNameCache[PP] = JP
+       setLimit(tt, pt, ht, Lt) {
+         return new Ap({
+           ...this._def,
+           checks: [...this._def.checks, {
+             kind: tt,
+             value: pt,
+             inclusive: ht,
+             message: dt.toString(Lt)
+           }]
+         })
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L319-L324` → after: `L1232-L1236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1232-L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/172.js#L1232-L1236) · [Before (L319-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/172.js#L319-L324)

```diff
-       async authenticate(PP) {
-         await (0, HP.h)("authenticate", this.discordSdk.commands.authenticate({
-           access_token: PP
-         }));
-         const JP = null === this.authenticatedAccessToken;
-         this.authenticatedAccessToken = PP, JP && this.participants.start().then((() => this.sendPresence()))
+       _addCheck(tt) {
+         return new Ap({
+           ...this._def,
+           checks: [...this._def.checks, tt]
+         })
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L326-L334` → after: `L1238-L1242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1238-L1242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/172.js#L1238-L1242) · [Before (L326-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/172.js#L326-L334)

```diff
-       async getUserLocale() {
-         try {
-           const {
-             locale: PP
-           } = await (0, HP.h)("userSettingsGetLocale", this.discordSdk.commands.userSettingsGetLocale());
-           return PP
-         } catch (PP) {
-           return console.error("Failed to get user locale from Discord:", PP), null
-         }
+       int(tt) {
+         return this._addCheck({
+           kind: "int",
+           message: dt.toString(tt)
+         })
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L336-L339` → after: `L1244-L1250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1244-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/172.js#L1244-L1250) · [Before (L336-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/172.js#L336-L339)

```diff
-       async getChannelName(PP) {
-         return (0, HP.h)("getChannel", this.discordSdk.commands.getChannel({
-           channel_id: PP
-         })).then((PP => PP.name)).catch((() => "Your Current Discord Chat"))
+       positive(tt) {
+         return this._addCheck({
+           kind: "min",
+           value: 0,
+           inclusive: !1,
+           message: dt.toString(tt)
+         })
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L341-L346` → after: `L1252-L1257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1252-L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/172.js#L1252-L1257) · [Before (L341-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/172.js#L341-L346)

```diff
-       async getDiscordContextFromChannelId(PP) {
-         const JP = await this.getChannelName(PP);
-         return fP.g.from({
-           type: fP.b.DM,
-           channelId: PP,
-           channelName: JP
+       negative(tt) {
+         return this._addCheck({
+           kind: "max",
+           value: 0,
+           inclusive: !1,
+           message: dt.toString(tt)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L349-L354` → after: `L1260-L1265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1260-L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/172.js#L1260-L1265) · [Before (L349-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/172.js#L349-L354)

```diff
-       getDiscordContextFromGuildId(PP) {
-         const JP = this.guildNameCache[PP];
-         return (0, sP.J)(JP) ? null : fP.e.from({
-           type: fP.b.GUILD,
-           guildId: PP,
-           guildName: JP
+       nonpositive(tt) {
+         return this._addCheck({
+           kind: "max",
+           value: 0,
+           inclusive: !0,
+           message: dt.toString(tt)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L357-L367` → after: `L1268-L1274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1268-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/172.js#L1268-L1274) · [Before (L357-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/172.js#L357-L367)

```diff
-       async getCurrentDiscordContext() {
-         const {
-           channelId: PP,
-           guildId: JP
-         } = this.getCurrentChannelAndGuild();
-         return null !== JP ? this.getDiscordContextFromGuildId(JP) : null !== PP ? this.getDiscordContextFromChannelId(PP) : null
-       }
-       async openExternalLink(PP) {
-         await (0, HP.h)("openExternalLink", this.discordSdk.commands.openExternalLink({
-           url: PP
-         }))
+       nonnegative(tt) {
+         return this._addCheck({
+           kind: "min",
+           value: 0,
+           inclusive: !0,
+           message: dt.toString(tt)
+         })
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L369-L370` → after: `L1276-L1281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1276-L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/172.js#L1276-L1281) · [Before (L369-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/172.js#L369-L370)

```diff
-       exit(PP) {
-         console.log("Exiting Discord Activity:", PP), this.discordSdk.close(AP.o.CLOSE_NORMAL, PP)
+       multipleOf(tt, pt) {
+         return this._addCheck({
+           kind: "multipleOf",
+           value: tt,
+           message: dt.toString(pt)
+         })
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L372-L373` → after: `L1283-L1287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1283-L1287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/172.js#L1283-L1287) · [Before (L372-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/172.js#L372-L373)

```diff
-       isMobilePlatform() {
-         return this.discordSdk.platform === AP.g.MOBILE
+       finite(tt) {
+         return this._addCheck({
+           kind: "finite",
+           message: dt.toString(tt)
+         })
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L375-L387` → after: `L1289-L1299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1289-L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/172.js#L1289-L1299) · [Before (L375-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/172.js#L375-L387)

```diff
-       applyDiscordSafeAreaNotch() {
-         const PP = getComputedStyle(document.documentElement),
-           JP = (JP, RP) => {
-             const AP = parseFloat(PP.getPropertyValue(`--discord-safe-area-inset-${JP}`));
-             return isNaN(AP) || 0 === RP ? 0 : AP / RP * 100
-           };
-         lP.e.set({
-           notchSize: {
-             top: JP("top", window.innerHeight),
-             right: Math.max(JP("right", window.innerWidth), 7),
-             bottom: 0,
-             left: JP("left", window.innerWidth)
-           }
+       safe(tt) {
+         return this._addCheck({
+           kind: "min",
+           inclusive: !0,
+           value: Number.MIN_SAFE_INTEGER,
+           message: dt.toString(tt)
+         })._addCheck({
+           kind: "max",
+           inclusive: !0,
+           value: Number.MAX_SAFE_INTEGER,
+           message: dt.toString(tt)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/173.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/173.js` (27 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L4-L5253` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/173.js#L4-L7) · [Before (L4-L5253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/173.js#L4-L5253)

```diff
-   8812: (PP, JP, RP) => {
-     RP.d(JP, {
-       d: () => ks,
-       g: () => ER,
-       k: () => HS,
-       o: () => tR
-     });
-     var AP = {};
-     RP.r(AP), RP.d(AP, {
-       d: () => FA,
-       h: () => eA,
-       f: () => qA,
-       j: () => YA,
-       l: () => aA,
-       p: () => wf,
-       u: () => OA,
- ... (5234 more removed lines; see GitHub link above)
+   9084: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       BloxdMsnAccountSdk: () => mt,
+       MsnSdkAdaptor: () => ft
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L5255-L5409` → after: `L9-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/173.js#L9-L15) · [Before (L5255-L5409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/173.js#L5255-L5409)

```diff
-     const Cf = wR({
-         code: bJ(),
-         message: tJ().optional()
-       }),
-       Mf = wR({
-         evt: tJ().nullable(),
-         nonce: tJ().nullable(),
-         data: sR().nullable(),
-         cmd: tJ()
-       }).passthrough();
- 
-     function Uf(PP) {
-       const JP = Mf.parse(PP);
-       return null != JP.evt ? JP.evt === vf ? pf.parse(JP) : function(PP) {
-         const JP = PP.evt;
-         if (!(JP in yf)) throw new Error(`Unrecognized event type ${PP.evt}`);
- ... (139 more removed lines; see GitHub link above)
+     var Lt = ht(1608),
+       Rt = ht(1398),
+       At = ht(5899),
+       bt = ht(723),
+       Ut = ht(2149);
+     const Gt = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
+     let et = null;
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L5411-L5425` → after: `L17-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L17-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/173.js#L17-L21) · [Before (L5411-L5425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/173.js#L5411-L5425)

```diff
-     function Ns(PP, JP, RP) {
-       if (Os.randomUUID && !JP && !PP) return Os.randomUUID();
-       const AP = (PP = PP || {}).random ?? PP.rng?.() ?? function() {
-         if (!rs) {
-           if ("undefined" === typeof crypto || !crypto.getRandomValues) throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
-           rs = crypto.getRandomValues.bind(crypto)
-         }
-         return rs(Xs)
-       }();
-       if (AP.length < 16) throw new Error("Random bytes length must be >= 16");
-       return AP[6] = 15 & AP[6] | 64, AP[8] = 63 & AP[8] | 128,
-         function(PP) {
-           let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-           return (os[PP[JP + 0]] + os[PP[JP + 1]] + os[PP[JP + 2]] + os[PP[JP + 3]] + "-" + os[PP[JP + 4]] + os[PP[JP + 5]] + "-" + os[PP[JP + 6]] + os[PP[JP + 7]] + "-" + os[PP[JP + 8]] + os[PP[JP + 9]] + "-" + os[PP[JP + 10]] + os[PP[JP + 11]] + os[PP[JP + 12]] + os[PP[JP + 13] … [truncated]
-         }(AP)
+     function kt() {
+       return et ??= async function() {
+         await (0, Rt.b)(Gt, {}, !1);
+         for (let tt = 0; tt < 50 && !window.$msstart; tt++) await (0, bt.R)(100)
+       }(), et
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L5433-L5558` → after: `L24-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L24-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/173.js#L24-L30) · [Before (L5433-L5558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/173.js#L5433-L5558)

```diff
-       getTransfer(PP) {
-         var JP;
-         switch (PP.cmd) {
-           case YA.SUBSCRIBE:
-           case YA.UNSUBSCRIBE:
-             return;
-           default:
-             return null !== (JP = PP.transfer) && void 0 !== JP ? JP : void 0
-         }
-       }
-       constructor(PP, JP) {
-         var RP;
-         if (this.sdkVersion = "2.5.0", this.mobileAppVersion = null, this.source = null, this.sourceOrigin = "", this.eventBus = new gP, this.pendingCommands = new Map, this.sendCommand = PP => {
-             var JP;
-             if (null == this.source) throw new Error("Attempting to send message before initialization");
-             const RP = Ns();
- ... (110 more removed lines; see GitHub link above)
+       constructor() {}
+       static async setup() {
+         if (null !== (0, Ut.b)()) return new mt;
+         try {
+           await Promise.race([kt(), (0, bt.R)(1e4).then((() => {
+             throw new Error("Not loaded after 10000ms")
+           }))])
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L5560` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/173.js#L32) · [Before (L5560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/173.js#L5560)

```diff
-           return -1
+           return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", tt), null
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L5562-L5578` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/173.js#L34) · [Before (L5562-L5578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/173.js#L5562-L5578)

```diff
-         return -1
-       }
-       handshake() {
-         var PP;
-         const JP = {
-             v: 1,
-             encoding: "json",
-             client_id: this.clientId,
-             frame_id: this.frameId
-           },
-           RP = this.parseMajorMobileVersion();
-         (this.platform === ER.DESKTOP || RP >= 250) && (JP.sdk_version = this.sdkVersion), null === (PP = this.source) || void 0 === PP || PP.postMessage([cs.HANDSHAKE, JP], this.sourceOrigin)
-       }
-       addOnReadyListener() {
-         this.eventBus.once(yf.READY, (() => {
-           this.overrideConsoleLogging(), this.isReady = !0
- ... (1 more removed lines; see GitHub link above)
+         return window.$msstart ? new mt : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L5580-L5606` → after: `L36-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L36-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/173.js#L36-L38) · [Before (L5580-L5606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/173.js#L5580-L5606)

```diff
-       overrideConsoleLogging() {
-         if (this.configuration.disableConsoleLogOverride) return;
-         const PP = (PP, JP) => {
-           this.commands.captureLog({
-             level: PP,
-             message: JP
-           })
-         };
-         ms.forEach((JP => {
-           ! function(PP, JP, RP) {
-             const AP = PP[JP],
-               fP = PP;
-             AP && (PP[JP] = function() {
-               const PP = [].slice.call(arguments),
-                 sP = "" + PP.join(" ");
-               RP(JP, sP), AP.apply(fP, PP)
- ... (11 more removed lines; see GitHub link above)
+       async getSignedInUser() {
+         const tt = (0, Ut.b)();
+         if (null !== tt) return tt;
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L5608` → after: `L40-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L40-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/173.js#L40-L42) · [Before (L5608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/173.js#L5608)

```diff
-           AP = Uf(PP)
+           return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, bt.R)(1e4).then((() => {
+             throw new Error("No answer after 10000ms")
+           }))])
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L5610-L5976` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/173.js#L44) · [Before (L5610-L5976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/173.js#L5610-L5976)

```diff
-           return console.error("Failed to parse", PP), void console.error(fP)
-         }
-         if ("DISPATCH" === AP.cmd) this.eventBus.emit(AP.evt, AP.data);
-         else {
-           if (AP.evt === vf) {
-             if (null != AP.nonce) return null === (JP = this.pendingCommands.get(AP.nonce)) || void 0 === JP || JP.reject(AP.data), void this.pendingCommands.delete(AP.nonce);
-             this.eventBus.emit("error", new Ws(AP.data.code, AP.data.message))
-           }
-           if (null == AP.nonce) return void console.error("Missing nonce", PP);
-           null === (RP = this.pendingCommands.get(AP.nonce)) || void 0 === RP || RP.resolve(AP), this.pendingCommands.delete(AP.nonce)
-         }
-       }
-       _getSearch() {
-         return "undefined" === typeof window ? "" : window.location.search
-       }
-     }
- ... (351 more removed lines; see GitHub link above)
+           return "USER_NOT_CONSENTED" !== (null === pt || void 0 === pt ? void 0 : pt.code) && console.error("Failed to get the signed-in MSN Play player:", pt), null
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L5980-L6005` → after: `L47-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/173.js#L47-L49) · [Before (L5980-L6005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/173.js#L5980-L6005)

```diff
-       for (; 0 === lP[--GP];) lP.pop();
-       for (; 0 === lP[0]; lP.shift()) --AP;
-       return lP[0] ? (JP.d = lP, JP.e = AP, ds ? wS(JP, vP) : JP) : new jP(0)
-     }
- 
-     function gS(PP, JP, RP) {
-       var AP, fP = fS(PP),
-         sP = JS(PP.d),
-         SP = sP.length;
-       return JP ? (RP && (AP = RP - SP) > 0 ? sP = sP.charAt(0) + "." + sP.slice(1) + SS(AP) : SP > 1 && (sP = sP.charAt(0) + "." + sP.slice(1)), sP = sP + (fP < 0 ? "e" : "e+") + fP) : fP < 0 ? (sP = "0." + SS(-fP - 1) + sP, RP && (AP = RP - SP) > 0 && (sP += SS(AP))) : fP >= SP … [truncated]
-     }
- 
-     function jS(PP, JP) {
-       if (PP.length > JP) return PP.length = JP, !0
-     }
- 
- ... (10 more removed lines; see GitHub link above)
+       async signIn() {
+         var tt;
+         return null !== (tt = (0, Ut.b)()) && void 0 !== tt ? tt : await window.$msstart.signInAsync()
```
