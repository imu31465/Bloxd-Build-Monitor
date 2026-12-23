# Changed — Bundle Modifications Report (Part 021 / 099)

- **Updated at**: `2026-12-24T01:04 JST`
- **Part**: `21 / 99` (**352** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 020](part-020.md) · [Part 022 →](part-022.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/138.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/138.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad)

#### 8. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L48-L55` → after: `L410-L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L410-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/138.js#L410-L576) · [Before (L48-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/138.js#L48-L55)

```diff
-       }(kk);
-       if (null === Gk) return {
-         kind: "failed",
-         reason: "download"
-       };
-       const {
-         apiVersion: xk,
-         keepCircleShadows: Jk
+       }(0, kV.useEffect)((() => {
+         let VV = !1;
+         return async function() {
+           const GV = (0, fV.hasUsableWebGpuAdapter)(),
+             [FV, kV] = await Promise.all([(0, MV.i)(), (0, dV.loadOwnShaderPack)()]);
+           if (VV) return;
+           tV(FV), UV(kV), NV(!0), xV(!1);
+           const iV = null !== FV ? (0, KV.loadPageShaderPackCompiler)() : null,
+             lV = await GV;
+           if (VV) return;
+           rV(lV), lV || (0, fG.e)().then((GV => {
+             VV || vV(GV)
+           }));
+           const yV = await iV;
+           if (VV) return;
+           if (EV(yV), null === FV || null === yV) return;
+ ... (151 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L57-L74` → after: `L578-L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L578-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/138.js#L578-L670) · [Before (L57-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/138.js#L57-L74)

```diff
-       if (!(0, Hk.i)(xk)) return {
-         kind: "failed",
-         reason: "apiVersion"
-       };
-       const dk = (0, hk.v)(Gk.files);
-       if ("string" === typeof dk) return console.error(`A listed shader pack breaks the pack rules: ${dk}`), {
-         kind: "failed",
-         reason: "invalid"
-       };
-       const Mk = await (0, jk.i)(mk, dk);
-       if (!1 === (null === Mk || void 0 === Mk ? void 0 : Mk.ok)) return {
-         kind: "failed",
-         reason: "errors"
-       };
-       const nk = {
-         manifest: (0, Qk.r)(kk, {
- ... (2 more removed lines; see GitHub link above)
+       return (0, lV.jsxs)("ul", {
+         className: "ShaderPackDiagnostics",
+         children: [GV.map(((VV, GV) => {
+           const FV = (0, iV.d)(VV),
+             KV = function(VV, GV) {
+               const FV = (0, iV.c)(null !== VV && void 0 !== VV ? VV : []);
+               if (0 === FV.length) return null;
+               return FV.map((VV => VV.map((VV => GV(fV[VV]))).join(", "))).join("; ")
+             }(VV.variants, kV);
+           return (0, lV.jsxs)("li", {
+             children: [FV && (0, lV.jsx)("span", {
+               className: "ShaderPackDiagnosticLocation",
+               children: FV
+             }), VV.message, KV && (0, lV.jsx)("span", {
+               className: "ShaderPackDiagnosticVariants",
+               children: kV("shaderPack:onlyIn", {
+ ... (77 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L76` → after: `L672-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L672-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/138.js#L672-L843) · [Before (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/138.js#L76)

```diff
-         files: dk
+         children: [(0, jV.jsx)("input", {
+           ...MV({
+             webkitdirectory: "true"
+           })
+         }), (0, jV.jsxs)("div", {
+           className: "ShaderPackDropZoneBody",
+           children: [GV && (0, jV.jsx)(KV.c, {}), !GV && (0, jV.jsxs)(jV.Fragment, {
+             children: [(0, jV.jsx)("div", {
+               className: "ShaderPackDropZoneIcon",
+               children: (0, jV.jsx)(yV.e, {
+                 name: "up-from-bracket"
+               })
+             }), (0, jV.jsx)("div", {
+               className: "ShaderPackDropZoneInstructions",
+               children: dV((0, LV.c)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
+             }), (0, jV.jsx)(LV.b, {
+ ... (156 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L79-L82` → after: `L880-L968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L880-L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/138.js#L880-L968) · [Before (L79-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/138.js#L79-L82)

```diff
-         kind: "loaded",
-         stored: (0, Zk.toStoredShaderPack)(nk, Mk, {
-           packId: kk.packId,
-           sourceHash: kk.sourceHash
+         section: "favourites" === fV || "mine" === fV ? fV : "explore",
+         sort: null !== (FV = kV.H.find((GV => GV === VV.get(tV)))) && void 0 !== FV ? FV : cV,
+         withFeatures: RV.filter((VV => KV.includes(VV) && !KV.includes(`-${VV}`))),
+         withoutFeatures: RV.filter((VV => KV.includes(`-${VV}`))),
+         searchQuery: (null === (iV = VV.get(AV)) || void 0 === iV ? void 0 : iV.slice(0, kV.T)) || null,
+         pageNumber: (0, lV.e)(VV.get(lV.d)),
+         banned: "only" === yV ? "with" : "include" === yV ? null : "without"
+       }
+     }
+ 
+     function BV(VV, GV) {
+       var FV;
+       const kV = UV(GV);
+       (0, lV.h)(VV, OV, "explore" === GV.section ? null : GV.section), (0, lV.h)(VV, tV, GV.sort === cV ? null : GV.sort), (0, lV.h)(VV, qV, kV === pV ? null : kV), (0, lV.h)(VV, AV, GV.searchQuery), (0, lV.h)(VV, TV, null !== (FV = wV(GV.banned)) && void 0 !== FV ? FV : null), ( … [truncated]
+     }
+ 
+ ... (73 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L87` → after: `L986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/138.js#L986) · [Before (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/138.js#L87)

```diff
-   54542: (kk, mk, Gk) => {
+   10393: (VV, GV, FV) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L89` → after: `L988-L989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L988-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/138.js#L988-L989) · [Before (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/138.js#L89)

```diff
-       followListingUpdates: () => ek
+       e: () => fV,
+       shaderPackTextures: () => KV
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L91-L182` → after: `L991-L1008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L991-L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/138.js#L991-L1008) · [Before (L91-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/138.js#L91-L182)

```diff
-     var Qk = Gk(151),
-       hk = Gk(19),
-       ck = Gk(1958),
-       xk = Gk(1362),
-       Hk = Gk(10349),
-       Jk = Gk(8050),
-       dk = Gk(5865),
-       Zk = Gk(43920),
-       jk = Gk(10383),
-       Mk = Gk(10389);
-     const nk = ["apiVersion", "invalid", "errors"];
-     async function ek(kk, mk) {
-       const Gk = await xk.userContextManager.getCurrentUserContext(),
-         ek = await ck.b.getShaderPackVersions(Gk, [mk.packId]),
-         Xk = function(kk, mk, Gk) {
-           var Qk;
- ... (76 more removed lines; see GitHub link above)
+     var kV = FV(8124);
+     let iV = null,
+       lV = null;
+ 
+     function fV() {
+       return lV ??= Promise.all([FV.e(100), FV.e(176)]).then((() => FV(43867))).then((VV => {
+         let {
+           FORMER_BLOCK_IMAGE_NAMES: GV,
+           textureNameToIndex: FV,
+           textureAnimationData: lV
+         } = VV;
+         return iV ??= (0, kV.o)(FV, lV, GV), iV
+       })), lV
+     }
+ 
+     function KV() {
+ ... (2 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L185` → after: `L1011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR1011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/138.js#L1011) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/138.js#L185)

```diff
-   10378: (kk, mk, Gk) => {
+   10405: (VV, GV, FV) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L187-L189` → after: `L1013-L1015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR1013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L1013-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/138.js#L1013-L1015) · [Before (L187-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/138.js#L187-L189)

```diff
-       c: () => Zk,
-       g: () => nk,
-       i: () => jk
+       b: () => dV,
+       e: () => LV,
+       h: () => XV
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L191-L195` → after: `L1017-L1021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR1017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L1017-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/138.js#L1017-L1021) · [Before (L191-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/138.js#L191-L195)

```diff
-     var Qk = Gk(5878),
-       hk = Gk(10381),
-       ck = Gk(10383),
-       xk = Gk(10371),
-       Hk = Gk(787);
+     var kV = FV(5868),
+       iV = FV(10409),
+       lV = FV(10411),
+       fV = FV(10393),
+       KV = FV(817);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L201` → after: `L1027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR1027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/138.js#L1027) · [Before (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/138.js#L201)

```diff
-       const Gk = null !== (mk = kk.warnings) && void 0 !== mk ? mk : [],
+       const FV = null !== (GV = VV.warnings) && void 0 !== GV ? GV : [],
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L215-L216` → after: `L1041-L1042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR1041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L1041-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/138.js#L1041-L1042) · [Before (L215-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/138.js#L215-L216)

```diff
-       let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Hk.v)();
-       return Mk(kk, kk.JN(mk, (0, xk.shaderPackTextures)()), Gk, Qk)
+       let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, KV.F)();
+       return MV(VV, VV.eW(GV, (0, fV.shaderPackTextures)()), FV, kV)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L222` → after: `L1048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR1048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/138.js#L1048) · [Before (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/138.js#L222)

```diff
-         return (0, Hk.c)(kk, "validate the shader pack")
+         return (0, KV.b)(VV, "validate the shader pack")
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L225` → after: `L1051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR1051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/138.js#L1051) · [Before (L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/138.js#L225)

```diff
-       if (void 0 !== Gk && (0, Qk.o)(Gk)) return ek(kk, [], mk);
+       if (void 0 !== FV && (0, kV.w)(FV)) return jV(VV, [], GV);
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L258` → after: `L1084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR1084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/138.js#L1084) · [Before (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/138.js#L258)

```diff
-         return Jk ? null : ek(kk, kk.lN(Gk.flat()), mk)
+         return yV ? null : jV(VV, VV.wW(FV.flat()), GV)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L267` → after: `L1093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR1093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/138.js#L1093) · [Before (L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/138.js#L267)

```diff
-       let Jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => mk.JN((0, ck.storedShaderPackFiles)(kk), (0, xk.shaderPackTextures)());
+       let yV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => GV.eW((0, lV.storedShaderPackFiles)(VV), (0, fV.shaderPackTextures)());
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L269` → after: `L1095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR1095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/138.js#L1095) · [Before (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/138.js#L269)

```diff
-       const dk = await Mk(mk, Jk(), (0, hk.shippedPresetOf)(kk), (0, Hk.v)());
+       const IV = await MV(GV, yV(), (0, iV.shippedPresetOf)(VV), (0, KV.F)());
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L274` → after: `L1100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR1100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/138.js#L1100) · [Before (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/138.js#L274)

```diff
-           validation: Zk ? dk : {
+           validation: dV ? IV : {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L293` → after: `L1119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR1119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/138.js#L1119) · [Before (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/138.js#L293)

```diff
-   7872: (kk, mk, Gk) => {
+   7961: (VV, GV, FV) => {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L303` → after: `L1129-L1130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR1129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L1129-L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/138.js#L1129-L1130) · [Before (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/138.js#L303)

```diff
-       X: () => Ck,
+       U: () => OV,
+       V: () => XV,
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L307-L308` → after: `L1133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR1133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/138.js#L1133) · [Before (L307-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/138.js#L307-L308)

```diff
-       f: () => gk,
-       h: () => Uk,
+       i: () => gV,
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L310` → after: `L1135-L1136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR1135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L1135-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/138.js#L1135-L1136) · [Before (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/138.js#L310)

```diff
-       o: () => qk,
+       n: () => LV,
+       q: () => oV,
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L312-L313` → after: `L1138-L1139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR1138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L1138-L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/138.js#L1138-L1139) · [Before (L312-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/138.js#L312-L313)

```diff
-       s: () => Pk,
-       w: () => Jk
+       v: () => qV,
+       y: () => yV
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L361` → after: `L1187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR1187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/138.js#L1187) · [Before (L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/138.js#L361)

```diff
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(kk)}`
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(VV)}`
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L372` → after: `L1198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR1198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/138.js#L1198) · [Before (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/138.js#L372)

```diff
-       return `shaderPacks/${kk}/${mk}.json`
+       return `shaderPacks/${VV}/${GV}.json`
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L376` → after: `L1202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR1202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/138.js#L1202) · [Before (L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/138.js#L376)

```diff
-       return null === mk.renderId ? Pk(kk, mk.baselineVersion, Gk, Qk) : `${kk}/${function(kk,mk,Gk,Qk){return`shaderPacks/${kk}/${mk}/${Gk}-${Qk}.webp`}(mk.packId,mk.renderId,Gk,Qk)}`
+       return null === GV.renderId ? qV(VV, GV.baselineVersion, FV, kV) : `${VV}/${function(VV,GV,FV,kV){return`shaderPacks/${VV}/${GV}/${FV}-${kV}.webp`}(GV.packId,GV.renderId,FV,kV)}`
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L380` → after: `L1206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR1206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/138.js#L1206) · [Before (L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/138.js#L380)

```diff
-       return `${kk}/${function(kk,mk,Gk){return`shaderPacks/baseline/${kk}/${mk}-${Gk}.webp`}(mk,Gk,Qk)}`
+       return `${VV}/${function(VV,GV,FV){return`shaderPacks/baseline/${VV}/${GV}-${FV}.webp`}(GV,FV,kV)}`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/139.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/139.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226)

#### 1. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/139.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/139.js#L4)

```diff
-   54538: (kk, mk, Gk) => {
+   43874: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/139.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/139.js#L6)

```diff
-       startHarnessShaderPack: () => jk
+       d: () => LV,
+       installListedShaderPack: () => MV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L8-L15` → after: `L9-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L9-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/139.js#L9-L29) · [Before (L8-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/139.js#L8-L15)

```diff
-     var Qk = Gk(7872),
-       hk = Gk(8058),
-       ck = Gk(5892),
-       xk = Gk(10349),
-       Hk = Gk(8050),
-       Jk = Gk(42072),
-       dk = Gk(10371),
-       Zk = Gk(10378);
+     var kV = FV(7961),
+       iV = FV(8124),
+       lV = FV(1572),
+       fV = FV(10375),
+       KV = FV(8120),
+       yV = FV(5846),
+       IV = FV(5860),
+       dV = FV(10411),
+       XV = FV(10405);
+     async function MV(VV) {
+       const GV = await (0, fV.loadPageShaderPackCompiler)();
+       if (null === GV) return {
+         kind: "failed",
+         reason: "compiler"
+       };
+       const FV = await LV(VV, GV);
+ ... (5 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L18-L63` → after: `L54-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L54-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/139.js#L54-L179) · [Before (L18-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/139.js#L18-L63)

```diff
-         stored: Gk,
-         info: jk
-       } = await async function(kk, mk) {
-         const Gk = await async function(kk) {
-           const mk = await fetch(kk);
-           if (!mk.ok) throw new Error(`Couldn't fetch the shader pack at ${kk}: HTTP ${mk.status}`);
-           const Gk = await mk.json();
-           if (!(0, Qk.l)(Gk)) throw new Error(`The shader pack at ${kk} isn't a shader pack listing source`);
-           return Gk
-         }(kk);
-         if (!(0, Hk.i)(Gk.apiVersion)) throw new Error(`The pack is for shader pack API version ${Gk.apiVersion}; this build runs version ${Hk.c}`);
-         const Jk = {
-             manifest: {
-               apiVersion: Gk.apiVersion,
-               name: Gk.name,
-               author: Gk.author,
- ... (30 more removed lines; see GitHub link above)
+         apiVersion: fV,
+         keepCircleShadows: yV
+       } = FV;
+       if (!(0, KV.h)(fV)) return {
+         kind: "failed",
+         reason: "apiVersion"
+       };
+       const IV = (0, iV.u)(FV.files);
+       if ("string" === typeof IV) return console.error(`A listed shader pack breaks the pack rules: ${IV}`), {
+         kind: "failed",
+         reason: "invalid"
+       };
+       const MV = await (0, XV.h)(GV, IV);
+       if (!1 === (null === MV || void 0 === MV ? void 0 : MV.ok)) return {
+         kind: "failed",
+         reason: "errors"
+ ... (110 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L65-L87` → after: `L181-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L181-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/139.js#L181-L182) · [Before (L65-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/139.js#L65-L87)

```diff
-         return {
-           stored: {
-             ...Jk,
-             validation: ek
-           },
-           info: jk
-         }
-       }(kk, mk), [Mk] = jk.errors;
-       if (Mk) {
-         const kk = null === Mk.file ? "" : `${Mk.file}:${Mk.line}: `,
-           mk = jk.errors.length > 1 ? ` (${jk.errors.length-1} more)` : "";
-         return {
-           info: jk,
-           problem: `The shader pack doesn't compile: ${kk}${Mk.message}${mk}`
-         }
-       }
- ... (7 more removed lines; see GitHub link above)
+       }(VV, GV, RV, gV);
+       return void 0 === YV || (await (0, XV.replaceShaderPack)(VV, YV, gV) ? (null !== YV && YV.files === VV.files || (0, IV.f)(), !0) : (console.warn("Didn't apply the shader pack listing's update: the stored pack changed or couldn't be written"), JSON.stringify(await (0, MV.i)( … [truncated]
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L90` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/139.js#L185) · [Before (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/139.js#L90)

```diff
-   10378: (kk, mk, Gk) => {
+   10405: (VV, GV, FV) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L92-L94` → after: `L187-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L187-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/139.js#L187-L189) · [Before (L92-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/139.js#L92-L94)

```diff
-       c: () => Zk,
-       g: () => nk,
-       i: () => jk
+       b: () => dV,
+       e: () => LV,
+       h: () => XV
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L96-L100` → after: `L191-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L191-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/139.js#L191-L195) · [Before (L96-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/139.js#L96-L100)

```diff
-     var Qk = Gk(5878),
-       hk = Gk(10381),
-       ck = Gk(10383),
-       xk = Gk(10371),
-       Hk = Gk(787);
+     var kV = FV(5868),
+       iV = FV(10409),
+       lV = FV(10411),
+       fV = FV(10393),
+       KV = FV(817);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L106` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/139.js#L201) · [Before (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/139.js#L106)

```diff
-       const Gk = null !== (mk = kk.warnings) && void 0 !== mk ? mk : [],
+       const FV = null !== (GV = VV.warnings) && void 0 !== GV ? GV : [],
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L120-L121` → after: `L215-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L215-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/139.js#L215-L216) · [Before (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/139.js#L120-L121)

```diff
-       let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Hk.v)();
-       return Mk(kk, kk.JN(mk, (0, xk.shaderPackTextures)()), Gk, Qk)
+       let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, KV.F)();
+       return MV(VV, VV.eW(GV, (0, fV.shaderPackTextures)()), FV, kV)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L127` → after: `L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/139.js#L222) · [Before (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/139.js#L127)

```diff
-         return (0, Hk.c)(kk, "validate the shader pack")
+         return (0, KV.b)(VV, "validate the shader pack")
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L130` → after: `L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/139.js#L225) · [Before (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/139.js#L130)

```diff
-       if (void 0 !== Gk && (0, Qk.o)(Gk)) return ek(kk, [], mk);
+       if (void 0 !== FV && (0, kV.w)(FV)) return jV(VV, [], GV);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L163` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/139.js#L258) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/139.js#L163)

```diff
-         return Jk ? null : ek(kk, kk.lN(Gk.flat()), mk)
+         return yV ? null : jV(VV, VV.wW(FV.flat()), GV)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L172` → after: `L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/139.js#L267) · [Before (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/139.js#L172)

```diff
-       let Jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => mk.JN((0, ck.storedShaderPackFiles)(kk), (0, xk.shaderPackTextures)());
+       let yV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => GV.eW((0, lV.storedShaderPackFiles)(VV), (0, fV.shaderPackTextures)());
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L174` → after: `L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/139.js#L269) · [Before (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/139.js#L174)

```diff
-       const dk = await Mk(mk, Jk(), (0, hk.shippedPresetOf)(kk), (0, Hk.v)());
+       const IV = await MV(GV, yV(), (0, iV.shippedPresetOf)(VV), (0, KV.F)());
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L179` → after: `L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/139.js#L274) · [Before (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/139.js#L179)

```diff
-           validation: Zk ? dk : {
+           validation: dV ? IV : {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L198` → after: `L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/139.js#L293) · [Before (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/139.js#L198)

```diff
-   7872: (kk, mk, Gk) => {
+   7961: (VV, GV, FV) => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L208` → after: `L303-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L303-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/139.js#L303-L304) · [Before (L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/139.js#L208)

```diff
-       X: () => Ck,
+       U: () => OV,
+       V: () => XV,
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L212-L213` → after: `L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/139.js#L307) · [Before (L212-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/139.js#L212-L213)

```diff
-       f: () => gk,
-       h: () => Uk,
+       i: () => gV,
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L215` → after: `L309-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L309-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/139.js#L309-L310) · [Before (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/139.js#L215)

```diff
-       o: () => qk,
+       n: () => LV,
+       q: () => oV,
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L217-L218` → after: `L312-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L312-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/139.js#L312-L313) · [Before (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/139.js#L217-L218)

```diff
-       s: () => Pk,
-       w: () => Jk
+       v: () => qV,
+       y: () => yV
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L266` → after: `L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/139.js#L361) · [Before (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/139.js#L266)

```diff
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(kk)}`
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(VV)}`
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L277` → after: `L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/139.js#L372) · [Before (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/139.js#L277)

```diff
-       return `shaderPacks/${kk}/${mk}.json`
+       return `shaderPacks/${VV}/${GV}.json`
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L281` → after: `L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/139.js#L376) · [Before (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/139.js#L281)

```diff
-       return null === mk.renderId ? Pk(kk, mk.baselineVersion, Gk, Qk) : `${kk}/${function(kk,mk,Gk,Qk){return`shaderPacks/${kk}/${mk}/${Gk}-${Qk}.webp`}(mk.packId,mk.renderId,Gk,Qk)}`
+       return null === GV.renderId ? qV(VV, GV.baselineVersion, FV, kV) : `${VV}/${function(VV,GV,FV,kV){return`shaderPacks/${VV}/${GV}/${FV}-${kV}.webp`}(GV.packId,GV.renderId,FV,kV)}`
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L285` → after: `L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/139.js#L380) · [Before (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/139.js#L285)

```diff
-       return `${kk}/${function(kk,mk,Gk){return`shaderPacks/baseline/${kk}/${mk}-${Gk}.webp`}(mk,Gk,Qk)}`
+       return `${VV}/${function(VV,GV,FV){return`shaderPacks/baseline/${VV}/${GV}-${FV}.webp`}(GV,FV,kV)}`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/140.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/140.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L4` → after: `L4-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L4-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/140.js#L4-L90) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/140.js#L4)

```diff
-   7884: (kk, mk, Gk) => {
+   54408: (VV, GV, FV) => {
+     FV.d(GV, {
+       startHarnessShaderPack: () => XV
+     });
+     var kV = FV(7961),
+       iV = FV(8124),
+       lV = FV(5888),
+       fV = FV(10375),
+       KV = FV(8120),
+       yV = FV(42096),
+       IV = FV(10393),
+       dV = FV(10405);
+     async function XV(VV, GV) {
+       const {
+         stored: FV,
+         info: XV
+ ... (71 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L8-L10` → after: `L94-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L94-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/140.js#L94-L213) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/140.js#L8-L10)

```diff
-       h: () => Xk,
-       j: () => Zk,
-       k: () => gk,
+       h: () => XV
+     });
+     var kV = FV(5868),
+       iV = FV(10409),
+       lV = FV(10411),
+       fV = FV(10393),
+       KV = FV(817);
+     const yV = 100,
+       IV = ["Not implemented as constant expression", "invalid `switch` case selector value"];
+ 
+     function dV(VV) {
+       var GV;
+       const FV = null !== (GV = VV.warnings) && void 0 !== GV ? GV : [],
+         kV = VV.errors.length > 0 && 0 === VV.moreErrors && VV.errors.every((VV => null !== VV.file && IV.some((GV => VV.message.includes(GV))) && FV.some((GV => GV.file === VV.file && GV.line === VV.line))));
+       return kV ? {
+         forWarnings: kV,
+ ... (104 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L12` → after: `L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/140.js#L215) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/140.js#L12)

```diff
-       o: () => Uk,
+       q: () => oV,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L14` → after: `L217-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/140.js#L217-L218) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/140.js#L14)

```diff
-       v: () => Mk
+       v: () => qV,
+       y: () => yV
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L16-L20` → after: `L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/140.js#L220) · [Before (L16-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/140.js#L16-L20)

```diff
-     var Qk = Gk(68),
-       hk = Gk(7888),
-       ck = Gk(1958),
-       xk = Gk(4786),
-       Hk = Gk(1355);
+     const kV = ["forest", "desert", "water", "night", "cave"];
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L22` → after: `L222-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L222-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/140.js#L222-L233) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/140.js#L22)

```diff
-         kind: "loading"
+         full: {
+           width: 3840,
+           height: 2160
+         },
+         large: {
+           width: 1920,
+           height: 1080
+         },
+         thumb: {
+           width: 640,
+           height: 360
+         }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L24-L79` → after: `L235-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L235-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/140.js#L235-L269) · [Before (L24-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/140.js#L24-L79)

```diff
-       dk = "own";
-     const Zk = new class {
-       constructor() {
-         this.states = new Map, this.listeners = new Set, this.fetching = new Set, this.generations = new Map, this.userContext = null
-       }
-       getState() {
-         return this.states
-       }
-       subscribe(kk) {
-         return this.listeners.add(kk), () => {
-           this.listeners.delete(kk)
-         }
-       }
-       load(kk, mk, Gk) {
-         kk !== this.userContext && (this.userContext = kk, this.states = new Map, this.fetching.clear(), this.generations.clear());
-         const Qk = this.states.get(mk);
- ... (40 more removed lines; see GitHub link above)
+       lV = ["popular", "updated", "newest"],
+       fV = 3,
+       KV = 32,
+       yV = 300;
+ 
+     function IV(VV, GV) {
+       return VV.slice(0, GV).replace(/[\uD800-\uDBFF]$/, "")
+     }
+     const dV = 64,
+       XV = 512,
+       MV = 18e5;
+ 
+     function LV(VV) {
+       const GV = VV,
+         FV = null === GV || void 0 === GV ? void 0 : GV.files;
+       return "number" === typeof(null === GV || void 0 === GV ? void 0 : GV.apiVersion) && "string" === typeof GV.name && (null === GV.author || "string" === typeof GV.author) && (void 0 === GV.keepCircleShadows || "boolean" === typeof GV.keepCircleShadows) && "object" === typeof … [truncated]
+ ... (19 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L83-L92` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/140.js#L273) · [Before (L83-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/140.js#L83-L92)

```diff
-       let {
-         refresh: Gk = !1
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const {
-         userContext: hk,
-         isUserContextUpdating: ck
-       } = (0, Hk.b)(), jk = null !== kk && void 0 !== kk ? kk : dk, Mk = (0, xk.e)(Zk);
-       return (0, Qk.useEffect)((() => {
-         ck || Zk.load(hk, jk, Gk)
-       }), [hk, ck, jk, Gk]), null !== (mk = Mk.get(jk)) && void 0 !== mk ? mk : Jk
+       return VV === YV || null !== (GV = null === VV || void 0 === VV ? void 0 : VV.startsWith(wV)) && void 0 !== GV && GV
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L96-L327` → after: `L277-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L277-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/140.js#L277-L286) · [Before (L96-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/140.js#L96-L327)

```diff
-       const Gk = jk();
-       return mk || !kk ? mk : "loaded" === Gk.kind ? null !== Gk.status.tab : null
-     }
-     const nk = hk.e ? {
-       icon: "file-lines",
-       labelKey: "creatorMonetise:accept",
-       lineKey: "creatorMonetise:acceptLine"
-     } : {
-       icon: "sparkle",
-       labelKey: "creatorMonetise:enableButton",
-       lineKey: "creatorMonetise:enableLine"
-     };
-     const ek = new class {
-         constructor() {
-           this.prefetched = null
-         }
- ... (216 more removed lines; see GitHub link above)
+       return `shaderPacks/${VV}/${GV}.json`
+     }
+ 
+     function tV(VV, GV, FV, kV) {
+       return null === GV.renderId ? qV(VV, GV.baselineVersion, FV, kV) : `${VV}/${function(VV,GV,FV,kV){return`shaderPacks/${VV}/${GV}/${FV}-${kV}.webp`}(GV.packId,GV.renderId,FV,kV)}`
+     }
+ 
+     function qV(VV, GV, FV, kV) {
+       return `${VV}/${function(VV,GV,FV){return`shaderPacks/baseline/${VV}/${GV}-${FV}.webp`}(GV,FV,kV)}`
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/141.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/141.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417)

#### 1. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/141.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/141.js#L4)

```diff
-   7909: (kk, mk, Gk) => {
+   7969: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L6` → after: `L6-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L6-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/141.js#L6-L14) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/141.js#L6)

```diff
-       d: () => Mk
+       b: () => YV,
+       d: () => jV,
+       f: () => RV,
+       h: () => dV,
+       l: () => gV,
+       o: () => LV,
+       r: () => eV,
+       v: () => XV,
+       y: () => MV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L8-L16` → after: `L16-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L16-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/141.js#L16-L79) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/141.js#L8-L16)

```diff
-     var Qk = Gk(1291),
-       hk = Gk.n(Qk),
-       ck = Gk(1807),
-       xk = Gk(1922),
-       Hk = Gk(5240),
-       Jk = Gk(822),
-       dk = Gk(5189),
-       Zk = Gk(6507),
-       jk = Gk(1322);
+     var kV = FV(76),
+       iV = FV(7972),
+       lV = FV(2019),
+       fV = FV(4854),
+       KV = FV(1472);
+     const yV = {
+         kind: "loading"
+       },
+       IV = "own";
+     const dV = new class {
+       constructor() {
+         this.states = new Map, this.listeners = new Set, this.fetching = new Set, this.generations = new Map, this.userContext = null
+       }
+       getState() {
+         return this.states
+       }
+ ... (48 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L20-L43` → after: `L84-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L84-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/141.js#L84-L162) · [Before (L20-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/141.js#L20-L43)

```diff
-         game: mk
-       } = kk;
-       const Gk = (0, Jk.is99NightsCrazyGamesBundle)() ? "large" : "small",
-         Qk = (0, dk.c)(mk, Gk),
-         Mk = (0, Hk.e)(Qk),
-         nk = void 0 !== Mk.blurhash;
-       return (0, jk.jsxs)("div", {
-         className: "SchematicImageContainer",
-         children: [Mk.isLoading && !nk && (0, jk.jsx)(xk.b, {
-           loaderType: "Secondary"
-         }), !Mk.failed && (null !== Mk.src || nk) && (0, jk.jsx)("div", {
-           className: hk()("SchematicImage", Zk.f, {
-             SchematicImageFadeIn: Mk.fadeIn && !nk
-           }),
-           style: (0, Zk.d)(Mk),
-           children: (0, jk.jsx)(Zk.b, {
- ... (8 more removed lines; see GitHub link above)
+         refresh: FV = !1
+       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const {
+         userContext: iV,
+         isUserContextUpdating: lV
+       } = (0, KV.e)(), XV = null !== VV && void 0 !== VV ? VV : IV, MV = (0, fV.d)(dV);
+       return (0, kV.useEffect)((() => {
+         lV || dV.load(iV, XV, FV)
+       }), [iV, lV, XV, FV]), null !== (GV = MV.get(XV)) && void 0 !== GV ? GV : yV
+     }
+ 
+     function MV(VV, GV) {
+       const FV = XV();
+       return GV || !VV ? GV : "loaded" === FV.kind ? null !== FV.status.tab : null
+     }
+     const LV = iV.e ? {
+ ... (63 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L47` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/141.js#L166) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/141.js#L47)

```diff
-   7895: (kk, mk, Gk) => {
+   7967: (VV, GV, FV) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L51-L53` → after: `L170-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L170-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/141.js#L170-L209) · [Before (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/141.js#L51-L53)

```diff
-     Gk(7901);
-     var Qk = Gk(68),
-       hk = Gk(1291),
+     var kV = FV(2054),
+       iV = FV(76),
+       lV = FV(1565),
+       fV = FV(1472),
+       KV = FV(1463),
+       yV = FV(2910),
+       IV = FV(2043),
+       dV = FV(1988),
+       XV = FV(1455),
+       MV = FV(1422),
+       LV = FV(1979),
+       jV = FV(5393),
+       RV = FV(2069),
+       eV = FV(1897),
+       gV = FV(1444);
+ 
+ ... (24 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L55-L72` → after: `L211-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L211-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/141.js#L211-L252) · [Before (L55-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/141.js#L55-L72)

```diff
-       xk = Gk(439),
-       Hk = Gk(1266),
-       Jk = Gk(434),
-       dk = Gk(1424),
-       Zk = Gk(1355),
-       jk = Gk(1958),
-       Mk = Gk(7909),
-       nk = Gk(1913),
-       ek = Gk(7918),
-       Xk = Gk(1922),
-       Uk = Gk(1976),
-       gk = Gk(3064),
-       lk = Gk(1807),
-       pk = Gk(1263),
-       qk = Gk(4475),
-       Ck = Gk(7921),
- ... (2 more removed lines; see GitHub link above)
+       OV = FV(7969);
+ 
+     function tV(VV) {
+       var GV;
+       let {
+         active: FV,
+         isPortrait: kV
+       } = VV;
+       const {
+         t: iV
+       } = (0, lV.D)(), fV = (0, OV.v)(), KV = "loaded" === fV.kind ? fV.status : null, yV = null !== (GV = null === KV || void 0 === KV ? void 0 : KV.tab) && void 0 !== GV ? GV : null;
+       if (null === yV && !0 !== (null === KV || void 0 === KV ? void 0 : KV.viewerIsDeveloper)) return null;
+       const IV = "monetiseOnboarding" === yV;
+       return (0, gV.jsxs)(YV, {
+         tab: "monetise",
+         icon: "sparkle",
+ ... (26 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L77-L114` → after: `L257-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L257-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/141.js#L257-L306) · [Before (L77-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/141.js#L77-L114)

```diff
-       } = (0, dk.F)(), mk = (0, Uk.useNavigatePreserveSearch)(), Gk = (0, qk.q)(), hk = (0, Qk.useMemo)((() => [...pk.d].sort(((mk, Qk) => {
-         var hk, ck;
-         const xk = (null !== (hk = (0, qk.c)(Qk, Gk)) && void 0 !== hk ? hk : 0) - (null !== (ck = (0, qk.c)(mk, Gk)) && void 0 !== ck ? ck : 0);
-         return 0 !== xk ? xk : (0, Rk.n)(mk, kk).localeCompare((0, Rk.n)(Qk, kk))
-       }))), [Gk, kk]);
-       return (0, Pk.jsxs)(Pk.Fragment, {
-         children: [(0, Pk.jsx)("div", {
-           className: "StudioPageHeader",
-           children: (0, Pk.jsx)("h1", {
-             className: "StudioPageTitle",
-             children: kk("studio:firstPartyGames")
-           })
-         }), (0, Pk.jsx)(ek.c, {
-           className: "StudioTable AnimFadeIn",
-           columns: [{
-             key: "game",
- ... (22 more removed lines; see GitHub link above)
+       } = (0, lV.D)(), GV = (0, IV.useNavigatePreserveSearch)(), FV = (0, kV.o)(), {
+         isUserContextUpdating: eV
+       } = (0, fV.e)(), wV = (0, yV.h)("studio"), oV = (0, KV.y)(), OV = (AV = FV.pathname).startsWith(RV.t) ? null : AV.startsWith(RV.u.docs) ? "docs" : AV.startsWith(RV.u.leaderboard) ? "leaderboard" : AV.startsWith(RV.u.monetise) ? "monetise" : "myGames";
+       var AV;
+       const TV = function(VV) {
+         return VV.startsWith(RV.t) ? {
+           title: "studio:backToStudio",
+           icon: "arrow-left",
+           to: RV.u.myGames
+         } : {
+           title: "studio:leaveStudio",
+           icon: "left-from-bracket",
+           to: "/"
+         }
+       }(FV.pathname);
+       return (0, iV.useEffect)((() => {
+ ... (34 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L116-L117` → after: `L308-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L308-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/141.js#L308-L318) · [Before (L116-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/141.js#L116-L117)

```diff
-             })
-           }
+             })]
+           }), (0, gV.jsxs)("main", {
+             className: "StudioBottom",
+             children: [eV && (0, gV.jsx)("div", {
+               className: "StudioCentredMessage",
+               children: (0, gV.jsx)(dV.c, {})
+             }), !eV && (0, gV.jsx)("div", {
+               className: "StudioContent",
+               children: (0, gV.jsx)(kV.f, {})
+             })]
+           })]
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L235` → after: `L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/141.js#L323) · [Before (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/141.js#L235)

```diff
-   7921: (kk, mk, Gk) => {
+   7972: (VV, GV, FV) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L240-L333` → after: `L327-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L327-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/141.js#L327-L328) · [Before (L240-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/141.js#L240-L333)

```diff
-     var Qk = Gk(434),
-       hk = Gk(1424),
-       ck = Gk(1770),
-       xk = Gk(2005),
-       Hk = Gk(1322);
- 
-     function Jk(kk) {
-       let {
-         ccu: mk
-       } = kk;
-       const {
-         t: Gk
-       } = (0, hk.F)(), xk = Gk("studio:liveCcu", {
-         players: (0, Qk.x)(mk)
-       });
-       return (0, Hk.jsx)(ck.h, {
- ... (78 more removed lines; see GitHub link above)
+     const kV = !0
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/142.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/142.js` (27 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088)

#### 1. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/142.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/142.js#L4)

```diff
-   7909: (kk, mk, Gk) => {
+   7988: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/142.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/142.js#L8)

```diff
-     var Qk = Gk(1291),
+     var kV = FV(1414),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L10-L16` → after: `L10-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/142.js#L10-L16) · [Before (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/142.js#L10-L16)

```diff
-       ck = Gk(1807),
-       xk = Gk(1922),
-       Hk = Gk(5240),
-       Jk = Gk(822),
-       dk = Gk(5189),
-       Zk = Gk(6507),
-       jk = Gk(1322);
+       lV = FV(1897),
+       fV = FV(1988),
+       KV = FV(5241),
+       yV = FV(862),
+       IV = FV(5179),
+       dV = FV(6555),
+       XV = FV(1444);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L23-L24` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/142.js#L23-L24) · [Before (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/142.js#L23-L24)

```diff
-         Qk = (0, dk.c)(mk, Gk),
-         Mk = (0, Hk.e)(Qk),
+         kV = (0, IV.h)(GV, FV),
+         MV = (0, KV.g)(kV),
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L28` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/142.js#L28) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/142.js#L28)

```diff
-         children: [Mk.isLoading && !nk && (0, jk.jsx)(xk.b, {
+         children: [MV.isLoading && !LV && (0, XV.jsx)(fV.c, {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L31` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/142.js#L31) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/142.js#L31)

```diff
-           className: hk()("SchematicImage", Zk.f, {
+           className: iV()("SchematicImage", dV.h, {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L34-L35` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/142.js#L34-L35) · [Before (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/142.js#L34-L35)

```diff
-           style: (0, Zk.d)(Mk),
-           children: (0, jk.jsx)(Zk.b, {
+           style: (0, dV.g)(MV),
+           children: (0, XV.jsx)(dV.d, {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L40` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/142.js#L40) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/142.js#L40)

```diff
-           children: (0, jk.jsx)(ck.c, {
+           children: (0, XV.jsx)(lV.e, {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L47` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/142.js#L47) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/142.js#L47)

```diff
-   9668: (kk, mk, Gk) => {
+   7979: (VV, GV, FV) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L51-L53` → after: `L51-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/142.js#L51-L53) · [Before (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/142.js#L51-L53)

```diff
-     Gk(7901);
-     var Qk = Gk(68),
-       hk = Gk(1291),
+     FV(7981);
+     var kV = FV(76),
+       iV = FV(1414),
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L55-L145` → after: `L55-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L55-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/142.js#L55-L72) · [Before (L55-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/142.js#L55-L145)

```diff
-       xk = Gk(439),
-       Hk = Gk(9661),
-       Jk = Gk(1266),
-       dk = Gk(434),
-       Zk = Gk(1263),
-       jk = Gk(1424),
-       Mk = Gk(1958),
-       nk = Gk(6523),
-       ek = Gk(1355),
-       Xk = Gk(7909),
-       Uk = Gk(4925),
-       gk = Gk(4931),
-       lk = Gk(1913),
-       pk = Gk(6999),
-       qk = Gk(7918),
-       Ck = Gk(1922),
- ... (75 more removed lines; see GitHub link above)
+       fV = FV(481),
+       KV = FV(1387),
+       yV = FV(786),
+       IV = FV(1565),
+       dV = FV(1472),
+       XV = FV(2019),
+       MV = FV(7988),
+       LV = FV(1979),
+       jV = FV(7990),
+       RV = FV(1988),
+       eV = FV(2043),
+       gV = FV(3101),
+       YV = FV(1897),
+       wV = FV(1378),
+       oV = FV(4512),
+       OV = FV(7996),
+ ... (2 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L151-L257` → after: `L77-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L77-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/142.js#L77-L82) · [Before (L151-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/142.js#L151-L257)

```diff
-       } = (0, jk.F)(), hk = (0, Rk.useNavigatePreserveSearch)(), {
-         userContext: ck,
-         isUserContextUpdating: Tk
-       } = (0, ek.b)(), Yk = (0, Lk.q)(), [tk, Bk] = (0, Pk.m)(), Nk = (Wk = tk.get(ak), uk.some((kk => kk.scope === Wk)) ? Wk : Ek);
-       var Wk;
-       const Vk = function(kk) {
-           return xk.fb.includes(kk) ? kk : null
-         }(tk.get(wk)),
-         zk = (0, Pk.c)(tk.get(Pk.b)),
-         [Ak, yk] = (0, Qk.useState)(null),
-         [Fk, fk] = (0, Qk.useState)(!1);
- 
-       function rk(kk) {
-         Bk((mk => {
-           (0, Pk.f)(mk, ak, kk.scope === Ek ? null : kk.scope), (0, Pk.f)(mk, wk, kk.category), (0, Pk.j)(mk, kk.page)
-         }))
- ... (91 more removed lines; see GitHub link above)
+       } = (0, IV.D)(), GV = (0, eV.useNavigatePreserveSearch)(), FV = (0, oV.i)(), iV = (0, kV.useMemo)((() => [...wV.c].sort(((GV, kV) => {
+         var iV, lV;
+         const fV = (null !== (iV = (0, oV.d)(kV, FV)) && void 0 !== iV ? iV : 0) - (null !== (lV = (0, oV.d)(GV, FV)) && void 0 !== lV ? lV : 0);
+         return 0 !== fV ? fV : (0, tV.n)(GV, VV).localeCompare((0, tV.n)(kV, VV))
+       }))), [FV, VV]);
+       return (0, qV.jsxs)(qV.Fragment, {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L262-L359` → after: `L87-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L87-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/142.js#L87-L104) · [Before (L262-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/142.js#L262-L359)

```diff
-             children: Gk("studio:leaderboard")
-           })
-         }), (0, Sk.jsxs)("div", {
-           className: "StudioLeaderboardBanner",
-           children: [!mm && (0, Sk.jsx)("div", {
-             children: Gk("studio:leaderboardBanner")
-           }), mm && (0, Sk.jsx)("div", {
-             children: Gk("studio:leaderboardDormantBanner")
-           }), (0, Sk.jsx)("div", {
-             children: Gk("studio:leaderboardMetricsBanner", {
-               days: xk.nb
-             })
-           })]
-         }), sk && (0, Sk.jsx)("div", {
-           className: "StudioLeaderboardScopes",
-           children: uk.map((kk => (0, Sk.jsx)(lk.ab, {
- ... (82 more removed lines; see GitHub link above)
+             children: VV("studio:firstPartyGames")
+           })
+         }), (0, qV.jsx)(jV.b, {
+           className: "StudioTable AnimFadeIn",
+           columns: [{
+             key: "game",
+             header: VV("general:game")
+           }, {
+             key: "ccu",
+             header: VV("studio:metricCcu")
+           }],
+           rows: iV,
+           getRowKey: VV => VV,
+           renderRow: kV => {
+             var iV;
+             return (0, qV.jsxs)("tr", {
+ ... (2 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L361-L362` → after: `L106-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L106-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/142.js#L106-L112) · [Before (L361-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/142.js#L361-L362)

```diff
-               children: [(0, Sk.jsx)(Ok, {
-                 position: kk.position
+               children: [(0, qV.jsx)("td", {
+                 children: (0, qV.jsx)(OV.c, {
+                   thumbnail: (0, qV.jsx)(OV.b, {
+                     game: kV
+                   }),
+                   name: (0, tV.n)(kV, VV)
+                 })
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L364-L384` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/142.js#L114) · [Before (L364-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/142.js#L364-L384)

```diff
-                 children: (0, Sk.jsx)(Ik.e, {
-                   thumbnail: kk.thumbnail,
-                   name: kk.name,
-                   ccu: mm ? null : kk.ccu
-                 })
-               }), (0, Sk.jsxs)("td", {
-                 className: "StudioLeaderboardOwner",
-                 children: [null === kk.owner && "-", null !== kk.owner && (0, Sk.jsx)(Uk.f, {
-                   playerSocialPreview: kk.owner,
-                   showLocation: !1
-                 })]
-               }), null === Vk && (0, Sk.jsx)("td", {
-                 children: (0, xk.xb)(kk.category)
-               }), sk && (0, Sk.jsx)(bk, {
-                 discoverability: kk.discoverability
-               }), (0, Sk.jsx)(Kk, {
- ... (5 more removed lines; see GitHub link above)
+                 children: (0, yV.I)(null !== (iV = (0, oV.d)(kV, FV)) && void 0 !== iV ? iV : 0)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L403` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/142.js#L235) · [Before (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/142.js#L403)

```diff
-   7921: (kk, mk, Gk) => {
+   7996: (VV, GV, FV) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L406` → after: `L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/142.js#L238) · [Before (L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/142.js#L406)

```diff
-       e: () => dk
+       c: () => IV
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L408-L412` → after: `L240-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L240-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/142.js#L240-L244) · [Before (L408-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/142.js#L408-L412)

```diff
-     var Qk = Gk(434),
-       hk = Gk(1424),
-       ck = Gk(1770),
-       xk = Gk(2005),
-       Hk = Gk(1322);
+     var kV = FV(786),
+       iV = FV(1565),
+       lV = FV(1878),
+       fV = FV(2069),
+       KV = FV(1444);
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L420-L421` → after: `L252-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L252-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/142.js#L252-L253) · [Before (L420-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/142.js#L420-L421)

```diff
-       } = (0, hk.F)(), xk = Gk("studio:liveCcu", {
-         players: (0, Qk.x)(mk)
+       } = (0, iV.D)(), fV = FV("studio:liveCcu", {
+         players: (0, kV.I)(GV)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L423` → after: `L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/142.js#L255) · [Before (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/142.js#L423)

```diff
-       return (0, Hk.jsx)(ck.h, {
+       return (0, KV.jsx)(lV.i, {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L430` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/142.js#L262) · [Before (L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/142.js#L430)

```diff
-           children: (0, Qk.x)(mk)
+           children: (0, kV.I)(GV)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L461` → after: `L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/142.js#L293) · [Before (L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/142.js#L461)

```diff
-         src: (0, xk.k)(mk),
+         src: (0, fV.j)(GV),
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L466` → after: `L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/142.js#L298) · [Before (L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/142.js#L466)

```diff
-   9672: (kk, mk, Gk) => {
+   7990: (VV, GV, FV) => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L468-L470` → after: `L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/142.js#L300) · [Before (L468-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/142.js#L468-L470)

```diff
-       d: () => jk,
-       f: () => Zk,
-       g: () => dk
+       b: () => KV
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L472-L547` → after: `L302-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L302-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/142.js#L302-L303) · [Before (L472-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/142.js#L472-L547)

```diff
-     var Qk = Gk(9661),
-       hk = Gk(434),
-       ck = Gk(1424),
-       xk = Gk(4204),
-       Hk = Gk(1770),
-       Jk = Gk(1322);
- 
-     function dk(kk) {
-       const mk = (0, Qk.b)(kk);
-       return 0 === mk ? (0, hk.x)(Math.round(kk)) : kk.toLocaleString(void 0, {
-         minimumFractionDigits: mk,
-         maximumFractionDigits: mk
-       })
-     }
-     const Zk = [{
-       id: "superGems",
- ... (60 more removed lines; see GitHub link above)
+     var kV = FV(76),
+       iV = FV(1414),
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L549` → after: `L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/142.js#L305) · [Before (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/142.js#L549)

```diff
-       xk = Gk(1322);
+       fV = FV(1444);
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L577-L608` → after: `L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/142.js#L333) · [Before (L577-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/142.js#L577-L608)

```diff
-   9661: (kk, mk, Gk) => {
-     function Qk(kk) {
-       return Math.round(10 * kk) >= 1e3 ? 0 : Math.round(100 * kk) < 100 ? 2 : 1
-     }
- 
-     function hk(kk) {
-       const {
-         earningsPerPlayer_total: mk,
-         earningsPerPlayer_superGems: Gk,
-         earningsPerPlayer_memberCores: Qk
-       } = kk;
-       return void 0 === mk || void 0 === Gk || void 0 === Qk ? null : {
-         total: mk,
-         superGems: Gk,
-         memberCores: Qk
-       }
- ... (16 more removed lines; see GitHub link above)
+   7981: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/143.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/143.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2)

#### 1. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L4-L95` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/143.js#L4) · [Before (L4-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/143.js#L4-L95)

```diff
-   42350: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       e: () => Uk,
-       g: () => lk,
-       i: () => nk,
-       j: () => qk,
-       l: () => Mk,
-       o: () => pk,
-       q: () => gk
-     });
-     var Qk = Gk(39111),
-       hk = Gk(4287),
-       ck = Gk(4290),
-       xk = Gk(12767),
-       Hk = Gk(1905),
-       Jk = Gk(6615),
- ... (76 more removed lines; see GitHub link above)
+   7988: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L99` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/143.js#L8) · [Before (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/143.js#L99)

```diff
-     var Qk = Gk(1291),
+     var kV = FV(1414),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L101-L107` → after: `L10-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/143.js#L10-L16) · [Before (L101-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/143.js#L101-L107)

```diff
-       ck = Gk(1807),
-       xk = Gk(1922),
-       Hk = Gk(5240),
-       Jk = Gk(822),
-       dk = Gk(5189),
-       Zk = Gk(6507),
-       jk = Gk(1322);
+       lV = FV(1897),
+       fV = FV(1988),
+       KV = FV(5241),
+       yV = FV(862),
+       IV = FV(5179),
+       dV = FV(6555),
+       XV = FV(1444);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L114-L115` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/143.js#L23-L24) · [Before (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/143.js#L114-L115)

```diff
-         Qk = (0, dk.c)(mk, Gk),
-         Mk = (0, Hk.e)(Qk),
+         kV = (0, IV.h)(GV, FV),
+         MV = (0, KV.g)(kV),
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L119` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/143.js#L28) · [Before (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/143.js#L119)

```diff
-         children: [Mk.isLoading && !nk && (0, jk.jsx)(xk.b, {
+         children: [MV.isLoading && !LV && (0, XV.jsx)(fV.c, {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L122` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/143.js#L31) · [Before (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/143.js#L122)

```diff
-           className: hk()("SchematicImage", Zk.f, {
+           className: iV()("SchematicImage", dV.h, {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L125-L126` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/143.js#L34-L35) · [Before (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/143.js#L125-L126)

```diff
-           style: (0, Zk.d)(Mk),
-           children: (0, jk.jsx)(Zk.b, {
+           style: (0, dV.g)(MV),
+           children: (0, XV.jsx)(dV.d, {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L131` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/143.js#L40) · [Before (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/143.js#L131)

```diff
-           children: (0, jk.jsx)(ck.c, {
+           children: (0, XV.jsx)(lV.e, {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L138` → after: `L47-L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L47-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/143.js#L47-L403) · [Before (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/143.js#L138)

```diff
-   39111: (kk, mk, Gk) => {
+   9711: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       default: () => WV
+     });
+     FV(7981);
+     var kV = FV(76),
+       iV = FV(1414),
+       lV = FV.n(iV),
+       fV = FV(481),
+       KV = FV(9704),
+       yV = FV(1387),
+       IV = FV(786),
+       dV = FV(1378),
+       XV = FV(1565),
+       MV = FV(2019),
+       LV = FV(6581),
+ ... (341 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L140-L158` → after: `L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/143.js#L405) · [Before (L140-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/143.js#L140-L158)

```diff
-       d: () => ck
-     });
-     var Qk = Gk(6957),
-       hk = Gk(6946);
- 
-     function ck(kk) {
-       let {
-         children: mk,
-         showing: Gk,
-         globallyUniqueKey: ck,
-         alwaysMountChildren: xk = !1,
-         doGameplayStartStopOnShow: Hk = !0,
-         keepsMovement: Jk = !1
-       } = kk;
-       return (0, hk.e)(!0, Gk, ck, Jk), (0, Qk.b)(Hk, Gk), Gk || xk ? mk : null
-     }
- ... (3 more removed lines; see GitHub link above)
+       b: () => dV,
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L161-L162` → after: `L408-L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L408-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/143.js#L408-L547) · [Before (L161-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/143.js#L161-L162)

```diff
-     var Qk = Gk(68),
-       hk = Gk(1291),
+     var kV = FV(786),
+       iV = FV(1565),
+       lV = FV(1878),
+       fV = FV(2069),
+       KV = FV(1444);
+ 
+     function yV(VV) {
+       let {
+         ccu: GV
+       } = VV;
+       const {
+         t: FV
+       } = (0, iV.D)(), fV = FV("studio:liveCcu", {
+         players: (0, kV.I)(GV)
+       });
+       return (0, KV.jsx)(lV.i, {
+ ... (124 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L164` → after: `L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/143.js#L549) · [Before (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/143.js#L164)

```diff
-       xk = Gk(1322);
+       fV = FV(1444);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L192` → after: `L577-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L577-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/143.js#L577-L593) · [Before (L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/143.js#L192)

```diff
-   13034: (kk, mk, Gk) => {
+   9704: (VV, GV, FV) => {
+     function kV(VV) {
+       return Math.round(10 * VV) >= 1e3 ? 0 : Math.round(100 * VV) < 100 ? 2 : 1
+     }
+ 
+     function iV(VV) {
+       const {
+         earningsPerPlayer_total: GV,
+         earningsPerPlayer_superGems: FV,
+         earningsPerPlayer_memberCores: kV
+       } = VV;
+       return void 0 === GV || void 0 === FV || void 0 === kV ? null : {
+         total: GV,
+         superGems: FV,
+         memberCores: kV
+       }
+ ... (1 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L194-L465` → after: `L595-L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L595-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/143.js#L595-L607) · [Before (L194-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/143.js#L194-L465)

```diff
-       A: () => Mk,
-       C: () => Xk,
-       E: () => Pk,
-       I: () => Lk,
-       K: () => ik,
-       N: () => Uk,
-       O: () => Sk,
-       S: () => ek,
-       e: () => Rk,
-       f: () => Ck,
-       j: () => nk,
-       l: () => pk,
-       o: () => qk,
-       s: () => Zk,
-       t: () => Jk,
-       v: () => dk,
- ... (256 more removed lines; see GitHub link above)
+       b: () => kV,
+       c: () => iV
+     })
+   },
+   7981: () => {},
+   9538: VV => {
+     VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
+   },
+   9547: VV => {
+     VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2Whx … [truncated]
+   },
+   9550: VV => {
+     VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/144.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/144.js` (77 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L4-L6)

```diff
-   38742: (kk, mk, Gk) => {
-     Gk.r(mk), Gk.d(mk, {
-       CreateCustomLobby: () => Dk
+   7988: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => MV
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L8-L12` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L8) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L8-L12)

```diff
-     var Qk = Gk(1500),
-       hk = (Gk(38751), Gk(7066)),
-       ck = Gk(68),
-       xk = Gk(2214),
-       Hk = Gk(1291),
+     var kV = FV(1414),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L14-L35` → after: `L10-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L10-L16) · [Before (L14-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L14-L35)

```diff
-       dk = Gk(5296),
-       Zk = Gk(1362),
-       jk = Gk(1439),
-       Mk = Gk(3070),
-       nk = Gk(1913),
-       ek = Gk(38753),
-       Xk = Gk(1424),
-       Uk = Gk(128),
-       gk = Gk(1976),
-       lk = Gk(19),
-       pk = Gk(1919),
-       qk = Gk(745),
-       Ck = Gk(7941),
-       Rk = Gk(131),
-       Pk = Gk(767),
-       Lk = Gk(434),
- ... (6 more removed lines; see GitHub link above)
+       lV = FV(1897),
+       fV = FV(1988),
+       KV = FV(5241),
+       yV = FV(862),
+       IV = FV(5179),
+       dV = FV(6555),
+       XV = FV(1444);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L40-L42` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L20) · [Before (L40-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L40-L42)

```diff
-         gameNameWithVariation: ak,
-         close: wk,
-         initialDefaultGamemode: Ek
+         game: GV
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L44-L191` → after: `L22-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L22-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L22-L34) · [Before (L44-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L44-L191)

```diff
-       const {
-         t: Yk
-       } = (0, Xk.F)(), Ok = (0, gk.useNavigatePreserveSearch)(), [Kk, bk] = (0, ck.useState)("Enter"), [tk, Bk] = (0, ck.useState)(""), Nk = ck.useRef(null), Wk = null === (mk = Rk.e[ak]) || void 0 === mk ? void 0 : mk.showWorldsInsteadOfCustomLobbies, Vk = Wk ? 1 : null === (Gk  … [truncated]
-       Ek || (Ek = "classic_creative" === ak || "classic_creativeFlat" === ak ? "creative" : "classic" === ak ? "peaceful" : "survival");
-       const yk = {
-         baseOptions: {
-           gameNameWithVariation: Wk ? "classic" : ak,
-           name: "",
-           visibility: "unlisted"
-         },
-         listedOptions: {
-           description: "",
-           color: "",
-           emojis: ""
-         },
-         mapOptions: {
- ... (132 more removed lines; see GitHub link above)
+       const FV = (0, yV.is99NightsCrazyGamesBundle)() ? "large" : "small",
+         kV = (0, IV.h)(GV, FV),
+         MV = (0, KV.g)(kV),
+         LV = void 0 !== MV.blurhash;
+       return (0, XV.jsxs)("div", {
+         className: "SchematicImageContainer",
+         children: [MV.isLoading && !LV && (0, XV.jsx)(fV.c, {
+           loaderType: "Secondary"
+         }), !MV.failed && (null !== MV.src || LV) && (0, XV.jsx)("div", {
+           className: iV()("SchematicImage", dV.h, {
+             SchematicImageFadeIn: MV.fadeIn && !LV
+           }),
+           style: (0, dV.g)(MV),
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L193-L199` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L36) · [Before (L193-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L193-L199)

```diff
-             domRef: Nk,
-             onValueChange: (kk, mk) => {
-               const Gk = (0, Lk.W)(kk);
-               km("name", Gk), Nk.current.value = Gk
-             },
-             maxLength: Lk.w,
-             defaultValue: Fk.baseOptions.name
+             image: MV
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L201-L448` → after: `L38-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L38-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L38-L41) · [Before (L201-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L201-L448)

```diff
-         });
-       return (0, uk.jsxs)("div", {
-         className: Jk()("CreateCustomLobby", {
-           CreateCustomLobbySuccess: "Success" === Kk,
-           AdvancedMode: zk
-         }),
-         children: [(0, uk.jsx)(Sk.d, {
-           children: Yk(Wk ? "homePage:createWorld" : "homePage:createCustomLobby")
-         }), "Success" === Kk && (0, uk.jsxs)("div", {
-           className: "CreateCustomLobbySuccessOverlay",
-           children: [(0, uk.jsxs)("div", {
-             className: "CreateCustomLobbySuccessTitle FullyFancyText AnimFadeInScaleUp",
-             children: [(0, uk.jsx)(Ik.c, {
-               name: "check"
-             }), (0, uk.jsx)(pk.c, {})]
-           }), (0, uk.jsx)("div", {
- ... (232 more removed lines; see GitHub link above)
+         }), MV.failed && (0, XV.jsx)("div", {
+           className: "SchematicImageError",
+           children: (0, XV.jsx)(lV.e, {
+             name: "face-dizzy"
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L491` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L47) · [Before (L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L491)

```diff
-   38766: (kk, mk, Gk) => {
+   39262: (VV, GV, FV) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L495` → after: `L51-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L51-L52) · [Before (L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L495)

```diff
-     var Qk = Gk(1291),
+     var kV = FV(1649),
+       iV = FV(1414),
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L497-L499` → after: `L54-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L54-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L54-L69) · [Before (L497-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L497-L499)

```diff
-       ck = Gk(68),
-       xk = Gk(7014),
-       Hk = Gk(1322);
+       fV = FV(1996),
+       KV = FV(1992),
+       yV = FV(2841),
+       IV = FV(2605),
+       dV = FV(1444);
+ 
+     function XV(VV) {
+       return Array.isArray(VV) ? VV.map((VV => "object" === typeof VV && "style" in VV && VV.style ? {
+         ...VV,
+         style: {
+           ...VV.style,
+           colour: void 0,
+           color: void 0
+         }
+       } : VV)) : VV
+     }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L503-L504` → after: `L74-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L74-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L74-L79) · [Before (L503-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L503-L504)

```diff
-         locked: mk,
-         children: Gk
+         title: iV,
+         buttonText: MV,
+         onClick: LV,
+         analyticsClick: jV,
+         touchPressOn: RV,
+         compact: eV = !1
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L506-L512` → after: `L81-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L81-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L81-L84) · [Before (L506-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L506-L512)

```diff
-       const Qk = (0, ck.useRef)(null),
-         Jk = (0, xk.d)(Qk, "y");
-       return (0, Hk.jsx)("div", {
-         ref: Qk,
-         className: hk()("CreateCustomLobbyBody", {
-           CreateCustomLobbyBodyMoreAbove: Jk.before,
-           CreateCustomLobbyBodyMoreBelow: Jk.after
+       return (0, dV.jsxs)(kV.e, {
+         level: 2,
+         className: lV()("ShopHyperOffer", {
+           Compact: eV
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L514-L515` → after: `L86-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L86-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L86-L103) · [Before (L514-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L514-L515)

```diff
-         "data-pad-ignore": mk || void 0,
-         children: Gk
+         "data-pad-focusable": !0,
+         ...(0, fV.getAnalyticsClickAttributes)(jV),
+         ...RV ? (0, KV.i)(LV, RV) : {
+           onClick: LV
+         },
+         children: [(0, dV.jsx)(yV.c, {
+           className: "ShopHyperOfferLogo"
+         }), (0, dV.jsx)("div", {
+           className: "ShopHyperOfferTitle",
+           children: (0, dV.jsx)(IV.c, {
+             text: null !== (GV = XV(iV)) && void 0 !== GV ? GV : ""
+           })
+         }), !eV && void 0 !== MV && (0, dV.jsx)("div", {
+           className: "ShopHyperOfferButton",
+           children: (0, dV.jsx)(IV.c, {
+             text: null !== (FV = XV(MV)) && void 0 !== FV ? FV : ""
+ ... (2 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L519` → after: `L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L107) · [Before (L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L519)

```diff
-   38753: (kk, mk, Gk) => {
+   7990: (VV, GV, FV) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L521-L522` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L109) · [Before (L521-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L521-L522)

```diff
-       c: () => Mk,
-       e: () => ek
+       b: () => KV
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L524-L532` → after: `L111-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L111-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L111-L114) · [Before (L524-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L524-L532)

```diff
-     var Qk = Gk(68),
-       hk = Gk(1757),
-       ck = Gk(1424),
-       xk = Gk(1922),
-       Hk = Gk(6471),
-       Jk = Gk(7932),
-       dk = Gk(1500),
-       Zk = Gk(1533),
-       jk = Gk(1322);
+     var kV = FV(76),
+       iV = FV(1414),
+       lV = FV.n(iV),
+       fV = FV(1444);
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L536-L540` → after: `L118-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L118-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L118-L123) · [Before (L536-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L536-L540)

```diff
-         loading: mk,
-         schematics: Gk,
-         onSchematicPicked: Qk,
-         selectedSchematicIdList: hk = [],
-         disableAutoExport: Jk
+         columns: GV,
+         rows: FV,
+         getRowKey: iV,
+         renderRow: KV,
+         className: yV,
+         style: IV
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L542-L567` → after: `L125-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L125-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L125-L138) · [Before (L542-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L542-L567)

```diff
-       const {
-         t: dk
-       } = (0, ck.F)();
-       return (0, jk.jsxs)("div", {
-         className: "SchematicList",
-         children: [mk && (0, jk.jsx)(xk.b, {}), !mk && 0 === Gk.length && (0, jk.jsx)("div", {
-           className: "NoSchematicsText",
-           children: dk("worldBuilder:noSavedSchematic")
-         }), !mk && Gk.map((kk => (0, jk.jsx)(Hk.c, {
-           source: {
-             type: "schematic",
-             schematic: kk
-           },
-           gameWidth: "25%",
-           useLongRatio: !0,
-           onClick: () => {
- ... (10 more removed lines; see GitHub link above)
+       return (0, fV.jsxs)("table", {
+         className: lV()("Table", yV),
+         style: IV,
+         children: [(0, fV.jsx)("thead", {
+           children: (0, fV.jsx)("tr", {
+             children: GV.map((VV => (0, fV.jsx)("th", {
+               children: VV.header
+             }, VV.key)))
+           })
+         }), (0, fV.jsx)("tbody", {
+           children: FV.map(((VV, GV) => (0, fV.jsx)(kV.Fragment, {
+             children: KV(VV, GV)
+           }, iV(VV))))
+         })]
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L572-L615` → after: `L166-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L166-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L166-L174) · [Before (L572-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L572-L615)

```diff
-       let {
-         ownedSchematics: mk,
-         currentWorldSchematicId: Gk,
-         onClose: hk
-       } = kk;
-       const {
-         t: xk
-       } = (0, ck.F)(), [Hk, nk] = (0, Qk.useState)(null);
-       return (0, jk.jsxs)("div", {
-         className: "SchematicListWindow",
-         children: [null === Hk && (0, jk.jsxs)(jk.Fragment, {
-           children: [(0, jk.jsx)(Zk.d, {
-             role: "heading",
-             "aria-level": 1,
-             children: xk("worldBuilder:schematicList")
-           }), (0, jk.jsxs)("div", {
- ... (28 more removed lines; see GitHub link above)
+       return fV = VV, yV(), () => {
+         fV === VV && (fV = null, yV())
+       }
+     }
+     const dV = "clientGameHeldItemLabelChanged";
+     let XV = null;
+ 
+     function MV() {
+       return (0, iV.d)() ? null : XV
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L619-L633` → after: `L178-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L178-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L178-L180) · [Before (L619-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L619-L633)

```diff
-       let {
-         ownedSchematics: mk,
-         currentWorldSchematicId: Gk,
-         onClose: Qk
-       } = kk;
-       hk.NotificationProvider.showCustomPopup({
-         body: kk => (0, jk.jsx)(nk, {
-           ownedSchematics: mk,
-           currentWorldSchematicId: Gk,
-           onClose: kk
-         }),
-         middleScreenPopupClassName: "SchematicPopup",
-         onClose: Qk,
-         unlockPointerKey: "schematicListPopup"
-       })
+       return XV = VV, kV.i.wX(dV), () => {
+         XV === VV && (XV = null, kV.i.wX(dV))
+       }
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L636` → after: `L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L183) · [Before (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L636)

```diff
-   7909: (kk, mk, Gk) => {
+   65276: (VV, GV, FV) => {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L638` → after: `L185-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L185-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L185-L215) · [Before (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L638)

```diff
-       d: () => Mk
+       e: () => lV,
+       h: () => fV
+     });
+     var kV = FV(27),
+       iV = FV(1911);
+     class lV {
+       constructor(VV, GV) {
+         this.sliceEvent = VV, this.slices = GV, this.seq = 0
+       }
+       get(VV) {
+         return this.slices[VV]
+       }
+       set(VV, GV) {
+         this.slices[VV] = GV, kV.i.wX(this.sliceEvent(VV), GV, !0)
+       }
+       entry(VV) {
+ ... (15 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L640` → after: `L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L217) · [Before (L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L640)

```diff
-     var Qk = Gk(1291),
+     var kV = FV(1414),
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L642-L648` → after: `L219-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L219-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L219-L220) · [Before (L642-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L642-L648)

```diff
-       ck = Gk(1807),
-       xk = Gk(1922),
-       Hk = Gk(5240),
-       Jk = Gk(822),
-       dk = Gk(5189),
-       Zk = Gk(6507),
-       jk = Gk(1322);
+       lV = FV(42367),
+       fV = FV(1444);
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L652` → after: `L224-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L224-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L224-L226) · [Before (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L652)

```diff
-         game: mk
+         place: GV,
+         hidden: FV = !1,
+         children: kV
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L654-L673` → after: `L228-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L228-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L228-L238) · [Before (L654-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L654-L673)

```diff
-       const Gk = (0, Jk.is99NightsCrazyGamesBundle)() ? "large" : "small",
-         Qk = (0, dk.c)(mk, Gk),
-         Mk = (0, Hk.e)(Qk),
-         nk = void 0 !== Mk.blurhash;
-       return (0, jk.jsxs)("div", {
-         className: "SchematicImageContainer",
-         children: [Mk.isLoading && !nk && (0, jk.jsx)(xk.b, {
-           loaderType: "Secondary"
-         }), !Mk.failed && (null !== Mk.src || nk) && (0, jk.jsx)("div", {
-           className: hk()("SchematicImage", Zk.f, {
-             SchematicImageFadeIn: Mk.fadeIn && !nk
-           }),
-           style: (0, Zk.d)(Mk),
-           children: (0, jk.jsx)(Zk.b, {
-             image: Mk
-           })
- ... (4 more removed lines; see GitHub link above)
+       return "OverHotbar" !== GV ? (0, fV.jsx)("div", {
+         className: iV()("ClientGameCentreSlot", GV, {
+           Hidden: FV
+         }),
+         children: kV
+       }) : (0, fV.jsx)(lV.f, {
+         children: (0, fV.jsx)("div", {
+           className: "ClientGameOverHotbar",
+           children: (0, fV.jsx)("div", {
+             className: "ClientGameCentreSlot OverHotbar",
+             children: kV
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L675` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L240) · [Before (L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L675)

```diff
-         })]
+         })
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L679` → after: `L244-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L244-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L244-L326) · [Before (L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L679)

```diff
-   8039: (kk, mk, Gk) => {
+   65261: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => fV,
+       i: () => yV
+     });
+     var kV = FV(65264),
+       iV = FV(45286),
+       lV = FV(27);
+     const fV = "clientGame:mapVote";
+     class KV {
+       constructor(VV, GV) {
+         this.wX = VV, this.api = GV, this.view = {
+           hidden: !1,
+           pending: null
+         }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = VV => {
+           this.unsent = !0, this.set({
+ ... (67 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L683-L684` → after: `L330-L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L330-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L330-L331) · [Before (L683-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L683-L684)

```diff
-     var Qk = Gk(68),
-       hk = Gk(1291),
+     var kV = FV(76),
+       iV = FV(1414),
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L686-L695` → after: `L333-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L333-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L333-L363) · [Before (L686-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L686-L695)

```diff
-       xk = Gk(7991),
-       Hk = Gk(1922),
-       Jk = Gk(1424),
-       dk = Gk(6147),
-       Zk = Gk(6296),
-       jk = Gk(1807),
-       Mk = Gk(6154),
-       nk = Gk(8048),
-       ek = Gk(8064),
-       Xk = Gk(1322);
+       fV = FV(65264),
+       KV = FV(42367),
+       yV = FV(1897),
+       IV = FV(39262),
+       dV = FV(2718),
+       XV = FV(2705),
+       MV = FV(7988),
+       LV = FV(1649),
+       jV = FV(4254),
+       RV = FV(2612),
+       eV = FV(7008),
+       gV = FV(5400),
+       YV = FV(1966),
+       wV = FV(1690),
+       oV = FV(1695),
+       OV = FV(21),
+ ... (15 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L698-L704` → after: `L366-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L366-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L366-L388) · [Before (L698-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L698-L704)

```diff
-       let {
-         folderName: mk,
-         onTexturePackUpdated: hk,
-         disabled: Uk = !1,
-         maxFileSizeMb: gk,
-         packOwner: lk
-       } = kk;
+       var GV;
+       let FV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : BV;
+       return null !== (GV = (0, aV.d)(FV, VV)) && void 0 !== GV ? GV : null
+     }
+     var DV = FV(45286),
+       CV = FV(2316),
+       UV = FV(4784);
+     var JV = FV(4260),
+       EV = FV(2645),
+       uV = FV(1795),
+       rV = FV(1628),
+       ZV = FV(4713),
+       WV = FV(1444);
+     const vV = 1e4,
+       SV = 6e4;
+     let PV = null;
+ ... (7 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L707-L742` → after: `L391-L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L391-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L391-L403) · [Before (L707-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L707-L742)

```diff
-       } = (0, Jk.F)(), [qk, Ck] = (0, Qk.useState)(!1), [Rk, Pk] = (0, Qk.useState)(null), [Lk, ik] = (0, Qk.useState)(null), Ik = (0, Qk.useRef)(null);
-       async function Tk(kk) {
-         Ck(!0);
-         try {
-           const mk = await (0, dk.o)(kk);
-           if ("customGame" === lk && (0, Zk.h)(mk)) return void Pk(pk(Zk.b));
-           if (void 0 !== gk) {
-             const kk = JSON.stringify(mk).length / 1048576;
-             if (kk > gk) return void Pk(pk("customTexturePack:packTooBig", {
-               size: kk.toFixed(1),
-               max: gk
-             }))
-           }
-           Pk(null), ik(null), hk(mk), Ik.current = mk,
-             function(kk, mk) {
-               const Qk = kk.modelOverrides;
- ... (20 more removed lines; see GitHub link above)
+       } = (0, AV.D)(), [KV, yV] = (0, kV.useState)(!1), [IV, dV] = (0, kV.useState)(!1), XV = iV && "open" === (null === VV || void 0 === VV ? void 0 : VV[0]) ? VV[1] : null, MV = iV && "pending" === (null === VV || void 0 === VV ? void 0 : VV[0]);
+       (0, kV.useEffect)((() => {
+         if (!iV) return;
+         GV.showAddMap(!0);
+         const VV = setInterval((() => {
+           GV.showAddMap(!0)
+         }), vV);
+         return () => {
+           clearInterval(VV), GV.showAddMap(!1)
+         }
+       }), [iV, GV]), (0, kV.useEffect)((() => {
+         if (!IV) return;
+         const VV = setTimeout((() => {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L747-L757` → after: `L467-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L467-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L467-L468) · [Before (L747-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L747-L757)

```diff
-         getRootProps: vk,
-         getInputProps: Sk,
-         isDragActive: uk,
-         open: Dk
-       } = (0, xk.d)({
-         onDrop: Tk,
-         noClick: !0,
-         noKeyboard: !0,
-         useFsAccessApi: !1,
-         disabled: Uk
-       });
+         t: kV
+       } = (0, AV.D)();
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L759-L772` → after: `L470-L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L470-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L470-L475) · [Before (L759-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L759-L772)

```diff
-         className: "CustomTexturePackContainer",
-         children: [(0, Xk.jsxs)("div", {
-           className: "CustomTextureWarning",
-           children: [pk("settingsMenu:customTextureWarning"), ".", (0, Xk.jsx)("br", {}), pk("settingsMenu:viewDocumentation"), ":", " ", (0, Xk.jsx)("a", {
-             href: "https://github.com/Bloxdy/texturePacks",
-             target: "_blank",
-             rel: "noreferrer",
-             children: "github.com/Bloxdy/texturePacks"
-           })]
-         }), Rk && (0, Xk.jsxs)("div", {
-           className: "CustomTextureError",
-           children: [pk("general:error"), ": ", Rk]
-         }), Lk && (0, Xk.jsx)("div", {
-           className: "CustomTextureError",
+         className: "MapAddConfirmCard",
+         children: [(0, WV.jsx)("img", {
+           alt: "",
+           src: FV
+         }), (0, WV.jsx)("div", {
+           className: "MapAddConfirmName",
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L774-L814` → after: `L477-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L477-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L477-L479) · [Before (L774-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L774-L814)

```diff
-         }), (0, Xk.jsxs)("div", {
-           ...vk({
-             className: ck()("CustomTextureFolderUpload", {
-               ActiveDrag: uk,
-               Disabled: Uk
-             })
-           }),
-           children: [(0, Xk.jsx)("input", {
-             ...Sk({
-               webkitdirectory: "true"
-             })
-           }), qk && (0, Xk.jsx)("div", {
-             className: "CustomTextureFolderUploadLoading",
-             children: (0, Xk.jsx)(Hk.b, {})
-           }), !qk && !uk && mk && (0, Xk.jsxs)(Xk.Fragment, {
-             children: [(0, Xk.jsx)("div", {
- ... (25 more removed lines; see GitHub link above)
+         }), (0, WV.jsx)("div", {
+           className: "MapAddConfirmText",
+           children: kV("mapPick:confirmText")
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L831-L832` → after: `L484-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L484-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L484-L491) · [Before (L831-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L831-L832)

```diff
-     function dk() {
-       return !(0, xk.isMobile)()
+     function sV(VV) {
+       let {
+         price: GV
+       } = VV;
+       return (0, WV.jsxs)("span", {
+         className: "MapAddPrice",
+         children: [(0, WV.jsx)(JV.l, {}), GV]
+       })
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L837-L839` → after: `L496-L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L496-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L496-L498) · [Before (L837-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L837-L839)

```diff
-         disabled: mk,
-         openFolderPicker: Gk,
-         onFiles: xk
+         adding: GV,
+         price: FV,
+         onOpen: kV
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L843-L865` → after: `L502-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L502-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L502-L511) · [Before (L843-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L843-L865)

```diff
-       } = (0, ck.F)(), jk = (0, Qk.useRef)(null);
-       return (0, Jk.jsxs)("div", {
-         className: "PackPickButtons",
-         "data-pad-mouse-only": !0,
-         children: [(0, Jk.jsx)("input", {
-           ref: jk,
-           type: "file",
-           accept: ".zip,application/zip",
-           hidden: !0,
-           onChange: function(kk) {
-             const mk = Array.from(kk.target.files);
-             kk.target.value = "", xk(mk)
-           }
-         }), dk() && (0, Jk.jsx)(hk.d, {
-           disabled: mk,
-           onClick: Gk,
- ... (7 more removed lines; see GitHub link above)
+       } = (0, AV.D)();
+       return (0, WV.jsxs)("button", {
+         type: "button",
+         className: "MapAddHeaderButton",
+         disabled: GV,
+         ...(0, TV.i)(kV, "pointerup"),
+         children: [(0, WV.jsx)(yV.e, {
+           name: "plus"
+         }), iV(GV ? "mapPick:adding" : "mapPick:addMapShort"), !GV && (0, WV.jsx)(sV, {
+           price: FV
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L888-L934` → after: `L516-L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L516-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L516-L539) · [Before (L888-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L888-L934)

```diff
-     function Xk() {
-       var kk;
-       const [, mk] = (0, ck.useReducer)((kk => kk + 1), 0);
- 
-       function Gk(kk) {
-         Zk.b.setFromJson(kk, "player");
-         const Gk = Zk.b.saveTexturePack(),
-           Qk = Zk.b.toJson();
-         Gk.then((kk => {
-           kk && (0, nk.d)(Qk)
-         })), mk()
-       }
-       async function xk(kk) {
-         if (Zk.b.getId() !== kk.metaData.id) {
-           if (Zk.b.getId() === hk.o.CUSTOM && Zk.b.getFromFolderName()) {
-             const kk = jk.NotificationProvider.showPromptPopup({
- ... (31 more removed lines; see GitHub link above)
+     function zV(VV) {
+       let {
+         maps: GV,
+         imageDir: FV,
+         onPick: kV,
+         onBack: iV
+       } = VV;
+       const {
+         t: lV
+       } = (0, AV.D)();
+       return (0, WV.jsxs)("div", {
+         className: "MapAddPicker",
+         children: [(0, WV.jsxs)("div", {
+           className: "MapVoteHeader MapAddPickerHeader",
+           children: [(0, WV.jsx)("span", {
+             className: "MapVoteTitle",
+ ... (8 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L936` → after: `L541-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L541-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L541-L553) · [Before (L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L936)

```diff
-         })
+         }), (0, WV.jsx)("div", {
+           className: "MapAddPickerMaps",
+           children: GV.map((VV => {
+             const [GV, iV, lV] = VV;
+             return (0, WV.jsx)(bV, {
+               name: iV,
+               src: `/textures/games/${FV}/${lV}`,
+               onPick: () => {
+                 kV(VV)
+               }
+             }, GV)
+           }))
+         })]
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L942-L945` → after: `L559-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L559-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L559-L561) · [Before (L942-L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L942-L945)

```diff
-         id: mk,
-         isSelected: Gk,
-         setSelected: xk,
-         disabled: Zk = !1
+         name: GV,
+         src: FV,
+         onPick: iV
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L947-L979` → after: `L563-L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L563-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L563-L581) · [Before (L947-L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L947-L979)

```diff
-       const [jk, Mk] = (0, ck.useState)(!0), [nk, Xk] = (0, ck.useState)(""), [Uk, gk] = (0, ck.useState)(""), [lk, pk] = (0, ck.useState)(""), qk = (0, ck.useRef)({});
-       return (0, ck.useEffect)((() => {
-         (0, Qk.l)(mk).then((kk => {
-           var mk;
-           kk && (qk.current = kk, Mk(!1), Xk(qk.current.metaData.name), gk(qk.current.metaData.author), pk(null !== (mk = qk.current.metaData.previewImage) && void 0 !== mk ? mk : ""))
-         })).catch((kk => {
-           console.warn(`Failed to fetch texture pack ${mk}`, kk)
-         }))
-       }), [mk]), (0, ek.jsxs)(Jk.c, {
-         level: 3,
-         "data-pad-focusable": !0,
-         "aria-disabled": Zk || void 0,
-         className: Hk()("TexturePack", {
-           Selected: Gk,
-           Custom: mk === hk.o.CUSTOM,
-           Disabled: Zk
- ... (17 more removed lines; see GitHub link above)
+       const [lV, fV] = (0, kV.useState)(!1);
+       return (0, WV.jsxs)(LV.e, {
+         as: "button",
+         level: 2,
+         surface: "tint",
+         type: "button",
+         className: "MapAddPickerMap",
+         ...(0, TV.i)(iV, "pointerup"),
+         children: [(0, WV.jsx)("span", {
+           className: "MapAddPickerMapImage",
+           children: !lV && (0, WV.jsx)("img", {
+             alt: "",
+             src: FV,
+             onError: () => {
+               fV(!0)
+             }
+ ... (3 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1018-L1028` → after: `L588-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L588-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L588-L605) · [Before (L1018-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L1018-L1028)

```diff
-       const mk = hk.map((mk => new Set(kk.map(mk)))),
-         Gk = mk.reduce(((kk, mk) => kk * mk.size), 1),
-         Qk = mk.every(((kk, mk) => 1 === kk.size || kk.size === dk[mk]));
-       if (Gk === kk.length && Qk) return [hk.filter(((kk, Gk) => 1 === mk[Gk].size)).map((mk => mk(kk[0])))];
-       let ck = null;
-       for (let xk = 0; xk < hk.length; xk++) {
-         if (1 === mk[xk].size) continue;
-         const Gk = jk(kk, hk[xk]).flatMap(Zk);
-         (null === ck || Gk.length < ck.length) && (ck = Gk)
-       }
-       return ck
+       var GV;
+       let {
+         addedBy: FV
+       } = VV;
+       const {
+         t: kV
+       } = (0, AV.D)(), iV = null === (GV = (0, qV.i)("players").byId[FV]) || void 0 === GV ? void 0 : GV.name, lV = iV ? kV("mapPick:addedBy", {
+         player: (0, rV.g)(iV, EV.gameBridge.latest("hiddenPlayerNames"))
+       }) : kV("mapPick:addedTag");
+       return (0, WV.jsxs)("span", {
+         className: "MapVoteCardAdded",
+         children: [(0, WV.jsx)(yV.e, {
+           name: "plus"
+         }), (0, WV.jsx)("span", {
+           className: "MapVoteCardAddedText",
+           children: lV
+ ... (2 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1031-L1038` → after: `L611-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L611-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L611-L613) · [Before (L1031-L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L1031-L1038)

```diff
-     function jk(kk, mk) {
-       const Gk = new Map;
-       for (const hk of kk) {
-         var Qk;
-         const kk = mk(hk);
-         Gk.set(kk, [...null !== (Qk = Gk.get(kk)) && void 0 !== Qk ? Qk : [], hk])
-       }
-       return [...Gk.values()]
+     function FG() {
+       const VV = (0, wV.q)();
+       return 1 === VV.length && VV[0] === VG && ((0, wV.u)(VG), !0)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1056-L1059` → after: `L619-L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L619-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L619-L625) · [Before (L1056-L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L1056-L1059)

```diff
-         value: mk,
-         onChange: Gk,
-         showAll: hk,
-         disabled: Zk = !1
+         maps: wV,
+         myVoteWeight: qV,
+         votes: aV,
+         imageDir: BV,
+         mutationLabel: mV,
+         className: DV,
+         mapAdd: UV
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1063-L1066` → after: `L629-L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L629-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L629-L707) · [Before (L1063-L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L1063-L1066)

```diff
-       } = (0, Jk.F)();
-       return (0, dk.jsxs)("div", {
-         className: ck()("BloxdForm GamemodeForm", {
-           BasicOptions: !hk
+       } = (0, AV.D)(), EV = qV > 1, rV = (0, dV.f)(), ZV = !EV && rV, [vV, xV] = (0, kV.useState)(null), sV = (0, YV.f)(cV.e, aV.getView()), {
+         isTouchScreen: bV,
+         loadingOverlayVisible: hV
+       } = (0, OV.l)(["isTouchScreen", "loadingOverlayVisible"]), GG = (0, tV.k)().length > 0, kG = (0, QV.e)(vV, bV), lG = function() {
+         const VV = !1,
+           [GV, FV] = (0, kV.useState)(!0 === PV);
+         return (0, kV.useEffect)((() => {
+           let VV = !0;
+           return (0, uV.o)(pV.O, {
+             maxAgeMs: SV
+           }).catch((() => null)).then((GV => {
+             PV = null !== GV && void 0 !== GV ? GV : PV, VV && FV(!0 === PV)
+           })), () => {
+             VV = !1
+           }
+         }), [VV]), GV
+ ... (63 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1068-L1082` → after: `L709-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L709-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L709-L765) · [Before (L1068-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L1068-L1082)

```diff
-         children: [(0, dk.jsx)("div", {
-           className: "SectionTitle",
-           children: jk("classic:defaultGamemode")
-         }), (0, dk.jsx)(Qk.c, {
-           level: 2,
-           className: "SectionBody",
-           children: xk.y.map((kk => hk || (0, xk.o)(kk) ? (0, dk.jsx)("button", {
-             type: "button",
-             className: ck()("WorldGamemode", {
-               Selected: mk === kk
-             }),
-             disabled: Zk,
-             onClick: () => {
-               Gk(kk)
-             },
+         style: null === kG ? void 0 : {
+           top: kG.top,
+           height: kG.bottom - kG.top
+         },
+         children: (0, WV.jsxs)(LV.e, {
+           level: 3,
+           surface: "hud",
+           ref: xV,
+           className: lV()("MapVoteStrip", DV, {
+             Touch: bV
+           }),
+           children: [(0, WV.jsxs)("div", {
+             className: "MapVoteHeader",
+             children: [(0, WV.jsx)("span", {
+               className: "MapVoteTitle",
+               children: JV("clientGameLobby:voteTitle")
+ ... (41 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1084` → after: `L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L767) · [Before (L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L1084)

```diff
-               "--background-image": `url(${Hk.z[kk]})`
+               "--map-cards": wV.length
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1086-L1088` → after: `L769-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L769-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L769-L782) · [Before (L1086-L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L1086-L1088)

```diff
-             children: Hk.y[kk]
-           }, kk) : null))
-         })]
+             children: wV.map(((VV, GV) => (0, WV.jsx)(iG, {
+               map: VV,
+               chance: (0, fV.k)(wV, GV),
+               mine: LG === VV[0],
+               onVote: VV => {
+                 aV.vote(VV), FG()
+               },
+               showHeads: !bV,
+               imageDir: BV,
+               mutationLabel: mV(VV[3]),
+               addShown: lG
+             }, VV[0])))
+           })]
+         })
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1094-L1099` → after: `L788-L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L788-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L788-L795) · [Before (L1094-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L1094-L1099)

```diff
-         mapTypes: mk,
-         value: Gk,
-         onChange: hk,
-         showAll: Zk,
-         disabled: jk = !1,
-         children: Mk
+         map: GV,
+         chance: FV,
+         mine: iV,
+         onVote: fV,
+         showHeads: KV,
+         imageDir: IV,
+         mutationLabel: dV,
+         addShown: XV
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1103-L1106` → after: `L799-L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L799-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L799-L806) · [Before (L1103-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L1103-L1106)

```diff
-       } = (0, Jk.F)();
-       return (0, dk.jsxs)("div", {
-         className: ck()("BloxdForm MapTypeForm", {
-           BasicOptions: !Zk
+       } = (0, AV.D)(), [RV, eV, gV, , YV, , , wV, oV, OV] = GV, [tV, qV] = (0, kV.useState)(!1);
+       return (0, WV.jsxs)(LV.e, {
+         as: "button",
+         level: 2,
+         surface: "tint",
+         type: "button",
+         className: lV()("MapVoteCard", {
+           Mine: iV
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1108-L1122` → after: `L808-L854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L808-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L808-L854) · [Before (L1108-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L1108-L1122)

```diff
-         children: [(0, dk.jsx)("div", {
-           className: "SectionTitle",
-           children: nk("customLobby:mapType")
-         }), (0, dk.jsx)(Qk.c, {
-           level: 2,
-           className: "SectionBody",
-           children: mk.map((kk => Zk || (0, xk.q)(kk) ? (0, dk.jsx)("button", {
-             type: "button",
-             className: ck()("MapType", {
-               Selected: Gk === kk
-             }),
-             disabled: jk,
-             onClick: () => {
-               hk(kk)
-             },
+         "aria-pressed": iV,
+         ...(0, TV.i)((() => {
+           iV || fV(RV)
+         }), "pointerup"),
+         children: [(0, WV.jsxs)("div", {
+           className: "MapVoteCardImage",
+           children: [null !== oV && (0, WV.jsx)(MV.d, {
+             game: {
+               schematicId: oV
+             }
+           }), null === oV && !tV && (0, WV.jsx)("img", {
+             alt: "",
+             src: `/textures/games/${IV}/${gV}`,
+             onError: () => {
+               qV(!0)
+             }
+ ... (31 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1124-L1128` → after: `L856-L886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L856-L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L856-L886) · [Before (L1124-L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L1124-L1128)

```diff
-               "--background-image": `url(${Hk.o[kk]})`
-             },
-             children: Hk.k[kk]
-           }, kk) : null))
-         }), Mk]
+               width: `${FV}%`
+             }
+           })
+         }), (0, WV.jsxs)("div", {
+           className: "MapVoteCardFooter",
+           children: [KV && (0, WV.jsx)(lG, {
+             voters: wV
+           }), (0, WV.jsx)("span", {
+             className: "MapVoteCardChance",
+             children: jV("clientGameLobby:chance", {
+               percent: FV
+             })
+           })]
+         })]
+       })
+     }
+ ... (15 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1132` → after: `L890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L890) · [Before (L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L1132)

```diff
-   8050: (kk, mk, Gk) => {
+   65269: (VV, GV, FV) => {
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1134-L1136` → after: `L892-L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L892-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L892-L894) · [Before (L1134-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L1134-L1136)

```diff
-       c: () => Qk.h,
-       f: () => hk,
-       i: () => Qk.o
+       i: () => LV,
+       b: () => RV,
+       e: () => jV
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1138-L1147` → after: `L896-L905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L896-L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L896-L905) · [Before (L1138-L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L1138-L1147)

```diff
-     var Qk = Gk(8058);
-     const hk = [!1, !0].flatMap((kk => ["terrain", "liquid", "model", "sky"].map((mk => ({
-       strict: kk,
-       program: mk
-     })))))
-   },
-   8079: (kk, mk, Gk) => {
-     function Qk(kk, mk) {
-       return xk(kk, mk)
-     }
+     var kV = FV(1414),
+       iV = FV.n(kV),
+       lV = FV(1897),
+       fV = FV(1649),
+       KV = FV(1979),
+       yV = FV(7017),
+       IV = FV(7990),
+       dV = FV(4327),
+       XV = FV(65271),
+       MV = FV(1444);
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1149-L1150` → after: `L907-L952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L907-L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L907-L952) · [Before (L1149-L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L1149-L1150)

```diff
-     function hk(kk, mk) {
-       return xk(ck(kk), ck(mk))
+     function LV(VV) {
+       let {
+         titleId: GV,
+         title: FV,
+         meta: kV,
+         leading: IV,
+         className: XV,
+         children: LV,
+         footer: jV
+       } = VV;
+       return (0, MV.jsx)(yV.d, {
+         close: dV.o,
+         togglePointerLock: !1,
+         className: "MatchBoardOverlay",
+         children: (0, MV.jsxs)(fV.e, {
+           as: "section",
+ ... (30 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1154-L1164` → after: `L956-L984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L956-L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L956-L984) · [Before (L1154-L1164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L1154-L1164)

```diff
-       var mk, Gk, Qk, hk, ck;
-       return {
-         textureOverrides: null !== (mk = kk.textureOverrides) && void 0 !== mk ? mk : {},
-         modelOverrides: null !== (Gk = kk.modelOverrides) && void 0 !== Gk ? Gk : {},
-         skyBoxes: null !== (Qk = kk.skyBoxes) && void 0 !== Qk ? Qk : {},
-         customCss: null !== (hk = kk.customCss) && void 0 !== hk ? hk : {
-           fontFaces: [],
-           classStyles: {}
-         },
-         animations: null !== (ck = kk.animations) && void 0 !== ck ? ck : {}
-       }
+       let {
+         columns: GV,
+         teamStyle: FV,
+         rows: kV,
+         getRowKey: lV,
+         renderRow: KV,
+         className: yV,
+         card: dV = !1
+       } = VV;
+       const XV = (0, MV.jsx)(IV.b, {
+         className: iV()("MatchBoardTable", {
+           Team: void 0 !== FV
+         }),
+         columns: GV,
+         rows: kV,
+         getRowKey: lV,
+ ... (13 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1167-L1173` → after: `L987-L1020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L987-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L987-L1020) · [Before (L1167-L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L1167-L1173)

```diff
-     function xk(kk, mk) {
-       if (kk === mk) return !0;
-       if ("object" !== typeof kk || "object" !== typeof mk || null === kk || null === mk || Array.isArray(kk) !== Array.isArray(mk)) return !1;
-       const Gk = kk,
-         Qk = mk,
-         hk = Object.keys(Gk);
-       return hk.length === Object.keys(Qk).length && hk.every((kk => Object.prototype.hasOwnProperty.call(Qk, kk) && xk(Gk[kk], Qk[kk])))
+     function RV(VV) {
+       let {
+         playerId: GV,
+         name: FV,
+         mine: kV,
+         dead: lV,
+         values: fV,
+         lead: KV,
+         note: yV,
+         style: IV
+       } = VV;
+       return (0, MV.jsxs)("tr", {
+         className: iV()({
+           Mine: kV,
+           Dead: lV
+         }),
+ ... (18 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1180` → after: `L1023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR1023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L1023) · [Before (L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L1180)

```diff
-   8072: (kk, mk, Gk) => {
+   65348: (VV, GV, FV) => {
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1182-L1183` → after: `L1025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR1025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L1025) · [Before (L1182-L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L1182-L1183)

```diff
-       d: () => xk,
-       h: () => Hk
+       d: () => IV
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1185-L1187` → after: `L1027-L1032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR1027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L1027-L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L1027-L1032) · [Before (L1185-L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L1185-L1187)

```diff
-     var Qk = Gk(3021),
-       hk = Gk(8079);
-     let ck = null;
+     var kV = FV(1414),
+       iV = FV.n(kV),
+       lV = FV(1897),
+       fV = FV(1444);
+     const KV = 19,
+       yV = 2 * Math.PI * KV;
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1190-L1192` → after: `L1035-L1065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR1035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L1035-L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L1035-L1065) · [Before (L1190-L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L1190-L1192)

```diff
-       ck = {
-         pack: kk.metaData.id === Qk.c ? null : kk
-       }
+       let {
+         secondsLeft: GV,
+         totalSeconds: FV,
+         done: kV,
+         className: IV
+       } = VV;
+       const dV = FV > 0 ? Math.min(1, GV / FV) : 0;
+       return (0, fV.jsxs)("div", {
+         className: iV()("MatchCountdownRing", IV),
+         children: [(0, fV.jsxs)("svg", {
+           viewBox: "0 0 44 44",
+           children: [(0, fV.jsx)("circle", {
+             className: "MatchCountdownRingTrack",
+             cx: "22",
+             cy: "22",
+             r: KV
+ ... (15 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1196` → after: `L1079-L1117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR1079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L1079-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L1079-L1117) · [Before (L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L1196)

```diff
-       return !(null === ck || !(0, hk.f)(ck.pack, kk)) && (ck = null, !0)
+       let {
+         killerId: GV,
+         eyebrow: FV,
+         title: yV,
+         detail: IV,
+         state: dV
+       } = VV;
+       return (0, KV.jsxs)(iV.e, {
+         level: 3,
+         surface: "panel",
+         className: "MatchDeathKiller",
+         children: [null !== GV && (0, KV.jsx)("div", {
+           className: "MatchDeathHead",
+           children: (0, KV.jsx)(fV.b, {
+             playerId: GV
+           })
+ ... (23 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1199-L1202` → after: `L1120-L1125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR1120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L1120-L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L1120-L1125) · [Before (L1199-L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L1199-L1202)

```diff
-   8002: (kk, mk, Gk) => {
-     var Qk = Gk(8008);
- 
-     function hk() {}
+   65331: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => lV
+     });
+     var kV = FV(76),
+       iV = FV(4327);
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1204-L1209` → after: `L1127-L1132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR1127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L1127-L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L1127-L1132) · [Before (L1204-L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L1204-L1209)

```diff
-     function ck() {}
-     ck.resetWarningCache = hk, kk.exports = function() {
-       function kk(kk, mk, Gk, hk, ck, xk) {
-         if (xk !== Qk) {
-           var Hk = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
-           throw Hk.name = "Invariant Violation", Hk
+     function lV(VV) {
+       (0, kV.useEffect)((() => {
+         if (!VV) return;
+         const GV = (0, iV.I)(iV.C);
+         return () => {
+           GV(), (0, iV.m)()
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1211-L1240` → after: `L1134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR1134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L1134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L1134) · [Before (L1211-L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L1211-L1240)

```diff
-       }
- 
-       function mk() {
-         return kk
-       }
-       kk.isRequired = kk;
-       var Gk = {
-         array: kk,
-         bigint: kk,
-         bool: kk,
-         func: kk,
-         number: kk,
-         object: kk,
-         string: kk,
-         symbol: kk,
-         any: kk,
- ... (14 more removed lines; see GitHub link above)
+       }), [VV])
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1243-L1250` → after: `L1137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR1137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L1137) · [Before (L1243-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L1243-L1250)

```diff
-   7997: (kk, mk, Gk) => {
-     kk.exports = Gk(8002)()
-   },
-   8008: kk => {
-     kk.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
-   },
-   38751: () => {},
-   8058: (kk, mk, Gk) => {
+   65323: (VV, GV, FV) => {
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1252-L1261` → after: `L1139-L1140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR1139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L1139-L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L1139-L1140) · [Before (L1252-L1261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L1252-L1261)

```diff
-       b: () => Hk,
-       f: () => xk,
-       h: () => Qk,
-       i: () => Xk,
-       m: () => jk,
-       o: () => hk,
-       s: () => ck,
-       v: () => dk,
-       x: () => Zk,
-       z: () => Mk
+       e: () => lV,
+       i: () => fV
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1263` → after: `L1142-L1143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR1142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L1142-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L1142-L1143) · [Before (L1263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L1263)

```diff
-     const Qk = 5;
+     var kV = FV(76);
+     const iV = 3e3;
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1265-L1301` → after: `L1145-L1146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR1145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L1145-L1146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L1145-L1146) · [Before (L1265-L1301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L1265-L1301)

```diff
-     function hk(kk) {
-       return kk === Qk
-     }
- 
-     function ck(kk) {
-       return [...kk.features]
-     }
-     const xk = 262144,
-       Hk = 256,
-       Jk = 256;
- 
-     function dk(kk) {
-       if ("object" !== typeof kk || null === kk || Array.isArray(kk)) return "The pack has no files.";
-       const mk = [];
-       for (const [Gk, Qk] of Object.entries(kk)) {
-         if ("string" !== typeof Qk) return `${Gk} isn't text.`;
- ... (21 more removed lines; see GitHub link above)
+     function lV(VV, GV) {
+       return VV >= GV - iV
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1304-L1307` → after: `L1149-L1158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR1149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L1149-L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L1149-L1158) · [Before (L1304-L1307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L1304-L1307)

```diff
-     function Zk(kk) {
-       const mk = {};
-       for (const Gk of kk) mk[Gk.path] = Gk.source;
-       return mk
+     function fV(VV, GV) {
+       var FV;
+       const iV = (0, kV.useRef)(performance.now()),
+         fV = (0, kV.useRef)(GV);
+       !GV && fV.current && (iV.current = performance.now()), fV.current = GV;
+       const KV = (0, kV.useRef)(null);
+       return VV && lV(VV.at, iV.current) && (KV.current = {
+         diedAt: iV.current,
+         wire: VV.wire
+       }), (null === (FV = KV.current) || void 0 === FV ? void 0 : FV.diedAt) === iV.current ? KV.current.wire : null
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1311` → after: `L1173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR1173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L1173) · [Before (L1311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L1311)

```diff
-       return kk < mk ? -1 : kk > mk ? 1 : 0
+       (0, kV.d)(null === GV ? null : VV, GV, iV)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1315-L1318` → after: `L1183-L1189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR1183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L1183-L1189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L1183-L1189) · [Before (L1315-L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L1315-L1318)

```diff
-       const mk = new TextEncoder;
-       let Gk = 0;
-       for (const {
-           source: Qk
+       const [GV, FV] = (0, kV.useReducer)((VV => VV + 1), 0);
+       (0, kV.useEffect)((() => {
+         const GV = VV - performance.now();
+         if (0 === VV || GV <= 0) return;
+         const kV = window.setTimeout(FV, Math.ceil(GV));
+         return () => {
+           window.clearTimeout(kV)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1320-L1328` → after: `L1191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR1191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L1191) · [Before (L1320-L1328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L1320-L1328)

```diff
-         of kk) Gk += mk.encode(Qk).byteLength;
-       return Gk
-     }
- 
-     function nk(kk) {
-       if (!kk.toLowerCase().endsWith(".wgsl")) return `${kk} isn't a .wgsl file.`;
-       if (kk.length > Jk) return `A file path is over ${Jk} characters.`;
-       if (kk.includes("\\") || /[\u0000-\u001f]/.test(kk)) return `${kk} isn't a valid file path.`;
-       return kk.split("/").some((kk => "" === kk || "." === kk || ".." === kk)) ? `${kk} isn't a valid file path.` : null
+       }), [VV, GV])
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1330` → after: `L1193-L1202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR1193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L1193-L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L1193-L1202) · [Before (L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L1330)

```diff
-     const ek = /^(.*)\[rot\[([1-4])$/;
+   },
+   65264: (VV, GV, FV) => {
+     FV.d(GV, {
+       b: () => KV,
+       e: () => lV,
+       i: () => fV,
+       j: () => kV,
+       k: () => iV
+     });
+     const kV = "lobbyMapVote";
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1333-L1429` → after: `L1205-L1206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR1205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L1205-L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L1205-L1206) · [Before (L1333-L1429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/144.js#L1333-L1429)

```diff
-       let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
-       const Qk = new Map;
-       mk.forEach(((kk, mk) => {
-         let {
-           numAnimStates: Gk,
-           animStartIdx: hk
-         } = kk;
-         for (let ck = 1; ck < Gk; ck++) Qk.set(hk + ck - 1, mk)
-       }));
-       const hk = Object.entries(kk),
-         ck = new Map;
-       for (const [Xk, Uk] of hk) {
-         const kk = ek.exec(Xk);
-         "1" === kk?.[2] && ck.set(kk[1], Uk + 1)
-       }
-       const xk = kk => {
- ... (81 more removed lines; see GitHub link above)
+       const FV = VV.reduce(((VV, GV) => VV + GV[5]), 0);
+       return 0 === FV ? 0 === VV.length ? 0 : Math.round(100 / VV.length) : Math.round(VV[GV][5] / FV * 100)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/145.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/145.js` (87 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31)

#### 1. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L4` → after: `L4-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L4-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L4-L491) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L4)

```diff
-   38753: (kk, mk, Gk) => {
+   38862: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       CreateCustomLobby: () => DV
+     });
+     var kV = FV(1649),
+       iV = (FV(38864), FV(7126)),
+       lV = FV(76),
+       fV = FV(2351),
+       KV = FV(1414),
+       yV = FV.n(KV),
+       IV = FV(5288),
+       dV = FV(1475),
+       XV = FV(1572),
+       MV = FV(3108),
+       LV = FV(1979),
+       jV = FV(38867),
+ ... (472 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L9-L17` → after: `L495-L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L495-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L495-L532) · [Before (L9-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L9-L17)

```diff
-     var Qk = Gk(68),
-       hk = Gk(1757),
-       ck = Gk(1424),
-       xk = Gk(1922),
-       Hk = Gk(6471),
-       Jk = Gk(7932),
-       dk = Gk(1500),
-       Zk = Gk(1533),
-       jk = Gk(1322);
+     var kV = FV(1414),
+       iV = FV.n(kV),
+       lV = FV(76),
+       fV = FV(7080),
+       KV = FV(1444);
+ 
+     function yV(VV) {
+       let {
+         locked: GV,
+         children: FV
+       } = VV;
+       const kV = (0, lV.useRef)(null),
+         yV = (0, fV.g)(kV, "y");
+       return (0, KV.jsx)("div", {
+         ref: kV,
+         className: iV()("CreateCustomLobbyBody", {
+ ... (22 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L29` → after: `L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L544) · [Before (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L29)

```diff
-       } = (0, ck.F)();
+       } = (0, lV.D)();
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L32` → after: `L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L547) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L32)

```diff
-         children: [mk && (0, jk.jsx)(xk.b, {}), !mk && 0 === Gk.length && (0, jk.jsx)("div", {
+         children: [GV && (0, XV.jsx)(fV.c, {}), !GV && 0 === FV.length && (0, XV.jsx)("div", {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L35` → after: `L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L550) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L35)

```diff
-         }), !mk && Gk.map((kk => (0, jk.jsx)(Hk.c, {
+         }), !GV && FV.map((VV => (0, XV.jsx)(KV.f, {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L64` → after: `L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L579) · [Before (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L64)

```diff
-       } = (0, ck.F)(), [Hk, nk] = (0, Qk.useState)(null);
+       } = (0, lV.D)(), [KV, LV] = (0, kV.useState)(null);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L77` → after: `L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L592) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L77)

```diff
-             }), (0, jk.jsx)(dk.c, {
+             }), (0, XV.jsx)(IV.e, {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L90` → after: `L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L605) · [Before (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L90)

```diff
-         }), null !== Hk && (0, jk.jsx)(Jk.j, {
+         }), null !== KV && (0, XV.jsx)(yV.h, {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L121` → after: `L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L636) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L121)

```diff
-   7909: (kk, mk, Gk) => {
+   7988: (VV, GV, FV) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L125` → after: `L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L640) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L125)

```diff
-     var Qk = Gk(1291),
+     var kV = FV(1414),
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L127-L133` → after: `L642-L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L642-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L642-L648) · [Before (L127-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L127-L133)

```diff
-       ck = Gk(1807),
-       xk = Gk(1922),
-       Hk = Gk(5240),
-       Jk = Gk(822),
-       dk = Gk(5189),
-       Zk = Gk(6507),
-       jk = Gk(1322);
+       lV = FV(1897),
+       fV = FV(1988),
+       KV = FV(5241),
+       yV = FV(862),
+       IV = FV(5179),
+       dV = FV(6555),
+       XV = FV(1444);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L140-L141` → after: `L655-L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L655-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L655-L656) · [Before (L140-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L140-L141)

```diff
-         Qk = (0, dk.c)(mk, Gk),
-         Mk = (0, Hk.e)(Qk),
+         kV = (0, IV.h)(GV, FV),
+         MV = (0, KV.g)(kV),
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L145` → after: `L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L660) · [Before (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L145)

```diff
-         children: [Mk.isLoading && !nk && (0, jk.jsx)(xk.b, {
+         children: [MV.isLoading && !LV && (0, XV.jsx)(fV.c, {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L148` → after: `L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L663) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L148)

```diff
-           className: hk()("SchematicImage", Zk.f, {
+           className: iV()("SchematicImage", dV.h, {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L151-L152` → after: `L666-L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L666-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L666-L667) · [Before (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L151-L152)

```diff
-           style: (0, Zk.d)(Mk),
-           children: (0, jk.jsx)(Zk.b, {
+           style: (0, dV.g)(MV),
+           children: (0, XV.jsx)(dV.d, {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L157` → after: `L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L672) · [Before (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L157)

```diff
-           children: (0, jk.jsx)(ck.c, {
+           children: (0, XV.jsx)(lV.e, {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L164` → after: `L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L679) · [Before (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L164)

```diff
-   8039: (kk, mk, Gk) => {
+   8111: (VV, GV, FV) => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L166` → after: `L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L681) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L166)

```diff
-       d: () => Uk
+       c: () => eV
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L168-L169` → after: `L683-L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L683-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L683-L684) · [Before (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L168-L169)

```diff
-     var Qk = Gk(68),
-       hk = Gk(1291),
+     var kV = FV(76),
+       iV = FV(1414),
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L171-L180` → after: `L686-L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L686-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L686-L695) · [Before (L171-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L171-L180)

```diff
-       xk = Gk(7991),
-       Hk = Gk(1922),
-       Jk = Gk(1424),
-       dk = Gk(6147),
-       Zk = Gk(6296),
-       jk = Gk(1807),
-       Mk = Gk(6154),
-       nk = Gk(8048),
-       ek = Gk(8064),
-       Xk = Gk(1322);
+       fV = FV(8070),
+       KV = FV(1988),
+       yV = FV(1565),
+       IV = FV(6152),
+       dV = FV(6328),
+       XV = FV(1897),
+       MV = FV(6159),
+       LV = FV(8115),
+       jV = FV(8133),
+       RV = FV(1444);
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L192` → after: `L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L707) · [Before (L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L192)

```diff
-       } = (0, Jk.F)(), [qk, Ck] = (0, Qk.useState)(!1), [Rk, Pk] = (0, Qk.useState)(null), [Lk, ik] = (0, Qk.useState)(null), Ik = (0, Qk.useRef)(null);
+       } = (0, yV.D)(), [oV, OV] = (0, kV.useState)(!1), [tV, qV] = (0, kV.useState)(null), [AV, TV] = (0, kV.useState)([]), cV = (0, kV.useRef)(null);
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L194` → after: `L709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L709) · [Before (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L194)

```diff
-         Ck(!0);
+         OV(!0), TV([]), cV.current = null;
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L196-L197` → after: `L711-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L711-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L711-L715) · [Before (L196-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L196-L197)

```diff
-           const mk = await (0, dk.o)(kk);
-           if ("customGame" === lk && (0, Zk.h)(mk)) return void Pk(pk(Zk.b));
+           const {
+             texturePackJson: GV,
+             warnings: kV
+           } = await (0, IV.l)(VV);
+           if ("customGame" === YV && (0, dV.l)(GV)) return void qV(wV(dV.c));
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L205` → after: `L723-L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L723-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L723-L731) · [Before (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L205)

```diff
-           Pk(null), ik(null), hk(mk), Ik.current = mk,
+           qV(null);
+           const lV = kV.map((VV => {
+             let {
+               translationKey: GV,
+               params: FV
+             } = VV;
+             return (0, LV.f)(wV, GV, FV)
+           }));
+           TV(lV), iV(GV), cV.current = GV,
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L208` → after: `L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L734) · [Before (L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L208)

```diff
-               Qk && Gk.e(298).then((() => Gk(39384))).then((Gk => {
+               kV && FV.e(297).then((() => FV(39537))).then((FV => {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L214-L215` → after: `L740-L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L740-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L740-L742) · [Before (L214-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L214-L215)

```diff
-                 const Hk = hk(kk.metaData);
-                 mk(xk(Hk, ck(Hk, Qk, !1)))
+                 const KV = iV(VV.metaData),
+                   yV = fV(KV, lV(KV, kV, !1));
+                 yV && GV(yV)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L220` → after: `L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L747) · [Before (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L220)

```diff
-               Ik.current === mk && ik(kk)
+               cV.current === GV && TV([...lV, VV])
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L223-L225` → after: `L750-L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L750-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L750-L752) · [Before (L223-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L223-L225)

```diff
-           if (mk instanceof Mk.d) {
-             const kk = "customTexturePack:invalidPack" !== mk.translationKey || (0, ek.d)() ? mk.translationKey : "customTexturePack:invalidPackZip";
-             Pk((0, nk.i)(pk, kk, mk.params))
+           if (GV instanceof MV.b) {
+             const VV = "customTexturePack:invalidPack" !== GV.translationKey || (0, jV.c)() ? GV.translationKey : "customTexturePack:invalidPackZip";
+             qV((0, LV.f)(wV, VV, GV.params))
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L236` → after: `L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L763) · [Before (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L236)

```diff
-       } = (0, xk.d)({
+       } = (0, fV.c)({
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L256-L258` → after: `L783-L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L783-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L783-L789) · [Before (L256-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L256-L258)

```diff
-         }), Lk && (0, Xk.jsx)("div", {
-           className: "CustomTextureError",
-           children: Lk
+         }), AV.length > 0 && (0, RV.jsxs)("div", {
+           className: "CustomTexturePackWarnings",
+           children: [(0, RV.jsx)("div", {
+             children: wV("customTexturePack:loadedWithSkips")
+           }), AV.map((VV => (0, RV.jsx)("div", {
+             children: VV
+           }, VV)))]
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L272` → after: `L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L803) · [Before (L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L272)

```diff
-             children: (0, Xk.jsx)(Hk.b, {})
+             children: (0, RV.jsx)(KV.c, {})
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L276` → after: `L807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L807) · [Before (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L276)

```diff
-               children: (0, Xk.jsx)(jk.c, {
+               children: (0, RV.jsx)(XV.e, {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L286` → after: `L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L817) · [Before (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L286)

```diff
-               children: (0, Xk.jsx)(jk.c, {
+               children: (0, RV.jsx)(XV.e, {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L291` → after: `L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L822) · [Before (L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L291)

```diff
-               children: pk((0, ek.d)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
+               children: wV((0, jV.c)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L304` → after: `L835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L835) · [Before (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L304)

```diff
-   8064: (kk, mk, Gk) => {
+   8133: (VV, GV, FV) => {
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L307` → after: `L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L838) · [Before (L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L307)

```diff
-       d: () => dk
+       c: () => IV
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L309-L314` → after: `L840-L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L840-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L840-L845) · [Before (L309-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L309-L314)

```diff
-     var Qk = Gk(68),
-       hk = Gk(1913),
-       ck = Gk(1424),
-       xk = Gk(110),
-       Hk = Gk(6081),
-       Jk = Gk(1322);
+     var kV = FV(76),
+       iV = FV(1979),
+       lV = FV(1565),
+       fV = FV(116),
+       KV = FV(6088),
+       yV = FV(1444);
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L328` → after: `L859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L859) · [Before (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L328)

```diff
-       } = (0, ck.F)(), jk = (0, Qk.useRef)(null);
+       } = (0, lV.D)(), XV = (0, kV.useRef)(null);
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L348` → after: `L879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L879) · [Before (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L348)

```diff
-             (0, Hk.f)(jk.current)
+             (0, KV.d)(XV.current)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L355` → after: `L886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L886) · [Before (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L355)

```diff
-   8032: (kk, mk, Gk) => {
+   8107: (VV, GV, FV) => {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L357-L358` → after: `L888-L889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L888-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L888-L889) · [Before (L357-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L357-L358)

```diff
-       d: () => Xk,
-       g: () => Uk
+       b: () => RV,
+       d: () => eV
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L360-L363` → after: `L891-L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L891-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L891-L894) · [Before (L360-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L360-L363)

```diff
-     var Qk = Gk(6147),
-       hk = Gk(3021),
-       ck = Gk(68),
-       xk = Gk(1291),
+     var kV = FV(6152),
+       iV = FV(3054),
+       lV = FV(76),
+       fV = FV(1414),
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L365-L366` → after: `L896-L897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L896-L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L896-L897) · [Before (L365-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L365-L366)

```diff
-       Jk = Gk(1500),
-       dk = Gk(1922),
+       yV = FV(1649),
+       IV = FV(1988),
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L368-L371` → after: `L899-L902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L899-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L899-L902) · [Before (L368-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L368-L371)

```diff
-       jk = Gk(1757),
-       Mk = Gk(8039),
-       nk = Gk(8072),
-       ek = Gk(1322);
+       XV = FV(1863),
+       MV = FV(8111),
+       LV = FV(8140),
+       jV = FV(1444);
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L378-L380` → after: `L909-L911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L909-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L909-L911) · [Before (L378-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L378-L380)

```diff
-         Zk.b.setFromJson(kk, "player");
-         const Gk = Zk.b.saveTexturePack(),
-           Qk = Zk.b.toJson();
+         dV.e.setFromJson(VV, "player");
+         const FV = dV.e.saveTexturePack(),
+           kV = dV.e.toJson();
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L386-L387` → after: `L917-L918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L917-L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L917-L918) · [Before (L386-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L386-L387)

```diff
-         if (Zk.b.getId() !== kk.metaData.id) {
-           if (Zk.b.getId() === hk.o.CUSTOM && Zk.b.getFromFolderName()) {
+         if (dV.e.getId() !== VV.metaData.id) {
+           if (dV.e.getId() === iV.r.CUSTOM && dV.e.getFromFolderName()) {
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L403` → after: `L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L934) · [Before (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L403)

```diff
-         Jk = [Hk, ...Object.values(hk.o).filter((kk => kk !== Hk))];
+         yV = [KV, ...Object.values(iV.r).filter((VV => VV !== KV))];
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L411` → after: `L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L942) · [Before (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L411)

```diff
-               isSelected: kk === Zk.b.getId(),
+               isSelected: VV === dV.e.getId(),
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L414-L415` → after: `L945-L946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L945-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L945-L946) · [Before (L414-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L414-L415)

```diff
-           }), Zk.b.getId() === hk.o.CUSTOM && (0, ek.jsx)(Mk.d, {
-             folderName: null !== (kk = Zk.b.getFromFolderName()) && void 0 !== kk ? kk : null,
+           }), dV.e.getId() === iV.r.CUSTOM && (0, jV.jsx)(MV.c, {
+             folderName: null !== (VV = dV.e.getFromFolderName()) && void 0 !== VV ? VV : null,
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L434` → after: `L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L965) · [Before (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L434)

```diff
-         (0, Qk.l)(mk).then((kk => {
+         (0, kV.j)(GV).then((VV => {
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L436` → after: `L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L967) · [Before (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L436)

```diff
-           kk && (qk.current = kk, Mk(!1), Xk(qk.current.metaData.name), gk(qk.current.metaData.author), pk(null !== (mk = qk.current.metaData.previewImage) && void 0 !== mk ? mk : ""))
+           VV && (oV.current = VV, MV(!1), RV(oV.current.metaData.name), gV(oV.current.metaData.author), wV(null !== (GV = oV.current.metaData.previewImage) && void 0 !== GV ? GV : ""))
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L438` → after: `L969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L969) · [Before (L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L438)

```diff
-           console.warn(`Failed to fetch texture pack ${mk}`, kk)
+           console.warn(`Failed to fetch texture pack ${GV}`, VV)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L440` → after: `L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L971) · [Before (L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L440)

```diff
-       }), [mk]), (0, ek.jsxs)(Jk.c, {
+       }), [GV]), (0, jV.jsxs)(yV.e, {
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L446` → after: `L977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L977) · [Before (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L446)

```diff
-           Custom: mk === hk.o.CUSTOM,
+           Custom: GV === iV.r.CUSTOM,
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L455` → after: `L986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L986) · [Before (L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L455)

```diff
-             backgroundImage: lk ? `url(${lk})` : void 0
+             backgroundImage: YV ? `url(${YV})` : void 0
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L459` → after: `L990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L990) · [Before (L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L459)

```diff
-           children: (0, ek.jsx)(dk.b, {})
+           children: (0, jV.jsx)(IV.c, {})
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L470` → after: `L1001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R1001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L1001) · [Before (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L470)

```diff
-   8048: (kk, mk, Gk) => {
+   8115: (VV, GV, FV) => {
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L473-L474` → after: `L1004-L1005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R1004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L1004-L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L1004-L1005) · [Before (L473-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L473-L474)

```diff
-       e: () => xk,
-       i: () => ck
+       d: () => fV,
+       f: () => lV
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L476` → after: `L1007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R1007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L1007) · [Before (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L476)

```diff
-     var Qk = Gk(8050);
+     var kV = FV(8120);
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L482` → after: `L1013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R1013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L1013) · [Before (L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L482)

```diff
-       for (const hk in Gk) Qk[hk] = `\0${hk}\0`;
+       for (const iV in FV) kV[iV] = `\0${iV}\0`;
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L487` → after: `L1018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R1018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L1018) · [Before (L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L487)

```diff
-       return null === kk.file ? null : kk.line > 0 ? `${kk.file}:${kk.line}` : kk.file
+       return null === VV.file ? null : VV.line > 0 ? `${VV.file}:${VV.line}` : VV.file
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L521` → after: `L1052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R1052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L1052) · [Before (L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L521)

```diff
-         Gk.set(kk, [...null !== (Qk = Gk.get(kk)) && void 0 !== Qk ? Qk : [], hk])
+         FV.set(VV, [...null !== (kV = FV.get(VV)) && void 0 !== kV ? kV : [], iV])
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L526-L528` → after: `L1057-L1060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R1057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L1057-L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L1057-L1060) · [Before (L526-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L526-L528)

```diff
-   54950: (kk, mk, Gk) => {
-     Gk.r(mk), Gk.d(mk, {
-       runClientGameMessage: () => bk
+   38876: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => dV,
+       f: () => XV
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L530-L536` → after: `L1062-L1063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R1062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L1062-L1063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L1062-L1063) · [Before (L530-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L530-L536)

```diff
-     var Qk = Gk(3398),
-       hk = Gk(757),
-       ck = Gk(3433),
-       xk = Gk(1724),
-       Hk = Gk(38753),
-       Jk = Gk(7991),
-       dk = Gk(1291),
+     var kV = FV(1649),
+       iV = (FV(76), FV(1414)),
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L538-L546` → after: `L1065-L1068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R1065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L1065-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L1065-L1068) · [Before (L538-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L538-L546)

```diff
-       jk = Gk(68),
-       Mk = Gk(1757),
-       nk = Gk(1913),
-       ek = Gk(450),
-       Xk = Gk(1424),
-       Uk = Gk(1807),
-       gk = Gk(1500),
-       lk = Gk(1533),
-       pk = Gk(1322);
+       fV = FV(7126),
+       KV = FV(481),
+       yV = FV(1565),
+       IV = FV(1444);
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L550` → after: `L1072-L1075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R1072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L1072-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L1072-L1075) · [Before (L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L550)

```diff
-         onFilePicked: mk
+         value: GV,
+         onChange: FV,
+         showAll: iV,
+         disabled: dV = !1
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L554-L563` → after: `L1079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R1079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L1079) · [Before (L554-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L554-L563)

```diff
-       } = (0, Xk.F)(), [Qk, hk] = (0, jk.useState)(null), {
-         getRootProps: ck,
-         getInputProps: xk,
-         isDragActive: Hk
-       } = (0, Jk.d)({
-         onDrop: kk => {
-           kk.length > 0 && hk(kk[0])
-         },
-         useFsAccessApi: !1
-       }), dk = Qk && Qk.size > 1024 * ek.Ec;
+       } = (0, yV.D)();
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L565-L722` → after: `L1081-L1097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R1081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L1081-L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L1081-L1097) · [Before (L565-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L565-L722)

```diff
-         className: "SchematicUploadContainer",
-         children: [(0, pk.jsxs)("div", {
-           ...ck({
-             className: Zk()("SchematicUpload", {
-               ActiveDrag: Hk
-             })
-           }),
-           children: [(0, pk.jsx)("input", {
-             ...xk({
-               accept: ".bloxdschem"
-             })
-           }), !Hk && Qk ? (0, pk.jsxs)(pk.Fragment, {
-             children: [(0, pk.jsx)("div", {
-               className: Zk()("SchematicUploadIcon", "Active", {
-                 TooBig: dk
-               }),
- ... (142 more removed lines; see GitHub link above)
+         className: lV()("BloxdForm GamemodeForm", {
+           BasicOptions: !iV
+         }),
+         children: [(0, IV.jsx)("div", {
+           className: "SectionTitle",
+           children: XV("classic:defaultGamemode")
+         }), (0, IV.jsx)(kV.e, {
+           level: 2,
+           className: "SectionBody",
+           children: fV.A.map((VV => iV || (0, fV.x)(VV) ? (0, IV.jsx)("button", {
+             type: "button",
+             className: lV()("WorldGamemode", {
+               Selected: GV === VV
+             }),
+             disabled: dV,
+             onClick: () => {
+ ... (1 more added lines; see GitHub link above)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L724-L725` → after: `L1099-L1100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R1099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L1099-L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L1099-L1100) · [Before (L724-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L724-L725)

```diff
-             onBack: () => {
-               Zk("choose")
+             style: {
+               "--background-image": `url(${KV.y[VV]})`
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L727-L728` → after: `L1102-L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R1102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L1102-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L1102-L1103) · [Before (L727-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L727-L728)

```diff
-             prepopName: "existing" === Uk ? null === (mk = Gk.find((kk => kk.schematicId === Mk))) || void 0 === mk ? void 0 : mk.name : null
-           })]
+             children: KV.u[VV]
+           }, VV) : null))
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L735-L739` → after: `L1110-L1115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R1110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L1110-L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L1110-L1115) · [Before (L735-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L735-L739)

```diff
-         type: mk,
-         prepopName: Gk,
-         ownedSchematics: Qk,
-         onSubmit: hk,
-         onBack: ck
+         mapTypes: GV,
+         value: FV,
+         onChange: iV,
+         showAll: dV,
+         disabled: XV = !1,
+         children: MV
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L743-L748` → after: `L1119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R1119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L1119) · [Before (L743-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L743-L748)

```diff
-       } = (0, Xk.F)(), [Hk, Jk] = (0, jk.useState)(""), [dk, Mk] = (0, jk.useState)(""), [ek, Uk] = (0, jk.useState)(null), [gk, lk] = (0, jk.useState)(!0), qk = kk => {
-         var hk;
-         kk = null !== (hk = kk) && void 0 !== hk ? hk : Hk;
-         const ck = (0, ik.$)(kk, "new" === mk || "existing" === mk && kk !== Gk);
-         return ck ? (Uk(xk(ck.translationKey, ck.params)), !1) : "new" === mk && Qk.find((mk => mk.name === kk)) ? (Uk(xk("worldBuilder:schematicAlreadyExists")), !1) : (Uk(null), !0)
-       };
+       } = (0, yV.D)();
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L750-L803` → after: `L1121-L1135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R1121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L1121-L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L1121-L1135) · [Before (L750-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L750-L803)

```diff
-         className: "SaveSchematicWindow",
-         children: [(0, pk.jsx)("h2", {
-           className: "SchematicPopupSubtitle",
-           children: xk("general:name")
-         }), (0, pk.jsx)(Pk.d, {
-           className: Zk()("SaveSchematicName", {
-             Error: ek
-           }),
-           forcedText: Gk,
-           onValueChange: kk => {
-             Jk(kk), qk(kk)
-           },
-           placeholderText: xk("worldBuilder:schematicNamePlaceholder"),
-           maxLength: ik.U
-         }), (0, pk.jsx)("h2", {
-           className: Zk()("SaveSchematicError", {
- ... (38 more removed lines; see GitHub link above)
+         className: lV()("BloxdForm MapTypeForm", {
+           BasicOptions: !dV
+         }),
+         children: [(0, IV.jsx)("div", {
+           className: "SectionTitle",
+           children: LV("customLobby:mapType")
+         }), (0, IV.jsx)(kV.e, {
+           level: 2,
+           className: "SectionBody",
+           children: GV.map((VV => dV || (0, fV.y)(VV) ? (0, IV.jsx)("button", {
+             type: "button",
+             className: lV()("MapType", {
+               Selected: FV === VV
+             }),
+             disabled: XV,
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L805-L931` → after: `L1137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R1137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L1137) · [Before (L805-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L805-L931)

```diff
-               qk() && hk(gk, Hk, dk)
-             },
-             children: xk("file" === mk ? "general:download" : "general:save")
-           }), (0, pk.jsx)(nk.S, {
-             className: "SaveSchematicButton",
-             onClick: ck,
-             children: xk("general:cancel")
-           })]
-         })]
-       })
-     }
-     var vk = Gk(1958),
-       Sk = Gk(1480),
-       uk = Gk(1362);
-     async function Dk(kk) {
-       var mk;
- ... (111 more removed lines; see GitHub link above)
+               iV(VV)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L933-L945` → after: `L1139-L1140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R1139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L1139-L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L1139-L1140) · [Before (L933-L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L933-L945)

```diff
-             onChosenEdit: (mk, Gk, Qk, hk) => {
-               const ck = {
-                 schematicId: mk,
-                 name: Gk,
-                 description: Qk,
-                 includeLobbyCode: hk
-               };
-               kk = !0, Dk(mk).then((kk => {
-                 if (kk) dk("save-to-profile", ck);
-                 else {
-                   dk("cancel", {})
-                 }
-               }))
+             style: {
+               "--background-image": `url(${KV.i[VV]})`
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L947-L1036` → after: `L1142-L1145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R1142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L1142-L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L1142-L1145) · [Before (L947-L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L947-L1036)

```diff
-             onChosenNew: (kk, mk, Gk) => {
-               dk("save-to-profile", {
-                 schematicId: null,
-                 name: kk,
-                 description: mk,
-                 includeLobbyCode: Gk
-               })
-             }
-           })
-         } else if ("Plugin|WorldBuilder|LoadSchematic" === kk) ! function(kk) {
-           let {
-             ownedSchematics: mk,
-             onChosenFile: Gk,
-             onChosenPreset: Qk,
-             onClose: hk
-           } = kk;
- ... (74 more removed lines; see GitHub link above)
+             children: KV.g[VV]
+           }, VV) : null))
+         }), MV]
+       })
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1039` → after: `L1148-L1160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R1148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L1148-L1160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L1148-L1160) · [Before (L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L1039)

```diff
-   8079: (kk, mk, Gk) => {
+   8120: (VV, GV, FV) => {
+     FV.d(GV, {
+       b: () => kV.l,
+       f: () => iV,
+       h: () => kV.q
+     });
+     var kV = FV(8124);
+     const iV = [!1, !0].flatMap((VV => ["terrain", "liquid", "model", "sky"].map((GV => ({
+       strict: VV,
+       program: GV
+     })))))
+   },
+   8143: (VV, GV, FV) => {
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1051-L1054` → after: `L1172-L1175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R1172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L1172-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L1172-L1175) · [Before (L1051-L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L1051-L1054)

```diff
-         textureOverrides: null !== (mk = kk.textureOverrides) && void 0 !== mk ? mk : {},
-         modelOverrides: null !== (Gk = kk.modelOverrides) && void 0 !== Gk ? Gk : {},
-         skyBoxes: null !== (Qk = kk.skyBoxes) && void 0 !== Qk ? Qk : {},
-         customCss: null !== (hk = kk.customCss) && void 0 !== hk ? hk : {
+         textureOverrides: null !== (GV = VV.textureOverrides) && void 0 !== GV ? GV : {},
+         modelOverrides: null !== (FV = VV.modelOverrides) && void 0 !== FV ? FV : {},
+         skyBoxes: null !== (kV = VV.skyBoxes) && void 0 !== kV ? kV : {},
+         customCss: null !== (iV = VV.customCss) && void 0 !== iV ? iV : {
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1058` → after: `L1179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R1179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L1179) · [Before (L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L1058)

```diff
-         animations: null !== (ck = kk.animations) && void 0 !== ck ? ck : {}
+         animations: null !== (lV = VV.animations) && void 0 !== lV ? lV : {}
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1071-L1072` → after: `L1192-L1193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R1192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L1192-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L1192-L1193) · [Before (L1071-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L1071-L1072)

```diff
-       e: () => hk,
-       f: () => Qk
+       b: () => iV,
+       c: () => kV
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1075` → after: `L1196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R1196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L1196) · [Before (L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L1075)

```diff
-   8072: (kk, mk, Gk) => {
+   8140: (VV, GV, FV) => {
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1080-L1081` → after: `L1201-L1202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R1201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L1201-L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L1201-L1202) · [Before (L1080-L1081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L1080-L1081)

```diff
-     var Qk = Gk(3021),
-       hk = Gk(8079);
+     var kV = FV(3054),
+       iV = FV(8143);
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1086` → after: `L1207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R1207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L1207) · [Before (L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L1086)

```diff
-         pack: kk.metaData.id === Qk.c ? null : kk
+         pack: VV.metaData.id === kV.d ? null : VV
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1091` → after: `L1212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R1212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L1212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L1212) · [Before (L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L1091)

```diff
-       return !(null === ck || !(0, hk.f)(ck.pack, kk)) && (ck = null, !0)
+       return !(null === lV || !(0, iV.c)(lV.pack, VV)) && (lV = null, !0)
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1094-L1095` → after: `L1215-L1216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R1215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L1215-L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L1215-L1216) · [Before (L1094-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L1094-L1095)

```diff
-   8002: (kk, mk, Gk) => {
-     var Qk = Gk(8008);
+   8082: (VV, GV, FV) => {
+     var kV = FV(8090);
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1138-L1139` → after: `L1259-L1260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R1259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L1259-L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L1259-L1260) · [Before (L1138-L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L1138-L1139)

```diff
-   7997: (kk, mk, Gk) => {
-     kk.exports = Gk(8002)()
+   8078: (VV, GV, FV) => {
+     VV.exports = FV(8082)()
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1141` → after: `L1262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R1262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L1262) · [Before (L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/145.js#L1141)

```diff
-   8008: kk => {
+   8090: VV => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/146.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/146.js` (72 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af)

#### 1. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L4-L131` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/146.js#L4) · [Before (L4-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/146.js#L4-L131)

```diff
-   10049: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       c: () => gk
-     });
-     var Qk = Gk(1291),
-       hk = Gk.n(Qk),
-       ck = Gk(68),
-       xk = Gk(2711),
-       Hk = Gk(757),
-       Jk = Gk(2010),
-       dk = Gk(10009),
-       Zk = Gk(1424),
-       jk = Gk(1757),
-       Mk = Gk(1976),
-       nk = Gk(7909),
-       ek = Gk(1913),
- ... (112 more removed lines; see GitHub link above)
+   38867: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L134-L135` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/146.js#L7) · [Before (L134-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/146.js#L134-L135)

```diff
-       f: () => qk,
-       i: () => gk
+       f: () => jV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L137-L156` → after: `L9-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L9-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/146.js#L9-L17) · [Before (L137-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/146.js#L137-L156)

```diff
-     var Qk = Gk(1291),
-       hk = Gk.n(Qk),
-       ck = Gk(68),
-       xk = Gk(2711),
-       Hk = Gk(5104),
-       Jk = Gk(10014),
-       dk = Gk(1424),
-       Zk = Gk(5012),
-       jk = Gk(5044),
-       Mk = Gk(4204),
-       nk = Gk(5347),
-       ek = Gk(1913),
-       Xk = Gk(5353),
-       Uk = Gk(1322);
- 
-     function gk(kk, mk) {
- ... (4 more removed lines; see GitHub link above)
+     var kV = FV(76),
+       iV = FV(1863),
+       lV = FV(1565),
+       fV = FV(1988),
+       KV = FV(6512),
+       yV = FV(8007),
+       IV = FV(1649),
+       dV = FV(1683),
+       XV = FV(1444);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L161-L172` → after: `L21-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L21-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/146.js#L21-L25) · [Before (L161-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/146.js#L161-L172)

```diff
-         plans: Gk,
-         loadingLevels: Qk = xk.v,
-         actionLabel: hk,
-         busy: Jk,
-         paymentPending: Mk = !1,
-         notice: lk,
-         closed: qk = !1,
-         analyticsClick: Ck,
-         quiet: Rk = !1,
-         startOnCores: Pk = 0,
-         Ue: Lk,
-         onChoose: ik
+         loading: GV,
+         schematics: FV,
+         onSchematicPicked: kV,
+         selectedSchematicIdList: iV = [],
+         disableAutoExport: yV
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L176-L203` → after: `L29-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L29-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/146.js#L29-L41) · [Before (L176-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/146.js#L176-L203)

```diff
-       } = (0, dk.F)(), Tk = Rk ? ek.d : ek.k, [vk, Sk] = (0, ck.useState)(null), uk = void 0 === Lk ? vk : Lk.cores, Dk = gk(Gk, uk, Pk), ak = null === Dk ? "\u2026" : (0, Hk.h)(Ik, Dk.pkg, "short"), wk = null !== (mk = null === Gk || void 0 === Gk ? void 0 : Gk.map((kk => ({
-         cores: kk.cores,
-         pkg: kk.pkg
-       })))) && void 0 !== mk ? mk : Qk.map((kk => ({
-         cores: kk,
-         pkg: null
-       })));
-       return (0, Uk.jsxs)(Uk.Fragment, {
-         children: [(0, Uk.jsx)("div", {
-           className: "MemberCorePlans",
-           children: wk.map((kk => {
-             let {
-               cores: mk,
-               pkg: Qk
-             } = kk;
-             return (0, Uk.jsx)(pk, {
- ... (12 more removed lines; see GitHub link above)
+       } = (0, lV.D)();
+       return (0, XV.jsxs)("div", {
+         className: "SchematicList",
+         children: [GV && (0, XV.jsx)(fV.c, {}), !GV && 0 === FV.length && (0, XV.jsx)("div", {
+           className: "NoSchematicsText",
+           children: IV("worldBuilder:noSavedSchematic")
+         }), !GV && FV.map((VV => (0, XV.jsx)(KV.f, {
+           source: {
+             type: "schematic",
+             schematic: VV
+           },
+           gameWidth: "25%",
+           useLongRatio: !0,
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L205-L206` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/146.js#L43) · [Before (L205-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/146.js#L205-L206)

```diff
-             const kk = Dk;
-             Sk(kk.cores), ik(kk)
+             kV(VV)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L208-L224` → after: `L45-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L45-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/146.js#L45-L52) · [Before (L208-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/146.js#L208-L224)

```diff
-           analyticsClick: Ck,
-           children: (0, Uk.jsxs)("span", {
-             className: "MemberCorePlanActionLabel",
-             children: [(0, Uk.jsx)("span", {
-               children: (0, Uk.jsx)(Xk.b, {
-                 label: hk(ak),
-                 price: null === Dk ? ak : (0, Zk.i)(Dk.pkg)
-               })
-             }), (0, Uk.jsx)("span", {
-               className: "MemberCorePlanRecurring",
-               children: Ik("payments:recurring")
-             })]
-           })
-         }), (0, Uk.jsx)(jk.c, {
-           notice: lk,
-           className: "SmallTextBold MemberCorePlansNotice"
- ... (1 more removed lines; see GitHub link above)
+           isSelected: iV.includes(VV.schematicId),
+           hideCcu: !0,
+           hideFavourites: !0,
+           showPublishedChip: !0,
+           hideUnpublishedChip: !0,
+           disabled: VV.isAutoExported && yV,
+           disabledReason: "worldBuilder:autoExportDisabled"
+         }, VV.schematicId)))]
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L268-L300` → after: `L58-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L58-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/146.js#L58-L60) · [Before (L268-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/146.js#L268-L300)

```diff
-         retry: mk
-       } = kk;
-       return (0, Uk.jsx)("section", {
-         className: "MemberCoresSection",
-         children: (0, Uk.jsx)(jk.f, {
-           messageKey: "memberCores:plansLoadFailed",
-           retry: mk,
-           unwrapped: !0,
-           noticeClassName: "MemberCoresError",
-           buttonClassName: "MemberCoresButton MemberCorePlansRetry"
-         })
-       })
-     }
-   },
-   10077: (kk, mk, Gk) => {
-     Gk.d(mk, {
- ... (17 more removed lines; see GitHub link above)
+         ownedSchematics: GV,
+         currentWorldSchematicId: FV,
+         onClose: iV
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L304-L341` → after: `L64-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L64-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/146.js#L64-L94) · [Before (L304-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/146.js#L304-L341)

```diff
-       } = (0, Hk.F)(), {
-         plans: ek,
-         loadFailed: Xk,
-         retry: Uk,
-         purchaseUnderWay: gk,
-         subscribeHeld: lk,
-         notice: pk,
-         changePlan: qk
-       } = (0, xk.d)(ck.d), Ck = null === ek ? null : (0, Qk.g)(ek, mk.levels), Rk = mk.subscription.actions.planChangedToday;
-       return Xk ? (0, dk.jsx)(Jk.f, {
-         retry: Uk
-       }) : 0 === (null === Ck || void 0 === Ck ? void 0 : Ck.length) ? null : (0, dk.jsxs)("section", {
-         className: "MemberCoresSection",
-         children: [(0, dk.jsx)("h2", {
-           className: "MemberCoresSectionTitle",
-           children: nk("memberCores:biggerPlans")
- ... (22 more removed lines; see GitHub link above)
+       } = (0, lV.D)(), [KV, LV] = (0, kV.useState)(null);
+       return (0, XV.jsxs)("div", {
+         className: "SchematicListWindow",
+         children: [null === KV && (0, XV.jsxs)(XV.Fragment, {
+           children: [(0, XV.jsx)(dV.d, {
+             role: "heading",
+             "aria-level": 1,
+             children: fV("worldBuilder:schematicList")
+           }), (0, XV.jsxs)("div", {
+             className: "SchematicPopupBody",
+             children: [(0, XV.jsx)("h2", {
+               className: "SchematicPopupSubtitle",
+               children: fV("worldBuilder:clickSchematicForOptions")
+             }), (0, XV.jsx)(IV.e, {
+               level: 2,
+               className: "SchematicPopupSchematicListContainer",
+ ... (15 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L343-L346` → after: `L96-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L96-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/146.js#L96-L97) · [Before (L343-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/146.js#L343-L346)

```diff
-           onChoose: kk => {
-             qk(mk, kk, "memberCores").then((kk => {
-               "failed" === (null === kk || void 0 === kk ? void 0 : kk.kind) && kk.errorKey === hk.g && mk.reload()
-             }))
+           onClose: () => {
+             LV(null), iV()
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L362-L363` → after: `L105-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L105-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/146.js#L105-L107) · [Before (L362-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/146.js#L362-L363)

```diff
-         mine: mk,
-         amountClassName: Gk
+         ownedSchematics: GV,
+         currentWorldSchematicId: FV,
+         onClose: kV
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L365-L425` → after: `L109-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L109-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/146.js#L109-L117) · [Before (L365-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/146.js#L365-L425)

```diff
-       const {
-         t: xk
-       } = (0, Qk.F)();
-       return (0, ck.jsxs)(ck.Fragment, {
-         children: [(0, ck.jsx)(hk.c, {
-           amount: mk.freeCores,
-           className: Gk
-         }), xk(1 === mk.ownedCores ? "memberCores:freeOf_one" : "memberCores:freeOf_other", {
-           owned: String(mk.ownedCores)
-         })]
-       })
-     }
-   },
-   10025: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       b: () => Jk
- ... (45 more removed lines; see GitHub link above)
+       iV.NotificationProvider.showCustomPopup({
+         body: VV => (0, XV.jsx)(LV, {
+           ownedSchematics: GV,
+           currentWorldSchematicId: FV,
+           onClose: VV
+         }),
+         middleScreenPopupClassName: "SchematicPopup",
+         onClose: kV,
+         unlockPointerKey: "schematicListPopup"
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L429` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/146.js#L121) · [Before (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/146.js#L429)

```diff
-   7909: (kk, mk, Gk) => {
+   7988: (VV, GV, FV) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L433` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/146.js#L125) · [Before (L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/146.js#L433)

```diff
-     var Qk = Gk(1291),
+     var kV = FV(1414),
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L435-L441` → after: `L127-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L127-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/146.js#L127-L133) · [Before (L435-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/146.js#L435-L441)

```diff
-       ck = Gk(1807),
-       xk = Gk(1922),
-       Hk = Gk(5240),
-       Jk = Gk(822),
-       dk = Gk(5189),
-       Zk = Gk(6507),
-       jk = Gk(1322);
+       lV = FV(1897),
+       fV = FV(1988),
+       KV = FV(5241),
+       yV = FV(862),
+       IV = FV(5179),
+       dV = FV(6555),
+       XV = FV(1444);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L448-L449` → after: `L140-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L140-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/146.js#L140-L141) · [Before (L448-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/146.js#L448-L449)

```diff
-         Qk = (0, dk.c)(mk, Gk),
-         Mk = (0, Hk.e)(Qk),
+         kV = (0, IV.h)(GV, FV),
+         MV = (0, KV.g)(kV),
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L453` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/146.js#L145) · [Before (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/146.js#L453)

```diff
-         children: [Mk.isLoading && !nk && (0, jk.jsx)(xk.b, {
+         children: [MV.isLoading && !LV && (0, XV.jsx)(fV.c, {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L456` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/146.js#L148) · [Before (L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/146.js#L456)

```diff
-           className: hk()("SchematicImage", Zk.f, {
+           className: iV()("SchematicImage", dV.h, {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L459-L460` → after: `L151-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/146.js#L151-L152) · [Before (L459-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/146.js#L459-L460)

```diff
-           style: (0, Zk.d)(Mk),
-           children: (0, jk.jsx)(Zk.b, {
+           style: (0, dV.g)(MV),
+           children: (0, XV.jsx)(dV.d, {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L465` → after: `L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/146.js#L157) · [Before (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/146.js#L465)

```diff
-           children: (0, jk.jsx)(ck.c, {
+           children: (0, XV.jsx)(lV.e, {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L472` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/146.js#L164) · [Before (L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/146.js#L472)

```diff
-   10033: (kk, mk, Gk) => {
+   8111: (VV, GV, FV) => {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L474` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/146.js#L166) · [Before (L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/146.js#L474)

```diff
-       e: () => Uk
+       c: () => eV
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L476` → after: `L168-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/146.js#L168-L169) · [Before (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/146.js#L476)

```diff
-     var Qk = Gk(1291),
+     var kV = FV(76),
+       iV = FV(1414),
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L478-L488` → after: `L171-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L171-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/146.js#L171-L182) · [Before (L478-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/146.js#L478-L488)

```diff
-       ck = Gk(68),
-       xk = Gk(2711),
-       Hk = Gk(757),
-       Jk = Gk(2010),
-       dk = Gk(1935),
-       Zk = Gk(1424),
-       jk = Gk(4204),
-       Mk = Gk(1976),
-       nk = Gk(7909),
-       ek = Gk(1322);
-     const Xk = (0, ck.memo)((function(kk) {
+       fV = FV(8070),
+       KV = FV(1988),
+       yV = FV(1565),
+       IV = FV(6152),
+       dV = FV(6328),
+       XV = FV(1897),
+       MV = FV(6159),
+       LV = FV(8115),
+       jV = FV(8133),
+       RV = FV(1444);
+ 
+     function eV(VV) {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L490-L496` → after: `L184-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L184-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/146.js#L184-L188) · [Before (L490-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/146.js#L490-L496)

```diff
-         entry: {
-           game: mk,
-           fewestCores: Gk
-         },
-         lit: Qk,
-         analyticsValue: ck,
-         onClick: Xk
+         folderName: GV,
+         onTexturePackUpdated: iV,
+         disabled: eV = !1,
+         maxFileSizeMb: gV,
+         packOwner: YV
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L500-L504` → after: `L192-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L192-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/146.js#L192-L253) · [Before (L500-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/146.js#L500-L504)

```diff
-       } = (0, Zk.F)(), {
-         schematicId: gk,
-         name: lk
-       } = mk, pk = Uk("memberCores:gameFrom", {
-         cores: (0, xk.C)(Gk)
+       } = (0, yV.D)(), [oV, OV] = (0, kV.useState)(!1), [tV, qV] = (0, kV.useState)(null), [AV, TV] = (0, kV.useState)([]), cV = (0, kV.useRef)(null);
+       async function pV(VV) {
+         OV(!0), TV([]), cV.current = null;
+         try {
+           const {
+             texturePackJson: GV,
+             warnings: kV
+           } = await (0, IV.l)(VV);
+           if ("customGame" === YV && (0, dV.l)(GV)) return void qV(wV(dV.c));
+           if (void 0 !== gV) {
+             const VV = JSON.stringify(GV).length / 1048576;
+             if (VV > gV) return void qV(wV("customTexturePack:packTooBig", {
+               size: VV.toFixed(1),
+               max: gV
+             }))
+           }
+ ... (46 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L506-L517` → after: `L255-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L255-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/146.js#L255-L280) · [Before (L506-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/146.js#L506-L517)

```diff
-       return (0, ek.jsx)("li", {
-         className: hk()("MemberCoresGameTile", {
-           MemberCoresGameTileLit: Qk
-         }),
-         children: (0, ek.jsxs)(Mk.LinkPreserveSearch, {
-           className: "MemberCoresGameTileLink",
-           to: (0, Jk.w)((0, Hk.A)(gk), mk),
-           showPress: !0,
-           title: lk,
-           ...(0, dk.getAnalyticsClickAttributes)({
-             id: "store.member_cores",
-             value: ck
+       return (0, RV.jsxs)("div", {
+         className: "CustomTexturePackContainer",
+         children: [(0, RV.jsxs)("div", {
+           className: "CustomTextureWarning",
+           children: [wV("settingsMenu:customTextureWarning"), ".", (0, RV.jsx)("br", {}), wV("settingsMenu:viewDocumentation"), ":", " ", (0, RV.jsx)("a", {
+             href: "https://github.com/Bloxdy/texturePacks",
+             target: "_blank",
+             rel: "noreferrer",
+             children: "github.com/Bloxdy/texturePacks"
+           })]
+         }), tV && (0, RV.jsxs)("div", {
+           className: "CustomTextureError",
+           children: [wV("general:error"), ": ", tV]
+         }), AV.length > 0 && (0, RV.jsxs)("div", {
+           className: "CustomTexturePackWarnings",
+           children: [(0, RV.jsx)("div", {
+ ... (10 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L519-L528` → after: `L282-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L282-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/146.js#L282-L293) · [Before (L519-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/146.js#L519-L528)

```diff
-           onClick: Xk,
-           children: [(0, ek.jsxs)("span", {
-             className: "MemberCoresGameTileImage",
-             children: [(0, ek.jsx)(nk.d, {
-               game: mk
-             }), (0, ek.jsx)("span", {
-               className: "MemberCoresGameTileCores",
-               "aria-hidden": !0,
-               children: (0, ek.jsx)(jk.c, {
-                 amount: Gk
+           children: [(0, RV.jsx)("input", {
+             ...BV({
+               webkitdirectory: "true"
+             })
+           }), oV && (0, RV.jsx)("div", {
+             className: "CustomTextureFolderUploadLoading",
+             children: (0, RV.jsx)(KV.c, {})
+           }), !oV && !mV && GV && (0, RV.jsxs)(RV.Fragment, {
+             children: [(0, RV.jsx)("div", {
+               className: "CustomTextureFolderUploadIcon Active",
+               children: (0, RV.jsx)(XV.e, {
+                 name: "folder-image"
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L531-L536` → after: `L299-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L299-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/146.js#L299-L314) · [Before (L531-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/146.js#L531-L536)

```diff
-           }), (0, ek.jsx)("span", {
-             className: "MemberCoresGameTileName",
-             children: lk
-           }), (0, ek.jsx)("span", {
-             className: "VisuallyHidden",
-             children: pk
+           }), !oV && (mV || !GV) && (0, RV.jsxs)(RV.Fragment, {
+             children: [(0, RV.jsx)("div", {
+               className: "CustomTextureFolderUploadIcon",
+               children: (0, RV.jsx)(XV.e, {
+                 name: "up-from-bracket"
+               })
+             }), (0, RV.jsx)("div", {
+               className: "CustomTextureFolderUploadInstructions",
+               children: wV((0, jV.c)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
+             })]
+           }), !oV && (0, RV.jsx)(jV.b, {
+             disabled: eV,
+             openFolderPicker: DV,
+             onFiles: VV => {
+               pV(VV)
+             }
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L538` → after: `L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/146.js#L316) · [Before (L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/146.js#L538)

```diff
-         })
+         })]
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L540` → after: `L318-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L318-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/146.js#L318-L334) · [Before (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/146.js#L540)

```diff
-     }));
+     }
+   },
+   8133: (VV, GV, FV) => {
+     FV.d(GV, {
+       b: () => dV,
+       c: () => IV
+     });
+     var kV = FV(76),
+       iV = FV(1979),
+       lV = FV(1565),
+       fV = FV(116),
+       KV = FV(6088),
+       yV = FV(1444);
+ 
+     function IV() {
+       return !(0, fV.isMobile)()
+ ... (1 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L544-L548` → after: `L338-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L338-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/146.js#L338-L340) · [Before (L544-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/146.js#L544-L548)

```diff
-         games: mk,
-         layout: Gk,
-         joinable: Qk,
-         analyticsValue: ck,
-         onClick: xk
+         disabled: GV,
+         openFolderPicker: FV,
+         onFiles: fV
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L550-L563` → after: `L342-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L342-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/146.js#L342-L367) · [Before (L550-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/146.js#L550-L563)

```diff
-       return (0, ek.jsx)("ul", {
-         className: hk()("MemberCoresGameTiles", {
-           MemberCoresGameTilesPage: "page" === Gk,
-           MemberCoresGameTilesFew: "card" === Gk && mk.length <= 3
-         }),
-         children: mk.map((kk => {
-           var mk;
-           return (0, ek.jsx)(Xk, {
-             entry: kk,
-             lit: null !== (mk = null === Qk || void 0 === Qk ? void 0 : Qk(kk)) && void 0 !== mk && mk,
-             analyticsValue: ck,
-             onClick: xk
-           }, kk.game.schematicId)
-         }))
+       const {
+         t: dV
+       } = (0, lV.D)(), XV = (0, kV.useRef)(null);
+       return (0, yV.jsxs)("div", {
+         className: "PackPickButtons",
+         "data-pad-mouse-only": !0,
+         children: [(0, yV.jsx)("input", {
+           ref: XV,
+           type: "file",
+           accept: ".zip,application/zip",
+           hidden: !0,
+           onChange: function(VV) {
+             const GV = Array.from(VV.target.files);
+             VV.target.value = "", fV(GV)
+           }
+         }), IV() && (0, yV.jsx)(iV.d, {
+ ... (10 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L567` → after: `L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/146.js#L371) · [Before (L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/146.js#L567)

```diff
-   10045: (kk, mk, Gk) => {
+   8107: (VV, GV, FV) => {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L570-L571` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/146.js#L374) · [Before (L570-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/146.js#L570-L571)

```diff
-       e: () => gk,
-       f: () => Uk
+       d: () => eV
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L573-L581` → after: `L376-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L376-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/146.js#L376-L387) · [Before (L573-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/146.js#L573-L581)

```diff
-     var Qk = Gk(68),
-       hk = Gk(2711),
-       ck = Gk(2672),
-       xk = Gk(10009),
-       Hk = Gk(10014),
-       Jk = Gk(4738),
-       dk = Gk(1958),
-       Zk = Gk(1362),
-       jk = Gk(2702);
+     var kV = FV(6152),
+       iV = FV(3054),
+       lV = FV(76),
+       fV = FV(1414),
+       KV = FV.n(fV),
+       yV = FV(1649),
+       IV = FV(1988),
+       dV = FV(6143),
+       XV = FV(1863),
+       MV = FV(8111),
+       LV = FV(8140),
+       jV = FV(1444);
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L583` → after: `L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/146.js#L389) · [Before (L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/146.js#L583)

```diff
-     function Mk(kk, mk) {
+     function RV() {
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L585-L612` → after: `L391-L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L391-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/146.js#L391-L399) · [Before (L585-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/146.js#L585-L612)

```diff
-       const Qk = null !== (Gk = kk.settledGames) && void 0 !== Gk ? Gk : null;
-       if (null === Qk) return null;
-       if (!mk) return kk.gamesOnly ??= {
-         games: Qk,
-         plans: []
-       }, kk.gamesOnly;
-       const hk = kk.settledPlans;
-       return void 0 === hk ? null : (kk.withPlans ??= {
-         games: Qk,
-         plans: hk
-       }, kk.withPlans)
-     }
-     const nk = new class {
-       constructor(kk, mk) {
-         let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
-         this.fetchGames = kk, this.fetchPlans = mk, this.now = Gk, this.current = null
- ... (12 more removed lines; see GitHub link above)
+       const [, GV] = (0, lV.useReducer)((VV => VV + 1), 0);
+ 
+       function FV(VV) {
+         dV.e.setFromJson(VV, "player");
+         const FV = dV.e.saveTexturePack(),
+           kV = dV.e.toJson();
+         FV.then((VV => {
+           VV && (0, LV.d)(kV)
+         })), GV()
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L614-L624` → after: `L401-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L401-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/146.js#L401-L416) · [Before (L614-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/146.js#L614-L624)

```diff
-       start() {
-         const kk = {
-           staleAt: this.now() + jk.c,
-           games: this.fetchGames().then((mk => {
-             let {
-               games: Gk
-             } = mk;
-             return kk.settledGames = Gk, Gk
-           }), (mk => (console.error("MemberCores: loading the games to spend MemberCores in failed:", mk), kk.settledGames = null, kk.staleAt = this.now() + 6e4, null)))
-         };
-         return this.current = kk, kk
+       async function fV(VV) {
+         if (dV.e.getId() !== VV.metaData.id) {
+           if (dV.e.getId() === iV.r.CUSTOM && dV.e.getFromFolderName()) {
+             const VV = XV.NotificationProvider.showPromptPopup({
+               title: "settingsMenu:loseChangesTitle",
+               subtitle: "settingsMenu:loseChangesSubtitle",
+               confirmText: "general:continue",
+               tone: "destructive",
+               confirmTooltip: "",
+               cancelText: "general:cancel",
+               cancelTooltip: ""
+             });
+             if (!0 !== await VV.getResult()) return
+           }
+           FV(VV)
+         }
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L626-L638` → after: `L418-L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L418-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/146.js#L418-L438) · [Before (L626-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/146.js#L626-L638)

```diff
-     }((async () => await dk.b.makeSocialApiRequest("/social/membercore-games", await Zk.userContextManager.getCurrentUserContext(), {}, {
-       retries: 1,
-       minTimeout: 3e3
-     })), (async () => (0, Hk.j)(await (0, Jk.i)(hk.J))));
- 
-     function ek() {
-       if (!(0, ck.memberCorePlansSold)()) return;
-       nk.load(!0);
-       const {
-         data: kk,
-         failed: mk
-       } = xk.d.getState();
-       null !== kk || mk || xk.d.refreshUnlessFetching()
+       const KV = kV.e,
+         yV = [KV, ...Object.values(iV.r).filter((VV => VV !== KV))];
+       return (0, jV.jsx)(jV.Fragment, {
+         children: (0, jV.jsxs)("div", {
+           className: "TexturePackCategory SettingsMenuRightInner",
+           children: [(0, jV.jsx)("div", {
+             className: "TexturePackList",
+             children: yV.map((VV => (0, jV.jsx)(eV, {
+               id: VV,
+               isSelected: VV === dV.e.getId(),
+               setSelected: fV
+             }, VV)))
+           }), dV.e.getId() === iV.r.CUSTOM && (0, jV.jsx)(MV.c, {
+             folderName: null !== (VV = dV.e.getFromFolderName()) && void 0 !== VV ? VV : null,
+             onTexturePackUpdated: function(VV) {
+               FV(VV)
+ ... (5 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L641-L642` → after: `L441-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L441-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/146.js#L441-L448) · [Before (L641-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/146.js#L641-L642)

```diff
-     function Xk(kk, mk) {
-       const [Gk, hk] = (0, Qk.useState)((() => kk ? nk.peek(mk) : null));
+     function eV(VV) {
+       let {
+         id: GV,
+         isSelected: FV,
+         setSelected: fV,
+         disabled: dV = !1
+       } = VV;
+       const [XV, MV] = (0, lV.useState)(!0), [LV, RV] = (0, lV.useState)(""), [eV, gV] = (0, lV.useState)(""), [YV, wV] = (0, lV.useState)(""), oV = (0, lV.useRef)({});
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L644-L675` → after: `L450-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L450-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/146.js#L450-L483) · [Before (L644-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/146.js#L644-L675)

```diff
-         if (!kk) return;
-         let Gk = !1;
-         return nk.load(mk).then((kk => {
-           Gk || hk(kk)
-         })), () => {
-           Gk = !0
-         }
-       }), [kk, mk]), kk ? Gk : null
-     }
- 
-     function Uk() {
-       let kk = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-       const mk = (0, ck.useMemberCorePlansSold)(),
-         Gk = Xk(kk && mk, !0);
-       return (0, Qk.useMemo)((() => null === Gk ? null : function(kk, mk) {
-         const [Gk] = mk;
- ... (16 more removed lines; see GitHub link above)
+         (0, kV.j)(GV).then((VV => {
+           var GV;
+           VV && (oV.current = VV, MV(!1), RV(oV.current.metaData.name), gV(oV.current.metaData.author), wV(null !== (GV = oV.current.metaData.previewImage) && void 0 !== GV ? GV : ""))
+         })).catch((VV => {
+           console.warn(`Failed to fetch texture pack ${GV}`, VV)
+         }))
+       }), [GV]), (0, jV.jsxs)(yV.e, {
+         level: 3,
+         "data-pad-focusable": !0,
+         "aria-disabled": dV || void 0,
+         className: KV()("TexturePack", {
+           Selected: FV,
+           Custom: GV === iV.r.CUSTOM,
+           Disabled: dV
+         }),
+         onClick: () => {
+ ... (18 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L678` → after: `L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/146.js#L486) · [Before (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/146.js#L678)

```diff
-   10009: (kk, mk, Gk) => {
+   8115: (VV, GV, FV) => {
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L681-L682` → after: `L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/146.js#L490) · [Before (L681-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/146.js#L681-L682)

```diff
-       f: () => Mk,
-       j: () => jk
+       f: () => lV
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L684-L732` → after: `L492-L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L492-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/146.js#L492-L493) · [Before (L684-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/146.js#L684-L732)

```diff
-     var Qk = Gk(68),
-       hk = Gk(4658),
-       ck = Gk(1958),
-       xk = Gk(2122),
-       Hk = Gk(1355),
-       Jk = Gk(1362);
-     class dk extends hk.b {
-       constructor() {
-         super("MemberCore delegations", ((kk, mk) => ck.b.makeSocialApiRequest("/social/membercores/mine", kk, {}, {
-           retries: mk ? 0 : 1,
-           minTimeout: 3e3
-         })))
-       }
-       refetchWhileShown() {
-         return this.watchAccount(), this.refreshOnPush(xk.d, "memberships")
-       }
- ... (33 more removed lines; see GitHub link above)
+     var kV = FV(8120);
+     const iV = [VV => VV.strict ? "strict" : "nonStrict", VV => VV.program];
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L735` → after: `L496-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L496-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/146.js#L496-L499) · [Before (L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/146.js#L735)

```diff
-       return null !== kk && 0 === kk.ownedCores && mk.loaded && null === mk.subscription
+       let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const kV = {};
+       for (const iV in FV) kV[iV] = `\0${iV}\0`;
+       return VV(GV, kV).replace(/\0(\w+)\0/g, ((VV, GV) => FV[GV]))
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L750-L752` → after: `L502-L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L502-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/146.js#L502-L503) · [Before (L750-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/146.js#L750-L752)

```diff
-     function ck(kk, mk) {
-       var Gk;
-       return null !== (Gk = kk.find((kk => kk.cores >= mk))) && void 0 !== Gk ? Gk : null
+     function fV(VV) {
+       return null === VV.file ? null : VV.line > 0 ? `${VV.file}:${VV.line}` : VV.file
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L756-L762` → after: `L507-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L507-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/146.js#L507-L510) · [Before (L756-L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/146.js#L756-L762)

```diff
-       return kk.flatMap((kk => {
-         const mk = (0, Qk.G)(kk.productId);
-         return null === mk ? (console.warn(`Billing: the MemberCores placement sells ${kk.productId}, which is no MemberCore plan`), []) : [{
-           cores: mk,
-           pkg: kk
-         }]
-       })).sort(((kk, mk) => kk.cores - mk.cores))
+       const GV = new Map(VV.map((VV => [yV(VV).join("."), VV])));
+       if (0 === GV.size) return [];
+       const FV = dV([...GV.values()]);
+       return 0 === FV[0].length ? [] : FV
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L770-L773` → after: `L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/146.js#L514) · [Before (L770-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/146.js#L770-L773)

```diff
-       return kk.flatMap((kk => {
-         const mk = (0, Qk.G)(kk);
-         return null === mk ? (console.warn(`Billing: a MemberCore subscription can change to ${kk}, which is no MemberCore plan`), []) : [mk]
-       }))
+       return iV.map((GV => GV(VV)))
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L776-L777` → after: `L518-L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L518-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/146.js#L518-L529) · [Before (L776-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/146.js#L776-L777)

```diff
-     function dk(kk, mk) {
-       return kk.filter((kk => mk.includes(kk.cores)))
+     function dV(VV) {
+       const GV = iV.map((GV => new Set(VV.map(GV)))),
+         FV = GV.reduce(((VV, GV) => VV * GV.size), 1),
+         kV = GV.every(((VV, GV) => 1 === VV.size || VV.size === IV[GV]));
+       if (FV === VV.length && kV) return [iV.filter(((VV, FV) => 1 === GV[FV].size)).map((GV => GV(VV[0])))];
+       let lV = null;
+       for (let fV = 0; fV < iV.length; fV++) {
+         if (1 === GV[fV].size) continue;
+         const FV = XV(VV, iV[fV]).flatMap(dV);
+         (null === lV || FV.length < lV.length) && (lV = FV)
+       }
+       return lV
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L780-L788` → after: `L532-L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L532-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/146.js#L532-L539) · [Before (L780-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/146.js#L780-L788)

```diff
-     function Zk(kk, mk, Gk) {
-       if (null === kk) return new Map;
-       let Qk = [];
-       return kk.date.renews ? null !== mk && (Qk = (0, hk.b)(Gk, mk)) : Qk = Gk, new Map(Qk.map((mk => {
-         let {
-           delegationId: Gk
-         } = mk;
-         return [Gk, kk.date.at]
-       })))
+     function XV(VV, GV) {
+       const FV = new Map;
+       for (const iV of VV) {
+         var kV;
+         const VV = GV(iV);
+         FV.set(VV, [...null !== (kV = FV.get(VV)) && void 0 !== kV ? kV : [], iV])
+       }
+       return [...FV.values()]
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L791-L795` → after: `L542-L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L542-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/146.js#L542-L544) · [Before (L791-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/146.js#L791-L795)

```diff
-   10021: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       d: () => Xk,
-       e: () => nk,
-       h: () => Mk
+   54809: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       runClientGameMessage: () => ZV
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L797-L803` → after: `L546-L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L546-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/146.js#L546-L562) · [Before (L797-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/146.js#L797-L803)

```diff
-     var Qk = Gk(68),
-       hk = Gk(2711),
-       ck = Gk(5095),
-       xk = Gk(2672),
-       Hk = Gk(10009),
-       Jk = Gk(10014),
-       dk = Gk(5343);
+     var kV = FV(3408),
+       iV = FV(167),
+       lV = FV(3447),
+       fV = FV(1837),
+       KV = FV(38867),
+       yV = FV(8070),
+       IV = FV(1414),
+       dV = FV.n(IV),
+       XV = FV(76),
+       MV = FV(1863),
+       LV = FV(1979),
+       jV = FV(169),
+       RV = FV(1565),
+       eV = FV(1897),
+       gV = FV(1649),
+       YV = FV(1683),
+ ... (1 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L806` → after: `L565-L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L565-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/146.js#L565-L625) · [Before (L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/146.js#L806)

```diff
-       return null !== kk && kk.info.store === (0, xk.getBillingStore)()
+       let {
+         onFilePicked: GV
+       } = VV;
+       const {
+         t: FV
+       } = (0, RV.D)(), [kV, iV] = (0, XV.useState)(null), {
+         getRootProps: lV,
+         getInputProps: fV,
+         isDragActive: KV
+       } = (0, yV.c)({
+         onDrop: VV => {
+           VV.length > 0 && iV(VV[0])
+         },
+         useFsAccessApi: !1
+       }), IV = kV && kV.size > 1024 * jV.zc;
+       return (0, wV.jsxs)("div", {
+ ... (45 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L810` → after: `L629-L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L629-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/146.js#L629-L674) · [Before (L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/146.js#L810)

```diff
-       return (0, Qk.useMemo)((() => null === kk ? [] : (0, Jk.c)(kk)), [kk])
+       let {
+         ownedSchematics: GV,
+         onClose: FV,
+         onChosenPreset: kV,
+         onChosenFile: iV
+       } = VV;
+       const {
+         t: lV
+       } = (0, RV.D)();
+       return (0, wV.jsxs)(wV.Fragment, {
+         children: [(0, wV.jsx)(YV.d, {
+           role: "heading",
+           "aria-level": 1,
+           children: lV("worldBuilder:loadSchematic")
+         }), (0, wV.jsxs)("div", {
+           className: "SchematicPopupBody",
+ ... (30 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L815-L816` → after: `L684-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L684-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/146.js#L684-L688) · [Before (L815-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/146.js#L815-L816)

```diff
-         subscription: mk,
-         reload: Gk
+         ownedSchematics: FV,
+         onClose: kV,
+         onChosenEdit: iV,
+         onChosenNew: lV,
+         onChosenDownload: fV
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L818-L823` → after: `L690-L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L690-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/146.js#L690-L746) · [Before (L818-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/146.js#L818-L823)

```diff
-       const Qk = jk(Zk(mk) ? mk.actions.changeTo : null);
-       return xk.memberCoreUpgradesOffered && null !== mk && 0 !== Qk.length ? {
-         subscription: mk,
-         levels: Qk,
-         reload: Gk
-       } : null
+       const {
+         t: yV
+       } = (0, RV.D)(), [IV, dV] = (0, XV.useState)("choose"), [MV, jV] = (0, XV.useState)(null), [eV, oV] = (0, XV.useState)(null);
+       return (0, wV.jsxs)(wV.Fragment, {
+         children: [(0, wV.jsx)(YV.d, {
+           role: "heading",
+           "aria-level": 1,
+           children: yV("worldBuilder:saveSchematic")
+         }), (0, wV.jsxs)("div", {
+           className: "SchematicPopupBody",
+           children: ["choose" === IV && (0, wV.jsxs)(wV.Fragment, {
+             children: [(0, wV.jsx)("h2", {
+               className: "SchematicPopupSubtitle",
+               children: yV("worldBuilder:overwriteOneOfYourSchematics")
+             }), (0, wV.jsx)(gV.e, {
+               level: 2,
+ ... (41 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L828` → after: `L751-L755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L751-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/146.js#L751-L755) · [Before (L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/146.js#L828)

```diff
-         subscription: mk
+         type: GV,
+         prepopName: FV,
+         ownedSchematics: kV,
+         onSubmit: iV,
+         onBack: lV
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L830-L837` → after: `L757-L844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L757-L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/146.js#L757-L844) · [Before (L830-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/146.js#L830-L837)

```diff
-       const Gk = Zk(mk),
-         Qk = jk(Gk ? mk.actions.changeAtRenewalTo : null),
-         ck = Gk ? mk.info.pendingProductId : null,
-         xk = null === ck ? null : (0, hk.G)(ck);
-       return null === mk || 0 === Qk.length && null === xk ? null : {
-         subscription: mk,
-         levels: Qk,
-         movingTo: xk
+       const {
+         t: fV
+       } = (0, RV.D)(), [KV, yV] = (0, XV.useState)(""), [IV, MV] = (0, XV.useState)(""), [jV, eV] = (0, XV.useState)(null), [gV, YV] = (0, XV.useState)(!0), oV = VV => {
+         var iV;
+         VV = null !== (iV = VV) && void 0 !== iV ? iV : KV;
+         const lV = (0, TV.nb)(VV, "new" === GV || "existing" === GV && VV !== FV);
+         return lV ? (eV(fV(lV.translationKey, lV.params)), !1) : "new" === GV && kV.find((GV => GV.name === VV)) ? (eV(fV("worldBuilder:schematicAlreadyExists")), !1) : (eV(null), !0)
+       };
+       return (0, wV.jsxs)("div", {
+         className: "SaveSchematicWindow",
+         children: [(0, wV.jsx)("h2", {
+           className: "SchematicPopupSubtitle",
+           children: fV("general:name")
+         }), (0, wV.jsx)(qV.c, {
+           className: dV()("SaveSchematicName", {
+             Error: jV
+ ... (72 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L840-L846` → after: `L871-L875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L871-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/146.js#L871-L875) · [Before (L840-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/146.js#L840-L846)

```diff
-     const ek = {
-       placementId: hk.J,
-       plan: {
-         item: hk.J
-       },
-       loadPreview: null
-     };
+     var CV = FV(2645),
+       UV = FV(1572),
+       JV = FV(2423),
+       EV = FV(42489);
+     let uV = null;
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L849-L876` → after: `L878-L1012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L878-L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/146.js#L878-L1012) · [Before (L849-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/146.js#L849-L876)

```diff
-       let {
-         inPopup: mk = !1
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const Gk = (0, xk.useMemberCorePlansSold)(),
-         {
-           offer: Zk,
-           purchaseUnderWay: jk,
-           notice: Mk,
-           subscribeHeld: nk,
-           mountedRef: Xk,
-           checkOut: Uk,
-           retry: gk
-         } = (0, dk.i)(ek, kk),
-         [lk, pk] = (0, Qk.useState)(!1);
-       let qk = null;
-       return Gk && "unavailable" !== (null === Zk || void 0 === Zk ? void 0 : Zk.kind) ? "loaded" === (null === Zk || void 0 === Zk ? void 0 : Zk.kind) && (qk = (0, Jk.j)(Zk.packages)) : qk = [], {
- ... (12 more removed lines; see GitHub link above)
+       CV.gameBridge.send("sendChatMessage", {
+         Nd: `//export ${VV}`,
+         channelName: null
+       })
+     }
+ 
+     function ZV(VV, GV) {
+       if ("devDownloadJson" !== VV) ! function(VV, GV) {
+         const FV = UV.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, fV.b)().websocketUrl);
+         let yV = !1;
+         const IV = async (VV, GV) => {
+           if (yV) return;
+           yV = !0;
+           const {
+             gameNameWithVariation: kV,
+             lobbyName: iV
+ ... (119 more added lines; see GitHub link above)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L878-L879` → after: `L1014-L1072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1014-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/146.js#L1014-L1072) · [Before (L878-L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/146.js#L878-L879)

```diff
-           const Qk = await Uk(kk.pkg, Gk);
-           return "completed" === (null === Qk || void 0 === Qk ? void 0 : Qk.kind) && Hk.d.refresh(), Qk
+         });
+         else if ("Plugin|WorldBuilder|ListSchematics" === VV)(0, KV.f)({
+           ownedSchematics: Array.isArray(GV) ? GV : GV.schematics,
+           currentWorldSchematicId: Array.isArray(GV) ? null : GV.currentWorldSchematicId,
+           onClose: () => {
+             IV("cancel", {})
+           }
+         });
+         else if ("Plugin|WorldBuilder|ExportWorld" === VV) {
+           var dV;
+           const VV = null !== (dV = GV.schematic) && void 0 !== dV ? dV : GV;
+           (0, tV.j)({
+             schematic: VV,
+             inSourceWorld: VV.schematicId === GV.currentWorldSchematicId,
+             presetGameCategory: (0, EV.i)(),
+             onClose: () => {
+ ... (43 more added lines; see GitHub link above)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L881-L884` → after: `L1074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/146.js#L1074) · [Before (L881-L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/146.js#L881-L884)

```diff
-         changePlan: async function(kk, mk, Gk) {
-           const Qk = await Uk(mk.pkg, Gk, kk.subscription.key);
-           return "completed" === (null === Qk || void 0 === Qk ? void 0 : Qk.kind) && (Hk.d.refresh(), Xk.current && kk.reload()), Qk
-         }
+         animations: null !== (lV = VV.animations) && void 0 !== lV ? lV : {}
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L888` → after: `L1091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/146.js#L1091) · [Before (L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/146.js#L888)

```diff
-   10023: (kk, mk, Gk) => {
+   8140: (VV, GV, FV) => {
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L891` → after: `L1094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/146.js#L1094) · [Before (L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/146.js#L891)

```diff
-       e: () => lk
+       h: () => KV
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L893-L905` → after: `L1096-L1098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1096-L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/146.js#L1096-L1098) · [Before (L893-L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/146.js#L893-L905)

```diff
-     var Qk = Gk(68),
-       hk = Gk(4761),
-       ck = Gk(4757),
-       xk = Gk(151),
-       Hk = Gk(1355),
-       Jk = Gk(2122),
-       dk = Gk(2672),
-       Zk = Gk(4810),
-       jk = Gk(5136),
-       Mk = Gk(5142),
-       nk = Gk(5112),
-       ek = Gk(4738),
-       Xk = Gk(4747);
+     var kV = FV(3054),
+       iV = FV(8143);
+     let lV = null;
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L907-L915` → after: `L1100-L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1100-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/146.js#L1100-L1103) · [Before (L907-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/146.js#L907-L915)

```diff
-     function Uk(kk, mk) {
-       let {
-         customerInfo: Gk
-       } = kk;
-       const Qk = (0, xk.e)(Gk.entitlements, mk);
-       if (void 0 !== Qk) return Object.entries(Gk.subscriptions).find((kk => {
-         let [, mk] = kk;
-         return mk.productId === Qk.productId && mk.store === Qk.store && !(0, hk.k)(mk.status)
-       }))
+     function fV(VV) {
+       lV = {
+         pack: VV.metaData.id === kV.d ? null : VV
+       }
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L919-L920` → after: `L1107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/146.js#L1107) · [Before (L919-L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/146.js#L919-L920)

```diff
-       var mk;
-       return null !== (mk = kk.pendingProductId) && void 0 !== mk ? mk : kk.productId
+       return !(null === lV || !(0, iV.c)(lV.pack, VV)) && (lV = null, !0)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L923-L1020` → after: `L1113-L1120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1113-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/146.js#L1113-L1120) · [Before (L923-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/146.js#L923-L1020)

```diff
-     function lk(kk, mk) {
-       var Gk;
-       const {
-         userContext: hk
-       } = (0, Hk.b)(), lk = (0, dk.usePurchasesAllowed)(), pk = mk && lk, qk = null !== (Gk = null === kk || void 0 === kk ? void 0 : kk.placementId) && void 0 !== Gk ? Gk : null, Ck = (0, Qk.useRef)(kk);
-       Ck.current = kk;
-       const [Rk, Pk] = (0, Qk.useState)(null), [Lk, ik] = (0, Qk.useState)(!1), [Ik, Tk] = (0, Qk.useState)(!1), [vk, Sk] = (0, Qk.useState)(null), [uk, Dk] = (0, Qk.useState)(0);
-       (0, Qk.useEffect)((() => {
-         if (!pk) return;
-         let kk = !1;
-         const mk = () => {
-           (async function(kk) {
-             var mk, Gk;
-             const [Qk, hk] = await Promise.all([(0, Xk.getBillingClient)().getSubscriptions(), null === kk ? [] : (0, ek.i)(kk.placementId)]), ck = void 0 === (null === kk || void 0 === kk ? void 0 : kk.renewalPlacementIdOf) ? void 0 : Uk(Qk, kk.entitlementId), xk = void 0 === ck … [truncated]
-             return [Qk, null === xk ? hk : await (0, ek.i)(xk)]
-           })(Ck.current).then((mk => {
- ... (82 more removed lines; see GitHub link above)
+     function iV() {}
+ 
+     function lV() {}
+     lV.resetWarningCache = iV, VV.exports = function() {
+       function VV(VV, GV, FV, iV, lV, fV) {
+         if (fV !== kV) {
+           var KV = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
+           throw KV.name = "Invariant Violation", KV
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1023-L1032` → after: `L1123-L1124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1123-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/146.js#L1123-L1124) · [Before (L1023-L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/146.js#L1023-L1032)

```diff
-     }
-   },
-   10016: (kk, mk, Gk) => {
-     function Qk(kk, mk) {
-       let Gk = function(kk) {
-         let mk = 0;
-         for (const {
-             cores: Gk
-           }
-           of kk) mk += Gk;
+ 
+       function GV() {
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1041` → after: `L1127-L1151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1127-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/146.js#L1127-L1151) · [Before (L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/146.js#L1041)

```diff
-       return Qk
+       VV.isRequired = VV;
+       var FV = {
+         array: VV,
+         bigint: VV,
+         bool: VV,
+         func: VV,
+         number: VV,
+         object: VV,
+         string: VV,
+         symbol: VV,
+         any: VV,
+         arrayOf: GV,
+         element: VV,
+         elementType: VV,
+         instanceOf: GV,
+         node: VV,
+ ... (9 more added lines; see GitHub link above)
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1043-L1045` → after: `L1153-L1158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1153-L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/146.js#L1153-L1158) · [Before (L1043-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/146.js#L1043-L1045)

```diff
-     Gk.d(mk, {
-       b: () => Qk
-     })
+   },
+   8078: (VV, GV, FV) => {
+     VV.exports = FV(8082)()
+   },
+   8090: VV => {
+     VV.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/147.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/147.js` (49 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39)

#### 1. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L4-L208` → after: `L4-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L4-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/147.js#L4-L34) · [Before (L4-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/147.js#L4-L208)

```diff
-   7941: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       c: () => Mk,
-       g: () => jk,
-       k: () => nk
-     });
-     var Qk = Gk(1500),
-       hk = (Gk(7945), Gk(1424)),
-       ck = Gk(1291),
-       xk = Gk.n(ck),
-       Hk = Gk(1770),
-       Jk = (Gk(68), Gk(6769)),
-       dk = Gk(1807),
-       Zk = Gk(1322);
- 
-     function jk(kk) {
- ... (189 more removed lines; see GitHub link above)
+   10094: (VV, GV, FV) => {
+     function kV(VV, GV) {
+       return VV.active.reduce(((VV, GV) => VV + GV.cores), GV)
+     }
+ 
+     function iV(VV, GV, FV) {
+       const iV = GV - VV.freeCores;
+       if (iV <= 0) return null;
+       const lV = kV(VV, GV);
+       if (VV.ownedCores < GV) return {
+         shortBy: iV,
+         kind: "ownTooFew",
+         owned: VV.ownedCores,
+         delegated: lV - GV,
+         upgradeTo: lV
+       };
+ ... (15 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L210-L219` → after: `L36-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L36-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/147.js#L36-L53) · [Before (L210-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/147.js#L210-L219)

```diff
-   },
-   7973: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       d: () => dk
-     });
-     var Qk = Gk(1291),
-       hk = Gk.n(Qk),
-       ck = Gk(1424),
-       xk = Gk(1807),
-       Hk = Gk(1322);
+       yV.sort(((VV, GV) => GV.cores - VV.cores));
+       const XV = [];
+       let MV = 0,
+         LV = 0;
+       for (const [kV, eV] of yV.entries()) {
+         if (MV >= fV) break;
+         XV.push(eV), MV += eV.cores, LV = kV
+       }
+       const jV = XV[XV.length - 1],
+         RV = yV.findLast(((VV, GV) => GV > LV && MV - jV.cores + VV.cores >= fV));
+       return void 0 !== RV && (XV[XV.length - 1] = RV), {
+         shortBy: iV,
+         kind: "locked",
+         until: dV,
+         toEnd: XV,
+         upgradeTo: lV
+ ... (2 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L221-L236` → after: `L55-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/147.js#L55-L56) · [Before (L221-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/147.js#L221-L236)

```diff
-     function Jk(kk) {
-       let {
-         textKey: mk,
-         allowed: Gk
-       } = kk;
-       const {
-         t: Qk
-       } = (0, ck.F)();
-       return (0, Hk.jsxs)("li", {
-         className: hk()("PolicyListItem", Gk ? "Allowed" : "NotAllowed"),
-         children: [(0, Hk.jsx)(xk.c, {
-           name: Gk ? "check" : "x"
-         }), (0, Hk.jsx)("span", {
-           children: Qk(mk)
-         })]
-       })
+     function lV(VV, GV) {
+       return GV && "ownTooFew" === (null === VV || void 0 === VV ? void 0 : VV.kind) && 0 === VV.owned && 0 === VV.delegated
```
