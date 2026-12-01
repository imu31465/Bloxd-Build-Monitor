# Changed — Bundle Modifications Report (Part 021 / 077)

- **Updated at**: `2026-12-02T00:22 JST`
- **Part**: `21 / 77` (**281** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 020](part-020.md) · [Part 022 →](part-022.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/310.js` (u1vbvt.471173eb → pvr3rl.a3e107be · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/310.js` (84 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6)

#### 17. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L202-L203` → after: `L1803-L1805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R1803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L1803-L1805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/310.js#L1803-L1805) · [Before (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/310.js#L202-L203)

```diff
-     function rC() {
-       return "undefined" !== typeof window && !!(window.cordova || window.phonegap || window.PhoneGap) && /ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(QC())
+     function lF(FF) {
+       let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       FF.push("world0"), FF.push("world1"), FF.push("world2"), FF.push("world3"), jF && (FF.push("previousWorld0"), FF.push("previousWorld1"), FF.push("previousWorld2"), FF.push("previousWorld3"))
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L206-L208` → after: `L1808-L1810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R1808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L1808-L1810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/310.js#L1808-L1810) · [Before (L206-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/310.js#L206-L208)

```diff
-     function yC() {
-       const CC = "object" === typeof chrome ? chrome.runtime : "object" === typeof browser ? browser.runtime : void 0;
-       return "object" === typeof CC && void 0 !== CC.id
+     function sF(FF, jF) {
+       const pF = FF.morphTargetManager;
+       FF && pF && jF.setFloatArray("morphTargetInfluences", pF.influences)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L211-L212` → after: `L1813-L1814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R1813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L1813-L1814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/310.js#L1813-L1814) · [Before (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/310.js#L211-L212)

```diff
-     function iC() {
-       return "object" === typeof navigator && "ReactNative" === navigator.product
+     function ZF(FF, jF) {
+       jF.bindToEffect(FF, "Scene")
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L215-L217` → after: `L1817-L1845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R1817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L1817-L1845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/310.js#L1817-L1845) · [Before (L215-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/310.js#L215-L217)

```diff
-     function XC() {
-       const CC = QC();
-       return CC.indexOf("MSIE ") >= 0 || CC.indexOf("Trident/") >= 0
+     function yF(FF, jF, pF, HF) {
+       let oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
+         vF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         WF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+         KF = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
+         zF = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
+         CF = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
+         qF = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
+         gF = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 0;
+       if (FF.texturesEnabled && oF && tF.b.ReflectionTextureEnabled) {
+         if (pF.djF("reflectionMatrix", oF.getReflectionTextureMatrix()), pF.updateFloat2("vReflectionInfos", oF.level * FF.iblIntensity, gF), KF && oF.boundingBoxSize) {
+           const FF = oF;
+           pF.updateVector3("vReflectionPosition", FF.boundingBoxPosition), pF.updateVector3("vReflectionSize", FF.boundingBoxSize)
+         }
+         if (vF) {
+           const FF = oF.getSize().width;
+ ... (13 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L220-L224` → after: `L1848-L1854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R1848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L1848-L1854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/310.js#L1848-L1854) · [Before (L220-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/310.js#L220-L224)

```diff
-     function RC() {
-       try {
-         return "object" === typeof indexedDB
-       } catch (CC) {
-         return !1
+     function JF(FF, jF, pF) {
+       let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
+         oF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+       if (HF && tF.b.ReflectionTextureEnabled) {
+         jF.LODBASEDMICROSFURACE ? pF.setTexture("reflectionSampler", HF) : (pF.setTexture("reflectionSampler", HF._lodTextureMid || HF), pF.setTexture("reflectionSamplerLow", HF._lodTextureLow || HF), pF.setTexture("reflectionSamplerHigh", HF._lodTextureHigh || HF)), jF.USEIRRADI … [truncated]
+         const vF = FF.iblCdfGenerator;
+         oF && vF && pF.setTexture("icdfSampler", vF.getIcdfTexture())
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L228-L245` → after: `L1858-L1859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R1858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L1858-L1859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/310.js#L1858-L1859) · [Before (L228-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/310.js#L228-L245)

```diff
-     function EC() {
-       return new Promise(((CC, DC) => {
-         try {
-           let lC = !0;
-           const oC = "validate-browser-context-for-indexeddb-analytics-module",
-             aC = self.indexedDB.open(oC);
-           aC.onsuccess = () => {
-             aC.result.close(), lC || self.indexedDB.deleteDatabase(oC), CC(!0)
-           }, aC.onupgradeneeded = () => {
-             lC = !1
-           }, aC.onerror = () => {
-             var CC;
-             DC((null === (CC = aC.error) || void 0 === CC ? void 0 : CC.message) || "")
-           }
-         } catch (lC) {
-           DC(lC)
- ... (2 more removed lines; see GitHub link above)
+     function RF(FF, jF, pF) {
+       jF._needUVs = !0, jF[pF] = !0, FF.optimizeUVAllocation && FF.getTextureMatrix().isIdentityAs3x2() ? (jF[pF + "DIRECTUV"] = FF.coordinatesIndex + 1, jF["MAINUV" + (FF.coordinatesIndex + 1)] = !0) : jF[pF + "DIRECTUV"] = 0
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L248-L272` → after: `L1862-L1864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R1862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L1862-L1864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/310.js#L1862-L1864) · [Before (L248-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/310.js#L248-L272)

```diff
-     function xC() {
-       return !("undefined" === typeof navigator || !navigator.cookieEnabled)
-     }
-     class nC extends Error {
-       constructor(CC, DC, lC) {
-         super(DC), this.code = CC, this.customData = lC, this.name = "FirebaseError", Object.setPrototypeOf(this, nC.prototype), Error.captureStackTrace && Error.captureStackTrace(this, wC.prototype.create)
-       }
-     }
-     class wC {
-       constructor(CC, DC, lC) {
-         this.service = CC, this.serviceName = DC, this.errors = lC
-       }
-       create(CC) {
-         const DC = (arguments.length <= 1 ? void 0 : arguments[1]) || {},
-           lC = `${this.service}/${CC}`,
-           oC = this.errors[CC],
- ... (9 more removed lines; see GitHub link above)
+     function DF(FF, jF, pF) {
+       const HF = FF.getTextureMatrix();
+       jF.djF(pF + "Matrix", HF)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L276-L279` → after: `L1867-L1868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R1867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L1867-L1868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/310.js#L1867-L1868) · [Before (L276-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/310.js#L276-L279)

```diff
-     function jC(CC) {
-       for (const DC in CC)
-         if (Object.prototype.hasOwnProperty.call(CC, DC)) return !1;
-       return !0
+     function hF(FF, jF, pF) {
+       pF.BAKED_VERTEX_ANIMATION_TEXTURE && pF.INSTANCES && FF.push("bakedVertexAnimationSettingsInstanced")
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L282-L296` → after: `L1871-L1882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R1871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L1871-L1882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/310.js#L1871-L1882) · [Before (L282-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/310.js#L282-L296)

```diff
-     function SC(CC, DC) {
-       if (CC === DC) return !0;
-       const lC = Object.keys(CC),
-         oC = Object.keys(DC);
-       for (const aC of lC) {
-         if (!oC.includes(aC)) return !1;
-         const lC = CC[aC],
-           PC = DC[aC];
-         if (BC(lC) && BC(PC)) {
-           if (!SC(lC, PC)) return !1
-         } else if (lC !== PC) return !1
-       }
-       for (const aC of oC)
-         if (!lC.includes(aC)) return !1;
-       return !0
+     function bF(FF, jF, pF) {
+       var HF;
+       if (jF && FF && (FF.computeBonesUsingShaders && jF._bonesComputationForcedToCPU && (FF.computeBonesUsingShaders = !1), FF.useBones && FF.computeBonesUsingShaders && FF.skeleton)) {
+         const oF = FF.skeleton;
+         if (oF.isUsingTextureForMatrices && jF.getUniformIndex("boneTextureInfo") > -1) {
+           const pF = oF.getTransformMatrixTexture(FF);
+           jF.setTexture("boneSampler", pF), jF.setFloat2("boneTextureInfo", oF._textureWidth, oF._textureHeight)
+         } else {
+           const vF = oF.getTransformMatrices(FF);
+           vF && (jF.setMatrices("mBones", vF), pF && FF.TE().prePassRenderer && FF.TE().prePassRenderer.getIndex(2) && (pF.previousBones[FF.uniqueId] || (pF.previousBones[FF.uniqueId] = vF.slice()), jF.setMatrices("mPreviousBones", pF.previousBones[FF.uniqueId]), HF = vF, pF.prev … [truncated]
+         }
+       }
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L299-L300` → after: `L1885-L1887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R1885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L1885-L1887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/310.js#L1885-L1887) · [Before (L299-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/310.js#L299-L300)

```diff
-     function BC(CC) {
-       return null !== CC && "object" === typeof CC
+     function OF(FF, jF, pF, HF, oF) {
+       let vF = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
+       FF._bindLight(jF, pF, HF, oF, vF)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L303-L308` → after: `L1892-L1897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R1892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L1892-L1897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/310.js#L1892-L1897) · [Before (L303-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/310.js#L303-L308)

```diff
-     function sC(CC) {
-       const DC = [];
-       for (const [lC, oC] of Object.entries(CC)) Array.isArray(oC) ? oC.forEach((CC => {
-         DC.push(encodeURIComponent(lC) + "=" + encodeURIComponent(CC))
-       })) : DC.push(encodeURIComponent(lC) + "=" + encodeURIComponent(oC));
-       return DC.length ? "&" + DC.join("&") : ""
+     function QF(FF, jF, pF, HF) {
+       let oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4;
+       const vF = Math.min(jF.lightSources.length, oF);
+       for (let WF = 0; WF < vF; WF++) {
+         OF(jF.lightSources[WF], WF, FF, pF, "boolean" === typeof HF ? HF : HF.SPECULARTERM, jF.receiveShadows)
+       }
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L311-L318` → after: `L1900-L1901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R1900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L1900-L1901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/310.js#L1900-L1901) · [Before (L311-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/310.js#L311-L318)

```diff
-     function ZC(CC) {
-       const DC = {};
-       return CC.replace(/^\?/, "").split("&").forEach((CC => {
-         if (CC) {
-           const [lC, oC] = CC.split("=");
-           DC[decodeURIComponent(lC)] = decodeURIComponent(oC)
-         }
-       })), DC
+     function mF(FF, jF, pF, HF) {
+       pF.NUM_BONE_INFLUENCERS > 0 && (HF.addCPUSkinningFallback(0, jF), FF.push("matricesIndices"), FF.push("matricesWeights"), pF.NUM_BONE_INFLUENCERS > 4 && (FF.push("matricesIndicesExtra"), FF.push("matricesWeightsExtra")))
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L321-L325` → after: `L1904-L1905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R1904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L1904-L1905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/310.js#L1904-L1905) · [Before (L321-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/310.js#L321-L325)

```diff
-     function UC(CC) {
-       const DC = CC.indexOf("?");
-       if (!DC) return "";
-       const lC = CC.indexOf("#", DC);
-       return CC.substring(DC, lC > 0 ? lC : void 0)
+     function IF(FF, jF) {
+       (jF.INSTANCES || jF.THIN_INSTANCES) && lF(FF, !!jF.PREPASS_VELOCITY), jF.INSTANCESCOLOR && FF.push("instanceColor")
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L329-L330` → after: `L1909-L1913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R1909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L1909-L1913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/310.js#L1909-L1913) · [Before (L329-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/310.js#L329-L330)

```diff
-       const lC = new dC(CC, DC);
-       return lC.subscribe.bind(lC)
+       let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 4,
+         HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+         oF = 0;
+       for (let vF = 0; vF < pF && FF["LIGHT" + vF]; vF++) vF > 0 && (oF = HF + vF, jF.addFallback(oF, "LIGHT" + vF)), FF.SHADOWS || (FF["SHADOW" + vF] && jF.addFallback(HF, "SHADOW" + vF), FF["SHADOWPCF" + vF] && jF.addFallback(HF, "SHADOWPCF" + vF), FF["SHADOWPCSS" + vF] && jF.a … [truncated]
+       return oF
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L332-L394` → after: `L1915-L1927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R1915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L1915-L1927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/310.js#L1915-L1927) · [Before (L332-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/310.js#L332-L394)

```diff
-     class dC {
-       constructor(CC, DC) {
-         this.observers = [], this.unsubscribes = [], this.observerCount = 0, this.task = Promise.resolve(), this.finalized = !1, this.onNoObservers = DC, this.task.then((() => {
-           CC(this)
-         })).catch((CC => {
-           this.error(CC)
-         }))
-       }
-       next(CC) {
-         this.forEachObserver((DC => {
-           DC.next(CC)
-         }))
-       }
-       error(CC) {
-         this.forEachObserver((DC => {
-           DC.error(CC)
- ... (47 more removed lines; see GitHub link above)
+ 
+     function TF(FF, jF, pF, HF, oF, vF, WF) {
+       let tF = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
+         KF = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
+         zF = arguments.length > 9 ? arguments[9] : void 0,
+         CF = arguments.length > 10 ? arguments[10] : void 0;
+       if (WF._areMiscDirty) {
+         WF.LOGARITHMICDEPTH = pF, WF.POINTSIZE = HF, WF.FOG = oF && function(FF, jF) {
+           return jF.fogEnabled && FF.applyFog && 0 !== jF.fogMode
+         }(FF, jF), WF.NONUNIFORMSCALING = FF.nonUniformScaling, WF.ALPHATEST = vF, WF.DECAL_AFTER_DETAIL = tF, WF.USE_VERTEX_PULLING = KF, WF.RIGHT_HANDED = jF.useRightHandedSystem;
+         const qF = KF ? zF?.geometry?.getIndexBuffer() : null,
+           gF = !!zF && zF.isUnIndexed;
+         WF.VERTEX_PULLING_USE_INDEX_BUFFER = !!qF && !gF, WF.VERTEX_PULLING_INDEX_BUFFER_32BITS = !(!qF || gF) && qF.is32Bits, WF.VERTEXOUTPUT_INVARIANT = !!CF
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L398-L402` → after: `L1931-L1939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R1931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L1931-L1939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/310.js#L1931-L1939) · [Before (L398-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/310.js#L398-L402)

```diff
-     function MC() {}
-     const IC = 1e3,
-       eC = 2,
-       qC = 144e5,
-       tC = .5;
+     function LF(FF, jF, pF) {
+       let HF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       if (!FF.lightsEnabled || HF) return !0;
+       const oF = jF.lightSources,
+         vF = Math.min(oF.length, pF);
+       for (let WF = 0; WF < vF; WF++)
+         if (!oF[WF].areLightTexturesReady()) return !1;
+       return !0
+     }
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L404-L408` → after: `L1941-L1973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R1941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L1941-L1973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/310.js#L1941-L1973) · [Before (L404-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/310.js#L404-L408)

```diff
-     function FC(CC) {
-       let DC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : eC;
-       const lC = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : IC) * Math.pow(DC, CC),
-         oC = Math.round(tC * lC * (Math.random() - .5) * 2);
-       return Math.min(qC, lC + oC)
+     function xF(FF, jF, pF, oF) {
+       let vF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4,
+         WF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+       if (!pF._areLightsDirty) return pF._needNormals;
+       const tF = vF;
+       vF = function(FF, jF) {
+         const pF = FF.Gl().getCaps().maxUniformBuffersPerShaderStage;
+         if (null == pF) return jF;
+         const HF = Math.max(pF - YF, 1);
+         return Math.min(jF, HF)
+       }(FF, vF);
+       let KF = 0;
+       const zF = {
+         needNormals: pF._needNormals,
+         needRebuild: !1,
+         lightmapMode: !1,
+ ... (17 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L411-L412` → after: `L1976-L2014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R1976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L1976-L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/310.js#L1976-L2014) · [Before (L411-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/310.js#L411-L412)

```diff
-     function JC(CC) {
-       return CC && CC._delegate ? CC._delegate : CC
+     function fF(FF, jF, pF) {
+       let HF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+         oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 8,
+         vF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+       if (jF && tF.b.ReflectionTextureEnabled) {
+         if (!jF.isReadyOrNotBlocking()) return !1;
+         pF._needNormals = !0, pF.REFLECTION = !0, pF.GAMMAREFLECTION = jF.gammaSpace, pF.RGBDREFLECTION = jF.isRGBD, pF.LODINREFLECTIONALPHA = jF.lodLevelInAlpha, pF.LINEARSPECULARREFLECTION = jF.linearSpecularLOD, pF.USEIRRADIANCEMAP = !1, pF.LODBASEDMICROSFURACE = FF.Gl().getCa … [truncated]
+         const WF = FF.Gl();
+         switch (HF && oF > 0 ? (pF.NUM_SAMPLES = "" + oF, WF._features.needTypeSuffixInShaderConstants && (pF.NUM_SAMPLES = pF.NUM_SAMPLES + "u"), pF.REALTIME_FILTERING = !0, FF.iblCdfGenerator && (pF.IBL_CDF_FILTERING = !0)) : pF.REALTIME_FILTERING = !1, pF.INVERTCUBICMAP = 6 == … [truncated]
+           case 0:
+             pF.REFLECTIONMAP_EXPLICIT = !0;
+             break;
+           case 2:
+             pF.REFLECTIONMAP_PLANAR = !0;
+             break;
+           case 4:
+ ... (23 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L458-L468` → after: `L2017-L2033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R2017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L2017-L2033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/310.js#L2017-L2033) · [Before (L458-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/310.js#L458-L468)

```diff
-     function QC(CC) {
-       return CC !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (KC || (KC = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(CC) ? function() {
-         for (var DC = arguments.length, lC = new Array(DC), oC = 0; oC < DC; oC++) lC[oC] = arguments[oC];
-         return CC.apply(iC(this), lC), yC(LC.get(this))
-       } : function() {
-         for (var DC = arguments.length, lC = new Array(DC), oC = 0; oC < DC; oC++) lC[oC] = arguments[oC];
-         return yC(CC.apply(iC(this), lC))
-       } : function(DC) {
-         for (var lC = arguments.length, oC = new Array(lC > 1 ? lC - 1 : 0), aC = 1; aC < lC; aC++) oC[aC - 1] = arguments[aC];
-         const PC = CC.call(iC(this), DC, ...oC);
-         return bC.set(PC, DC.sort ? DC.sort() : [DC]), yC(PC)
+     function aF(FF, jF, pF, HF, oF, WF, tF) {
+       switch (tF.needNormals = !0, void 0 === oF["LIGHT" + HF] && (tF.needRebuild = !0), oF["LIGHT" + HF] = !0, oF["SPOTLIGHT" + HF] = !1, oF["HEMILIGHT" + HF] = !1, oF["POINTLIGHT" + HF] = !1, oF["DIRLIGHT" + HF] = !1, oF["AREALIGHT" + HF] = !1, oF["CLUSTLIGHT" + HF] = !1, pF.pr … [truncated]
+         case vF.e.FALLOFF_GLTF:
+           oF["LIGHT_FALLOFF_GLTF" + HF] = !0;
+           break;
+         case vF.e.FALLOFF_PHYSICAL:
+           oF["LIGHT_FALLOFF_PHYSICAL" + HF] = !0;
+           break;
+         case vF.e.FALLOFF_STANDARD:
+           oF["LIGHT_FALLOFF_STANDARD" + HF] = !0
+       }
+       if (WF && !pF.specular.equalsFloats(0, 0, 0) && (tF.specularEnabled = !0), oF["SHADOW" + HF] = !1, oF["SHADOWCSM" + HF] = !1, oF["SHADOWCSMDEBUG" + HF] = !1, oF["SHADOWCSMNUM_CASCADES" + HF] = !1, oF["SHADOWCSMUSESHADOWMAXZ" + HF] = !1, oF["SHADOWCSMNOBLEND" + HF] = !1, oF[ … [truncated]
+         const jF = pF.getShadowGenerator(FF.activeCamera) ?? pF.getShadowGenerator();
+         if (jF) {
+           const FF = jF.getShadowMap();
+           FF && FF.renderList && FF.renderList.length > 0 && (tF.shadowEnabled = !0, jF.prepareDefines(oF, HF))
+ ... (1 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L472-L489` → after: `L2038-L2052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R2038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L2038-L2052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/310.js#L2038-L2052) · [Before (L472-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/310.js#L472-L489)

```diff
-     function rC(CC) {
-       return "function" === typeof CC ? QC(CC) : (CC instanceof IDBTransaction && function(CC) {
-         if (vC.has(CC)) return;
-         const DC = new Promise(((DC, lC) => {
-           const oC = () => {
-               CC.removeEventListener("complete", aC), CC.removeEventListener("error", PC), CC.removeEventListener("abort", PC)
-             },
-             aC = () => {
-               DC(), oC()
-             },
-             PC = () => {
-               lC(CC.error || new DOMException("AbortError", "AbortError")), oC()
-             };
-           CC.addEventListener("complete", aC), CC.addEventListener("error", PC), CC.addEventListener("abort", PC)
-         }));
-         vC.set(CC, DC)
- ... (2 more removed lines; see GitHub link above)
+     function VF(FF, jF, pF, HF, oF) {
+       let vF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
+         tF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+         KF = function(FF, jF) {
+           let pF = !1;
+           if (FF.activeCamera) {
+             const HF = jF.CAMERA_ORTHOGRAPHIC ? 1 : 0,
+               oF = jF.CAMERA_PERSPECTIVE ? 1 : 0,
+               vF = 1 === FF.activeCamera.mode ? 1 : 0,
+               WF = 0 === FF.activeCamera.mode ? 1 : 0;
+             (HF ^ vF || oF ^ WF) && (jF.CAMERA_ORTHOGRAPHIC = 1 === vF, jF.CAMERA_PERSPECTIVE = 1 === WF, pF = !0)
+           }
+           return pF
+         }(FF, HF);
+       !1 !== vF && (KF = (0, WF.j)(pF, FF, HF)), HF.DEPTHPREPASS !== !jF.getColorWrite() && (HF.DEPTHPREPASS = !HF.DEPTHPREPASS, KF = !0), HF.INSTANCES !== oF && (HF.INSTANCES = oF, KF = !0), HF.THIN_INSTANCES !== tF && (HF.THIN_INSTANCES = tF, KF = !0), KF && HF.markAsUnprocesse … [truncated]
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L492-L512` → after: `L2059-L2103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R2059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L2059-L2103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/310.js#L2059-L2103) · [Before (L492-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/310.js#L492-L512)

```diff
-     function yC(CC) {
-       if (CC instanceof IDBRequest) return function(CC) {
-         const DC = new Promise(((DC, lC) => {
-           const oC = () => {
-               CC.removeEventListener("success", aC), CC.removeEventListener("error", PC)
-             },
-             aC = () => {
-               DC(yC(CC.result)), oC()
-             },
-             PC = () => {
-               lC(CC.error), oC()
-             };
-           CC.addEventListener("success", aC), CC.addEventListener("error", PC)
-         }));
-         return DC.then((DC => {
-           DC instanceof IDBCursor && LC.set(DC, CC)
- ... (5 more removed lines; see GitHub link above)
+     function AF(FF, jF, pF, oF) {
+       let vF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+         WF = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
+         tF = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
+       if (!jF._areAttributesDirty && jF._needNormals === jF._normals && jF._needUVs === jF._uvs) return !1;
+       jF._normals = jF._needNormals, jF._uvs = jF._needUVs, jF.NORMAL = jF._needNormals && FF.isVerticesDataPresent("normal"), jF._needNormals && FF.isVerticesDataPresent("tangent") && (jF.TANGENT = !0);
+       for (let HF = 1; HF <= 6; ++HF) jF["UV" + HF] = !!jF._needUVs && FF.isVerticesDataPresent(`uv${1===HF?"":HF}`);
+       if (pF) {
+         const pF = FF.useVertexColors && FF.isVerticesDataPresent("color");
+         jF.VERTEXCOLOR = pF, jF.VERTEXALPHA = FF.hasVertexAlpha && pF && WF
+       }
+       return FF.isVerticesDataPresent("instanceColor") && (FF.BKF || FF.hasThinInstances) && (jF.INSTANCESCOLOR = !0), oF && function(FF, jF) {
+         if (FF.useBones && FF.computeBonesUsingShaders && FF.skeleton) {
+           jF.NUM_BONE_INFLUENCERS = FF.numBoneInfluencers;
+           const pF = void 0 !== jF.BONETEXTURE;
+           if (FF.skeleton.isUsingTextureForMatrices && pF) jF.BONETEXTURE = !0;
+ ... (29 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L520-L553` → after: `L2107-L2109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R2107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L2107-L2109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/310.js#L2107-L2109) · [Before (L520-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/310.js#L520-L553)

```diff
-       if (!(CC instanceof IDBDatabase) || DC in CC || "string" !== typeof DC) return;
-       if (EC.get(DC)) return EC.get(DC);
-       const lC = DC.replace(/FromIndex$/, ""),
-         oC = DC !== lC,
-         aC = RC.includes(lC);
-       if (!(lC in (oC ? IDBIndex : IDBObjectStore).prototype) || !aC && !XC.includes(lC)) return;
-       const PC = async function(CC) {
-         const DC = this.transaction(CC, aC ? "readwrite" : "readonly");
-         let PC = DC.store;
-         for (var AC = arguments.length, KC = new Array(AC > 1 ? AC - 1 : 0), LC = 1; LC < AC; LC++) KC[LC - 1] = arguments[LC];
-         return oC && (PC = PC.index(KC.shift())), (await Promise.all([PC[lC](...KC), aC && DC.done]))[0]
-       };
-       return EC.set(DC, PC), PC
-     }
-     kC = (CC => ({
-       ...CC,
- ... (18 more removed lines; see GitHub link above)
+       if (FF.activeCamera) {
+         const pF = jF.MULTIVIEW;
+         jF.MULTIVIEW = null !== FF.activeCamera.outputRenderTarget && FF.activeCamera.outputRenderTarget.getViewCount() > 1, jF.MULTIVIEW != pF && jF.markAsUnprocessed()
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L615-L620` → after: `L2113-L2116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R2113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L2113-L2116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/310.js#L2113-L2116) · [Before (L615-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/310.js#L615-L620)

```diff
-     function lD(CC, DC) {
-       try {
-         CC.container.IH(DC)
-       } catch (lC) {
-         jC.debug(`Component ${DC.name} failed to register with FirebaseApp ${CC.name}`, lC)
-       }
+     function eF(FF, jF, pF) {
+       const HF = jF.ORDER_INDEPENDENT_TRANSPARENCY,
+         oF = jF.ORDER_INDEPENDENT_TRANSPARENCY_16BITS;
+       jF.ORDER_INDEPENDENT_TRANSPARENCY = FF.useOrderIndependentTransparency && pF, jF.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !FF.Gl().getCaps().textureFloatLinearFiltering, HF === jF.ORDER_INDEPENDENT_TRANSPARENCY && oF === jF.ORDER_INDEPENDENT_TRANSPARENCY_16BITS || jF.markAsU … [truncated]
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L623-L624` → after: `L2119-L2180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R2119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L2119-L2180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/310.js#L2119-L2180) · [Before (L623-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/310.js#L623-L624)

```diff
-     function oD(CC, DC) {
-       CC.container.addOrOverwriteComponent(DC)
+     function GF(FF, jF, pF) {
+       const HF = jF.PREPASS;
+       if (!jF._arePrePassDirty) return;
+       const oF = [{
+         type: 1,
+         define: "PREPASS_POSITION",
+         index: "PREPASS_POSITION_INDEX"
+       }, {
+         type: 9,
+         define: "PREPASS_LOCAL_POSITION",
+         index: "PREPASS_LOCAL_POSITION_INDEX"
+       }, {
+         type: 2,
+         define: "PREPASS_VELOCITY",
+         index: "PREPASS_VELOCITY_INDEX"
+       }, {
+ ... (46 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L627-L632` → after: `L2183-L2190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R2183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L2183-L2190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/310.js#L2183-L2190) · [Before (L627-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/310.js#L627-L632)

```diff
-     function aD(CC) {
-       const DC = CC.name;
-       if (DD.has(DC)) return jC.debug(`There were multiple attempts to register component ${DC}.`), !1;
-       DD.set(DC, CC);
-       for (const lC of CD.values()) lD(lC, CC);
-       return !0
+     function SF(FF, jF, pF, HF) {
+       let oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
+         vF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         WF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+         tF = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
+         KF = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
+         zF = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
+       oF && oF.push("Light" + FF), vF || (jF.push("vLightData" + FF, "vLightDiffuse" + FF, "vLightSpecular" + FF, "vLightDirection" + FF, "vLightWidth" + FF, "vLightHeight" + FF, "vLightFalloff" + FF, "vLightGround" + FF, "vSliceData" + FF, "vSliceRanges" + FF, "lightMatrix" + FF … [truncated]
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L635-L639` → after: `L2193-L2196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R2193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L2193-L2196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/310.js#L2193-L2196) · [Before (L635-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/310.js#L635-L639)

```diff
-     function PD(CC, DC) {
-       const lC = CC.container.getProvider("heartbeat").getImmediate({
-         optional: !0
-       });
-       return lC && lC.triggerHeartbeat(), CC.container.getProvider(DC)
+     function wF(FF, jF, pF) {
+       const HF = ["vReflectionMicrosurfaceInfos", "vReflectionDominantDirection", "reflectionMatrix", "vReflectionInfos", "vReflectionPosition", "vReflectionSize", "vReflectionColor", "vReflectionFilteringInfo"];
+       pF && HF.push("vSphericalX", "vSphericalY", "vSphericalZ", "vSphericalXX_ZZ", "vSphericalYY_ZZ", "vSphericalZZ", "vSphericalXY", "vSphericalYZ", "vSphericalZX", "vSphericalL00", "vSphericalL1_1", "vSphericalL10", "vSphericalL11", "vSphericalL2_2", "vSphericalL2_1", "vSpheri … [truncated]
+       jF.push("reflectionSampler", "reflectionSamplerLow", "reflectionSamplerHigh", "irradianceSampler", "icdfSampler")
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L642-L644` → after: `L2199-L2207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R2199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L2199-L2207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/310.js#L2199-L2207) · [Before (L642-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/310.js#L642-L644)

```diff
-     function AD(CC, DC) {
-       let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : NC;
-       PD(CC, DC).clearInstance(lC)
+     function cF(FF, jF, pF) {
+       let HF, oF, vF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
+         WF = null;
+       if (FF.uniformsNames) {
+         const tF = FF;
+         HF = tF.uniformsNames, oF = tF.uniformBuffersNames, jF = tF.samplers, pF = tF.defines, vF = tF.maxSimultaneousLights || 0, WF = tF.shaderLanguage ?? null
+       } else HF = FF, jF || (jF = []);
+       for (let tF = 0; tF < vF && pF["LIGHT" + tF]; tF++) SF(tF, HF, jF, pF["PROJECTEDLIGHTTEXTURE" + tF], oF, !1, pF["IESLIGHTTEXTURE" + tF], pF["CLUSTLIGHT" + tF], pF["RECTAREALIGHTEMISSIONTEXTURE" + tF], 1 === WF);
+       pF.NUM_MORPH_INFLUENCERS && (HF.push("morphTargetInfluences"), HF.push("morphTargetCount")), pF.BAKED_VERTEX_ANIMATION_TEXTURE && (HF.push("bakedVertexAnimationSettings"), HF.push("bakedVertexAnimationTextureSizeInverted"), HF.push("bakedVertexAnimationTime"), jF.push("bake … [truncated]
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L647-L648` → after: `L2210-L2216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R2210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L2210-L2216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/310.js#L2210-L2216) · [Before (L647-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/310.js#L647-L648)

```diff
-     function KD() {
-       DD.clear()
+     function uF(FF) {
+       let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+         pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+         HF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+         oF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+         vF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+       FF.addUniform("vReflectionInfos", 2), FF.addUniform("reflectionMatrix", 16), jF && FF.addUniform("vReflectionMicrosurfaceInfos", 3), pF && (FF.addUniform("vReflectionPosition", 3), FF.addUniform("vReflectionSize", 3)), HF && (FF.addUniform("vReflectionFilteringInfo", 2), FF … [truncated]
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L650-L666` → after: `L2218-L2228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R2218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L2218-L2228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/310.js#L2218-L2228) · [Before (L650-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/310.js#L650-L666)

```diff
-     const LD = {
-         "no-app": "No Firebase App '{$appName}' has been created - call initializeApp() first",
-         "bad-app-name": "Illegal App name: '{$appName}",
-         "duplicate-app": "Firebase App named '{$appName}' already exists with different options or config",
-         "app-deleted": "Firebase App named '{$appName}' already deleted",
-         "no-options": "Need to provide options, when not being deployed to hosting via source.",
-         "invalid-app-argument": "firebase.{$appName}() takes either no argument or a Firebase App instance.",
-         "invalid-log-argument": "First argument to `onLog` must be null or a function.",
-         "idb-open": "Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.",
-         "idb-get": "Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.",
-         "idb-set": "Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.",
-         "idb-delete": "Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}."
-       },
-       vD = new PC.f("app", "Firebase", LD);
-     class bD {
-       constructor(CC, DC, lC) {
- ... (1 more removed lines; see GitHub link above)
+   },
+   43129: (FF, jF, pF) => {
+     pF.d(jF, {
+       c: () => vF
+     });
+     var HF = pF(39410),
+       oF = pF(43073);
+     class vF extends oF.d {
+       constructor(FF, jF) {
+         let pF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+         super(FF, jF, void 0, arguments.length > 3 && void 0 !== arguments[3] && arguments[3]), this._normalMatrix = new HF.e, this._storeEffectOnSubMeshes = pF
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L668-L669` → after: `L2230-L2231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R2230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L2230-L2231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/310.js#L2230-L2231) · [Before (L668-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/310.js#L668-L669)

```diff
-       get automaticDataCollectionEnabled() {
-         return this.checkDestroyed(), this._automaticDataCollectionEnabled
+       getEffect() {
+         return this._storeEffectOnSubMeshes ? this._activeEffect : super.getEffect()
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L671-L672` → after: `L2233-L2234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R2233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L2233-L2234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/310.js#L2233-L2234) · [Before (L671-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/310.js#L671-L672)

```diff
-       set automaticDataCollectionEnabled(CC) {
-         this.checkDestroyed(), this._automaticDataCollectionEnabled = CC
+       isReady(FF, jF) {
+         return !!FF && (!this._storeEffectOnSubMeshes || (!FF.hY || 0 === FF.hY.length || this.isReadyForSubMesh(FF, FF.hY[0], jF)))
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L674-L675` → after: `L2236-L2238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R2236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L2236-L2238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/310.js#L2236-L2238) · [Before (L674-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/310.js#L674-L675)

```diff
-       get name() {
-         return this.checkDestroyed(), this._name
+       _isReadyForSubMesh(FF) {
+         const jF = FF.materialDefines;
+         return !(this.checkReadyOnEveryCall || !FF.effect || !jF || jF._renderId !== this.TE().getRenderId())
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L677-L678` → after: `L2240-L2241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R2240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L2240-L2241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/310.js#L2240-L2241) · [Before (L677-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/310.js#L677-L678)

```diff
-       get options() {
-         return this.checkDestroyed(), this._options
+       bindOnlyWorldMatrix(FF) {
+         this._activeEffect.setMatrix("world", FF)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L680-L681` → after: `L2243-L2244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R2243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L2243-L2244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/310.js#L2243-L2244) · [Before (L680-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/310.js#L680-L681)

```diff
-       get config() {
-         return this.checkDestroyed(), this._config
+       bindOnlyNormalMatrix(FF) {
+         this._activeEffect.setMatrix("normalMatrix", FF)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L683-L684` → after: `L2246-L2247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R2246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L2246-L2247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/310.js#L2246-L2247) · [Before (L683-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/310.js#L683-L684)

```diff
-       get container() {
-         return this._container
+       bind(FF, jF) {
+         jF && this.bindForSubMesh(FF, jF, jF.hY[0])
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L686-L687` → after: `L2249-L2252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R2249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L2249-L2252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/310.js#L2249-L2252) · [Before (L686-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/310.js#L686-L687)

```diff
-       get isDeleted() {
-         return this._isDeleted
+       _afterBind(FF) {
+         let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           pF = arguments.length > 2 ? arguments[2] : void 0;
+         super._afterBind(FF, jF, pF), this.TE()._cachedEffect = jF, pF ? pF._drawWrapper._forceRebindOnNextCall = !1 : this._drawWrapper._forceRebindOnNextCall = !1
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L689-L690` → after: `L2254-L2256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R2254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L2254-L2256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/310.js#L2254-L2256) · [Before (L689-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/310.js#L689-L690)

```diff
-       set isDeleted(CC) {
-         this._isDeleted = CC
+       _mustRebind(FF, jF, pF) {
+         let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
+         return pF._drawWrapper._forceRebindOnNextCall || FF.isCachedMaterialInvalid(this, jF, HF)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L692-L695` → after: `L2258-L2259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R2258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L2258-L2259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/310.js#L2258-L2259) · [Before (L692-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/310.js#L692-L695)

```diff
-       checkDestroyed() {
-         if (this.isDeleted) throw vD.create("app-deleted", {
-           appName: this._name
-         })
+       dispose(FF, jF, pF) {
+         this._activeEffect = void 0, super.dispose(FF, jF, pF)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L698` → after: `L2262-L2268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R2262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L2262-L2268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/310.js#L2262-L2268) · [Before (L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/310.js#L698)

```diff
-     const cD = "9.23.0";
+   },
+   43154: (FF, jF, pF) => {
+     pF.d(jF, {
+       e: () => vF,
+       i: () => oF
+     });
+     const HF = new WeakMap;
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L701-L717` → after: `L2271-L2273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R2271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L2271-L2273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/310.js#L2271-L2273) · [Before (L701-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/310.js#L701-L717)

```diff
-       let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-         lC = CC;
-       if ("object" !== typeof DC) {
-         DC = {
-           name: DC
-         }
-       }
-       const aC = Object.assign({
-           name: NC,
-           automaticDataCollectionEnabled: !1
-         }, DC),
-         AC = aC.name;
-       if ("string" !== typeof AC || !AC) throw vD.create("bad-app-name", {
-         appName: String(AC)
-       });
-       if (lC || (lC = (0, PC.F)()), !lC) throw vD.create("no-options");
- ... (1 more removed lines; see GitHub link above)
+       const jF = FF.getVertexBuffers();
+       if (!jF) return null;
+       let pF = HF.get(FF);
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L719-L722` → after: `L2275-L2295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R2275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L2275-L2295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/310.js#L2275-L2295) · [Before (L719-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/310.js#L719-L722)

```diff
-         if ((0, PC.A)(lC, KC.options) && (0, PC.A)(aC, KC.config)) return KC;
-         throw vD.create("duplicate-app", {
-           appName: AC
-         })
+         let FF = !1;
+         for (const HF in jF)
+           if (!pF.has(HF)) {
+             FF = !0;
+             break
+           } if (!FF) return pF
+       } else pF = new Map, HF.set(FF, pF);
+       for (const HF in jF) {
+         const FF = jF[HF];
+         if (FF) {
+           const jF = FF.byteOffset,
+             oF = FF.byteStride,
+             vF = FF.type,
+             WF = FF.normalized;
+           pF.set(HF, {
+             offset: jF,
+ ... (5 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L765-L876` → after: `L2301-L2304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R2301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L2301-L2304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/310.js#L2301-L2304) · [Before (L765-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/310.js#L765-L876)

```diff
-       if (null !== CC && "function" !== typeof CC) throw vD.create("invalid-log-argument");
-       (0, aC.i)(CC, DC)
-     }
- 
-     function XD(CC) {
-       (0, aC.h)(CC)
-     }
-     const RD = "firebase-heartbeat-store";
-     let ED = null;
- 
-     function xD() {
-       return ED || (ED = function(CC, DC) {
-         let {
-           blocked: lC,
-           upgrade: oC,
-           blocking: aC,
- ... (96 more removed lines; see GitHub link above)
+       jF.forEach(((jF, pF) => {
+         const HF = `vp_${pF}_info`;
+         FF.setFloat4(HF, jF.offset, jF.stride, jF.type, jF.normalized ? 1 : 0)
+       }))
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L878-L901` → after: `L2306-L2325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R2306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L2306-L2325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/310.js#L2306-L2325) · [Before (L878-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/310.js#L878-L901)

```diff
-     class SD {
-       constructor(CC) {
-         this.app = CC, this._canUseIndexedDBPromise = this.runIndexedDBEnvironmentCheck()
-       }
-       async runIndexedDBEnvironmentCheck() {
-         return !!(0, PC._)() && (0, PC.lb)().then((() => !0)).catch((() => !1))
-       }
-       async read() {
-         if (await this._canUseIndexedDBPromise) {
-           return await async function(CC) {
-             try {
-               const DC = await xD();
-               return await DC.transaction(RD).objectStore(RD).get(wD(CC))
-             } catch (DC) {
-               if (DC instanceof PC.i) jC.warn(DC.message);
-               else {
- ... (8 more removed lines; see GitHub link above)
+   },
+   43104: (FF, jF, pF) => {
+     pF.d(jF, {
+       e: () => tF,
+       f: () => KF
+     });
+     var HF = pF(42813),
+       oF = pF(39410),
+       vF = pF(42815);
+     let WF = (() => {
+       var FF;
+       let jF, pF, oF = [];
+       return FF = class {
+         static extractMinAndMaxIndexed(FF, jF, pF, HF, oF, vF) {
+           for (let WF = pF; WF < pF + HF; WF++) {
+             const pF = 3 * jF[WF],
+ ... (4 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L904-L925` → after: `L2328-L2334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R2328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L2328-L2334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/310.js#L2328-L2334) · [Before (L904-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/310.js#L904-L925)

```diff
-         return {
-           heartbeats: []
-         }
-       }
-       async overwrite(CC) {
-         var DC;
-         if (await this._canUseIndexedDBPromise) {
-           const lC = await this.read();
-           return nD(this.app, {
-             lastSentHeartbeatDate: null !== (DC = CC.lastSentHeartbeatDate) && void 0 !== DC ? DC : lC.lastSentHeartbeatDate,
-             heartbeats: CC.heartbeats
-           })
-         }
-       }
-       async add(CC) {
-         var DC;
- ... (6 more removed lines; see GitHub link above)
+         static extractMinAndMax(FF, jF, pF, HF, oF, vF) {
+           for (let WF = jF, tF = jF * HF; WF < jF + pF; WF++, tF += HF) {
+             const jF = FF[tF],
+               pF = FF[tF + 1],
+               HF = FF[tF + 2];
+             oF.minimizeInPlaceFromFloats(jF, pF, HF), vF.maximizeInPlaceFromFloats(jF, pF, HF)
+           }
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L930-L934` → after: `L2381-L2389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R2381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L2381-L2389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/310.js#L2381-L2389) · [Before (L930-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/310.js#L930-L934)

```diff
-     function BD(CC) {
-       return (0, PC.r)(JSON.stringify({
-         version: 2,
-         heartbeats: CC
-       })).length
+     function KF(FF, jF, pF) {
+       let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
+         vF = arguments.length > 4 ? arguments[4] : void 0;
+       const tF = new oF.q(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
+         KF = new oF.q(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
+       return vF || (vF = 3), WF.extractMinAndMax(FF, jF, pF, vF, tF, KF), HF && (tF.x -= tF.x * HF.x + HF.y, tF.y -= tF.y * HF.x + HF.y, tF.z -= tF.z * HF.x + HF.y, KF.x += KF.x * HF.x + HF.y, KF.y += KF.y * HF.x + HF.y, KF.z += KF.z * HF.x + HF.y), {
+         minimum: tF,
+         maximum: KF
+       }
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L939` → after: `L2392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R2392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L2392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/310.js#L2392) · [Before (L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/310.js#L939)

```diff
-   43043: (CC, DC, lC) => {
+   43078: (FF, jF, pF) => {
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L944` → after: `L2396-L2401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R2396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L2396-L2401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/310.js#L2396-L2401) · [Before (L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/310.js#L944)

```diff
-     var oC = lC(43045);
+     var HF, oF = pF(42944),
+       vF = pF(43086),
+       WF = pF(43092),
+       tF = pF(43104),
+       KF = pF(43106),
+       zF = pF(42697);
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L946-L950` → after: `L2403-L2445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R2403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L2403-L2445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/310.js#L2403-L2445) · [Before (L946-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/310.js#L946-L950)

```diff
-       constructor(CC, DC, lC) {
-         this.name = CC, this.instanceFactory = DC, this.type = lC, this.multipleInstances = !1, this.serviceProps = {}, this.instantiationMode = "LAZY", this.onInstanceCreated = null
-       }
-       setInstantiationMode(CC) {
-         return this.instantiationMode = CC, this
+       get materialDefines() {
+         const FF = this._mainDrawWrapperOverride ? this._mainDrawWrapperOverride.defines : this._getDrawWrapper()?.defines;
+         return "string" === typeof FF ? null : FF
+       }
+       set materialDefines(FF) {
+         (this._mainDrawWrapperOverride ?? this._getDrawWrapper(void 0, !0)).defines = FF
+       }
+       _getDrawWrapper(FF) {
+         let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         FF = FF ?? this._engine.currentRenderPassId;
+         let pF = this._drawWrappers[FF];
+         return !pF && jF && (this._drawWrappers[FF] = pF = new KF.b(this._mesh.TE().Gl())), pF
+       }
+       _removeDrawWrapper(FF) {
+         let jF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._drawWrappers[FF]?.dispose(jF), this._drawWrappers[FF] = void 0
+ ... (27 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L952-L953` → after: `L2447-L2448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R2447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L2447-L2448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/310.js#L2447-L2448) · [Before (L952-L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/310.js#L952-L953)

```diff
-       setMultipleInstances(CC) {
-         return this.multipleInstances = CC, this
+       static AddToMesh(FF, jF, pF, HF, oF, vF, WF) {
+         return new CF(FF, jF, pF, HF, oF, vF, WF, !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7])
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L955-L956` → after: `L2450-L2453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R2450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L2450-L2453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/310.js#L2450-L2453) · [Before (L955-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/310.js#L955-L956)

```diff
-       setServiceProps(CC) {
-         return this.serviceProps = CC, this
+       constructor(FF, jF, pF, HF, oF, vF, WF) {
+         let tF = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
+           KF = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8];
+         this.materialIndex = FF, this.verticesStart = jF, this.verticesCount = pF, this.indexStart = HF, this.indexCount = oF, this._mainDrawWrapperOverride = null, this._linesIndexCount = 0, this._linesIndexBuffer = null, this._lastColliderWorldVertices = null, this._lastCollide … [truncated]
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L958-L959` → after: `L2455-L2456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R2455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L2455-L2456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/310.js#L2455-L2456) · [Before (L958-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/310.js#L958-L959)

```diff
-       setInstanceCreatedCallback(CC) {
-         return this.onInstanceCreated = CC, this
+       get IsGlobal() {
+         return 0 === this.verticesStart && this.verticesCount === this._mesh.getTotalVertices() && 0 === this.indexStart && this.indexCount === this._mesh.getTotalIndices()
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L961-L1020` → after: `L2458-L2459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R2458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L2458-L2459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/310.js#L2458-L2459) · [Before (L961-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/310.js#L961-L1020)

```diff
-     }
-     const PC = "[DEFAULT]";
-     class AC {
-       constructor(CC, DC) {
-         this.name = CC, this.container = DC, this.component = null, this.instances = new Map, this.instancesDeferred = new Map, this.instancesOptions = new Map, this.onInitCallbacks = new Map
-       }
-       get(CC) {
-         const DC = this.normalizeInstanceIdentifier(CC);
-         if (!this.instancesDeferred.has(DC)) {
-           const CC = new oC.d;
-           if (this.instancesDeferred.set(DC, CC), this.isInitialized(DC) || this.shouldAutoInitialize()) try {
-             const lC = this.getOrInitializeService({
-               instanceIdentifier: DC
-             });
-             lC && CC.resolve(lC)
-           } catch (lC) {}
- ... (44 more removed lines; see GitHub link above)
+       KU() {
+         return this.IsGlobal || this._mesh.hasThinInstances ? this._mesh.KU() : this._boundingInfo
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L1022-L1024` → after: `L2461-L2462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R2461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L2461-L2462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/310.js#L2461-L2462) · [Before (L1022-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/310.js#L1022-L1024)

```diff
-       clearInstance() {
-         let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : PC;
-         this.instancesDeferred.delete(CC), this.instancesOptions.delete(CC), this.instances.delete(CC)
+       setBoundingInfo(FF) {
+         return this._boundingInfo = FF, this
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L1026-L1028` → after: `L2464-L2465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R2464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L2464-L2465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/310.js#L2464-L2465) · [Before (L1026-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/310.js#L1026-L1028)

```diff
-       async delete() {
-         const CC = Array.from(this.instances.values());
-         await Promise.all([...CC.filter((CC => "INTERNAL" in CC)).map((CC => CC.INTERNAL.delete())), ...CC.filter((CC => "_delete" in CC)).map((CC => CC._delete()))])
+       getMesh() {
+         return this._mesh
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L1030-L1031` → after: `L2467-L2468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R2467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L2467-L2468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/310.js#L2467-L2468) · [Before (L1030-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/310.js#L1030-L1031)

```diff
-       isComponentSet() {
-         return null != this.component
+       getRenderingMesh() {
+         return this._renderingMesh
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L1033-L1035` → after: `L2470-L2471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R2470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L2470-L2471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/310.js#L2470-L2471) · [Before (L1033-L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/310.js#L1033-L1035)

```diff
-       isInitialized() {
-         let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : PC;
-         return this.instances.has(CC)
+       getReplacementMesh() {
+         return this._mesh._internalAbstractMeshDataInfo._actAsRegularMesh ? this._mesh : null
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L1037-L1039` → after: `L2473-L2475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R2473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L2473-L2475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/310.js#L2473-L2475) · [Before (L1037-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/310.js#L1037-L1039)

```diff
-       getOptions() {
-         let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : PC;
-         return this.instancesOptions.get(CC) || {}
+       getEffectiveMesh() {
+         const FF = this._mesh._internalAbstractMeshDataInfo._actAsRegularMesh ? this._mesh : null;
+         return FF || this._renderingMesh
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L1041-L1053` → after: `L2477-L2483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R2477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L2477-L2483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/310.js#L2477-L2483) · [Before (L1041-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/310.js#L1041-L1053)

```diff
-       initialize() {
-         let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-         const {
-           options: DC = {}
-         } = CC, lC = this.normalizeInstanceIdentifier(CC.instanceIdentifier);
-         if (this.isInitialized(lC)) throw Error(`${this.name}(${lC}) has already been initialized`);
-         if (!this.isComponentSet()) throw Error(`Component ${this.name} has not been registered yet`);
-         const oC = this.getOrInitializeService({
-           instanceIdentifier: lC,
-           options: DC
-         });
-         for (const [aC, PC] of this.instancesDeferred.entries()) {
-           lC === this.normalizeInstanceIdentifier(aC) && PC.resolve(oC)
+       rl() {
+         let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+         const jF = this._renderingMesh.getMaterialForRenderPass(this._engine.currentRenderPassId) ?? this._renderingMesh.material;
+         if (!jF) return FF && this._mesh.TE()._hasDefaultMaterial ? this._mesh.TE().defaultMaterial : null;
+         if (this._isMultiMaterial(jF)) {
+           const FF = jF.getSubMaterial(this.materialIndex);
+           return this._currentMaterial !== FF && (this._currentMaterial = FF, this.resetDrawCache()), FF
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L1057-L1169` → after: `L2487-L2488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R2487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L2487-L2488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/310.js#L2487-L2488) · [Before (L1057-L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/310.js#L1057-L1169)

```diff
-       sc(CC, DC) {
-         var lC;
-         const oC = this.normalizeInstanceIdentifier(DC),
-           aC = null !== (lC = this.onInitCallbacks.get(oC)) && void 0 !== lC ? lC : new Set;
-         aC.add(CC), this.onInitCallbacks.set(oC, aC);
-         const PC = this.instances.get(oC);
-         return PC && CC(PC, oC), () => {
-           aC.delete(CC)
-         }
-       }
-       invokeOnInitCallbacks(CC, DC) {
-         const lC = this.onInitCallbacks.get(DC);
-         if (lC)
-           for (const aC of lC) try {
-             aC(CC, DC)
-           } catch (oC) {}
- ... (97 more removed lines; see GitHub link above)
+       _isMultiMaterial(FF) {
+         return void 0 !== FF.getSubMaterial
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L1171-L1176` → after: `L2490-L2554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R2490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L2490-L2554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/310.js#L2490-L2554) · [Before (L1171-L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/310.js#L1171-L1176)

```diff
-       set logHandler(CC) {
-         if ("function" !== typeof CC) throw new TypeError("Value assigned to `logHandler` must be a function");
-         this._logHandler = CC
-       }
-       get userLogHandler() {
-         return this._userLogHandler
+       refreshBoundingInfo() {
+         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+         if (this._lastColliderWorldVertices = null, this.IsGlobal || !this._renderingMesh || !this._renderingMesh.geometry) return this;
+         if (FF || (FF = this._renderingMesh.getVerticesData(oF.j.PositionKind)), !FF) return this._boundingInfo = this._mesh.KU(), this;
+         const jF = this._renderingMesh.DvF();
+         let pF;
+         if (0 === this.indexStart && this.indexCount === jF.length) {
+           const FF = this._renderingMesh.KU();
+           pF = {
+             minimum: FF.minimum.clone(),
+             maximum: FF.maximum.clone()
+           }
+         } else pF = (0, tF.e)(FF, jF, this.indexStart, this.indexCount, this._renderingMesh.geometry.boundingBias);
+         return this._boundingInfo ? this._boundingInfo.reConstruct(pF.minimum, pF.maximum) : this._boundingInfo = new WF.d(pF.minimum, pF.maximum), this
+       }
+       _checkCollision(FF) {
+ ... (49 more added lines; see GitHub link above)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L1178-L1179` → after: `L2556-L2564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R2556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L2556-L2564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/310.js#L2556-L2564) · [Before (L1178-L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/310.js#L1178-L1179)

```diff
-       set userLogHandler(CC) {
-         this._userLogHandler = CC
+       _intersectLines(FF, jF, pF, HF, oF) {
+         let WF = null;
+         for (let tF = this.indexStart; tF < this.indexStart + this.indexCount; tF += 2) {
+           const KF = jF[pF[tF]],
+             zF = jF[pF[tF + 1]],
+             CF = FF.intersectionSegment(KF, zF, HF);
+           if (!(CF < 0) && ((oF || !WF || CF < WF.distance) && (WF = new vF.b(null, null, CF), WF.faceId = tF / 2, oF))) break
+         }
+         return WF
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L1181-L1183` → after: `L2566-L2574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R2566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L2566-L2574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/310.js#L2566-L2574) · [Before (L1181-L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/310.js#L1181-L1183)

```diff
-       debug() {
-         for (var CC = arguments.length, DC = new Array(CC), lC = 0; lC < CC; lC++) DC[lC] = arguments[lC];
-         this._userLogHandler && this._userLogHandler(this, aC.DEBUG, ...DC), this._logHandler(this, aC.DEBUG, ...DC)
+       _intersectUnIndexedLines(FF, jF, pF, HF, oF) {
+         let WF = null;
+         for (let tF = this.verticesStart; tF < this.verticesStart + this.verticesCount; tF += 2) {
+           const pF = jF[tF],
+             KF = jF[tF + 1],
+             zF = FF.intersectionSegment(pF, KF, HF);
+           if (!(zF < 0) && ((oF || !WF || zF < WF.distance) && (WF = new vF.b(null, null, zF), WF.faceId = tF / 2, oF))) break
+         }
+         return WF
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L1185-L1187` → after: `L2576-L2599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R2576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L2576-L2599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/310.js#L2576-L2599) · [Before (L1185-L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/310.js#L1185-L1187)

```diff
-       log() {
-         for (var CC = arguments.length, DC = new Array(CC), lC = 0; lC < CC; lC++) DC[lC] = arguments[lC];
-         this._userLogHandler && this._userLogHandler(this, aC.VERBOSE, ...DC), this._logHandler(this, aC.VERBOSE, ...DC)
+       _intersectTriangles(FF, jF, pF, HF, oF, vF, WF) {
+         let tF = null,
+           KF = -1;
+         for (let zF = this.indexStart; zF < this.indexStart + this.indexCount - (3 - HF); zF += HF) {
+           KF++;
+           const HF = pF[zF],
+             CF = pF[zF + 1],
+             qF = pF[zF + 2];
+           if (oF && 4294967295 === qF) {
+             zF += 2;
+             continue
+           }
+           const gF = jF[HF],
+             iF = jF[CF],
+             lF = jF[qF];
+           if (!gF || !iF || !lF) continue;
+ ... (8 more added lines; see GitHub link above)
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L1189-L1191` → after: `L2601-L2614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R2601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L2601-L2614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/310.js#L2601-L2614) · [Before (L1189-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/310.js#L1189-L1191)

```diff
-       info() {
-         for (var CC = arguments.length, DC = new Array(CC), lC = 0; lC < CC; lC++) DC[lC] = arguments[lC];
-         this._userLogHandler && this._userLogHandler(this, aC.INFO, ...DC), this._logHandler(this, aC.INFO, ...DC)
+       _intersectUnIndexedTriangles(FF, jF, pF, HF, oF) {
+         let vF = null;
+         for (let WF = this.verticesStart; WF < this.verticesStart + this.verticesCount; WF += 3) {
+           const pF = jF[WF],
+             tF = jF[WF + 1],
+             KF = jF[WF + 2];
+           if (oF && !oF(pF, tF, KF, FF, -1, -1, -1)) continue;
+           const zF = FF.intersectsTriangle(pF, tF, KF);
+           if (zF) {
+             if (zF.distance < 0) continue;
+             if ((HF || !vF || zF.distance < vF.distance) && (vF = zF, vF.faceId = WF / 3, HF)) break
+           }
+         }
+         return vF
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L1193-L1195` → after: `L2616-L2617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R2616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L2616-L2617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/310.js#L2616-L2617) · [Before (L1193-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/310.js#L1193-L1195)

```diff
-       warn() {
-         for (var CC = arguments.length, DC = new Array(CC), lC = 0; lC < CC; lC++) DC[lC] = arguments[lC];
-         this._userLogHandler && this._userLogHandler(this, aC.WARN, ...DC), this._logHandler(this, aC.WARN, ...DC)
+       _rebuild() {
+         this._linesIndexBuffer && (this._linesIndexBuffer = null)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L1197-L1199` → after: `L2619-L2626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R2619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L2619-L2626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/310.js#L2619-L2626) · [Before (L1197-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/310.js#L1197-L1199)

```diff
-       error() {
-         for (var CC = arguments.length, DC = new Array(CC), lC = 0; lC < CC; lC++) DC[lC] = arguments[lC];
-         this._userLogHandler && this._userLogHandler(this, aC.ERROR, ...DC), this._logHandler(this, aC.ERROR, ...DC)
+       clone(FF, jF) {
+         const pF = new CF(this.materialIndex, this.verticesStart, this.verticesCount, this.indexStart, this.indexCount, FF, jF, !1);
+         if (!this.IsGlobal) {
+           const FF = this.KU();
+           if (!FF) return pF;
+           pF._boundingInfo = new WF.d(FF.minimum, FF.maximum)
+         }
+         return pF
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L1201-L1230` → after: `L2628-L2644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R2628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L2628-L2644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/310.js#L2628-L2644) · [Before (L1201-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/310.js#L1201-L1230)

```diff
-     }
- 
-     function bC(CC) {
-       oC.forEach((DC => {
-         DC.setLogLevel(CC)
-       }))
-     }
- 
-     function cC(CC, DC) {
-       for (const lC of oC) {
-         let oC = null;
-         DC && DC.level && (oC = PC[DC.level]), lC.userLogHandler = null === CC ? null : function(DC, lC) {
-           for (var PC = arguments.length, AC = new Array(PC > 2 ? PC - 2 : 0), KC = 2; KC < PC; KC++) AC[KC - 2] = arguments[KC];
-           const LC = AC.map((CC => {
-             if (null == CC) return null;
-             if ("string" === typeof CC) return CC;
- ... (14 more removed lines; see GitHub link above)
+       dispose() {
+         let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         this._linesIndexBuffer && (this._mesh.TE().Gl()._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null);
+         const jF = this._mesh.hY.indexOf(this);
+         this._mesh.hY.splice(jF, 1), this.resetDrawCache(void 0, FF)
+       }
+       getClassName() {
+         return "SubMesh"
+       }
+       static CreateFromIndices(FF, jF, pF, HF, oF) {
+         let vF = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
+           WF = Number.MAX_VALUE,
+           tF = -Number.MAX_VALUE;
+         const KF = (oF || HF).DvF();
+         for (let zF = jF; zF < jF + pF; zF++) {
+           const FF = KF[zF];
+ ... (1 more added lines; see GitHub link above)
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L1233` → after: `L2648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R2648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L2648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/310.js#L2648) · [Before (L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/310.js#L1233)

```diff
-     }
+     }(HF = CF.prototype).projectToRef ?? (HF.projectToRef = (0, zF.k)("SubMesh", "projectToRef"))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/311.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/311.js` (32 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L5-L18` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/311.js#L4-L6) · [Before (L5-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/311.js#L5-L18)

```diff
-   43054: (CC, DC, lC) => {
-     lC.r(DC), lC.d(DC, {
-       getAnalytics: () => fD,
-       getGoogleAnalyticsClientId: () => YD,
-       initializeAnalytics: () => GD,
-       isSupported: () => gD,
-       logEvent: () => ll,
-       setAnalyticsCollectionEnabled: () => Cl,
-       setConsent: () => ol,
-       setCurrentScreen: () => zD,
-       setDefaultEventParameters: () => Dl,
-       setUserId: () => ND,
-       setUserProperties: () => pD,
-       settings: () => WD
+   54988: (FF, jF, pF) => {
+     pF.d(jF, {
+       c: () => HF
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L20-L35` → after: `L8-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L8-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/311.js#L8-L26) · [Before (L20-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/311.js#L20-L35)

```diff
-     var oC = lC(43035),
-       aC = lC(43047),
-       PC = lC(43045),
-       AC = lC(43043);
-     let KC, LC;
-     const vC = new WeakMap,
-       bC = new WeakMap,
-       cC = new WeakMap,
-       hC = new WeakMap,
-       kC = new WeakMap;
-     let QC = {
-       get(CC, DC, lC) {
-         if (CC instanceof IDBTransaction) {
-           if ("done" === DC) return bC.get(CC);
-           if ("objectStoreNames" === DC) return CC.objectStoreNames || cC.get(CC);
-           if ("store" === DC) return lC.objectStoreNames[1] ? void 0 : lC.objectStore(lC.objectStoreNames[0])
+     class HF {}
+     HF.AUTOSAMPLERSUFFIX = "Sampler", HF.DISABLEUA = "#define DISABLE_UNIFORMITY_ANALYSIS", HF.ALPHA_DISABLE = 0, HF.ALPHA_ADD = 1, HF.ALPHA_COMBINE = 2, HF.ALPHA_SUBTRACT = 3, HF.ALPHA_MULTIPLY = 4, HF.ALPHA_MAXIMIZED = 5, HF.ALPHA_ONEONE = 6, HF.ALPHA_PREMULTIPLIED = 7, HF.ALPH … [truncated]
+   },
+   54969: (FF, jF, pF) => {
+     pF.d(jF, {
+       b: () => KF
+     });
+     var HF = pF(42813),
+       oF = pF(42815),
+       vF = pF(39410),
+       WF = pF(43046),
+       tF = pF(43017);
+     let KF = (() => {
+       var FF;
+       let jF, pF, KF, zF, CF = WF.d,
+         qF = [];
+ ... (3 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L37-L53` → after: `L28-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L28-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/311.js#L28-L185) · [Before (L37-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/311.js#L37-L53)

```diff
-         return iC(CC[DC])
-       },
-       set: (CC, DC, lC) => (CC[DC] = lC, !0),
-       has: (CC, DC) => CC instanceof IDBTransaction && ("done" === DC || "store" === DC) || DC in CC
-     };
- 
-     function rC(CC) {
-       return CC !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (LC || (LC = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(CC) ? function() {
-         for (var DC = arguments.length, lC = new Array(DC), oC = 0; oC < DC; oC++) lC[oC] = arguments[oC];
-         return CC.apply(XC(this), lC), iC(vC.get(this))
-       } : function() {
-         for (var DC = arguments.length, lC = new Array(DC), oC = 0; oC < DC; oC++) lC[oC] = arguments[oC];
-         return iC(CC.apply(XC(this), lC))
-       } : function(DC) {
-         for (var lC = arguments.length, oC = new Array(lC > 1 ? lC - 1 : 0), aC = 1; aC < lC; aC++) oC[aC - 1] = arguments[aC];
-         const PC = CC.call(XC(this), DC, ...oC);
- ... (1 more removed lines; see GitHub link above)
+         _setPosition(FF) {
+           this._position = FF
+         }
+         get position() {
+           return this._position
+         }
+         set position(FF) {
+           this._setPosition(FF)
+         }
+         _setDirection(FF) {
+           this._direction = FF
+         }
+         get direction() {
+           return this._direction
+         }
+         set direction(FF) {
+ ... (142 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L55-L213` → after: `L187-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L187-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/311.js#L187-L188) · [Before (L55-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/311.js#L55-L213)

```diff
-     }
- 
-     function yC(CC) {
-       return "function" === typeof CC ? rC(CC) : (CC instanceof IDBTransaction && function(CC) {
-         if (bC.has(CC)) return;
-         const DC = new Promise(((DC, lC) => {
-           const oC = () => {
-               CC.removeEventListener("complete", aC), CC.removeEventListener("error", PC), CC.removeEventListener("abort", PC)
-             },
-             aC = () => {
-               DC(), oC()
-             },
-             PC = () => {
-               lC(CC.error || new DOMException("AbortError", "AbortError")), oC()
-             };
-           CC.addEventListener("complete", aC), CC.addEventListener("error", PC), CC.addEventListener("abort", PC)
- ... (143 more removed lines; see GitHub link above)
+       update(FF) {
+         this.updateMipLevel(FF, 0)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L215-L385` → after: `L190-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/311.js#L190-L191) · [Before (L215-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/311.js#L215-L385)

```diff
-     }
- 
-     function VC(CC) {
-       return `${CC.appName}!${CC.appId}`
-     }
-     const HC = new Map;
- 
-     function WC(CC, DC) {
-       const lC = VC(CC);
-       mC(lC, DC),
-         function(CC, DC) {
-           const lC = GC();
-           lC && lC.postMessage({
-             key: CC,
-             fid: DC
-           });
- ... (155 more removed lines; see GitHub link above)
+       updateMipLevel(FF, jF) {
+         this._getEngine().updateRawTexture(this._texture, FF, this._texture.format, this._texture.invertY, null, this._texture.type, this._texture._useSRGBBuffer, jF), this._waitingForData = !1
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L387-L396` → after: `L193-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L193-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/311.js#L193-L196) · [Before (L387-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/311.js#L387-L396)

```diff
-     }
-     async function oD(CC) {
-       let DC = await aD(CC.appConfig);
-       for (; 1 === DC.registrationStatus;) await FC(100), DC = await aD(CC.appConfig);
-       if (0 === DC.registrationStatus) {
-         const {
-           installationEntry: DC,
-           registrationPromise: lC
-         } = await lD(CC);
-         return lC || DC
+       clone() {
+         if (!this._texture) return super.clone();
+         const FF = new oF(null, this.getSize().width, this.getSize().height, this.format, this.TE(), this._texture.generateMipMaps, this._invertY, this.samplingMode, this._texture.type, this._texture._creationFlags, this._useSRGBBuffer);
+         return FF._texture = this._texture, this._texture.incrementReferences(), FF
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L398-L432` → after: `L198-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/311.js#L198-L199) · [Before (L398-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/311.js#L398-L432)

```diff
-       return DC
-     }
- 
-     function aD(CC) {
-       return DD(CC, (CC => {
-         if (!CC) throw UC.create("installation-not-found");
-         return PD(CC)
-       }))
-     }
- 
-     function PD(CC) {
-       return 1 === (DC = CC).registrationStatus && DC.registrationTime + jC < Date.now() ? {
-         fid: CC.fid,
-         registrationStatus: 0
-       } : CC;
-       var DC
- ... (19 more removed lines; see GitHub link above)
+       isReady() {
+         return super.isReady() && !this._waitingForData
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L434-L447` → after: `L201-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L201-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/311.js#L201-L202) · [Before (L434-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/311.js#L434-L447)

```diff
-       const KC = {
-           installation: {
-             sdkVersion: SC,
-             appId: lC.appId
-           }
-         },
-         LC = {
-           method: "POST",
-           headers: PC,
-           body: JSON.stringify(KC)
-         },
-         vC = await tC((() => fetch(aC, LC)));
-       if (vC.ok) {
-         return MC(await vC.json())
+       static CreateLuminanceTexture(FF, jF, pF, HF) {
+         return new oF(FF, jF, pF, 1, HF, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L449-L599` → after: `L204-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L204-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/311.js#L204-L205) · [Before (L449-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/311.js#L449-L599)

```diff
-       throw await IC("Generate Auth Token", vC)
-     }
-     async function KD(CC) {
-       let DC, lC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       const oC = await DD(CC.appConfig, (oC => {
-         if (!vD(oC)) throw UC.create("not-registered");
-         const aC = oC.authToken;
-         if (!lC && function(CC) {
-             return 2 === CC.requestStatus && ! function(CC) {
-               const DC = Date.now();
-               return DC < CC.creationTime || CC.creationTime + CC.expiresIn < DC + sC
-             }(CC)
-           }(aC)) return oC;
-         if (1 === aC.requestStatus) return DC = async function(CC, DC) {
-           let lC = await LD(CC.appConfig);
-           for (; 1 === lC.authToken.requestStatus;) await FC(100), lC = await LD(CC.appConfig);
- ... (135 more removed lines; see GitHub link above)
+       static CreateLuminanceAlphaTexture(FF, jF, pF, HF) {
+         return new oF(FF, jF, pF, 2, HF, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L601-L675` → after: `L207-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L207-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/311.js#L207-L208) · [Before (L601-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/311.js#L601-L675)

```diff
-       return CC
-     }
- 
-     function xD(CC) {
-       return Promise.all(CC.map((CC => CC.catch((CC => CC)))))
-     }
- 
-     function nD(CC, DC) {
-       const lC = function(CC, DC) {
-           let lC;
-           return window.trustedTypes && (lC = window.trustedTypes.createPolicy(CC, DC)), lC
-         }("firebase-js-sdk-policy", {
-           createScriptURL: ED
-         }),
-         oC = document.createElement("script"),
-         aC = `${yD}?l=${CC}&id=${DC}`;
- ... (59 more removed lines; see GitHub link above)
+       static CreateAlphaTexture(FF, jF, pF, HF) {
+         return new oF(FF, jF, pF, 0, HF, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L677-L682` → after: `L210-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L210-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/311.js#L210-L211) · [Before (L677-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/311.js#L677-L682)

```diff
-     }
-     const uD = new class {
-       constructor() {
-         let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-           DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
-         this.throttleMetadata = CC, this.intervalMillis = DC
+       static CreateRGBTexture(FF, jF, pF, HF) {
+         return new oF(FF, jF, pF, 4, HF, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arg … [truncated]
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L684-L685` → after: `L213-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L213-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/311.js#L213-L214) · [Before (L684-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/311.js#L684-L685)

```diff
-       getThrottleMetadata(CC) {
-         return this.throttleMetadata[CC]
+       static CreateRGBATexture(FF, jF, pF, HF) {
+         return new oF(FF, jF, pF, 5, HF, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arg … [truncated]
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L687-L688` → after: `L216-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L216-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/311.js#L216-L217) · [Before (L687-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/311.js#L687-L688)

```diff
-       setThrottleMetadata(CC, DC) {
-         this.throttleMetadata[CC] = DC
+       static CreateRGBAStorageTexture(FF, jF, pF, HF) {
+         return new oF(FF, jF, pF, 5, HF, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arg … [truncated]
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L690-L691` → after: `L219-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L219-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/311.js#L219-L223) · [Before (L690-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/311.js#L690-L691)

```diff
-       deleteThrottleMetadata(CC) {
-         delete this.throttleMetadata[CC]
+       static CreateRTexture(FF, jF, pF, vF) {
+         let WF = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
+           tF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+           KF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : HF.g.TRILINEAR_SAMPLINGMODE;
+         return new oF(FF, jF, pF, 6, vF, WF, tF, KF, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L693-L715` → after: `L225-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L225-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/311.js#L225-L229) · [Before (L693-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/311.js#L693-L715)

```diff
-     };
- 
-     function jD(CC) {
-       return new Headers({
-         Accept: "application/json",
-         "x-goog-api-key": CC
-       })
-     }
-     async function SD(CC) {
-       let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uD,
-         lC = arguments.length > 2 ? arguments[2] : void 0;
-       const {
-         appId: oC,
-         apiKey: aC,
-         measurementId: PC
-       } = CC.options;
- ... (7 more removed lines; see GitHub link above)
+       static CreateRStorageTexture(FF, jF, pF, vF) {
+         let WF = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
+           tF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+           KF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : HF.g.TRILINEAR_SAMPLINGMODE;
+         return new oF(FF, jF, pF, 6, vF, WF, tF, KF, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1, 1)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L730-L758` → after: `L232-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L232-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/311.js#L232-L261) · [Before (L730-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/311.js#L730-L758)

```diff
-     async function BD(CC, DC, lC) {
-       let {
-         throttleEndTimeMillis: oC,
-         backoffCount: aC
-       } = DC, AC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : uD;
-       var KC;
-       const {
-         appId: LC,
-         measurementId: vC
-       } = CC;
-       try {
-         await
-         function(CC, DC) {
-           return new Promise(((lC, oC) => {
-             const aC = Math.max(DC - Date.now(), 0),
-               PC = setTimeout(lC, aC);
- ... (13 more removed lines; see GitHub link above)
+   },
+   55021: (FF, jF, pF) => {
+     pF.d(jF, {
+       d: () => HF.d
+     });
+     var HF = pF(43213);
+     (0, HF.f)()
+   },
+   54971: (FF, jF, pF) => {
+     pF.d(jF, {
+       c: () => HF.b
+     });
+     var HF = pF(43232);
+     (0, HF.c)()
+   },
+   43232: (FF, jF, pF) => {
+ ... (14 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L760-L793` → after: `L263-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L263-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/311.js#L263-L280) · [Before (L760-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/311.js#L760-L793)

```diff
-       try {
-         const DC = await async function(CC) {
-           var DC;
-           const {
-             appId: lC,
-             apiKey: oC
-           } = CC, aC = {
-             method: "GET",
-             headers: jD(oC)
-           }, PC = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", lC), AC = await fetch(PC, aC);
-           if (200 !== AC.status && 304 !== AC.status) {
-             let CC = "";
-             try {
-               const lC = await AC.json();
-               (null === (DC = lC.error) || void 0 === DC ? void 0 : DC.message) && (CC = lC.error.message)
-             } catch (KC) {}
- ... (18 more removed lines; see GitHub link above)
+       constructor(FF) {
+         let jF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
+           HF = arguments.length > 5 ? arguments[5] : void 0,
+           oF = arguments.length > 6 ? arguments[6] : void 0,
+           tF = arguments.length > 7 ? arguments[7] : void 0;
+         super(FF, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, jF, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = HF, this.useVertexAlpha = oF, this.color = new  … [truncated]
+         const KF = {
+           attributes: [WF.j.PositionKind],
+           uniforms: ["world", "viewProjection"],
+           needAlphaBlending: !0,
+           defines: [],
+           useClipPlane: null,
+           shaderLanguage: 0
+         };
+         if (this.useVertexAlpha ? KF.defines.push("#define VERTEXALPHA") : KF.needAlphaBlending = !1, this.useVertexColor ? (KF.defines.push("#define VERTEXCOLOR"), KF.attributes.push(WF.j.ColorKind)) : (KF.uniforms.push("color"), this._color4 = new vF.h), tF) this.material = tF;
+         else {
+ ... (2 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L795` → after: `L282-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L282-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/311.js#L282-L283) · [Before (L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/311.js#L795)

```diff
-           throw bC
+           const FF = new CF.t("colorShader", this.TE(), "color", KF, !1);
+           FF.doNotSerialize = !0, this._ownsMaterial = !0, this._setInternalMaterial(FF)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L804-L807` → after: `L286-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L286-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/311.js#L286-L287) · [Before (L804-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/311.js#L804-L807)

```diff
-     }
-     class sD {
-       constructor() {
-         this.listeners = []
+       getClassName() {
+         return "LinesMesh"
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L809-L810` → after: `L289-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L289-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/311.js#L289-L290) · [Before (L809-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/311.js#L809-L810)

```diff
-       addEventListener(CC) {
-         this.listeners.push(CC)
+       get material() {
+         return this._internalAbstractMeshDataInfo._material
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L812-L813` → after: `L292-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L292-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/311.js#L292-L296) · [Before (L812-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/311.js#L812-L813)

```diff
-       abort() {
-         this.listeners.forEach((CC => CC()))
+       set material(FF) {
+         const jF = this.material;
+         if (jF === FF) return;
+         const pF = jF && this._ownsMaterial;
+         this._ownsMaterial = !1, this._setInternalMaterial(FF), pF && jF?.dispose()
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L815-L855` → after: `L298-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L298-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/311.js#L298-L299) · [Before (L815-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/311.js#L815-L855)

```diff
-     }
-     let ZD, UD;
- 
-     function TD(CC) {
-       UD = CC
-     }
- 
-     function dD(CC) {
-       ZD = CC
-     }
-     async function MD(CC, DC, lC, oC, aC, AC, KC) {
-       var LC;
-       const vC = SD(CC);
-       vC.then((DC => {
-         lC[DC.measurementId] = DC.appId, CC.options.measurementId && DC.measurementId !== CC.options.measurementId && iD.warn(`The measurement ID in the local Firebase config (${CC.options.measurementId}) does not match the measurement ID fetched from the server (${DC.measurement … [truncated]
-       })).catch((CC => iD.error(CC))), DC.push(vC);
- ... (25 more removed lines; see GitHub link above)
+       _setInternalMaterial(FF) {
+         this._setMaterial(FF), this.material && (this.material.fillMode = zF.d.LineListDrawMode, this.material.disableLighting = !0)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L857-L858` → after: `L301-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L301-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/311.js#L301-L302) · [Before (L857-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/311.js#L857-L858)

```diff
-       _delete() {
-         return delete eD[this.app.options.appId], Promise.resolve()
+       get checkCollisions() {
+         return !1
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L860-L881` → after: `L304-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L304-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/311.js#L304-L314) · [Before (L860-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/311.js#L860-L881)

```diff
-     }
-     let eD = {},
-       qD = [];
-     const tD = {};
-     let FD, JD, OD = "dataLayer",
-       VD = "gtag",
-       HD = !1;
- 
-     function WD(CC) {
-       if (HD) throw RD.create("already-initialized");
-       CC.dataLayerName && (OD = CC.dataLayerName), CC.gtagName && (VD = CC.gtagName)
-     }
- 
-     function mD(CC, DC, lC) {
-       ! function() {
-         const CC = [];
- ... (6 more removed lines; see GitHub link above)
+       set checkCollisions(FF) {}
+       _bind(FF, jF) {
+         if (!this._geometry) return this;
+         const pF = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
+         if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(jF, pF) : this._geometry._bind(jF, pF, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMate … [truncated]
+           const {
+             r: FF,
+             g: jF,
+             b: pF
+           } = this.color;
+           this._color4.set(FF, jF, pF, this.alpha), this.material.setColor4("color", this._color4)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L883-L888` → after: `L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/311.js#L316) · [Before (L883-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/311.js#L883-L888)

```diff
-       }();
-       const oC = CC.options.appId;
-       if (!oC) throw RD.create("no-app-id");
-       if (!CC.options.apiKey) {
-         if (!CC.options.measurementId) throw RD.create("no-api-key");
-         iD.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${CC.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
+         return this
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L890-L911` → after: `L318-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L318-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/311.js#L318-L321) · [Before (L890-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/311.js#L890-L911)

```diff
-       if (null != eD[oC]) throw RD.create("already-exists", {
-         id: oC
-       });
-       if (!HD) {
-         ! function(CC) {
-           let DC = [];
-           Array.isArray(window[CC]) ? DC = window[CC] : window[CC] = DC
-         }(OD);
-         const {
-           wrappedGtag: CC,
-           gtagCore: DC
-         } = function(CC, DC, lC, oC, aC) {
-           let PC = function() {
-             for (var CC = arguments.length, DC = new Array(CC), lC = 0; lC < CC; lC++) DC[lC] = arguments[lC];
-             window[oC].push(arguments)
-           };
- ... (6 more removed lines; see GitHub link above)
+       _draw(FF, jF, pF) {
+         if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
+         const HF = this.TE().Gl();
+         return this._unIndexed ? HF.drawArraysType(zF.d.LineListDrawMode, FF.verticesStart, FF.verticesCount, pF) : HF.drawElementsType(zF.d.LineListDrawMode, FF.indexStart, FF.indexCount, pF), this
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L913-L930` → after: `L323-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L323-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/311.js#L323-L325) · [Before (L913-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/311.js#L913-L930)

```diff
-       eD[oC] = MD(CC, qD, tD, DC, FD, OD, lC);
-       return new ID(CC)
-     }
- 
-     function fD() {
-       let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, oC.x)();
-       CC = (0, PC.O)(CC);
-       const DC = (0, oC.p)(CC, rD);
-       return DC.isInitialized() ? DC.getImmediate() : GD(CC)
-     }
- 
-     function GD(CC) {
-       let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const lC = (0, oC.p)(CC, rD);
-       if (lC.isInitialized()) {
-         const CC = lC.getImmediate();
- ... (2 more removed lines; see GitHub link above)
+       dispose(FF) {
+         let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || jF) && this.material?.dispose(!1, !1, !0), super.dispose(FF)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L932-L943` → after: `L327-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L327-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/311.js#L327-L334) · [Before (L932-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/311.js#L932-L943)

```diff
-       return lC.initialize({
-         options: DC
-       })
-     }
-     async function gD() {
-       if ((0, PC.R)()) return !1;
-       if (!(0, PC.m)()) return !1;
-       if (!(0, PC._)()) return !1;
-       try {
-         return await (0, PC.lb)()
-       } catch (CC) {
-         return !1
+       clone(FF) {
+         let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           pF = arguments.length > 2 ? arguments[2] : void 0;
+         if (jF && void 0 === jF._addToSceneRootNodes) {
+           const pF = jF;
+           return pF.source = this, new gF(FF, this.TE(), pF.parent, pF.source, pF.doNotCloneChildren)
+         }
+         return new gF(FF, this.TE(), jF, this, pF)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L945-L986` → after: `L336-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L336-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/311.js#L336-L340) · [Before (L945-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/311.js#L945-L986)

```diff
-     }
- 
-     function zD(CC, DC, lC) {
-       CC = (0, PC.O)(CC), async function(CC, DC, lC, oC) {
-         if (oC && oC.global) return CC("set", {
-           screen_name: lC
-         }), Promise.resolve();
-         CC("config", await DC, {
-           update: !0,
-           screen_name: lC
-         })
-       }(JD, eD[CC.app.options.appId], DC, lC).catch((CC => iD.error(CC)))
-     }
-     async function YD(CC) {
-       return CC = (0, PC.O)(CC), async function(CC, DC) {
-         const lC = await DC;
- ... (26 more removed lines; see GitHub link above)
+       createInstance(FF) {
+         const jF = new iF(FF, this);
+         if (this.vU) {
+           jF.vU = {};
+           for (const FF in this.vU) jF.vU[FF] = this.vU[FF]
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L988-L1003` → after: `L342-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L342-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/311.js#L342-L350) · [Before (L988-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/311.js#L988-L1003)

```diff
-         CC("config", await DC, {
-           update: !0,
-           user_properties: lC
-         })
-       }(JD, eD[CC.app.options.appId], DC, lC).catch((CC => iD.error(CC)))
-     }
- 
-     function Cl(CC, DC) {
-       CC = (0, PC.O)(CC), async function(CC, DC) {
-         const lC = await CC;
-         window[`ga-disable-${lC}`] = !DC
-       }(eD[CC.app.options.appId], DC).catch((CC => iD.error(CC)))
-     }
- 
-     function Dl(CC) {
-       JD ? JD("set", CC) : dD(CC)
+         return jF
+       }
+       serialize(FF) {
+         super.serialize(FF), FF.color = this.color.RvF(), FF.alpha = this.alpha
+       }
+       static Parse(FF, jF) {
+         const pF = new gF(FF.name, jF);
+         return pF.color = vF.e.FromArray(FF.color), pF.alpha = FF.alpha, pF
+       }
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L1005-L1015` → after: `L352-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L352-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/311.js#L352-L359) · [Before (L1005-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/311.js#L1005-L1015)

```diff
- 
-     function ll(CC, DC, lC, oC) {
-       CC = (0, PC.O)(CC), async function(CC, DC, lC, oC, aC) {
-         if (aC && aC.global) CC("event", lC, oC);
-         else {
-           const aC = await DC;
-           CC("event", lC, Object.assign(Object.assign({}, oC), {
-             send_to: aC
-           }))
-         }
-       }(JD, eD[CC.app.options.appId], DC, lC, oC).catch((CC => iD.error(CC)))
+     gF.ForceGLSL = !1;
+     class iF extends KF.b {
+       constructor(FF, jF) {
+         super(FF, jF), this.intersectionThreshold = jF.intersectionThreshold
+       }
+       getClassName() {
+         return "InstancedLinesMesh"
+       }
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L1018-L1039` → after: `L363-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L363-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/311.js#L363-L365) · [Before (L1018-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/311.js#L1018-L1039)

```diff
-     function ol(CC) {
-       JD ? JD("consent", "update", CC) : TD(CC)
-     }
-     const al = "@firebase/analytics",
-       Pl = "0.10.0";
-     (0, oC.q)(new AC.e(rD, ((CC, DC) => {
-       let {
-         options: lC
-       } = DC;
-       return mD(CC.getProvider("app").getImmediate(), CC.getProvider("installations-internal").getImmediate(), lC)
-     }), "PUBLIC")), (0, oC.q)(new AC.e("analytics-internal", (function(CC) {
-       try {
-         const DC = CC.getProvider(rD).getImmediate();
-         return {
-           logEvent: (CC, lC, oC) => ll(DC, CC, lC, oC)
-         }
- ... (6 more removed lines; see GitHub link above)
+     function sF() {
+       lF || (lF = !0, tF.b._LinesMeshParser = (FF, jF) => gF.Parse(FF, jF))
+     }(HF = gF.prototype).enableEdgesRendering ?? (HF.enableEdgesRendering = (0, qF.k)("LinesMesh", "enableEdgesRendering")), (oF = iF.prototype).enableEdgesRendering ?? (oF.enableEdgesRendering = (0, qF.k)("InstancedLinesMesh", "enableEdgesRendering"))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/312.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/312.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L5-L3926` → after: `L4-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L4-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/312.js#L4-L239) · [Before (L5-L3926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/312.js#L5-L3926)

```diff
-     43056: (CC, DC, lC) => {
-         lC.r(DC), lC.d(DC, {
-           ActionCodeOperation: () => hC,
-           ActionCodeURL: () => YD,
-           AuthCredential: () => tD,
-           AuthErrorCodes: () => iC,
-           EmailAuthCredential: () => mD,
-           EmailAuthProvider: () => pD,
-           FacebookAuthProvider: () => ol,
-           FactorId: () => LC,
-           GithubAuthProvider: () => Pl,
-           GoogleAuthProvider: () => al,
-           OAuthCredential: () => GD,
-           OAuthProvider: () => ll,
-           OperationType: () => cC,
-           PhoneAuthCredential: () => zD,
- ... (3906 more removed lines; see GitHub link above)
+   43242: (FF, jF, pF) => {
+     pF.d(jF, {
+       d: () => OF,
+       h: () => hF,
+       k: () => RF,
+       o: () => DF,
+       r: () => JF,
+       t: () => yF
+     });
+     var HF = pF(42835),
+       oF = pF(42907),
+       vF = pF(39410),
+       WF = pF(42944),
+       tF = pF(43248),
+       KF = pF(43131),
+       zF = pF(42860),
+ ... (220 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L3928-L3952` → after: `L241-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L241-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/312.js#L241-L354) · [Before (L3928-L3952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/312.js#L3928-L3952)

```diff
-           Va = new Map([
-             ["identitytoolkit.googleapis.com", "p"],
-             ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
-             ["test-identitytoolkit.sandbox.googleapis.com", "t"]
-           ]);
- 
-         function Ha(CC) {
-           const DC = CC.config;
-           jC(DC.authDomain, CC, "auth-domain-config-required");
-           const lC = DC.emulator ? dC(DC, "emulator/auth/iframe") : `https://${CC.config.authDomain}/__/auth/iframe`,
-             PC = {
-               apiKey: DC.apiKey,
-               appName: CC.name,
-               v: aC.c
-             },
-             AC = Va.get(CC.config.apiHost);
- ... (9 more removed lines; see GitHub link above)
+           shaderLanguage: this._options.shaderLanguage,
+           extraInitializationsAsync: this._options.extraInitializationsAsync
+         }, tF), HF ? pF.setEffect(mF, QF, this._materialContext) : OF && OF.setEffect(mF, QF), this._onEffectCreatedObservable && (ZF.effect = mF, ZF.subMesh = pF ?? FF?.hY[0] ?? null, this._onEffectCreatedObservable.notifyObservers(ZF))), OF._wasPreviouslyUsingInstances = !!jF,  … [truncated]
+       }
+       bindOnlyWorldMatrix(FF, jF) {
+         const pF = jF ?? this.getEffect();
+         if (!pF) return;
+         const HF = this._options.uniforms; - 1 !== HF.indexOf("world") && pF.setMatrix("world", FF);
+         const oF = this.TE(); - 1 !== HF.indexOf("worldView") && (FF.multiplyToRef(oF.getViewMatrix(), this._cachedWorldViewMatrix), pF.setMatrix("worldView", this._cachedWorldViewMatrix)), -1 !== HF.indexOf("worldViewProjection") && (FF.multiplyToRef(oF.getTransformMatrix(), thi … [truncated]
+       }
+       bindForSubMesh(FF, jF, pF) {
+         this.bind(FF, jF, pF._drawWrapperOverride?.effect, pF)
+       }
+       bind(FF, jF, pF, HF) {
+         const oF = HF && this._storeEffectOnSubMeshes,
+           vF = pF ?? (oF ? HF.effect : this.getEffect());
+ ... (98 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L3954-L4026` → after: `L356-L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L356-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/312.js#L356-L573) · [Before (L3954-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/312.js#L3954-L4026)

```diff
-         class ma {
-           constructor(CC) {
-             this.window = CC, this.associatedEvent = null
-           }
-           close() {
-             if (this.window) try {
-               this.window.close()
-             } catch (CC) {}
-           }
-         }
- 
-         function fa(CC, DC, lC) {
-           let aC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
-             PC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
-           const AC = Math.max((window.screen.availHeight - PC) / 2, 0).toString(),
-             KC = Math.max((window.screen.availWidth - aC) / 2, 0).toString();
- ... (57 more removed lines; see GitHub link above)
+         const pF = Object.keys(this._options);
+         for (const HF of pF) {
+           const FF = this._options[HF];
+           Array.isArray(FF) && (this._options[HF] = FF.slice(0))
+         }
+         this.stencil.copyTo(jF.stencil);
+         for (const HF in this._textures) jF.setTexture(HF, this._textures[HF]);
+         for (const HF in this._internalTextures) jF.setInternalTexture(HF, this._internalTextures[HF]);
+         for (const HF in this._textureArrays) jF.setTextureArray(HF, this._textureArrays[HF]);
+         for (const HF in this._externalTextures) jF.setExternalTexture(HF, this._externalTextures[HF]);
+         for (const HF in this._ints) jF.setInt(HF, this._ints[HF]);
+         for (const HF in this._uints) jF.setUInt(HF, this._uints[HF]);
+         for (const HF in this._floats) jF.setFloat(HF, this._floats[HF]);
+         for (const HF in this._floatsArrays) jF.setFloats(HF, this._floatsArrays[HF]);
+         for (const HF in this._colors3) jF.setColor3(HF, this._colors3[HF]);
+         for (const HF in this._colors3Arrays) jF._colors3Arrays[HF] = this._colors3Arrays[HF];
+ ... (202 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/313.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/313.js` (88 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207)

#### 1. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4-L143` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L4-L6) · [Before (L4-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L4-L143)

```diff
-   43104: (CC, DC, lC) => {
-     lC.d(DC, {
-       $c: () => yC,
-       $f: () => El,
-       Ab: () => aC,
-       Ac: () => GD,
-       B: () => fD,
-       Bb: () => iC,
-       C: () => hC,
-       Cc: () => oD,
-       Cd: () => mD,
-       Ce: () => ml,
-       Dc: () => cD,
-       Df: () => pl,
-       F: () => aD,
-       Fb: () => XD,
- ... (124 more removed lines; see GitHub link above)
+   43258: (FF, jF, pF) => {
+     pF.r(jF), pF.d(jF, {
+       default: () => Tp
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L145-L799` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L8-L12) · [Before (L145-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L145-L799)

```diff
-     const oC = -2147483648,
-       aC = 12,
-       PC = 12,
-       AC = 4095,
-       KC = {
-         Lifeform: 1,
-         Throwable: 2,
-         Mesh: 3,
-         Audio: 4,
-         Item: 5
-       },
-       LC = {
-         Alive: 1,
-         Crouching: 2,
-         OnGround: 4,
-         InFluid: 8,
- ... (639 more removed lines; see GitHub link above)
+     var HF = pF(51),
+       oF = pF(1233),
+       vF = pF.n(oF);
+     const WF = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
+       tF = 3e3;
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L801-L855` → after: `L14-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L14-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L14-L23) · [Before (L801-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L801-L855)

```diff
-     function Ll(CC, DC, lC, oC, aC) {
-       var PC, AC, KC, LC, vC, bC, cC, hC, kC, QC, rC, yC, iC, XC, RC, EC, xC, nC, wC, uC, jC, SC, BC, sC, ZC;
-       switch (CC) {
-         case 32:
-           return 4 === oC && (null === (PC = aC.tickEnd) || void 0 === PC || PC.call(aC, iD.jc(DC, lC)), !0);
-         case 33:
-           return 12 === oC && (null === (AC = aC.entitySpawned) || void 0 === AC || AC.call(aC, XD.serverId(DC, lC), XD.index(DC, lC), XD.kind(DC, lC)), !0);
-         case 34:
-           return 12 === oC && (null === (KC = aC.entityDespawned) || void 0 === KC || KC.call(aC, XD.serverId(DC, lC), XD.index(DC, lC), XD.kind(DC, lC)), !0);
-         case 39:
-           return !(oC < 20) && (null === (LC = aC.changeBlockFail) || void 0 === LC || LC.call(aC, RD.pos(DC, lC, 0), RD.pos(DC, lC, 1), RD.pos(DC, lC, 2), RD.actual(DC, lC), RD.dataLen(DC, lC), lC + 20, oC - 20), !0);
-         case 46:
-           return 0 === oC && (null === (vC = aC.changeBlockFailEnd) || void 0 === vC || vC.call(aC), !0);
-         case 48:
-           return 20 === oC && (null === (bC = aC.inventoryEvent) || void 0 === bC || bC.call(aC, ED.what(DC, lC), ED.value(DC, lC), ED.pos(DC, lC, 0), ED.pos(DC, lC, 1), ED.pos(DC, lC, 2), ED.block(DC, lC)), !0);
-         case 49:
- ... (39 more removed lines; see GitHub link above)
+     function KF(FF) {
+       return FF.down && FF.inPlay && !FF.bound
+     }
+ 
+     function zF(FF, jF) {
+       let pF = 0,
+         HF = FF.length;
+       for (; pF < HF;) {
+         const oF = pF + HF >> 1;
+         FF[oF].atMs <= jF ? pF = oF + 1 : HF = oF
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L915` → after: `L29-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L29-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L29-L33) · [Before (L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L915)

```diff
-       return bl.buffer !== CC.buffer && (bl = new Uint8Array(CC.buffer)), bl
+       let {
+         code: jF,
+         unbound: pF
+       } = FF;
+       return `${jF}:${pF}`
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L918-L921` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L36-L37) · [Before (L918-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L918-L921)

```diff
-     function hl(CC, DC, lC) {
-       const oC = CC.rc(66, DC, 4);
-       if (oC < 0) return !1;
-       return CC.view.setUint8(oC + 0, lC), !0
+     function qF(FF, jF) {
+       return jF[1] - FF[1] || (FF[0] < jF[0] ? -1 : 1)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L924-L927` → after: `L74-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L74-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L74-L79) · [Before (L924-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L924-L927)

```diff
-     function kl(CC, DC, lC) {
-       const oC = CC.rc(67, DC, 4);
-       if (oC < 0) return !1;
-       return CC.view.setUint32(oC + 0, lC, !0), !0
+     function iF(FF) {
+       var jF;
+       const pF = gF[FF];
+       if (void 0 !== pF) return pF;
+       const HF = null !== (jF = /^(?:Key|Digit)(.)$/.exec(FF)) && void 0 !== jF ? jF : /^Numpad(.+)$/.exec(FF);
+       return null !== HF ? FF.startsWith("Numpad") ? `Num ${HF[1]}` : HF[1] : FF
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L930-L933` → after: `L86-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L86-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L86-L91) · [Before (L930-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L930-L933)

```diff
-     function Ql(CC, DC, lC) {
-       const oC = CC.rc(68, DC, 4);
-       if (oC < 0) return !1;
-       return CC.view.setUint8(oC + 0, lC), !0
+     function JF(FF) {
+       const jF = Math.max(0, Math.floor(FF / 1e3)),
+         pF = Math.floor(jF / 3600),
+         HF = Math.floor(jF % 3600 / 60),
+         oF = String(jF % 60).padStart(2, "0");
+       return pF > 0 ? `${pF}:${String(HF).padStart(2,"0")}:${oF}` : `${HF}:${oF}`
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L936-L940` → after: `L94-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L94-L95) · [Before (L936-L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L936-L940)

```diff
-     function rl(CC, DC, lC, oC) {
-       const aC = CC.rc(69, DC, 4 + oC.length);
-       if (aC < 0) return !1;
-       const PC = CC.view;
-       return PC.setUint8(aC + 0, lC), cl(PC).set(oC, PC.byteOffset + aC + 4), !0
+     function RF(FF, jF) {
+       return getComputedStyle(FF).getPropertyValue(jF).trim()
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L943-L947` → after: `L98-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L98-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L98-L106) · [Before (L943-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L943-L947)

```diff
-     function yl(CC, DC, lC, oC, aC) {
-       const PC = CC.rc(128, DC, 4 + aC.length);
-       if (PC < 0) return !1;
-       const AC = CC.view;
-       return AC.setUint8(PC + 0, lC), AC.setUint16(PC + 2, oC, !0), cl(AC).set(aC, AC.byteOffset + PC + 4), !0
+     function DF(FF, jF) {
+       switch (FF.kind) {
+         case "note":
+           return FF.label;
+         case "hidden":
+           return jF.tabHidden;
+         default:
+           return jF[FF.kind]
+       }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L950-L953` → after: `L109-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L109-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L109-L127) · [Before (L950-L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L950-L953)

```diff
-     function il(CC, DC, lC) {
-       const oC = CC.rc(131, DC, 4);
-       if (oC < 0) return !1;
-       return CC.view.setInt32(oC + 0, lC, !0), !0
+     function hF(FF) {
+       let {
+         draw: jF,
+         className: pF
+       } = FF;
+       const oF = (0, HF.useRef)(null);
+       return (0, HF.useEffect)((() => {
+         const FF = oF.current,
+           pF = FF.getContext("2d");
+         if (null === jF || null === pF) return;
+         const {
+           clientWidth: HF,
+           clientHeight: vF
+         } = FF, WF = window.devicePixelRatio;
+         FF.width = Math.round(HF * WF), FF.height = Math.round(vF * WF), pF.setTransform(WF, 0, 0, WF, 0, 0), jF(pF, HF, vF, FF)
+       }), [jF]), (0, ZF.jsx)("canvas", {
+ ... (3 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L956-L959` → after: `L130-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L130-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L130-L350) · [Before (L956-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L956-L959)

```diff
-     function Xl(CC, DC, lC) {
-       const oC = CC.rc(132, DC, 4);
-       if (oC < 0) return !1;
-       return CC.view.setUint32(oC + 0, lC, !0), !0
+     function bF(FF) {
+       let {
+         controller: jF,
+         frames: pF,
+         input: oF,
+         markers: vF,
+         inactiveRanges: WF,
+         videoGaps: zF,
+         labels: CF
+       } = FF;
+       const {
+         timeline: gF
+       } = jF, bF = (0, HF.useRef)(null), [OF, YF] = (0, HF.useState)(0), [XF, QF] = (0, HF.useState)(null), mF = (0, HF.useRef)(null), IF = Math.max(1, gF.durationMs);
+       ! function(FF, jF, pF) {
+         (0, HF.useEffect)((() => {
+           let HF = 0,
+ ... (205 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L962-L965` → after: `L364-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L364-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L364-L373) · [Before (L962-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L962-L965)

```diff
-     function Rl(CC, DC, lC) {
-       const oC = CC.rc(133, DC, 4);
-       if (oC < 0) return !1;
-       return CC.view.setUint32(oC + 0, lC, !0), !0
+     function aF(FF) {
+       const jF = FF.filter((FF => FF.endMs > FF.startMs)).sort(((FF, jF) => FF.startMs - jF.startMs)),
+         pF = [];
+       for (const HF of jF) {
+         const FF = pF.at(-1);
+         void 0 !== FF && HF.startMs <= FF.endMs ? FF.endMs = Math.max(FF.endMs, HF.endMs) : pF.push({
+           ...HF
+         })
+       }
+       return pF
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L967-L971` → after: `L375-L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L375-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L375-L412) · [Before (L967-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L967-L971)

```diff
- 
-     function El(CC, DC, lC) {
-       const oC = CC.rc(144, DC, 4);
-       if (oC < 0) return !1;
-       return CC.view.setUint8(oC + 0, lC), !0
+     class VF {
+       constructor(FF) {
+         this.TZ = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.TZ = aF(FF), this.positionStarts = [];
+         let jF = 0;
+         for (const pF of this.TZ) this.positionStarts.push(jF), jF += pF.endMs - pF.startMs;
+         this.durationMs = jF
+       }
+       get startMs() {
+         var FF, jF;
+         return null !== (FF = null === (jF = this.TZ[0]) || void 0 === jF ? void 0 : jF.startMs) && void 0 !== FF ? FF : 0
+       }
+       get endMs() {
+         var FF, jF;
+         return null !== (FF = null === (jF = this.TZ.at(-1)) || void 0 === jF ? void 0 : jF.endMs) && void 0 !== FF ? FF : 0
+       }
+       toPosition(FF) {
+ ... (22 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L974-L978` → after: `L415-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L415-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L415-L416) · [Before (L974-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L974-L978)

```diff
-     function xl(CC, DC, lC, oC, aC) {
-       const PC = CC.rc(145, DC, 12);
-       if (PC < 0) return !1;
-       const AC = CC.view;
-       return AC.setInt32(PC + 0, lC, !0), AC.setInt32(PC + 4, oC, !0), AC.setInt32(PC + 8, aC, !0), !0
+     function EF(FF) {
+       return [...FF].sort(((FF, jF) => FF.startMs - jF.startMs))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L981-L985` → after: `L419-L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L419-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L419-L466) · [Before (L981-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L981-L985)

```diff
-     function nl(CC, DC, lC, oC) {
-       const aC = CC.rc(256, DC, 4 + oC.length);
-       if (aC < 0) return !1;
-       const PC = CC.view;
-       return PC.setUint16(aC + 0, lC, !0), cl(PC).set(oC, PC.byteOffset + aC + 4), !0
+     function dF(FF, jF) {
+       let pF = 1 / 0,
+         HF = -1 / 0;
+       const oF = FF => {
+         pF = Math.min(pF, FF), HF = Math.max(HF, FF)
+       };
+       for (const vF of [...FF.videoSegments, ...FF.telemetryChunks]) oF(vF.startMs), oF(vF.endMs);
+       for (const vF of FF.domEvents) oF(jF.toEpoch(vF.timestamp));
+       return pF < HF ? {
+         startMs: pF,
+         endMs: HF
+       } : {
+         startMs: 0,
+         endMs: 0
+       }
+     }
+ ... (32 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L989-L991` → after: `L511-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L511-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L511-L535) · [Before (L989-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L989-L991)

```diff
-       const oC = CC.rc(258, DC, 4);
-       if (oC < 0) return !1;
-       return CC.view.setUint8(oC + 0, lC), !0
+       return function(FF, jF) {
+         const pF = [];
+         for (const HF of FF) {
+           let FF = HF.startMs;
+           for (const oF of jF) oF.endMs <= FF || oF.startMs >= HF.endMs || (oF.startMs > FF && pF.push({
+             startMs: FF,
+             endMs: oF.startMs
+           }), FF = Math.max(FF, oF.endMs));
+           FF < HF.endMs && pF.push({
+             startMs: FF,
+             endMs: HF.endMs
+           })
+         }
+         return pF
+       }(function(FF) {
+         const jF = [];
+ ... (9 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L994-L1001` → after: `L538-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L538-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L538-L540) · [Before (L994-L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L994-L1001)

```diff
-     function ul(CC, DC, lC, oC, aC, PC, AC, KC, LC) {
-       const vC = CC.rc(320, DC, 48 + LC.length);
-       if (vC < 0) return !1;
-       const bC = CC.view;
-       bC.setUint32(vC + 0, lC, !0), bC.setUint16(vC + 4, oC, !0), bC.setUint16(vC + 6, aC, !0), bC.setUint32(vC + 8, PC, !0);
-       for (let cC = 0; cC < 3; cC++) bC.setFloat64(vC + 12 + 8 * cC, AC[cC], !0);
-       for (let cC = 0; cC < 3; cC++) bC.setFloat32(vC + 36 + 4 * cC, KC[cC], !0);
-       return cl(bC).set(LC, bC.byteOffset + vC + 48), !0
+     function uF(FF) {
+       var jF, pF, HF;
+       return FF.type === fF.c.IncrementalSnapshot ? UF.has(null !== (pF = null === (HF = FF.data) || void 0 === HF ? void 0 : HF.source) && void 0 !== pF ? pF : -1) : FF.type === fF.c.Custom && (null === (jF = FF.data) || void 0 === jF ? void 0 : jF.tag) === eF
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1004-L1011` → after: `L543-L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L543-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L543-L562) · [Before (L1004-L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L1004-L1011)

```diff
-     function jl(CC, DC, lC, oC, aC, PC, AC, KC, LC) {
-       const vC = CC.rc(321, DC, 48 + LC.length);
-       if (vC < 0) return !1;
-       const bC = CC.view;
-       bC.setUint32(vC + 0, lC, !0), bC.setInt32(vC + 4, oC, !0), bC.setUint16(vC + 8, aC, !0), bC.setUint16(vC + 10, PC, !0);
-       for (let cC = 0; cC < 3; cC++) bC.setFloat64(vC + 12 + 8 * cC, AC[cC], !0);
-       for (let cC = 0; cC < 3; cC++) bC.setFloat32(vC + 36 + 4 * cC, KC[cC], !0);
-       return cl(bC).set(LC, bC.byteOffset + vC + 48), !0
+     function rF(FF, jF) {
+       const pF = [];
+       for (const WF of FF)
+         if (WF.type === fF.c.Custom) {
+           var HF;
+           const FF = null === (HF = WF.data) || void 0 === HF ? void 0 : HF.tag,
+             oF = void 0 === FF ? void 0 : wF[FF];
+           void 0 !== oF && pF.push({
+             kind: oF,
+             atMs: jF.toEpoch(WF.timestamp)
+           })
+         } else if (WF.type === fF.c.Plugin) {
+         var oF, vF;
+         const FF = WF.data;
+         "rrweb/console@1" !== (null === FF || void 0 === FF ? void 0 : FF.plugin) || "error" !== (null === (oF = FF.payload) || void 0 === oF ? void 0 : oF.level) && "assert" !== (null === (vF = FF.payload) || void 0 === vF ? void 0 : vF.level) || pF.push({
+           kind: "error",
+ ... (4 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1013-L1021` → after: `L564-L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L564-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L564-L597) · [Before (L1013-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L1013-L1021)

```diff
- 
-     function Sl(CC, DC, lC, oC, aC, PC, AC) {
-       const KC = CC.rc(322, DC, 44 + AC.length);
-       if (KC < 0) return !1;
-       const LC = CC.view;
-       LC.setUint32(KC + 0, lC, !0), LC.setUint32(KC + 4, oC, !0);
-       for (let vC = 0; vC < 3; vC++) LC.setFloat64(KC + 8 + 8 * vC, aC[vC], !0);
-       for (let vC = 0; vC < 3; vC++) LC.setFloat32(KC + 32 + 4 * vC, PC[vC], !0);
-       return cl(LC).set(AC, LC.byteOffset + KC + 44), !0
+     const kF = 3e6;
+     class PF {
+       constructor(FF, jF) {
+         let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
+           HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : kF;
+         this.fetchUrls = FF, this.onUrls = jF, this.wallNowMs = pF, this.refreshableAfterMs = HF, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = pF()
+       }
+       get refreshing() {
+         return this.inFlight
+       }
+       request() {
+         if (null === this.fetchUrls || this.destroyed || null !== this.timer || this.inFlight) return;
+         if (this.wallNowMs() - this.urlsFetchedAtWallMs < this.refreshableAfterMs) return;
+         const FF = this.lastRefreshWallMs + 6e4 - this.wallNowMs();
+         FF > 0 ? this.timer = setTimeout((() => {
+           this.timer = null, this.request()
+ ... (18 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1023-L1027` → after: `L599-L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L599-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L599-L759) · [Before (L1023-L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L1023-L1027)

```diff
- 
-     function Bl(CC, DC, lC) {
-       const oC = CC.rc(323, DC, 4);
-       if (oC < 0) return !1;
-       return CC.view.setUint32(oC + 0, lC, !0), !0
+     class NF {
+       constructor(FF, jF) {
+         let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
+           HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : kF;
+         this.source = FF, this.description = jF, this.wallNowMs = pF, this.refreshableAfterMs = HF, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
+       }
+       reset(FF) {
+         this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
+         const jF = this.wallNowMs();
+         for (const pF of FF) this.entries.set(pF.sequence, {
+           urls: pF,
+           fetchedAtWallMs: jF
+         })
+       }
+       get(FF) {
+         const jF = this.getFresh(FF);
+ ... (145 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1030-L1036` → after: `L762-L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L762-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L762-L770) · [Before (L1030-L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L1030-L1036)

```diff
-     function sl(CC, DC, lC, oC, aC, PC) {
-       const AC = CC.rc(324, DC, 32 + PC.length);
-       if (AC < 0) return !1;
-       const KC = CC.view;
-       KC.setUint32(AC + 0, lC, !0), KC.setUint32(AC + 4, oC, !0);
-       for (let LC = 0; LC < 3; LC++) KC.setFloat64(AC + 8 + 8 * LC, aC[LC], !0);
-       return cl(KC).set(PC, KC.byteOffset + AC + 32), !0
+     function jj(FF) {
+       return {
+         inputRecorded: FF.some((FF => FF.keys.length > 0)),
+         frames: FF.flatMap((FF => FF.frames)),
+         states: FF.flatMap((FF => FF.states)),
+         events: FF.flatMap((FF => FF.events)),
+         actions: FF.flatMap((FF => FF.actions)),
+         keys: FF.flatMap((FF => FF.keys))
+       }
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1040` → after: `L774-L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L774-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L774-L783) · [Before (L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L1040)

```diff
-       return !(CC.rc(325, DC, 0) < 0)
+       const {
+         actions: pF
+       } = FF;
+       return !FF.inputRecorded || pF.length > 0 && pF[0].atMs <= jF.startMs + 1 ? FF : {
+         ...FF,
+         actions: [{
+           atMs: jF.startMs,
+           bits: 0
+         }, ...pF]
+       }
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1043-L1047` → after: `L786-L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L786-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L786-L796) · [Before (L1043-L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L1043-L1047)

```diff
-     function Ul(CC, DC, lC, oC, aC, PC) {
-       const AC = CC.rc(384, DC, 16);
-       if (AC < 0) return !1;
-       const KC = CC.view;
-       return KC.setUint32(AC + 0, lC, !0), KC.setUint32(AC + 4, oC, !0), KC.setFloat32(AC + 8, aC, !0), KC.setFloat32(AC + 12, PC, !0), !0
+     function Hj(FF) {
+       return FF.flatMap((FF => {
+         let {
+           sequence: jF,
+           url: pF
+         } = FF;
+         return void 0 === jF || void 0 === pF ? [] : [{
+           sequence: jF,
+           url: pF
+         }]
+       }))
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1050-L1056` → after: `L799-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L799-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L799-L800) · [Before (L1050-L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L1050-L1056)

```diff
-     function Tl(CC, DC, lC, oC, aC, PC, AC) {
-       const KC = CC.rc(385, DC, 36 + AC.length);
-       if (KC < 0) return !1;
-       const LC = CC.view;
-       LC.setUint32(KC + 0, lC, !0), LC.setUint32(KC + 4, oC, !0);
-       for (let vC = 0; vC < 3; vC++) LC.setFloat64(KC + 8 + 8 * vC, aC[vC], !0);
-       return LC.setUint32(KC + 32, PC, !0), cl(LC).set(AC, LC.byteOffset + KC + 36), !0
+     function oj(FF, jF) {
+       return FF < jF.startMs ? jF.startMs - FF : FF > jF.endMs ? 2 * (FF - jF.endMs) : 0
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1058-L1066` → after: `L802-L890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L802-L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L802-L890) · [Before (L1058-L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L1058-L1066)

```diff
- 
-     function dl(CC, DC, lC, oC, aC, PC, AC, KC, LC) {
-       const vC = CC.rc(386, DC, 56 + LC.length);
-       if (vC < 0) return !1;
-       const bC = CC.view;
-       bC.setUint32(vC + 0, lC, !0), bC.setUint8(vC + 4, oC);
-       for (let cC = 0; cC < 4; cC++) bC.setFloat32(vC + 8 + 4 * cC, aC[cC], !0);
-       for (let cC = 0; cC < 3; cC++) bC.setFloat64(vC + 24 + 8 * cC, PC[cC], !0);
-       return bC.setUint32(vC + 48, AC, !0), bC.setUint32(vC + 52, KC, !0), cl(bC).set(LC, bC.byteOffset + vC + 56), !0
+     class vj {
+       constructor(FF, jF, pF, HF) {
+         this.data = FF, this.domClock = jF, this.timeline = pF, this.options = HF, this.telemetry = void 0, this.activityTimes = void 0, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.activityTimes = function(FF, jF) {
+           return FF.filter(uF).map((FF => jF.toEpoch(FF.timestamp)))
+         }(FF.domEvents, jF), this.telemetry = new Fj(FF.telemetryChunks, HF.loadTelemetryChunk, (() => {
+           this.rebuild()
+         }), HF.onTelemetryFailed, HF.telemetryUrls), this.rebuild()
+       }
+       get markers() {
+         return this.markerList
+       }
+       get inactiveRanges() {
+         return this.inactiveRangeList
+       }
+       get videoGaps() {
+         return this.videoGapRanges
+ ... (73 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1069-L1078` → after: `L893-L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L893-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L893-L894) · [Before (L1069-L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L1069-L1078)

```diff
-     function Ml(CC, DC, lC, oC, aC, PC, AC, KC, LC) {
-       const vC = CC.rc(387, DC, 56);
-       if (vC < 0) return !1;
-       const bC = CC.view;
-       bC.setUint32(vC + 0, lC, !0), bC.setUint16(vC + 4, oC, !0), bC.setUint8(vC + 6, aC);
-       for (let cC = 0; cC < 3; cC++) bC.setFloat64(vC + 8 + 8 * cC, PC[cC], !0);
-       for (let cC = 0; cC < 2; cC++) bC.setFloat32(vC + 32 + 4 * cC, AC[cC], !0);
-       bC.setFloat32(vC + 40, KC, !0);
-       for (let cC = 0; cC < 3; cC++) bC.setFloat32(vC + 44 + 4 * cC, LC[cC], !0);
-       return !0
+     function Wj(FF) {
+       return jF => FF >= jF.startMs && FF < jF.endMs
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1080-L1084` → after: `L896-L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L896-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L896-L935) · [Before (L1080-L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L1080-L1084)

```diff
- 
-     function Il(CC, DC, lC) {
-       const oC = CC.rc(388, DC, 4);
-       if (oC < 0) return !1;
-       return CC.view.setUint32(oC + 0, lC, !0), !0
+     class tj {
+       constructor() {
+         this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
+           handler: (FF, jF, pF) => {
+             let {
+               replayer: HF
+             } = pF;
+             this.record(FF), jF && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
+               this.settleQueued = !1, this.settle(HF)
+             })))
+           }
+         }
+       }
+       settle(FF) {
+         const jF = FF.iframe.contentDocument;
+         if (null === jF || void 0 === jF || !jF.documentElement.classList.contains("rrweb-paused")) return;
+ ... (24 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1087-L1091` → after: `L949-L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L949-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L949-L962) · [Before (L1087-L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L1087-L1091)

```diff
-     function el(CC, DC, lC, oC) {
-       const aC = CC.rc(389, DC, 8);
-       if (aC < 0) return !1;
-       const PC = CC.view;
-       return PC.setInt32(aC + 0, lC, !0), PC.setFloat32(aC + 4, oC, !0), !0
+     function Rj(FF, jF) {
+       let {
+         hosts: pF
+       } = jF, HF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       const oF = FF.trim();
+       if (/[\\\u0000-\u001f]/.test(oF)) return !1;
+       if (!Zj.test(oF)) return !0;
+       let vF;
+       try {
+         vF = new URL(oF.startsWith("//") ? `https:${oF}` : oF)
+       } catch {
+         return !1
+       }
+       return "data:" === vF.protocol ? HF ? "text/css" !== oF.slice(5).split(/[,;]/)[0].trim().toLowerCase() : yj.test(oF) : "blob:" === vF.protocol || ("http:" === vF.protocol || "https:" === vF.protocol) && pF.some((FF => vF.hostname === FF || vF.hostname.endsWith(`.${FF}`)))
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1094-L1098` → after: `L965-L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L965-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L965-L971) · [Before (L1094-L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L1094-L1098)

```diff
-     function ql(CC, DC, lC, oC) {
-       const aC = CC.rc(390, DC, 8);
-       if (aC < 0) return !1;
-       const PC = CC.view;
-       return PC.setInt32(aC + 0, lC, !0), PC.setFloat32(aC + 4, oC, !0), !0
+     function Dj(FF, jF) {
+       return FF.replace(gj, (function(FF) {
+         for (var pF = arguments.length, HF = new Array(pF > 1 ? pF - 1 : 0), oF = 1; oF < pF; oF++) HF[oF - 1] = arguments[oF];
+         if (Rj(HF.slice(0, 7).find((FF => "string" === typeof FF)), jF, !0)) return FF;
+         const vF = FF.slice(0, 4).toLowerCase();
+         return "url(" === vF ? `url("${Jj}")` : "@imp" === vF ? `@import "${Jj}"` : `"${Jj}"`
+       }))
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1101-L1105` → after: `L974-L975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L974-L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L974-L975) · [Before (L1101-L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L1101-L1105)

```diff
-     function tl(CC, DC, lC, oC, aC, PC) {
-       const AC = CC.rc(391, DC, 12);
-       if (AC < 0) return !1;
-       const KC = CC.view;
-       return KC.setFloat32(AC + 0, lC, !0), KC.setFloat32(AC + 4, oC, !0), KC.setUint8(AC + 8, aC), KC.setUint8(AC + 9, PC), !0
+     function hj(FF) {
+       return sj.test(FF.replace(gj, '""'))
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1108-L1111` → after: `L978-L991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L978-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L978-L991) · [Before (L1108-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L1108-L1111)

```diff
-     function Fl(CC, DC, lC) {
-       const oC = CC.rc(392, DC, 4);
-       if (oC < 0) return !1;
-       return CC.view.setUint32(oC + 0, lC, !0), !0
+     function bj(FF) {
+       let jF = "between";
+       for (let pF = 0; pF < FF.length; pF++) {
+         const HF = FF[pF];
+         if ("/" === HF && "*" === FF[pF + 1]) {
+           if (pF = FF.indexOf("*/", pF + 2), -1 === pF) return "open";
+           pF++, jF = "between"
+         } else if ('"' === HF || "'" === HF) {
+           for (pF++; pF < FF.length && FF[pF] !== HF && !/[\n\r\f]/.test(FF[pF]); pF++) "\\" === FF[pF] && pF++;
+           if (pF >= FF.length) return "open";
+           jF = "token"
+         } else "\\" === HF ? (pF++, jF = "token") : ";" === HF || "{" === HF || "}" === HF ? jF = "between" : /\s/.test(HF) || (jF = "token")
+       }
+       return jF
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1114-L1118` → after: `L994-L1001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L994-L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L994-L1001) · [Before (L1114-L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L1114-L1118)

```diff
-     function Jl(CC, DC, lC, oC, aC) {
-       const PC = CC.rc(393, DC, 12);
-       if (PC < 0) return !1;
-       const AC = CC.view;
-       return AC.setUint32(PC + 0, lC, !0), AC.setUint16(PC + 4, oC, !0), AC.setFloat32(PC + 8, aC, !0), !0
+     function Oj(FF, jF) {
+       const pF = Dj(FF, jF);
+       if (hj(pF) || "open" === bj(pF)) return "";
+       if (!pF.includes("\\")) return pF;
+       const HF = function(FF) {
+         return FF.replace(lj, ((FF, jF, pF) => void 0 !== jF ? String.fromCodePoint(Math.min(parseInt(jF, 16), 1114111)) : null !== pF && void 0 !== pF ? pF : ""))
+       }(pF);
+       return Dj(HF, jF) !== HF || hj(HF) ? "" : pF
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1121-L1129` → after: `L1004-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1004-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L1004-L1006) · [Before (L1121-L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L1121-L1129)

```diff
-     function Ol(CC, DC, lC, oC, aC, PC, AC, KC, LC, vC, bC, cC) {
-       const hC = CC.rc(394, DC, 56 + cC.length);
-       if (hC < 0) return !1;
-       const kC = CC.view;
-       kC.setUint32(hC + 0, lC, !0), kC.setUint16(hC + 4, oC, !0), kC.setUint8(hC + 6, aC), kC.setUint8(hC + 7, PC);
-       for (let QC = 0; QC < 3; QC++) kC.setFloat64(hC + 8 + 8 * QC, AC[QC], !0);
-       kC.setFloat32(hC + 32, KC, !0), kC.setInt32(hC + 36, LC, !0);
-       for (let QC = 0; QC < 3; QC++) kC.setFloat32(hC + 40 + 4 * QC, vC[QC], !0);
-       return kC.setFloat32(hC + 52, bC, !0), cl(kC).set(cC, kC.byteOffset + hC + 56), !0
+     function Yj(FF, jF) {
+       const pF = ij.test(FF) ? Oj(FF, jF) : FF;
+       return pF.split("/* rr_split */").every((FF => "between" === bj(FF))) ? pF : ""
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1133-L1135` → after: `L1010-L1039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1010-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L1010-L1039) · [Before (L1133-L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L1133-L1135)

```diff
-       const oC = CC.rc(398, DC, 4);
-       if (oC < 0) return !1;
-       return CC.view.setUint32(oC + 0, lC, !0), !0
+       if ("string" === typeof jF) {
+         const HF = FF.toLowerCase();
+         if (qj.has(HF)) return null;
+         if (zj.has(HF)) return function(FF, jF) {
+           return FF.split(",").every((FF => {
+             const pF = FF.trim().split(/\s+/)[0];
+             return void 0 === pF || "" === pF || Rj(pF, jF)
+           }))
+         }(jF, pF) ? jF : null;
+         if (Cj.has(HF)) {
+           return jF.split(";").every((FF => Rj(FF, pF))) ? Xj("", jF, pF) : null
+         }
+         return Kj.has(HF) ? Rj(jF, pF) ? jF : null : "_csstext" === HF ? Yj(jF, pF) : ij.test(jF) ? Oj(jF, pF) : jF
+       }
+       if (Array.isArray(jF)) return jF.map((FF => Xj("", FF, pF)));
+       if (null !== jF && "object" === typeof jF) {
+ ... (14 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1138-L1142` → after: `L1042-L1054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1042-L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L1042-L1054) · [Before (L1138-L1142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L1138-L1142)

```diff
-     function Hl(CC, DC, lC, oC, aC) {
-       const PC = CC.rc(399, DC, 12);
-       if (PC < 0) return !1;
-       const AC = CC.view;
-       return AC.setUint32(PC + 0, lC, !0), AC.setUint32(PC + 4, oC, !0), AC.setFloat32(PC + 8, aC, !0), !0
+     function Qj(FF, jF) {
+       const pF = (FF, HF) => {
+         if (null === FF || "object" !== typeof FF) return;
+         const oF = FF;
+         if (jF(oF, HF), Array.isArray(oF.childNodes))
+           for (const jF of oF.childNodes) pF(jF, oF.id)
+       };
+       for (const HF of FF) {
+         const FF = HF.data;
+         if (HF.type === fF.c.FullSnapshot) pF(null === FF || void 0 === FF ? void 0 : FF.node, null);
+         else if (HF.type === fF.c.IncrementalSnapshot && Array.isArray(null === FF || void 0 === FF ? void 0 : FF.adds))
+           for (const jF of FF.adds) pF(null === jF || void 0 === jF ? void 0 : jF.node, null === jF || void 0 === jF ? void 0 : jF.parentId)
+       }
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1145-L1148` → after: `L1057-L1076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1057-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L1057-L1076) · [Before (L1145-L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L1145-L1148)

```diff
-     function Wl(CC, DC, lC) {
-       const oC = CC.rc(448, DC, 4);
-       if (oC < 0) return !1;
-       return CC.view.setFloat32(oC + 0, lC, !0), !0
+     function mj(FF) {
+       const jF = new Set,
+         pF = [];
+       Qj(FF, ((FF, HF) => {
+         let {
+           id: oF,
+           tagName: vF
+         } = FF;
+         "number" === typeof oF && ("string" === typeof vF && "style" === vF.toLowerCase() && jF.add(oF), pF.push({
+           id: oF,
+           parentId: HF
+         }))
+       }));
+       const HF = new Set;
+       for (const {
+           id: oF,
+ ... (4 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1151-L1156` → after: `L1105-L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1105-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L1105-L1109) · [Before (L1151-L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L1151-L1156)

```diff
-     function ml(CC, DC, lC, oC) {
-       const aC = CC.rc(450, DC, 12);
-       if (aC < 0) return !1;
-       const PC = CC.view;
-       for (let AC = 0; AC < 2; AC++) PC.setFloat32(aC + 0 + 4 * AC, lC[AC], !0);
-       return PC.setUint8(aC + 8, oC), !0
+     function Ej(FF) {
+       const jF = FF.attributes,
+         pF = null === jF || void 0 === jF ? void 0 : jF.rel,
+         HF = null === jF || void 0 === jF ? void 0 : jF.href;
+       return "link" === FF.tagName && "string" === typeof pF && pF.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof HF ? HF : null
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1159-L1163` → after: `L1112-L1129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1112-L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L1112-L1129) · [Before (L1159-L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L1159-L1163)

```diff
-     function fl(CC, DC, lC, oC) {
-       const aC = CC.rc(452, DC, 8);
-       if (aC < 0) return !1;
-       const PC = CC.view;
-       return PC.setFloat32(aC + 0, lC, !0), PC.setUint8(aC + 4, oC), !0
+     function dj(FF) {
+       const jF = new Map;
+       Qj(FF, (FF => {
+         const pF = Ej(FF);
+         null !== pF && jF.set(FF.id, pF)
+       }));
+       const pF = new Map;
+       for (const oF of FF) {
+         const FF = oF.data;
+         if (oF.type === fF.c.IncrementalSnapshot && (null === FF || void 0 === FF ? void 0 : FF.source) === fF.f.Mutation)
+           for (const oF of null !== (HF = FF.attributes) && void 0 !== HF ? HF : []) {
+             var HF;
+             const FF = oF.attributes._cssText,
+               vF = jF.get(oF.id);
+             "string" !== typeof FF || void 0 === vF || pF.has(vF) || pF.set(vF, FF)
+           }
+ ... (2 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1166-L1170` → after: `L1132-L1181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1132-L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L1132-L1181) · [Before (L1166-L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L1166-L1170)

```diff
-     function Gl(CC, DC, lC, oC, aC) {
-       const PC = CC.rc(454, DC, 4);
-       if (PC < 0) return !1;
-       const AC = CC.view;
-       return AC.setUint8(PC + 0, lC), AC.setUint8(PC + 1, oC), AC.setUint8(PC + 2, aC), !0
+     function nj(FF, jF, pF) {
+       var HF;
+       if ("string" === typeof FF) {
+         if (!jF) return FF;
+         const HF = function(FF) {
+           return FF.replace(aj, "$1-webkit-mask-clip: $3; $2")
+         }(FF);
+         return null === pF.pointer ? HF : function(FF, jF) {
+           return FF.replace(xj, (FF => FF.replace(fj, ((FF, pF, HF) => {
+             const oF = pF.toLowerCase(),
+               vF = Ij[jF][oF];
+             if (void 0 === HF) return "none" === vF ? Lj : Tj;
+             const WF = HF.toLowerCase();
+             return Mj[oF].includes(WF) ? WF === vF ? Tj : Lj : FF
+           }))))
+         }(HF, pF.pointer)
+ ... (34 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1172-L1178` → after: `L1183-L1276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1183-L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L1183-L1276) · [Before (L1172-L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L1172-L1178)

```diff
- 
-     function gl(CC, DC, lC, oC) {
-       const aC = CC.rc(455, DC, 40);
-       if (aC < 0) return !1;
-       const PC = CC.view;
-       for (let AC = 0; AC < 9; AC++) PC.setInt32(aC + 0 + 4 * AC, lC[AC], !0);
-       return PC.setUint32(aC + 36, oC, !0), !0
+     const Bj = "brv-styles",
+       Aj = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".b … [truncated]
+       Uj = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv- … [truncated]
+     class ej {
+       static create(FF, jF, pF, HF, oF, vF, WF, tF) {
+         if (!jF.some((FF => FF.type === fF.c.FullSnapshot))) return null;
+         const KF = function(FF, jF) {
+           const pF = {
+             sheets: dj(FF),
+             styleTextIds: mj(FF),
+             pointer: jF
+           };
+           return FF.map((FF => {
+             if (FF.type !== fF.c.FullSnapshot && FF.type !== fF.c.IncrementalSnapshot) return FF;
+             const jF = nj(FF.data, !1, pF);
+             return jF === FF.data ? FF : {
+ ... (78 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1180-L1185` → after: `L1278-L1303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1278-L1303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L1278-L1303) · [Before (L1180-L1185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L1180-L1185)

```diff
- 
-     function zl(CC, DC, lC, oC) {
-       const aC = CC.rc(456, DC, 8);
-       if (aC < 0) return !1;
-       const PC = CC.view;
-       return PC.setFloat32(aC + 0, lC, !0), PC.setUint8(aC + 4, oC), !0
+     const Gj = {
+       width: 1280,
+       height: 720
+     };
+     class Sj {
+       constructor(FF, jF) {
+         this.root = FF, this.onViewportChanged = jF, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", FF.appendChild(this.element), this.resizeObserver = new ResizeObserv … [truncated]
+           this.fit()
+         })), this.resizeObserver.observe(FF)
+       }
+       setViewport(FF) {
+         var jF;
+         null === FF || FF.width <= 0 || FF.height <= 0 || FF.width === (null === (jF = this.viewport) || void 0 === jF ? void 0 : jF.width) && FF.height === this.viewport.height || (this.viewport = FF, this.element.style.width = `${FF.width}px`, this.element.style.height = `${FF. … [truncated]
+       }
+       destroy() {
+         this.resizeObserver.disconnect(), this.element.remove()
+ ... (10 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1187-L1194` → after: `L1305-L1335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1305-L1335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L1305-L1335) · [Before (L1187-L1194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L1187-L1194)

```diff
- 
-     function Yl(CC, DC, lC, oC, aC) {
-       const PC = CC.rc(457, DC, 16);
-       if (PC < 0) return !1;
-       const AC = CC.view;
-       for (let KC = 0; KC < 3; KC++) AC.setInt32(PC + 0 + 4 * KC, lC[KC], !0);
-       for (let KC = 0; KC < 3; KC++) AC.setInt8(PC + 12 + 1 * KC, oC[KC]);
-       return AC.setUint8(PC + 15, aC), !0
+     class wj {
+       constructor(FF) {
+         let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
+           pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kF;
+         this.urls = void 0, this.urls = new NF(FF, "video URLs", jF, pF)
+       }
+       reset(FF) {
+         this.urls.reset(FF.flatMap((FF => {
+           var jF;
+           return null !== (jF = function(FF) {
+             return "url" in FF ? null === FF.url ? null : {
+               sequence: FF.sequence,
+               url: FF.url
+             } : void 0 === FF.partUrls ? null : {
+               sequence: FF.sequence,
+               partUrls: FF.partUrls
+ ... (15 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1196-L1202` → after: `L1337-L1353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1337-L1353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L1337-L1353) · [Before (L1196-L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L1196-L1202)

```diff
- 
-     function Nl(CC, DC, lC, oC) {
-       const aC = CC.rc(458, DC, 16);
-       if (aC < 0) return !1;
-       const PC = CC.view;
-       for (let AC = 0; AC < 3; AC++) PC.setFloat32(aC + 0 + 4 * AC, lC[AC], !0);
-       return PC.setFloat32(aC + 12, oC, !0), !0
+     async function cj(FF, jF, pF) {
+       const HF = [];
+       let oF = FF.length,
+         vF = 0;
+       return await Promise.all(Array.from({
+         length: Math.min(3, FF.length)
+       }, (() => (async () => {
+         for (; vF < oF;) {
+           const tF = vF++;
+           try {
+             HF[tF] = await jF(FF[tF], pF)
+           } catch (WF) {
+             if (pF.aborted) throw WF;
+             console.warn(`Replay video part ${tF} failed to load; playing the parts before it.`, WF), oF = Math.min(oF, tF)
+           }
+         }
+ ... (1 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1205-L1209` → after: `L1356-L1381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1356-L1381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L1356-L1381) · [Before (L1205-L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L1205-L1209)

```diff
-     function pl(CC, DC, lC, oC) {
-       const aC = CC.rc(530, DC, 4 + oC.length);
-       if (aC < 0) return !1;
-       const PC = CC.view;
-       return PC.setUint8(aC + 0, lC), cl(PC).set(oC, PC.byteOffset + aC + 4), !0
+     function uj(FF) {
+       const jF = [];
+       let pF = 0;
+       for (const CF of FF) jF.push(pF), pF += CF.byteLength;
+       let HF = 0;
+       const oF = pF => {
+           for (; jF[HF] > pF;) HF--;
+           for (; HF + 1 < jF.length && jF[HF + 1] <= pF;) HF++;
+           return FF[HF][pF - jF[HF]]
+         },
+         vF = FF => oF(FF) * 2 ** 24 + 65536 * oF(FF + 1) + 256 * oF(FF + 2) + oF(FF + 3);
+       let WF = 0,
+         tF = !1,
+         KF = !1,
+         zF = 0;
+       for (; WF + 8 <= pF;) {
+ ... (10 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1211-L1216` → after: `L1383-L1422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1383-L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L1383-L1422) · [Before (L1211-L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L1211-L1216)

```diff
- 
-     function Co(CC, DC, lC, oC, aC, PC) {
-       const AC = CC.rc(531, DC, 12 + PC.length);
-       if (AC < 0) return !1;
-       const KC = CC.view;
-       return KC.setFloat32(AC + 0, lC, !0), KC.setFloat32(AC + 4, oC, !0), KC.setUint32(AC + 8, aC, !0), cl(KC).set(PC, KC.byteOffset + AC + 12), !0
+     async function rj(FF, jF) {
+       const pF = await fetch(FF, {
+         signal: jF
+       });
+       if (!pF.ok) throw new Error(`HTTP ${pF.status}`);
+       return pF.arrayBuffer()
+     }
+     class kj {
+       constructor() {
+         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rj,
+           jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
+         this.fetchPart = FF, this.Nq = jF, this.blobs = new Map
+       }
+       get(FF, jF) {
+         const pF = Pj(FF, jF),
+           HF = this.blobs.get(pF);
+ ... (24 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1219-L1223` → after: `L1425-L1426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1425-L1426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L1425-L1426) · [Before (L1219-L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L1219-L1223)

```diff
-     function Do(CC, DC, lC, oC, aC, PC) {
-       const AC = CC.rc(532, DC, 12 + PC.length);
-       if (AC < 0) return !1;
-       const KC = CC.view;
-       return KC.setInt32(AC + 0, lC, !0), KC.setInt32(AC + 4, oC, !0), KC.setUint32(AC + 8, aC, !0), cl(KC).set(PC, KC.byteOffset + AC + 12), !0
+     function Pj(FF, jF) {
+       return `${FF}/${jF}`
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1226-L1230` → after: `L1429-L1439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1429-L1439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L1429-L1439) · [Before (L1226-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L1226-L1230)

```diff
-     function oo(CC, DC, lC, oC, aC) {
-       const PC = CC.rc(533, DC, 8 + aC.length);
-       if (PC < 0) return !1;
-       const AC = CC.view;
-       return AC.setInt32(PC + 0, lC, !0), AC.setInt32(PC + 4, oC, !0), cl(AC).set(aC, AC.byteOffset + PC + 8), !0
+     function Nj(FF) {
+       const jF = function(FF) {
+         return FF.map(((jF, pF) => {
+           const HF = FF[pF + 1];
+           return void 0 === HF ? jF.endMs : Math.min(jF.endMs, HF.startMs)
+         }))
+       }(FF);
+       return FF.map(((FF, pF) => ({
+         ...FF,
+         endMs: jF[pF]
+       }))).filter((FF => FF.endMs > FF.startMs))
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1234` → after: `L1443-L1454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1443-L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L1443-L1454) · [Before (L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L1234)

```diff
-       return !(CC.rc(576, DC, 0) < 0)
+       let pF = 0,
+         HF = FF.length - 1;
+       for (; pF <= HF;) {
+         const oF = pF + HF >> 1,
+           vF = FF[oF];
+         if (jF < vF.startMs) HF = oF - 1;
+         else {
+           if (!(jF >= vF.endMs)) return vF;
+           pF = oF + 1
+         }
+       }
+       return null
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1237-L1244` → after: `L1457-L1458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1457-L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L1457-L1458) · [Before (L1237-L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L1237-L1244)

```diff
-     function Po(CC, DC, lC, oC, aC, PC) {
-       const AC = CC.rc(577, DC, 36 + PC.length);
-       if (AC < 0) return !1;
-       const KC = CC.view;
-       KC.setUint8(AC + 0, lC);
-       for (let LC = 0; LC < 16; LC++) KC.setUint8(AC + 4 + 1 * LC, oC[LC]);
-       for (let LC = 0; LC < 16; LC++) KC.setUint8(AC + 20 + 1 * LC, aC[LC]);
-       return cl(KC).set(PC, KC.byteOffset + AC + 36), !0
+     function jp(FF, jF) {
+       return (jF - FF.startMs) / 1e3
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1247-L1251` → after: `L1461-L1462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1461-L1462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L1461-L1462) · [Before (L1247-L1251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L1247-L1251)

```diff
-     function Ao(CC, DC, lC, oC) {
-       const aC = CC.rc(578, DC, 4 + oC.length);
-       if (aC < 0) return !1;
-       const PC = CC.view;
-       return PC.setUint8(aC + 0, lC), cl(PC).set(oC, PC.byteOffset + aC + 4), !0
+     function pp(FF) {
+       return Math.max(.4, .1 * FF)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1254-L1258` → after: `L1465-L1466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1465-L1466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L1465-L1466) · [Before (L1254-L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L1254-L1258)

```diff
-     function Ko(CC, DC, lC, oC, aC, PC, AC, KC) {
-       const LC = CC.rc(579, DC, 36);
-       if (LC < 0) return !1;
-       const vC = CC.view;
-       return vC.setFloat64(LC + 0, lC, !0), vC.setFloat64(LC + 8, oC, !0), vC.setFloat64(LC + 16, aC, !0), vC.setFloat64(LC + 24, PC, !0), vC.setUint16(LC + 32, AC, !0), vC.setUint8(LC + 34, KC), !0
+     function Hp(FF) {
+       return Math.max(.0625, Math.min(16, FF))
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1261-L1262` → after: `L1469-L1551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1469-L1551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L1469-L1551) · [Before (L1261-L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L1261-L1262)

```diff
-       constructor(CC, DC) {
-         this.core = CC, this.afterCall = DC
+       constructor(FF, jF, pF, HF, oF, vF, WF) {
+         this.still = jF, this.clock = pF, this.frameDurationS = HF, this.wallNowMs = oF, this.onLoadFailed = WF, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
+           frames: 0,
+           sumAbsDriftMs: 0,
+           maxAbsDriftMs: 0,
+           withinOneFrame: 0,
+           seeks: 0
+         }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new kj, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = Nj(FF), this.segmentUrls = new wj(vF), this.segmentUrls.reset(this.segments), this … [truncated]
+           console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
+         })), this.element.appendChild(this.stillImage)
+       }
+       get visible() {
+         return null !== this.shown || this.stillShown
+       }
+       getVideoSizeAt(FF) {
+         var jF, pF;
+ ... (67 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1264-L1266` → after: `L1553-L1603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1553-L1603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L1553-L1603) · [Before (L1264-L1266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L1264-L1266)

```diff
-       canModify(CC, DC, lC) {
-         const oC = this.core.KPC(CC, DC, lC);
-         return this.afterCall(), oC
+       sync(FF, jF) {
+         const {
+           video: pF
+         } = FF;
+         if (pF.seeking) return;
+         const {
+           playing: HF,
+           speed: oF
+         } = this.clock, vF = HF && oF < 16, WF = function(FF) {
+           let {
+             targetS: jF,
+             currentS: pF,
+             playing: HF,
+             speed: oF,
+             frameDurationS: vF
+           } = FF;
+ ... (35 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1268-L1270` → after: `L1605-L1630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1605-L1630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L1605-L1630) · [Before (L1268-L1270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L1268-L1270)

```diff
-       terrainBlocked(CC, DC, lC, oC, aC) {
-         const PC = this.core.TAC(CC, DC, lC, oC, aC);
-         return this.afterCall(), PC
+       getSlot(FF) {
+         const jF = this.slots.get(FF.sequence);
+         if (void 0 !== jF) return jF;
+         const pF = "parts" in FF ? this.blobs.get(FF.sequence, FF.parts) : null,
+           HF = null === pF ? this.segmentUrls.get(FF.sequence) : null;
+         if ("pending" === HF) return null;
+         if ("failed" === HF) return this.failed.has(FF.sequence) || (console.error(`Replay video segment ${FF.sequence} has no URLs to load.`), this.markFailed(FF)), null;
+         const oF = document.createElement("video");
+         oF.className = "brv-video", oF.muted = !0, oF.playsInline = !0, oF.preload = "auto", oF.disablePictureInPicture = !0;
+         const vF = {
+           segment: FF,
+           video: oF,
+           seekStartedWallMs: null,
+           objectUrl: null,
+           abort: new AbortController
+         };
+ ... (10 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1272-L1274` → after: `L1632-L1637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1632-L1637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L1632-L1637) · [Before (L1272-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L1272-L1274)

```diff
-       zy(CC, DC, lC, oC) {
-         const aC = this.core.xk(CC, DC, lC, oC);
-         return this.afterCall(), aC
+       loadParts(FF, jF) {
+         this.blobs.load(FF.segment.sequence, jF, FF.abort.signal).then((jF => {
+           if (this.slots.get(FF.segment.sequence) === FF) return null === jF ? (console.error(`Replay video segment ${FF.segment.sequence} has no playable parts.`), void this.markFailed(FF.segment)) : void this.playBlob(FF, jF)
+         }), (jF => {
+           this.slots.get(FF.segment.sequence) === FF && (console.error(`Replay video segment ${FF.segment.sequence} failed to load.`, jF), this.markFailed(FF.segment))
+         }))
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1276-L1278` → after: `L1639-L1640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1639-L1640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L1639-L1640) · [Before (L1276-L1278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L1276-L1278)

```diff
-       blockData(CC, DC, lC) {
-         const oC = this.core.oPC(CC, DC, lC);
-         return this.afterCall(), oC
+       playBlob(FF, jF) {
+         FF.objectUrl = URL.createObjectURL(jF), FF.video.src = FF.objectUrl
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1280-L1282` → after: `L1642-L1643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1642-L1643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L1642-L1643) · [Before (L1280-L1282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L1280-L1282)

```diff
-       cameraSweep(CC, DC, lC, oC, aC, PC, AC) {
-         const KC = this.core.PPC(CC, DC, lC, oC, aC, PC, AC);
-         return this.afterCall(), KC
+       markFailed(FF) {
+         this.failed.add(FF.sequence), this.onLoadFailed()
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1284-L1286` → after: `L1645-L1649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1645-L1649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L1645-L1649) · [Before (L1284-L1286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L1284-L1286)

```diff
-       hasServerTarget(CC) {
-         const DC = this.core.sPC(CC);
-         return this.afterCall(), DC
+       showStill(FF) {
+         const jF = null !== FF && FF.url !== this.failedStillUrl ? FF : null;
+         null !== jF && this.stillImage.getAttribute("src") !== jF.url && (this.stillImage.src = jF.url);
+         const pF = null !== jF && this.stillImage.complete && this.stillImage.naturalWidth > 0;
+         pF !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", pF), this.stillShown = pF)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1288-L1290` → after: `L1651-L1653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1651-L1653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L1651-L1653) · [Before (L1288-L1290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L1288-L1290)

```diff
-       entityInteractable(CC) {
-         const DC = this.core.nPC(CC);
-         return this.afterCall(), DC
+       show(FF) {
+         var jF;
+         this.shown !== FF && (null === (jF = this.shown) || void 0 === jF || jF.video.classList.remove("brv-video-shown"), null === FF || void 0 === FF || FF.video.classList.add("brv-video-shown"), this.shown = FF)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1292-L1294` → after: `L1655-L1656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1655-L1656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L1655-L1656) · [Before (L1292-L1294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L1292-L1294)

```diff
-       entityCrouching(CC) {
-         const DC = this.core.XPC(CC);
-         return this.afterCall(), DC
+       evictExcept(FF) {
+         for (const [jF, pF] of this.slots) FF.includes(pF.segment) || (this.release(pF), this.slots.delete(jF))
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1296-L1298` → after: `L1658-L1659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1658-L1659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L1658-L1659) · [Before (L1296-L1298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L1296-L1298)

```diff
-       entityDrawn(CC) {
-         const DC = this.core.EPC(CC);
-         return this.afterCall(), DC
+       release(FF) {
+         this.shown === FF && (this.shown = null), FF.abort.abort(), FF.video.pause(), FF.video.removeAttribute("src"), FF.video.load(), FF.video.remove(), null !== FF.objectUrl && URL.revokeObjectURL(FF.objectUrl)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1300-L1302` → after: `L1661-L1685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1661-L1685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L1661-L1685) · [Before (L1300-L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L1300-L1302)

```diff
-       predictServerPosition(CC, DC, lC, oC) {
-         const aC = this.core.GPC(CC, DC, lC, oC);
-         return this.afterCall(), aC
+       watchFrames(FF) {
+         const {
+           video: jF
+         } = FF;
+         if ("function" !== typeof jF.requestVideoFrameCallback) return;
+         const pF = (HF, oF) => {
+           if (!this.slots.has(FF.segment.sequence)) return;
+           const vF = jF.ownerDocument.defaultView,
+             WF = null === vF ? 0 : vF.performance.timeOrigin - performance.timeOrigin,
+             tF = jp(FF.segment, this.clock.timeAtWall(oF.expectedDisplayTime + WF)),
+             KF = this.lastPresented,
+             zF = this.wallNowMs() - this.lastSeekWallMs > 1e3;
+           if (null !== KF && KF.slot === FF && zF && this.clock.playing && oF.mediaTime > KF.mediaTimeS) {
+             const FF = Math.abs(function(FF, jF, pF) {
+               return pF < FF ? 1e3 * (pF - FF) : 1e3 * Math.max(0, pF - jF)
+             }(KF.mediaTimeS, oF.mediaTime, KF.clockMediaTimeS));
+ ... (9 more added lines; see GitHub link above)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1304-L1306` → after: `L1687-L1727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1687-L1727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L1687-L1727) · [Before (L1304-L1306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L1304-L1306)

```diff
-       setOtherEntitySetting(CC, DC, lC) {
-         const oC = this.core.iAC(CC, DC, lC);
-         return this.afterCall(), oC
+     }
+     const vp = 1 / 30,
+       Wp = ["#noa-canvas", "#noa-container"];
+     class tp {
+       constructor(FF, jF) {
+         var pF, HF, oF, vF, WF, tF, KF, zF;
+         let CF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+         this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0,  … [truncated]
+           this.frame = requestAnimationFrame(this.Mq);
+           const FF = performance.now();
+           this.applySkips();
+           const jF = this.clock.timeMs();
+           this.annotations.update(jF, this.clock.speed), this.videoLayer.update(jF), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(jF)) : this.domLayer.update(jF, this.clock.playing, FF);
+           const pF = this.getState();
+           (null === this.lastState || function(FF, jF) {
+             return Object.keys(FF).some((pF => "positionMs" === pF ? Math.floor(FF.positionMs / 1e3) !== Math.floor(jF.positionMs / 1e3) : FF[pF] !== jF[pF]))
+ ... (25 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1308-L1310` → after: `L1729-L1730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1729-L1730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L1729-L1730) · [Before (L1308-L1310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L1308-L1310)

```diff
-       entityInfoBatch(CC) {
-         const DC = this.core.xPC(CC);
-         return this.afterCall(), DC
+       get inactiveRanges() {
+         return this.annotations.inactiveRanges
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1312-L1314` → after: `L1732-L1733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1732-L1733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L1732-L1733) · [Before (L1312-L1314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L1312-L1314)

```diff
-       entityName(CC) {
-         const DC = this.core.wPC(CC);
-         return this.afterCall(), DC
+       get videoGaps() {
+         return this.annotations.videoGaps
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1316-L1318` → after: `L1735-L1736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1735-L1736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L1735-L1736) · [Before (L1316-L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L1316-L1318)

```diff
-       hasEffect(CC, DC) {
-         const lC = this.core.BPC(CC, DC);
-         return this.afterCall(), lC
+       get frames() {
+         return this.annotations.frames
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1320-L1322` → after: `L1738-L1739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1738-L1739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L1738-L1739) · [Before (L1320-L1322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L1320-L1322)

```diff
-       scratchPtr() {
-         const CC = this.core.LAC();
-         return this.afterCall(), CC
+       get input() {
+         return this.annotations.input
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1324-L1326` → after: `L1741-L1744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1741-L1744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L1741-L1744) · [Before (L1324-L1326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L1324-L1326)

```diff
-       invSwap(CC, DC) {
-         const lC = this.core.ePC(CC, DC);
-         return this.afterCall(), lC
+       subscribe(FF) {
+         return this.listeners.add(FF), FF(this.getState()), () => {
+           this.listeners.delete(FF)
+         }
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1328-L1330` → after: `L1746-L1757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1746-L1757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L1746-L1757) · [Before (L1328-L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L1328-L1330)

```diff
-       invMove(CC, DC, lC) {
-         const oC = this.core.TPC(CC, DC, lC);
-         return this.afterCall(), oC
+       getState() {
+         const FF = this.clock.timeMs();
+         return {
+           positionMs: this.timeline.toPosition(FF),
+           durationMs: this.timeline.durationMs,
+           playing: this.clock.playing,
+           speed: this.clock.speed,
+           skipInactive: this.skipInactive,
+           ended: this.ended,
+           notice: this.getNotice(FF),
+           telemetryChunksLoaded: this.annotations.telemetryChunksLoaded
+         }
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1332-L1334` → after: `L1759-L1760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1759-L1760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L1759-L1760) · [Before (L1332-L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L1332-L1334)

```diff
-       invQuickMove(CC, DC, lC, oC) {
-         const aC = this.core.dPC(CC, DC, lC, oC);
-         return this.afterCall(), aC
+       getPositionMs() {
+         return this.timeline.toPosition(this.clock.timeMs())
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1336-L1338` → after: `L1762-L1763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1762-L1763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L1762-L1763) · [Before (L1336-L1338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L1336-L1338)

```diff
-       invRemove(CC, DC, lC) {
-         const oC = this.core.MPC(CC, DC, lC);
-         return this.afterCall(), oC
+       getSyncStats() {
+         return this.videoLayer.getSyncStats()
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1340-L1342` → after: `L1765-L1766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1765-L1766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L1765-L1766) · [Before (L1340-L1342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L1340-L1342)

```diff
-       invEnchant(CC, DC, lC, oC, aC) {
-         const PC = this.core.UPC(CC, DC, lC, oC, aC);
-         return this.afterCall(), PC
+       resetSyncStats() {
+         this.videoLayer.resetSyncStats()
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1344-L1346` → after: `L1768-L1769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1768-L1769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L1768-L1769) · [Before (L1344-L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L1344-L1346)

```diff
-       craft(CC, DC, lC) {
-         const oC = this.core.craft(CC, DC, lC);
-         return this.afterCall(), oC
+       play() {
+         this.ended && this.seekToTime(this.timeline.startMs), this.clock.play(), this.syncDom(), this.emit()
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1348-L1350` → after: `L1771-L1772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1771-L1772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L1771-L1772) · [Before (L1348-L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L1348-L1350)

```diff
-       salvage(CC, DC, lC) {
-         const oC = this.core.salvage(CC, DC, lC);
-         return this.afterCall(), oC
+       pause() {
+         this.clock.pause(), this.syncDom(), this.emit()
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1352-L1354` → after: `L1774-L1775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1774-L1775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L1774-L1775) · [Before (L1352-L1354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L1352-L1354)

```diff
-       selectSlot(CC) {
-         const DC = this.core.vAC(CC);
-         return this.afterCall(), DC
+       togglePlay() {
+         this.clock.playing ? this.pause() : this.play()
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1356-L1358` → after: `L1777-L1778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1777-L1778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L1777-L1778) · [Before (L1356-L1358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L1356-L1358)

```diff
-       closeChest() {
-         const CC = this.core.LPC();
-         return this.afterCall(), CC
+       seekToPosition(FF) {
+         this.seekToTime(this.timeline.toTime(FF))
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1360-L1362` → after: `L1780-L1781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1780-L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L1780-L1781) · [Before (L1360-L1362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L1360-L1362)

```diff
-       itemAttributesBatch(CC) {
-         const DC = this.core.qPC(CC);
-         return this.afterCall(), DC
+       seekBy(FF) {
+         this.seekToPosition(this.timeline.toPosition(this.clock.timeMs()) + FF)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1364-L1366` → after: `L1783-L1784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1783-L1784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L1783-L1784) · [Before (L1364-L1366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L1364-L1366)

```diff
-       itemNames() {
-         const CC = this.core.PJ();
-         return this.afterCall(), CC
+       stepFrame(FF) {
+         this.clock.pause(), this.seekBy(FF * vp * 1e3)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1368-L1370` → after: `L1786-L1788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1786-L1788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L1786-L1788) · [Before (L1368-L1370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L1368-L1370)

```diff
-       blockProps() {
-         const CC = this.core.aPC();
-         return this.afterCall(), CC
+       setSpeed(FF) {
+         var jF;
+         this.clock.setSpeed(FF), null === (jF = this.domLayer) || void 0 === jF || jF.setSpeed(FF), this.emit()
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1372-L1374` → after: `L1790-L1791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1790-L1791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L1790-L1791) · [Before (L1372-L1374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L1372-L1374)

```diff
-       itemProps() {
-         const CC = this.core.tPC();
-         return this.afterCall(), CC
+       setSkipInactive(FF) {
+         this.skipInactive = FF, this.emit()
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1376-L1378` → after: `L1793-L1796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1793-L1796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L1793-L1796) · [Before (L1376-L1378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L1376-L1378)

```diff
-       salvageRecipe(CC) {
-         const DC = this.core.KAC(CC);
-         return this.afterCall(), DC
+       goToChapter(FF) {
+         const jF = this.clock.timeMs(),
+           pF = 1 === FF ? this.chapters.find((FF => FF.startMs > jF + 500)) : this.chapters.findLast((FF => FF.startMs < jF - 2e3));
+         void 0 !== pF && this.seekToTime(pF.startMs)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1380-L1382` → after: `L1798-L1800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1798-L1800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L1798-L1800) · [Before (L1380-L1382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L1380-L1382)

```diff
-       craftingView(CC, DC, lC) {
-         const oC = this.core.hPC(CC, DC, lC);
-         return this.afterCall(), oC
+       destroy() {
+         var FF;
+         cancelAnimationFrame(this.frame), this.urlRefresher.destroy(), this.annotations.destroy(), null === (FF = this.domLayer) || void 0 === FF || FF.destroy(), this.videoLayer.destroy(), this.stage.destroy(), this.listeners.clear()
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1384-L1386` → after: `L1802-L1803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1802-L1803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L1802-L1803) · [Before (L1384-L1386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L1384-L1386)

```diff
-       directorView() {
-         const CC = this.core.yPC();
-         return this.afterCall(), CC
+       getNotice(FF) {
+         return this.annotations.isHiddenAt(FF) ? "tabHidden" : this.videoLayer.failedAt(FF) && !this.urlRefresher.refreshing ? "videoFailed" : null !== this.domLayer || this.videoLayer.visible ? this.annotations.isVideoGapAt(FF) ? "videoGap" : null : "nothingToShow"
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1388-L1390` → after: `L1805-L1813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1805-L1813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L1805-L1813) · [Before (L1388-L1390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L1388-L1390)

```diff
-       directorDefaultPose() {
-         const CC = this.core.kPC();
-         return this.afterCall(), CC
+       applySkips() {
+         var FF;
+         if (!this.clock.playing) return;
+         const jF = this.clock.timeMs(),
+           pF = this.timeline.nextPlayableTime(jF);
+         if (null === pF) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
+         const HF = this.skipInactive ? this.annotations.inactiveRanges.find((FF => pF >= FF.startMs && pF < FF.endMs - 500)) : void 0,
+           oF = null !== (FF = null === HF || void 0 === HF ? void 0 : HF.endMs) && void 0 !== FF ? FF : pF;
+         oF !== jF && this.seekToTime(oF)
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1392-L1394` → after: `L1815-L1816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1815-L1816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L1815-L1816) · [Before (L1392-L1394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L1392-L1394)

```diff
-       directorEntity(CC) {
-         const DC = this.core.QPC(CC);
-         return this.afterCall(), DC
+       seekToTime(FF) {
+         this.ended = !1, this.clock.seek(Math.max(this.timeline.startMs, Math.min(this.timeline.endMs, FF))), this.videoLayer.noteClockJump(), this.syncDom(), this.emit()
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1396-L1398` → after: `L1818-L1820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1818-L1820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L1818-L1820) · [Before (L1396-L1398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L1396-L1398)

```diff
-       directorPose(CC, DC, lC, oC, aC, PC) {
-         const AC = this.core.rPC(CC, DC, lC, oC, aC, PC);
-         return this.afterCall(), AC
+       syncDom() {
+         var FF;
+         null === (FF = this.domLayer) || void 0 === FF || FF.sync(this.clock.timeMs(), this.clock.playing)
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1400-L1402` → after: `L1822-L2534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1822-L2534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L1822-L2534) · [Before (L1400-L1402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L1400-L1402)

```diff
-       passTimings(CC) {
-         const DC = this.core.HPC(CC);
-         return this.afterCall(), DC
+       emit() {
+         this.emitState(this.getState())
+       }
+       emitState(FF) {
+         this.lastState = FF;
+         for (const jF of this.listeners) jF(FF)
+       }
+     }
+     const Kp = 2500,
+       zp = 5;
+ 
+     function Cp(FF) {
+       let {
+         label: jF,
+         dz: pF,
+         wide: HF = !1
+ ... (697 more added lines; see GitHub link above)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1404-L1406` → after: `L2536-L2541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2536-L2541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/313.js#L2536-L2541) · [Before (L1404-L1406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/313.js#L1404-L1406)

```diff
-       drawCensus() {
-         const CC = this.core.iPC();
-         return this.afterCall(), CC
+ 
+       function fF(FF) {
+         let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         yF !== JF && (LF.current = yF), CF((pF => {
+           (0, XF.h)(pF, Yp, yF), (0, XF.h)(pF, Xp, (0, MF.h)(FF)), jF && (0, XF.h)(pF, Qp, null)
+         }))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/314.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/314.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L4-L6` → after: `L5-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L5-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/314.js#L5-L9) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/314.js#L4-L6)

```diff
-   43392: (CC, DC, lC) => {
-     lC.r(DC), lC.d(DC, {
-       BloxdInformation: () => kC
+   43265: (FF, jF, pF) => {
+     pF.d(jF, {
+       c: () => TW,
+       f: () => LW,
+       h: () => qK
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L8-L80` → after: `L11-L6852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L11-L6852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/314.js#L11-L6852) · [Before (L8-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/314.js#L8-L80)

```diff
-     var oC = lC(1312),
-       aC = lC(81),
-       PC = lC(125),
-       AC = lC(1700),
-       KC = lC(157),
-       LC = lC(1581),
-       vC = lC(1431);
-     const bC = (0, aC.lazy)((() => Promise.all([lC.e(141), lC.e(717)]).then((() => lC(7746))))),
-       cC = (0, aC.lazy)((() => lC.e(143).then((() => lC(7761)))));
- 
-     function hC() {
-       return (0, vC.jsxs)("div", {
-         className: "LegalText",
-         children: [(0, vC.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: "Security Exploit Bounty Program"
- ... (57 more removed lines; see GitHub link above)
+     var HF, oF = Object.defineProperty,
+       vF = (FF, jF, pF) => ((FF, jF, pF) => jF in FF ? oF(FF, jF, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: pF
+       }) : FF[jF] = pF)(FF, "symbol" !== typeof jF ? jF + "" : jF, pF),
+       WF = Object.defineProperty,
+       tF = (FF, jF, pF) => ((FF, jF, pF) => jF in FF ? WF(FF, jF, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: pF
+       }) : FF[jF] = pF)(FF, "symbol" !== typeof jF ? jF + "" : jF, pF),
+       KF = (FF => (FF[FF.Document = 0] = "Document", FF[FF.DocumentType = 1] = "DocumentType", FF[FF.Element = 2] = "Element", FF[FF.Text = 3] = "Text", FF[FF.CDATA = 4] = "CDATA", FF[FF.Comment = 5] = "Comment", FF))(KF || {});
+     const zF = {
+ ... (6826 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L84-L93` → after: `L6856-L8619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR6856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L6856-L8619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/314.js#L6856-L8619) · [Before (L84-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/314.js#L84-L93)

```diff
-       const {
-         t: CC
-       } = (0, oC.E)(), [DC, lC] = (0, aC.useState)("partnersAndCredits"), kC = {
-         partnersAndCredits: {
-           title: PC.featureFlags.usePartnerLinks ? CC("homePage:partnersAndCredits") : CC("homePage:credits"),
-           content: (0, vC.jsxs)(vC.Fragment, {
-             children: [(0, vC.jsx)("div", {
-               className: "BloxdInformationHeader FullyFancyText",
-               children: PC.featureFlags.usePartnerLinks ? CC("homePage:partnersAndCredits") : CC("homePage:credits")
-             }), PC.featureFlags.usePartnerLinks && "\n\t\t\t\t\tPartners:\n\n\t\t\t\t\tcrazygames.com - https://www.crazygames.com/c/io\n\t\t\t\t\tnow.gg - https://now.gg/\n\t\t\t\t\tminijuegos.com - https://www.minijuegos.com/\n\t\t\t\t\tkevin.games - https://kevin.games/\n\t\t\ … [truncated]
+       return [Sv("MutationObserver").constructor, Gv.MutationObserver ?? (() => {})]
+     }
+     let Pv = Date.now;
+ 
+     function Nv(FF, jF, pF) {
+       try {
+         if (!(jF in FF)) return () => {};
+         const HF = FF[jF],
+           oF = pF(HF);
+         return "function" === typeof oF && (oF.prototype = oF.prototype || {}, Object.defineProperties(oF, {
+           __rrweb_original__: {
+             enumerable: !1,
+             value: HF
+           }
+         })), FF[jF] = oF, () => {
+           FF[jF] = HF
+ ... (1748 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L96-L102` → after: `L8872-L8908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR8872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L8872-L8908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/314.js#L8872-L8908) · [Before (L96-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/314.js#L96-L102)

```diff
-         bloxdIngameRules: {
-           title: CC("homePage:bloxdIngameRules"),
-           content: (0, vC.jsxs)(vC.Fragment, {
-             children: [(0, vC.jsx)("div", {
-               className: "BloxdInformationHeader FullyFancyText",
-               children: CC("homePage:bloxdIngameRules")
-             }), "\n\t\t\t\t\t1. Be respectful of others.\n\n\t\t\t\t\t2. Don't harass or bully other players.\n\n\t\t\t\t\t3. Discriminatory jokes and hate speech (attacks on an individual or group based on their race, ethnicity, national origin, sex, gender, sexual orientation,  … [truncated]
+         EF = tj(iF);
+       let dF;
+       sW();
+       let nF = 0;
+       const BF = FF => {
+         for (const jF of MF || []) jF.eventProcessor && (FF = jF.eventProcessor(FF));
+         return yF && !aF && (FF = yF(FF)), FF
+       };
+       Xt = (FF, oF) => {
+         var vF;
+         const WF = FF;
+         if (WF.timestamp = Pv(), !(null == (vF = wW[0]) ? void 0 : vF.isFrozen()) || WF.type === TW.FullSnapshot || WF.type === TW.IncrementalSnapshot && WF.data.source === LW.Mutation || wW.forEach((FF => FF.unfreeze())), fF) null == jF || jF(BF(WF), oF);
+         else if (aF) {
+           const FF = {
+             type: "rrweb",
+             event: BF(WF),
+ ... (21 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L105-L109` → after: `L8911-L8932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR8911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L8911-L8932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/314.js#L8911-L8932) · [Before (L105-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/314.js#L105-L109)

```diff
-         privacyPolicy: {
-           title: CC("homePage:privacyPolicy"),
-           content: (0, vC.jsx)(aC.Suspense, {
-             fallback: null,
-             children: (0, vC.jsx)(bC, {})
+         UF = FF => Xt({
+           type: TW.IncrementalSnapshot,
+           data: {
+             source: LW.Scroll,
+             ...FF
+           }
+         }),
+         eF = FF => Xt({
+           type: TW.IncrementalSnapshot,
+           data: {
+             source: LW.CanvasMutation,
+             ...FF
+           }
+         }),
+         GF = new Ot({
+           mutationCb: AF,
+ ... (6 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L112-L116` → after: `L8981-L9059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR8981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L8981-L9059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/314.js#L8981-L9059) · [Before (L112-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/314.js#L112-L116)

```diff
-         termsOfService: {
-           title: CC("homePage:termsOfService"),
-           content: (0, vC.jsx)(aC.Suspense, {
-             fallback: null,
-             children: (0, vC.jsx)(cC, {})
+         mirror: Mt
+       });
+       Qt = function() {
+         let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         if (!hF) return;
+         Xt({
+           type: TW.Meta,
+           data: {
+             href: window.location.href,
+             width: KW(),
+             height: tW()
+           }
+         }, FF), GF.reset(), cF.init(), wW.forEach((FF => FF.lock()));
+         const jF = function(FF, jF) {
+           const {
+             mirror: pF = new XF,
+ ... (63 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L119-L121` → after: `L9262-L9318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR9262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L9262-L9318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/314.js#L9262-L9318) · [Before (L119-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/314.js#L119-L121)

```diff
-         securityExploitBounties: {
-           title: CC("homePage:securityExploitBounties"),
-           content: (0, vC.jsx)(hC, {})
+         oF = FF.performance && FF.performance.now ? FF.performance.now.bind(FF.performance) : Date.now;
+       const vF = (WF = FF.navigator.userAgent, new RegExp(["MSIE ", "Trident/", "Edge/"].join("|")).test(WF) ? 1 : 0);
+       var WF;
+ 
+       function tF(FF, jF) {
+         this.scrollLeft = FF, this.scrollTop = jF
+       }
+ 
+       function KF(FF) {
+         if (null === FF || "object" !== typeof FF || void 0 === FF.behavior || "auto" === FF.behavior || "instant" === FF.behavior) return !0;
+         if ("object" === typeof FF && "smooth" === FF.behavior) return !1;
+         throw new TypeError("behavior member of ScrollOptions " + FF.behavior + " is not a valid value for enumeration ScrollBehavior.")
+       }
+ 
+       function zF(FF, jF) {
+         return "Y" === jF ? FF.clientHeight + vF < FF.scrollHeight : "X" === jF ? FF.clientWidth + vF < FF.scrollWidth : void 0
+ ... (41 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L123-L130` → after: `L9320-L10138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR9320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L9320-L10138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/314.js#L9320-L10138) · [Before (L123-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/314.js#L123-L130)

```diff
-       };
-       return (0, vC.jsxs)("div", {
-         className: "BloxdInformation",
-         children: [(0, vC.jsxs)("div", {
-           className: "BloxdInformationSectionList",
-           children: [Object.keys(kC).map((oC => (0, vC.jsx)(AC.P, {
-             active: DC === oC,
-             onClick: () => {
+         const FF = arguments[0].left,
+           jF = arguments[0].top;
+         iF.call(this, this, "undefined" === typeof FF ? this.scrollLeft : ~~FF, "undefined" === typeof jF ? this.scrollTop : ~~jF)
+       }, pF.prototype.scrollBy = function() {
+         void 0 !== arguments[0] && (!0 !== KF(arguments[0]) ? this.scroll({
+           left: ~~arguments[0].left + this.scrollLeft,
+           top: ~~arguments[0].top + this.scrollTop,
+           behavior: arguments[0].behavior
+         }) : HF.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left + this.scrollLeft : ~~arguments[0] + this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top + this.scrollTop : ~~arguments[1] + this.scrollTop))
+       }, pF.prototype.scrollIntoView = function() {
+         if (!0 === KF(arguments[0])) return void HF.scrollIntoView.call(this, void 0 === arguments[0] || arguments[0]);
+         const pF = function(FF) {
+             for (; FF !== jF.body && !1 === qF(FF);) FF = FF.parentNode || FF.host;
+             return FF
+           }(this),
+           oF = pF.getBoundingClientRect(),
+ ... (803 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L133-L141` → after: `L10375-L10403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR10375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L10375-L10403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/314.js#L10375-L10403) · [Before (L133-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/314.js#L133-L141)

```diff
-             children: CC(kC[oC].title)
-           }, oC))), PC.featureFlags.usePartnerLinks && (0, vC.jsx)(vC.Fragment, {
-             children: (0, vC.jsxs)(AC.P, {
-               onClick: () => {
-                 window.open("https://www.crazygames.com/c/io")
-               },
-               children: [(0, vC.jsx)(LC.b, {
-                 name: "arrow-up-right-from-square"
-               }), " Crazy Games"]
+             recordSpeed: At({
+               normalSpeed: FF => FF.timer.speed
+             }),
+             restoreSpeed: FF => {
+               FF.timer.setSpeed(FF.normalSpeed)
+             }
+           }
+         })), this.speedService.start(), this.speedService.subscribe((FF => {
+           this.emitter.emit(EW.StateChange, {
+             speed: FF
+           })
+         })), this.mediaManager = new oK({
+           warn: this.warn.bind(this),
+           service: this.service,
+           speedService: this.speedService,
+           emitter: this.emitter,
+ ... (13 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L143-L151` → after: `L10405-L11240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR10405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L10405-L11240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/314.js#L10405-L11240) · [Before (L143-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/314.js#L143-L151)

```diff
-           })]
-         }), (0, vC.jsx)("div", {
-           className: "BloxdInformationContentWrapper",
-           children: kC[DC].content
-         }), (0, vC.jsxs)("div", {
-           className: "BloxdInformationText",
-           children: ["SiteUsed: ", KC.siteUsed, " | SubSiteUsed: ", KC.subsiteUsed]
-         })]
-       })
+           }), 0)
+         }
+         tF && setTimeout((() => {
+           var FF;
+           this.firstFullSnapshot || (this.firstFullSnapshot = tF, this.rebuildFullSnapshot(tF), null == (FF = this.iframe.contentWindow) || FF.scrollTo(tF.data.initialOffset))
+         }), 1), this.service.state.context.events.find(CK) && this.mouse.classList.add("touch-device")
+       }
+       get timer() {
+         return this.service.state.context.timer
+       }
+       on(FF, jF) {
+         return this.emitter.on(FF, jF), this
+       }
+       off(FF, jF) {
+         return this.emitter.off(FF, jF), this
+       }
+ ... (820 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/315.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/315.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L4` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/315.js#L5) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/315.js#L4)

```diff
-   43401: (CC, DC, lC) => {
+   43279: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L6-L7` → after: `L7-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L7-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/315.js#L7-L24) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/315.js#L6-L7)

```diff
-       blankPhotoCode: () => LC,
-       reportBlankPhoto: () => vC
+       FirebaseError: () => HF.e,
+       SDK_VERSION: () => HF.f,
+       _DEFAULT_ENTRY_NAME: () => HF.g,
+       PoF: () => HF.j,
+       _addOrOverwriteComponent: () => HF.n,
+       _apps: () => HF.p,
+       _clearComponents: () => HF.r,
+       _components: () => HF.s,
+       _getProvider: () => HF.u,
+       _registerComponent: () => HF.v,
+       _removeServiceInstance: () => HF.x,
+       deleteApp: () => HF.z,
+       getApp: () => HF.D,
+       getApps: () => HF.C,
+       initializeApp: () => HF.G,
+       onLog: () => HF.J,
+ ... (2 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L9-L25` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/315.js#L26-L27) · [Before (L9-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/315.js#L9-L25)

```diff
-     var oC = lC(2033),
-       aC = lC(1450),
-       PC = lC(125),
-       AC = lC(324),
-       KC = lC(5434);
- 
-     function LC(CC, DC, lC, oC, aC) {
-       return `${CC}-${DC}-${null===lC?"noloss":lC>=oC?"loss_photo":`loss_${(0,KC.k)(oC-lC)}`}-${aC}`
-     }
- 
-     function vC(CC, DC, lC, KC) {
-       var vC, bC;
-       const cC = (0, PC.getOperatingSystem)(),
-         hC = "ios" === cC ? `ios_${(0,AC.b)()}` : cC,
-         kC = LC(null !== (vC = null === (bC = (0, aC.U)().gameRender()) || void 0 === bC ? void 0 : bC.renderer) && void 0 !== vC ? vC : "unknown", hC, KC, lC, DC);
-       (0, oC.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${CC} times on ${(0,PC.getBrowserName)()}, then ${DC}`), kC)
- ... (1 more removed lines; see GitHub link above)
+     var HF = pF(43283);
+     (0, HF.M)("firebase", "9.23.0", "app")
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/316.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/316.js` (60 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L4` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/316.js#L5) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/316.js#L4)

```diff
-   43433: (CC, DC, lC) => {
+   43296: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L8-L9` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/316.js#L26) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/316.js#L8-L9)

```diff
-       j: () => yC,
-       k: () => iC,
+       i: () => tF,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L11-L13` → after: `L28-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L28-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/316.js#L28-L30) · [Before (L11-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/316.js#L11-L13)

```diff
-       p: () => rC,
-       r: () => QC,
-       s: () => kC
+       q: () => nF,
+       t: () => LF,
+       w: () => QF
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L15-L29` → after: `L32-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L32-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/316.js#L32-L40) · [Before (L15-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/316.js#L15-L29)

```diff
-     var oC = lC(39144),
-       aC = lC(39268),
-       PC = lC(39177),
-       AC = lC(43439),
-       KC = lC(42763),
-       LC = lC(42552),
-       vC = lC(42594),
-       bC = lC(42557),
-       cC = lC(39182);
-     const hC = Object.freeze(new oC.e(0, 0, 0, 0)),
-       kC = Object.freeze(oC.k.Zero()),
-       QC = Object.freeze(oC.i.Zero()),
-       rC = Object.freeze(LC.b.Zero()),
-       yC = Object.freeze(aC.e.Black()),
-       iC = Object.freeze(new aC.f(0, 0, 0, 0)),
+     const HF = function(FF) {
+         const jF = [];
+         let pF = 0;
+         for (let HF = 0; HF < FF.length; HF++) {
+           let oF = FF.charCodeAt(HF);
+           oF < 128 ? jF[pF++] = oF : oF < 2048 ? (jF[pF++] = oF >> 6 | 192, jF[pF++] = 63 & oF | 128) : 55296 === (64512 & oF) && HF + 1 < FF.length && 56320 === (64512 & FF.charCodeAt(HF + 1)) ? (oF = 65536 + ((1023 & oF) << 10) + (1023 & FF.charCodeAt(++HF)), jF[pF++] = oF >> 1 … [truncated]
+         }
+         return jF
+       },
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L31-L33` → after: `L42-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L42-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/316.js#L42-L183) · [Before (L31-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/316.js#L31-L33)

```diff
-         key: 0,
-         repeatCount: 0,
-         EP: 2
+         byteToCharMap_: null,
+         charToByteMap_: null,
+         byteToCharMapWebSafe_: null,
+         charToByteMapWebSafe_: null,
+         ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
+         get ENCODED_VALS() {
+           return this.ENCODED_VALS_BASE + "+/="
+         },
+         get ENCODED_VALS_WEBSAFE() {
+           return this.ENCODED_VALS_BASE + "-_."
+         },
+         HAS_NATIVE_SUPPORT: "function" === typeof atob,
+         encodeByteArray(FF, jF) {
+           if (!Array.isArray(FF)) throw Error("encodeByteArray takes an array as a parameter");
+           this.init_();
+           const pF = jF ? this.byteToCharMapWebSafe_ : this.byteToCharMap_,
+ ... (126 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L36-L55` → after: `L186-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L186-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/316.js#L186-L194) · [Before (L36-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/316.js#L36-L55)

```diff
-       static _PrepareAnimation(CC, DC, lC, PC, AC, KC, vC, bC) {
-         let cC;
-         if (!isNaN(parseFloat(AC)) && isFinite(AC) ? cC = RC.ANIMATIONTYPE_FLOAT : AC instanceof oC.e ? cC = RC.ANIMATIONTYPE_QUATERNION : AC instanceof oC.k ? cC = RC.ANIMATIONTYPE_VECTOR3 : AC instanceof oC.i ? cC = RC.ANIMATIONTYPE_VECTOR2 : AC instanceof aC.e ? cC = RC.ANIMAT … [truncated]
-         const hC = new RC(CC, DC, lC, cC, vC),
-           kC = [{
-             frame: 0,
-             value: AC
-           }, {
-             frame: PC,
-             value: KC
-           }];
-         return hC.setKeys(kC), void 0 !== bC && hC.setEasingFunction(bC), hC
-       }
-       get runtimeAnimations() {
-         return this._runtimeAnimations
-       }
- ... (4 more removed lines; see GitHub link above)
+       constructor() {
+         this.reject = () => {}, this.resolve = () => {}, this.promise = new Promise(((FF, jF) => {
+           this.resolve = FF, this.reject = jF
+         }))
+       }
+       wrapCallback(FF) {
+         return (jF, pF) => {
+           jF ? this.reject(jF) : this.resolve(pF), "function" === typeof FF && (this.promise.catch((() => {})), 1 === FF.length ? FF(jF) : FF(jF, pF))
+         }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L57-L58` → after: `L196-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L196-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/316.js#L196-L224) · [Before (L57-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/316.js#L57-L58)

```diff
-       constructor(CC, DC, lC, oC, aC, PC) {
-         this.name = CC, this.targetProperty = DC, this.framePerSecond = lC, this.dataType = oC, this.EP = aC, this.enableBlending = PC, this._easingFunction = null, this._runtimeAnimations = new Array, this._events = new Array, this.blendingSpeed = .01, this._ranges = {}, this._c … [truncated]
+     }
+ 
+     function lF() {
+       return "undefined" !== typeof navigator && "string" === typeof navigator.userAgent ? navigator.userAgent : ""
+     }
+ 
+     function sF() {
+       return "undefined" !== typeof window && !!(window.cordova || window.phonegap || window.PhoneGap) && /ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(lF())
+     }
+ 
+     function ZF() {
+       const FF = "object" === typeof chrome ? chrome.runtime : "object" === typeof browser ? browser.runtime : void 0;
+       return "object" === typeof FF && void 0 !== FF.id
+     }
+ 
+     function yF() {
+ ... (13 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L60-L63` → after: `L226-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L226-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/316.js#L226-L230) · [Before (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/316.js#L60-L63)

```diff
-       toString(CC) {
-         let DC = "Name: " + this.name + ", property: " + this.targetProperty;
-         if (DC += ", datatype: " + ["Float", "tQ", "Quaternion", "Matrix", "Color3", "Vector2"][this.dataType], DC += ", nKeys: " + (this._keys ? this._keys.length : "none"), DC += ", nRanges: " + (this._ranges ? Object.keys(this._ranges).length : "none"), CC) {
-           DC += ", Ranges: {";
+     }
+ 
+     function DF() {
+       return new Promise(((FF, jF) => {
+         try {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L65-L66` → after: `L232-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L232-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/316.js#L232-L243) · [Before (L65-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/316.js#L65-L66)

```diff
-           for (const lC in this._ranges) CC || (DC += ", "), CC = !1, DC += lC;
-           DC += "}"
+           const HF = "validate-browser-context-for-indexeddb-analytics-module",
+             oF = self.indexedDB.open(HF);
+           oF.onsuccess = () => {
+             oF.result.close(), pF || self.indexedDB.deleteDatabase(HF), FF(!0)
+           }, oF.onupgradeneeded = () => {
+             pF = !1
+           }, oF.onerror = () => {
+             var FF;
+             jF((null === (FF = oF.error) || void 0 === FF ? void 0 : FF.message) || "")
+           }
+         } catch (pF) {
+           jF(pF)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L68-L71` → after: `L245-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L245-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/316.js#L245-L253) · [Before (L68-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/316.js#L68-L71)

```diff
-         return DC
-       }
-       addEvent(CC) {
-         this._events.push(CC), this._events.sort(((CC, DC) => CC.frame - DC.frame))
+       }))
+     }
+ 
+     function hF() {
+       return !("undefined" === typeof navigator || !navigator.cookieEnabled)
+     }
+     class bF extends Error {
+       constructor(FF, jF, pF) {
+         super(jF), this.code = FF, this.customData = pF, this.name = "FirebaseError", Object.setPrototypeOf(this, bF.prototype), Error.captureStackTrace && Error.captureStackTrace(this, OF.prototype.create)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L73-L74` → after: `L255-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L255-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/316.js#L255-L258) · [Before (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/316.js#L73-L74)

```diff
-       removeEvents(CC) {
-         for (let DC = 0; DC < this._events.length; DC++) this._events[DC].frame === CC && (this._events.splice(DC, 1), DC--)
+     }
+     class OF {
+       constructor(FF, jF, pF) {
+         this.service = FF, this.serviceName = jF, this.errors = pF
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L76-L77` → after: `L260-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L260-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/316.js#L260-L271) · [Before (L76-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/316.js#L76-L77)

```diff
-       getEvents() {
-         return this._events
+       create(FF) {
+         const jF = (arguments.length <= 1 ? void 0 : arguments[1]) || {},
+           pF = `${this.service}/${FF}`,
+           HF = this.errors[FF],
+           oF = HF ? function(FF, jF) {
+             return FF.replace(YF, ((FF, pF) => {
+               const HF = jF[pF];
+               return null != HF ? String(HF) : `<${pF}?>`
+             }))
+           }(HF, jF) : "Error",
+           vF = `${this.serviceName}: ${oF} (${pF}).`;
+         return new bF(pF, vF, jF)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L79-L80` → after: `L273-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L273-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/316.js#L273-L292) · [Before (L79-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/316.js#L79-L80)

```diff
-       createRange(CC, DC, lC) {
-         this._ranges[CC] || (this._ranges[CC] = new AC.d(CC, DC, lC))
+     }
+     const YF = /\{\$([^}]+)}/g;
+ 
+     function XF(FF) {
+       for (const jF in FF)
+         if (Object.prototype.hasOwnProperty.call(FF, jF)) return !1;
+       return !0
+     }
+ 
+     function QF(FF, jF) {
+       if (FF === jF) return !0;
+       const pF = Object.keys(FF),
+         HF = Object.keys(jF);
+       for (const oF of pF) {
+         if (!HF.includes(oF)) return !1;
+         const pF = FF[oF],
+ ... (4 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L82-L84` → after: `L294-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L294-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/316.js#L294-L313) · [Before (L82-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/316.js#L82-L84)

```diff
-       deleteRange(CC) {
-         let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         const lC = this._ranges[CC];
+       for (const oF of HF)
+         if (!pF.includes(oF)) return !1;
+       return !0
+     }
+ 
+     function mF(FF) {
+       return null !== FF && "object" === typeof FF
+     }
+ 
+     function IF(FF) {
+       const jF = [];
+       for (const [pF, HF] of Object.entries(FF)) Array.isArray(HF) ? HF.forEach((FF => {
+         jF.push(encodeURIComponent(pF) + "=" + encodeURIComponent(FF))
+       })) : jF.push(encodeURIComponent(pF) + "=" + encodeURIComponent(HF));
+       return jF.length ? "&" + jF.join("&") : ""
+     }
+ ... (4 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L86-L91` → after: `L315-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L315-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/316.js#L315-L316) · [Before (L86-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/316.js#L86-L91)

```diff
-           if (DC) {
-             const CC = lC.from,
-               DC = lC.to;
-             for (let lC = this._keys.length - 1; lC >= 0; lC--) this._keys[lC].frame >= CC && this._keys[lC].frame <= DC && this._keys.splice(lC, 1)
-           }
-           this._ranges[CC] = null
+           const [pF, HF] = FF.split("=");
+           jF[decodeURIComponent(pF)] = decodeURIComponent(HF)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L94-L95` → after: `L340-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L340-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/316.js#L340-L343) · [Before (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/316.js#L94-L95)

```diff
-       getRange(CC) {
-         return this._ranges[CC]
+       next(FF) {
+         this.forEachObserver((jF => {
+           jF.next(FF)
+         }))
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L97-L98` → after: `L345-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L345-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/316.js#L345-L348) · [Before (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/316.js#L97-L98)

```diff
-       getKeys() {
-         return this._keys
+       error(FF) {
+         this.forEachObserver((jF => {
+           jF.error(FF)
+         })), this.close(FF)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L100-L103` → after: `L350-L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L350-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/316.js#L350-L353) · [Before (L100-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/316.js#L100-L103)

```diff
-       getHighestFrame() {
-         let CC = 0;
-         for (let DC = 0, lC = this._keys.length; DC < lC; DC++) CC < this._keys[DC].frame && (CC = this._keys[DC].frame);
-         return CC
+       complete() {
+         this.forEachObserver((FF => {
+           FF.complete()
+         })), this.close()
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L105-L106` → after: `L355-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L355-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/316.js#L355-L373) · [Before (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/316.js#L105-L106)

```diff
-       getEasingFunction() {
-         return this._easingFunction
+       subscribe(FF, jF, pF) {
+         let HF;
+         if (void 0 === FF && void 0 === jF && void 0 === pF) throw new Error("Missing Observer.");
+         HF = function(FF, jF) {
+           if ("object" !== typeof FF || null === FF) return !1;
+           for (const pF of jF)
+             if (pF in FF && "function" === typeof FF[pF]) return !0;
+           return !1
+         }(FF, ["next", "error", "complete"]) ? FF : {
+           next: FF,
+           error: jF,
+           complete: pF
+         }, void 0 === HF.next && (HF.next = fF), void 0 === HF.error && (HF.error = fF), void 0 === HF.complete && (HF.complete = fF);
+         const oF = this.unsubscribeOne.bind(this, this.observers.length);
+         return this.finalized && this.task.then((() => {
+           try {
+ ... (3 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L108-L109` → after: `L375-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L375-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/316.js#L375-L376) · [Before (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/316.js#L108-L109)

```diff
-       setEasingFunction(CC) {
-         this._easingFunction = CC
+       unsubscribeOne(FF) {
+         void 0 !== this.observers && void 0 !== this.observers[FF] && (delete this.observers[FF], this.observerCount -= 1, 0 === this.observerCount && void 0 !== this.onNoObservers && this.onNoObservers(this))
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L111-L112` → after: `L378-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L378-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/316.js#L378-L380) · [Before (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/316.js#L111-L112)

```diff
-       floatInterpolateFunction(CC, DC, lC) {
-         return (0, PC.Lerp)(CC, DC, lC)
+       forEachObserver(FF) {
+         if (!this.finalized)
+           for (let jF = 0; jF < this.observers.length; jF++) this.sendOne(jF, FF)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L114-L115` → after: `L382-L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L382-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/316.js#L382-L389) · [Before (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/316.js#L114-L115)

```diff
-       floatInterpolateFunctionWithTangents(CC, DC, lC, oC, aC) {
-         return (0, PC.Hermite)(CC, DC, lC, oC, aC)
+       sendOne(FF, jF) {
+         this.task.then((() => {
+           if (void 0 !== this.observers && void 0 !== this.observers[FF]) try {
+             jF(this.observers[FF])
+           } catch (pF) {
+             "undefined" !== typeof console && console.error && console.error(pF)
+           }
+         }))
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L117-L118` → after: `L391-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L391-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/316.js#L391-L394) · [Before (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/316.js#L117-L118)

```diff
-       quaternionInterpolateFunction(CC, DC, lC) {
-         return oC.e.Slerp(CC, DC, lC)
+       close(FF) {
+         this.finalized || (this.finalized = !0, void 0 !== FF && (this.finalError = FF), this.task.then((() => {
+           this.observers = void 0, this.onNoObservers = void 0
+         })))
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L120-L121` → after: `L396-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L396-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/316.js#L396-L468) · [Before (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/316.js#L120-L121)

```diff
-       quaternionInterpolateFunctionWithTangents(CC, DC, lC, aC, PC) {
-         return oC.e.Hermite(CC, DC, lC, aC, PC).normalize()
+     }
+ 
+     function fF() {}
+     const aF = 1e3,
+       VF = 2,
+       EF = 144e5,
+       dF = .5;
+ 
+     function nF(FF) {
+       let jF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : VF;
+       const pF = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aF) * Math.pow(jF, FF),
+         HF = Math.round(dF * pF * (Math.random() - .5) * 2);
+       return Math.min(EF, pF + HF)
+     }
+ 
+     function BF(FF) {
+ ... (57 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L123-L124` → after: `L470-L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L470-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/316.js#L470-L541) · [Before (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/316.js#L123-L124)

```diff
-       vector3InterpolateFunction(CC, DC, lC) {
-         return oC.k.Lerp(CC, DC, lC)
+     }
+ 
+     function sF(FF) {
+       return "function" === typeof FF ? lF(FF) : (FF instanceof IDBTransaction && function(FF) {
+         if (zF.has(FF)) return;
+         const jF = new Promise(((jF, pF) => {
+           const HF = () => {
+               FF.removeEventListener("complete", oF), FF.removeEventListener("error", vF), FF.removeEventListener("abort", vF)
+             },
+             oF = () => {
+               jF(), HF()
+             },
+             vF = () => {
+               pF(FF.error || new DOMException("AbortError", "AbortError")), HF()
+             };
+           FF.addEventListener("complete", oF), FF.addEventListener("error", vF), FF.addEventListener("abort", vF)
+ ... (56 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L126-L127` → after: `L543-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L543-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/316.js#L543-L553) · [Before (L126-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/316.js#L126-L127)

```diff
-       vector3InterpolateFunctionWithTangents(CC, DC, lC, aC, PC) {
-         return oC.k.Hermite(CC, DC, lC, aC, PC)
+       getPlatformInfoString() {
+         return this.container.getProviders().map((FF => {
+           if (function(FF) {
+               const jF = FF.getComponent();
+               return "VERSION" === (null === jF || void 0 === jF ? void 0 : jF.type)
+             }(FF)) {
+             const jF = FF.getImmediate();
+             return `${jF.library}/${jF.version}`
+           }
+           return null
+         })).filter((FF => FF)).join(" ")
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L129-L130` → after: `L555-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L555-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/316.js#L555-L619) · [Before (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/316.js#L129-L130)

```diff
-       vector2InterpolateFunction(CC, DC, lC) {
-         return oC.i.Lerp(CC, DC, lC)
+     }
+     const OF = "@firebase/app",
+       YF = "0.9.13",
+       XF = new oF.d("@firebase/app"),
+       QF = "@firebase/app-compat",
+       mF = "@firebase/analytics-compat",
+       IF = "@firebase/analytics",
+       MF = "@firebase/app-check-compat",
+       TF = "@firebase/app-check",
+       LF = "@firebase/auth",
+       xF = "@firebase/auth-compat",
+       fF = "@firebase/database",
+       aF = "@firebase/database-compat",
+       VF = "@firebase/functions",
+       EF = "@firebase/functions-compat",
+       dF = "@firebase/installations",
+ ... (49 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L132-L133` → after: `L621-L666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L621-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/316.js#L621-L666) · [Before (L132-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/316.js#L132-L133)

```diff
-       vector2InterpolateFunctionWithTangents(CC, DC, lC, aC, PC) {
-         return oC.i.Hermite(CC, DC, lC, aC, PC)
+     }
+ 
+     function Hj(FF, jF) {
+       FF.container.addOrOverwriteComponent(jF)
+     }
+ 
+     function oj(FF) {
+       const jF = FF.name;
+       if (jj.has(jF)) return XF.debug(`There were multiple attempts to register component ${jF}.`), !1;
+       jj.set(jF, FF);
+       for (const pF of Fj.values()) pj(pF, FF);
+       return !0
+     }
+ 
+     function vj(FF, jF) {
+       const pF = FF.container.getProvider("heartbeat").getImmediate({
+ ... (30 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L135-L136` → after: `L668-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L668-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/316.js#L668-L669) · [Before (L135-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/316.js#L135-L136)

```diff
-       sizeInterpolateFunction(CC, DC, lC) {
-         return LC.b.Lerp(CC, DC, lC)
+       get automaticDataCollectionEnabled() {
+         return this.checkDestroyed(), this._automaticDataCollectionEnabled
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L138-L139` → after: `L671-L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L671-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/316.js#L671-L672) · [Before (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/316.js#L138-L139)

```diff
-       color3InterpolateFunction(CC, DC, lC) {
-         return aC.e.Lerp(CC, DC, lC)
+       set automaticDataCollectionEnabled(FF) {
+         this.checkDestroyed(), this._automaticDataCollectionEnabled = FF
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L141-L142` → after: `L674-L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L674-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/316.js#L674-L675) · [Before (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/316.js#L141-L142)

```diff
-       color3InterpolateFunctionWithTangents(CC, DC, lC, oC, PC) {
-         return aC.e.Hermite(CC, DC, lC, oC, PC)
+       get name() {
+         return this.checkDestroyed(), this._name
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L144-L145` → after: `L677-L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L677-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/316.js#L677-L678) · [Before (L144-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/316.js#L144-L145)

```diff
-       color4InterpolateFunction(CC, DC, lC) {
-         return aC.f.Lerp(CC, DC, lC)
+       get options() {
+         return this.checkDestroyed(), this._options
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L147-L148` → after: `L680-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L680-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/316.js#L680-L681) · [Before (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/316.js#L147-L148)

```diff
-       color4InterpolateFunctionWithTangents(CC, DC, lC, oC, PC) {
-         return aC.f.Hermite(CC, DC, lC, oC, PC)
+       get config() {
+         return this.checkDestroyed(), this._config
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L150-L151` → after: `L683-L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L683-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/316.js#L683-L684) · [Before (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/316.js#L150-L151)

```diff
-       _getKeyValue(CC) {
-         return "function" === typeof CC ? CC() : CC
+       get container() {
+         return this._container
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L153-L154` → after: `L686-L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L686-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/316.js#L686-L687) · [Before (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/316.js#L153-L154)

```diff
-       evaluate(CC) {
-         return XC.key = 0, this._interpolate(CC, XC)
+       get isDeleted() {
+         return this._isDeleted
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L156-L354` → after: `L689-L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L689-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/316.js#L689-L690) · [Before (L156-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/316.js#L156-L354)

```diff
-       _interpolate(CC, DC) {
-         let lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         if (DC.EP === RC.ANIMATIONLOOPMODE_CONSTANT && DC.repeatCount > 0) return DC.highLimitValue.clone ? DC.highLimitValue.clone() : DC.highLimitValue;
-         const oC = this._keys;
-         let aC;
-         if (this._coreAnimation) aC = this._coreAnimation._key;
-         else {
-           const PC = oC.length;
-           for (aC = DC.key; aC >= 0 && CC < oC[aC].frame;) --aC;
-           for (; aC + 1 <= PC - 1 && CC >= oC[aC + 1].frame;) ++aC;
-           if (DC.key = aC, aC < 0) return lC ? void 0 : this._getKeyValue(oC[0].value);
-           if (aC + 1 > PC - 1) return lC ? void 0 : this._getKeyValue(oC[PC - 1].value);
-           this._key = aC
-         }
-         const PC = oC[aC],
-           AC = oC[aC + 1];
- ... (183 more removed lines; see GitHub link above)
+       set isDeleted(FF) {
+         this._isDeleted = FF
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L356-L358` → after: `L692-L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L692-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/316.js#L692-L695) · [Before (L356-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/316.js#L356-L358)

```diff
-       static _UniversalLerp(CC, DC, lC) {
-         const oC = CC.constructor;
-         return oC.Lerp ? oC.Lerp(CC, DC, lC) : oC.Slerp ? oC.Slerp(CC, DC, lC) : CC.toFixed ? CC * (1 - lC) + lC * DC : DC
+       checkDestroyed() {
+         if (this.isDeleted) throw zj.create("app-deleted", {
+           appName: this._name
+         })
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L362-L378` → after: `L700-L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L700-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/316.js#L700-L703) · [Before (L362-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/316.js#L362-L378)

```diff
-     function EC(CC, DC, lC) {
-       let aC;
-       aC = "object" === typeof DC ? DC : {
-         referenceFrame: DC ?? 0,
-         range: lC,
-         cloneOriginalAnimation: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-         clonedAnimationName: arguments.length > 4 ? arguments[4] : void 0
-       };
-       let PC = CC;
-       aC.cloneOriginalAnimation && (PC = CC.clone(), PC.name = aC.clonedAnimationName || PC.name);
-       const AC = PC.getKeys();
-       if (!AC.length) return PC;
-       const KC = aC.referenceFrame && aC.referenceFrame >= 0 ? aC.referenceFrame : 0;
-       let LC = 0;
-       const vC = AC[0];
-       let bC = AC.length - 1;
- ... (1 more removed lines; see GitHub link above)
+     function gj(FF) {
+       let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+         pF = FF;
+       if ("object" !== typeof jF) {
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L380-L440` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/316.js#L705) · [Before (L380-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/316.js#L380-L440)

```diff
-           referenceValue: vC.value,
-           referencePosition: oC.g.tQ[0],
-           referenceQuaternion: oC.g.Quaternion[0],
-           referenceScaling: oC.g.tQ[1],
-           keyPosition: oC.g.tQ[2],
-           keyQuaternion: oC.g.Quaternion[1],
-           keyScaling: oC.g.tQ[3]
-         };
-       let kC = vC.frame,
-         QC = cC.frame;
-       if (aC.range) {
-         const CC = PC.getRange(aC.range);
-         CC && (kC = CC.from, QC = CC.to)
-       } else kC = aC.fromFrame ?? kC, QC = aC.toFrame ?? QC;
-       kC !== vC.frame && (LC = PC.createKeyForFrame(kC)), QC !== cC.frame && (bC = PC.createKeyForFrame(QC));
-       const rC = PC.getKeys();
- ... (45 more removed lines; see GitHub link above)
+           name: jF
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L443` → after: `L708-L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L708-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/316.js#L708-L727) · [Before (L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/316.js#L443)

```diff
-       return iC && PC.setKeys(iC, !0), PC
+       const oF = Object.assign({
+           name: PF,
+           automaticDataCollectionEnabled: !1
+         }, jF),
+         WF = oF.name;
+       if ("string" !== typeof WF || !WF) throw zj.create("bad-app-name", {
+         appName: String(WF)
+       });
+       if (pF || (pF = (0, vF.C)()), !pF) throw zj.create("no-options");
+       const tF = Fj.get(WF);
+       if (tF) {
+         if ((0, vF.w)(pF, tF.options) && (0, vF.w)(oF, tF.config)) return tF;
+         throw zj.create("duplicate-app", {
+           appName: WF
+         })
+       }
+ ... (4 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L446-L448` → after: `L730-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L730-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/316.js#L730-L737) · [Before (L446-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/316.js#L446-L448)

```diff
-     function xC(CC, DC, lC, oC) {
-       const aC = new RC(CC + "Animation", CC, lC, DC, RC.ANIMATIONLOOPMODE_CONSTANT);
-       return aC.setEasingFunction(oC), aC
+     function ij() {
+       let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : PF;
+       const jF = Fj.get(FF);
+       if (!jF && FF === PF && (0, vF.C)()) return gj();
+       if (!jF) throw zj.create("no-app", {
+         appName: FF
+       });
+       return jF
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L451-L453` → after: `L740-L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L740-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/316.js#L740-L745) · [Before (L451-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/316.js#L451-L453)

```diff
-     function nC(CC, DC, lC, oC, aC, PC, AC, KC, LC, vC, bC) {
-       const cC = RC._PrepareAnimation(CC, lC, oC, aC, PC, AC, KC, LC);
-       return cC ? (DC.YV && (bC = DC.YV()), bC ? bC.beginDirectAnimation(DC, [cC], 0, aC, cC.EP !== RC.ANIMATIONLOOPMODE_CONSTANT, 1, vC) : null) : null
+     function lj() {
+       return Array.from(Fj.values())
+     }
+     async function sj(FF) {
+       const jF = FF.name;
+       Fj.has(jF) && (Fj.delete(jF), await Promise.all(FF.container.getProviders().map((FF => FF.delete()))), FF.isDeleted = !0)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L456-L459` → after: `L748-L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L748-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/316.js#L748-L761) · [Before (L456-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/316.js#L456-L459)

```diff
-     function wC(CC, DC, lC, oC, aC, PC, AC, KC, LC, vC, bC) {
-       const cC = RC._PrepareAnimation(CC, oC, aC, PC, AC, KC, LC, vC);
-       if (!cC) return null;
-       return DC.YV().beginDirectHierarchyAnimation(DC, lC, [cC], 0, PC, 1 === cC.EP, 1, bC)
+     function Zj(FF, jF, pF) {
+       var oF;
+       let vF = null !== (oF = NF[FF]) && void 0 !== oF ? oF : FF;
+       pF && (vF += `-${pF}`);
+       const WF = vF.match(/\s|\//),
+         tF = jF.match(/\s|\//);
+       if (WF || tF) {
+         const FF = [`Unable to register library "${vF}" with version "${jF}":`];
+         return WF && FF.push(`library name "${vF}" contains illegal characters (whitespace or "/")`), WF && tF && FF.push("and"), tF && FF.push(`version name "${jF}" contains illegal characters (whitespace or "/")`), void XF.warn(FF.join(" "))
+       }
+       oj(new HF.h(`${vF}-version`, (() => ({
+         library: vF,
+         version: jF
+       })), "VERSION"))
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L462-L464` → after: `L764-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L764-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/316.js#L764-L766) · [Before (L462-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/316.js#L462-L464)

```diff
-     function uC(CC, DC, lC, oC, aC, PC, AC, KC, LC, vC) {
-       const bC = RC._PrepareAnimation(CC, lC, oC, aC, PC, AC, KC, LC);
-       return bC ? (DC.animations.push(bC), DC.YV().beginAnimation(DC, 0, aC, 1 === bC.EP, 1, vC)) : null
+     function yj(FF, jF) {
+       if (null !== FF && "function" !== typeof FF) throw zj.create("invalid-log-argument");
+       (0, oF.j)(FF, jF)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L467-L480` → after: `L769-L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L769-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/316.js#L769-L770) · [Before (L467-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/316.js#L467-L480)

```diff
-     function jC(CC, DC, lC, oC, aC, PC, AC) {
-       let KC = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
-         LC = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
-         vC = arguments.length > 9 ? arguments[9] : void 0;
-       if (AC <= 0) return lC[CC] = DC, KC && KC(), null;
-       const bC = aC * (AC / 1e3);
-       PC.setKeys(vC ?? [{
-         frame: 0,
-         value: lC[CC].clone ? lC[CC].clone() : lC[CC]
-       }, {
-         frame: bC,
-         value: DC
-       }]), lC.animations || (lC.animations = []), lC.animations.push(PC);
-       return oC.beginAnimation(lC, 0, bC, !1, 1, KC ?? void 0, void 0, LC)
+     function Jj(FF) {
+       (0, oF.h)(FF)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L483-L484` → after: `L775-L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L775-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/316.js#L775-L813) · [Before (L483-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/316.js#L483-L484)

```diff
-     function SC(CC, DC) {
-       bC.e.AppendSerializedAnimations(CC, DC)
+     function hj() {
+       return Dj || (Dj = function(FF, jF) {
+         let {
+           blocked: pF,
+           upgrade: HF,
+           blocking: oF,
+           terminated: vF
+         } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+         const WF = indexedDB.open(FF, jF),
+           tF = ZF(WF);
+         return HF && WF.addEventListener("upgradeneeded", (FF => {
+           HF(ZF(WF.result), FF.oldVersion, FF.newVersion, ZF(WF.transaction), FF)
+         })), pF && WF.addEventListener("blocked", (FF => pF(FF.oldVersion, FF.newVersion, FF))), tF.then((FF => {
+           vF && FF.addEventListener("close", (() => vF())), oF && FF.addEventListener("versionchange", (FF => oF(FF.oldVersion, FF.newVersion, FF)))
+         })).catch((() => {})), tF
+       }("firebase-heartbeat-database", 1, {
+ ... (23 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L488-L502` → after: `L817-L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L817-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/316.js#L817-L860) · [Before (L488-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/316.js#L488-L502)

```diff
-       const DC = new RC(CC.name, CC.property, CC.framePerSecond, CC.dataType, CC.loopBehavior),
-         lC = CC.dataType,
-         PC = [];
-       let AC, KC;
-       for (CC.enableBlending && (DC.enableBlending = CC.enableBlending), CC.blendingSpeed && (DC.blendingSpeed = CC.blendingSpeed), KC = 0; KC < CC.keys.length; KC++) {
-         const DC = CC.keys[KC];
-         let LC, vC, bC;
-         switch (lC) {
-           case RC.ANIMATIONTYPE_FLOAT:
-             AC = DC.values[0], DC.values.length >= 2 && (LC = DC.values[1]), DC.values.length >= 3 && (vC = DC.values[2]), DC.values.length >= 4 && (bC = DC.values[3]);
-             break;
-           case RC.ANIMATIONTYPE_QUATERNION:
-             if (AC = oC.e.FromArray(DC.values), DC.values.length >= 8) {
-               const CC = oC.e.FromArray(DC.values.slice(4, 8));
-               CC.equals(oC.e.Zero()) || (LC = CC)
+       return `${FF.name}!${FF.options.appId}`
+     }
+     class Yj {
+       constructor(FF) {
+         this.container = FF, this._heartbeatsCache = null;
+         const jF = this.container.getProvider("app").getImmediate();
+         this.Es = new Qj(jF), this._heartbeatsCachePromise = this.Es.read().then((FF => (this._heartbeatsCache = FF, FF)))
+       }
+       async triggerHeartbeat() {
+         const FF = this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),
+           jF = Xj();
+         if (null === this._heartbeatsCache && (this._heartbeatsCache = await this._heartbeatsCachePromise), this._heartbeatsCache.lastSentHeartbeatDate !== jF && !this._heartbeatsCache.heartbeats.some((FF => FF.date === jF))) return this._heartbeatsCache.heartbeats.push({
+           date: jF,
+           agent: FF
+         }), this._heartbeatsCache.heartbeats = this._heartbeatsCache.heartbeats.filter((FF => {
+           const jF = new Date(FF.date).valueOf();
+ ... (28 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L504-L506` → after: `L862-L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L862-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/316.js#L862-L864) · [Before (L504-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/316.js#L504-L506)

```diff
-             if (DC.values.length >= 12) {
-               const CC = oC.e.FromArray(DC.values.slice(8, 12));
-               CC.equals(oC.e.Zero()) || (vC = CC)
+             return {
+               heartbeatsToSend: pF,
+               unsentEntries: HF
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L508-L524` → after: `L866-L871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L866-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/316.js#L866-L871) · [Before (L508-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/316.js#L508-L524)

```diff
-             DC.values.length >= 13 && (bC = DC.values[12]);
-             break;
-           case RC.ANIMATIONTYPE_MATRIX:
-             AC = oC.d.FromArray(DC.values), DC.values.length >= 17 && (bC = DC.values[16]);
-             break;
-           case RC.ANIMATIONTYPE_COLOR3:
-             AC = aC.e.FromArray(DC.values), DC.values[3] && (LC = aC.e.FromArray(DC.values[3])), DC.values[4] && (vC = aC.e.FromArray(DC.values[4])), DC.values[5] && (bC = DC.values[5]);
-             break;
-           case RC.ANIMATIONTYPE_COLOR4:
-             AC = aC.f.FromArray(DC.values), DC.values[4] && (LC = aC.f.FromArray(DC.values[4])), DC.values[5] && (vC = aC.f.FromArray(DC.values[5])), DC.values[6] && (bC = DC.values[6]);
-             break;
-           case RC.ANIMATIONTYPE_VECTOR3:
-           default:
-             AC = oC.k.FromArray(DC.values), DC.values[3] && (LC = oC.k.FromArray(DC.values[3])), DC.values[4] && (vC = oC.k.FromArray(DC.values[4])), DC.values[5] && (bC = DC.values[5])
-         }
-         const cC = {};
- ... (1 more removed lines; see GitHub link above)
+           }(this._heartbeatsCache.heartbeats),
+           HF = (0, vF.m)(JSON.stringify({
+             version: 2,
+             heartbeats: jF
+           }));
+         return this._heartbeatsCache.lastSentHeartbeatDate = FF, pF.length > 0 ? (this._heartbeatsCache.heartbeats = pF, await this.Es.overwrite(this._heartbeatsCache)) : (this._heartbeatsCache.heartbeats = [], this.Es.overwrite(this._heartbeatsCache)), HF
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L530-L547` → after: `L874-L876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L874-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/316.js#L874-L876) · [Before (L530-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/316.js#L530-L547)

```diff
-     async function sC(CC, DC) {
-       return await new Promise(((lC, oC) => {
-         const aC = new vC.e;
-         aC.addEventListener("readystatechange", (() => {
-           if (4 == aC.readyState)
-             if (200 == aC.status) {
-               let DC = JSON.parse(aC.responseText);
-               if (DC.animations && (DC = DC.animations), DC.length) {
-                 const CC = [];
-                 for (const lC of DC) CC.push(BC(lC));
-                 lC(CC)
-               } else {
-                 const oC = BC(DC);
-                 CC && (oC.name = CC), lC(oC)
-               }
-             } else oC("Unable to load the animation")
- ... (2 more removed lines; see GitHub link above)
+ 
+     function Xj() {
+       return (new Date).toISOString().substring(0, 10)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L549-L567` → after: `L878-L897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L878-L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/316.js#L878-L897) · [Before (L549-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/316.js#L549-L567)

```diff
-     async function ZC(CC) {
-       const DC = this?.SnippetUrl ?? RC.SnippetUrl;
-       return await new Promise(((lC, oC) => {
-         const aC = new vC.e;
-         aC.addEventListener("readystatechange", (() => {
-           if (4 == aC.readyState)
-             if (200 == aC.status) {
-               const DC = JSON.parse(JSON.parse(aC.responseText).jsonPayload);
-               if (DC.animations) {
-                 const oC = JSON.parse(DC.animations),
-                   aC = [];
-                 for (const DC of oC.animations) {
-                   const lC = BC(DC);
-                   lC.snippetId = CC, aC.push(lC)
-                 }
-                 lC(aC)
- ... (3 more removed lines; see GitHub link above)
+     class Qj {
+       constructor(FF) {
+         this.app = FF, this._canUseIndexedDBPromise = this.runIndexedDBEnvironmentCheck()
+       }
+       async runIndexedDBEnvironmentCheck() {
+         return !!(0, vF.T)() && (0, vF.fb)().then((() => !0)).catch((() => !1))
+       }
+       async read() {
+         if (await this._canUseIndexedDBPromise) {
+           return await async function(FF) {
+             try {
+               const jF = await hj();
+               return await jF.transaction(Rj).objectStore(Rj).get(Oj(FF))
+             } catch (jF) {
+               if (jF instanceof vF.f) XF.warn(jF.message);
+               else {
+ ... (4 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L569-L571` → after: `L899-L927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L899-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/316.js#L899-L927) · [Before (L569-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/316.js#L569-L571)

```diff
-             } else oC("Unable to load the snippet " + CC)
-         })), aC.open("GET", DC + "/" + CC.replace(/#/g, "/")), aC.send()
-       }))
+             }
+           }(this.app) || {
+             heartbeats: []
+           }
+         }
+         return {
+           heartbeats: []
+         }
+       }
+       async overwrite(FF) {
+         var jF;
+         if (await this._canUseIndexedDBPromise) {
+           const pF = await this.read();
+           return bj(this.app, {
+             lastSentHeartbeatDate: null !== (jF = FF.lastSentHeartbeatDate) && void 0 !== jF ? jF : pF.lastSentHeartbeatDate,
+             heartbeats: FF.heartbeats
+ ... (13 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L577-L578` → after: `L930-L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L930-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/316.js#L930-L934) · [Before (L577-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/316.js#L577-L578)

```diff
-     function dC() {
-       TC || (TC = !0, RC.Parse = BC, RC.ParseFromFileAsync = sC, RC.ParseFromSnippetAsync = ZC, RC.CreateFromSnippetAsync = UC, RC.CreateAnimation = xC, RC.CreateAndStartAnimation = nC, RC.CreateAndStartHierarchyAnimation = wC, RC.CreateMergeAndStartAnimation = uC, RC.MakeAnimati … [truncated]
+     function mj(FF) {
+       return (0, vF.m)(JSON.stringify({
+         version: 2,
+         heartbeats: FF
+       })).length
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L581` → after: `L939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/316.js#L939) · [Before (L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/316.js#L581)

```diff
-   43439: (CC, DC, lC) => {
+   43288: (FF, jF, pF) => {
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L583` → after: `L941-L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L941-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/316.js#L941-L942) · [Before (L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/316.js#L583)

```diff
-       d: () => oC
+       e: () => tF,
+       h: () => oF
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L587` → after: `L947-L950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L947-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/316.js#L947-L950) · [Before (L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/316.js#L587)

```diff
-         this.name = CC, this.from = DC, this.to = lC
+         this.name = FF, this.instanceFactory = jF, this.type = pF, this.multipleInstances = !1, this.serviceProps = {}, this.instantiationMode = "LAZY", this.onInstanceCreated = null
+       }
+       setInstantiationMode(FF) {
+         return this.instantiationMode = FF, this
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L589-L590` → after: `L952-L1114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L952-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/316.js#L952-L1114) · [Before (L589-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/316.js#L589-L590)

```diff
-       clone() {
-         return new oC(this.name, this.from, this.to)
+       setMultipleInstances(FF) {
+         return this.multipleInstances = FF, this
+       }
+       setServiceProps(FF) {
+         return this.serviceProps = FF, this
+       }
+       setInstanceCreatedCallback(FF) {
+         return this.onInstanceCreated = FF, this
+       }
+     }
+     const vF = "[DEFAULT]";
+     class WF {
+       constructor(FF, jF) {
+         this.name = FF, this.container = jF, this.component = null, this.instances = new Map, this.instancesDeferred = new Map, this.instancesOptions = new Map, this.onInitCallbacks = new Map
+       }
+       get(FF) {
+ ... (147 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L594-L623` → after: `L1118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/316.js#L1118) · [Before (L594-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/316.js#L594-L623)

```diff
-   43496: (CC, DC, lC) => {
-     lC.d(DC, {
-       b: () => oC.b,
-       d: () => oC.l
-     });
-     var oC = lC(42704);
-     (0, oC.e)()
-   },
-   43471: (CC, DC, lC) => {
-     lC.d(DC, {
-       d: () => oC.c
-     });
-     var oC = lC(43006);
-     (0, oC.b)()
-   },
-   43451: (CC, DC, lC) => {
- ... (14 more removed lines; see GitHub link above)
+   43305: (FF, jF, pF) => {
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L625` → after: `L1120-L1123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1120-L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/316.js#L1120-L1123) · [Before (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/316.js#L625)

```diff
-       d: () => oC.g
+       c: () => oF,
+       d: () => zF,
+       h: () => CF,
+       j: () => qF
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L627-L628` → after: `L1125-L1233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1125-L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/316.js#L1125-L1233) · [Before (L627-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/316.js#L627-L628)

```diff
-     var oC = lC(42975);
-     (0, oC.c)()
+     const HF = [];
+     var oF;
+     ! function(FF) {
+       FF[FF.DEBUG = 0] = "DEBUG", FF[FF.VERBOSE = 1] = "VERBOSE", FF[FF.INFO = 2] = "INFO", FF[FF.WARN = 3] = "WARN", FF[FF.ERROR = 4] = "ERROR", FF[FF.SILENT = 5] = "SILENT"
+     }(oF || (oF = {}));
+     const vF = {
+         debug: oF.DEBUG,
+         verbose: oF.VERBOSE,
+         info: oF.INFO,
+         warn: oF.WARN,
+         error: oF.ERROR,
+         silent: oF.SILENT
+       },
+       WF = oF.INFO,
+       tF = {
+         [oF.DEBUG]: "log",
+ ... (93 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/317.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/317.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691)

#### 1. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L4-L5` → after: `L5-L1039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L5-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/317.js#L5-L1039) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/317.js#L4-L5)

```diff
-   52466: CC => {
-     CC.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGIAAABbCAYAAACI0FBrAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAANGSURBVHic7ZwxixNBFMdnJQRCmkCCjYVXHFoIciJoYWWX0m8hYpfCD2FhJ+K3ECu/gIWCRIQUkS1OxEbuYJvj4JqzMCEhmZ15M29297/Z/6+ay+7O7O1/33v7HjOTGQ8P3 … [truncated]
+   43308: (FF, jF, pF) => {
+     pF.r(jF), pF.d(jF, {
+       getAnalytics: () => wj,
+       getGoogleAnalyticsClientId: () => kj,
+       initializeAnalytics: () => cj,
+       isSupported: () => uj,
+       logEvent: () => pp,
+       setAnalyticsCollectionEnabled: () => Fp,
+       setConsent: () => Hp,
+       setCurrentScreen: () => rj,
+       setDefaultEventParameters: () => jp,
+       setUserId: () => Pj,
+       setUserProperties: () => Nj,
+       settings: () => Gj
+     });
+     var HF = pF(43283),
+ ... (1019 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/318.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/318.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73)

#### 1. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L4-L9` → after: `L5-L4026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L5-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/318.js#L5-L4026) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/318.js#L4-L9)

```diff
-   52473: CC => {
-     CC.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAABACAYAAAATffeWAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAALqSURBVFiF3Ze/T1NRFMc/73lb01IKija1TUv5MTgYojEsCungREiYnBxYHHUwLpLwBxhno4thYXDRyWCYHAiwSAyJMUQSWh4lLaQCJrVpoS3U4fU929De+2JNIH6X+3LuP … [truncated]
-   }
- };
- Object.freeze(modules);
- for (const CC in modules) Object.freeze(modules[CC]);
+     43310: (FF, jF, pF) => {
+         pF.r(jF), pF.d(jF, {
+           ActionCodeOperation: () => gF,
+           ActionCodeURL: () => kj,
+           AuthCredential: () => dj,
+           AuthErrorCodes: () => yF,
+           EmailAuthCredential: () => Sj,
+           EmailAuthProvider: () => Nj,
+           FacebookAuthProvider: () => Hp,
+           FactorId: () => KF,
+           GithubAuthProvider: () => vp,
+           GoogleAuthProvider: () => op,
+           OAuthCredential: () => cj,
+           OAuthProvider: () => pp,
+           OperationType: () => qF,
+           PhoneAuthCredential: () => rj,
+ ... (4006 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/319.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/319.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L4-L5` → after: `L4-L1409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L4-L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/319.js#L4-L1409) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/319.js#L4-L5)

```diff
-   52477: CC => {
-     CC.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAKGSURBVHic7Zk9bNNAFMf/MZFIwrUBCVVILF26tXNnKrEwIHViYSxLkNgIHxVCCFGgK6KwdOvClK1LRTuXBaF2i5BYkBBDoOGSGAkcBucF+2zHcXzGMX6/xbnn9y7n5/fu3 … [truncated]
+   43346: (FF, jF, pF) => {
+     pF.d(jF, {
+       $e: () => fp,
+       Ae: () => vH,
+       Af: () => Mp,
+       Ag: () => Jp,
+       Cf: () => mp,
+       D: () => GF,
+       Db: () => nF,
+       Dc: () => Cj,
+       Dd: () => vp,
+       Dg: () => Gp,
+       Ec: () => zF,
+       Ee: () => Np,
+       Ef: () => Qp,
+       Eg: () => gp,
+ ... (1390 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/320.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/320.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68)

#### 1. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L4-L5` → after: `L4-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L4-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/320.js#L4-L152) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/320.js#L4-L5)

```diff
-   52480: CC => {
-     CC.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAACCAYAAACddGYaAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAdSURBVAiZYzi+peH/rLqY/z+/3v/PAGMc39LwHwDpAxJzISLv6wAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.33843,0.44812,0.5765,0.33843, … [truncated]
+   43667: (FF, jF, pF) => {
+     pF.r(jF), pF.d(jF, {
+       BloxdInformation: () => iF
+     });
+     var HF = pF(1314),
+       oF = pF(51),
+       vF = pF(84),
+       WF = pF(1665),
+       tF = pF(121),
+       KF = pF(1550),
+       zF = pF(1429);
+     const CF = (0, oF.lazy)((() => Promise.all([pF.e(141), pF.e(727)]).then((() => pF(7841))))),
+       qF = (0, oF.lazy)((() => pF.e(144).then((() => pF(7864)))));
+ 
+     function gF() {
+       return (0, zF.jsxs)("div", {
+ ... (133 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/321.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/321.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80)

#### 1. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L4-L5` → after: `L4-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L4-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/321.js#L4-L25) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/321.js#L4-L5)

```diff
-   52484: CC => {
-     CC.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAEOSURBVHic7dpBDsFAFMbxjnQjqUTcxgHs7DmCvQv0ArbO4AB2DuA2ItHEklXFotR4U9/U/H/LZjrz8nmhXuoyo8NufbPcfzpfTecvVltnuX9gOv0P5KE2KoqR1/qquoQ62 … [truncated]
+   43675: (FF, jF, pF) => {
+     pF.r(jF), pF.d(jF, {
+       blankPhotoCode: () => KF,
+       reportBlankPhoto: () => zF
+     });
+     var HF = pF(2038),
+       oF = pF(1446),
+       vF = pF(84),
+       WF = pF(282),
+       tF = pF(5526);
+ 
+     function KF(FF, jF, pF, HF, oF) {
+       return `${FF}-${jF}-${null===pF?"noloss":pF>=HF?"loss_photo":`loss_${(0,tF.h)(HF-pF)}`}-${oF}`
+     }
+ 
+     function zF(FF, jF, pF, tF) {
+ ... (6 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/322.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/322.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L4-L5` → after: `L4-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L4-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/322.js#L4-L628) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/322.js#L4-L5)

```diff
-   52491: CC => {
-     CC.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAIAAAABCAYAAAD0In+KAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAARSURBVAiZYzy+peH/80evGQAbSQWwz2X/bgAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.7723,1,0.0765,0.7723,1,0.0765,0.7723,1,0.0765 … [truncated]
+   43701: (FF, jF, pF) => {
+     pF.d(jF, {
+       d: () => RF,
+       f: () => xF,
+       g: () => ZF,
+       i: () => yF,
+       l: () => gF,
+       o: () => sF,
+       p: () => lF,
+       r: () => iF
+     });
+     var HF = pF(39410),
+       oF = pF(39509),
+       vF = pF(39433),
+       WF = pF(43704),
+       tF = pF(43015),
+ ... (609 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/323.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/323.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/323.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/323.js#L4-L5)

```diff
-   52500: CC => {
-     CC.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAWSURBVAiZYzi+peH/rLqY/z+/3v8PADf5CTq4b563AAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[0,0.53441,0.4375,0,0.53441,0.4375,0,0.53441 … [truncated]
+   53032: FF => {
+     FF.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGIAAABbCAYAAACI0FBrAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAANGSURBVHic7ZwxixNBFMdnJQRCmkCCjYVXHFoIciJoYWWX0m8hYpfCD2FhJ+K3ECu/gIWCRIQUkS1OxEbuYJvj4JqzMCEhmZ15M29297/Z/6+ay+7O7O1/33v7HjOTGQ8P3 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/324.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/324.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05)

#### 1. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/324.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/324.js#L4-L5)

```diff
-   52507: CC => {
-     CC.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEUAAAD6CAYAAAD3EYqJAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAgJSURBVHic7Z0xjFVFFIbnkWlkI5FFQaKVmphgtLHaxM5ELbSQECmko0GzlYkNRguMNCRWRGjslkJDsMACrE22spFopVYmBBQwmMXyWeA859135s2ZO2fn/ve88zXsfe/e2 … [truncated]
+   53040: FF => {
+     FF.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAABACAYAAAATffeWAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAALqSURBVFiF3Ze/T1NRFMc/73lb01IKija1TUv5MTgYojEsCungREiYnBxYHHUwLpLwBxhno4thYXDRyWCYHAiwSAyJMUQSWh4lLaQCJrVpoS3U4fU929De+2JNIH6X+3LuP … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/325.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/325.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02)

#### 1. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/325.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/325.js#L4-L5)

```diff
-   52513: CC => {
-     CC.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFQAAABYCAYAAABrqdC6AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAWNSURBVHic7Z29axxHGMbflfd0WCccnMQyLpIU0fVpgsAEGUNMIBi5UboETCBN/gA3KUKKNCZ1mkCiwqUL48LY4BAwcSEMxr3sInFhkHDkKHcS573TpLDmtDs378w7H7s7c … [truncated]
+   53048: FF => {
+     FF.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAKGSURBVHic7Zk9bNNAFMf/MZFIwrUBCVVILF26tXNnKrEwIHViYSxLkNgIHxVCCFGgK6KwdOvClK1LRTuXBaF2i5BYkBBDoOGSGAkcBucF+2zHcXzGMX6/xbnn9y7n5/fu3 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/326.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/326.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea)

#### 1. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/326.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/326.js#L4-L5)

```diff
-   52517: CC => {
-     CC.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC4AAAAqCAYAAADMKGkhAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGXSURBVFiF7ZixTsMwEIb/IAsV1AWJB+ncmWfohjqyVB06MHZgZGCoWBgRW5+hM3OfA5C6VKVCldKhXHQCx47PlmNTvqm1c4r963z3x8XD82sJAZNhv7h/WpQAoDrnxmd32 … [truncated]
+   53056: FF => {
+     FF.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAACCAYAAACddGYaAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAdSURBVAiZYzi+peH/rLqY/z+/3v/PAGMc39LwHwDpAxJzISLv6wAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.33843,0.44812,0.5765,0.33843, … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/327.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/327.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/327.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/327.js#L4-L5)

```diff
-   52526: CC => {
-     CC.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADEAAABCCAYAAAD+Kj5zAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGTSURBVGiB7Zi9SsRAFIVPTNgF/wrFP0RtbAVhG30CC99kwcbaMm8g+CYp8gY2gmBroxa6xW7hH+ziEpsMZMYwE5OBGYbzdUnuzc6dM5ebPRE6srG5WwDAfP4DAJiMR5Euf … [truncated]
+   53061: FF => {
+     FF.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAEOSURBVHic7dpBDsFAFMbxjnQjqUTcxgHs7DmCvQv0ArbO4AB2DuA2ItHEklXFotR4U9/U/H/LZjrz8nmhXuoyo8NufbPcfzpfTecvVltnuX9gOv0P5KE2KoqR1/qquoQ62 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/328.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/328.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/328.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/328.js#L4-L5)

```diff
-   52532: CC => {
-     CC.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABIAAAABCAYAAADTjP5iAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABUSURBVAiZAUkAtv8Br49V/4uzUwALGBYAuqVBALSNUgDp7PkAFiEFAKOlzAB4iKsAHyYmAG1QKwA7MSEAxtLjADMpGgC+4xYA2NjdAOfn5ABBQT8A33Ua4vPiZVMAAAAAS … [truncated]
+   53066: FF => {
+     FF.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAIAAAABCAYAAAD0In+KAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAARSURBVAiZYzy+peH/80evGQAbSQWwz2X/bgAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.7723,1,0.0765,0.7723,1,0.0765,0.7723,1,0.0765 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/329.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/329.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe)

#### 1. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/329.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/329.js#L4-L5)

```diff
-   52538: CC => {
-     CC.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAVSURBVAiZYxQSFv/PzcPLIC5exgAADicCBfqQrQEAAAAASUVORK5CYII=","alphaCutoff":0,"vertices":[0,0.46559,0.0625,0,0.46559,0.0625,0,0.46559 … [truncated]
+   53074: FF => {
+     FF.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAWSURBVAiZYzi+peH/rLqY/z+/3v8PADf5CTq4b563AAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[0,0.53441,0.4375,0,0.53441,0.4375,0,0.53441 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/330.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/330.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca)

#### 1. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/330.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/330.js#L4-L5)

```diff
-   52547: CC => {
-     CC.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAhSURBVAiZY5SVV/nPwMDA8PjhHUYJSbn/DAwMDEwMWAAAq/oFUma3L30AAAAASUVORK5CYII=","alphaCutoff":0.05,"vertices":[0,0.28828,-0.2437,0,0.28 … [truncated]
+   53083: FF => {
+     FF.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEUAAAD6CAYAAAD3EYqJAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAgJSURBVHic7Z0xjFVFFIbnkWlkI5FFQaKVmphgtLHaxM5ELbSQECmko0GzlYkNRguMNCRWRGjslkJDsMACrE22spFopVYmBBQwmMXyWeA859135s2ZO2fn/ve88zXsfe/e2 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/331.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/331.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824)

#### 1. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/331.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/331.js#L4-L5)

```diff
-   52554: CC => {
-     CC.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAH8AAAACCAYAAABxAQMMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAHkSURBVCiR7dLPS1MBAMDx79xmrb23ue1t0+XItTWcK3JF9ENpVgSV6aG6WIegCKyMRpFJy0N2sJnNojqsslZpiESypQghUYcuwkBKokKyeE3JyG0VCelc147d6/svfD+Kq … [truncated]
+   53092: FF => {
+     FF.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFQAAABYCAYAAABrqdC6AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAWNSURBVHic7Z29axxHGMbflfd0WCccnMQyLpIU0fVpgsAEGUNMIBi5UboETCBN/gA3KUKKNCZ1mkCiwqUL48LY4BAwcSEMxr3sInFhkHDkKHcS573TpLDmtDs378w7H7s7c … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/332.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/332.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782)

#### 1. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/332.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/332.js#L4-L5)

```diff
-   52556: CC => {
-     CC.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATCAYAAAByUDbMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAACdSURBVDiNY2RgYGBoilb9zwAFdUtvM6Lz1bUM4XwGBgaGm9fOMwoJi6OIvXv7kpGJgYqAhYGBgUFZFNVMdP7PH9+JMoz6LiMEHty7wYgu9u7tSwwxogzDFgHY1FHfm1++f … [truncated]
+   53096: FF => {
+     FF.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC4AAAAqCAYAAADMKGkhAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGXSURBVFiF7ZixTsMwEIb/IAsV1AWJB+ncmWfohjqyVB06MHZgZGCoWBgRW5+hM3OfA5C6VKVCldKhXHQCx47PlmNTvqm1c4r963z3x8XD82sJAZNhv7h/WpQAoDrnxmd32 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/333.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/333.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/333.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/333.js#L4-L5)

```diff
-   52558: CC => {
-     CC.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAqCAYAAAAeeGN5AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGJSURBVGiB7ZixTsNADIZ/R6YLdGmHToiFpwCeoRJPWinPADwFCzBAhmRpu7TDMdBUJ4FQ7vxfsVA+qUpPah3bv89nnSyX9wEG6nols/nCZKNrG4oNfXh8stig0bWNWG3o+ … [truncated]
+   53099: FF => {
+     FF.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADEAAABCCAYAAAD+Kj5zAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGTSURBVGiB7Zi9SsRAFIVPTNgF/wrFP0RtbAVhG30CC99kwcbaMm8g+CYp8gY2gmBroxa6xW7hH+ziEpsMZMYwE5OBGYbzdUnuzc6dM5ebPRE6srG5WwDAfP4DAJiMR5Euf … [truncated]
```
